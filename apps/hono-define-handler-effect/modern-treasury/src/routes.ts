import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountCapabilitySchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    direction: Schema.Literals(['credit', 'debit']).annotate({
      description:
        'One of `debit` or `credit`. Indicates the direction of money movement this capability is responsible for.',
    }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    identifier: Schema.NullOr(Schema.String).annotate({
      description:
        'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    payment_type: Schema.Literals([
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
    ]).annotate({
      description:
        'Indicates the the type of payment this capability is responsible for originating.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 9),
  Schema.makeFilter((input) => Object.keys(input).length <= 9),
)

export type AccountCapability = Schema.Schema.Type<typeof AccountCapabilitySchema>

export const AccountCapabilityUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    identifier: Schema.String.annotate({
      description:
        'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) => Object.keys(input).length <= 1),
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['identifier'].includes(key))),
)

export type AccountCapabilityUpdateRequest = Schema.Schema.Type<
  typeof AccountCapabilityUpdateRequestSchema
>

export const AccountCollectionFlowSchema = Schema.StructWithRest(
  Schema.Struct({
    client_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The client token of the account collection flow.  This token can be used to embed account collection in your client-side application.',
      }),
    ),
    counterparty_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of a counterparty. An external account created with this flow will be associated with this counterparty.',
    }),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_account_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'If present, the ID of the external account created using this flow.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    live_mode: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    ),
    object: Schema.optionalKey(Schema.String),
    payment_types: Schema.Array(
      Schema.Literals(['ach', 'wire']).annotate({
        description:
          'An account created with this flow will support payments of one of these types.',
      }),
    ),
    receiving_countries: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
        ]).annotate({
          description:
            'An account created with this flow will support wires from the US to these countries.',
        }),
      ),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['cancelled', 'completed', 'expired', 'pending']).annotate({
        description:
          'The current status of the account collection flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 10),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'client_token',
        'counterparty_id',
        'created_at',
        'external_account_id',
        'id',
        'live_mode',
        'object',
        'payment_types',
        'receiving_countries',
        'status',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type AccountCollectionFlow = Schema.Schema.Type<typeof AccountCollectionFlowSchema>

export const AccountCollectionFlowCreateRequestSchema = Schema.Struct({
  counterparty_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Required.' }),
  payment_types: Schema.Array(
    Schema.String.annotate({ description: 'Required. At least one of `ach`, `wire` or `check`.' }),
  ),
  receiving_countries: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]).annotate({ description: 'Optional. Array of 3-digit ISO country codes.' }),
    ),
  ),
})

export type AccountCollectionFlowCreateRequest = Schema.Schema.Type<
  typeof AccountCollectionFlowCreateRequestSchema
>

export const AccountCollectionFlowUpdateRequestSchema = Schema.Struct({
  status: Schema.Literal('cancelled').annotate({
    description:
      'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
  }),
})

export type AccountCollectionFlowUpdateRequest = Schema.Schema.Type<
  typeof AccountCollectionFlowUpdateRequestSchema
>

export const AccountDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    account_number: Schema.optionalKey(
      Schema.String.annotate({ description: 'The account number for the bank account.' }),
    ),
    account_number_safe: Schema.String.annotate({
      description: 'The last 4 digits of the account_number.',
    }),
    account_number_type: Schema.Literals([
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
    ]).annotate({
      description:
        'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 8),
  Schema.makeFilter((input) => Object.keys(input).length <= 9),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account_number',
        'account_number_safe',
        'account_number_type',
        'created_at',
        'discarded_at',
        'id',
        'live_mode',
        'object',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type AccountDetail = Schema.Schema.Type<typeof AccountDetailSchema>

export const AccountDetailCreateRequestSchema = Schema.Struct({
  account_number: Schema.String.annotate({
    description: 'The account number for the bank account.',
  }),
  account_number_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
    }),
  ),
})

export type AccountDetailCreateRequest = Schema.Schema.Type<typeof AccountDetailCreateRequestSchema>

export const AccountingSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
  ),
  class_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ jsonSchemaDeprecated: true })

export type Accounting = Schema.Schema.Type<typeof AccountingSchema>

export const AccountsTypeSchema = Schema.Literals(['external_accounts', 'internal_accounts'])

export type AccountsType = Schema.Schema.Type<typeof AccountsTypeSchema>

export const AddressSchema = Schema.NullOr(
  Schema.StructWithRest(
    Schema.Struct({
      country: Schema.NullOr(Schema.String).annotate({
        description: 'Country code conforms to [ISO 3166-1 alpha-2]',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: Schema.String.check(Schema.isUUID()),
      line1: Schema.NullOr(Schema.String),
      line2: Schema.NullOr(Schema.String),
      live_mode: Schema.Boolean.annotate({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
      locality: Schema.NullOr(Schema.String).annotate({
        description:
          'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      }),
      object: Schema.String,
      postal_code: Schema.NullOr(Schema.String).annotate({
        description: 'The postal code of the address.',
      }),
      region: Schema.NullOr(Schema.String).annotate({
        description:
          'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).length >= 11),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'country',
          'created_at',
          'id',
          'line1',
          'line2',
          'live_mode',
          'locality',
          'object',
          'postal_code',
          'region',
          'updated_at',
        ].includes(key),
      ),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AddressRequestSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Country code conforms to [ISO 3166-1 alpha-2]',
    }),
  ),
  line1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  locality: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The postal code of the address.' }),
  ),
  region: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
    }),
  ),
})

export type AddressRequest = Schema.Schema.Type<typeof AddressRequestSchema>

export const AlertConditionSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description:
        'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
    }),
    operator: Schema.String.annotate({
      description:
        'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
    }),
    value: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 3),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'operator', 'value'].includes(key)),
  ),
)

export type AlertCondition = Schema.Schema.Type<typeof AlertConditionSchema>

export const AlertConditionCreateRequestSchema = Schema.Struct({
  field: Schema.String.annotate({
    description:
      'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
  }),
  operator: Schema.String.annotate({
    description:
      'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
  }),
  value: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
  }),
})

export type AlertConditionCreateRequest = Schema.Schema.Type<
  typeof AlertConditionCreateRequestSchema
>

export const AsyncResponseSchema = Schema.StructWithRest(
  Schema.Struct({ id: Schema.String.check(Schema.isUUID()), object: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 2),
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'object'].includes(key))),
)

export type AsyncResponse = Schema.Schema.Type<typeof AsyncResponseSchema>

export const CurrencySchema = Schema.Literals([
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
]).annotate({ description: 'Three-letter ISO currency code.' })

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const BalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()).annotate({ description: 'The balance amount.' }),
    amount_string: Schema.String.annotate({
      description:
        'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    as_of_date: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The date on which the balance became true for the account.' }),
    as_of_time: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
    ).annotate({ description: 'The time on which the balance became true for the account.' }),
    balance_type: Schema.Literals([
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
    ]).annotate({
      description:
        "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: CurrencySchema.annotate({ description: 'The currency of the balance.' }),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    value_date: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The date on which the balance becomes available.' }),
    vendor_code: Schema.String.annotate({
      description: 'The code used by the bank when reporting this specific balance.',
    }),
    vendor_code_type: Schema.NullOr(Schema.String).annotate({
      description:
        'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 14),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'amount_string',
        'as_of_date',
        'as_of_time',
        'balance_type',
        'created_at',
        'currency',
        'id',
        'live_mode',
        'object',
        'updated_at',
        'value_date',
        'vendor_code',
        'vendor_code_type',
      ].includes(key),
    ),
  ),
)

export type Balance = Schema.Schema.Type<typeof BalanceSchema>

export const BalanceCreateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The balance amount.' }),
    ),
    amount_string: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    ),
    balance_type: Schema.Literals([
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
    ]).annotate({
      description:
        "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
    }),
    vendor_code: Schema.String.annotate({
      description: 'The code used by the bank when reporting this specific balance.',
    }),
    vendor_code_type: Schema.NullOr(Schema.String).annotate({
      description:
        'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).length >= 3),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['amount', 'amount_string', 'balance_type', 'vendor_code', 'vendor_code_type'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'At least one of "amount" or "amount_string" is required.' })

export type BalanceCreateRequest = Schema.Schema.Type<typeof BalanceCreateRequestSchema>

export const BalanceReportSchema = Schema.StructWithRest(
  Schema.Struct({
    as_of_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the balance report in local time.' }),
    as_of_time: Schema.String.check(
      Schema.isPattern(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ),
    ).annotate({ description: 'The time (24-hour clock) of the balance report in local time.' }),
    balance_report_type: Schema.Literals([
      'intraday',
      'other',
      'previous_day',
      'real_time',
    ]).annotate({
      description:
        'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
    }),
    balances: Schema.Array(BalanceSchema).annotate({
      description: 'An array of `Balance` objects.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: "The ID of one of your organization's Internal Accounts.",
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 10),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'as_of_date',
        'as_of_time',
        'balance_report_type',
        'balances',
        'created_at',
        'id',
        'internal_account_id',
        'live_mode',
        'object',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type BalanceReport = Schema.Schema.Type<typeof BalanceReportSchema>

export const BalanceReportCreateRequestSchema = Schema.Struct({
  as_of_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date of the balance report in local time.' }),
  as_of_time: Schema.String.annotate({
    description: 'The time (24-hour clock) of the balance report in local time.',
  }),
  balance_report_type: Schema.Literals(['intraday', 'other', 'previous_day', 'real_time']).annotate(
    {
      description:
        'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
    },
  ),
  balances: Schema.Array(BalanceCreateRequestSchema).annotate({
    description: 'An array of `Balance` objects.',
  }),
})

export type BalanceReportCreateRequest = Schema.Schema.Type<typeof BalanceReportCreateRequestSchema>

export const BulkErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    request_errors: Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(Schema.String),
        message: Schema.optionalKey(Schema.String),
        parameter: Schema.optionalKey(Schema.String),
      }),
    ),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 6),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['created_at', 'id', 'live_mode', 'object', 'request_errors', 'updated_at'].includes(key),
    ),
  ),
)

export type BulkError = Schema.Schema.Type<typeof BulkErrorSchema>

export const BulkRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    action_type: Schema.Literals(['create', 'update', 'delete']).annotate({
      description: 'One of create, or update.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    failed_result_count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of failed bulk results so far for this request',
    }),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    resource_type: Schema.Literals([
      'payment_order',
      'ledger_account',
      'ledger_transaction',
      'expected_payment',
      'transaction',
      'transaction_line_item',
    ]).annotate({ description: 'One of payment_order, expected_payment, or ledger_transaction.' }),
    status: Schema.Literals(['pending', 'processing', 'completed']).annotate({
      description: 'One of pending, processing, or completed.',
    }),
    success_result_count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of successful bulk results so far for this request',
    }),
    total_resource_count: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total number of items in the `resources` array. Once a bulk request is completed, `success_result_count` + `failed_result_count` will be equal to `total_result_count`.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 12),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'action_type',
        'created_at',
        'failed_result_count',
        'id',
        'live_mode',
        'metadata',
        'object',
        'resource_type',
        'status',
        'success_result_count',
        'total_resource_count',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type BulkRequest = Schema.Schema.Type<typeof BulkRequestSchema>

export const LedgerEntryCreateRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
  ),
  amount_string: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
  ),
  available_balance_amount: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    }),
  ),
  direction: Schema.Literals(['credit', 'debit']).annotate({
    description:
      "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  }),
  effective_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
  ),
  ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ledger account that this ledger entry is associated with.',
  }),
  lock_version: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  pending_balance_amount: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    }),
  ),
  posted_balance_amount: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    }),
  ),
  show_resulting_ledger_account_balances: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, response will include the balance of the associated ledger account for the entry.',
    }),
  ),
}).annotate({ description: 'At least one of "amount" or "amount_string" is required.' })

export type LedgerEntryCreateRequest = Schema.Schema.Type<typeof LedgerEntryCreateRequestSchema>

export const LedgerTransactionCreateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
  ),
  effective_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
    }),
  ),
  ledger_entries: Schema.Array(LedgerEntryCreateRequestSchema).annotate({
    description: 'An array of ledger entry objects.',
  }),
  ledgerable_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
    }),
  ),
  ledgerable_type: Schema.optionalKey(
    Schema.Literals([
      'expected_payment',
      'incoming_payment_detail',
      'payment_order',
      'return',
      'reversal',
    ]).annotate({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['archived', 'pending', 'posted']).annotate({
      description: 'To post a ledger transaction at creation, use `posted`.',
    }),
  ),
})

export type LedgerTransactionCreateRequest = Schema.Schema.Type<
  typeof LedgerTransactionCreateRequestSchema
>

export const LineItemRequestSchema = Schema.Struct({
  accounting_category_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
    }),
  ),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A free-form description of the line item.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
})

export type LineItemRequest = Schema.Schema.Type<typeof LineItemRequestSchema>

export const ExternalAccountTypeSchema = Schema.Literals([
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
]).annotate({ description: 'Can be `checking`, `savings` or `other`.' })

export type ExternalAccountType = Schema.Schema.Type<typeof ExternalAccountTypeSchema>

export const ContactDetailCreateRequestSchema = Schema.Struct({
  contact_identifier: Schema.optionalKey(Schema.String),
  contact_identifier_type: Schema.optionalKey(
    Schema.Literals(['email', 'phone_number', 'website']),
  ),
})

export type ContactDetailCreateRequest = Schema.Schema.Type<typeof ContactDetailCreateRequestSchema>

export const LedgerAccountCreateRequestSchema = Schema.Struct({
  currency: Schema.String.annotate({ description: 'The currency of the ledger account.' }),
  currency_exponent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The currency exponent of the ledger account.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  ledger_account_category_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The array of ledger account category ids that this ledger account should be a child of.',
    }),
  ),
  ledger_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the ledger that this account belongs to.',
  }),
  ledgerable_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
    }),
  ),
  ledgerable_type: Schema.optionalKey(
    Schema.Literals(['external_account', 'internal_account', 'virtual_account']).annotate({
      description:
        'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the ledger account.' }),
  normal_balance: Schema.Literals(['credit', 'debit']).annotate({
    description: 'The normal balance of the ledger account.',
  }),
})

export type LedgerAccountCreateRequest = Schema.Schema.Type<typeof LedgerAccountCreateRequestSchema>

export const PaymentOrderSubtypeSchema = Schema.NullOr(
  Schema.Literals([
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
  ]),
).annotate({
  description:
    'An additional layer of classification for the type of payment order you are doing. This field is only used for `ach` payment orders currently. For `ach`  payment orders, the `subtype`  represents the SEC code. We currently support `CCD`, `PPD`, `IAT`, `CTX`, `WEB`, `CIE`, and `TEL`.',
})

export type PaymentOrderSubtype = Schema.Schema.Type<typeof PaymentOrderSubtypeSchema>

export const PaymentOrderTypeSchema = Schema.Literals([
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
]).annotate({
  description:
    'One of `ach`, `se_bankgirot`, `eft`, `wire`, `check`, `book`, `rtp`, `sepa`, `bacs`, `au_becs`, `neft`, `nics`, `nz_national_clearing_code`, `sic`, `zengin`.',
})

export type PaymentOrderType = Schema.Schema.Type<typeof PaymentOrderTypeSchema>

export const PaymentOrderAsyncCreateRequestSchema = Schema.Struct({
  accounting: Schema.optionalKey(AccountingSchema),
  accounting_category_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
  ),
  accounting_ledger_class_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
  ),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
  }),
  charge_bearer: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['shared', 'sender', 'receiver'])).annotate({
      description:
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
    }),
  ),
  currency: Schema.optionalKey(
    CurrencySchema.annotate({
      description: 'Defaults to the currency of the originating account.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
  ),
  direction: Schema.Literals(['credit', 'debit']).annotate({
    description:
      "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  }),
  effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  end_to_end_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'RFP payments require an expires_at. This value must be past the effective_date.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  fallback_type: Schema.optionalKey(
    Schema.Literal('ach').annotate({
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
    }),
  ),
  foreign_exchange_contract: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
    }),
  ),
  foreign_exchange_indicator: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['fixed_to_variable', 'variable_to_fixed'])).annotate({
      description:
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
    }),
  ),
  ledger_transaction: Schema.optionalKey(
    LedgerTransactionCreateRequestSchema.annotate({
      description:
        'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
    }),
  ),
  ledger_transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(LineItemRequestSchema).annotate({
      description: 'An array of line items that must sum up to the amount of the payment order.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  nsf_protected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    }),
  ),
  originating_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: "The ID of one of your organization's internal accounts.",
  }),
  originating_party_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Country code conforms to [ISO 3166-1 alpha-2]',
          }),
        ),
        line1: Schema.optionalKey(Schema.NullOr(Schema.String)),
        line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
        locality: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
        ),
        postal_code: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The postal code of the address.' }),
        ),
        region: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        ),
      }),
    ).annotate({
      description:
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    }),
  ),
  originating_party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
    }),
  ),
  originating_secondary_party_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ),
    ).annotate({
      description:
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['high', 'normal']).annotate({
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
    }),
  ),
  process_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    }),
  ),
  purpose: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
    }),
  ),
  receiving_account: Schema.optionalKey(
    Schema.Struct({
      account_details: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            account_number: Schema.String,
            account_number_type: Schema.optionalKey(
              Schema.Literals([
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
              ]),
            ),
          }),
        ),
      ),
      account_type: Schema.optionalKey(ExternalAccountTypeSchema),
      contact_details: Schema.optionalKey(Schema.Array(ContactDetailCreateRequestSchema)),
      external_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional user-defined 180 character unique identifier.',
        }),
      ),
      ledger_account: Schema.optionalKey(
        LedgerAccountCreateRequestSchema.annotate({
          description:
            'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
      ),
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "A nickname for the external account. This is only for internal usage and won't affect any payments",
        }),
      ),
      party_address: Schema.optionalKey(
        AddressRequestSchema.annotate({ description: 'Required if receiving wire payments.' }),
      ),
      party_identifier: Schema.optionalKey(Schema.String),
      party_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If this value isn't provided, it will be inherited from the counterparty's name.",
        }),
      ),
      party_type: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
          description: 'Either `individual` or `business`.',
        }),
      ),
      plaid_processor_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
        }),
      ),
      routing_details: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            payment_type: Schema.optionalKey(
              Schema.Literals([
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
            ),
            routing_number: Schema.String,
            routing_number_type: Schema.Literals([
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
      ),
    }).annotate({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    }),
  ),
  receiving_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    }),
  ),
  reconciliation_status: Schema.optionalKey(
    Schema.Literals(['unreconciled', 'tentatively_reconciled', 'reconciled']).annotate({
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
    }),
  ),
  remittance_information: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    }),
  ),
  send_remittance_advice: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
    }),
  ),
  statement_descriptor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
    }),
  ),
  subtype: Schema.optionalKey(PaymentOrderSubtypeSchema),
  transaction_monitoring_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag that determines whether a payment order should go through transaction monitoring.',
      jsonSchemaDeprecated: true,
    }),
  ),
  type: PaymentOrderTypeSchema,
  ultimate_originating_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
    }),
  ),
  ultimate_originating_party_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.String.annotate({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
        ),
        line1: Schema.optionalKey(Schema.String),
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
        ),
        postal_code: Schema.optionalKey(
          Schema.String.annotate({ description: 'The postal code of the address.' }),
        ),
        region: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        ),
      }),
    ).annotate({ description: 'Address of the ultimate originator of the payment order.' }),
  ),
  ultimate_originating_party_identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Identifier of the ultimate originator of the payment order.',
    }),
  ),
  ultimate_originating_party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the ultimate originator of the payment order.',
    }),
  ),
  ultimate_receiving_party_identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Identifier of the ultimate funds recipient.',
    }),
  ),
  ultimate_receiving_party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of the ultimate funds recipient.' }),
  ),
  vendor_attributes: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
    }),
  ),
})

export type PaymentOrderAsyncCreateRequest = Schema.Schema.Type<
  typeof PaymentOrderAsyncCreateRequestSchema
>

export const ReconciliationRuleVariableSchema = Schema.StructWithRest(
  Schema.Struct({
    amount_lower_bound: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    amount_upper_bound: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    counterparty_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'The ID of the counterparty you expect for this payment',
      }),
    ),
    currency: Schema.optionalKey(
      CurrencySchema.annotate({
        description: 'Must conform to ISO 4217. Defaults to the currency of the internal account',
      }),
    ),
    custom_identifiers: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'A hash of custom identifiers for this payment',
      }),
    ),
    date_lower_bound: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: 'The earliest date the payment may come in. Format is yyyy-mm-dd',
      }),
    ),
    date_upper_bound: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: 'The latest date the payment may come in. Format is yyyy-mm-dd' }),
    ),
    direction: Schema.Literals(['credit', 'debit']).annotate({
      description:
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
    }),
    internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the Internal Account for the expected payment',
    }),
    type: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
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
      ).annotate({ description: 'One of ach, au_becs, bacs, book, check, eft, rtp, sepa, wire' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 10),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount_lower_bound',
        'amount_upper_bound',
        'counterparty_id',
        'currency',
        'custom_identifiers',
        'date_lower_bound',
        'date_upper_bound',
        'direction',
        'internal_account_id',
        'type',
      ].includes(key),
    ),
  ),
)

export type ReconciliationRuleVariable = Schema.Schema.Type<typeof ReconciliationRuleVariableSchema>

export const ExpectedPaymentTypeSchema = Schema.NullOr(
  Schema.Literals([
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
).annotate({ description: 'One of: ach, au_becs, bacs, book, check, eft, rtp, sepa, wire.' })

export type ExpectedPaymentType = Schema.Schema.Type<typeof ExpectedPaymentTypeSchema>

export const ExpectedPaymentCreateRequestSchema = Schema.Struct({
  amount_lower_bound: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  amount_reconciled: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  amount_reconciled_direction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
      description:
        'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
    }),
  ),
  amount_unreconciled: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  amount_unreconciled_direction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
      description:
        'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
    }),
  ),
  amount_upper_bound: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  counterparty_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the counterparty you expect for this payment.',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.NullOr(
      CurrencySchema.annotate({
        description: 'Must conform to ISO 4217. Defaults to the currency of the internal account.',
      }),
    ),
  ),
  date_lower_bound: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' }),
  ),
  date_upper_bound: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
  ),
  direction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
      description:
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  internal_account_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the Internal Account for the expected payment.',
    }),
  ),
  ledger_transaction: Schema.optionalKey(
    LedgerTransactionCreateRequestSchema.annotate({
      description:
        'Specifies a ledger transaction object that will be created with the expected payment. If the ledger transaction cannot be created, then the expected payment creation will fail. The resulting ledger transaction will mirror the status of the expected payment.',
    }),
  ),
  ledger_transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon expected payment creation. Once the expected payment is created, the status of the ledger transaction tracks the expected payment automatically.',
    }),
  ),
  line_items: Schema.optionalKey(Schema.Array(LineItemRequestSchema)),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  reconciliation_filters: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The reconciliation filters you have for this payment.',
    }),
  ),
  reconciliation_groups: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The reconciliation groups you have for this payment.',
    }),
  ),
  reconciliation_rule_variables: Schema.optionalKey(
    Schema.Array(ReconciliationRuleVariableSchema).annotate({
      description: 'An array of reconciliation rule variables for this payment.',
    }),
  ),
  remittance_information: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    }),
  ),
  statement_descriptor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
    }),
  ),
  type: Schema.optionalKey(ExpectedPaymentTypeSchema),
})

export type ExpectedPaymentCreateRequest = Schema.Schema.Type<
  typeof ExpectedPaymentCreateRequestSchema
>

export const TransactionCreateRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  amount_string: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The transaction amount as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
  ),
  as_of_date: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).annotate({ description: 'The date on which the transaction occurred.' }),
  direction: Schema.String.annotate({ description: 'Either `credit` or `debit`.' }),
  internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the relevant Internal Account.',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  posted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This field will be `true` if the transaction has posted to the account.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
    }),
  ),
  vendor_code: Schema.NullOr(Schema.String).annotate({
    description:
      "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
  }),
  vendor_code_type: Schema.NullOr(Schema.String).annotate({
    description:
      'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
  }),
  vendor_customer_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An identifier given to this transaction by the bank, often `null`.',
    }),
  ),
  vendor_description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The transaction detail text that often appears in on your bank statement and in your banking portal.',
    }),
  ),
}).annotate({ description: 'At least one of "amount" or "amount_string" is required.' })

export type TransactionCreateRequest = Schema.Schema.Type<typeof TransactionCreateRequestSchema>

export const PaymentOrderUpdateRequestSchema = Schema.Struct({
  accounting: Schema.optionalKey(AccountingSchema),
  accounting_category_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
  ),
  accounting_ledger_class_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    }),
  ),
  charge_bearer: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['shared', 'sender', 'receiver'])).annotate({
      description:
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
    }),
  ),
  counterparty_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Required when receiving_account_id is passed the ID of an external account.',
    }),
  ),
  currency: Schema.optionalKey(
    CurrencySchema.annotate({
      description: 'Defaults to the currency of the originating account.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
  ),
  direction: Schema.optionalKey(
    Schema.Literals(['credit', 'debit']).annotate({
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  end_to_end_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'RFP payments require an expires_at. This value must be past the effective_date.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  fallback_type: Schema.optionalKey(
    Schema.Literal('ach').annotate({
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
    }),
  ),
  foreign_exchange_contract: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
    }),
  ),
  foreign_exchange_indicator: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['fixed_to_variable', 'variable_to_fixed'])).annotate({
      description:
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(LineItemRequestSchema).annotate({
      description: 'An array of line items that must sum up to the amount of the payment order.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  nsf_protected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    }),
  ),
  originating_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: "The ID of one of your organization's internal accounts.",
    }),
  ),
  originating_party_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Country code conforms to [ISO 3166-1 alpha-2]',
          }),
        ),
        line1: Schema.optionalKey(Schema.NullOr(Schema.String)),
        line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
        locality: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
        ),
        postal_code: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The postal code of the address.' }),
        ),
        region: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        ),
      }),
    ).annotate({
      description:
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    }),
  ),
  originating_party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
    }),
  ),
  originating_secondary_party_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ),
    ).annotate({
      description:
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['high', 'normal']).annotate({
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
    }),
  ),
  process_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    }),
  ),
  purpose: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
    }),
  ),
  receiving_account: Schema.optionalKey(
    Schema.Struct({
      account_details: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            account_number: Schema.String,
            account_number_type: Schema.optionalKey(
              Schema.Literals([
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
              ]),
            ),
          }),
        ),
      ),
      account_type: Schema.optionalKey(ExternalAccountTypeSchema),
      contact_details: Schema.optionalKey(Schema.Array(ContactDetailCreateRequestSchema)),
      external_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional user-defined 180 character unique identifier.',
        }),
      ),
      ledger_account: Schema.optionalKey(
        LedgerAccountCreateRequestSchema.annotate({
          description:
            'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
      ),
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "A nickname for the external account. This is only for internal usage and won't affect any payments",
        }),
      ),
      party_address: Schema.optionalKey(
        AddressRequestSchema.annotate({ description: 'Required if receiving wire payments.' }),
      ),
      party_identifier: Schema.optionalKey(Schema.String),
      party_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If this value isn't provided, it will be inherited from the counterparty's name.",
        }),
      ),
      party_type: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
          description: 'Either `individual` or `business`.',
        }),
      ),
      plaid_processor_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
        }),
      ),
      routing_details: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            payment_type: Schema.optionalKey(
              Schema.Literals([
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
            ),
            routing_number: Schema.String,
            routing_number_type: Schema.Literals([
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
      ),
    }).annotate({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    }),
  ),
  receiving_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    }),
  ),
  reconciliation_status: Schema.optionalKey(
    Schema.Literals(['unreconciled', 'tentatively_reconciled', 'reconciled']).annotate({
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
    }),
  ),
  remittance_information: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    }),
  ),
  send_remittance_advice: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
    }),
  ),
  statement_descriptor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
    }),
  ),
  subtype: Schema.optionalKey(PaymentOrderSubtypeSchema),
  type: Schema.optionalKey(PaymentOrderTypeSchema),
  ultimate_originating_party_identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
    }),
  ),
  ultimate_originating_party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
    }),
  ),
  ultimate_receiving_party_identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
    }),
  ),
  ultimate_receiving_party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
    }),
  ),
})

export type PaymentOrderUpdateRequest = Schema.Schema.Type<typeof PaymentOrderUpdateRequestSchema>

export const ExpectedPaymentUpdateRequestSchema = Schema.Struct({
  amount_lower_bound: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  amount_reconciled: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  amount_reconciled_direction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
      description:
        'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
    }),
  ),
  amount_unreconciled: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  amount_unreconciled_direction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
      description:
        'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
    }),
  ),
  amount_upper_bound: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  counterparty_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the counterparty you expect for this payment.',
    }),
  ),
  currency: Schema.optionalKey(
    Schema.NullOr(
      CurrencySchema.annotate({
        description: 'Must conform to ISO 4217. Defaults to the currency of the internal account.',
      }),
    ),
  ),
  date_lower_bound: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' }),
  ),
  date_upper_bound: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
  ),
  direction: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
      description:
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  internal_account_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the Internal Account for the expected payment.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  reconciliation_filters: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The reconciliation filters you have for this payment.',
    }),
  ),
  reconciliation_groups: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The reconciliation groups you have for this payment.',
    }),
  ),
  reconciliation_rule_variables: Schema.optionalKey(
    Schema.Array(ReconciliationRuleVariableSchema).annotate({
      description: 'An array of reconciliation rule variables for this payment.',
    }),
  ),
  remittance_information: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    }),
  ),
  statement_descriptor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('reconciled')).annotate({
      description:
        "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
    }),
  ),
  type: Schema.optionalKey(ExpectedPaymentTypeSchema),
})

export type ExpectedPaymentUpdateRequest = Schema.Schema.Type<
  typeof ExpectedPaymentUpdateRequestSchema
>

export const TransactionUpdateRequestSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
})

export type TransactionUpdateRequest = Schema.Schema.Type<typeof TransactionUpdateRequestSchema>

export const LedgerTransactionUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
  ),
  effective_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
    }),
  ),
  ledger_entries: Schema.optionalKey(
    Schema.Array(LedgerEntryCreateRequestSchema).annotate({
      description: 'An array of ledger entry objects.',
    }),
  ),
  ledgerable_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
    }),
  ),
  ledgerable_type: Schema.optionalKey(
    Schema.Literals([
      'expected_payment',
      'incoming_payment_detail',
      'payment_order',
      'return',
      'reversal',
    ]).annotate({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['archived', 'pending', 'posted']).annotate({
      description: 'To post a ledger transaction at creation, use `posted`.',
    }),
  ),
})

export type LedgerTransactionUpdateRequest = Schema.Schema.Type<
  typeof LedgerTransactionUpdateRequestSchema
>

export const LedgerAccountUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the ledger account.' }),
  ),
})

export type LedgerAccountUpdateRequest = Schema.Schema.Type<typeof LedgerAccountUpdateRequestSchema>

export const BulkRequestCreateRequestSchema = Schema.Struct({
  action_type: Schema.Literals(['create', 'update', 'delete']).annotate({
    description: 'One of create, or update.',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  resource_type: Schema.Literals([
    'payment_order',
    'ledger_account',
    'ledger_transaction',
    'expected_payment',
    'transaction',
    'transaction_line_item',
  ]).annotate({ description: 'One of payment_order, expected_payment, or ledger_transaction.' }),
  resources: Schema.Array(
    Schema.Union([
      PaymentOrderAsyncCreateRequestSchema,
      ExpectedPaymentCreateRequestSchema,
      LedgerTransactionCreateRequestSchema,
      LedgerAccountCreateRequestSchema,
      TransactionCreateRequestSchema,
      Schema.Struct({ id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      (() => {
        const M0 = PaymentOrderUpdateRequestSchema
        const M1 = Schema.Struct({ id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) })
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
      })(),
      (() => {
        const M0 = ExpectedPaymentUpdateRequestSchema
        const M1 = Schema.Struct({ id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) })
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
      })(),
      (() => {
        const M0 = TransactionUpdateRequestSchema
        const M1 = Schema.Struct({ id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) })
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
      })(),
      (() => {
        const M0 = LedgerTransactionUpdateRequestSchema
        const M1 = Schema.Struct({ id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) })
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
      })(),
      (() => {
        const M0 = LedgerAccountUpdateRequestSchema
        const M1 = Schema.Struct({ id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) })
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
      })(),
    ]),
  ).annotate({
    description:
      'An array of objects where each object contains the input params for a single `action_type` request on a `resource_type` resource',
  }),
})

export type BulkRequestCreateRequest = Schema.Schema.Type<typeof BulkRequestCreateRequestSchema>

export const HoldSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
        description: 'Additional metadata for the hold',
      }),
    ),
    object: Schema.Literal('hold').annotate({ description: 'The type of object' }),
    reason: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The reason for the hold' }),
    ),
    resolution: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The resolution of the hold' }),
    ),
    resolved_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ description: 'When the hold was resolved' }),
    ),
    status: Schema.Literals(['active', 'resolved']).annotate({
      description: 'The status of the hold',
    }),
    target_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the target being held',
    }),
    target_type: Schema.Literal('payment_order').annotate({
      description: 'The type of target being held',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'id',
        'live_mode',
        'metadata',
        'object',
        'reason',
        'resolution',
        'resolved_at',
        'status',
        'target_id',
        'target_type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type Hold = Schema.Schema.Type<typeof HoldSchema>

export const PaymentReferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    reference_number: Schema.String.annotate({ description: 'The vendor reference number.' }),
    reference_number_type: Schema.Literals([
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
    ]).annotate({
      description: 'The type of the reference number. Referring to the vendor payment id.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 7),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'id',
        'live_mode',
        'object',
        'reference_number',
        'reference_number_type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type PaymentReference = Schema.Schema.Type<typeof PaymentReferenceSchema>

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
  currency: Schema.Schema.Type<typeof CurrencySchema>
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
  reference_numbers: readonly Schema.Schema.Type<typeof PaymentReferenceSchema>[]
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

export const ReturnSchema: Schema.Codec<ReturnType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    additional_information: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Some returns may include additional information from the bank. In these cases, this string will be present.',
      }),
    ),
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    code: Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({
      description: 'The return code. For ACH returns, this is the required ACH return code.',
    }),
    corrections: Schema.NullOr(
      Schema.Struct({
        account_number: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated account number that should replace the one originally used on the outgoing payment.',
          }),
        ),
        company_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated company ID that should replace the one originally used on the outgoing payment.',
          }),
        ),
        company_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated company name that should replace the one originally used on the outgoing payment.',
          }),
        ),
        individual_identification_number: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated individual identification number that should replace the one originally used on the outgoing payment.',
          }),
        ),
        routing_number: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated routing number that should replace the one originally used on the outgoing payment.',
          }),
        ),
        transaction_code: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated account type code that should replace the one originally used on the outgoing payment.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: CurrencySchema.annotate({
      description: 'Currency that this transaction is denominated in.',
    }),
    current_return: Schema.NullOr(Schema.suspend(() => ReturnSchema)).annotate({
      description:
        "If the return's status is `returned`, this will include the return object's data that is returning this return.",
    }),
    data: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: 'The raw data from the return file that we get from the bank.',
      }),
    ),
    date_of_death: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
    }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    failure_reason: Schema.NullOr(Schema.String).annotate({
      description:
        'If an originating return failed to be processed by the bank, a description of the failure reason will be available.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    internal_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the relevant Internal Account.',
    }),
    ledger_transaction_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the ledger transaction linked to the return.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    reason: Schema.NullOr(Schema.String).annotate({
      description:
        'Often the bank will provide an explanation for the return, which is a short human readable string.',
    }),
    reconciliation_status: Schema.Literals([
      'unreconciled',
      'tentatively_reconciled',
      'reconciled',
    ]).annotate({
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
    }),
    reference_numbers: Schema.Array(PaymentReferenceSchema).annotate({
      description: 'An array of Payment Reference objects.',
    }),
    returnable_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the object being returned or `null`.',
    }),
    returnable_type: Schema.NullOr(
      Schema.Literals(['incoming_payment_detail', 'payment_order', 'return', 'reversal']),
    ).annotate({ description: 'The type of object being returned or `null`.' }),
    role: Schema.Literals(['originating', 'receiving']).annotate({
      description: 'The role of the return, can be `originating` or `receiving`.',
    }),
    status: Schema.Literals([
      'cancelled',
      'completed',
      'failed',
      'pending',
      'processing',
      'returned',
      'sent',
    ]).annotate({ description: 'The current status of the return.' }),
    transaction_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the relevant Transaction or `null`.',
    }),
    transaction_line_item_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the relevant Transaction Line Item or `null`.',
    }),
    type: Schema.Literals([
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
    ]).annotate({
      description:
        'The type of return. Can be one of: `ach`, `ach_noc`, `au_becs`, `bacs`, `eft`, `manual`, `paper_item`, `wire`.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 25),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'additional_information',
        'amount',
        'code',
        'corrections',
        'created_at',
        'currency',
        'current_return',
        'data',
        'date_of_death',
        'discarded_at',
        'failure_reason',
        'id',
        'internal_account_id',
        'ledger_transaction_id',
        'live_mode',
        'object',
        'reason',
        'reconciliation_status',
        'reference_numbers',
        'returnable_id',
        'returnable_type',
        'role',
        'status',
        'transaction_id',
        'transaction_line_item_id',
        'type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type Return = Schema.Schema.Type<typeof ReturnSchema>

export const ForeignExchangeRateSchema = Schema.StructWithRest(
  Schema.Struct({
    base_amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
    }),
    base_currency: CurrencySchema.annotate({
      description: 'Currency to convert, often called the "sell" currency.',
    }),
    exponent: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The exponent component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    }),
    rate_string: Schema.String.annotate({ description: 'A string representation of the rate.' }),
    target_amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
    }),
    target_currency: CurrencySchema.annotate({
      description: 'Currency to convert the `base_currency` to, often called the "buy" currency.',
    }),
    value: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The whole number component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'base_amount',
        'base_currency',
        'exponent',
        'rate_string',
        'target_amount',
        'target_currency',
        'value',
      ].includes(key),
    ),
  ),
)

export type ForeignExchangeRate = Schema.Schema.Type<typeof ForeignExchangeRateSchema>

export const ContactDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    contact_identifier: Schema.String,
    contact_identifier_type: Schema.Literals(['email', 'phone_number', 'website']),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 8),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'contact_identifier',
        'contact_identifier_type',
        'created_at',
        'discarded_at',
        'id',
        'live_mode',
        'object',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ContactDetail = Schema.Schema.Type<typeof ContactDetailSchema>

export const RoutingDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    bank_address: AddressSchema,
    bank_name: Schema.String.annotate({ description: 'The name of the bank.' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    payment_type: Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description:
        'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
    }),
    routing_number: Schema.String.annotate({ description: 'The routing number of the bank.' }),
    routing_number_type: Schema.Literals([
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
    ]).annotate({
      description:
        'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 11),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bank_address',
        'bank_name',
        'created_at',
        'discarded_at',
        'id',
        'live_mode',
        'object',
        'payment_type',
        'routing_number',
        'routing_number_type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type RoutingDetail = Schema.Schema.Type<typeof RoutingDetailSchema>

export const ConnectionSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_customer_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'An identifier given to this connection by the bank.',
    }),
    vendor_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the bank or vendor.',
    }),
    vendor_name: Schema.String.annotate({
      description: 'A human-friendly name for the bank or vendor.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 9),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'discarded_at',
        'id',
        'live_mode',
        'object',
        'updated_at',
        'vendor_customer_id',
        'vendor_id',
        'vendor_name',
      ].includes(key),
    ),
  ),
)

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const InternalAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    account_capabilities: Schema.Array(AccountCapabilitySchema).annotate({
      description:
        'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
    }),
    account_details: Schema.Array(AccountDetailSchema).annotate({
      description: 'An array of account detail objects.',
    }),
    account_type: Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'Can be checking, savings or other.' }),
    allowed_ach_debit_company_ids: Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
    }),
    connection: ConnectionSchema.annotate({
      description: 'Specifies which financial institution the accounts belong to.',
    }),
    contra_ledger_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'If the internal account links to a contra ledger account in Modern Treasury, the id of the contra ledger account will be populated here.',
    }),
    counterparty_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The Counterparty associated to this account.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: CurrencySchema.annotate({ description: 'The currency of the account.' }),
    debitable: Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
    }),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'If the internal account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
    }),
    legal_entity_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The Legal Entity associated to this account.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Schema.NullOr(Schema.String).annotate({ description: 'A nickname for the account.' }),
    object: Schema.String,
    parent_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The parent InternalAccount of this account.',
    }),
    party_address: AddressSchema.annotate({
      description: 'The address associated with the owner or null.',
    }),
    party_name: Schema.String.annotate({
      description: 'The legal name of the entity which owns the account.',
    }),
    party_type: Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
      description:
        'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
    }),
    routing_details: Schema.Array(RoutingDetailSchema).annotate({
      description: 'An array of routing detail objects.',
    }),
    status: Schema.NullOr(
      Schema.Literals(['active', 'closed', 'pending_activation', 'pending_closure', 'suspended']),
    ).annotate({ description: 'The internal account status.' }),
    title: Schema.String.annotate({
      description:
        'The account title at the financial institution. Defaults to the party name unless a custom title was set on creation. Custom titles are only applicable to accounts created under supported connections.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_id: Schema.NullOr(Schema.String).annotate({
      description: 'The vendor ID associated with this account.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 26),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account_capabilities',
        'account_details',
        'account_type',
        'allowed_ach_debit_company_ids',
        'connection',
        'contra_ledger_account_id',
        'counterparty_id',
        'created_at',
        'currency',
        'debitable',
        'external_id',
        'id',
        'ledger_account_id',
        'legal_entity_id',
        'live_mode',
        'metadata',
        'name',
        'object',
        'parent_account_id',
        'party_address',
        'party_name',
        'party_type',
        'routing_details',
        'status',
        'title',
        'updated_at',
        'vendor_id',
      ].includes(key),
    ),
  ),
)

export type InternalAccount = Schema.Schema.Type<typeof InternalAccountSchema>

export const VirtualAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    account_details: Schema.Array(AccountDetailSchema).annotate({
      description: 'An array of account detail objects.',
    }),
    counterparty_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of a counterparty that the virtual account belongs to. Optional.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    credit_ledger_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of a credit normal ledger account. When money enters the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
    }),
    debit_ledger_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'An optional free-form description for internal use.',
    }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'A user-defined identifier for the virtual account.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the internal account that the virtual account is in.',
    }),
    ledger_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'If the virtual account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Schema.String.annotate({ description: 'The name of the virtual account.' }),
    object: Schema.String,
    party_address: Schema.NullOr(AddressSchema).annotate({
      description: 'The address of the owner of the virtual account, or null.',
    }),
    routing_details: Schema.Array(RoutingDetailSchema).annotate({
      description:
        'An array of routing detail objects. These will be the routing details of the internal account.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 18),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account_details',
        'counterparty_id',
        'created_at',
        'credit_ledger_account_id',
        'debit_ledger_account_id',
        'description',
        'discarded_at',
        'external_id',
        'id',
        'internal_account_id',
        'ledger_account_id',
        'live_mode',
        'metadata',
        'name',
        'object',
        'party_address',
        'routing_details',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type VirtualAccount = Schema.Schema.Type<typeof VirtualAccountSchema>

export const PaymentOrderSchema = Schema.StructWithRest(
  Schema.Struct({
    accounting: AccountingSchema,
    accounting_category_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
    accounting_ledger_class_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    }),
    batch_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of the batch in which the payment order is included. Only populated after the payment order begins processing.',
    }),
    charge_bearer: Schema.NullOr(Schema.Literals(['shared', 'sender', 'receiver'])).annotate({
      description:
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
    }),
    counterparty_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'If the payment order is tied to a specific Counterparty, their id will appear, otherwise `null`.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: CurrencySchema.annotate({
      description: 'Defaults to the currency of the originating account.',
    }),
    current_hold: Schema.NullOr(HoldSchema).annotate({
      description:
        "If the payment order's status is `held`, this will include the hold object's data.",
    }),
    current_return: Schema.NullOr(ReturnSchema).annotate({
      description:
        "If the payment order's status is `returned`, this will include the return object's data.",
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
    direction: Schema.Literals(['credit', 'debit']).annotate({
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    effective_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
    expires_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'RFP payments require an expires_at. This value must be past the effective_date.',
    }),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
    foreign_exchange_contract: Schema.NullOr(Schema.String).annotate({
      description:
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
    }),
    foreign_exchange_indicator: Schema.NullOr(
      Schema.Literals(['fixed_to_variable', 'variable_to_fixed']),
    ).annotate({
      description:
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
    }),
    foreign_exchange_rate: Schema.NullOr(ForeignExchangeRateSchema).annotate({
      description: 'Associated serialized foreign exchange rate information.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_transaction_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the ledger transaction linked to the payment order.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    nsf_protected: Schema.Boolean.annotate({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    }),
    object: Schema.String,
    originating_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: "The ID of one of your organization's internal accounts.",
    }),
    originating_account_type: Schema.Literals(['internal_account', 'virtual_account']),
    originating_party_address: Schema.NullOr(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Country code conforms to [ISO 3166-1 alpha-2]',
          }),
        ),
        line1: Schema.optionalKey(Schema.NullOr(Schema.String)),
        line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
        locality: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
        ),
        postal_code: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The postal code of the address.' }),
        ),
        region: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        ),
      }),
    ).annotate({
      description:
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    }),
    originating_party_name: Schema.NullOr(Schema.String).annotate({
      description:
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
    }),
    originating_secondary_party_name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ),
    ).annotate({
      description:
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    }),
    priority: Schema.Literals(['high', 'normal']).annotate({
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
    }),
    process_after: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    }),
    purpose: Schema.NullOr(Schema.String).annotate({
      description:
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
    }),
    receiving_account: Schema.NullOr(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            account_details: Schema.optionalKey(Schema.Array(AccountDetailSchema)),
            account_type: Schema.optionalKey(ExternalAccountTypeSchema),
            card_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
            contact_details: Schema.optionalKey(Schema.Array(ContactDetailSchema)),
            created_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            discarded_at: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            external_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'An optional user-defined 180 character unique identifier.',
              }),
            ),
            id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
            ledger_account_id: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                description:
                  'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
              }),
            ),
            live_mode: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
              }),
            ),
            metadata: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.String).annotate({
                description:
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
              }),
            ),
            name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              }),
            ),
            object: Schema.optionalKey(Schema.String),
            party_address: Schema.optionalKey(
              AddressSchema.annotate({
                description: 'The address associated with the owner or `null`.',
              }),
            ),
            party_name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The legal name of the entity which owns the account.',
              }),
            ),
            party_type: Schema.optionalKey(
              Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
                description: 'Either `individual` or `business`.',
              }),
            ),
            routing_details: Schema.optionalKey(Schema.Array(RoutingDetailSchema)),
            updated_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            verification_source: Schema.optionalKey(
              Schema.NullOr(Schema.Literals(['ach_prenote', 'microdeposits', 'plaid'])),
            ),
            verification_status: Schema.optionalKey(
              Schema.Literals(['pending_verification', 'unverified', 'verified']),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).length >= 20),
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'account_details',
                'account_type',
                'card_id',
                'contact_details',
                'created_at',
                'discarded_at',
                'external_id',
                'id',
                'ledger_account_id',
                'live_mode',
                'metadata',
                'name',
                'object',
                'party_address',
                'party_name',
                'party_type',
                'routing_details',
                'updated_at',
                'verification_source',
                'verification_status',
              ].includes(key),
            ),
          ),
        ),
        InternalAccountSchema,
      ]),
    ).annotate({
      description: 'The receiving account. Can be an `external_account` or `internal_account`.',
      jsonSchemaDeprecated: true,
    }),
    receiving_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The receiving account ID. Can be an `external_account` or `internal_account`.',
    }),
    receiving_account_type: Schema.Literals(['internal_account', 'external_account']),
    reconciliation_status: Schema.Literals([
      'unreconciled',
      'tentatively_reconciled',
      'reconciled',
    ]).annotate({
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
    }),
    reference_numbers: Schema.Array(PaymentReferenceSchema),
    remittance_information: Schema.NullOr(Schema.String).annotate({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    }),
    send_remittance_advice: Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
    }),
    statement_descriptor: Schema.NullOr(Schema.String).annotate({
      description:
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
    }),
    status: Schema.Literals([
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
    ]).annotate({ description: 'The current status of the payment order.' }),
    subtype: PaymentOrderSubtypeSchema,
    transaction_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The IDs of all the transactions associated to this payment order. Usually, you will only have a single transaction ID. However, if a payment order initially results in a Return, but gets redrafted and is later successfully completed, it can have many transactions.',
    }),
    type: PaymentOrderTypeSchema,
    ultimate_originating_account: Schema.NullOr(
      Schema.Union([VirtualAccountSchema, InternalAccountSchema]),
    ).annotate({
      description:
        'The account to which the originating of this payment should be attributed to. Can be a `virtual_account` or `internal_account`.',
    }),
    ultimate_originating_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
    }),
    ultimate_originating_account_type: Schema.NullOr(
      Schema.Literals(['internal_account', 'virtual_account']),
    ),
    ultimate_originating_party_identifier: Schema.NullOr(Schema.String).annotate({
      description: 'Identifier of the ultimate originator of the payment order.',
    }),
    ultimate_originating_party_name: Schema.NullOr(Schema.String).annotate({
      description: 'Name of the ultimate originator of the payment order.',
    }),
    ultimate_receiving_party_identifier: Schema.NullOr(Schema.String),
    ultimate_receiving_party_name: Schema.NullOr(Schema.String),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_attributes: Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
    }),
    vendor_failure_reason: Schema.NullOr(Schema.String).annotate({
      description:
        "This field will be populated if a vendor failure occurs. Logic shouldn't be built on its value as it is free-form.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 55),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accounting',
        'accounting_category_id',
        'accounting_ledger_class_id',
        'amount',
        'batch_id',
        'charge_bearer',
        'counterparty_id',
        'created_at',
        'currency',
        'current_hold',
        'current_return',
        'description',
        'direction',
        'effective_date',
        'expires_at',
        'external_id',
        'foreign_exchange_contract',
        'foreign_exchange_indicator',
        'foreign_exchange_rate',
        'id',
        'ledger_transaction_id',
        'live_mode',
        'metadata',
        'nsf_protected',
        'object',
        'originating_account_id',
        'originating_account_type',
        'originating_party_address',
        'originating_party_name',
        'originating_secondary_party_name',
        'priority',
        'process_after',
        'purpose',
        'receiving_account',
        'receiving_account_id',
        'receiving_account_type',
        'reconciliation_status',
        'reference_numbers',
        'remittance_information',
        'send_remittance_advice',
        'statement_descriptor',
        'status',
        'subtype',
        'transaction_ids',
        'type',
        'ultimate_originating_account',
        'ultimate_originating_account_id',
        'ultimate_originating_account_type',
        'ultimate_originating_party_identifier',
        'ultimate_originating_party_name',
        'ultimate_receiving_party_identifier',
        'ultimate_receiving_party_name',
        'updated_at',
        'vendor_attributes',
        'vendor_failure_reason',
      ].includes(key),
    ),
  ),
)

export type PaymentOrder = Schema.Schema.Type<typeof PaymentOrderSchema>

export const ExpectedPaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    amount_lower_bound: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    amount_reconciled: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    amount_reconciled_direction: Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
      description:
        'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
    }),
    amount_unreconciled: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    amount_unreconciled_direction: Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
      description:
        'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
    }),
    amount_upper_bound: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    counterparty_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the counterparty you expect for this payment.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: Schema.NullOr(
      CurrencySchema.annotate({
        description: 'Must conform to ISO 4217. Defaults to the currency of the internal account.',
      }),
    ),
    date_lower_bound: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The earliest date the payment may come in. Format: yyyy-mm-dd' }),
    date_upper_bound: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The latest date the payment may come in. Format: yyyy-mm-dd' }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
    direction: Schema.NullOr(Schema.Literals(['credit', 'debit'])).annotate({
      description:
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
    }),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    internal_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the Internal Account for the expected payment.',
    }),
    ledger_transaction_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the ledger transaction linked to the expected payment.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    reconciliation_filters: Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The reconciliation filters you have for this payment.',
    }),
    reconciliation_groups: Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The reconciliation groups you have for this payment.',
    }),
    reconciliation_method: Schema.NullOr(Schema.Literals(['automatic', 'manual'])).annotate({
      description:
        'One of manual if this expected payment was manually reconciled in the dashboard, automatic if it was automatically reconciled by Modern Treasury, or null if it is unreconciled.',
    }),
    reconciliation_rule_variables: Schema.Array(ReconciliationRuleVariableSchema).annotate({
      description: 'An array of reconciliation rule variables for this payment.',
    }),
    remittance_information: Schema.NullOr(Schema.String).annotate({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    }),
    statement_descriptor: Schema.NullOr(Schema.String).annotate({
      description:
        'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
    }),
    status: Schema.Literals([
      'archived',
      'partially_reconciled',
      'reconciled',
      'unreconciled',
    ]).annotate({
      description: 'One of unreconciled, partially_reconciled, reconciled, or archived.',
    }),
    transaction_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the Transaction this expected payment object has been matched to.',
    }),
    transaction_line_item_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the Transaction Line Item this expected payment has been matched to.',
    }),
    type: ExpectedPaymentTypeSchema,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 31),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount_lower_bound',
        'amount_reconciled',
        'amount_reconciled_direction',
        'amount_unreconciled',
        'amount_unreconciled_direction',
        'amount_upper_bound',
        'counterparty_id',
        'created_at',
        'currency',
        'date_lower_bound',
        'date_upper_bound',
        'description',
        'direction',
        'external_id',
        'id',
        'internal_account_id',
        'ledger_transaction_id',
        'live_mode',
        'metadata',
        'object',
        'reconciliation_filters',
        'reconciliation_groups',
        'reconciliation_method',
        'reconciliation_rule_variables',
        'remittance_information',
        'statement_descriptor',
        'status',
        'transaction_id',
        'transaction_line_item_id',
        'type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ExpectedPayment = Schema.Schema.Type<typeof ExpectedPaymentSchema>

export const LedgerBalanceSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()),
    amount_string: Schema.String,
    credits: Schema.Number.check(Schema.isInt()),
    credits_string: Schema.String,
    currency: Schema.String.annotate({ description: 'The currency of the ledger account.' }),
    currency_exponent: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The currency exponent of the ledger account.',
    }),
    debits: Schema.Number.check(Schema.isInt()),
    debits_string: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 8),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'amount_string',
        'credits',
        'credits_string',
        'currency',
        'currency_exponent',
        'debits',
        'debits_string',
      ].includes(key),
    ),
  ),
)

export type LedgerBalance = Schema.Schema.Type<typeof LedgerBalanceSchema>

export const LedgerBalancesSchema = Schema.StructWithRest(
  Schema.Struct({
    available_balance: LedgerBalanceSchema.annotate({
      description:
        'The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits.',
    }),
    pending_balance: LedgerBalanceSchema.annotate({
      description: 'The pending_balance is the sum of all pending and posted entries.',
    }),
    posted_balance: LedgerBalanceSchema.annotate({
      description: 'The posted_balance is the sum of all posted entries.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 3),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['available_balance', 'pending_balance', 'posted_balance'].includes(key),
    ),
  ),
)

export type LedgerBalances = Schema.Schema.Type<typeof LedgerBalancesSchema>

export const LedgerEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
    amount_string: Schema.String.annotate({
      description:
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    direction: Schema.Literals(['credit', 'debit']).annotate({
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    effective_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_account_currency: Schema.String.annotate({
      description: 'The currency of the ledger account.',
    }),
    ledger_account_currency_exponent: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The currency exponent of the ledger account.',
    }),
    ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    ledger_account_lock_version: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
    }),
    ledger_transaction_id: Schema.String.annotate({
      description: 'The ledger transaction that this ledger entry is associated with.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    resulting_ledger_account_balances: Schema.NullOr(LedgerBalancesSchema).annotate({
      description:
        "The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details.",
    }),
    status: Schema.Literals(['archived', 'pending', 'posted']).annotate({
      description:
        'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 18),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'amount_string',
        'created_at',
        'direction',
        'discarded_at',
        'effective_at',
        'id',
        'ledger_account_currency',
        'ledger_account_currency_exponent',
        'ledger_account_id',
        'ledger_account_lock_version',
        'ledger_transaction_id',
        'live_mode',
        'metadata',
        'object',
        'resulting_ledger_account_balances',
        'status',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LedgerEntry = Schema.Schema.Type<typeof LedgerEntrySchema>

export const LedgerTransactionSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_reason: Schema.NullOr(Schema.String).annotate({
      description:
        "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
    effective_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    effective_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
    }),
    external_id: Schema.NullOr(Schema.String).annotate({
      description:
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_entries: Schema.Array(LedgerEntrySchema).annotate({
      description: 'An array of ledger entry objects.',
    }),
    ledger_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the ledger this ledger transaction belongs to.',
    }),
    ledgerable_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
    }),
    ledgerable_type: Schema.NullOr(
      Schema.Literals([
        'expected_payment',
        'incoming_payment_detail',
        'payment_order',
        'return',
        'reversal',
      ]),
    ).annotate({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    partially_posts_ledger_transaction_id: Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the ledger transaction that this ledger transaction partially posts.',
    }),
    posted_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
    }),
    reversed_by_ledger_transaction_id: Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the ledger transaction that reversed this ledger transaction.',
    }),
    reverses_ledger_transaction_id: Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the original ledger transaction that this ledger transaction reverses.',
    }),
    status: Schema.Literals(['archived', 'pending', 'posted']).annotate({
      description: 'To post a ledger transaction at creation, use `posted`.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 20),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_reason',
        'created_at',
        'description',
        'effective_at',
        'effective_date',
        'external_id',
        'id',
        'ledger_entries',
        'ledger_id',
        'ledgerable_id',
        'ledgerable_type',
        'live_mode',
        'metadata',
        'object',
        'partially_posts_ledger_transaction_id',
        'posted_at',
        'reversed_by_ledger_transaction_id',
        'reverses_ledger_transaction_id',
        'status',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LedgerTransaction = Schema.Schema.Type<typeof LedgerTransactionSchema>

export const LedgerBalancesWithEffectiveAtSchema = Schema.StructWithRest(
  Schema.Struct({
    available_balance: LedgerBalanceSchema.annotate({
      description:
        'The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits.',
    }),
    effective_at_lower_bound: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The inclusive lower bound of the effective_at timestamp for the returned balances.',
    }),
    effective_at_upper_bound: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The exclusive upper bound of the effective_at timestamp for the returned balances.',
    }),
    pending_balance: LedgerBalanceSchema.annotate({
      description: 'The pending_balance is the sum of all pending and posted entries.',
    }),
    posted_balance: LedgerBalanceSchema.annotate({
      description: 'The posted_balance is the sum of all posted entries.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 5),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'available_balance',
        'effective_at_lower_bound',
        'effective_at_upper_bound',
        'pending_balance',
        'posted_balance',
      ].includes(key),
    ),
  ),
)

export type LedgerBalancesWithEffectiveAt = Schema.Schema.Type<
  typeof LedgerBalancesWithEffectiveAtSchema
>

export const LedgerAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    balances: LedgerBalancesWithEffectiveAtSchema.annotate({
      description:
        'The pending, posted, and available balances for this ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account.',
    }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the ledger that this account belongs to.',
    }),
    ledgerable_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
    }),
    ledgerable_type: Schema.NullOr(
      Schema.Literals(['external_account', 'internal_account', 'virtual_account']),
    ).annotate({
      description:
        'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    lock_version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Lock version of the ledger account.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Schema.String.annotate({ description: 'The name of the ledger account.' }),
    normal_balance: Schema.Literals(['credit', 'debit']).annotate({
      description: 'The normal balance of the ledger account.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 16),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balances',
        'created_at',
        'description',
        'discarded_at',
        'external_id',
        'id',
        'ledger_id',
        'ledgerable_id',
        'ledgerable_type',
        'live_mode',
        'lock_version',
        'metadata',
        'name',
        'normal_balance',
        'object',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LedgerAccount = Schema.Schema.Type<typeof LedgerAccountSchema>

export const TransactionSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    amount_string: Schema.String.annotate({
      description:
        'The amount of the transaction as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    as_of_date: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'The date on which the transaction occurred.' }),
    as_of_time: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
    ).annotate({
      description:
        'The time on which the transaction occurred. Depending on the granularity of the timestamp information received from the bank, it may be `null`.',
    }),
    as_of_timezone: Schema.NullOr(Schema.String).annotate({
      description:
        'The timezone in which the `as_of_time` is represented. Can be `null` if the bank does not provide timezone info.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: CurrencySchema.annotate({
      description: 'Currency that this transaction is denominated in.',
    }),
    custom_identifiers: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'An object containing key-value pairs, each with a custom identifier as the key and a string value.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    details: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'This field contains additional information that the bank provided about the transaction. This is structured data. Some of the data in here might overlap with what is in the `vendor_description`. For example, the OBI could be a part of the vendor description, and it would also be included in here. The attributes that are passed through the details field will vary based on your banking partner. Currently, the following keys may be in the details object: `originator_name`, `originator_to_beneficiary_information`.',
      }),
    ),
    direction: Schema.String.annotate({ description: 'Either `credit` or `debit`.' }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    foreign_exchange_rate: Schema.NullOr(ForeignExchangeRateSchema).annotate({
      description: 'Associated serialized foreign exchange rate information.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the relevant Internal Account.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    posted: Schema.Boolean.annotate({
      description: 'This field will be `true` if the transaction has posted to the account.',
    }),
    reconciled: Schema.Boolean.annotate({
      description:
        "This field will be `true` if a transaction is reconciled by the Modern Treasury system. This means that it has transaction line items that sum up to the transaction's amount.",
    }),
    type: Schema.Literals([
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
    ]).annotate({
      description:
        'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_code: Schema.NullOr(Schema.String).annotate({
      description:
        "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
    }),
    vendor_code_type: Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
    }),
    vendor_customer_id: Schema.NullOr(Schema.String).annotate({
      description: 'An identifier given to this transaction by the bank, often `null`.',
    }),
    vendor_description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The transaction detail text that often appears in on your bank statement and in your banking portal.',
      }),
    ),
    vendor_id: Schema.NullOr(Schema.String).annotate({
      description: 'An identifier given to this transaction by the bank.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 24),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'amount_string',
        'as_of_date',
        'as_of_time',
        'as_of_timezone',
        'created_at',
        'currency',
        'custom_identifiers',
        'details',
        'direction',
        'discarded_at',
        'foreign_exchange_rate',
        'id',
        'internal_account_id',
        'live_mode',
        'metadata',
        'object',
        'posted',
        'reconciled',
        'type',
        'updated_at',
        'vendor_code',
        'vendor_code_type',
        'vendor_customer_id',
        'vendor_description',
        'vendor_id',
      ].includes(key),
    ),
  ),
)

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const BulkResultSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    entity: Schema.Union([
      PaymentOrderSchema,
      ExpectedPaymentSchema,
      LedgerTransactionSchema,
      LedgerAccountSchema,
      TransactionSchema,
      BulkErrorSchema,
    ]).annotate({
      description:
        'An object with type as indicated by `entity_type`. This is the result object that is generated by performing the requested action on the provided input `request_params`.',
    }),
    entity_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the result entity object.',
    }),
    entity_type: Schema.Literals([
      'payment_order',
      'ledger_account',
      'ledger_transaction',
      'expected_payment',
      'transaction',
      'transaction_line_item',
      'bulk_error',
    ]).annotate({
      description:
        'The type of the result entity object. For a successful bulk result, this is the same as the `resource_type` of the bulk request. For a failed bulk result, this is always bulk_error',
    }),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    request_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier for the request that created this bulk result. This is the ID of the bulk request when `request_type` is bulk_request',
    }),
    request_params: Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'An optional object that contains the provided input params for the request that created this result. This is an item in the `resources` array for the bulk_request',
    }),
    request_type: Schema.Literal('bulk_request').annotate({
      description:
        'The type of the request that created this result. bulk_request is the only supported `request_type`',
    }),
    status: Schema.Literals(['pending', 'successful', 'failed']).annotate({
      description: 'One of successful or failed.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 12),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'entity',
        'entity_id',
        'entity_type',
        'id',
        'live_mode',
        'object',
        'request_id',
        'request_params',
        'request_type',
        'status',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type BulkResult = Schema.Schema.Type<typeof BulkResultSchema>

export const RequestedActionSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.Literals([
      'onboarding_articles_of_incorporation_failure',
      'onboarding_business_registry_verification_failure',
      'onboarding_database_failure',
      'onboarding_proof_of_address_failure',
      'onboarding_ssn_check_failure',
      'onboarding_tin_check_failure',
    ]).annotate({ description: 'The category of the requested action.' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    field: Schema.NullOr(
      Schema.Literals([
        'articles_of_incorporation',
        'ein_letter',
        'legal_entity_details',
        'proof_of_address',
      ]),
    ).annotate({ description: 'The field that needs to be corrected or provided, if any.' }),
    id: Schema.String.check(Schema.isUUID()),
    instructions: Schema.NullOr(Schema.String).annotate({
      description: 'Instructions on how to resolve the requested action.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    reasons: Schema.Array(Schema.String).annotate({
      description: 'The reasons the action was requested.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 9),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'category',
        'created_at',
        'field',
        'id',
        'instructions',
        'live_mode',
        'object',
        'reasons',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type RequestedAction = Schema.Schema.Type<typeof RequestedActionSchema>

export const CaseSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    requested_actions: Schema.Array(RequestedActionSchema).annotate({
      description: 'The pending actions requested to resolve the case.',
    }),
    resolved_actions: Schema.Array(RequestedActionSchema).annotate({
      description: 'The requested actions that have been resolved.',
    }),
    status: Schema.Literals(['open', 'resolved']).annotate({
      description: 'The status of the case.',
    }),
    subject_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the object the case is about.',
    }),
    subject_type: Schema.String.annotate({
      description: 'The type of the object the case is about.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 10),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'id',
        'live_mode',
        'object',
        'requested_actions',
        'resolved_actions',
        'status',
        'subject_id',
        'subject_type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type Case = Schema.Schema.Type<typeof CaseSchema>

export const CaseResolveRequestSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.Literals([
      'onboarding.proof_of_address_failure',
      'onboarding.business_registry_verification_failure',
      'onboarding.tin_check_failure',
      'onboarding.ssn_check_failure',
      'onboarding.database_failure',
    ]),
  ),
})

export type CaseResolveRequest = Schema.Schema.Type<typeof CaseResolveRequestSchema>

export const LegalEntityAddressSchema = Schema.StructWithRest(
  Schema.Struct({
    address_types: Schema.Array(
      Schema.Literals([
        'business',
        'business_physical',
        'business_registered',
        'mailing',
        'other',
        'po_box',
        'residential',
      ]),
    ).annotate({ description: 'The types of this address.' }),
    country: Schema.NullOr(Schema.String).annotate({
      description: 'Country code conforms to [ISO 3166-1 alpha-2]',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    line1: Schema.NullOr(Schema.String),
    line2: Schema.NullOr(Schema.String),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    locality: Schema.NullOr(Schema.String).annotate({
      description:
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
    }),
    object: Schema.String,
    postal_code: Schema.NullOr(Schema.String).annotate({
      description: 'The postal code of the address.',
    }),
    primary: Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
    }),
    region: Schema.NullOr(Schema.String).annotate({
      description:
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 14),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address_types',
        'country',
        'created_at',
        'discarded_at',
        'id',
        'line1',
        'line2',
        'live_mode',
        'locality',
        'object',
        'postal_code',
        'primary',
        'region',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LegalEntityAddress = Schema.Schema.Type<typeof LegalEntityAddressSchema>

export const LegalEntityBankSettingSchema = Schema.StructWithRest(
  Schema.Struct({
    backup_withholding_percentage: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The percentage of backup withholding to apply to the legal entity.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    enable_backup_withholding: Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether backup withholding is enabled. See more here - https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    privacy_opt_out: Schema.NullOr(Schema.Boolean).annotate({
      description: 'Cross River Bank specific setting to opt out of privacy policy.',
    }),
    regulation_o: Schema.NullOr(Schema.Boolean).annotate({
      description:
        'It covers, among other types of insider loans, extensions of credit by a member bank to an executive officer, director, or principal shareholder of the member bank; a bank holding company of which the member bank is a subsidiary; and any other subsidiary of that bank holding company.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 10),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'backup_withholding_percentage',
        'created_at',
        'discarded_at',
        'enable_backup_withholding',
        'id',
        'live_mode',
        'object',
        'privacy_opt_out',
        'regulation_o',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LegalEntityBankSetting = Schema.Schema.Type<typeof LegalEntityBankSettingSchema>

export const DocumentSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    document_type: Schema.NullOr(Schema.String).annotate({
      description: 'A category given to the document, can be `null`.',
    }),
    documentable_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The unique identifier for the associated object.',
    }),
    documentable_type: Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'The type of the associated object. Currently can be one of `connection`, `counterparty`, `expected_payment`, `identification`, `incoming_payment_detail`, `internal_account`, `legal_entity`, `payment_order`, `return`, or `transaction`.',
    }),
    file: Schema.StructWithRest(
      Schema.Struct({
        content_type: Schema.optionalKey(
          Schema.String.annotate({ description: 'The MIME content type of the document.' }),
        ),
        filename: Schema.optionalKey(
          Schema.String.annotate({ description: 'The original filename of the document.' }),
        ),
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The size of the document in bytes.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).length >= 3),
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['content_type', 'filename', 'size'].includes(key)),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    source: Schema.String.annotate({
      description: 'The source of the document. Can be `vendor`, `customer`, or `modern_treasury`.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).length >= 11))

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const IdentificationSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    documents: Schema.Array(DocumentSchema),
    expiration_date: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date when the Identification is no longer considered valid by the issuing authority.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    id_type: Schema.Literals([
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
    ]).annotate({ description: 'The type of ID number.' }),
    issuing_country: Schema.NullOr(Schema.String).annotate({
      description:
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
    }),
    issuing_region: Schema.NullOr(Schema.String).annotate({
      description: 'The region in which the identifcation was issued.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 11),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'discarded_at',
        'documents',
        'expiration_date',
        'id',
        'id_type',
        'issuing_country',
        'issuing_region',
        'live_mode',
        'object',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type Identification = Schema.Schema.Type<typeof IdentificationSchema>

export const LegalEntityIndustryClassificationSchema = Schema.StructWithRest(
  Schema.Struct({
    classification_codes: Schema.Array(Schema.String).annotate({
      description: 'The industry classification codes for the legal entity.',
    }),
    classification_type: Schema.Literals([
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
    ]).annotate({ description: 'The classification system of the classification codes.' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 8),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'classification_codes',
        'classification_type',
        'created_at',
        'discarded_at',
        'id',
        'live_mode',
        'object',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LegalEntityIndustryClassification = Schema.Schema.Type<
  typeof LegalEntityIndustryClassificationSchema
>

export const LegalEntityRegulatorSchema = Schema.StructWithRest(
  Schema.Struct({
    jurisdiction: Schema.String.annotate({
      description:
        'The country code where the regulator operates in the ISO 3166-1 alpha-2 format (e.g., "US", "CA", "GB").',
    }),
    name: Schema.String.annotate({ description: 'Full name of the regulatory body.' }),
    registration_number: Schema.String.annotate({
      description: 'Registration or identification number with the regulator.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['jurisdiction', 'name', 'registration_number'].includes(key),
    ),
  ),
)

export type LegalEntityRegulator = Schema.Schema.Type<typeof LegalEntityRegulatorSchema>

export const ThirdPartyVerificationSchema = Schema.StructWithRest(
  Schema.Struct({
    comment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'An optional comment about the verification.',
      }),
    ),
    outcome: Schema.Literals(['passed', 'failed']).annotate({
      description: 'The outcome of the verification. One of `passed` or `failed`.',
    }),
    vendor: Schema.Literals([
      'persona',
      'middesk',
      'alloy',
      'idology',
      'socure',
      'sumsub',
      'veriff',
      'smarty',
    ]).annotate({ description: 'The vendor that performed the verification, e.g. `persona`.' }),
    vendor_verification_id: Schema.String.annotate({
      description: "The identification of the third party verification in `vendor`'s system.",
    }),
    verification_category: Schema.Literals([
      'legal_name',
      'date_of_birth',
      'address',
      'government_id_number',
      'tax_id',
      'adverse_media',
    ]).annotate({ description: 'The category of verification performed.' }),
    verification_method: Schema.String.annotate({
      description: 'The method used to perform the verification.',
    }),
    verification_time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the verification was performed.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'comment',
        'outcome',
        'vendor',
        'vendor_verification_id',
        'verification_category',
        'verification_method',
        'verification_time',
      ].includes(key),
    ),
  ),
)

export type ThirdPartyVerification = Schema.Schema.Type<typeof ThirdPartyVerificationSchema>

export const LegalEntityWealthEmploymentDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    annual_income: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The annual income of the individual in USD.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    employer_country: Schema.NullOr(Schema.String).annotate({
      description: 'The country in which the employer is located.',
    }),
    employer_name: Schema.NullOr(Schema.String).annotate({
      description: 'The name of the employer.',
    }),
    employer_state: Schema.NullOr(Schema.String).annotate({
      description:
        'The state in which the employer is located. This field is free-form text; for US states, we recommend a two-letter abbreviation (e.g. CA).',
    }),
    employment_status: Schema.NullOr(
      Schema.Literals(['employed', 'retired', 'self_employed', 'student', 'unemployed']),
    ).annotate({ description: 'The employment status of the individual.' }),
    id: Schema.String.check(Schema.isUUID()),
    income_country: Schema.NullOr(Schema.String).annotate({
      description: "The country in which the individual's income is earned.",
    }),
    income_source: Schema.NullOr(
      Schema.Literals([
        'family_support',
        'government_benefits',
        'inheritance',
        'investments',
        'rental_income',
        'retirement',
        'salary',
        'self_employed',
      ]),
    ).annotate({ description: "The source of the individual's income." }),
    income_state: Schema.NullOr(Schema.String).annotate({
      description: "The state in which the individual's income is earned.",
    }),
    industry: Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'The industry of the individual.' }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    occupation: Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'The occupation of the individual.' }),
    source_of_funds: Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({ description: "The source of the individual's funds." }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    wealth_source: Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({ description: "The source of the individual's wealth." }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 18),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'annual_income',
        'created_at',
        'discarded_at',
        'employer_country',
        'employer_name',
        'employer_state',
        'employment_status',
        'id',
        'income_country',
        'income_source',
        'income_state',
        'industry',
        'live_mode',
        'object',
        'occupation',
        'source_of_funds',
        'updated_at',
        'wealth_source',
      ].includes(key),
    ),
  ),
)

export type LegalEntityWealthEmploymentDetail = Schema.Schema.Type<
  typeof LegalEntityWealthEmploymentDetailSchema
>

type ChildLegalEntityType = {
  addresses: readonly Schema.Schema.Type<typeof LegalEntityAddressSchema>[]
  bank_settings: Schema.Schema.Type<typeof LegalEntityBankSettingSchema>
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
  documents: readonly Schema.Schema.Type<typeof DocumentSchema>[]
  doing_business_as_names: readonly string[]
  email: string | null
  expected_activity_volume: number | null
  external_id: string | null
  first_name: string | null
  id: string
  identifications: readonly Schema.Schema.Type<typeof IdentificationSchema>[]
  industry_classifications: readonly Schema.Schema.Type<
    typeof LegalEntityIndustryClassificationSchema
  >[]
  intended_use: string | null
  last_name: string | null
  legal_entity_associations:
    | readonly Schema.Schema.Type<typeof LegalEntityAssociationSchema>[]
    | null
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
  operating_jurisdictions: readonly string[]
  phone_numbers: readonly { phone_number?: string }[]
  politically_exposed_person: boolean | null
  preferred_name: string | null
  prefix: string | null
  primary_social_media_sites: readonly string[]
  regulators: readonly Schema.Schema.Type<typeof LegalEntityRegulatorSchema>[] | null
  risk_rating: 'low' | 'medium' | 'high'
  service_provider_legal_entity_id: string | null
  status: 'active' | 'denied' | 'draft' | 'pending' | 'suspended'
  suffix: string | null
  terms_of_use: { accepted_at?: string; ip_address?: string } | null
  third_party_verification: Schema.Schema.Type<typeof ThirdPartyVerificationSchema>
  third_party_verifications: readonly Schema.Schema.Type<typeof ThirdPartyVerificationSchema>[]
  ticker_symbol: string | null
  updated_at: string
  wealth_and_employment_details: Schema.Schema.Type<typeof LegalEntityWealthEmploymentDetailSchema>
  website: string | null
}

export const ChildLegalEntitySchema: Schema.Codec<ChildLegalEntityType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      addresses: Schema.Array(LegalEntityAddressSchema).annotate({
        description: 'A list of addresses for the entity.',
      }),
      bank_settings: Schema.NullOr(LegalEntityBankSettingSchema),
      business_description: Schema.NullOr(Schema.String).annotate({
        description: 'A description of the business.',
      }),
      business_designation: Schema.NullOr(
        Schema.Literals(['exempt_financial_institution', 'non_operating_business']),
      ).annotate({ description: 'Legal designation associated with the business.' }),
      business_name: Schema.NullOr(Schema.String).annotate({
        description: "The business's legal business name.",
      }),
      citizenship_country: Schema.NullOr(Schema.String).annotate({
        description: 'The country of citizenship for an individual.',
      }),
      compliance_details: Schema.NullOr(Schema.Struct({})).annotate({ jsonSchemaDeprecated: true }),
      country_of_incorporation: Schema.NullOr(Schema.String).annotate({
        description:
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
        jsonSchemaExamples: ['US'],
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_formed: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: "A business's formation date (YYYY-MM-DD)." }),
      date_of_birth: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({ description: "An individual's date of birth (YYYY-MM-DD)." }),
      discarded_at: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      documents: Schema.Array(DocumentSchema),
      doing_business_as_names: Schema.Array(
        Schema.String.annotate({
          description:
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        }),
      ),
      email: Schema.NullOr(Schema.String).annotate({ description: "The entity's primary email." }),
      expected_activity_volume: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Monthly expected transaction volume in USD.',
      }),
      external_id: Schema.NullOr(Schema.String).annotate({
        description: 'An optional user-defined 180 character unique identifier.',
      }),
      first_name: Schema.NullOr(Schema.String).annotate({
        description: "An individual's first name.",
      }),
      id: Schema.String.check(Schema.isUUID()),
      identifications: Schema.Array(IdentificationSchema).annotate({
        description: 'A list of identifications for the legal entity.',
      }),
      industry_classifications: Schema.Array(LegalEntityIndustryClassificationSchema).annotate({
        description: 'A list of industry classifications for the legal entity.',
      }),
      intended_use: Schema.NullOr(Schema.String).annotate({
        description: 'A description of the intended use of the legal entity.',
      }),
      last_name: Schema.NullOr(Schema.String).annotate({
        description: "An individual's last name.",
      }),
      legal_entity_associations: Schema.NullOr(
        Schema.Array(Schema.suspend(() => LegalEntityAssociationSchema)),
      ).annotate({
        description: 'The legal entity associations and its child legal entities.',
        jsonSchemaExamples: [[]],
      }),
      legal_entity_type: Schema.Literals(['business', 'individual']).annotate({
        description: 'The type of legal entity.',
      }),
      legal_structure: Schema.NullOr(
        Schema.Literals([
          'corporation',
          'llc',
          'non_profit',
          'partnership',
          'sole_proprietorship',
          'trust',
        ]),
      ).annotate({ description: "The business's legal structure." }),
      listed_exchange: Schema.NullOr(Schema.String).annotate({
        description: 'ISO 10383 market identifier code.',
      }),
      live_mode: Schema.Boolean.annotate({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
      metadata: Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
      middle_name: Schema.NullOr(Schema.String).annotate({
        description: "An individual's middle name.",
      }),
      object: Schema.String,
      operating_jurisdictions: Schema.Array(Schema.String).annotate({
        description:
          'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
        jsonSchemaExamples: [['US', 'CA']],
      }),
      phone_numbers: Schema.Array(
        Schema.Struct({
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            }),
          ),
        }).annotate({ description: 'A list of phone numbers in E.164 format.' }),
      ),
      politically_exposed_person: Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether the individual is a politically exposed person.',
      }),
      preferred_name: Schema.NullOr(Schema.String).annotate({
        description: "An individual's preferred name.",
      }),
      prefix: Schema.NullOr(Schema.String).annotate({ description: "An individual's prefix." }),
      primary_social_media_sites: Schema.Array(Schema.String).annotate({
        description: "A list of the entity's primary social media URLs.",
      }),
      regulators: Schema.NullOr(Schema.Array(LegalEntityRegulatorSchema)).annotate({
        description: 'Array of regulatory bodies overseeing this institution.',
      }),
      risk_rating: Schema.NullOr(Schema.Literals(['low', 'medium', 'high'])).annotate({
        description: 'The risk rating of the legal entity. One of low, medium, high.',
      }),
      service_provider_legal_entity_id: Schema.NullOr(
        Schema.String.check(Schema.isUUID()),
      ).annotate({
        description: 'The UUID of the parent legal entity in the service provider tree.',
      }),
      status: Schema.NullOr(
        Schema.Literals(['active', 'denied', 'draft', 'pending', 'suspended']),
      ).annotate({
        description:
          'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
      }),
      suffix: Schema.NullOr(Schema.String).annotate({ description: "An individual's suffix." }),
      terms_of_use: Schema.NullOr(
        Schema.Struct({
          accepted_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
            }),
          ),
          ip_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            }),
          ),
        }),
      ).annotate({ description: 'Acceptance of terms of use by the legal entity.' }),
      third_party_verification: Schema.NullOr(ThirdPartyVerificationSchema).annotate({
        description: 'Deprecated. Use `third_party_verifications` instead.',
        jsonSchemaDeprecated: true,
      }),
      third_party_verifications: Schema.Array(ThirdPartyVerificationSchema).annotate({
        description: 'A list of third-party verifications run by external vendors.',
      }),
      ticker_symbol: Schema.NullOr(Schema.String).annotate({
        description: 'Stock ticker symbol for publicly traded companies.',
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      wealth_and_employment_details: Schema.NullOr(LegalEntityWealthEmploymentDetailSchema),
      website: Schema.NullOr(Schema.String).annotate({
        description: "The entity's primary website URL.",
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).length >= 49),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'addresses',
          'bank_settings',
          'business_description',
          'business_designation',
          'business_name',
          'citizenship_country',
          'compliance_details',
          'country_of_incorporation',
          'created_at',
          'date_formed',
          'date_of_birth',
          'discarded_at',
          'documents',
          'doing_business_as_names',
          'email',
          'expected_activity_volume',
          'external_id',
          'first_name',
          'id',
          'identifications',
          'industry_classifications',
          'intended_use',
          'last_name',
          'legal_entity_associations',
          'legal_entity_type',
          'legal_structure',
          'listed_exchange',
          'live_mode',
          'metadata',
          'middle_name',
          'object',
          'operating_jurisdictions',
          'phone_numbers',
          'politically_exposed_person',
          'preferred_name',
          'prefix',
          'primary_social_media_sites',
          'regulators',
          'risk_rating',
          'service_provider_legal_entity_id',
          'status',
          'suffix',
          'terms_of_use',
          'third_party_verification',
          'third_party_verifications',
          'ticker_symbol',
          'updated_at',
          'wealth_and_employment_details',
          'website',
        ].includes(key),
      ),
    ),
  )

export type ChildLegalEntity = Schema.Schema.Type<typeof ChildLegalEntitySchema>

type LegalEntityAssociationType = {
  child_legal_entity: Schema.Schema.Type<typeof ChildLegalEntitySchema>
  created_at: string
  discarded_at: string | null
  id: string
  live_mode: boolean
  object: string
  ownership_percentage: number | null
  parent_legal_entity_id: string
  relationship_types: readonly ('authorized_signer' | 'beneficial_owner' | 'control_person')[]
  title: string | null
  updated_at: string
}

export const LegalEntityAssociationSchema: Schema.Codec<LegalEntityAssociationType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      child_legal_entity: Schema.suspend(() => ChildLegalEntitySchema).annotate({
        description: 'The child legal entity.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      discarded_at: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: Schema.String.check(Schema.isUUID()),
      live_mode: Schema.Boolean.annotate({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
      object: Schema.String,
      ownership_percentage: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: "The child entity's ownership percentage iff they are a beneficial owner.",
      }),
      parent_legal_entity_id: Schema.String.annotate({
        description: 'The ID of the parent legal entity. This must be a business legal entity.',
      }),
      relationship_types: Schema.Array(
        Schema.Literals(['authorized_signer', 'beneficial_owner', 'control_person']).annotate({
          description:
            'A list of relationship types for how the child entity relates to parent entity.',
        }),
      ),
      title: Schema.NullOr(Schema.String).annotate({
        description: 'The job title of the child entity at the parent entity.',
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).length >= 11),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'child_legal_entity',
          'created_at',
          'discarded_at',
          'id',
          'live_mode',
          'object',
          'ownership_percentage',
          'parent_legal_entity_id',
          'relationship_types',
          'title',
          'updated_at',
        ].includes(key),
      ),
    ),
  )

export type LegalEntityAssociation = Schema.Schema.Type<typeof LegalEntityAssociationSchema>

export const LegalEntityAddressCreateRequestSchema = Schema.Struct({
  address_types: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'business',
        'business_physical',
        'business_registered',
        'mailing',
        'other',
        'po_box',
        'residential',
      ]),
    ).annotate({ description: 'The types of this address.' }),
  ),
  country: Schema.NullOr(Schema.String).annotate({
    description: 'Country code conforms to [ISO 3166-1 alpha-2]',
  }),
  line1: Schema.NullOr(Schema.String),
  line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  locality: Schema.NullOr(Schema.String).annotate({
    description:
      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
  }),
  postal_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The postal code of the address.' }),
  ),
  primary: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
    }),
  ),
})

export type LegalEntityAddressCreateRequest = Schema.Schema.Type<
  typeof LegalEntityAddressCreateRequestSchema
>

export const IdentificationCreateRequestSchema = Schema.Struct({
  documents: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        document_type: Schema.Literals([
          'articles_of_incorporation',
          'certificate_of_good_standing',
          'ein_letter',
          'generic',
          'identification_back',
          'identification_front',
          'proof_of_address',
        ]).annotate({ description: 'A category given to the document, can be `null`.' }),
        file_data: Schema.String.annotate({
          description: 'Base64-encoded file content for the document.',
        }),
        filename: Schema.optionalKey(
          Schema.String.annotate({ description: 'The original filename of the document.' }),
        ),
      }),
    ).annotate({ description: 'A list of documents to attach to the identification.' }),
  ),
  expiration_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date when the Identification is no longer considered valid by the issuing authority.',
    }),
  ),
  id_number: Schema.String.annotate({ description: 'The ID number of identification document.' }),
  id_type: Schema.Literals([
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
  ]).annotate({ description: 'The type of ID number.' }),
  issuing_country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
    }),
  ),
  issuing_region: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The region in which the identifcation was issued.',
    }),
  ),
})

export type IdentificationCreateRequest = Schema.Schema.Type<
  typeof IdentificationCreateRequestSchema
>

type ChildLegalEntityCreateType = {
  addresses?: readonly Schema.Schema.Type<typeof LegalEntityAddressCreateRequestSchema>[]
  bank_settings?: Schema.Schema.Type<typeof LegalEntityBankSettingSchema>
  business_description?: string | null
  business_designation?: 'exempt_financial_institution' | 'non_operating_business'
  business_name?: string | null
  citizenship_country?: string | null
  compliance_details?: { [key: string]: unknown } | null
  connection_id?: string | null
  country_of_incorporation?: string | null
  date_formed?: string | null
  date_of_birth?: string | null
  documents?: readonly {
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
  doing_business_as_names?: readonly string[]
  email?: string | null
  expected_activity_volume?: number | null
  external_id?: string | null
  first_name?: string | null
  identifications?: readonly Schema.Schema.Type<typeof IdentificationCreateRequestSchema>[]
  industry_classifications?: readonly Schema.Schema.Type<
    typeof LegalEntityIndustryClassificationSchema
  >[]
  intended_use?: string | null
  last_name?: string | null
  legal_entity_associations?:
    | readonly Schema.Schema.Type<typeof LegalEntityAssociationInlineCreateRequestSchema>[]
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
  operating_jurisdictions?: readonly string[]
  phone_numbers?: readonly { phone_number?: string }[]
  politically_exposed_person?: boolean | null
  preferred_name?: string | null
  prefix?: string | null
  primary_social_media_sites?: readonly string[]
  regulators?: readonly Schema.Schema.Type<typeof LegalEntityRegulatorSchema>[] | null
  risk_rating?: 'low' | 'medium' | 'high'
  service_provider_legal_entity_id?: string | null
  suffix?: string | null
  terms_of_use?: { accepted_at?: string; ip_address?: string } | null
  third_party_verification?: Schema.Schema.Type<typeof ThirdPartyVerificationSchema>
  third_party_verifications?: readonly Schema.Schema.Type<typeof ThirdPartyVerificationSchema>[]
  ticker_symbol?: string | null
  wealth_and_employment_details?: Schema.Schema.Type<typeof LegalEntityWealthEmploymentDetailSchema>
  website?: string | null
}

export const ChildLegalEntityCreateSchema: Schema.Codec<ChildLegalEntityCreateType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      addresses: Schema.optionalKey(
        Schema.Array(LegalEntityAddressCreateRequestSchema).annotate({
          description: 'A list of addresses for the entity.',
        }),
      ),
      bank_settings: Schema.optionalKey(Schema.NullOr(LegalEntityBankSettingSchema)),
      business_description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'A description of the business.' }),
      ),
      business_designation: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals(['exempt_financial_institution', 'non_operating_business']),
        ).annotate({ description: 'Legal designation associated with the business.' }),
      ),
      business_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The business's legal business name.",
        }),
      ),
      citizenship_country: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The country of citizenship for an individual.',
        }),
      ),
      compliance_details: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ jsonSchemaDeprecated: true }),
      ),
      connection_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
        }),
      ),
      country_of_incorporation: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
          jsonSchemaExamples: ['US'],
        }),
      ),
      date_formed: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: "A business's formation date (YYYY-MM-DD)." }),
      ),
      date_of_birth: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: "An individual's date of birth (YYYY-MM-DD)." }),
      ),
      documents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            document_type: Schema.Literals([
              'articles_of_incorporation',
              'certificate_of_good_standing',
              'ein_letter',
              'generic',
              'identification_back',
              'identification_front',
              'proof_of_address',
            ]).annotate({ description: 'A category given to the document, can be `null`.' }),
            file_data: Schema.String.annotate({
              description: 'Base64-encoded file content for the document.',
            }),
            filename: Schema.optionalKey(
              Schema.String.annotate({ description: 'The original filename of the document.' }),
            ),
          }),
        ).annotate({
          description:
            'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
        }),
      ),
      doing_business_as_names: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description:
              'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
          }),
        ),
      ),
      email: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "The entity's primary email." }),
      ),
      expected_activity_volume: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Monthly expected transaction volume in USD.',
        }),
      ),
      external_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional user-defined 180 character unique identifier.',
        }),
      ),
      first_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's first name." }),
      ),
      identifications: Schema.optionalKey(
        Schema.Array(IdentificationCreateRequestSchema).annotate({
          description: 'A list of identifications for the legal entity.',
        }),
      ),
      industry_classifications: Schema.optionalKey(
        Schema.Array(LegalEntityIndustryClassificationSchema).annotate({
          description: 'A list of industry classifications for the legal entity.',
        }),
      ),
      intended_use: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A description of the intended use of the legal entity.',
        }),
      ),
      last_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's last name." }),
      ),
      legal_entity_associations: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(Schema.suspend(() => LegalEntityAssociationInlineCreateRequestSchema)),
        ).annotate({ description: 'The legal entity associations and its child legal entities.' }),
      ),
      legal_entity_type: Schema.optionalKey(
        Schema.Literals(['business', 'individual']).annotate({
          description: 'The type of legal entity.',
        }),
      ),
      legal_structure: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals([
            'corporation',
            'llc',
            'non_profit',
            'partnership',
            'sole_proprietorship',
            'trust',
          ]),
        ).annotate({ description: "The business's legal structure." }),
      ),
      listed_exchange: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'ISO 10383 market identifier code.' }),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
      ),
      middle_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's middle name." }),
      ),
      operating_jurisdictions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
          jsonSchemaExamples: [['US', 'CA']],
        }),
      ),
      phone_numbers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            phone_number: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              }),
            ),
          }).annotate({ description: 'A list of phone numbers in E.164 format.' }),
        ),
      ),
      politically_exposed_person: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Whether the individual is a politically exposed person.',
        }),
      ),
      preferred_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's preferred name." }),
      ),
      prefix: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's prefix." }),
      ),
      primary_social_media_sites: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "A list of the entity's primary social media URLs.",
        }),
      ),
      regulators: Schema.optionalKey(
        Schema.NullOr(Schema.Array(LegalEntityRegulatorSchema)).annotate({
          description: 'Array of regulatory bodies overseeing this institution.',
        }),
      ),
      risk_rating: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['low', 'medium', 'high'])).annotate({
          description: 'The risk rating of the legal entity. One of low, medium, high.',
        }),
      ),
      service_provider_legal_entity_id: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description: 'The UUID of the parent legal entity in the service provider tree.',
        }),
      ),
      suffix: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's suffix." }),
      ),
      terms_of_use: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            accepted_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              }),
            ),
            ip_address: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              }),
            ),
          }),
        ).annotate({ description: 'Acceptance of terms of use by the legal entity.' }),
      ),
      third_party_verification: Schema.optionalKey(
        Schema.NullOr(ThirdPartyVerificationSchema).annotate({
          description: 'Deprecated. Use `third_party_verifications` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      third_party_verifications: Schema.optionalKey(
        Schema.Array(ThirdPartyVerificationSchema).annotate({
          description: 'A list of third-party verifications run by external vendors.',
        }),
      ),
      ticker_symbol: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Stock ticker symbol for publicly traded companies.',
        }),
      ),
      wealth_and_employment_details: Schema.optionalKey(
        Schema.NullOr(LegalEntityWealthEmploymentDetailSchema),
      ),
      website: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "The entity's primary website URL." }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).length >= 43),
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'addresses',
          'bank_settings',
          'business_description',
          'business_designation',
          'business_name',
          'citizenship_country',
          'compliance_details',
          'connection_id',
          'country_of_incorporation',
          'date_formed',
          'date_of_birth',
          'documents',
          'doing_business_as_names',
          'email',
          'expected_activity_volume',
          'external_id',
          'first_name',
          'identifications',
          'industry_classifications',
          'intended_use',
          'last_name',
          'legal_entity_associations',
          'legal_entity_type',
          'legal_structure',
          'listed_exchange',
          'metadata',
          'middle_name',
          'operating_jurisdictions',
          'phone_numbers',
          'politically_exposed_person',
          'preferred_name',
          'prefix',
          'primary_social_media_sites',
          'regulators',
          'risk_rating',
          'service_provider_legal_entity_id',
          'suffix',
          'terms_of_use',
          'third_party_verification',
          'third_party_verifications',
          'ticker_symbol',
          'wealth_and_employment_details',
          'website',
        ].includes(key),
      ),
    ),
  )

export type ChildLegalEntityCreate = Schema.Schema.Type<typeof ChildLegalEntityCreateSchema>

type LegalEntityAssociationInlineCreateRequestType = {
  child_legal_entity?: Schema.Schema.Type<typeof ChildLegalEntityCreateSchema>
  child_legal_entity_id?: string
  ownership_percentage?: number | null
  relationship_types: readonly ('authorized_signer' | 'beneficial_owner' | 'control_person')[]
  title?: string | null
}

export const LegalEntityAssociationInlineCreateRequestSchema: Schema.Codec<
  LegalEntityAssociationInlineCreateRequestType,
  unknown
> = Schema.Struct({
  child_legal_entity: Schema.optionalKey(
    Schema.suspend(() => ChildLegalEntityCreateSchema).annotate({
      description: 'The child legal entity.',
    }),
  ),
  child_legal_entity_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the child legal entity.' }),
  ),
  ownership_percentage: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: "The child entity's ownership percentage iff they are a beneficial owner.",
    }),
  ),
  relationship_types: Schema.Array(
    Schema.Literals(['authorized_signer', 'beneficial_owner', 'control_person']).annotate({
      description:
        'A list of relationship types for how the child entity relates to parent entity.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The job title of the child entity at the parent entity.',
    }),
  ),
})

export type LegalEntityAssociationInlineCreateRequest = Schema.Schema.Type<
  typeof LegalEntityAssociationInlineCreateRequestSchema
>

export const ConnectionLegalEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    connection_id: Schema.String.annotate({ description: 'The ID of the connection.' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    legal_entity_id: Schema.String.annotate({ description: 'The ID of the legal entity.' }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    status: Schema.Literals(['completed', 'denied', 'failed', 'processing', 'suspended']).annotate({
      description: 'The status of the connection legal entity.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_id: Schema.String.annotate({ description: 'The ID of the legal entity at the vendor.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 10),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'connection_id',
        'created_at',
        'discarded_at',
        'id',
        'legal_entity_id',
        'live_mode',
        'object',
        'status',
        'updated_at',
        'vendor_id',
      ].includes(key),
    ),
  ),
)

export type ConnectionLegalEntity = Schema.Schema.Type<typeof ConnectionLegalEntitySchema>

export const ConnectionLegalEntityCreateRequestSchema = Schema.Struct({
  connection_id: Schema.String.annotate({ description: 'The ID of the connection.' }),
  legal_entity: Schema.optionalKey(
    Schema.Struct({
      addresses: Schema.optionalKey(
        Schema.Array(LegalEntityAddressCreateRequestSchema).annotate({
          description: 'A list of addresses for the entity.',
        }),
      ),
      bank_settings: Schema.optionalKey(Schema.NullOr(LegalEntityBankSettingSchema)),
      business_description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'A description of the business.' }),
      ),
      business_designation: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals(['exempt_financial_institution', 'non_operating_business']),
        ).annotate({ description: 'Legal designation associated with the business.' }),
      ),
      business_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The business's legal business name.",
        }),
      ),
      citizenship_country: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The country of citizenship for an individual.',
        }),
      ),
      compliance_details: Schema.optionalKey(
        Schema.NullOr(Schema.Struct({})).annotate({ jsonSchemaDeprecated: true }),
      ),
      connection_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
        }),
      ),
      country_of_incorporation: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
          jsonSchemaExamples: ['US'],
        }),
      ),
      date_formed: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: "A business's formation date (YYYY-MM-DD)." }),
      ),
      date_of_birth: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: "An individual's date of birth (YYYY-MM-DD)." }),
      ),
      documents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            document_type: Schema.Literals([
              'articles_of_incorporation',
              'certificate_of_good_standing',
              'ein_letter',
              'generic',
              'identification_back',
              'identification_front',
              'proof_of_address',
            ]).annotate({ description: 'A category given to the document, can be `null`.' }),
            file_data: Schema.String.annotate({
              description: 'Base64-encoded file content for the document.',
            }),
            filename: Schema.optionalKey(
              Schema.String.annotate({ description: 'The original filename of the document.' }),
            ),
          }),
        ).annotate({
          description:
            'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
        }),
      ),
      doing_business_as_names: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description:
              'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
          }),
        ),
      ),
      email: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "The entity's primary email." }),
      ),
      expected_activity_volume: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Monthly expected transaction volume in USD.',
        }),
      ),
      external_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional user-defined 180 character unique identifier.',
        }),
      ),
      first_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's first name." }),
      ),
      identifications: Schema.optionalKey(
        Schema.Array(IdentificationCreateRequestSchema).annotate({
          description: 'A list of identifications for the legal entity.',
        }),
      ),
      industry_classifications: Schema.optionalKey(
        Schema.Array(LegalEntityIndustryClassificationSchema).annotate({
          description: 'A list of industry classifications for the legal entity.',
        }),
      ),
      intended_use: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'A description of the intended use of the legal entity.',
        }),
      ),
      last_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's last name." }),
      ),
      legal_entity_associations: Schema.optionalKey(
        Schema.NullOr(Schema.Array(LegalEntityAssociationInlineCreateRequestSchema)).annotate({
          description: 'The legal entity associations and its child legal entities.',
        }),
      ),
      legal_entity_type: Schema.optionalKey(
        Schema.Literals(['business', 'individual']).annotate({
          description: 'The type of legal entity.',
        }),
      ),
      legal_structure: Schema.optionalKey(
        Schema.NullOr(
          Schema.Literals([
            'corporation',
            'llc',
            'non_profit',
            'partnership',
            'sole_proprietorship',
            'trust',
          ]),
        ).annotate({ description: "The business's legal structure." }),
      ),
      listed_exchange: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'ISO 10383 market identifier code.' }),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
      ),
      middle_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's middle name." }),
      ),
      operating_jurisdictions: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
          jsonSchemaExamples: [['US', 'CA']],
        }),
      ),
      phone_numbers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            phone_number: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              }),
            ),
          }).annotate({ description: 'A list of phone numbers in E.164 format.' }),
        ),
      ),
      politically_exposed_person: Schema.optionalKey(
        Schema.NullOr(Schema.Boolean).annotate({
          description: 'Whether the individual is a politically exposed person.',
        }),
      ),
      preferred_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's preferred name." }),
      ),
      prefix: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's prefix." }),
      ),
      primary_social_media_sites: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "A list of the entity's primary social media URLs.",
        }),
      ),
      regulators: Schema.optionalKey(
        Schema.NullOr(Schema.Array(LegalEntityRegulatorSchema)).annotate({
          description: 'Array of regulatory bodies overseeing this institution.',
        }),
      ),
      risk_rating: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['low', 'medium', 'high'])).annotate({
          description: 'The risk rating of the legal entity. One of low, medium, high.',
        }),
      ),
      service_provider_legal_entity_id: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description: 'The UUID of the parent legal entity in the service provider tree.',
        }),
      ),
      suffix: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "An individual's suffix." }),
      ),
      terms_of_use: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            accepted_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              }),
            ),
            ip_address: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              }),
            ),
          }),
        ).annotate({ description: 'Acceptance of terms of use by the legal entity.' }),
      ),
      third_party_verification: Schema.optionalKey(
        Schema.NullOr(ThirdPartyVerificationSchema).annotate({
          description: 'Deprecated. Use `third_party_verifications` instead.',
          jsonSchemaDeprecated: true,
        }),
      ),
      third_party_verifications: Schema.optionalKey(
        Schema.Array(ThirdPartyVerificationSchema).annotate({
          description: 'A list of third-party verifications run by external vendors.',
        }),
      ),
      ticker_symbol: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Stock ticker symbol for publicly traded companies.',
        }),
      ),
      wealth_and_employment_details: Schema.optionalKey(
        Schema.NullOr(LegalEntityWealthEmploymentDetailSchema),
      ),
      website: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: "The entity's primary website URL." }),
      ),
    }).annotate({ description: 'The legal entity.' }),
  ),
  legal_entity_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the legal entity.' }),
  ),
})

export type ConnectionLegalEntityCreateRequest = Schema.Schema.Type<
  typeof ConnectionLegalEntityCreateRequestSchema
>

export const ConnectionLegalEntityUpdateRequestSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literal('processing').annotate({
      description: 'The status of the connection legal entity.',
    }),
  ),
})

export type ConnectionLegalEntityUpdateRequest = Schema.Schema.Type<
  typeof ConnectionLegalEntityUpdateRequestSchema
>

export const CounterpartySchema = Schema.StructWithRest(
  Schema.Struct({
    accounts: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          account_details: Schema.optionalKey(Schema.Array(AccountDetailSchema)),
          account_type: Schema.optionalKey(ExternalAccountTypeSchema),
          card_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          contact_details: Schema.optionalKey(Schema.Array(ContactDetailSchema)),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          discarded_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
          ),
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ledger_account_id: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
            }),
          ),
          live_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "A nickname for the external account. This is only for internal usage and won't affect any payments",
            }),
          ),
          object: Schema.optionalKey(Schema.String),
          party_address: Schema.optionalKey(
            AddressSchema.annotate({
              description: 'The address associated with the owner or `null`.',
            }),
          ),
          party_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The legal name of the entity which owns the account.',
            }),
          ),
          party_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
              description: 'Either `individual` or `business`.',
            }),
          ),
          routing_details: Schema.optionalKey(Schema.Array(RoutingDetailSchema)),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          verification_source: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['ach_prenote', 'microdeposits', 'plaid'])),
          ),
          verification_status: Schema.optionalKey(
            Schema.Literals(['pending_verification', 'unverified', 'verified']),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).length >= 20),
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'account_details',
              'account_type',
              'card_id',
              'contact_details',
              'created_at',
              'discarded_at',
              'external_id',
              'id',
              'ledger_account_id',
              'live_mode',
              'metadata',
              'name',
              'object',
              'party_address',
              'party_name',
              'party_type',
              'routing_details',
              'updated_at',
              'verification_source',
              'verification_status',
            ].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'The accounts for this counterparty.' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    email: Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: "The counterparty's email." }),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    legal_entity_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The id of the legal entity.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Schema.NullOr(Schema.String).annotate({
      description: 'A human friendly name for this counterparty.',
    }),
    object: Schema.String,
    send_remittance_advice: Schema.Boolean.annotate({
      description:
        'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    verification_status: Schema.String.annotate({
      description: 'The verification status of the counterparty.',
      jsonSchemaDeprecated: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 14),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accounts',
        'created_at',
        'discarded_at',
        'email',
        'external_id',
        'id',
        'legal_entity_id',
        'live_mode',
        'metadata',
        'name',
        'object',
        'send_remittance_advice',
        'updated_at',
        'verification_status',
      ].includes(key),
    ),
  ),
)

export type Counterparty = Schema.Schema.Type<typeof CounterpartySchema>

export const CounterpartyCollectAccountRequestSchema = Schema.Struct({
  custom_redirect: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
    }),
  ),
  direction: Schema.Literals(['credit', 'debit']).annotate({
    description:
      'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
  }),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
    }),
  ),
  send_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
    }),
  ),
})

export type CounterpartyCollectAccountRequest = Schema.Schema.Type<
  typeof CounterpartyCollectAccountRequestSchema
>

export const CounterpartyCollectAccountResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    form_link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'This is the link to the secure Modern Treasury form. By default, Modern Treasury will send an email to your counterparty that includes a link to this form. However, if `send_email` is passed as `false` in the body then Modern Treasury will not send the email and you can send it to the counterparty directly.',
    }),
    id: Schema.String.annotate({ description: 'The id of the existing counterparty.' }),
    is_resend: Schema.Boolean.annotate({
      description:
        'This field will be `true` if an email requesting account details has already been sent to this counterparty.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 3),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['form_link', 'id', 'is_resend'].includes(key)),
  ),
)

export type CounterpartyCollectAccountResponse = Schema.Schema.Type<
  typeof CounterpartyCollectAccountResponseSchema
>

export const LegalEntityCreateRequestSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(LegalEntityAddressCreateRequestSchema).annotate({
      description: 'A list of addresses for the entity.',
    }),
  ),
  bank_settings: Schema.optionalKey(Schema.NullOr(LegalEntityBankSettingSchema)),
  business_description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description of the business.' }),
  ),
  business_designation: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['exempt_financial_institution', 'non_operating_business']),
    ).annotate({ description: 'Legal designation associated with the business.' }),
  ),
  business_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The business's legal business name." }),
  ),
  citizenship_country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The country of citizenship for an individual.',
    }),
  ),
  compliance_details: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ jsonSchemaDeprecated: true }),
  ),
  connection_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
    }),
  ),
  country_of_incorporation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      jsonSchemaExamples: ['US'],
    }),
  ),
  date_formed: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "A business's formation date (YYYY-MM-DD)." }),
  ),
  date_of_birth: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "An individual's date of birth (YYYY-MM-DD)." }),
  ),
  documents: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        document_type: Schema.Literals([
          'articles_of_incorporation',
          'certificate_of_good_standing',
          'ein_letter',
          'generic',
          'identification_back',
          'identification_front',
          'proof_of_address',
        ]).annotate({ description: 'A category given to the document, can be `null`.' }),
        file_data: Schema.String.annotate({
          description: 'Base64-encoded file content for the document.',
        }),
        filename: Schema.optionalKey(
          Schema.String.annotate({ description: 'The original filename of the document.' }),
        ),
      }),
    ).annotate({
      description:
        'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
    }),
  ),
  doing_business_as_names: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
      }),
    ),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The entity's primary email." }),
  ),
  expected_activity_volume: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Monthly expected transaction volume in USD.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's first name." }),
  ),
  identifications: Schema.optionalKey(
    Schema.Array(IdentificationCreateRequestSchema).annotate({
      description: 'A list of identifications for the legal entity.',
    }),
  ),
  industry_classifications: Schema.optionalKey(
    Schema.Array(LegalEntityIndustryClassificationSchema).annotate({
      description: 'A list of industry classifications for the legal entity.',
    }),
  ),
  intended_use: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of the intended use of the legal entity.',
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's last name." }),
  ),
  legal_entity_associations: Schema.optionalKey(
    Schema.NullOr(Schema.Array(LegalEntityAssociationInlineCreateRequestSchema)).annotate({
      description: 'The legal entity associations and its child legal entities.',
    }),
  ),
  legal_entity_type: Schema.Literals(['business', 'individual']).annotate({
    description: 'The type of legal entity.',
  }),
  legal_structure: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'corporation',
        'llc',
        'non_profit',
        'partnership',
        'sole_proprietorship',
        'trust',
      ]),
    ).annotate({ description: "The business's legal structure." }),
  ),
  listed_exchange: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'ISO 10383 market identifier code.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  middle_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's middle name." }),
  ),
  operating_jurisdictions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      jsonSchemaExamples: [['US', 'CA']],
    }),
  ),
  phone_numbers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        phone_number: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
          }),
        ),
      }).annotate({ description: 'A list of phone numbers in E.164 format.' }),
    ),
  ),
  politically_exposed_person: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the individual is a politically exposed person.',
    }),
  ),
  preferred_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's preferred name." }),
  ),
  prefix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's prefix." }),
  ),
  primary_social_media_sites: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of the entity's primary social media URLs.",
    }),
  ),
  regulators: Schema.optionalKey(
    Schema.NullOr(Schema.Array(LegalEntityRegulatorSchema)).annotate({
      description: 'Array of regulatory bodies overseeing this institution.',
    }),
  ),
  risk_rating: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['low', 'medium', 'high'])).annotate({
      description: 'The risk rating of the legal entity. One of low, medium, high.',
    }),
  ),
  service_provider_legal_entity_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The UUID of the parent legal entity in the service provider tree.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literal('draft').annotate({
      description:
        "Set to draft to create the legal entity as a draft. Omit to create it as pending. Inline child legal entities take the parent's status.",
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's suffix." }),
  ),
  terms_of_use: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        accepted_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
          }),
        ),
        ip_address: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
          }),
        ),
      }),
    ).annotate({ description: 'Acceptance of terms of use by the legal entity.' }),
  ),
  third_party_verification: Schema.optionalKey(
    Schema.NullOr(ThirdPartyVerificationSchema).annotate({
      description: 'Deprecated. Use `third_party_verifications` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  third_party_verifications: Schema.optionalKey(
    Schema.Array(ThirdPartyVerificationSchema).annotate({
      description: 'A list of third-party verifications run by external vendors.',
    }),
  ),
  ticker_symbol: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Stock ticker symbol for publicly traded companies.',
    }),
  ),
  wealth_and_employment_details: Schema.optionalKey(
    Schema.NullOr(LegalEntityWealthEmploymentDetailSchema),
  ),
  website: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The entity's primary website URL." }),
  ),
})

export type LegalEntityCreateRequest = Schema.Schema.Type<typeof LegalEntityCreateRequestSchema>

export const CounterpartyCreateRequestSchema = Schema.Struct({
  accounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        account_details: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              account_number: Schema.String,
              account_number_type: Schema.optionalKey(
                Schema.Literals([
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
                ]),
              ),
            }),
          ),
        ),
        account_type: Schema.optionalKey(ExternalAccountTypeSchema),
        contact_details: Schema.optionalKey(Schema.Array(ContactDetailCreateRequestSchema)),
        external_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'An optional user-defined 180 character unique identifier.',
          }),
        ),
        ledger_account: Schema.optionalKey(
          LedgerAccountCreateRequestSchema.annotate({
            description:
              'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
          }),
        ),
        metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          }),
        ),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              "A nickname for the external account. This is only for internal usage and won't affect any payments",
          }),
        ),
        party_address: Schema.optionalKey(
          AddressRequestSchema.annotate({ description: 'Required if receiving wire payments.' }),
        ),
        party_identifier: Schema.optionalKey(Schema.String),
        party_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "If this value isn't provided, it will be inherited from the counterparty's name.",
          }),
        ),
        party_type: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
            description: 'Either `individual` or `business`.',
          }),
        ),
        plaid_processor_token: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
          }),
        ),
        routing_details: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              payment_type: Schema.optionalKey(
                Schema.Literals([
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
              ),
              routing_number: Schema.String,
              routing_number_type: Schema.Literals([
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
        ),
      }),
    ).annotate({ description: 'The accounts for this counterparty.' }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ description: "The counterparty's email." }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  legal_entity: Schema.optionalKey(LegalEntityCreateRequestSchema),
  legal_entity_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The id of the legal entity.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'A human friendly name for this counterparty.',
  }),
  send_remittance_advice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
    }),
  ),
  taxpayer_identifier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Either a valid SSN or EIN.' }),
  ),
  verification_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The verification status of the counterparty.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type CounterpartyCreateRequest = Schema.Schema.Type<typeof CounterpartyCreateRequestSchema>

export const CounterpartyUpdateRequestSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'A new email for the counterparty.' }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  legal_entity_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The id of the legal entity.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A new name for the counterparty. Will only update if passed.',
    }),
  ),
  send_remittance_advice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
    }),
  ),
  taxpayer_identifier: Schema.optionalKey(
    Schema.String.annotate({ description: 'Either a valid SSN or EIN.' }),
  ),
})

export type CounterpartyUpdateRequest = Schema.Schema.Type<typeof CounterpartyUpdateRequestSchema>

export const CurrentLedgerAccountBalanceStateSchema = Schema.StructWithRest(
  Schema.Struct({
    balances: LedgerBalancesSchema,
    ledger_account_lock_version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current lock version of the ledger account.',
    }),
    triggered: Schema.Boolean.annotate({
      description:
        "If `true`, the ledger account's balances satisfy the `alert_condition` at this lock version.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 3),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['balances', 'ledger_account_lock_version', 'triggered'].includes(key),
    ),
  ),
)

export type CurrentLedgerAccountBalanceState = Schema.Schema.Type<
  typeof CurrentLedgerAccountBalanceStateSchema
>

export const DocumentCreateRequestSchema = Schema.Struct({
  document_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'A category given to the document, can be `null`.' }),
  ),
  documentable_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier for the associated object.' }),
  ),
  documentable_type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  file: Schema.instanceOf(File),
})

export type DocumentCreateRequest = Schema.Schema.Type<typeof DocumentCreateRequestSchema>

export const EmbeddableFlowSchema = Schema.StructWithRest(
  Schema.Struct({
    client_token: Schema.String,
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expires_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    options: Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          legal_entity_id: Schema.String.check(Schema.isUUID()),
          type: Schema.Literal('individual'),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['legal_entity_id', 'type'].includes(key)),
        ),
      ),
      Schema.StructWithRest(
        Schema.Struct({
          counterparty_id: Schema.NullOr(Schema.String.check(Schema.isUUID())),
          external_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())),
          payment_types: Schema.Array(Schema.String),
          receiving_countries: Schema.Array(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'counterparty_id',
              'external_account_id',
              'payment_types',
              'receiving_countries',
            ].includes(key),
          ),
        ),
      ),
      Schema.StructWithRest(
        Schema.Struct({
          amount: Schema.Number.check(Schema.isInt()),
          counterparty_id: Schema.NullOr(Schema.String.check(Schema.isUUID())),
          currency: Schema.String,
          direction: Schema.Literals(['credit', 'debit']),
          due_date: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          effective_date_selection_enabled: Schema.Boolean,
          existing_external_accounts_filter: Schema.NullOr(Schema.Literal('verified')),
          external_account_collection: Schema.Literals(['enabled', 'disabled']),
          originating_account_id: Schema.String.check(Schema.isUUID()),
          payment_order_id: Schema.NullOr(Schema.String.check(Schema.isUUID())),
          receiving_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())),
          selected_effective_date: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'amount',
              'counterparty_id',
              'currency',
              'direction',
              'due_date',
              'effective_date_selection_enabled',
              'existing_external_accounts_filter',
              'external_account_collection',
              'originating_account_id',
              'payment_order_id',
              'receiving_account_id',
              'selected_effective_date',
            ].includes(key),
          ),
        ),
      ),
    ]),
    status: Schema.Literals(['cancelled', 'completed', 'expired', 'pending']).annotate({
      description: 'The current status of the underlying flow.',
    }),
    template: Schema.Literals(['legal_entity_onboarding', 'account_collection', 'payment']),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 10),
  Schema.makeFilter((input) => Object.keys(input).length <= 10),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'client_token',
        'created_at',
        'expires_at',
        'id',
        'live_mode',
        'object',
        'options',
        'status',
        'template',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type EmbeddableFlow = Schema.Schema.Type<typeof EmbeddableFlowSchema>

export const PaymentFlowCreateRequestSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Required. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
  }),
  counterparty_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Required. The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this model.',
  }),
  currency: Schema.String.annotate({ description: 'Required. The currency of the payment.' }),
  direction: Schema.Literals(['credit', 'debit']).annotate({
    description:
      "Required. Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
  }),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Optional. Can only be passed in when `effective_date_selection_enabled` is `true`. When set, the due date is shown to your end-user in the pre-built UI as they are selecting a payment `effective_date`.',
    }),
  ),
  originating_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: "Required. The ID of one of your organization's internal accounts.",
  }),
})

export type PaymentFlowCreateRequest = Schema.Schema.Type<typeof PaymentFlowCreateRequestSchema>

export const EmbeddableFlowCreateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    options: Schema.Union([
      AccountCollectionFlowCreateRequestSchema,
      PaymentFlowCreateRequestSchema,
      Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('individual') }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))),
      ),
    ]).annotate({ description: "The parameters for the selected template's flow." }),
    template: Schema.Literals(['legal_entity_onboarding', 'account_collection', 'payment']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['options', 'template'].includes(key)),
  ),
)

export type EmbeddableFlowCreateRequest = Schema.Schema.Type<
  typeof EmbeddableFlowCreateRequestSchema
>

export const EmbeddableFlowUpdateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literal('cancelled').annotate({
      description:
        'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))

export type EmbeddableFlowUpdateRequest = Schema.Schema.Type<
  typeof EmbeddableFlowUpdateRequestSchema
>

export const ErrorMessageSchema = Schema.Struct({
  errors: Schema.Struct({
    code: Schema.optionalKey(
      Schema.Literals([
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
      ]),
    ),
    message: Schema.optionalKey(Schema.String),
    parameter: Schema.optionalKey(Schema.String),
  }),
})

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const EventSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    data: Schema.Unknown.annotate({ description: 'The body of the event.' }),
    entity_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the entity for the event.',
    }),
    event_name: Schema.String.annotate({ description: 'The name of the event.' }),
    event_time: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time of the event.' }),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    resource: Schema.String.annotate({ description: 'The type of resource for the event.' }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 10),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'data',
        'entity_id',
        'event_name',
        'event_time',
        'id',
        'live_mode',
        'object',
        'resource',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ExternalAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    account_details: Schema.Array(AccountDetailSchema),
    account_type: ExternalAccountTypeSchema,
    card_id: Schema.NullOr(Schema.String.check(Schema.isUUID())),
    contact_details: Schema.Array(ContactDetailSchema),
    counterparty_id: Schema.NullOr(Schema.String.check(Schema.isUUID())),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Schema.NullOr(Schema.String).annotate({
      description:
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
    }),
    object: Schema.String,
    party_address: AddressSchema.annotate({
      description: 'The address associated with the owner or `null`.',
    }),
    party_name: Schema.String.annotate({
      description: 'The legal name of the entity which owns the account.',
    }),
    party_type: Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
      description: 'Either `individual` or `business`.',
    }),
    routing_details: Schema.Array(RoutingDetailSchema),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    verification_source: Schema.NullOr(Schema.Literals(['ach_prenote', 'microdeposits', 'plaid'])),
    verification_status: Schema.Literals(['pending_verification', 'unverified', 'verified']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 21),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account_details',
        'account_type',
        'card_id',
        'contact_details',
        'counterparty_id',
        'created_at',
        'discarded_at',
        'external_id',
        'id',
        'ledger_account_id',
        'live_mode',
        'metadata',
        'name',
        'object',
        'party_address',
        'party_name',
        'party_type',
        'routing_details',
        'updated_at',
        'verification_source',
        'verification_status',
      ].includes(key),
    ),
  ),
)

export type ExternalAccount = Schema.Schema.Type<typeof ExternalAccountSchema>

export const ExternalAccountCompleteVerificationRequestSchema = Schema.Struct({
  amounts: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt()))
      .check(Schema.isMaxLength(2))
      .annotate({ jsonSchemaExamples: [[2, 4]] }),
  ),
})

export type ExternalAccountCompleteVerificationRequest = Schema.Schema.Type<
  typeof ExternalAccountCompleteVerificationRequestSchema
>

export const ExternalAccountCreateRequestSchema = Schema.Struct({
  account_details: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        account_number: Schema.String,
        account_number_type: Schema.optionalKey(
          Schema.Literals([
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
          ]),
        ),
      }),
    ),
  ),
  account_type: Schema.optionalKey(ExternalAccountTypeSchema),
  contact_details: Schema.optionalKey(Schema.Array(ContactDetailCreateRequestSchema)),
  counterparty_id: Schema.NullOr(Schema.String.check(Schema.isUUID())),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  ledger_account: Schema.optionalKey(
    LedgerAccountCreateRequestSchema.annotate({
      description:
        'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
    }),
  ),
  party_address: Schema.optionalKey(
    AddressRequestSchema.annotate({ description: 'Required if receiving wire payments.' }),
  ),
  party_identifier: Schema.optionalKey(Schema.String),
  party_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If this value isn't provided, it will be inherited from the counterparty's name.",
    }),
  ),
  party_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
      description: 'Either `individual` or `business`.',
    }),
  ),
  plaid_processor_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
    }),
  ),
  routing_details: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        payment_type: Schema.optionalKey(
          Schema.Literals([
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
        ),
        routing_number: Schema.String,
        routing_number_type: Schema.Literals([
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
  ),
})

export type ExternalAccountCreateRequest = Schema.Schema.Type<
  typeof ExternalAccountCreateRequestSchema
>

export const ExternalAccountUpdateRequestSchema = Schema.Struct({
  account_type: Schema.optionalKey(ExternalAccountTypeSchema),
  counterparty_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
    }),
  ),
  party_address: Schema.optionalKey(Schema.NullOr(AddressRequestSchema)),
  party_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If this value isn't provided, it will be inherited from the counterparty's name.",
    }),
  ),
  party_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
      description: 'Either `individual` or `business`.',
    }),
  ),
})

export type ExternalAccountUpdateRequest = Schema.Schema.Type<
  typeof ExternalAccountUpdateRequestSchema
>

export const ExternalAccountVerificationAttemptSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    external_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the external account.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    originating_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the internal account where the micro-deposits originate from.',
    }),
    payment_type: Schema.Literals([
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
    ]).annotate({
      description:
        'The type of payment that can be made to this account. Can be `ach`, `eft`, or `rtp`.',
    }),
    priority: Schema.NullOr(Schema.Literals(['high', 'normal'])).annotate({
      description: 'The priority of the payment. Can be `normal` or `high`.',
    }),
    status: Schema.Literals(['cancelled', 'failed', 'pending_verification', 'verified']).annotate({
      description:
        'The status of the verification attempt. Can be `pending_verification`, `verified`, `failed`, or `cancelled`.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 10),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'external_account_id',
        'id',
        'live_mode',
        'object',
        'originating_account_id',
        'payment_type',
        'priority',
        'status',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type ExternalAccountVerificationAttempt = Schema.Schema.Type<
  typeof ExternalAccountVerificationAttemptSchema
>

export const ExternalAccountVerifyRequestSchema = Schema.Struct({
  currency: Schema.optionalKey(
    CurrencySchema.annotate({
      description: 'Defaults to the currency of the originating account.',
    }),
  ),
  fallback_type: Schema.optionalKey(
    Schema.Literal('ach').annotate({
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
    }),
  ),
  originating_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
  }),
  payment_type: Schema.Literals([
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
  ]).annotate({ description: 'Can be `ach`, `eft`, or `rtp`.' }),
  priority: Schema.optionalKey(
    Schema.Literals(['high', 'normal']).annotate({
      description:
        'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
    }),
  ),
})

export type ExternalAccountVerifyRequest = Schema.Schema.Type<
  typeof ExternalAccountVerifyRequestSchema
>

export const ForeignExchangeQuoteSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    effective_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp until when the quoted rate is valid.' }),
    expires_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp until which the quote must be booked by.' }),
    foreign_exchange_indicator: Schema.String.annotate({
      description:
        'Either `fixed_to_variable` if the `base_amount` was specified, or `variable_to_fixed` if the `target_amount` was specified when requesting the quote.',
    }),
    foreign_exchange_rate: ForeignExchangeRateSchema.annotate({
      description: 'The serialized rate information represented by this quote.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID for the `InternalAccount` this quote is associated with.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'This vendor assigned ID for this quote.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'effective_at',
        'expires_at',
        'foreign_exchange_indicator',
        'foreign_exchange_rate',
        'id',
        'internal_account_id',
        'live_mode',
        'metadata',
        'object',
        'updated_at',
        'vendor_id',
      ].includes(key),
    ),
  ),
)

export type ForeignExchangeQuote = Schema.Schema.Type<typeof ForeignExchangeQuoteSchema>

export const ForeignExchangeQuoteCreateRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    base_amount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
      }),
    ),
    base_currency: Schema.optionalKey(
      CurrencySchema.annotate({
        description: 'Currency to convert, often called the "sell" currency.',
      }),
    ),
    effective_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp until when the quoted rate is valid.' }),
    ),
    internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID for the `InternalAccount` this quote is associated with.',
    }),
    target_amount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
      }),
    ),
    target_currency: CurrencySchema.annotate({
      description: 'Currency to convert the `base_currency` to, often called the "buy" currency.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'base_amount',
        'base_currency',
        'effective_at',
        'internal_account_id',
        'target_amount',
        'target_currency',
      ].includes(key),
    ),
  ),
)

export type ForeignExchangeQuoteCreateRequest = Schema.Schema.Type<
  typeof ForeignExchangeQuoteCreateRequestSchema
>

export const IdentificationUpdateRequestSchema = Schema.Struct({
  expiration_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date when the Identification is no longer considered valid by the issuing authority.',
    }),
  ),
  id_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID number of identification document.' }),
  ),
  id_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of ID number.' }),
  ),
  issuing_country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
    }),
  ),
  issuing_region: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The region in which the identifcation was issued.',
    }),
  ),
})

export type IdentificationUpdateRequest = Schema.Schema.Type<
  typeof IdentificationUpdateRequestSchema
>

export const IncomingPaymentDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    as_of_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date on which the corresponding transaction will occur.' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: CurrencySchema.annotate({
      description: 'The currency of the incoming payment detail.',
    }),
    data: Schema.Unknown.annotate({
      description: 'The raw data from the payment pre-notification file that we get from the bank.',
    }),
    direction: Schema.Literals(['credit', 'debit']).annotate({
      description: 'One of `credit` or `debit`.',
    }),
    failure_reason: Schema.NullOr(Schema.String).annotate({
      description: 'The reason the incoming payment detail failed, or `null`.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of the Internal Account for the incoming payment detail. This is always present.',
    }),
    ledger_transaction_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of the ledger transaction linked to the incoming payment detail or `null`.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    originating_account_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The account number of the originating account for the incoming payment detail.',
      }),
    ),
    originating_account_number_safe: Schema.NullOr(Schema.String).annotate({
      description:
        'The last 4 digits of the originating account_number for the incoming payment detail.',
    }),
    originating_account_number_type: Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({
      description: 'The type of the originating account number for the incoming payment detail.',
    }),
    originating_party_address: Schema.optionalKey(
      Schema.NullOr(AddressSchema).annotate({
        description:
          'The address of the originating party for the incoming payment detail, or `null`.',
      }),
    ),
    originating_party_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the originating party for the incoming payment detail.',
      }),
    ),
    originating_party_vendor_identifier: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The vendor-assigned identifier for the originating party of the incoming payment detail, or `null`.',
      }),
    ),
    originating_routing_number: Schema.NullOr(Schema.String).annotate({
      description: 'The routing number of the originating account for the incoming payment detail.',
    }),
    originating_routing_number_type: Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description: 'The type of the originating routing number for the incoming payment detail.',
    }),
    receiving_account_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The account number of the receiving account for the incoming payment detail, or `null`.',
      }),
    ),
    receiving_account_number_safe: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The last 4 digits of the receiving account number for the incoming payment detail, or `null`.',
      }),
    ),
    reconciliation_status: Schema.Literals([
      'unreconciled',
      'tentatively_reconciled',
      'reconciled',
    ]).annotate({
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
    }),
    status: Schema.Literals(['completed', 'failed', 'held', 'pending', 'returned']).annotate({
      description:
        'The current status of the incoming payment order. One of `pending`, `completed`, `returned`, `failed`, or `held`.',
    }),
    subtype: Schema.NullOr(Schema.String).annotate({
      description:
        'An additional layer of classification for the type of incoming payment detail. For example, a `type` of `stablecoin` may have a `subtype` of `ethereum` or `solana`.',
    }),
    transaction_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the reconciled Transaction or `null`.',
    }),
    transaction_line_item_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the reconciled Transaction Line Item or `null`.',
    }),
    type: Schema.Literals([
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
    ]).annotate({
      description: 'One of: `ach`, `book`, `check`, `eft`, `rtp`, `sepa`, or `wire`.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The identifier of the vendor bank.',
    }),
    virtual_account: Schema.NullOr(VirtualAccountSchema).annotate({
      description:
        'If the incoming payment detail is in a virtual account, the serialized virtual account object.',
    }),
    virtual_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'If the incoming payment detail is in a virtual account, the ID of the Virtual Account.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 27),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'as_of_date',
        'created_at',
        'currency',
        'data',
        'direction',
        'failure_reason',
        'id',
        'internal_account_id',
        'ledger_transaction_id',
        'live_mode',
        'metadata',
        'object',
        'originating_account_number',
        'originating_account_number_safe',
        'originating_account_number_type',
        'originating_party_address',
        'originating_party_name',
        'originating_party_vendor_identifier',
        'originating_routing_number',
        'originating_routing_number_type',
        'receiving_account_number',
        'receiving_account_number_safe',
        'reconciliation_status',
        'status',
        'subtype',
        'transaction_id',
        'transaction_line_item_id',
        'type',
        'updated_at',
        'vendor_id',
        'virtual_account',
        'virtual_account_id',
      ].includes(key),
    ),
  ),
)

export type IncomingPaymentDetail = Schema.Schema.Type<typeof IncomingPaymentDetailSchema>

export const IncomingPaymentDetailCreateRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
  ),
  as_of_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: 'Defaults to today.' }),
  ),
  currency: Schema.optionalKey(
    Schema.NullOr(
      CurrencySchema.annotate({
        description: 'Defaults to the currency of the originating account.',
      }),
    ),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'An object passed through to the simulated IPD that could reflect what a vendor would pass. For `type: check` with `subtype: lockbox` (sandbox Modern Treasury payment accounts only), `data` must include `payor_name`, otherwise the request returns 422.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Defaults to a random description.' }),
  ),
  direction: Schema.optionalKey(
    Schema.Literals(['credit', 'debit']).annotate({ description: 'One of `credit`, `debit`.' }),
  ),
  internal_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of one of your internal accounts.',
    }),
  ),
  subtype: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An additional layer of classification for the type of incoming payment detail, e.g. `ethereum` for a `stablecoin` type. For `type: check`, `subtype: lockbox` simulates a lockbox check deposit.',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({ description: 'One of `ach`, `wire`, `check`.' }),
  virtual_account_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'An optional parameter to associate the incoming payment detail to a virtual account.',
    }),
  ),
})

export type IncomingPaymentDetailCreateRequest = Schema.Schema.Type<
  typeof IncomingPaymentDetailCreateRequestSchema
>

export const IncomingPaymentDetailUpdateRequestSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
})

export type IncomingPaymentDetailUpdateRequest = Schema.Schema.Type<
  typeof IncomingPaymentDetailUpdateRequestSchema
>

export const InternalAccountCreateRequestSchema = Schema.Struct({
  account_capabilities: Schema.optionalKey(
    Schema.Array(AccountCapabilitySchema).annotate({
      description:
        'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
    }),
  ),
  account_type: Schema.optionalKey(
    Schema.Literals([
      'cash',
      'checking',
      'general_ledger',
      'loan',
      'non_resident',
      'other',
      'overdraft',
      'savings',
    ]).annotate({
      description:
        'The account type, used to provision the appropriate account at the financial institution.',
      jsonSchemaExamples: ['checking'],
    }),
  ),
  allowed_ach_debit_company_ids: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10, {
            expected: 'a string of at most 10 characters',
          }),
        ),
      ),
    ).annotate({
      description:
        'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
    }),
  ),
  connection_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the financial institution the account belongs to. If not provided, defaults to the default connection, or the sole connection if only one exists.',
    }),
  ),
  counterparty_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Counterparty associated to this account.' }),
  ),
  currency: Schema.Literals(['USD', 'CAD', 'USDC', 'USDT', 'PYUSD', 'USDG']).annotate({
    description: 'The currency of the internal account. Supports fiat and stablecoin currencies.',
    jsonSchemaExamples: ['USD'],
  }),
  debitable: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  legal_entity_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The LegalEntity associated to this account.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: Schema.String.annotate({ description: 'The nickname of the account.' }),
  parent_account_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The parent internal account of this new account.' }),
  ),
  party_address: Schema.optionalKey(
    Schema.Struct({
      country: Schema.String.annotate({
        description: 'Country code conforms to [ISO 3166-1 alpha-2]',
      }),
      line1: Schema.String,
      line2: Schema.optionalKey(Schema.String),
      locality: Schema.String.annotate({
        description:
          'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      }),
      postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
      region: Schema.String.annotate({
        description:
          'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      }),
    }).annotate({ description: 'The address associated with the owner or null.' }),
  ),
  party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The legal name of the entity which owns the account.',
    }),
  ),
  party_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['individual', 'business'])).annotate({
      description:
        'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
    }),
  ),
  requested_account_number_types: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'arbitrum_address',
        'avalanche_address',
        'base_address',
        'ethereum_address',
        'polygon_address',
        'solana_address',
      ]),
    ).annotate({ description: 'An array of account number types requested for provisioning.' }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'The account title at the financial institution, used in place of the party name. Defaults to the party name if not set. Only applicable to accounts created under supported connections. Please reach out to your customer success manager to enable this capability for your program.',
    }),
  ),
  vendor_attributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A hash of vendor specific attributes that will be used when creating the account at the vendor specified by the given connection.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
})

export type InternalAccountCreateRequest = Schema.Schema.Type<
  typeof InternalAccountCreateRequestSchema
>

export const InternalAccountUpdateRequestSchema = Schema.Struct({
  allowed_ach_debit_company_ids: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10, {
            expected: 'a string of at most 10 characters',
          }),
        ),
      ),
    ).annotate({
      description:
        'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
    }),
  ),
  contra_ledger_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Contra Ledger Account associated to this account.',
    }),
  ),
  counterparty_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Counterparty associated to this account.' }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  ledger_account_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Ledger Account associated to this account.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The nickname for the internal account.' }),
  ),
  parent_account_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The parent internal account for this account.' }),
  ),
  party_address: Schema.optionalKey(
    Schema.NullOr(AddressRequestSchema).annotate({
      description:
        "The address associated with the owner of the internal account. Updating this value does not guarantee that the new address matches the address on record with the account's bank; you are responsible for verifying that the address is accurate.",
    }),
  ),
  party_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['individual', 'business'])).annotate({
      description:
        'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literal('pending_closure').annotate({
      description:
        'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
    }),
  ),
})

export type InternalAccountUpdateRequest = Schema.Schema.Type<
  typeof InternalAccountUpdateRequestSchema
>

export const InvoiceSchema = Schema.StructWithRest(
  Schema.Struct({
    amount_paid: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Amount paid on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
    }),
    amount_remaining: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Amount remaining due on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
    }),
    contact_details: Schema.Array(ContactDetailSchema).annotate({
      description: "The invoicer's contact details displayed at the top of the invoice.",
    }),
    counterparty_billing_address: Schema.NullOr(
      Schema.Struct({
        country: Schema.String.annotate({
          description: 'Country code conforms to [ISO 3166-1 alpha-2]',
        }),
        line1: Schema.String,
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.String.annotate({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
        region: Schema.String.annotate({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      }),
    ).annotate({ description: "The counterparty's billing address." }),
    counterparty_id: Schema.String.annotate({
      description: 'The ID of the counterparty receiving the invoice.',
    }),
    counterparty_shipping_address: Schema.NullOr(
      Schema.Struct({
        country: Schema.String.annotate({
          description: 'Country code conforms to [ISO 3166-1 alpha-2]',
        }),
        line1: Schema.String,
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.String.annotate({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
        region: Schema.String.annotate({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      }),
    ).annotate({
      description: "The counterparty's shipping address where physical goods should be delivered.",
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: CurrencySchema.annotate({
      description:
        'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
    }),
    description: Schema.String.annotate({
      description: 'An optional free-form description of the invoice.',
    }),
    due_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'A future date by when the invoice needs to be paid.' }),
    expected_payments: Schema.Array(ExpectedPaymentSchema).annotate({
      description: 'The expected payments created for an unpaid invoice.',
    }),
    fallback_payment_method: Schema.NullOr(Schema.String).annotate({
      description:
        'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
    }),
    hosted_url: Schema.String.annotate({
      description: 'The URL of the hosted web UI where the invoice can be viewed.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    invoicer_address: Schema.NullOr(
      Schema.Struct({
        country: Schema.String.annotate({
          description: 'Country code conforms to [ISO 3166-1 alpha-2]',
        }),
        line1: Schema.String,
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.String.annotate({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
        region: Schema.String.annotate({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      }),
    ).annotate({ description: "The invoice issuer's business address." }),
    invoicer_name: Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the issuer for the invoice. Defaults to the name of the Organization.',
    }),
    issued_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The time at which the invoice was issued.' }),
    ledger_account_settlement_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ledger account settlement object linked to the invoice.',
      jsonSchemaDeprecated: true,
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    notification_email_addresses: Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
    }),
    notifications_enabled: Schema.Boolean.annotate({
      description:
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
    }),
    number: Schema.String.annotate({
      description: 'A unique record number assigned to each invoice that is issued.',
    }),
    object: Schema.String,
    originating_account_id: Schema.String.annotate({
      description: 'The ID of the internal account the invoice should be paid to.',
    }),
    paid_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The time at which the invoice was paid.' }),
    payment_effective_date: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
    payment_method: Schema.NullOr(Schema.Literals(['ui', 'manual', 'automatic'])).annotate({
      description:
        'When opening an invoice, whether to show the embedded payment UI , automatically debit the recipient, or rely on manual payment from the recipient.',
    }),
    payment_orders: Schema.Array(PaymentOrderSchema).annotate({
      description:
        'The payment orders created for paying the invoice through the invoice payment UI.',
    }),
    payment_type: Schema.NullOr(Schema.Literals(['eft', 'ach'])).annotate({
      description: 'One of `ach` or `eft`.',
    }),
    pdf_url: Schema.NullOr(Schema.String).annotate({
      description: 'The URL where the invoice PDF can be downloaded.',
    }),
    receiving_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The receiving account ID. Can be an `internal_account`.',
    }),
    recipient_email: Schema.NullOr(Schema.String).annotate({
      description:
        "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    }),
    recipient_name: Schema.NullOr(Schema.String).annotate({
      description:
        "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    }),
    remind_after_overdue_days: Schema.NullOr(
      Schema.Array(Schema.Number.check(Schema.isInt())),
    ).annotate({
      description:
        'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
    }),
    status: Schema.Literals([
      'draft',
      'paid',
      'partially_paid',
      'payment_pending',
      'unpaid',
      'voided',
    ]).annotate({ description: 'The status of the invoice.' }),
    total_amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Total amount due in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
    }),
    transaction_line_item_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description: 'IDs of transaction line items associated with an invoice.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    virtual_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the virtual account the invoice should be paid to.',
    }),
    voided_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The time at which the invoice was voided.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 41),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount_paid',
        'amount_remaining',
        'contact_details',
        'counterparty_billing_address',
        'counterparty_id',
        'counterparty_shipping_address',
        'created_at',
        'currency',
        'description',
        'due_date',
        'expected_payments',
        'fallback_payment_method',
        'hosted_url',
        'id',
        'invoicer_address',
        'invoicer_name',
        'issued_at',
        'ledger_account_settlement_id',
        'live_mode',
        'metadata',
        'notification_email_addresses',
        'notifications_enabled',
        'number',
        'object',
        'originating_account_id',
        'paid_at',
        'payment_effective_date',
        'payment_method',
        'payment_orders',
        'payment_type',
        'pdf_url',
        'receiving_account_id',
        'recipient_email',
        'recipient_name',
        'remind_after_overdue_days',
        'status',
        'total_amount',
        'transaction_line_item_ids',
        'updated_at',
        'virtual_account_id',
        'voided_at',
      ].includes(key),
    ),
  ),
)

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const InvoiceLineItemCreateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional free-form description of the line item.' }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the line item, typically a product or SKU name.',
  }),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
    }),
  ),
  unit_amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
  }),
  unit_amount_decimal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
    }),
  ),
})

export type InvoiceLineItemCreateRequest = Schema.Schema.Type<
  typeof InvoiceLineItemCreateRequestSchema
>

export const InvoiceCreateRequestSchema = Schema.Struct({
  auto_advance: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'When true, the invoice will progress to unpaid automatically and cannot be edited after entering that state. If the invoice fails to progress to unpaid, the errors will be returned and the invoice will not be created.',
    }),
  ),
  contact_details: Schema.optionalKey(
    Schema.Array(ContactDetailSchema).annotate({
      description: "The invoicer's contact details displayed at the top of the invoice.",
    }),
  ),
  counterparty_billing_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.String.annotate({
          description: 'Country code conforms to [ISO 3166-1 alpha-2]',
        }),
        line1: Schema.String,
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.String.annotate({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
        region: Schema.String.annotate({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      }),
    ).annotate({ description: "The counterparty's billing address." }),
  ),
  counterparty_id: Schema.String.annotate({
    description: 'The ID of the counterparty receiving the invoice.',
  }),
  counterparty_shipping_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.String.annotate({
          description: 'Country code conforms to [ISO 3166-1 alpha-2]',
        }),
        line1: Schema.String,
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.String.annotate({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
        region: Schema.String.annotate({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      }),
    ).annotate({
      description: "The counterparty's shipping address where physical goods should be delivered.",
    }),
  ),
  currency: Schema.optionalKey(
    CurrencySchema.annotate({
      description:
        'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A free-form description of the invoice.' }),
  ),
  due_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'A future date by when the invoice needs to be paid.' }),
  fallback_payment_method: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
    }),
  ),
  invoice_line_items: Schema.optionalKey(
    Schema.NullOr(Schema.Array(InvoiceLineItemCreateRequestSchema)).annotate({
      description:
        'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
    }),
  ),
  invoicer_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.String.annotate({
          description: 'Country code conforms to [ISO 3166-1 alpha-2]',
        }),
        line1: Schema.String,
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.String.annotate({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
        region: Schema.String.annotate({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      }),
    ).annotate({ description: "The invoice issuer's business address." }),
  ),
  invoicer_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the issuer for the invoice. Defaults to the name of the Organization.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  notification_email_addresses: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
    }),
  ),
  notifications_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
    }),
  ),
  originating_account_id: Schema.String.annotate({
    description: 'The ID of the internal account the invoice should be paid to.',
  }),
  payment_effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  payment_method: Schema.optionalKey(
    Schema.Literals(['ui', 'manual', 'automatic']).annotate({
      description:
        "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
    }),
  ),
  payment_type: Schema.optionalKey(PaymentOrderTypeSchema),
  receiving_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The receiving account ID. Can be an `external_account`.',
    }),
  ),
  recipient_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    }),
  ),
  recipient_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    }),
  ),
  remind_after_overdue_days: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
    }),
  ),
  virtual_account_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the virtual account the invoice should be paid to.',
    }),
  ),
})

export type InvoiceCreateRequest = Schema.Schema.Type<typeof InvoiceCreateRequestSchema>

export const InvoiceLineItemSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The total amount for this line item specified in the invoice currency's smallest unit.",
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.String.annotate({
      description: 'An optional free-form description of the line item.',
    }),
    direction: Schema.String.annotate({
      description:
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
    }),
    id: Schema.String.check(Schema.isUUID()),
    invoice_id: Schema.String.annotate({
      description: 'The ID of the invoice for this line item.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Schema.String.annotate({
      description: 'The name of the line item, typically a product or SKU name.',
    }),
    object: Schema.String,
    quantity: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
    }),
    unit_amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
    }),
    unit_amount_decimal: Schema.String.annotate({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 14),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'created_at',
        'description',
        'direction',
        'id',
        'invoice_id',
        'live_mode',
        'metadata',
        'name',
        'object',
        'quantity',
        'unit_amount',
        'unit_amount_decimal',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type InvoiceLineItem = Schema.Schema.Type<typeof InvoiceLineItemSchema>

export const InvoiceLineItemUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional free-form description of the line item.' }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the line item, typically a product or SKU name.',
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
    }),
  ),
  unit_amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
    }),
  ),
  unit_amount_decimal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
    }),
  ),
})

export type InvoiceLineItemUpdateRequest = Schema.Schema.Type<
  typeof InvoiceLineItemUpdateRequestSchema
>

export const InvoiceUpdateRequestSchema = Schema.Struct({
  contact_details: Schema.optionalKey(
    Schema.Array(ContactDetailSchema).annotate({
      description: "The invoicer's contact details displayed at the top of the invoice.",
    }),
  ),
  counterparty_billing_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.String.annotate({
          description: 'Country code conforms to [ISO 3166-1 alpha-2]',
        }),
        line1: Schema.String,
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.String.annotate({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
        region: Schema.String.annotate({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      }),
    ).annotate({ description: "The counterparty's billing address." }),
  ),
  counterparty_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the counterparty receiving the invoice.' }),
  ),
  counterparty_shipping_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.String.annotate({
          description: 'Country code conforms to [ISO 3166-1 alpha-2]',
        }),
        line1: Schema.String,
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.String.annotate({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
        region: Schema.String.annotate({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      }),
    ).annotate({
      description: "The counterparty's shipping address where physical goods should be delivered.",
    }),
  ),
  currency: Schema.optionalKey(
    CurrencySchema.annotate({
      description:
        'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A free-form description of the invoice.' }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'A future date by when the invoice needs to be paid.' }),
  ),
  fallback_payment_method: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
    }),
  ),
  invoice_line_items: Schema.optionalKey(
    Schema.NullOr(Schema.Array(InvoiceLineItemCreateRequestSchema)).annotate({
      description:
        'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
    }),
  ),
  invoicer_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.String.annotate({
          description: 'Country code conforms to [ISO 3166-1 alpha-2]',
        }),
        line1: Schema.String,
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.String.annotate({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        postal_code: Schema.String.annotate({ description: 'The postal code of the address.' }),
        region: Schema.String.annotate({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
      }),
    ).annotate({ description: "The invoice issuer's business address." }),
  ),
  invoicer_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the issuer for the invoice. Defaults to the name of the Organization.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  notification_email_addresses: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
    }),
  ),
  notifications_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
    }),
  ),
  originating_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the internal account the invoice should be paid to.',
    }),
  ),
  payment_effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  payment_method: Schema.optionalKey(
    Schema.Literals(['ui', 'manual', 'automatic']).annotate({
      description:
        "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
    }),
  ),
  payment_type: Schema.optionalKey(PaymentOrderTypeSchema),
  receiving_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The receiving account ID. Can be an `external_account`.',
    }),
  ),
  recipient_email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    }),
  ),
  recipient_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
    }),
  ),
  remind_after_overdue_days: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
    }),
  ),
  virtual_account_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the virtual account the invoice should be paid to.',
    }),
  ),
})

export type InvoiceUpdateRequest = Schema.Schema.Type<typeof InvoiceUpdateRequestSchema>

export const LedgerSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'An optional free-form description for internal use.',
    }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Schema.String.annotate({ description: 'The name of the ledger.' }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 9),
  Schema.makeFilter((input) => Object.keys(input).length <= 11),
)

export type Ledger = Schema.Schema.Type<typeof LedgerSchema>

export const LedgerAccountBalanceMonitorSchema = Schema.StructWithRest(
  Schema.Struct({
    alert_condition: AlertConditionSchema.annotate({
      description:
        'Describes the condition that must be satisfied for the monitor to be triggered.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    current_ledger_account_balance_state: CurrentLedgerAccountBalanceStateSchema.annotate({
      description:
        "The ledger account's balances and the monitor state as of the current ledger account lock version.",
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'An optional, free-form description for internal use.',
    }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    ledger_account_id: Schema.String.annotate({
      description: 'The ledger account associated with this balance monitor.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 11),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'alert_condition',
        'created_at',
        'current_ledger_account_balance_state',
        'description',
        'discarded_at',
        'id',
        'ledger_account_id',
        'live_mode',
        'metadata',
        'object',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LedgerAccountBalanceMonitor = Schema.Schema.Type<
  typeof LedgerAccountBalanceMonitorSchema
>

export const LedgerAccountBalanceMonitorCreateRequestSchema = Schema.Struct({
  alert_condition: AlertConditionCreateRequestSchema.annotate({
    description: 'Describes the condition that must be satisfied for the monitor to be triggered.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional, free-form description for internal use.' }),
  ),
  ledger_account_id: Schema.String.annotate({
    description: 'The ledger account associated with this balance monitor.',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
})

export type LedgerAccountBalanceMonitorCreateRequest = Schema.Schema.Type<
  typeof LedgerAccountBalanceMonitorCreateRequestSchema
>

export const LedgerAccountBalanceMonitorUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional, free-form description for internal use.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
})

export type LedgerAccountBalanceMonitorUpdateRequest = Schema.Schema.Type<
  typeof LedgerAccountBalanceMonitorUpdateRequestSchema
>

export const LedgerAccountCategorySchema = Schema.StructWithRest(
  Schema.Struct({
    balances: LedgerBalancesSchema.annotate({
      description:
        'The pending, posted, and available balances for this ledger account category. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account category.',
    }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the ledger that this account category belongs to.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Schema.String.annotate({ description: 'The name of the ledger account category.' }),
    normal_balance: Schema.Literals(['credit', 'debit']).annotate({
      description: 'The normal balance of the ledger account category.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 13),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balances',
        'created_at',
        'description',
        'discarded_at',
        'external_id',
        'id',
        'ledger_id',
        'live_mode',
        'metadata',
        'name',
        'normal_balance',
        'object',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LedgerAccountCategory = Schema.Schema.Type<typeof LedgerAccountCategorySchema>

export const LedgerAccountCategoryCreateRequestSchema = Schema.Struct({
  currency: Schema.String.annotate({ description: 'The currency of the ledger account category.' }),
  currency_exponent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The currency exponent of the ledger account category.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account category.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  ledger_account_category_ids: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The array of ledger account category ids that this ledger account category should be a child of.',
    }),
  ),
  ledger_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The id of the ledger that this account category belongs to.',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the ledger account category.' }),
  normal_balance: Schema.Literals(['credit', 'debit']).annotate({
    description: 'The normal balance of the ledger account category.',
  }),
})

export type LedgerAccountCategoryCreateRequest = Schema.Schema.Type<
  typeof LedgerAccountCategoryCreateRequestSchema
>

export const LedgerAccountCategoryUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account category.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the ledger account category.' }),
  ),
})

export type LedgerAccountCategoryUpdateRequest = Schema.Schema.Type<
  typeof LedgerAccountCategoryUpdateRequestSchema
>

export const LedgerAccountSettlementSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The amount of the ledger account settlement.',
    }),
    contra_ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: Schema.String.annotate({
      description: 'The currency of the ledger account settlement.',
    }),
    currency_exponent: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The currency exponent of the ledger account settlement.',
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account settlement.',
    }),
    effective_at_upper_bound: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the ledger that this ledger account settlement belongs to.',
    }),
    ledger_transaction_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The id of the ledger transaction that this settlement is associated with.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    settled_ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
    }),
    settlement_entry_direction: Schema.NullOr(Schema.String).annotate({
      description: 'The direction of the ledger entry with the settlement_ledger_account.',
    }),
    status: Schema.Literals([
      'archived',
      'archiving',
      'drafting',
      'pending',
      'posted',
      'processing',
    ]).annotate({
      description:
        'The status of the ledger account settlement. One of `processing`, `pending`, `posted`, `archiving` or `archived`.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 17),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'contra_ledger_account_id',
        'created_at',
        'currency',
        'currency_exponent',
        'description',
        'effective_at_upper_bound',
        'id',
        'ledger_id',
        'ledger_transaction_id',
        'live_mode',
        'metadata',
        'object',
        'settled_ledger_account_id',
        'settlement_entry_direction',
        'status',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LedgerAccountSettlement = Schema.Schema.Type<typeof LedgerAccountSettlementSchema>

export const LedgerAccountSettlementCreateRequestSchema = Schema.Struct({
  allow_either_direction: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "If true, the settlement amount and settlement_entry_direction will bring the settlement ledger account's balance closer to zero, even if the balance is negative.",
    }),
  ),
  contra_ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account settlement.',
    }),
  ),
  effective_at_upper_bound: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  settled_ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
  }),
  skip_settlement_ledger_transaction: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['pending', 'posted', 'drafting'])).annotate({
      description:
        'The status of the ledger account settlement. It is set to `pending` by default. To post a ledger account settlement at creation, use `posted`.',
    }),
  ),
})

export type LedgerAccountSettlementCreateRequest = Schema.Schema.Type<
  typeof LedgerAccountSettlementCreateRequestSchema
>

export const LedgerAccountSettlementEntriesDeleteRequestSchema = Schema.Struct({
  ledger_entry_ids: Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
    description:
      'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
  }),
})

export type LedgerAccountSettlementEntriesDeleteRequest = Schema.Schema.Type<
  typeof LedgerAccountSettlementEntriesDeleteRequestSchema
>

export const LedgerAccountSettlementEntriesPatchRequestSchema = Schema.Struct({
  ledger_entry_ids: Schema.NullOr(Schema.Array(Schema.String.check(Schema.isUUID()))).annotate({
    description:
      'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
  }),
})

export type LedgerAccountSettlementEntriesPatchRequest = Schema.Schema.Type<
  typeof LedgerAccountSettlementEntriesPatchRequestSchema
>

export const LedgerAccountSettlementUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account settlement.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  skip_settlement_ledger_transaction: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['posted', 'archived']).annotate({
      description:
        'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
    }),
  ),
})

export type LedgerAccountSettlementUpdateRequest = Schema.Schema.Type<
  typeof LedgerAccountSettlementUpdateRequestSchema
>

export const LedgerAccountStatementSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account statement.',
    }),
    effective_at_lower_bound: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
    effective_at_upper_bound: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
    ending_balance: LedgerBalancesSchema.annotate({
      description:
        'The pending, posted, and available balances for this ledger account at the `effective_at_upper_bound`. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
    }),
    ledger_account_lock_version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Lock version of the ledger account at the time of statement generation.',
    }),
    ledger_account_normal_balance: Schema.Literals(['credit', 'debit']).annotate({
      description: 'The normal balance of the ledger account.',
    }),
    ledger_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the ledger that this ledger account statement belongs to.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    starting_balance: LedgerBalancesSchema.annotate({
      description:
        'The pending, posted, and available balances for this ledger account at the `effective_at_lower_bound`. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 15),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'description',
        'effective_at_lower_bound',
        'effective_at_upper_bound',
        'ending_balance',
        'id',
        'ledger_account_id',
        'ledger_account_lock_version',
        'ledger_account_normal_balance',
        'ledger_id',
        'live_mode',
        'metadata',
        'object',
        'starting_balance',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LedgerAccountStatement = Schema.Schema.Type<typeof LedgerAccountStatementSchema>

export const LedgerAccountStatementCreateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the ledger account statement.',
    }),
  ),
  effective_at_lower_bound: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
  }),
  effective_at_upper_bound: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
  }),
  ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
})

export type LedgerAccountStatementCreateRequest = Schema.Schema.Type<
  typeof LedgerAccountStatementCreateRequestSchema
>

export const LedgerCreateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional free-form description for internal use.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the ledger.' }),
})

export type LedgerCreateRequest = Schema.Schema.Type<typeof LedgerCreateRequestSchema>

export const LedgerEntryOfTransactionVersionSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
    amount_string: Schema.String.annotate({
      description:
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    direction: Schema.Literals(['credit', 'debit']).annotate({
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    effective_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_account_currency: Schema.String.annotate({
      description: 'The currency of the ledger account.',
    }),
    ledger_account_currency_exponent: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The currency exponent of the ledger account.',
    }),
    ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    ledger_account_lock_version: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
    }),
    ledger_transaction_id: Schema.String.annotate({
      description: 'The ledger transaction that this ledger entry is associated with.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    resulting_ledger_account_balances: Schema.NullOr(LedgerBalancesSchema).annotate({
      description:
        "The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details.",
    }),
    status: Schema.Literals(['archived', 'pending', 'posted']).annotate({
      description:
        'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 16),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'amount_string',
        'created_at',
        'direction',
        'effective_at',
        'id',
        'ledger_account_currency',
        'ledger_account_currency_exponent',
        'ledger_account_id',
        'ledger_account_lock_version',
        'ledger_transaction_id',
        'live_mode',
        'metadata',
        'object',
        'resulting_ledger_account_balances',
        'status',
      ].includes(key),
    ),
  ),
)

export type LedgerEntryOfTransactionVersion = Schema.Schema.Type<
  typeof LedgerEntryOfTransactionVersionSchema
>

export const LedgerEntryPartialPostCreateRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
  ),
  amount_string: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
  ),
  available_balance_amount: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    }),
  ),
  direction: Schema.Literals(['credit', 'debit']).annotate({
    description:
      "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  }),
  ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ledger account that this ledger entry is associated with.',
  }),
  lock_version: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  pending_balance_amount: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    }),
  ),
  posted_balance_amount: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
    }),
  ),
  show_resulting_ledger_account_balances: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'If true, response will include the balance of the associated ledger account for the entry.',
    }),
  ),
}).annotate({ description: 'At least one of "amount" or "amount_string" is required.' })

export type LedgerEntryPartialPostCreateRequest = Schema.Schema.Type<
  typeof LedgerEntryPartialPostCreateRequestSchema
>

export const LedgerEntryUpdateRequestSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
})

export type LedgerEntryUpdateRequest = Schema.Schema.Type<typeof LedgerEntryUpdateRequestSchema>

export const LedgerTransactionPartialPostCreateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
    }),
  ),
  effective_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  posted_ledger_entries: Schema.Array(LedgerEntryPartialPostCreateRequestSchema).annotate({
    description:
      'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
  }),
})

export type LedgerTransactionPartialPostCreateRequest = Schema.Schema.Type<
  typeof LedgerTransactionPartialPostCreateRequestSchema
>

export const LedgerTransactionReversalCreateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
    }),
  ),
  effective_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Must be unique within the ledger.' }),
  ),
  ledgerable_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
    }),
  ),
  ledgerable_type: Schema.optionalKey(
    Schema.Literals([
      'expected_payment',
      'incoming_payment_detail',
      'payment_order',
      'return',
      'reversal',
    ]).annotate({
      description:
        "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['archived', 'pending', 'posted']).annotate({
      description:
        'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
    }),
  ),
})

export type LedgerTransactionReversalCreateRequest = Schema.Schema.Type<
  typeof LedgerTransactionReversalCreateRequestSchema
>

export const LedgerTransactionVersionSchema = Schema.StructWithRest(
  Schema.Struct({
    archived_reason: Schema.NullOr(Schema.String).annotate({
      description:
        "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
    effective_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    effective_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
    }),
    external_id: Schema.NullOr(Schema.String).annotate({
      description:
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    ledger_entries: Schema.Array(LedgerEntryOfTransactionVersionSchema).annotate({
      description: 'An array of ledger entry objects.',
    }),
    ledger_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the ledger this ledger transaction belongs to.',
    }),
    ledger_transaction_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the ledger transaction',
    }),
    ledgerable_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
    }),
    ledgerable_type: Schema.NullOr(
      Schema.Literals([
        'expected_payment',
        'incoming_payment_detail',
        'payment_order',
        'return',
        'reversal',
      ]),
    ).annotate({
      description:
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    partially_posts_ledger_transaction_id: Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the ledger transaction that this ledger transaction partially posts.',
    }),
    posted_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
    }),
    reversed_by_ledger_transaction_id: Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the ledger transaction that reversed this ledger transaction.',
    }),
    reverses_ledger_transaction_id: Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the original ledger transaction. that this ledger transaction reverses.',
    }),
    status: Schema.Literals(['archived', 'pending', 'posted']).annotate({
      description: 'One of `pending`, `posted`, or `archived`.',
    }),
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Version number of the ledger transaction.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 21),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'archived_reason',
        'created_at',
        'description',
        'effective_at',
        'effective_date',
        'external_id',
        'id',
        'ledger_entries',
        'ledger_id',
        'ledger_transaction_id',
        'ledgerable_id',
        'ledgerable_type',
        'live_mode',
        'metadata',
        'object',
        'partially_posts_ledger_transaction_id',
        'posted_at',
        'reversed_by_ledger_transaction_id',
        'reverses_ledger_transaction_id',
        'status',
        'version',
      ].includes(key),
    ),
  ),
)

export type LedgerTransactionVersion = Schema.Schema.Type<typeof LedgerTransactionVersionSchema>

export const LedgerUpdateRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional free-form description for internal use.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the ledger.' })),
})

export type LedgerUpdateRequest = Schema.Schema.Type<typeof LedgerUpdateRequestSchema>

export const LegacyDocumentCreateRequestSchema = Schema.Struct({
  document_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'A category given to the document, can be `null`.' }),
  ),
  file: Schema.instanceOf(File),
})

export type LegacyDocumentCreateRequest = Schema.Schema.Type<
  typeof LegacyDocumentCreateRequestSchema
>

export const LegalEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    addresses: Schema.Array(LegalEntityAddressSchema).annotate({
      description: 'A list of addresses for the entity.',
    }),
    bank_settings: Schema.NullOr(LegalEntityBankSettingSchema),
    business_description: Schema.NullOr(Schema.String).annotate({
      description: 'A description of the business.',
    }),
    business_designation: Schema.NullOr(
      Schema.Literals(['exempt_financial_institution', 'non_operating_business']),
    ).annotate({ description: 'Legal designation associated with the business.' }),
    business_name: Schema.NullOr(Schema.String).annotate({
      description: "The business's legal business name.",
    }),
    citizenship_country: Schema.NullOr(Schema.String).annotate({
      description: 'The country of citizenship for an individual.',
    }),
    compliance_details: Schema.NullOr(Schema.Struct({})).annotate({ jsonSchemaDeprecated: true }),
    country_of_incorporation: Schema.NullOr(Schema.String).annotate({
      description:
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      jsonSchemaExamples: ['US'],
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    date_formed: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "A business's formation date (YYYY-MM-DD)." }),
    date_of_birth: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "An individual's date of birth (YYYY-MM-DD)." }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    documents: Schema.Array(DocumentSchema),
    doing_business_as_names: Schema.Array(
      Schema.String.annotate({
        description:
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
      }),
    ),
    email: Schema.NullOr(Schema.String).annotate({ description: "The entity's primary email." }),
    expected_activity_volume: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Monthly expected transaction volume in USD.',
    }),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
    first_name: Schema.NullOr(Schema.String).annotate({
      description: "An individual's first name.",
    }),
    id: Schema.String.check(Schema.isUUID()),
    identifications: Schema.Array(IdentificationSchema).annotate({
      description: 'A list of identifications for the legal entity.',
    }),
    industry_classifications: Schema.Array(LegalEntityIndustryClassificationSchema).annotate({
      description: 'A list of industry classifications for the legal entity.',
    }),
    intended_use: Schema.NullOr(Schema.String).annotate({
      description: 'A description of the intended use of the legal entity.',
    }),
    last_name: Schema.NullOr(Schema.String).annotate({ description: "An individual's last name." }),
    legal_entity_associations: Schema.optionalKey(
      Schema.NullOr(Schema.Array(LegalEntityAssociationSchema)).annotate({
        description: 'The legal entity associations and its child legal entities.',
      }),
    ),
    legal_entity_type: Schema.Literals(['business', 'individual']).annotate({
      description: 'The type of legal entity.',
    }),
    legal_structure: Schema.NullOr(
      Schema.Literals([
        'corporation',
        'llc',
        'non_profit',
        'partnership',
        'sole_proprietorship',
        'trust',
      ]),
    ).annotate({ description: "The business's legal structure." }),
    listed_exchange: Schema.NullOr(Schema.String).annotate({
      description: 'ISO 10383 market identifier code.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    middle_name: Schema.NullOr(Schema.String).annotate({
      description: "An individual's middle name.",
    }),
    object: Schema.String,
    operating_jurisdictions: Schema.Array(Schema.String).annotate({
      description:
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      jsonSchemaExamples: [['US', 'CA']],
    }),
    phone_numbers: Schema.Array(
      Schema.Struct({
        phone_number: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
          }),
        ),
      }).annotate({ description: 'A list of phone numbers in E.164 format.' }),
    ),
    politically_exposed_person: Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the individual is a politically exposed person.',
    }),
    preferred_name: Schema.NullOr(Schema.String).annotate({
      description: "An individual's preferred name.",
    }),
    prefix: Schema.NullOr(Schema.String).annotate({ description: "An individual's prefix." }),
    primary_social_media_sites: Schema.Array(Schema.String).annotate({
      description: "A list of the entity's primary social media URLs.",
    }),
    regulators: Schema.NullOr(Schema.Array(LegalEntityRegulatorSchema)).annotate({
      description: 'Array of regulatory bodies overseeing this institution.',
    }),
    risk_rating: Schema.NullOr(Schema.Literals(['low', 'medium', 'high'])).annotate({
      description: 'The risk rating of the legal entity. One of low, medium, high.',
    }),
    service_provider_legal_entity_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The UUID of the parent legal entity in the service provider tree.',
    }),
    status: Schema.NullOr(
      Schema.Literals(['active', 'denied', 'draft', 'pending', 'suspended']),
    ).annotate({
      description:
        'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
    }),
    suffix: Schema.NullOr(Schema.String).annotate({ description: "An individual's suffix." }),
    terms_of_use: Schema.NullOr(
      Schema.Struct({
        accepted_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
          }),
        ),
        ip_address: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
          }),
        ),
      }),
    ).annotate({ description: 'Acceptance of terms of use by the legal entity.' }),
    third_party_verification: Schema.NullOr(ThirdPartyVerificationSchema).annotate({
      description: 'Deprecated. Use `third_party_verifications` instead.',
      jsonSchemaDeprecated: true,
    }),
    third_party_verifications: Schema.Array(ThirdPartyVerificationSchema).annotate({
      description: 'A list of third-party verifications run by external vendors.',
    }),
    ticker_symbol: Schema.NullOr(Schema.String).annotate({
      description: 'Stock ticker symbol for publicly traded companies.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    wealth_and_employment_details: Schema.NullOr(LegalEntityWealthEmploymentDetailSchema),
    website: Schema.NullOr(Schema.String).annotate({
      description: "The entity's primary website URL.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 48),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'addresses',
        'bank_settings',
        'business_description',
        'business_designation',
        'business_name',
        'citizenship_country',
        'compliance_details',
        'country_of_incorporation',
        'created_at',
        'date_formed',
        'date_of_birth',
        'discarded_at',
        'documents',
        'doing_business_as_names',
        'email',
        'expected_activity_volume',
        'external_id',
        'first_name',
        'id',
        'identifications',
        'industry_classifications',
        'intended_use',
        'last_name',
        'legal_entity_associations',
        'legal_entity_type',
        'legal_structure',
        'listed_exchange',
        'live_mode',
        'metadata',
        'middle_name',
        'object',
        'operating_jurisdictions',
        'phone_numbers',
        'politically_exposed_person',
        'preferred_name',
        'prefix',
        'primary_social_media_sites',
        'regulators',
        'risk_rating',
        'service_provider_legal_entity_id',
        'status',
        'suffix',
        'terms_of_use',
        'third_party_verification',
        'third_party_verifications',
        'ticker_symbol',
        'updated_at',
        'wealth_and_employment_details',
        'website',
      ].includes(key),
    ),
  ),
)

export type LegalEntity = Schema.Schema.Type<typeof LegalEntitySchema>

export const LegalEntityAssociationCreateRequestSchema = Schema.Struct({
  child_legal_entity: Schema.optionalKey(
    ChildLegalEntityCreateSchema.annotate({ description: 'The child legal entity.' }),
  ),
  child_legal_entity_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the child legal entity.' }),
  ),
  ownership_percentage: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: "The child entity's ownership percentage iff they are a beneficial owner.",
    }),
  ),
  parent_legal_entity_id: Schema.String.annotate({
    description: 'The ID of the parent legal entity. This must be a business legal entity.',
  }),
  relationship_types: Schema.Array(
    Schema.Literals(['authorized_signer', 'beneficial_owner', 'control_person']).annotate({
      description:
        'A list of relationship types for how the child entity relates to parent entity.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The job title of the child entity at the parent entity.',
    }),
  ),
})

export type LegalEntityAssociationCreateRequest = Schema.Schema.Type<
  typeof LegalEntityAssociationCreateRequestSchema
>

export const LegalEntityUpdateRequestSchema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(LegalEntityAddressCreateRequestSchema).annotate({
      description: 'A list of addresses for the entity.',
    }),
  ),
  bank_settings: Schema.optionalKey(Schema.NullOr(LegalEntityBankSettingSchema)),
  business_description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A description of the business.' }),
  ),
  business_designation: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['exempt_financial_institution', 'non_operating_business']),
    ).annotate({ description: 'Legal designation associated with the business.' }),
  ),
  business_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The business's legal business name." }),
  ),
  citizenship_country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The country of citizenship for an individual.',
    }),
  ),
  country_of_incorporation: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      jsonSchemaExamples: ['US'],
    }),
  ),
  date_formed: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "A business's formation date (YYYY-MM-DD)." }),
  ),
  date_of_birth: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ description: "An individual's date of birth (YYYY-MM-DD)." }),
  ),
  doing_business_as_names: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
      }),
    ),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The entity's primary email." }),
  ),
  expected_activity_volume: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Monthly expected transaction volume in USD.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's first name." }),
  ),
  identifications: Schema.optionalKey(
    Schema.Array(IdentificationCreateRequestSchema).annotate({
      description: 'A list of identifications for the legal entity.',
    }),
  ),
  industry_classifications: Schema.optionalKey(
    Schema.Array(LegalEntityIndustryClassificationSchema).annotate({
      description: 'A list of industry classifications for the legal entity.',
    }),
  ),
  intended_use: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of the intended use of the legal entity.',
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's last name." }),
  ),
  legal_structure: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
        'corporation',
        'llc',
        'non_profit',
        'partnership',
        'sole_proprietorship',
        'trust',
      ]),
    ).annotate({ description: "The business's legal structure." }),
  ),
  listed_exchange: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'ISO 10383 market identifier code.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  middle_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's middle name." }),
  ),
  operating_jurisdictions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      jsonSchemaExamples: [['US', 'CA']],
    }),
  ),
  phone_numbers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        phone_number: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
          }),
        ),
      }).annotate({ description: 'A list of phone numbers in E.164 format.' }),
    ),
  ),
  politically_exposed_person: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the individual is a politically exposed person.',
    }),
  ),
  preferred_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's preferred name." }),
  ),
  prefix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's prefix." }),
  ),
  primary_social_media_sites: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of the entity's primary social media URLs.",
    }),
  ),
  regulators: Schema.optionalKey(
    Schema.NullOr(Schema.Array(LegalEntityRegulatorSchema)).annotate({
      description: 'Array of regulatory bodies overseeing this institution.',
    }),
  ),
  risk_rating: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['low', 'medium', 'high'])).annotate({
      description: 'The risk rating of the legal entity. One of low, medium, high.',
    }),
  ),
  service_provider_legal_entity_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The UUID of the parent legal entity in the service provider tree.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literal('pending').annotate({
      description:
        'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "An individual's suffix." }),
  ),
  terms_of_use: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        accepted_at: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
          }),
        ),
        ip_address: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
          }),
        ),
      }),
    ).annotate({ description: 'Acceptance of terms of use by the legal entity.' }),
  ),
  third_party_verification: Schema.optionalKey(
    Schema.NullOr(ThirdPartyVerificationSchema).annotate({
      description: 'Deprecated. Use `third_party_verifications` instead.',
      jsonSchemaDeprecated: true,
    }),
  ),
  third_party_verifications: Schema.optionalKey(
    Schema.Array(ThirdPartyVerificationSchema).annotate({
      description: 'A list of third-party verifications run by external vendors.',
    }),
  ),
  ticker_symbol: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Stock ticker symbol for publicly traded companies.',
    }),
  ),
  wealth_and_employment_details: Schema.optionalKey(
    Schema.NullOr(LegalEntityWealthEmploymentDetailSchema),
  ),
  website: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The entity's primary website URL." }),
  ),
})

export type LegalEntityUpdateRequest = Schema.Schema.Type<typeof LegalEntityUpdateRequestSchema>

export const LegalEntityUpdateStatusRequestSchema = Schema.Struct({
  status: Schema.Literals(['active', 'suspended', 'denied']).annotate({
    description:
      'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
  }),
})

export type LegalEntityUpdateStatusRequest = Schema.Schema.Type<
  typeof LegalEntityUpdateStatusRequestSchema
>

export const LineItemSchema = Schema.StructWithRest(
  Schema.Struct({
    accounting: AccountingSchema,
    accounting_category_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
    accounting_ledger_class_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'A free-form description of the line item.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    itemizable_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the payment order or expected payment.',
    }),
    itemizable_type: Schema.Literals(['ExpectedPayment', 'PaymentOrder']).annotate({
      description: 'One of `payment_orders` or `expected_payments`.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 13),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accounting',
        'accounting_category_id',
        'accounting_ledger_class_id',
        'amount',
        'created_at',
        'description',
        'id',
        'itemizable_id',
        'itemizable_type',
        'live_mode',
        'metadata',
        'object',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type LineItem = Schema.Schema.Type<typeof LineItemSchema>

export const LineItemUpdateRequestSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
})

export type LineItemUpdateRequest = Schema.Schema.Type<typeof LineItemUpdateRequestSchema>

export const PaymentActionSchema = Schema.StructWithRest(
  Schema.Struct({
    actionable_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the associated actionable object.',
    }),
    actionable_type: Schema.NullOr(Schema.String).annotate({
      description:
        'The type of the associated actionable object. One of `payment_order`, `expected_payment`.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    details: Schema.Struct({}).annotate({
      description: 'The specifc details of the payment action based on type.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the internal account associated with the payment action.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    status: Schema.String.annotate({
      description:
        'The current status of the payment action. One of `pending`, `processing`, `sent`, `acknowledged`, `cancelled`, or `failed`.',
    }),
    type: Schema.String.annotate({
      description: 'The type of the payment action. Determines the action to be taken.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 11),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'actionable_id',
        'actionable_type',
        'created_at',
        'details',
        'id',
        'internal_account_id',
        'live_mode',
        'object',
        'status',
        'type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type PaymentAction = Schema.Schema.Type<typeof PaymentActionSchema>

export const PaymentActionCreateRequestSchema = Schema.Struct({
  actionable_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Optional. The ID of the associated actionable object.',
    }),
  ),
  actionable_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The type of the associated actionable object. One of `payment_order`, `expected_payment`. Required if `actionable_id` is passed.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Optional. The specifc details of the payment action based on type.',
    }),
  ),
  internal_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Optional. The ID of one of your organization's internal accounts. Required if `actionable_id` is not passed.",
    }),
  ),
  type: Schema.String.annotate({
    description: 'Required. The type of the payment action. Determines the action to be taken.',
  }),
})

export type PaymentActionCreateRequest = Schema.Schema.Type<typeof PaymentActionCreateRequestSchema>

export const PaymentActionUpdateRequestSchema = Schema.Struct({
  status: Schema.Literals([
    'pending',
    'processable',
    'processing',
    'sent',
    'acknowledged',
    'failed',
    'cancelled',
  ]).annotate({
    description:
      'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
  }),
})

export type PaymentActionUpdateRequest = Schema.Schema.Type<typeof PaymentActionUpdateRequestSchema>

export const PaymentFlowSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      }),
    ),
    client_token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The client token of the payment flow. This token can be used to embed a payment workflow in your client-side application.',
      }),
    ),
    counterparty_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this counterparty.',
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    currency: Schema.optionalKey(
      Schema.String.annotate({ description: 'The currency of the payment.' }),
    ),
    direction: Schema.optionalKey(
      Schema.Literals(['credit', 'debit']).annotate({
        description:
          "Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
      }),
    ),
    due_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The due date for the flow. Can only be passed in when `effective_date_selection_enabled` is `true`.',
      }),
    ),
    effective_date_selection_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When `true`, your end-user can schedule the payment `effective_date` while completing the pre-built UI.',
      }),
    ),
    existing_external_accounts_filter: Schema.optionalKey(
      Schema.NullOr(Schema.Literal('verified')).annotate({
        description:
          'When `verified` and `external_account_collection` is `enabled`, filters the list of external accounts your end-user can select to those with a `verification_status` of `verified`.',
      }),
    ),
    external_account_collection: Schema.optionalKey(
      Schema.Literals(['disabled', 'enabled']).annotate({
        description:
          'When `enabled`, your end-user can select from an existing external account when completing the flow. When `disabled`, your end-user must add new payment details when completing the flow.',
      }),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    live_mode: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    ),
    object: Schema.optionalKey(Schema.String),
    originating_account_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: "The ID of one of your organization's internal accounts.",
      }),
    ),
    payment_order_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'If present, the ID of the payment order created using this flow.',
      }),
    ),
    receiving_account_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'If present, the ID of the external account created using this flow.',
      }),
    ),
    selected_effective_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'This field is set after your end-user selects a payment date while completing the pre-built UI. This field is always `null` unless `effective_date_selection_enabled` is `true`.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['cancelled', 'completed', 'expired', 'pending']).annotate({
        description:
          'The current status of the payment flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 17),
  Schema.makeFilter((input) => Object.keys(input).length <= 19),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'client_token',
        'counterparty_id',
        'created_at',
        'currency',
        'direction',
        'due_date',
        'effective_date_selection_enabled',
        'existing_external_accounts_filter',
        'external_account_collection',
        'id',
        'live_mode',
        'object',
        'originating_account_id',
        'payment_order_id',
        'receiving_account_id',
        'selected_effective_date',
        'status',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type PaymentFlow = Schema.Schema.Type<typeof PaymentFlowSchema>

export const PaymentFlowUpdateRequestSchema = Schema.Struct({
  status: Schema.Literal('cancelled').annotate({
    description:
      'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
  }),
})

export type PaymentFlowUpdateRequest = Schema.Schema.Type<typeof PaymentFlowUpdateRequestSchema>

export const PaymentOrderDocumentCreateRequestSchema = Schema.Struct({
  document_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'A category given to the document, can be `null`.' }),
  ),
  documentable_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier for the associated object.' }),
  ),
  documentable_type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  file: Schema.instanceOf(File),
})

export type PaymentOrderDocumentCreateRequest = Schema.Schema.Type<
  typeof PaymentOrderDocumentCreateRequestSchema
>

export const PaymentOrderCreateRequestSchema = Schema.Struct({
  accounting: Schema.optionalKey(AccountingSchema),
  accounting_category_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
  ),
  accounting_ledger_class_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      jsonSchemaDeprecated: true,
    }),
  ),
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
  }),
  charge_bearer: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['shared', 'sender', 'receiver'])).annotate({
      description:
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
    }),
  ),
  currency: Schema.optionalKey(
    CurrencySchema.annotate({
      description: 'Defaults to the currency of the originating account.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional description for internal use.',
    }),
  ),
  direction: Schema.Literals(['credit', 'debit']).annotate({
    description:
      "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
  }),
  documents: Schema.optionalKey(
    Schema.Array(PaymentOrderDocumentCreateRequestSchema).annotate({
      description:
        "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
    }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
  ),
  end_to_end_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'RFP payments require an expires_at. This value must be past the effective_date.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'An optional user-defined 180 character unique identifier.',
    }),
  ),
  fallback_type: Schema.optionalKey(
    Schema.Literal('ach').annotate({
      description:
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
    }),
  ),
  foreign_exchange_contract: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
    }),
  ),
  foreign_exchange_indicator: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['fixed_to_variable', 'variable_to_fixed'])).annotate({
      description:
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
    }),
  ),
  ledger_transaction: Schema.optionalKey(
    LedgerTransactionCreateRequestSchema.annotate({
      description:
        'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
    }),
  ),
  ledger_transaction_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(LineItemRequestSchema).annotate({
      description: 'An array of line items that must sum up to the amount of the payment order.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  nsf_protected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    }),
  ),
  originating_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: "The ID of one of your organization's internal accounts.",
  }),
  originating_party_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Country code conforms to [ISO 3166-1 alpha-2]',
          }),
        ),
        line1: Schema.optionalKey(Schema.NullOr(Schema.String)),
        line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
        locality: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
        ),
        postal_code: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'The postal code of the address.' }),
        ),
        region: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        ),
      }),
    ).annotate({
      description:
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
    }),
  ),
  originating_party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
    }),
  ),
  originating_secondary_party_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 35, {
          expected: 'a string of at most 35 characters',
        }),
      ),
    ).annotate({
      description:
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Literals(['high', 'normal']).annotate({
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
    }),
  ),
  process_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
    }),
  ),
  purpose: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
    }),
  ),
  receiving_account: Schema.optionalKey(
    Schema.Struct({
      account_details: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            account_number: Schema.String,
            account_number_type: Schema.optionalKey(
              Schema.Literals([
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
              ]),
            ),
          }),
        ),
      ),
      account_type: Schema.optionalKey(ExternalAccountTypeSchema),
      contact_details: Schema.optionalKey(Schema.Array(ContactDetailCreateRequestSchema)),
      external_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional user-defined 180 character unique identifier.',
        }),
      ),
      ledger_account: Schema.optionalKey(
        LedgerAccountCreateRequestSchema.annotate({
          description:
            'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
      ),
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "A nickname for the external account. This is only for internal usage and won't affect any payments",
        }),
      ),
      party_address: Schema.optionalKey(
        AddressRequestSchema.annotate({ description: 'Required if receiving wire payments.' }),
      ),
      party_identifier: Schema.optionalKey(Schema.String),
      party_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If this value isn't provided, it will be inherited from the counterparty's name.",
        }),
      ),
      party_type: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
          description: 'Either `individual` or `business`.',
        }),
      ),
      plaid_processor_token: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
        }),
      ),
      routing_details: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            payment_type: Schema.optionalKey(
              Schema.Literals([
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
            ),
            routing_number: Schema.String,
            routing_number_type: Schema.Literals([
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
      ),
    }).annotate({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    }),
  ),
  receiving_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
    }),
  ),
  reconciliation_status: Schema.optionalKey(
    Schema.Literals(['unreconciled', 'tentatively_reconciled', 'reconciled']).annotate({
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
    }),
  ),
  remittance_information: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
    }),
  ),
  send_remittance_advice: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
    }),
  ),
  statement_descriptor: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
    }),
  ),
  subtype: Schema.optionalKey(PaymentOrderSubtypeSchema),
  transaction_monitoring_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag that determines whether a payment order should go through transaction monitoring.',
      jsonSchemaDeprecated: true,
    }),
  ),
  type: PaymentOrderTypeSchema,
  ultimate_originating_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
    }),
  ),
  ultimate_originating_party_address: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.String.annotate({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
        ),
        line1: Schema.optionalKey(Schema.String),
        line2: Schema.optionalKey(Schema.String),
        locality: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
        ),
        postal_code: Schema.optionalKey(
          Schema.String.annotate({ description: 'The postal code of the address.' }),
        ),
        region: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        ),
      }),
    ).annotate({ description: 'Address of the ultimate originator of the payment order.' }),
  ),
  ultimate_originating_party_identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Identifier of the ultimate originator of the payment order.',
    }),
  ),
  ultimate_originating_party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the ultimate originator of the payment order.',
    }),
  ),
  ultimate_receiving_party_identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Identifier of the ultimate funds recipient.',
    }),
  ),
  ultimate_receiving_party_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of the ultimate funds recipient.' }),
  ),
  vendor_attributes: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
    }),
  ),
})

export type PaymentOrderCreateRequest = Schema.Schema.Type<typeof PaymentOrderCreateRequestSchema>

export const PaymentReferenceObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    reference_number: Schema.String.annotate({
      description: 'The actual reference number assigned by the bank.',
    }),
    reference_number_type: Schema.Literals([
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
    ]).annotate({ description: 'The type of reference number.' }),
    referenceable_id: Schema.String.annotate({
      description:
        'The id of the referenceable to search for. Must be accompanied by the referenceable_type or will return an error.',
    }),
    referenceable_type: Schema.Literals([
      'payment_order',
      'reversal',
      'return',
      'incoming_payment_detail',
      'transaction',
    ]).annotate({
      description:
        'One of the referenceable types. This must be accompanied by the id of the referenceable or will return an error.',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 9),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'id',
        'live_mode',
        'object',
        'reference_number',
        'reference_number_type',
        'referenceable_id',
        'referenceable_type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type PaymentReferenceObject = Schema.Schema.Type<typeof PaymentReferenceObjectSchema>

export const PingResponseSchema = Schema.StructWithRest(
  Schema.Struct({ ping: Schema.String.annotate({ jsonSchemaExamples: ['pong'] }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 1),
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['ping'].includes(key))),
)

export type PingResponse = Schema.Schema.Type<typeof PingResponseSchema>

export const ReturnCreateRequestSchema = Schema.Struct({
  additional_information: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Some returns may include additional information from the bank. In these cases, this string will be present.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({
      description: 'The return code. For ACH returns, this is the required ACH return code.',
    }),
  ),
  corrections: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        account_number: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated account number that should replace the one originally used on the outgoing payment.',
          }),
        ),
        company_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated company ID that should replace the one originally used on the outgoing payment.',
          }),
        ),
        company_name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated company name that should replace the one originally used on the outgoing payment.',
          }),
        ),
        individual_identification_number: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated individual identification number that should replace the one originally used on the outgoing payment.',
          }),
        ),
        routing_number: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated routing number that should replace the one originally used on the outgoing payment.',
          }),
        ),
        transaction_code: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The updated account type code that should replace the one originally used on the outgoing payment.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The raw data from the return file that we get from the bank.',
    }),
  ),
  date_of_death: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
    }),
  ),
  ledger_transaction: Schema.optionalKey(
    LedgerTransactionCreateRequestSchema.annotate({
      description:
        'Specifies a ledger transaction object that will be created with the return. If the ledger transaction cannot be created, then the return creation will fail. The resulting ledger transaction will mirror the status of the return.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional description of the reason for the return. This is for internal usage and will not be transmitted to the bank.”',
    }),
  ),
  reconciliation_status: Schema.optionalKey(
    Schema.Literals(['unreconciled', 'tentatively_reconciled', 'reconciled']).annotate({
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
    }),
  ),
  returnable_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'The ID of the object being returned or `null`.',
  }),
  returnable_type: Schema.Literal('incoming_payment_detail').annotate({
    description:
      'The type of object being returned. Currently, this may only be incoming_payment_detail.',
  }),
})

export type ReturnCreateRequest = Schema.Schema.Type<typeof ReturnCreateRequestSchema>

export const ReversalSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: Schema.String.check(Schema.isUUID()),
    internal_account_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the relevant Internal Account.',
    }),
    ledger_transaction_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the ledger transaction linked to the reversal.',
    }),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Schema.String,
    payment_order_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The ID of the relevant Payment Order.',
    }),
    reason: Schema.Literals([
      'duplicate',
      'incorrect_amount',
      'incorrect_receiving_account',
      'date_earlier_than_intended',
      'date_later_than_intended',
    ]).annotate({ description: 'The reason for the reversal.' }),
    reconciliation_status: Schema.Literals([
      'unreconciled',
      'tentatively_reconciled',
      'reconciled',
    ]).annotate({
      description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
    }),
    status: Schema.Literals([
      'cancelled',
      'completed',
      'failed',
      'pending',
      'processing',
      'returned',
      'sent',
    ]).annotate({ description: 'The current status of the reversal.' }),
    transaction_ids: Schema.Array(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description: 'The ID of the relevant Transaction or `null`.',
      }),
    ),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 13),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'id',
        'internal_account_id',
        'ledger_transaction_id',
        'live_mode',
        'metadata',
        'object',
        'payment_order_id',
        'reason',
        'reconciliation_status',
        'status',
        'transaction_ids',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type Reversal = Schema.Schema.Type<typeof ReversalSchema>

export const ReversalCreateRequestSchema = Schema.Struct({
  ledger_transaction: Schema.optionalKey(
    LedgerTransactionCreateRequestSchema.annotate({
      description:
        'Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
  ),
  reason: Schema.Literals([
    'duplicate',
    'incorrect_amount',
    'incorrect_receiving_account',
    'date_earlier_than_intended',
    'date_later_than_intended',
  ]).annotate({
    description:
      'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
  }),
})

export type ReversalCreateRequest = Schema.Schema.Type<typeof ReversalCreateRequestSchema>

export const RoutingDetailCreateRequestSchema = Schema.Struct({
  payment_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({
      description:
        'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
    }),
  ),
  routing_number: Schema.String.annotate({ description: 'The routing number of the bank.' }),
  routing_number_type: Schema.Literals([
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
  ]).annotate({
    description:
      'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
  }),
})

export type RoutingDetailCreateRequest = Schema.Schema.Type<typeof RoutingDetailCreateRequestSchema>

export const RoutingNumberLookupRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    bank_address: Schema.optionalKey(
      AddressRequestSchema.annotate({ description: 'The address of the bank.' }),
    ),
    bank_name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the bank.' })),
    routing_number: Schema.optionalKey(
      Schema.String.annotate({ description: 'The routing number of the bank.' }),
    ),
    routing_number_type: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description:
          "The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details. In sandbox mode we currently only support `aba` and `swift` with routing numbers '123456789' and 'GRINUST0XXX' respectively.",
      }),
    ),
    sanctions: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'An object containing key-value pairs, each with a sanctions list as the key and a boolean value representing whether the bank is on that particular sanctions list. Currently, this includes eu_con, uk_hmt, us_ofac, and un sanctions lists.',
      }),
    ),
    supported_payment_types: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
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
        .check(Schema.isMaxLength(25))
        .annotate({
          description:
            "An array of payment types that are supported for this routing number. This can include `ach`, `wire`, `rtp`, `sepa`, `bacs`, `au_becs`, and 'fednow' currently.",
          jsonSchemaExamples: [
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
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 5),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bank_address',
        'bank_name',
        'routing_number',
        'routing_number_type',
        'sanctions',
        'supported_payment_types',
      ].includes(key),
    ),
  ),
)

export type RoutingNumberLookupRequest = Schema.Schema.Type<typeof RoutingNumberLookupRequestSchema>

export const StandaloneIdentificationCreateRequestSchema = Schema.Struct({
  documents: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        document_type: Schema.Literals([
          'articles_of_incorporation',
          'certificate_of_good_standing',
          'ein_letter',
          'generic',
          'identification_back',
          'identification_front',
          'proof_of_address',
        ]).annotate({ description: 'A category given to the document, can be `null`.' }),
        file_data: Schema.String.annotate({
          description: 'Base64-encoded file content for the document.',
        }),
        filename: Schema.optionalKey(
          Schema.String.annotate({ description: 'The original filename of the document.' }),
        ),
      }),
    ).annotate({ description: 'A list of documents to attach to the identification.' }),
  ),
  expiration_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description:
        'The date when the Identification is no longer considered valid by the issuing authority.',
    }),
  ),
  id_number: Schema.String.annotate({ description: 'The ID number of identification document.' }),
  id_type: Schema.Literals([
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
  ]).annotate({ description: 'The type of ID number.' }),
  issuing_country: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
    }),
  ),
  issuing_region: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The region in which the identifcation was issued.',
    }),
  ),
  legal_entity_id: Schema.String.annotate({
    description: 'The ID of the Legal Entity the identification belongs to.',
  }),
})

export type StandaloneIdentificationCreateRequest = Schema.Schema.Type<
  typeof StandaloneIdentificationCreateRequestSchema
>

export const TransactionLineItemSchema = Schema.StructWithRest(
  Schema.Struct({
    amount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
    }),
    counterparty_id: Schema.NullOr(Schema.String).annotate({
      description: 'The ID for the counterparty for this transaction line item.',
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: Schema.String.annotate({
      description:
        'If no matching object is found, `description` will be a free-form text field describing the line item. This field may contain personally identifiable information (PII) and is not included in API responses by default. Learn more about changing your settings at https://docs.moderntreasury.com/reference/personally-identifiable-information.',
    }),
    discarded_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    expected_payment_id: Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the reconciled Expected Payment, otherwise `null`.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment, or false if it exists in the test environment.',
    }),
    object: Schema.String,
    reconcilable: Schema.Boolean.annotate({
      description:
        'Describes whether this line item should be counted towards the corresponding transaction’s reconciliation.',
    }),
    reconciliation_group_id: Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the reconciliation group this line item belongs to, otherwise `null`.',
    }),
    transactable_id: Schema.NullOr(Schema.String).annotate({
      description:
        'If a matching object exists in Modern Treasury, the ID will be populated here, otherwise `null`.',
    }),
    transactable_type: Schema.NullOr(
      Schema.Literals([
        'incoming_payment_detail',
        'payment_order',
        'payment_order_attempt',
        'return',
        'reversal',
      ]),
    ).annotate({
      description:
        'If a matching object exists in Modern Treasury, the type will be populated here, otherwise `null`.',
    }),
    transaction_id: Schema.String.annotate({ description: 'The ID of the parent transaction.' }),
    type: Schema.Literals(['originating', 'receiving']).annotate({
      description:
        'Indicates whether the line item is `originating` or `receiving` (see https://www.moderntreasury.com/journal/beginners-guide-to-ach for more).',
    }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 16),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amount',
        'counterparty_id',
        'created_at',
        'description',
        'discarded_at',
        'expected_payment_id',
        'id',
        'live_mode',
        'object',
        'reconcilable',
        'reconciliation_group_id',
        'transactable_id',
        'transactable_type',
        'transaction_id',
        'type',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type TransactionLineItem = Schema.Schema.Type<typeof TransactionLineItemSchema>

export const TransactionLineItemCreateRequestSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
  }),
  expected_payment_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the reconciled Expected Payment, otherwise `null`.',
  }),
  transaction_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the parent transaction.',
  }),
})

export type TransactionLineItemCreateRequest = Schema.Schema.Type<
  typeof TransactionLineItemCreateRequestSchema
>

export const VirtualAccountCreateRequestSchema = Schema.Struct({
  account_details: Schema.optionalKey(
    Schema.Array(AccountDetailCreateRequestSchema).annotate({
      description: 'An array of account detail objects.',
    }),
  ),
  counterparty_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the counterparty that the virtual account belongs to.',
    }),
  ),
  credit_ledger_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of a credit normal ledger account. When money leaves the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
    }),
  ),
  debit_ledger_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional description for internal use.' }),
  ),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A user-defined identifier for the virtual account.',
    }),
  ),
  internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the internal account that this virtual account is associated with.',
  }),
  ledger_account: Schema.optionalKey(
    LedgerAccountCreateRequestSchema.annotate({
      description:
        'Specifies a ledger account object that will be created with the virtual account. The resulting ledger account is linked to the virtual account for auto-ledgering IPDs.',
    }),
  ),
  ledger_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: "The ledger account that you'd like to link to the virtual account.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the virtual account.' }),
  party_address: Schema.optionalKey(
    AddressRequestSchema.annotate({
      description:
        "The address of the owner of the virtual account. When absent, the internal account's party address is used.",
    }),
  ),
  routing_details: Schema.optionalKey(
    Schema.Array(RoutingDetailCreateRequestSchema).annotate({
      description: 'An array of routing detail objects.',
    }),
  ),
  virtual_account_setting_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the virtual account setting used to allocate this virtual account.',
    }),
  ),
})

export type VirtualAccountCreateRequest = Schema.Schema.Type<
  typeof VirtualAccountCreateRequestSchema
>

export const VirtualAccountSettingSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    external_id: Schema.NullOr(Schema.String).annotate({
      description: 'A user-defined identifier for the virtual account setting.',
    }),
    id: Schema.String.check(Schema.isUUID()),
    live_mode: Schema.Boolean.annotate({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Schema.String,
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).length >= 6),
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['created_at', 'external_id', 'id', 'live_mode', 'object', 'updated_at'].includes(key),
    ),
  ),
)

export type VirtualAccountSetting = Schema.Schema.Type<typeof VirtualAccountSettingSchema>

export const VirtualAccountSettingCreateRequestSchema = Schema.Struct({
  allocation_identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The prefix, suffix, or bank-assigned identifier for the virtual account numbers.',
    }),
  ),
  allocation_length: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The total length of generated virtual account numbers.',
    }),
  ),
  allocation_range_end: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The inclusive end of the virtual account number range.',
    }),
  ),
  allocation_range_start: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The inclusive start of the virtual account number range.',
    }),
  ),
  allocation_type: Schema.String.annotate({
    description: 'The method used to allocate virtual account numbers.',
  }),
  external_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A user-defined identifier for the virtual account setting.',
    }),
  ),
  generated_allocation_identifier_length: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The length of a generated virtual account setting prefix.',
    }),
  ),
  internal_account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the internal account for the virtual account setting.',
  }),
})

export type VirtualAccountSettingCreateRequest = Schema.Schema.Type<
  typeof VirtualAccountSettingCreateRequestSchema
>

export const VirtualAccountUpdateRequestSchema = Schema.Struct({
  counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ledger_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: "The ledger account that you'd like to link to the virtual account.",
    }),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  party_address: Schema.optionalKey(
    Schema.NullOr(AddressRequestSchema).annotate({
      description:
        "The address of the owner of the virtual account. Omit to leave it unchanged; pass `null` to clear it, after which the internal account's party address is used.",
    }),
  ),
})

export type VirtualAccountUpdateRequest = Schema.Schema.Type<
  typeof VirtualAccountUpdateRequestSchema
>

export const BulkIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const BulkNameParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const MetadataQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
        const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
          const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
          return name === undefined ? acc : { ...acc, [name]: value }
        }, {})
        return Object.keys(out).length > 0 ? out : input
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Record(Schema.String, Schema.String)),
)

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiAccountCollectionFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      client_token: Schema.optionalKey(Schema.String),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      external_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountCollectionFlowSchema)),
})

export const postApiAccountCollectionFlowsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AccountCollectionFlowCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AccountCollectionFlowSchema),
})

export const getApiAccountCollectionFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AccountCollectionFlowSchema),
})

export const patchApiAccountCollectionFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AccountCollectionFlowUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AccountCollectionFlowSchema),
})

export const getApiBulkRequestsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action_type: Schema.optionalKey(Schema.Literals(['create', 'update', 'delete'])),
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
      resource_type: Schema.optionalKey(
        Schema.Literals([
          'payment_order',
          'ledger_account',
          'ledger_transaction',
          'expected_payment',
          'transaction',
          'transaction_line_item',
        ]),
      ),
      status: Schema.optionalKey(Schema.Literals(['pending', 'processing', 'completed'])),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BulkRequestSchema)),
})

export const postApiBulkRequestsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(BulkRequestCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BulkRequestSchema),
})

export const getApiBulkRequestsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BulkRequestSchema),
})

export const getApiBulkResultsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      entity_type: Schema.optionalKey(
        Schema.Literals([
          'payment_order',
          'ledger_account',
          'ledger_transaction',
          'expected_payment',
          'transaction',
          'transaction_line_item',
          'bulk_error',
        ]),
      ),
      per_page: Schema.optionalKey(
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
      request_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      request_type: Schema.optionalKey(Schema.Literal('bulk_request')),
      status: Schema.optionalKey(Schema.Literals(['pending', 'successful', 'failed'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BulkResultSchema)),
})

export const getApiBulkResultsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BulkResultSchema),
})

export const getApiCasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(Schema.Literals(['open', 'resolved'])),
      subject_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      subject_type: Schema.optionalKey(Schema.Literal('legal_entity')),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CaseSchema)),
})

export const getApiCasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(CaseSchema),
})

export const getApiConnectionLegalEntitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      connection_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      legal_entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(
        Schema.Literals(['completed', 'denied', 'failed', 'processing', 'suspended']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ConnectionLegalEntitySchema)),
})

export const postApiConnectionLegalEntitiesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ConnectionLegalEntityCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ConnectionLegalEntitySchema),
})

export const getApiConnectionLegalEntitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ConnectionLegalEntitySchema),
})

export const patchApiConnectionLegalEntitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ConnectionLegalEntityUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ConnectionLegalEntitySchema),
})

export const getApiConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      entity: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
      vendor_customer_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ConnectionSchema)),
})

export const getApiCounterpartiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      created_at_lower_bound: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_upper_bound: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      email: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
      external_id: Schema.optionalKey(Schema.String),
      legal_entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      name: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CounterpartySchema)),
})

export const postApiCounterpartiesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CounterpartyCreateRequestSchema),
  response: Schema.toStandardSchemaV1(CounterpartySchema),
})

export const getApiCounterpartiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(CounterpartySchema),
})

export const deleteApiCounterpartiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const patchApiCounterpartiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(CounterpartyUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(CounterpartySchema),
})

export const postApiCounterpartiesIdCollectAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CounterpartyCollectAccountRequestSchema),
  response: Schema.toStandardSchemaV1(CounterpartyCollectAccountResponseSchema),
})

export const getApiDocumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      documentable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      documentable_type: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      per_page: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)),
})

export const postApiDocumentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(DocumentCreateRequestSchema),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getApiDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getApiDocumentsIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getApiEmbeddableFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(Schema.String),
      template: Schema.optionalKey(
        Schema.Literals(['legal_entity_onboarding', 'account_collection', 'payment']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EmbeddableFlowSchema)),
})

export const postApiEmbeddableFlowsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(EmbeddableFlowCreateRequestSchema),
  response: Schema.toStandardSchemaV1(EmbeddableFlowSchema),
})

export const getApiEmbeddableFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EmbeddableFlowSchema),
})

export const patchApiEmbeddableFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(EmbeddableFlowUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(EmbeddableFlowSchema),
})

export const getApiEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      event_name: Schema.optionalKey(Schema.String),
      event_time_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      event_time_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      per_page: Schema.optionalKey(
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
      resource: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSchema)),
})

export const getApiEventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getApiExpectedPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      created_at_lower_bound: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_upper_bound: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
      external_id: Schema.optionalKey(Schema.String),
      internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(
        Schema.Literals(['archived', 'partially_reconciled', 'reconciled', 'unreconciled']),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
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
      ),
      updated_at_lower_bound: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updated_at_upper_bound: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExpectedPaymentSchema)),
})

export const postApiExpectedPaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ExpectedPaymentCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ExpectedPaymentSchema),
})

export const getApiExpectedPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ExpectedPaymentSchema),
})

export const deleteApiExpectedPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ExpectedPaymentSchema),
})

export const patchApiExpectedPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ExpectedPaymentUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ExpectedPaymentSchema),
})

export const getApiExternalAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      external_id: Schema.optionalKey(Schema.String),
      party_name: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ExternalAccountSchema)),
})

export const postApiExternalAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ExternalAccountCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ExternalAccountSchema),
})

export const getApiExternalAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ExternalAccountSchema),
})

export const deleteApiExternalAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const patchApiExternalAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(ExternalAccountUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ExternalAccountSchema),
})

export const postApiExternalAccountsIdCompleteVerificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ExternalAccountCompleteVerificationRequestSchema),
  response: Schema.toStandardSchemaV1(ExternalAccountSchema),
})

export const postApiExternalAccountsIdVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ExternalAccountVerifyRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema]),
  ),
})

export const getApiForeignExchangeQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      base_currency: Schema.optionalKey(Schema.String),
      effective_at_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      effective_at_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expires_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      target_currency: Schema.optionalKey(Schema.String),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ForeignExchangeQuoteSchema)),
})

export const postApiForeignExchangeQuotesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ForeignExchangeQuoteCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ForeignExchangeQuoteSchema),
})

export const getApiForeignExchangeQuotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ForeignExchangeQuoteSchema),
})

export const getApiHoldsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(Schema.NullOr(Schema.Literals(['active', 'resolved']))),
      target_id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
      target_type: Schema.optionalKey(Schema.NullOr(Schema.Literal('payment_order'))),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HoldSchema)),
})

export const postApiHoldsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      metadata: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
          description: 'Additional metadata for the hold',
        }),
      ),
      reason: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'The reason for the hold' }),
      ),
      status: Schema.Literal('active').annotate({ description: 'The status of the hold' }),
      target_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the target to hold',
      }),
      target_type: Schema.Literal('payment_order').annotate({
        description: 'The type of target to hold',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(HoldSchema),
})

export const getApiHoldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(HoldSchema),
})

export const patchApiHoldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      resolution: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'The resolution of the hold' }),
      ),
      status: Schema.Literal('resolved').annotate({ description: 'The new status of the hold' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(HoldSchema),
})

export const postApiIdentificationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(StandaloneIdentificationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(IdentificationSchema),
})

export const getApiIdentificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IdentificationSchema),
})

export const patchApiIdentificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(IdentificationUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(IdentificationSchema),
})

export const getApiIncomingPaymentDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      as_of_date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      as_of_date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(
        Schema.Literals(['completed', 'failed', 'held', 'pending', 'returned']),
      ),
      subtype: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      virtual_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IncomingPaymentDetailSchema)),
})

export const getApiIncomingPaymentDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(IncomingPaymentDetailSchema),
})

export const patchApiIncomingPaymentDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(IncomingPaymentDetailUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(IncomingPaymentDetailSchema),
})

export const getApiInternalAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      currency: Schema.optionalKey(CurrencySchema),
      external_id: Schema.optionalKey(Schema.String),
      legal_entity_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payment_direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
      payment_type: Schema.optionalKey(
        Schema.Literals([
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
      ),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(
        Schema.Literals(['active', 'pending_activation', 'suspended', 'pending_closure', 'closed']),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InternalAccountSchema)),
})

export const postApiInternalAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(InternalAccountCreateRequestSchema),
  response: Schema.toStandardSchemaV1(InternalAccountSchema),
})

export const getApiInternalAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(InternalAccountSchema),
})

export const patchApiInternalAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(InternalAccountUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(InternalAccountSchema),
})

export const postApiInternalAccountsIdRequestClosureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(InternalAccountSchema),
})

export const patchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, internal_account_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AccountCapabilityUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AccountCapabilitySchema),
})

export const getApiInternalAccountsInternalAccountIdBalanceReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ internal_account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      as_of_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      balance_report_type: Schema.optionalKey(
        Schema.Literals(['intraday', 'other', 'previous_day', 'real_time']),
      ),
      per_page: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(BalanceReportSchema)),
})

export const postApiInternalAccountsInternalAccountIdBalanceReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ internal_account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(BalanceReportCreateRequestSchema),
  response: Schema.toStandardSchemaV1(BalanceReportSchema),
})

export const getApiInternalAccountsInternalAccountIdBalanceReportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Literal('latest')]),
      internal_account_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(BalanceReportSchema),
})

export const deleteApiInternalAccountsInternalAccountIdBalanceReportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      internal_account_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getApiInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      created_at_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_at_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      due_date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      due_date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expected_payment_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      number: Schema.optionalKey(Schema.String),
      originating_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payment_order_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(
        Schema.Literals(['draft', 'paid', 'partially_paid', 'payment_pending', 'unpaid', 'voided']),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceSchema)),
})

export const postApiInvoicesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceCreateRequestSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const getApiInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const patchApiInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(InvoiceUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const putApiInvoicesIdPaymentOrdersPaymentOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, payment_order_id: Schema.String }),
  ),
})

export const getApiInvoicesInvoiceIdInvoiceLineItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ invoice_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(InvoiceLineItemSchema)),
})

export const postApiInvoicesInvoiceIdInvoiceLineItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ invoice_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceLineItemCreateRequestSchema),
  response: Schema.toStandardSchemaV1(InvoiceLineItemSchema),
})

export const getApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      invoice_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceLineItemSchema),
})

export const deleteApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      invoice_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceLineItemSchema),
})

export const patchApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      invoice_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceLineItemUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(InvoiceLineItemSchema),
})

export const getApiJournalEntriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      journal_report_id: Schema.String.check(Schema.isUUID()),
      page: Schema.optionalKey(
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
      per_page: Schema.optionalKey(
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
})

export const getApiJournalEntriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getApiJournalReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.Literals(['draft', 'published', 'ready'])) }),
  ),
})

export const getApiJournalReportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const patchApiJournalReportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      metadata: Schema.optionalKey(Schema.Struct({})),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiJournalSourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      journal_entry_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      journal_report_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      page: Schema.optionalKey(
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
      per_page: Schema.optionalKey(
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
      source_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      source_type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiJournalSourcesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getApiLedgerAccountBalanceMonitorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      'id[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LedgerAccountBalanceMonitorSchema)),
})

export const postApiLedgerAccountBalanceMonitorsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorSchema),
})

export const getApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorSchema),
})

export const deleteApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorSchema),
})

export const patchApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerAccountBalanceMonitorSchema),
})

export const getApiLedgerAccountCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      balances: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            effective_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['effective_at'].includes(key)),
          ),
        ),
      ),
      currency: Schema.optionalKey(Schema.String),
      external_id: Schema.optionalKey(Schema.String),
      ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      name: Schema.optionalKey(Schema.String),
      parent_ledger_account_category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      'id[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'name[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LedgerAccountCategorySchema)),
})

export const postApiLedgerAccountCategoriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LedgerAccountCategoryCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerAccountCategorySchema),
})

export const getApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      balances: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            as_of_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            effective_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['as_of_date', 'effective_at'].includes(key)),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LedgerAccountCategorySchema),
})

export const deleteApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LedgerAccountCategorySchema),
})

export const patchApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LedgerAccountCategoryUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerAccountCategorySchema),
})

export const putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        sub_category_id: Schema.String.check(Schema.isUUID()),
      }),
    ),
  })

export const deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        sub_category_id: Schema.String.check(Schema.isUUID()),
      }),
    ),
  })

export const putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      ledger_account_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        ledger_account_id: Schema.String.check(Schema.isUUID()),
      }),
    ),
  },
)

export const getApiLedgerAccountSettlementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      created_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      ledger_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      settled_ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      settlement_entry_direction: Schema.optionalKey(Schema.String),
      updated_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      'id[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LedgerAccountSettlementSchema)),
})

export const postApiLedgerAccountSettlementsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LedgerAccountSettlementCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerAccountSettlementSchema),
})

export const getApiLedgerAccountSettlementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LedgerAccountSettlementSchema),
})

export const patchApiLedgerAccountSettlementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LedgerAccountSettlementUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerAccountSettlementSchema),
})

export const deleteApiLedgerAccountSettlementsIdLedgerEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(LedgerAccountSettlementEntriesDeleteRequestSchema),
})

export const patchApiLedgerAccountSettlementsIdLedgerEntriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(LedgerAccountSettlementEntriesPatchRequestSchema),
})

export const postApiLedgerAccountStatementsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LedgerAccountStatementCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerAccountStatementSchema),
})

export const getApiLedgerAccountStatementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LedgerAccountStatementSchema),
})

export const getApiLedgerAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      available_balance_amount: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            eq: Schema.optionalKey(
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
            gt: Schema.optionalKey(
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
            gte: Schema.optionalKey(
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
            lt: Schema.optionalKey(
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
            lte: Schema.optionalKey(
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
            not_eq: Schema.optionalKey(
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
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['eq', 'gt', 'gte', 'lt', 'lte', 'not_eq'].includes(key),
            ),
          ),
        ),
      ),
      balances: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            as_of_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            effective_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            effective_at_lower_bound: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            effective_at_upper_bound: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'as_of_date',
                'effective_at',
                'effective_at_lower_bound',
                'effective_at_upper_bound',
              ].includes(key),
            ),
          ),
        ),
      ),
      created_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      currency: Schema.optionalKey(Schema.String),
      external_id: Schema.optionalKey(Schema.String),
      ledger_account_category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      normal_balance: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
      pending_balance_amount: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            eq: Schema.optionalKey(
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
            gt: Schema.optionalKey(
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
            gte: Schema.optionalKey(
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
            lt: Schema.optionalKey(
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
            lte: Schema.optionalKey(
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
            not_eq: Schema.optionalKey(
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
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['eq', 'gt', 'gte', 'lt', 'lte', 'not_eq'].includes(key),
            ),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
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
      posted_balance_amount: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            eq: Schema.optionalKey(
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
            gt: Schema.optionalKey(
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
            gte: Schema.optionalKey(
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
            lt: Schema.optionalKey(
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
            lte: Schema.optionalKey(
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
            not_eq: Schema.optionalKey(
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
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['eq', 'gt', 'gte', 'lt', 'lte', 'not_eq'].includes(key),
            ),
          ),
        ),
      ),
      updated_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      'id[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'name[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LedgerAccountSchema)),
})

export const postApiLedgerAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LedgerAccountCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerAccountSchema),
})

export const getApiLedgerAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      balances: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            as_of_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            as_of_lock_version: Schema.optionalKey(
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
            effective_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            effective_at_lower_bound: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            effective_at_upper_bound: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'as_of_date',
                'as_of_lock_version',
                'effective_at',
                'effective_at_lower_bound',
                'effective_at_upper_bound',
              ].includes(key),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LedgerAccountSchema),
})

export const deleteApiLedgerAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LedgerAccountSchema),
})

export const patchApiLedgerAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LedgerAccountUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerAccountSchema),
})

export const getApiLedgerEntriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      amount: Schema.optionalKey(
        Schema.Struct({
          eq: Schema.optionalKey(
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
          gt: Schema.optionalKey(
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
          gte: Schema.optionalKey(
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
          lt: Schema.optionalKey(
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
          lte: Schema.optionalKey(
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
      as_of_lock_version: Schema.optionalKey(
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
      direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
      effective_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      effective_date: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      ledger_account_category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_account_lock_version: Schema.optionalKey(
        Schema.Record(
          Schema.String,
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
      ),
      ledger_account_payout_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_account_settlement_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_account_statement_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      order_by: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            created_at: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
            effective_at: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['created_at', 'effective_at'].includes(key)),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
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
      show_balances: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      show_deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      status: Schema.optionalKey(Schema.Literals(['pending', 'posted', 'archived'])),
      'status[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['pending', 'posted', 'archived']))),
        ),
      ),
      updated_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      'id[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LedgerEntrySchema)),
})

export const getApiLedgerEntriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_balances: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LedgerEntrySchema),
})

export const patchApiLedgerEntriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LedgerEntryUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerEntrySchema),
})

export const getApiLedgerTransactionVersionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      created_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      ledger_account_statement_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      version: Schema.optionalKey(
        Schema.Record(
          Schema.String,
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LedgerTransactionVersionSchema)),
})

export const getApiLedgerTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      amount: Schema.optionalKey(
        Schema.Struct({
          eq: Schema.optionalKey(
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
          gt: Schema.optionalKey(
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
          gte: Schema.optionalKey(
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
          lt: Schema.optionalKey(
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
          lte: Schema.optionalKey(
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
      effective_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      effective_date: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      external_id: Schema.optionalKey(Schema.String),
      ledger_account_category_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_account_settlement_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledger_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledgerable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ledgerable_type: Schema.optionalKey(
        Schema.Literals([
          'expected_payment',
          'incoming_payment_detail',
          'payment_order',
          'return',
          'reversal',
        ]),
      ),
      order_by: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            created_at: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
            effective_at: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['created_at', 'effective_at'].includes(key)),
          ),
        ),
      ),
      partially_posts_ledger_transaction_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()),
      ),
      per_page: Schema.optionalKey(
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
      posted_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      reverses_ledger_transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      status: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['pending', 'posted', 'archived']),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.Literals(['pending', 'posted', 'archived']))),
          ),
        ]),
      ),
      updated_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      'id[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LedgerTransactionSchema)),
})

export const postApiLedgerTransactionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LedgerTransactionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerTransactionSchema),
})

export const getApiLedgerTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LedgerTransactionSchema),
})

export const patchApiLedgerTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LedgerTransactionUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerTransactionSchema),
})

export const postApiLedgerTransactionsIdPartialPostHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LedgerTransactionPartialPostCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerTransactionSchema),
})

export const postApiLedgerTransactionsIdReversalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LedgerTransactionReversalCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerTransactionSchema),
})

export const getApiLedgerTransactionsIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      created_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      per_page: Schema.optionalKey(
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
      version: Schema.optionalKey(
        Schema.Record(
          Schema.String,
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
      ),
      'id[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LedgerTransactionVersionSchema)),
})

export const getApiLedgersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
      updated_at: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      'id[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LedgerSchema)),
})

export const postApiLedgersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LedgerCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerSchema),
})

export const getApiLedgersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LedgerSchema),
})

export const deleteApiLedgersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(LedgerSchema),
})

export const patchApiLedgersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(LedgerUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(LedgerSchema),
})

export const getApiLegalEntitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      external_id: Schema.optionalKey(Schema.String),
      legal_entity_type: Schema.optionalKey(Schema.Literals(['business', 'individual'])),
      per_page: Schema.optionalKey(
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
      show_deleted: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Literals(['pending', 'draft', 'active', 'suspended', 'denied']),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LegalEntitySchema)),
})

export const postApiLegalEntitiesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LegalEntityCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LegalEntitySchema),
})

export const getApiLegalEntitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LegalEntitySchema),
})

export const patchApiLegalEntitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(LegalEntityUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(LegalEntitySchema),
})

export const postApiLegalEntityAssociationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LegalEntityAssociationCreateRequestSchema),
  response: Schema.toStandardSchemaV1(LegalEntityAssociationSchema),
})

export const deleteApiLegalEntityAssociationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LegalEntityAssociationSchema),
})

export const getApiPaymentActionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actionable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      actionable_type: Schema.optionalKey(Schema.String),
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      created_at: Schema.optionalKey(
        Schema.Struct({
          eq: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          gt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          gte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          lt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          lte: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
      internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      status: Schema.optionalKey(
        Schema.Literals([
          'pending',
          'processable',
          'processing',
          'sent',
          'acknowledged',
          'failed',
          'cancelled',
        ]),
      ),
      type: Schema.optionalKey(Schema.Literals(['void', 'stop', 'issue'])),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentActionSchema)),
})

export const postApiPaymentActionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentActionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentActionSchema),
})

export const getApiPaymentActionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PaymentActionSchema),
})

export const patchApiPaymentActionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(PaymentActionUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentActionSchema),
})

export const getApiPaymentFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      client_token: Schema.optionalKey(Schema.String),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      originating_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payment_order_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      receiving_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentFlowSchema)),
})

export const postApiPaymentFlowsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentFlowCreateRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentFlowSchema),
})

export const getApiPaymentFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaymentFlowSchema),
})

export const patchApiPaymentFlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentFlowUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentFlowSchema),
})

export const getApiPaymentOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      created_at_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      direction: Schema.optionalKey(Schema.Literals(['credit', 'debit'])),
      effective_date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      effective_date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      external_id: Schema.optionalKey(Schema.String),
      originating_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      priority: Schema.optionalKey(Schema.Literals(['high', 'normal'])),
      process_after_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      process_after_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      reference_number: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      type: Schema.optionalKey(
        Schema.Literals([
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
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentOrderSchema)),
})

export const postApiPaymentOrdersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      accounting: Schema.optionalKey(AccountingSchema),
      accounting_category_id: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
          jsonSchemaDeprecated: true,
        }),
      ),
      accounting_ledger_class_id: Schema.optionalKey(
        Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description:
            'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
          jsonSchemaDeprecated: true,
        }),
      ),
      amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({
          description:
            "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
        }),
      charge_bearer: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['shared', 'sender', 'receiver'])).annotate({
          description:
            'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        }),
      ),
      currency: Schema.optionalKey(
        CurrencySchema.annotate({
          description: 'Defaults to the currency of the originating account.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional description for internal use.',
        }),
      ),
      direction: Schema.Literals(['credit', 'debit']).annotate({
        description:
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      }),
      documents: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(PaymentOrderDocumentCreateRequestSchema)),
        ).annotate({
          description:
            "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
        }),
      ),
      effective_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description:
            "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
        }),
      ),
      end_to_end_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
        }),
      ),
      expires_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'RFP payments require an expires_at. This value must be past the effective_date.',
        }),
      ),
      external_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'An optional user-defined 180 character unique identifier.',
        }),
      ),
      fallback_type: Schema.optionalKey(
        Schema.Literal('ach').annotate({
          description:
            'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
        }),
      ),
      foreign_exchange_contract: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
        }),
      ),
      foreign_exchange_indicator: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['fixed_to_variable', 'variable_to_fixed'])).annotate({
          description:
            'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        }),
      ),
      ledger_transaction: Schema.optionalKey(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional description for internal use.',
            }),
          ),
          effective_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
            }),
          ),
          effective_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
            }),
          ),
          ledger_entries: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  amount: Schema.optionalKey(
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
                      .check(Schema.isInt())
                      .annotate({
                        description:
                          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
                      }),
                  ),
                  amount_string: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
                    }),
                  ),
                  available_balance_amount: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
                          Schema.Record(
                            Schema.String,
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
                        ),
                      ),
                    ).annotate({
                      description:
                        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                    }),
                  ),
                  direction: Schema.Literals(['credit', 'debit']).annotate({
                    description:
                      "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
                  }),
                  effective_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                    }),
                  ),
                  ledger_account_id: Schema.String.check(Schema.isUUID()).annotate({
                    description: 'The ledger account that this ledger entry is associated with.',
                  }),
                  lock_version: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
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
                      ),
                    ).annotate({
                      description:
                        'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
                    }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Record(Schema.String, Schema.String).annotate({
                      description:
                        'Additional data represented as key-value pairs. Both the key and value must be strings.',
                      jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                    }),
                  ),
                  pending_balance_amount: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
                          Schema.Record(
                            Schema.String,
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
                        ),
                      ),
                    ).annotate({
                      description:
                        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                    }),
                  ),
                  posted_balance_amount: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
                          Schema.Record(
                            Schema.String,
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
                        ),
                      ),
                    ).annotate({
                      description:
                        'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                    }),
                  ),
                  show_resulting_ledger_account_balances: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          ),
                        ),
                      ),
                    ).annotate({
                      description:
                        'If true, response will include the balance of the associated ledger account for the entry.',
                    }),
                  ),
                }).annotate({
                  description: 'At least one of "amount" or "amount_string" is required.',
                }),
              ),
            ),
          ).annotate({ description: 'An array of ledger entry objects.' }),
          ledgerable_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
            }),
          ),
          ledgerable_type: Schema.optionalKey(
            Schema.Literals([
              'expected_payment',
              'incoming_payment_detail',
              'payment_order',
              'return',
              'reversal',
            ]).annotate({
              description:
                'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['archived', 'pending', 'posted']).annotate({
              description: 'To post a ledger transaction at creation, use `posted`.',
            }),
          ),
        }).annotate({
          description:
            'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
        }),
      ),
      ledger_transaction_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
        }),
      ),
      line_items: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                accounting_category_id: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
                  }),
                ),
                amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                  .annotate({
                    description:
                      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
                  }),
                description: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'A free-form description of the line item.',
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.String).annotate({
                    description:
                      'Additional data represented as key-value pairs. Both the key and value must be strings.',
                    jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                  }),
                ),
              }),
            ),
          ),
        ).annotate({
          description:
            'An array of line items that must sum up to the amount of the payment order.',
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
      ),
      nsf_protected: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
          }),
      ),
      originating_account_id: Schema.String.check(Schema.isUUID()).annotate({
        description: "The ID of one of your organization's internal accounts.",
      }),
      originating_party_address: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Struct({
                country: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Country code conforms to [ISO 3166-1 alpha-2]',
                  }),
                ),
                line1: Schema.optionalKey(Schema.NullOr(Schema.String)),
                line2: Schema.optionalKey(Schema.NullOr(Schema.String)),
                locality: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  }),
                ),
                postal_code: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The postal code of the address.',
                  }),
                ),
                region: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  }),
                ),
              }),
            ),
          ),
        ).annotate({
          description:
            'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
        }),
      ),
      originating_party_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
        }),
      ),
      originating_secondary_party_name: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 35, {
              expected: 'a string of at most 35 characters',
            }),
          ),
        ).annotate({
          description:
            "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
        }),
      ),
      priority: Schema.optionalKey(
        Schema.Literals(['high', 'normal']).annotate({
          description:
            'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
        }),
      ),
      process_after: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
        }),
      ),
      purpose: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
        }),
      ),
      receiving_account: Schema.optionalKey(
        Schema.Struct({
          account_details: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    account_number: Schema.String,
                    account_number_type: Schema.optionalKey(
                      Schema.Literals([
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
                      ]),
                    ),
                  }),
                ),
              ),
            ),
          ),
          account_type: Schema.optionalKey(ExternalAccountTypeSchema),
          contact_details: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ContactDetailCreateRequestSchema)),
            ),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
          ),
          ledger_account: Schema.optionalKey(
            Schema.Struct({
              currency: Schema.String.annotate({
                description: 'The currency of the ledger account.',
              }),
              currency_exponent: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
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
                  ),
                ).annotate({ description: 'The currency exponent of the ledger account.' }),
              ),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The description of the ledger account.',
                }),
              ),
              external_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'An optional user-defined 180 character unique identifier.',
                }),
              ),
              ledger_account_category_ids: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
                ).annotate({
                  description:
                    'The array of ledger account category ids that this ledger account should be a child of.',
                }),
              ),
              ledger_id: Schema.String.check(Schema.isUUID()).annotate({
                description: 'The id of the ledger that this account belongs to.',
              }),
              ledgerable_id: Schema.optionalKey(
                Schema.String.check(Schema.isUUID()).annotate({
                  description:
                    'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
                }),
              ),
              ledgerable_type: Schema.optionalKey(
                Schema.Literals([
                  'external_account',
                  'internal_account',
                  'virtual_account',
                ]).annotate({
                  description:
                    'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
                }),
              ),
              metadata: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.String).annotate({
                  description:
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                }),
              ),
              name: Schema.String.annotate({ description: 'The name of the ledger account.' }),
              normal_balance: Schema.Literals(['credit', 'debit']).annotate({
                description: 'The normal balance of the ledger account.',
              }),
            }).annotate({
              description:
                'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              jsonSchemaExamples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "A nickname for the external account. This is only for internal usage and won't affect any payments",
            }),
          ),
          party_address: Schema.optionalKey(
            AddressRequestSchema.annotate({ description: 'Required if receiving wire payments.' }),
          ),
          party_identifier: Schema.optionalKey(Schema.String),
          party_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If this value isn't provided, it will be inherited from the counterparty's name.",
            }),
          ),
          party_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['business', 'individual'])).annotate({
              description: 'Either `individual` or `business`.',
            }),
          ),
          plaid_processor_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
            }),
          ),
          routing_details: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    payment_type: Schema.optionalKey(
                      Schema.Literals([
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
                    ),
                    routing_number: Schema.String,
                    routing_number_type: Schema.Literals([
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
              ),
            ),
          ),
        }).annotate({
          description:
            'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
        }),
      ),
      receiving_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
        }),
      ),
      reconciliation_status: Schema.optionalKey(
        Schema.Literals(['unreconciled', 'tentatively_reconciled', 'reconciled']).annotate({
          description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.',
        }),
      ),
      remittance_information: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
        }),
      ),
      send_remittance_advice: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description:
            'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
        }),
      ),
      statement_descriptor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
        }),
      ),
      subtype: Schema.optionalKey(PaymentOrderSubtypeSchema),
      transaction_monitoring_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description:
              'A flag that determines whether a payment order should go through transaction monitoring.',
            jsonSchemaDeprecated: true,
          }),
      ),
      type: PaymentOrderTypeSchema,
      ultimate_originating_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
        }),
      ),
      ultimate_originating_party_address: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Struct({
                country: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Country code conforms to [ISO 3166-1 alpha-2]',
                  }),
                ),
                line1: Schema.optionalKey(Schema.String),
                line2: Schema.optionalKey(Schema.String),
                locality: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  }),
                ),
                postal_code: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The postal code of the address.' }),
                ),
                region: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  }),
                ),
              }),
            ),
          ),
        ).annotate({ description: 'Address of the ultimate originator of the payment order.' }),
      ),
      ultimate_originating_party_identifier: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Identifier of the ultimate originator of the payment order.',
        }),
      ),
      ultimate_originating_party_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Name of the ultimate originator of the payment order.',
        }),
      ),
      ultimate_receiving_party_identifier: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Identifier of the ultimate funds recipient.',
        }),
      ),
      ultimate_receiving_party_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Name of the ultimate funds recipient.',
        }),
      ),
      vendor_attributes: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentOrderCreateRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentOrderSchema),
})

export const postApiPaymentOrdersCreateAsyncHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentOrderAsyncCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AsyncResponseSchema),
})

export const getApiPaymentOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(PaymentOrderSchema),
})

export const patchApiPaymentOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(PaymentOrderUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentOrderSchema),
})

export const getApiPaymentOrdersPaymentOrderIdReversalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ payment_order_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(ReversalSchema)),
})

export const postApiPaymentOrdersPaymentOrderIdReversalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payment_order_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The id of the payment order being reversed.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ReversalCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ReversalSchema),
})

export const getApiPaymentOrdersPaymentOrderIdReversalsReversalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      payment_order_id: Schema.String.check(Schema.isUUID()),
      reversal_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReversalSchema),
})

export const getApiPaymentReferencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
      reference_number: Schema.optionalKey(Schema.String),
      referenceable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      referenceable_type: Schema.optionalKey(
        Schema.Literals([
          'payment_order',
          'return',
          'reversal',
          'incoming_payment_detail',
          'transaction',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentReferenceObjectSchema)),
})

export const getApiPaymentReferencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(PaymentReferenceObjectSchema),
})

export const getApiPingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PingResponseSchema),
})

export const getApiReturnsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      returnable_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      returnable_type: Schema.optionalKey(
        Schema.Literals(['incoming_payment_detail', 'payment_order', 'return', 'reversal']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReturnSchema)),
})

export const postApiReturnsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ReturnCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ReturnSchema),
})

export const getApiReturnsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ReturnSchema),
})

export const patchApiSimulationsCasesIdResolveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CaseResolveRequestSchema),
  response: Schema.toStandardSchemaV1(CaseSchema),
})

export const postApiSimulationsIncomingPaymentDetailsCreateAsyncHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(IncomingPaymentDetailCreateRequestSchema),
  response: Schema.toStandardSchemaV1(IncomingPaymentDetailSchema),
})

export const patchApiSimulationsLegalEntitiesIdUpdateStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(LegalEntityUpdateStatusRequestSchema),
  response: Schema.toStandardSchemaV1(LegalEntitySchema),
})

export const getApiTransactionLineItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      id: Schema.optionalKey(Schema.Record(Schema.String, Schema.String.check(Schema.isUUID()))),
      per_page: Schema.optionalKey(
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
      transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      type: Schema.optionalKey(Schema.NullOr(Schema.Literals(['originating', 'receiving']))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TransactionLineItemSchema)),
})

export const postApiTransactionLineItemsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransactionLineItemCreateRequestSchema),
  response: Schema.toStandardSchemaV1(TransactionLineItemSchema),
})

export const getApiTransactionLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TransactionLineItemSchema),
})

export const deleteApiTransactionLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const getApiTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      as_of_date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      as_of_date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      description: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.String),
      internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      payment_type: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
      posted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      vendor_id: Schema.optionalKey(Schema.String),
      virtual_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TransactionSchema)),
})

export const postApiTransactionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(TransactionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const getApiTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const deleteApiTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
})

export const patchApiTransactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(TransactionUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(TransactionSchema),
})

export const getApiTransactionsTransactionIdLineItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ transaction_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
      type: Schema.optionalKey(Schema.NullOr(Schema.Literals(['originating', 'receiving']))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TransactionLineItemSchema)),
})

export const getApiValidationsRoutingNumbersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      routing_number: Schema.String,
      routing_number_type: Schema.Literals([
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
  ),
  response: Schema.toStandardSchemaV1(RoutingNumberLookupRequestSchema),
})

export const getApiVirtualAccountSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      external_id: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(VirtualAccountSettingSchema)),
})

export const postApiVirtualAccountSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(VirtualAccountSettingCreateRequestSchema),
  response: Schema.toStandardSchemaV1(VirtualAccountSettingSchema),
})

export const getApiVirtualAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      counterparty_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      external_id: Schema.optionalKey(Schema.String),
      internal_account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      per_page: Schema.optionalKey(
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
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VirtualAccountSchema)),
})

export const postApiVirtualAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(VirtualAccountCreateRequestSchema),
  response: Schema.toStandardSchemaV1(VirtualAccountSchema),
})

export const getApiVirtualAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(VirtualAccountSchema),
})

export const deleteApiVirtualAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(VirtualAccountSchema),
})

export const patchApiVirtualAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(VirtualAccountUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(VirtualAccountSchema),
})

export const getApiAccountsTypeAccountIdAccountDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      accounts_type: AccountsTypeSchema,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(AccountDetailSchema)),
})

export const postApiAccountsTypeAccountIdAccountDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      accounts_type: Schema.Literal('external_accounts'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(AccountDetailCreateRequestSchema),
  response: Schema.toStandardSchemaV1(AccountDetailSchema),
})

export const getApiAccountsTypeAccountIdAccountDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      accounts_type: AccountsTypeSchema,
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountDetailSchema),
})

export const deleteApiAccountsTypeAccountIdAccountDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      accounts_type: Schema.Literal('external_accounts'),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getApiAccountsTypeAccountIdRoutingDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      accounts_type: AccountsTypeSchema,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(RoutingDetailSchema)),
})

export const postApiAccountsTypeAccountIdRoutingDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      accounts_type: Schema.Literal('external_accounts'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(RoutingDetailCreateRequestSchema),
  response: Schema.toStandardSchemaV1(RoutingDetailSchema),
})

export const getApiAccountsTypeAccountIdRoutingDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      accounts_type: AccountsTypeSchema,
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(RoutingDetailSchema),
})

export const deleteApiAccountsTypeAccountIdRoutingDetailsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      accounts_type: Schema.Literal('external_accounts'),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getApiDocumentableTypeDocumentableIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentable_id: Schema.String.check(Schema.isUUID()),
      documentable_type: Schema.Literals([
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
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      document_type: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(DocumentSchema)),
})

export const postApiDocumentableTypeDocumentableIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentable_id: Schema.String.check(Schema.isUUID()),
      documentable_type: Schema.Literals([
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
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(LegacyDocumentCreateRequestSchema),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getApiDocumentableTypeDocumentableIdDocumentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentable_id: Schema.String.check(Schema.isUUID()),
      documentable_type: Schema.Literals([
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
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(DocumentSchema),
})

export const getApiDocumentableTypeDocumentableIdDocumentsIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      documentable_id: Schema.String.check(Schema.isUUID()),
      documentable_type: Schema.Literals([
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
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getApiItemizableTypeItemizableIdLineItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      itemizable_id: Schema.String.check(Schema.isUUID()),
      itemizable_type: Schema.Literals(['expected_payments', 'payment_orders']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after_cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      per_page: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(LineItemSchema)),
})

export const getApiItemizableTypeItemizableIdLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      itemizable_id: Schema.String.check(Schema.isUUID()),
      itemizable_type: Schema.Literals(['expected_payments', 'payment_orders']),
    }),
  ),
  response: Schema.toStandardSchemaV1(LineItemSchema),
})

export const patchApiItemizableTypeItemizableIdLineItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()),
      itemizable_id: Schema.String.check(Schema.isUUID()),
      itemizable_type: Schema.Literals(['expected_payments', 'payment_orders']),
    }),
  ),
  json: Schema.toStandardSchemaV1(LineItemUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(LineItemSchema),
})
