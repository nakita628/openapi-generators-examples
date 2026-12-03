import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountCapabilitySchema = v.pipe(
  v.looseObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description(
        'One of `debit` or `credit`. Indicates the direction of money movement this capability is responsible for.',
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    identifier: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    payment_type: v.pipe(
      v.picklist([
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
      v.description(
        'Indicates the the type of payment this capability is responsible for originating.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 9),
  v.check((input) => Object.keys(input).length <= 9),
)

export type AccountCapability = v.InferOutput<typeof AccountCapabilitySchema>

export const AccountCapabilityUpdateRequestSchema = v.pipe(
  v.strictObject({
    identifier: v.pipe(
      v.string(),
      v.description(
        'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 1),
  v.check((input) => Object.keys(input).length <= 1),
)

export type AccountCapabilityUpdateRequest = v.InferOutput<
  typeof AccountCapabilityUpdateRequestSchema
>

export const AccountCollectionFlowSchema = v.pipe(
  v.strictObject({
    client_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The client token of the account collection flow.  This token can be used to embed account collection in your client-side application.',
        ),
      ),
    ),
    counterparty_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of a counterparty. An external account created with this flow will be associated with this counterparty.',
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_account_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('If present, the ID of the external account created using this flow.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    live_mode: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
        ),
      ),
    ),
    object: v.optional(v.string()),
    payment_types: v.array(
      v.pipe(
        v.picklist(['ach', 'wire']),
        v.description(
          'An account created with this flow will support payments of one of these types.',
        ),
      ),
    ),
    receiving_countries: v.optional(
      v.array(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'An account created with this flow will support wires from the US to these countries.',
          ),
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['cancelled', 'completed', 'expired', 'pending']),
        v.description(
          'The current status of the account collection flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
        ),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 10),
)

export type AccountCollectionFlow = v.InferOutput<typeof AccountCollectionFlowSchema>

export const AccountCollectionFlowCreateRequestSchema = v.object({
  counterparty_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Required.'),
  ),
  payment_types: v.array(
    v.pipe(v.string(), v.description('Required. At least one of `ach`, `wire` or `check`.')),
  ),
  receiving_countries: v.optional(
    v.array(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('Optional. Array of 3-digit ISO country codes.'),
      ),
    ),
  ),
})

export type AccountCollectionFlowCreateRequest = v.InferOutput<
  typeof AccountCollectionFlowCreateRequestSchema
>

export const AccountCollectionFlowUpdateRequestSchema = v.object({
  status: v.pipe(
    v.literal('cancelled'),
    v.description(
      'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
    ),
  ),
})

export type AccountCollectionFlowUpdateRequest = v.InferOutput<
  typeof AccountCollectionFlowUpdateRequestSchema
>

export const AccountDetailSchema = v.pipe(
  v.strictObject({
    account_number: v.optional(
      v.pipe(v.string(), v.description('The account number for the bank account.')),
    ),
    account_number_safe: v.pipe(
      v.string(),
      v.description('The last 4 digits of the account_number.'),
    ),
    account_number_type: v.pipe(
      v.picklist([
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
      v.description(
        'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 8),
  v.check((input) => Object.keys(input).length <= 9),
)

export type AccountDetail = v.InferOutput<typeof AccountDetailSchema>

export const AccountDetailCreateRequestSchema = v.object({
  account_number: v.pipe(v.string(), v.description('The account number for the bank account.')),
  account_number_type: v.optional(
    v.pipe(
      v.picklist([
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
      v.description(
        'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
      ),
    ),
  ),
})

export type AccountDetailCreateRequest = v.InferOutput<typeof AccountDetailCreateRequestSchema>

export const AccountingSchema = v.pipe(
  v.partial(
    v.object({
      account_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        ),
        v.metadata({ deprecated: true }),
      ),
      class_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type Accounting = v.InferOutput<typeof AccountingSchema>

export const AccountsTypeSchema = v.picklist(['external_accounts', 'internal_accounts'])

export type AccountsType = v.InferOutput<typeof AccountsTypeSchema>

export const AddressSchema = v.nullable(
  v.pipe(
    v.strictObject({
      country: v.pipe(
        v.nullable(v.string()),
        v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      line1: v.nullable(v.string()),
      line2: v.nullable(v.string()),
      live_mode: v.pipe(
        v.boolean(),
        v.description(
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
        ),
      ),
      locality: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        ),
      ),
      object: v.string(),
      postal_code: v.pipe(v.nullable(v.string()), v.description('The postal code of the address.')),
      region: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 11),
  ),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AddressRequestSchema = v.partial(
  v.object({
    country: v.pipe(
      v.nullable(v.string()),
      v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
    ),
    line1: v.nullable(v.string()),
    line2: v.nullable(v.string()),
    locality: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
    ),
    postal_code: v.pipe(v.nullable(v.string()), v.description('The postal code of the address.')),
    region: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    ),
  }),
)

export type AddressRequest = v.InferOutput<typeof AddressRequestSchema>

export const AlertConditionSchema = v.pipe(
  v.strictObject({
    field: v.pipe(
      v.string(),
      v.description(
        'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
      ),
    ),
    operator: v.pipe(
      v.string(),
      v.description(
        'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
      ),
    ),
    value: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 3),
)

export type AlertCondition = v.InferOutput<typeof AlertConditionSchema>

export const AlertConditionCreateRequestSchema = v.object({
  field: v.pipe(
    v.string(),
    v.description(
      'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
    ),
  ),
  operator: v.pipe(
    v.string(),
    v.description(
      'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
    ),
  ),
  value: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
    ),
  ),
})

export type AlertConditionCreateRequest = v.InferOutput<typeof AlertConditionCreateRequestSchema>

export const AsyncResponseSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    object: v.string(),
  }),
  v.check((input) => Object.keys(input).length >= 2),
)

export type AsyncResponse = v.InferOutput<typeof AsyncResponseSchema>

export const CurrencySchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Three-letter ISO currency code.'),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const BalanceSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(v.pipe(v.number(), v.integer()), v.description('The balance amount.')),
    amount_string: v.pipe(
      v.string(),
      v.description(
        'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      ),
    ),
    as_of_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The date on which the balance became true for the account.'),
    ),
    as_of_time: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          ),
        ),
      ),
      v.description('The time on which the balance became true for the account.'),
    ),
    balance_type: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.pipe(CurrencySchema, v.description('The currency of the balance.')),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    value_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The date on which the balance becomes available.'),
    ),
    vendor_code: v.pipe(
      v.string(),
      v.description('The code used by the bank when reporting this specific balance.'),
    ),
    vendor_code_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 14),
)

export type Balance = v.InferOutput<typeof BalanceSchema>

export const BalanceCreateRequestSchema = v.pipe(
  v.pipe(
    v.strictObject({
      amount: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('The balance amount.')),
      ),
      amount_string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
          ),
        ),
      ),
      balance_type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
        ),
      ),
      vendor_code: v.pipe(
        v.string(),
        v.description('The code used by the bank when reporting this specific balance.'),
      ),
      vendor_code_type: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 3),
  ),
  v.description('At least one of "amount" or "amount_string" is required.'),
)

export type BalanceCreateRequest = v.InferOutput<typeof BalanceCreateRequestSchema>

export const BalanceReportSchema = v.pipe(
  v.strictObject({
    as_of_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date of the balance report in local time.'),
    ),
    as_of_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
      v.description('The time (24-hour clock) of the balance report in local time.'),
    ),
    balance_report_type: v.pipe(
      v.picklist(['intraday', 'other', 'previous_day', 'real_time']),
      v.description(
        'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
      ),
    ),
    balances: v.pipe(v.array(BalanceSchema), v.description('An array of `Balance` objects.')),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    internal_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The ID of one of your organization's Internal Accounts."),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 10),
)

export type BalanceReport = v.InferOutput<typeof BalanceReportSchema>

export const BalanceReportCreateRequestSchema = v.object({
  as_of_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The date of the balance report in local time.'),
  ),
  as_of_time: v.pipe(
    v.string(),
    v.description('The time (24-hour clock) of the balance report in local time.'),
  ),
  balance_report_type: v.pipe(
    v.picklist(['intraday', 'other', 'previous_day', 'real_time']),
    v.description(
      'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
    ),
  ),
  balances: v.pipe(
    v.array(BalanceCreateRequestSchema),
    v.description('An array of `Balance` objects.'),
  ),
})

export type BalanceReportCreateRequest = v.InferOutput<typeof BalanceReportCreateRequestSchema>

export const BulkErrorSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    request_errors: v.array(
      v.partial(v.object({ code: v.string(), message: v.string(), parameter: v.string() })),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 6),
)

export type BulkError = v.InferOutput<typeof BulkErrorSchema>

export const BulkRequestSchema = v.pipe(
  v.strictObject({
    action_type: v.pipe(
      v.picklist(['create', 'update', 'delete']),
      v.description('One of create, or update.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    failed_result_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of failed bulk results so far for this request'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    resource_type: v.pipe(
      v.picklist([
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
      ]),
      v.description('One of payment_order, expected_payment, or ledger_transaction.'),
    ),
    status: v.pipe(
      v.picklist(['pending', 'processing', 'completed']),
      v.description('One of pending, processing, or completed.'),
    ),
    success_result_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of successful bulk results so far for this request'),
    ),
    total_resource_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total number of items in the `resources` array. Once a bulk request is completed, `success_result_count` + `failed_result_count` will be equal to `total_result_count`.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 12),
)

export type BulkRequest = v.InferOutput<typeof BulkRequestSchema>

export const LedgerEntryCreateRequestSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
        ),
      ),
    ),
    amount_string: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
        ),
      ),
    ),
    available_balance_amount: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer()))),
        v.description(
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        ),
      ),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description(
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      ),
    ),
    effective_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
        ),
      ),
    ),
    ledger_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ledger account that this ledger entry is associated with.'),
    ),
    lock_version: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
      ),
    ),
    pending_balance_amount: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer()))),
        v.description(
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        ),
      ),
    ),
    posted_balance_amount: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer()))),
        v.description(
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        ),
      ),
    ),
    show_resulting_ledger_account_balances: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If true, response will include the balance of the associated ledger account for the entry.',
        ),
      ),
    ),
  }),
  v.description('At least one of "amount" or "amount_string" is required.'),
)

export type LedgerEntryCreateRequest = v.InferOutput<typeof LedgerEntryCreateRequestSchema>

export const LedgerTransactionCreateRequestSchema = v.object({
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('An optional description for internal use.')),
  ),
  effective_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      ),
    ),
  ),
  effective_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
      ),
    ),
  ),
  external_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      ),
    ),
  ),
  ledger_entries: v.pipe(
    v.array(LedgerEntryCreateRequestSchema),
    v.description('An array of ledger entry objects.'),
  ),
  ledgerable_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      ),
    ),
  ),
  ledgerable_type: v.optional(
    v.pipe(
      v.picklist([
        'expected_payment',
        'incoming_payment_detail',
        'payment_order',
        'return',
        'reversal',
      ]),
      v.description(
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['archived', 'pending', 'posted']),
      v.description('To post a ledger transaction at creation, use `posted`.'),
    ),
  ),
})

export type LedgerTransactionCreateRequest = v.InferOutput<
  typeof LedgerTransactionCreateRequestSchema
>

export const LineItemRequestSchema = v.object({
  accounting_category_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      ),
    ),
  ),
  amount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    ),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('A free-form description of the line item.')),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
})

export type LineItemRequest = v.InferOutput<typeof LineItemRequestSchema>

export const ExternalAccountTypeSchema = v.pipe(
  v.picklist([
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
  v.description('Can be `checking`, `savings` or `other`.'),
)

export type ExternalAccountType = v.InferOutput<typeof ExternalAccountTypeSchema>

export const ContactDetailCreateRequestSchema = v.partial(
  v.object({
    contact_identifier: v.string(),
    contact_identifier_type: v.picklist(['email', 'phone_number', 'website']),
  }),
)

export type ContactDetailCreateRequest = v.InferOutput<typeof ContactDetailCreateRequestSchema>

export const LedgerAccountCreateRequestSchema = v.object({
  currency: v.pipe(v.string(), v.description('The currency of the ledger account.')),
  currency_exponent: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The currency exponent of the ledger account.'),
    ),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The description of the ledger account.')),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
  ),
  ledger_account_category_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The array of ledger account category ids that this ledger account should be a child of.',
      ),
    ),
  ),
  ledger_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of the ledger that this account belongs to.'),
  ),
  ledgerable_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
      ),
    ),
  ),
  ledgerable_type: v.optional(
    v.pipe(
      v.picklist(['external_account', 'internal_account', 'virtual_account']),
      v.description(
        'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the ledger account.')),
  normal_balance: v.pipe(
    v.picklist(['credit', 'debit']),
    v.description('The normal balance of the ledger account.'),
  ),
})

export type LedgerAccountCreateRequest = v.InferOutput<typeof LedgerAccountCreateRequestSchema>

export const PaymentOrderSubtypeSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.description(
    'An additional layer of classification for the type of payment order you are doing. This field is only used for `ach` payment orders currently. For `ach`  payment orders, the `subtype`  represents the SEC code. We currently support `CCD`, `PPD`, `IAT`, `CTX`, `WEB`, `CIE`, and `TEL`.',
  ),
)

export type PaymentOrderSubtype = v.InferOutput<typeof PaymentOrderSubtypeSchema>

export const PaymentOrderTypeSchema = v.pipe(
  v.picklist([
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
  v.description(
    'One of `ach`, `se_bankgirot`, `eft`, `wire`, `check`, `book`, `rtp`, `sepa`, `bacs`, `au_becs`, `neft`, `nics`, `nz_national_clearing_code`, `sic`, `zengin`.',
  ),
)

export type PaymentOrderType = v.InferOutput<typeof PaymentOrderTypeSchema>

export const PaymentOrderAsyncCreateRequestSchema = v.object({
  accounting: v.optional(AccountingSchema),
  accounting_category_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  accounting_ledger_class_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  amount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    ),
  ),
  charge_bearer: v.optional(
    v.pipe(
      v.nullable(v.picklist(['shared', 'sender', 'receiver'])),
      v.description(
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
      ),
    ),
  ),
  currency: v.optional(
    v.pipe(CurrencySchema, v.description('Defaults to the currency of the originating account.')),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('An optional description for internal use.')),
  ),
  direction: v.pipe(
    v.picklist(['credit', 'debit']),
    v.description(
      "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    ),
  ),
  effective_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      ),
    ),
  ),
  end_to_end_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
      ),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'RFP payments require an expires_at. This value must be past the effective_date.',
      ),
    ),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
  ),
  fallback_type: v.optional(
    v.pipe(
      v.literal('ach'),
      v.description(
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
      ),
    ),
  ),
  foreign_exchange_contract: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      ),
    ),
  ),
  foreign_exchange_indicator: v.optional(
    v.pipe(
      v.nullable(v.picklist(['fixed_to_variable', 'variable_to_fixed'])),
      v.description(
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
      ),
    ),
  ),
  ledger_transaction: v.optional(
    v.pipe(
      LedgerTransactionCreateRequestSchema,
      v.description(
        'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
      ),
    ),
  ),
  ledger_transaction_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
      ),
    ),
  ),
  line_items: v.optional(
    v.pipe(
      v.array(LineItemRequestSchema),
      v.description('An array of line items that must sum up to the amount of the payment order.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  nsf_protected: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
      ),
    ),
  ),
  originating_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("The ID of one of your organization's internal accounts."),
  ),
  originating_party_address: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            country: v.pipe(
              v.nullable(v.string()),
              v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
            ),
            line1: v.nullable(v.string()),
            line2: v.nullable(v.string()),
            locality: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              ),
            ),
            postal_code: v.pipe(
              v.nullable(v.string()),
              v.description('The postal code of the address.'),
            ),
            region: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
      ),
    ),
  ),
  originating_party_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      ),
    ),
  ),
  originating_secondary_party_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(35))),
      v.description(
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      ),
    ),
  ),
  priority: v.optional(
    v.pipe(
      v.picklist(['high', 'normal']),
      v.description(
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      ),
    ),
  ),
  process_after: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      ),
    ),
  ),
  purpose: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      ),
    ),
  ),
  receiving_account: v.optional(
    v.pipe(
      v.partial(
        v.object({
          account_details: v.array(
            v.object({
              account_number: v.string(),
              account_number_type: v.optional(
                v.picklist([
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
          account_type: ExternalAccountTypeSchema,
          contact_details: v.array(ContactDetailCreateRequestSchema),
          external_id: v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
          ledger_account: v.pipe(
            LedgerAccountCreateRequestSchema,
            v.description(
              'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
            ),
          ),
          metadata: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description(
              "A nickname for the external account. This is only for internal usage and won't affect any payments",
            ),
          ),
          party_address: v.pipe(
            AddressRequestSchema,
            v.description('Required if receiving wire payments.'),
          ),
          party_identifier: v.string(),
          party_name: v.pipe(
            v.string(),
            v.description(
              "If this value isn't provided, it will be inherited from the counterparty's name.",
            ),
          ),
          party_type: v.pipe(
            v.nullable(v.picklist(['business', 'individual'])),
            v.description('Either `individual` or `business`.'),
          ),
          plaid_processor_token: v.pipe(
            v.string(),
            v.description(
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
            ),
          ),
          routing_details: v.array(
            v.object({
              payment_type: v.optional(
                v.picklist([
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
              routing_number: v.string(),
              routing_number_type: v.picklist([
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
        }),
      ),
      v.description(
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      ),
    ),
  ),
  receiving_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      ),
    ),
  ),
  reconciliation_status: v.optional(
    v.pipe(
      v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
      v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
    ),
  ),
  remittance_information: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      ),
    ),
  ),
  send_remittance_advice: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      ),
    ),
  ),
  statement_descriptor: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      ),
    ),
  ),
  subtype: v.optional(PaymentOrderSubtypeSchema),
  transaction_monitoring_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A flag that determines whether a payment order should go through transaction monitoring.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  type: PaymentOrderTypeSchema,
  ultimate_originating_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      ),
    ),
  ),
  ultimate_originating_party_address: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            country: v.pipe(
              v.string(),
              v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
            ),
            line1: v.string(),
            line2: v.string(),
            locality: v.pipe(
              v.string(),
              v.description(
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              ),
            ),
            postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
            region: v.pipe(
              v.string(),
              v.description(
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              ),
            ),
          }),
        ),
      ),
      v.description('Address of the ultimate originator of the payment order.'),
    ),
  ),
  ultimate_originating_party_identifier: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Identifier of the ultimate originator of the payment order.'),
    ),
  ),
  ultimate_originating_party_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Name of the ultimate originator of the payment order.'),
    ),
  ),
  ultimate_receiving_party_identifier: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Identifier of the ultimate funds recipient.')),
  ),
  ultimate_receiving_party_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Name of the ultimate funds recipient.')),
  ),
  vendor_attributes: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      ),
    ),
  ),
})

export type PaymentOrderAsyncCreateRequest = v.InferOutput<
  typeof PaymentOrderAsyncCreateRequestSchema
>

export const ReconciliationRuleVariableSchema = v.pipe(
  v.strictObject({
    amount_lower_bound: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_upper_bound: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    counterparty_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The ID of the counterparty you expect for this payment'),
      ),
    ),
    currency: v.optional(
      v.pipe(
        CurrencySchema,
        v.description('Must conform to ISO 4217. Defaults to the currency of the internal account'),
      ),
    ),
    custom_identifiers: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('A hash of custom identifiers for this payment'),
      ),
    ),
    date_lower_bound: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('The earliest date the payment may come in. Format is yyyy-mm-dd'),
      ),
    ),
    date_upper_bound: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description('The latest date the payment may come in. Format is yyyy-mm-dd'),
      ),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description(
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
      ),
    ),
    internal_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the Internal Account for the expected payment'),
    ),
    type: v.optional(
      v.pipe(
        v.nullable(
          v.picklist([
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
        v.description('One of ach, au_becs, bacs, book, check, eft, rtp, sepa, wire'),
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 10),
)

export type ReconciliationRuleVariable = v.InferOutput<typeof ReconciliationRuleVariableSchema>

export const ExpectedPaymentTypeSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  v.description('One of: ach, au_becs, bacs, book, check, eft, rtp, sepa, wire.'),
)

export type ExpectedPaymentType = v.InferOutput<typeof ExpectedPaymentTypeSchema>

export const ExpectedPaymentCreateRequestSchema = v.partial(
  v.object({
    amount_lower_bound: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_reconciled: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_reconciled_direction: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description(
        'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
      ),
    ),
    amount_unreconciled: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_unreconciled_direction: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description(
        'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
      ),
    ),
    amount_upper_bound: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    counterparty_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the counterparty you expect for this payment.'),
    ),
    currency: v.nullable(
      v.pipe(
        CurrencySchema,
        v.description(
          'Must conform to ISO 4217. Defaults to the currency of the internal account.',
        ),
      ),
    ),
    date_lower_bound: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The earliest date the payment may come in. Format: yyyy-mm-dd'),
    ),
    date_upper_bound: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The latest date the payment may come in. Format: yyyy-mm-dd'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional description for internal use.'),
    ),
    direction: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description(
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    internal_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the Internal Account for the expected payment.'),
    ),
    ledger_transaction: v.pipe(
      LedgerTransactionCreateRequestSchema,
      v.description(
        'Specifies a ledger transaction object that will be created with the expected payment. If the ledger transaction cannot be created, then the expected payment creation will fail. The resulting ledger transaction will mirror the status of the expected payment.',
      ),
    ),
    ledger_transaction_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon expected payment creation. Once the expected payment is created, the status of the ledger transaction tracks the expected payment automatically.',
      ),
    ),
    line_items: v.array(LineItemRequestSchema),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    reconciliation_filters: v.pipe(
      v.nullable(v.object({})),
      v.description('The reconciliation filters you have for this payment.'),
    ),
    reconciliation_groups: v.pipe(
      v.nullable(v.object({})),
      v.description('The reconciliation groups you have for this payment.'),
    ),
    reconciliation_rule_variables: v.pipe(
      v.array(ReconciliationRuleVariableSchema),
      v.description('An array of reconciliation rule variables for this payment.'),
    ),
    remittance_information: v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      ),
    ),
    statement_descriptor: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
      ),
    ),
    type: ExpectedPaymentTypeSchema,
  }),
)

export type ExpectedPaymentCreateRequest = v.InferOutput<typeof ExpectedPaymentCreateRequestSchema>

export const TransactionCreateRequestSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        ),
      ),
    ),
    amount_string: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The transaction amount as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
        ),
      ),
    ),
    as_of_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The date on which the transaction occurred.'),
    ),
    direction: v.pipe(v.string(), v.description('Either `credit` or `debit`.')),
    internal_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the relevant Internal Account.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
      ),
    ),
    posted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('This field will be `true` if the transaction has posted to the account.'),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.nullable(
          v.picklist([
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
        ),
        v.description(
          'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
        ),
      ),
    ),
    vendor_code: v.pipe(
      v.nullable(v.string()),
      v.description(
        "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
      ),
    ),
    vendor_code_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
      ),
    ),
    vendor_customer_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An identifier given to this transaction by the bank, often `null`.'),
      ),
    ),
    vendor_description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The transaction detail text that often appears in on your bank statement and in your banking portal.',
        ),
      ),
    ),
  }),
  v.description('At least one of "amount" or "amount_string" is required.'),
)

export type TransactionCreateRequest = v.InferOutput<typeof TransactionCreateRequestSchema>

export const PaymentOrderUpdateRequestSchema = v.partial(
  v.object({
    accounting: AccountingSchema,
    accounting_category_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
    accounting_ledger_class_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
      ),
    ),
    charge_bearer: v.pipe(
      v.nullable(v.picklist(['shared', 'sender', 'receiver'])),
      v.description(
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
      ),
    ),
    counterparty_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Required when receiving_account_id is passed the ID of an external account.'),
    ),
    currency: v.pipe(
      CurrencySchema,
      v.description('Defaults to the currency of the originating account.'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional description for internal use.'),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description(
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      ),
    ),
    effective_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      ),
    ),
    end_to_end_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
      ),
    ),
    expires_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'RFP payments require an expires_at. This value must be past the effective_date.',
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    fallback_type: v.pipe(
      v.literal('ach'),
      v.description(
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
      ),
    ),
    foreign_exchange_contract: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      ),
    ),
    foreign_exchange_indicator: v.pipe(
      v.nullable(v.picklist(['fixed_to_variable', 'variable_to_fixed'])),
      v.description(
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
      ),
    ),
    line_items: v.pipe(
      v.array(LineItemRequestSchema),
      v.description('An array of line items that must sum up to the amount of the payment order.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    nsf_protected: v.pipe(
      v.boolean(),
      v.description(
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
      ),
    ),
    originating_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The ID of one of your organization's internal accounts."),
    ),
    originating_party_address: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            country: v.pipe(
              v.nullable(v.string()),
              v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
            ),
            line1: v.nullable(v.string()),
            line2: v.nullable(v.string()),
            locality: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              ),
            ),
            postal_code: v.pipe(
              v.nullable(v.string()),
              v.description('The postal code of the address.'),
            ),
            region: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
      ),
    ),
    originating_party_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      ),
    ),
    originating_secondary_party_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(35))),
      v.description(
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      ),
    ),
    priority: v.pipe(
      v.picklist(['high', 'normal']),
      v.description(
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      ),
    ),
    process_after: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      ),
    ),
    purpose: v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      ),
    ),
    receiving_account: v.pipe(
      v.partial(
        v.object({
          account_details: v.array(
            v.object({
              account_number: v.string(),
              account_number_type: v.optional(
                v.picklist([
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
          account_type: ExternalAccountTypeSchema,
          contact_details: v.array(ContactDetailCreateRequestSchema),
          external_id: v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
          ledger_account: v.pipe(
            LedgerAccountCreateRequestSchema,
            v.description(
              'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
            ),
          ),
          metadata: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description(
              "A nickname for the external account. This is only for internal usage and won't affect any payments",
            ),
          ),
          party_address: v.pipe(
            AddressRequestSchema,
            v.description('Required if receiving wire payments.'),
          ),
          party_identifier: v.string(),
          party_name: v.pipe(
            v.string(),
            v.description(
              "If this value isn't provided, it will be inherited from the counterparty's name.",
            ),
          ),
          party_type: v.pipe(
            v.nullable(v.picklist(['business', 'individual'])),
            v.description('Either `individual` or `business`.'),
          ),
          plaid_processor_token: v.pipe(
            v.string(),
            v.description(
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
            ),
          ),
          routing_details: v.array(
            v.object({
              payment_type: v.optional(
                v.picklist([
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
              routing_number: v.string(),
              routing_number_type: v.picklist([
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
        }),
      ),
      v.description(
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      ),
    ),
    receiving_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      ),
    ),
    reconciliation_status: v.pipe(
      v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
      v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
    ),
    remittance_information: v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      ),
    ),
    send_remittance_advice: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      ),
    ),
    statement_descriptor: v.pipe(
      v.nullable(v.string()),
      v.description(
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      ),
    ),
    status: v.pipe(
      v.picklist([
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
      v.description(
        'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
      ),
    ),
    subtype: PaymentOrderSubtypeSchema,
    type: PaymentOrderTypeSchema,
    ultimate_originating_party_identifier: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
      ),
    ),
    ultimate_originating_party_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
      ),
    ),
    ultimate_receiving_party_identifier: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
      ),
    ),
    ultimate_receiving_party_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
      ),
    ),
  }),
)

export type PaymentOrderUpdateRequest = v.InferOutput<typeof PaymentOrderUpdateRequestSchema>

export const ExpectedPaymentUpdateRequestSchema = v.partial(
  v.object({
    amount_lower_bound: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_reconciled: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_reconciled_direction: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description(
        'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
      ),
    ),
    amount_unreconciled: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_unreconciled_direction: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description(
        'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
      ),
    ),
    amount_upper_bound: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    counterparty_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the counterparty you expect for this payment.'),
    ),
    currency: v.nullable(
      v.pipe(
        CurrencySchema,
        v.description(
          'Must conform to ISO 4217. Defaults to the currency of the internal account.',
        ),
      ),
    ),
    date_lower_bound: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The earliest date the payment may come in. Format: yyyy-mm-dd'),
    ),
    date_upper_bound: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The latest date the payment may come in. Format: yyyy-mm-dd'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional description for internal use.'),
    ),
    direction: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description(
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    internal_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the Internal Account for the expected payment.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    reconciliation_filters: v.pipe(
      v.nullable(v.object({})),
      v.description('The reconciliation filters you have for this payment.'),
    ),
    reconciliation_groups: v.pipe(
      v.nullable(v.object({})),
      v.description('The reconciliation groups you have for this payment.'),
    ),
    reconciliation_rule_variables: v.pipe(
      v.array(ReconciliationRuleVariableSchema),
      v.description('An array of reconciliation rule variables for this payment.'),
    ),
    remittance_information: v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      ),
    ),
    statement_descriptor: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
      ),
    ),
    status: v.pipe(
      v.nullable(v.literal('reconciled')),
      v.description(
        "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
      ),
    ),
    type: ExpectedPaymentTypeSchema,
  }),
)

export type ExpectedPaymentUpdateRequest = v.InferOutput<typeof ExpectedPaymentUpdateRequestSchema>

export const TransactionUpdateRequestSchema = v.partial(
  v.object({
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      ),
    ),
  }),
)

export type TransactionUpdateRequest = v.InferOutput<typeof TransactionUpdateRequestSchema>

export const LedgerTransactionUpdateRequestSchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional description for internal use.'),
    ),
    effective_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      ),
    ),
    ledger_entries: v.pipe(
      v.array(LedgerEntryCreateRequestSchema),
      v.description('An array of ledger entry objects.'),
    ),
    ledgerable_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      ),
    ),
    ledgerable_type: v.pipe(
      v.picklist([
        'expected_payment',
        'incoming_payment_detail',
        'payment_order',
        'return',
        'reversal',
      ]),
      v.description(
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    status: v.pipe(
      v.picklist(['archived', 'pending', 'posted']),
      v.description('To post a ledger transaction at creation, use `posted`.'),
    ),
  }),
)

export type LedgerTransactionUpdateRequest = v.InferOutput<
  typeof LedgerTransactionUpdateRequestSchema
>

export const LedgerAccountUpdateRequestSchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account.'),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the ledger account.')),
  }),
)

export type LedgerAccountUpdateRequest = v.InferOutput<typeof LedgerAccountUpdateRequestSchema>

export const BulkRequestCreateRequestSchema = v.object({
  action_type: v.pipe(
    v.picklist(['create', 'update', 'delete']),
    v.description('One of create, or update.'),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  resource_type: v.pipe(
    v.picklist([
      'payment_order',
      'ledger_account',
      'ledger_transaction',
      'expected_payment',
      'transaction',
      'transaction_line_item',
    ]),
    v.description('One of payment_order, expected_payment, or ledger_transaction.'),
  ),
  resources: v.pipe(
    v.array(
      v.union([
        PaymentOrderAsyncCreateRequestSchema,
        ExpectedPaymentCreateRequestSchema,
        LedgerTransactionCreateRequestSchema,
        LedgerAccountCreateRequestSchema,
        TransactionCreateRequestSchema,
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          }),
        ),
        v.intersect([
          PaymentOrderUpdateRequestSchema,
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            }),
          ),
        ]),
        v.intersect([
          ExpectedPaymentUpdateRequestSchema,
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            }),
          ),
        ]),
        v.intersect([
          TransactionUpdateRequestSchema,
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            }),
          ),
        ]),
        v.intersect([
          LedgerTransactionUpdateRequestSchema,
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            }),
          ),
        ]),
        v.intersect([
          LedgerAccountUpdateRequestSchema,
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            }),
          ),
        ]),
      ]),
    ),
    v.description(
      'An array of objects where each object contains the input params for a single `action_type` request on a `resource_type` resource',
    ),
  ),
})

export type BulkRequestCreateRequest = v.InferOutput<typeof BulkRequestCreateRequestSchema>

export const HoldSchema = v.strictObject({
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  live_mode: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description('Additional metadata for the hold'),
    ),
  ),
  object: v.pipe(v.literal('hold'), v.description('The type of object')),
  reason: v.optional(v.pipe(v.nullable(v.string()), v.description('The reason for the hold'))),
  resolution: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The resolution of the hold')),
  ),
  resolved_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the hold was resolved'),
    ),
  ),
  status: v.pipe(v.picklist(['active', 'resolved']), v.description('The status of the hold')),
  target_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the target being held'),
  ),
  target_type: v.pipe(v.literal('payment_order'), v.description('The type of target being held')),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type Hold = v.InferOutput<typeof HoldSchema>

export const PaymentReferenceSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    reference_number: v.pipe(v.string(), v.description('The vendor reference number.')),
    reference_number_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of the reference number. Referring to the vendor payment id.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 7),
)

export type PaymentReference = v.InferOutput<typeof PaymentReferenceSchema>

type ReturnType = {
  additional_information?: (string | null) | undefined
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
    account_number?: (string | null) | undefined
    company_id?: (string | null) | undefined
    company_name?: (string | null) | undefined
    individual_identification_number?: (string | null) | undefined
    routing_number?: (string | null) | undefined
    transaction_code?: (string | null) | undefined
  } | null
  created_at: string
  currency: v.InferOutput<typeof CurrencySchema>
  current_return: ReturnType
  data?: ({ [key: string]: unknown } | null) | undefined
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
  reference_numbers: v.InferOutput<typeof PaymentReferenceSchema>[]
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

export const ReturnSchema: v.GenericSchema<ReturnType> = v.pipe(
  v.strictObject({
    additional_information: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Some returns may include additional information from the bank. In these cases, this string will be present.',
        ),
      ),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    code: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description('The return code. For ACH returns, this is the required ACH return code.'),
    ),
    corrections: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            account_number: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated account number that should replace the one originally used on the outgoing payment.',
              ),
            ),
            company_id: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated company ID that should replace the one originally used on the outgoing payment.',
              ),
            ),
            company_name: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated company name that should replace the one originally used on the outgoing payment.',
              ),
            ),
            individual_identification_number: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated individual identification number that should replace the one originally used on the outgoing payment.',
              ),
            ),
            routing_number: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated routing number that should replace the one originally used on the outgoing payment.',
              ),
            ),
            transaction_code: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated account type code that should replace the one originally used on the outgoing payment.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.pipe(
      CurrencySchema,
      v.description('Currency that this transaction is denominated in.'),
    ),
    current_return: v.pipe(
      v.nullable(v.lazy(() => ReturnSchema)),
      v.description(
        "If the return's status is `returned`, this will include the return object's data that is returning this return.",
      ),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.object({})),
        v.description('The raw data from the return file that we get from the bank.'),
      ),
    ),
    date_of_death: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    failure_reason: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If an originating return failed to be processed by the bank, a description of the failure reason will be available.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    internal_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the relevant Internal Account.'),
    ),
    ledger_transaction_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the ledger transaction linked to the return.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    reason: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Often the bank will provide an explanation for the return, which is a short human readable string.',
      ),
    ),
    reconciliation_status: v.pipe(
      v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
      v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
    ),
    reference_numbers: v.pipe(
      v.array(PaymentReferenceSchema),
      v.description('An array of Payment Reference objects.'),
    ),
    returnable_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the object being returned or `null`.'),
    ),
    returnable_type: v.pipe(
      v.nullable(v.picklist(['incoming_payment_detail', 'payment_order', 'return', 'reversal'])),
      v.description('The type of object being returned or `null`.'),
    ),
    role: v.pipe(
      v.picklist(['originating', 'receiving']),
      v.description('The role of the return, can be `originating` or `receiving`.'),
    ),
    status: v.pipe(
      v.picklist(['cancelled', 'completed', 'failed', 'pending', 'processing', 'returned', 'sent']),
      v.description('The current status of the return.'),
    ),
    transaction_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the relevant Transaction or `null`.'),
    ),
    transaction_line_item_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the relevant Transaction Line Item or `null`.'),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'The type of return. Can be one of: `ach`, `ach_noc`, `au_becs`, `bacs`, `eft`, `manual`, `paper_item`, `wire`.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 25),
)

export type Return = v.InferOutput<typeof ReturnSchema>

export const ForeignExchangeRateSchema = v.strictObject({
  base_amount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
    ),
  ),
  base_currency: v.pipe(
    CurrencySchema,
    v.description('Currency to convert, often called the "sell" currency.'),
  ),
  exponent: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The exponent component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    ),
  ),
  rate_string: v.pipe(v.string(), v.description('A string representation of the rate.')),
  target_amount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
    ),
  ),
  target_currency: v.pipe(
    CurrencySchema,
    v.description('Currency to convert the `base_currency` to, often called the "buy" currency.'),
  ),
  value: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The whole number component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    ),
  ),
})

export type ForeignExchangeRate = v.InferOutput<typeof ForeignExchangeRateSchema>

export const ContactDetailSchema = v.pipe(
  v.strictObject({
    contact_identifier: v.string(),
    contact_identifier_type: v.picklist(['email', 'phone_number', 'website']),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 8),
)

export type ContactDetail = v.InferOutput<typeof ContactDetailSchema>

export const RoutingDetailSchema = v.pipe(
  v.strictObject({
    bank_address: AddressSchema,
    bank_name: v.pipe(v.string(), v.description('The name of the bank.')),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    payment_type: v.pipe(
      v.nullable(
        v.picklist([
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
      v.description(
        'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
      ),
    ),
    routing_number: v.pipe(v.string(), v.description('The routing number of the bank.')),
    routing_number_type: v.pipe(
      v.picklist([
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
      v.description(
        'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 11),
)

export type RoutingDetail = v.InferOutput<typeof RoutingDetailSchema>

export const ConnectionSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_customer_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('An identifier given to this connection by the bank.'),
    ),
    vendor_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the bank or vendor.'),
    ),
    vendor_name: v.pipe(v.string(), v.description('A human-friendly name for the bank or vendor.')),
  }),
  v.check((input) => Object.keys(input).length >= 9),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const InternalAccountSchema = v.pipe(
  v.strictObject({
    account_capabilities: v.pipe(
      v.array(AccountCapabilitySchema),
      v.description(
        'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
      ),
    ),
    account_details: v.pipe(
      v.array(AccountDetailSchema),
      v.description('An array of account detail objects.'),
    ),
    account_type: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description('Can be checking, savings or other.'),
    ),
    allowed_ach_debit_company_ids: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
      ),
    ),
    connection: v.pipe(
      ConnectionSchema,
      v.description('Specifies which financial institution the accounts belong to.'),
    ),
    contra_ledger_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'If the internal account links to a contra ledger account in Modern Treasury, the id of the contra ledger account will be populated here.',
      ),
    ),
    counterparty_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The Counterparty associated to this account.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.pipe(CurrencySchema, v.description('The currency of the account.')),
    debitable: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'If the internal account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      ),
    ),
    legal_entity_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The Legal Entity associated to this account.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(v.nullable(v.string()), v.description('A nickname for the account.')),
    object: v.string(),
    parent_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The parent InternalAccount of this account.'),
    ),
    party_address: v.pipe(
      AddressSchema,
      v.description('The address associated with the owner or null.'),
    ),
    party_name: v.pipe(
      v.string(),
      v.description('The legal name of the entity which owns the account.'),
    ),
    party_type: v.pipe(
      v.nullable(v.picklist(['business', 'individual'])),
      v.description(
        'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
      ),
    ),
    routing_details: v.pipe(
      v.array(RoutingDetailSchema),
      v.description('An array of routing detail objects.'),
    ),
    status: v.pipe(
      v.nullable(
        v.picklist(['active', 'closed', 'pending_activation', 'pending_closure', 'suspended']),
      ),
      v.description('The internal account status.'),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'The account title at the financial institution. Defaults to the party name unless a custom title was set on creation. Custom titles are only applicable to accounts created under supported connections.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_id: v.pipe(
      v.nullable(v.string()),
      v.description('The vendor ID associated with this account.'),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 26),
)

export type InternalAccount = v.InferOutput<typeof InternalAccountSchema>

export const VirtualAccountSchema = v.pipe(
  v.strictObject({
    account_details: v.pipe(
      v.array(AccountDetailSchema),
      v.description('An array of account detail objects.'),
    ),
    counterparty_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of a counterparty that the virtual account belongs to. Optional.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    credit_ledger_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of a credit normal ledger account. When money enters the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
      ),
    ),
    debit_ledger_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional free-form description for internal use.'),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('A user-defined identifier for the virtual account.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    internal_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the internal account that the virtual account is in.'),
    ),
    ledger_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'If the virtual account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the virtual account.')),
    object: v.string(),
    party_address: v.pipe(
      v.nullable(AddressSchema),
      v.description('The address of the owner of the virtual account, or null.'),
    ),
    routing_details: v.pipe(
      v.array(RoutingDetailSchema),
      v.description(
        'An array of routing detail objects. These will be the routing details of the internal account.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 18),
)

export type VirtualAccount = v.InferOutput<typeof VirtualAccountSchema>

export const PaymentOrderSchema = v.pipe(
  v.strictObject({
    accounting: AccountingSchema,
    accounting_category_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
    accounting_ledger_class_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
      ),
    ),
    batch_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of the batch in which the payment order is included. Only populated after the payment order begins processing.',
      ),
    ),
    charge_bearer: v.pipe(
      v.nullable(v.picklist(['shared', 'sender', 'receiver'])),
      v.description(
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
      ),
    ),
    counterparty_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'If the payment order is tied to a specific Counterparty, their id will appear, otherwise `null`.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.pipe(
      CurrencySchema,
      v.description('Defaults to the currency of the originating account.'),
    ),
    current_hold: v.pipe(
      v.nullable(HoldSchema),
      v.description(
        "If the payment order's status is `held`, this will include the hold object's data.",
      ),
    ),
    current_return: v.pipe(
      v.nullable(ReturnSchema),
      v.description(
        "If the payment order's status is `returned`, this will include the return object's data.",
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional description for internal use.'),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description(
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      ),
    ),
    effective_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      ),
    ),
    expires_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'RFP payments require an expires_at. This value must be past the effective_date.',
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    foreign_exchange_contract: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      ),
    ),
    foreign_exchange_indicator: v.pipe(
      v.nullable(v.picklist(['fixed_to_variable', 'variable_to_fixed'])),
      v.description(
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
      ),
    ),
    foreign_exchange_rate: v.pipe(
      v.nullable(ForeignExchangeRateSchema),
      v.description('Associated serialized foreign exchange rate information.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_transaction_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the ledger transaction linked to the payment order.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    nsf_protected: v.pipe(
      v.boolean(),
      v.description(
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
      ),
    ),
    object: v.string(),
    originating_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The ID of one of your organization's internal accounts."),
    ),
    originating_account_type: v.picklist(['internal_account', 'virtual_account']),
    originating_party_address: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            country: v.pipe(
              v.nullable(v.string()),
              v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
            ),
            line1: v.nullable(v.string()),
            line2: v.nullable(v.string()),
            locality: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              ),
            ),
            postal_code: v.pipe(
              v.nullable(v.string()),
              v.description('The postal code of the address.'),
            ),
            region: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
      ),
    ),
    originating_party_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      ),
    ),
    originating_secondary_party_name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(35))),
      v.description(
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      ),
    ),
    priority: v.pipe(
      v.picklist(['high', 'normal']),
      v.description(
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      ),
    ),
    process_after: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      ),
    ),
    purpose: v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      ),
    ),
    receiving_account: v.pipe(
      v.nullable(
        v.union([
          v.pipe(
            v.partial(
              v.strictObject({
                account_details: v.array(AccountDetailSchema),
                account_type: ExternalAccountTypeSchema,
                card_id: v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
                contact_details: v.array(ContactDetailSchema),
                created_at: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                discarded_at: v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                external_id: v.pipe(
                  v.nullable(v.string()),
                  v.description('An optional user-defined 180 character unique identifier.'),
                ),
                id: v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                ledger_account_id: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  ),
                  v.description(
                    'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
                  ),
                ),
                live_mode: v.pipe(
                  v.boolean(),
                  v.description(
                    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
                  ),
                ),
                metadata: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  ),
                  v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "A nickname for the external account. This is only for internal usage and won't affect any payments",
                  ),
                ),
                object: v.string(),
                party_address: v.pipe(
                  AddressSchema,
                  v.description('The address associated with the owner or `null`.'),
                ),
                party_name: v.pipe(
                  v.string(),
                  v.description('The legal name of the entity which owns the account.'),
                ),
                party_type: v.pipe(
                  v.nullable(v.picklist(['business', 'individual'])),
                  v.description('Either `individual` or `business`.'),
                ),
                routing_details: v.array(RoutingDetailSchema),
                updated_at: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                verification_source: v.nullable(
                  v.picklist(['ach_prenote', 'microdeposits', 'plaid']),
                ),
                verification_status: v.picklist(['pending_verification', 'unverified', 'verified']),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 20),
          ),
          InternalAccountSchema,
        ]),
      ),
      v.description('The receiving account. Can be an `external_account` or `internal_account`.'),
      v.metadata({ deprecated: true }),
    ),
    receiving_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The receiving account ID. Can be an `external_account` or `internal_account`.',
      ),
    ),
    receiving_account_type: v.picklist(['internal_account', 'external_account']),
    reconciliation_status: v.pipe(
      v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
      v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
    ),
    reference_numbers: v.array(PaymentReferenceSchema),
    remittance_information: v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      ),
    ),
    send_remittance_advice: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      ),
    ),
    statement_descriptor: v.pipe(
      v.nullable(v.string()),
      v.description(
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      ),
    ),
    status: v.pipe(
      v.picklist([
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
      v.description('The current status of the payment order.'),
    ),
    subtype: PaymentOrderSubtypeSchema,
    transaction_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The IDs of all the transactions associated to this payment order. Usually, you will only have a single transaction ID. However, if a payment order initially results in a Return, but gets redrafted and is later successfully completed, it can have many transactions.',
      ),
    ),
    type: PaymentOrderTypeSchema,
    ultimate_originating_account: v.pipe(
      v.nullable(v.union([VirtualAccountSchema, InternalAccountSchema])),
      v.description(
        'The account to which the originating of this payment should be attributed to. Can be a `virtual_account` or `internal_account`.',
      ),
    ),
    ultimate_originating_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      ),
    ),
    ultimate_originating_account_type: v.nullable(
      v.picklist(['internal_account', 'virtual_account']),
    ),
    ultimate_originating_party_identifier: v.pipe(
      v.nullable(v.string()),
      v.description('Identifier of the ultimate originator of the payment order.'),
    ),
    ultimate_originating_party_name: v.pipe(
      v.nullable(v.string()),
      v.description('Name of the ultimate originator of the payment order.'),
    ),
    ultimate_receiving_party_identifier: v.nullable(v.string()),
    ultimate_receiving_party_name: v.nullable(v.string()),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_attributes: v.pipe(
      v.nullable(v.object({})),
      v.description(
        'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      ),
    ),
    vendor_failure_reason: v.pipe(
      v.nullable(v.string()),
      v.description(
        "This field will be populated if a vendor failure occurs. Logic shouldn't be built on its value as it is free-form.",
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 55),
)

export type PaymentOrder = v.InferOutput<typeof PaymentOrderSchema>

export const ExpectedPaymentSchema = v.pipe(
  v.strictObject({
    amount_lower_bound: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_reconciled: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_reconciled_direction: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description(
        'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
      ),
    ),
    amount_unreconciled: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_unreconciled_direction: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description(
        'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
      ),
    ),
    amount_upper_bound: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    counterparty_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the counterparty you expect for this payment.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.nullable(
      v.pipe(
        CurrencySchema,
        v.description(
          'Must conform to ISO 4217. Defaults to the currency of the internal account.',
        ),
      ),
    ),
    date_lower_bound: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The earliest date the payment may come in. Format: yyyy-mm-dd'),
    ),
    date_upper_bound: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The latest date the payment may come in. Format: yyyy-mm-dd'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional description for internal use.'),
    ),
    direction: v.pipe(
      v.nullable(v.picklist(['credit', 'debit'])),
      v.description(
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    internal_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the Internal Account for the expected payment.'),
    ),
    ledger_transaction_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the ledger transaction linked to the expected payment.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    reconciliation_filters: v.pipe(
      v.nullable(v.object({})),
      v.description('The reconciliation filters you have for this payment.'),
    ),
    reconciliation_groups: v.pipe(
      v.nullable(v.object({})),
      v.description('The reconciliation groups you have for this payment.'),
    ),
    reconciliation_method: v.pipe(
      v.nullable(v.picklist(['automatic', 'manual'])),
      v.description(
        'One of manual if this expected payment was manually reconciled in the dashboard, automatic if it was automatically reconciled by Modern Treasury, or null if it is unreconciled.',
      ),
    ),
    reconciliation_rule_variables: v.pipe(
      v.array(ReconciliationRuleVariableSchema),
      v.description('An array of reconciliation rule variables for this payment.'),
    ),
    remittance_information: v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      ),
    ),
    statement_descriptor: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
      ),
    ),
    status: v.pipe(
      v.picklist(['archived', 'partially_reconciled', 'reconciled', 'unreconciled']),
      v.description('One of unreconciled, partially_reconciled, reconciled, or archived.'),
    ),
    transaction_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the Transaction this expected payment object has been matched to.'),
    ),
    transaction_line_item_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of the Transaction Line Item this expected payment has been matched to.',
      ),
    ),
    type: ExpectedPaymentTypeSchema,
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 31),
)

export type ExpectedPayment = v.InferOutput<typeof ExpectedPaymentSchema>

export const LedgerBalanceSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(v.number(), v.integer()),
    amount_string: v.string(),
    credits: v.pipe(v.number(), v.integer()),
    credits_string: v.string(),
    currency: v.pipe(v.string(), v.description('The currency of the ledger account.')),
    currency_exponent: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The currency exponent of the ledger account.'),
    ),
    debits: v.pipe(v.number(), v.integer()),
    debits_string: v.string(),
  }),
  v.check((input) => Object.keys(input).length >= 8),
)

export type LedgerBalance = v.InferOutput<typeof LedgerBalanceSchema>

export const LedgerBalancesSchema = v.pipe(
  v.strictObject({
    available_balance: v.pipe(
      LedgerBalanceSchema,
      v.description(
        'The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits.',
      ),
    ),
    pending_balance: v.pipe(
      LedgerBalanceSchema,
      v.description('The pending_balance is the sum of all pending and posted entries.'),
    ),
    posted_balance: v.pipe(
      LedgerBalanceSchema,
      v.description('The posted_balance is the sum of all posted entries.'),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 3),
)

export type LedgerBalances = v.InferOutput<typeof LedgerBalancesSchema>

export const LedgerEntrySchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      ),
    ),
    amount_string: v.pipe(
      v.string(),
      v.description(
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description(
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    effective_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_account_currency: v.pipe(
      v.string(),
      v.description('The currency of the ledger account.'),
    ),
    ledger_account_currency_exponent: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The currency exponent of the ledger account.'),
    ),
    ledger_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ledger account that this ledger entry is associated with.'),
    ),
    ledger_account_lock_version: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      ),
    ),
    ledger_transaction_id: v.pipe(
      v.string(),
      v.description('The ledger transaction that this ledger entry is associated with.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    resulting_ledger_account_balances: v.pipe(
      v.nullable(LedgerBalancesSchema),
      v.description(
        "The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details.",
      ),
    ),
    status: v.pipe(
      v.picklist(['archived', 'pending', 'posted']),
      v.description(
        'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 18),
)

export type LedgerEntry = v.InferOutput<typeof LedgerEntrySchema>

export const LedgerTransactionSchema = v.pipe(
  v.strictObject({
    archived_reason: v.pipe(
      v.nullable(v.string()),
      v.description(
        "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional description for internal use.'),
    ),
    effective_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      ),
    ),
    effective_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_entries: v.pipe(
      v.array(LedgerEntrySchema),
      v.description('An array of ledger entry objects.'),
    ),
    ledger_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the ledger this ledger transaction belongs to.'),
    ),
    ledgerable_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      ),
    ),
    ledgerable_type: v.pipe(
      v.nullable(
        v.picklist([
          'expected_payment',
          'incoming_payment_detail',
          'payment_order',
          'return',
          'reversal',
        ]),
      ),
      v.description(
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    partially_posts_ledger_transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ID of the ledger transaction that this ledger transaction partially posts.',
      ),
    ),
    posted_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
      ),
    ),
    reversed_by_ledger_transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID of the ledger transaction that reversed this ledger transaction.'),
    ),
    reverses_ledger_transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ID of the original ledger transaction that this ledger transaction reverses.',
      ),
    ),
    status: v.pipe(
      v.picklist(['archived', 'pending', 'posted']),
      v.description('To post a ledger transaction at creation, use `posted`.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 20),
)

export type LedgerTransaction = v.InferOutput<typeof LedgerTransactionSchema>

export const LedgerBalancesWithEffectiveAtSchema = v.pipe(
  v.strictObject({
    available_balance: v.pipe(
      LedgerBalanceSchema,
      v.description(
        'The available_balance is the sum of all posted inbound entries and pending outbound entries. For credit normal, available_amount = posted_credits - pending_debits; for debit normal, available_amount = posted_debits - pending_credits.',
      ),
    ),
    effective_at_lower_bound: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The inclusive lower bound of the effective_at timestamp for the returned balances.',
      ),
    ),
    effective_at_upper_bound: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The exclusive upper bound of the effective_at timestamp for the returned balances.',
      ),
    ),
    pending_balance: v.pipe(
      LedgerBalanceSchema,
      v.description('The pending_balance is the sum of all pending and posted entries.'),
    ),
    posted_balance: v.pipe(
      LedgerBalanceSchema,
      v.description('The posted_balance is the sum of all posted entries.'),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 5),
)

export type LedgerBalancesWithEffectiveAt = v.InferOutput<
  typeof LedgerBalancesWithEffectiveAtSchema
>

export const LedgerAccountSchema = v.pipe(
  v.strictObject({
    balances: v.pipe(
      LedgerBalancesWithEffectiveAtSchema,
      v.description(
        'The pending, posted, and available balances for this ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account.'),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the ledger that this account belongs to.'),
    ),
    ledgerable_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
      ),
    ),
    ledgerable_type: v.pipe(
      v.nullable(v.picklist(['external_account', 'internal_account', 'virtual_account'])),
      v.description(
        'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    lock_version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Lock version of the ledger account.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the ledger account.')),
    normal_balance: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description('The normal balance of the ledger account.'),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 16),
)

export type LedgerAccount = v.InferOutput<typeof LedgerAccountSchema>

export const TransactionSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    amount_string: v.pipe(
      v.string(),
      v.description(
        'The amount of the transaction as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      ),
    ),
    as_of_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The date on which the transaction occurred.'),
    ),
    as_of_time: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          ),
        ),
      ),
      v.description(
        'The time on which the transaction occurred. Depending on the granularity of the timestamp information received from the bank, it may be `null`.',
      ),
    ),
    as_of_timezone: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The timezone in which the `as_of_time` is represented. Can be `null` if the bank does not provide timezone info.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.pipe(
      CurrencySchema,
      v.description('Currency that this transaction is denominated in.'),
    ),
    custom_identifiers: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'An object containing key-value pairs, each with a custom identifier as the key and a string value.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    details: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'This field contains additional information that the bank provided about the transaction. This is structured data. Some of the data in here might overlap with what is in the `vendor_description`. For example, the OBI could be a part of the vendor description, and it would also be included in here. The attributes that are passed through the details field will vary based on your banking partner. Currently, the following keys may be in the details object: `originator_name`, `originator_to_beneficiary_information`.',
        ),
      ),
    ),
    direction: v.pipe(v.string(), v.description('Either `credit` or `debit`.')),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    foreign_exchange_rate: v.pipe(
      v.nullable(ForeignExchangeRateSchema),
      v.description('Associated serialized foreign exchange rate information.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    internal_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the relevant Internal Account.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    posted: v.pipe(
      v.boolean(),
      v.description('This field will be `true` if the transaction has posted to the account.'),
    ),
    reconciled: v.pipe(
      v.boolean(),
      v.description(
        "This field will be `true` if a transaction is reconciled by the Modern Treasury system. This means that it has transaction line items that sum up to the transaction's amount.",
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      v.description(
        'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_code: v.pipe(
      v.nullable(v.string()),
      v.description(
        "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
      ),
    ),
    vendor_code_type: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description(
        'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
      ),
    ),
    vendor_customer_id: v.pipe(
      v.nullable(v.string()),
      v.description('An identifier given to this transaction by the bank, often `null`.'),
    ),
    vendor_description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The transaction detail text that often appears in on your bank statement and in your banking portal.',
        ),
      ),
    ),
    vendor_id: v.pipe(
      v.nullable(v.string()),
      v.description('An identifier given to this transaction by the bank.'),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 24),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const BulkResultSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    entity: v.pipe(
      v.union([
        PaymentOrderSchema,
        ExpectedPaymentSchema,
        LedgerTransactionSchema,
        LedgerAccountSchema,
        TransactionSchema,
        BulkErrorSchema,
      ]),
      v.description(
        'An object with type as indicated by `entity_type`. This is the result object that is generated by performing the requested action on the provided input `request_params`.',
      ),
    ),
    entity_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the result entity object.'),
    ),
    entity_type: v.pipe(
      v.picklist([
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
        'bulk_error',
      ]),
      v.description(
        'The type of the result entity object. For a successful bulk result, this is the same as the `resource_type` of the bulk request. For a failed bulk result, this is always bulk_error',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    request_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Unique identifier for the request that created this bulk result. This is the ID of the bulk request when `request_type` is bulk_request',
      ),
    ),
    request_params: v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description(
        'An optional object that contains the provided input params for the request that created this result. This is an item in the `resources` array for the bulk_request',
      ),
    ),
    request_type: v.pipe(
      v.literal('bulk_request'),
      v.description(
        'The type of the request that created this result. bulk_request is the only supported `request_type`',
      ),
    ),
    status: v.pipe(
      v.picklist(['pending', 'successful', 'failed']),
      v.description('One of successful or failed.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 12),
)

export type BulkResult = v.InferOutput<typeof BulkResultSchema>

export const RequestedActionSchema = v.pipe(
  v.strictObject({
    category: v.pipe(
      v.picklist([
        'onboarding_articles_of_incorporation_failure',
        'onboarding_business_registry_verification_failure',
        'onboarding_database_failure',
        'onboarding_proof_of_address_failure',
        'onboarding_ssn_check_failure',
        'onboarding_tin_check_failure',
      ]),
      v.description('The category of the requested action.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    field: v.pipe(
      v.nullable(
        v.picklist([
          'articles_of_incorporation',
          'ein_letter',
          'legal_entity_details',
          'proof_of_address',
        ]),
      ),
      v.description('The field that needs to be corrected or provided, if any.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    instructions: v.pipe(
      v.nullable(v.string()),
      v.description('Instructions on how to resolve the requested action.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    reasons: v.pipe(v.array(v.string()), v.description('The reasons the action was requested.')),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 9),
)

export type RequestedAction = v.InferOutput<typeof RequestedActionSchema>

export const CaseSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    requested_actions: v.pipe(
      v.array(RequestedActionSchema),
      v.description('The pending actions requested to resolve the case.'),
    ),
    resolved_actions: v.pipe(
      v.array(RequestedActionSchema),
      v.description('The requested actions that have been resolved.'),
    ),
    status: v.pipe(v.picklist(['open', 'resolved']), v.description('The status of the case.')),
    subject_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the object the case is about.'),
    ),
    subject_type: v.pipe(v.string(), v.description('The type of the object the case is about.')),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 10),
)

export type Case = v.InferOutput<typeof CaseSchema>

export const CaseResolveRequestSchema = v.partial(
  v.object({
    category: v.picklist([
      'onboarding.proof_of_address_failure',
      'onboarding.business_registry_verification_failure',
      'onboarding.tin_check_failure',
      'onboarding.ssn_check_failure',
      'onboarding.database_failure',
    ]),
  }),
)

export type CaseResolveRequest = v.InferOutput<typeof CaseResolveRequestSchema>

export const LegalEntityAddressSchema = v.pipe(
  v.strictObject({
    address_types: v.pipe(
      v.array(
        v.picklist([
          'business',
          'business_physical',
          'business_registered',
          'mailing',
          'other',
          'po_box',
          'residential',
        ]),
      ),
      v.description('The types of this address.'),
    ),
    country: v.pipe(
      v.nullable(v.string()),
      v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    line1: v.nullable(v.string()),
    line2: v.nullable(v.string()),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    locality: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      ),
    ),
    object: v.string(),
    postal_code: v.pipe(v.nullable(v.string()), v.description('The postal code of the address.')),
    primary: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
      ),
    ),
    region: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 14),
)

export type LegalEntityAddress = v.InferOutput<typeof LegalEntityAddressSchema>

export const LegalEntityBankSettingSchema = v.pipe(
  v.strictObject({
    backup_withholding_percentage: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The percentage of backup withholding to apply to the legal entity.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    enable_backup_withholding: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether backup withholding is enabled. See more here - https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    privacy_opt_out: v.pipe(
      v.nullable(v.boolean()),
      v.description('Cross River Bank specific setting to opt out of privacy policy.'),
    ),
    regulation_o: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'It covers, among other types of insider loans, extensions of credit by a member bank to an executive officer, director, or principal shareholder of the member bank; a bank holding company of which the member bank is a subsidiary; and any other subsidiary of that bank holding company.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 10),
)

export type LegalEntityBankSetting = v.InferOutput<typeof LegalEntityBankSettingSchema>

export const DocumentSchema = v.pipe(
  v.looseObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    document_type: v.pipe(
      v.nullable(v.string()),
      v.description('A category given to the document, can be `null`.'),
    ),
    documentable_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The unique identifier for the associated object.'),
    ),
    documentable_type: v.pipe(
      v.nullable(
        v.picklist([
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
      v.description(
        'The type of the associated object. Currently can be one of `connection`, `counterparty`, `expected_payment`, `identification`, `incoming_payment_detail`, `internal_account`, `legal_entity`, `payment_order`, `return`, or `transaction`.',
      ),
    ),
    file: v.pipe(
      v.partial(
        v.strictObject({
          content_type: v.pipe(v.string(), v.description('The MIME content type of the document.')),
          filename: v.pipe(v.string(), v.description('The original filename of the document.')),
          size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The size of the document in bytes.'),
          ),
        }),
      ),
      v.check((input) => Object.keys(input).length >= 3),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    source: v.pipe(
      v.string(),
      v.description(
        'The source of the document. Can be `vendor`, `customer`, or `modern_treasury`.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 11),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const IdentificationSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    documents: v.array(DocumentSchema),
    expiration_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The date when the Identification is no longer considered valid by the issuing authority.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of ID number.'),
    ),
    issuing_country: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      ),
    ),
    issuing_region: v.pipe(
      v.nullable(v.string()),
      v.description('The region in which the identifcation was issued.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 11),
)

export type Identification = v.InferOutput<typeof IdentificationSchema>

export const LegalEntityIndustryClassificationSchema = v.pipe(
  v.strictObject({
    classification_codes: v.pipe(
      v.array(v.string()),
      v.description('The industry classification codes for the legal entity.'),
    ),
    classification_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The classification system of the classification codes.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 8),
)

export type LegalEntityIndustryClassification = v.InferOutput<
  typeof LegalEntityIndustryClassificationSchema
>

export const LegalEntityRegulatorSchema = v.strictObject({
  jurisdiction: v.pipe(
    v.string(),
    v.description(
      'The country code where the regulator operates in the ISO 3166-1 alpha-2 format (e.g., "US", "CA", "GB").',
    ),
  ),
  name: v.pipe(v.string(), v.description('Full name of the regulatory body.')),
  registration_number: v.pipe(
    v.string(),
    v.description('Registration or identification number with the regulator.'),
  ),
})

export type LegalEntityRegulator = v.InferOutput<typeof LegalEntityRegulatorSchema>

export const ThirdPartyVerificationSchema = v.strictObject({
  comment: v.optional(
    v.pipe(v.nullable(v.string()), v.description('An optional comment about the verification.')),
  ),
  outcome: v.pipe(
    v.picklist(['passed', 'failed']),
    v.description('The outcome of the verification. One of `passed` or `failed`.'),
  ),
  vendor: v.pipe(
    v.picklist(['persona', 'middesk', 'alloy', 'idology', 'socure', 'sumsub', 'veriff', 'smarty']),
    v.description('The vendor that performed the verification, e.g. `persona`.'),
  ),
  vendor_verification_id: v.pipe(
    v.string(),
    v.description("The identification of the third party verification in `vendor`'s system."),
  ),
  verification_category: v.pipe(
    v.picklist([
      'legal_name',
      'date_of_birth',
      'address',
      'government_id_number',
      'tax_id',
      'adverse_media',
    ]),
    v.description('The category of verification performed.'),
  ),
  verification_method: v.pipe(
    v.string(),
    v.description('The method used to perform the verification.'),
  ),
  verification_time: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp when the verification was performed.'),
  ),
})

export type ThirdPartyVerification = v.InferOutput<typeof ThirdPartyVerificationSchema>

export const LegalEntityWealthEmploymentDetailSchema = v.pipe(
  v.strictObject({
    annual_income: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The annual income of the individual in USD.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    employer_country: v.pipe(
      v.nullable(v.string()),
      v.description('The country in which the employer is located.'),
    ),
    employer_name: v.pipe(v.nullable(v.string()), v.description('The name of the employer.')),
    employer_state: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The state in which the employer is located. This field is free-form text; for US states, we recommend a two-letter abbreviation (e.g. CA).',
      ),
    ),
    employment_status: v.pipe(
      v.nullable(v.picklist(['employed', 'retired', 'self_employed', 'student', 'unemployed'])),
      v.description('The employment status of the individual.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    income_country: v.pipe(
      v.nullable(v.string()),
      v.description("The country in which the individual's income is earned."),
    ),
    income_source: v.pipe(
      v.nullable(
        v.picklist([
          'family_support',
          'government_benefits',
          'inheritance',
          'investments',
          'rental_income',
          'retirement',
          'salary',
          'self_employed',
        ]),
      ),
      v.description("The source of the individual's income."),
    ),
    income_state: v.pipe(
      v.nullable(v.string()),
      v.description("The state in which the individual's income is earned."),
    ),
    industry: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description('The industry of the individual.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    occupation: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description('The occupation of the individual.'),
    ),
    source_of_funds: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description("The source of the individual's funds."),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    wealth_source: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description("The source of the individual's wealth."),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 18),
)

export type LegalEntityWealthEmploymentDetail = v.InferOutput<
  typeof LegalEntityWealthEmploymentDetailSchema
>

type ChildLegalEntityType = {
  addresses: v.InferOutput<typeof LegalEntityAddressSchema>[]
  bank_settings: v.InferOutput<typeof LegalEntityBankSettingSchema>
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
  documents: v.InferOutput<typeof DocumentSchema>[]
  doing_business_as_names: string[]
  email: string | null
  expected_activity_volume: number | null
  external_id: string | null
  first_name: string | null
  id: string
  identifications: v.InferOutput<typeof IdentificationSchema>[]
  industry_classifications: v.InferOutput<typeof LegalEntityIndustryClassificationSchema>[]
  intended_use: string | null
  last_name: string | null
  legal_entity_associations: v.InferOutput<typeof LegalEntityAssociationSchema>[] | null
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
  phone_numbers: { phone_number?: string | undefined }[]
  politically_exposed_person: boolean | null
  preferred_name: string | null
  prefix: string | null
  primary_social_media_sites: string[]
  regulators: v.InferOutput<typeof LegalEntityRegulatorSchema>[] | null
  risk_rating: 'low' | 'medium' | 'high'
  service_provider_legal_entity_id: string | null
  status: 'active' | 'denied' | 'draft' | 'pending' | 'suspended'
  suffix: string | null
  terms_of_use: { accepted_at?: string | undefined; ip_address?: string | undefined } | null
  third_party_verification: v.InferOutput<typeof ThirdPartyVerificationSchema>
  third_party_verifications: v.InferOutput<typeof ThirdPartyVerificationSchema>[]
  ticker_symbol: string | null
  updated_at: string
  wealth_and_employment_details: v.InferOutput<typeof LegalEntityWealthEmploymentDetailSchema>
  website: string | null
}

export const ChildLegalEntitySchema: v.GenericSchema<ChildLegalEntityType> = v.pipe(
  v.strictObject({
    addresses: v.pipe(
      v.array(LegalEntityAddressSchema),
      v.description('A list of addresses for the entity.'),
    ),
    bank_settings: v.nullable(LegalEntityBankSettingSchema),
    business_description: v.pipe(
      v.nullable(v.string()),
      v.description('A description of the business.'),
    ),
    business_designation: v.pipe(
      v.nullable(v.picklist(['exempt_financial_institution', 'non_operating_business'])),
      v.description('Legal designation associated with the business.'),
    ),
    business_name: v.pipe(
      v.nullable(v.string()),
      v.description("The business's legal business name."),
    ),
    citizenship_country: v.pipe(
      v.nullable(v.string()),
      v.description('The country of citizenship for an individual.'),
    ),
    compliance_details: v.pipe(v.nullable(v.object({})), v.metadata({ deprecated: true })),
    country_of_incorporation: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      ),
      v.metadata({ examples: ['US'] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    date_formed: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("A business's formation date (YYYY-MM-DD)."),
    ),
    date_of_birth: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("An individual's date of birth (YYYY-MM-DD)."),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    documents: v.array(DocumentSchema),
    doing_business_as_names: v.array(
      v.pipe(
        v.string(),
        v.description(
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        ),
      ),
    ),
    email: v.pipe(v.nullable(v.string()), v.description("The entity's primary email.")),
    expected_activity_volume: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Monthly expected transaction volume in USD.'),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    first_name: v.pipe(v.nullable(v.string()), v.description("An individual's first name.")),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    identifications: v.pipe(
      v.array(IdentificationSchema),
      v.description('A list of identifications for the legal entity.'),
    ),
    industry_classifications: v.pipe(
      v.array(LegalEntityIndustryClassificationSchema),
      v.description('A list of industry classifications for the legal entity.'),
    ),
    intended_use: v.pipe(
      v.nullable(v.string()),
      v.description('A description of the intended use of the legal entity.'),
    ),
    last_name: v.pipe(v.nullable(v.string()), v.description("An individual's last name.")),
    legal_entity_associations: v.pipe(
      v.nullable(v.array(v.lazy(() => LegalEntityAssociationSchema))),
      v.description('The legal entity associations and its child legal entities.'),
      v.metadata({ examples: [[]] }),
    ),
    legal_entity_type: v.pipe(
      v.picklist(['business', 'individual']),
      v.description('The type of legal entity.'),
    ),
    legal_structure: v.pipe(
      v.nullable(
        v.picklist([
          'corporation',
          'llc',
          'non_profit',
          'partnership',
          'sole_proprietorship',
          'trust',
        ]),
      ),
      v.description("The business's legal structure."),
    ),
    listed_exchange: v.pipe(
      v.nullable(v.string()),
      v.description('ISO 10383 market identifier code.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    middle_name: v.pipe(v.nullable(v.string()), v.description("An individual's middle name.")),
    object: v.string(),
    operating_jurisdictions: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      ),
      v.metadata({ examples: [['US', 'CA']] }),
    ),
    phone_numbers: v.array(
      v.pipe(
        v.partial(
          v.object({
            phone_number: v.pipe(
              v.string(),
              v.description(
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              ),
            ),
          }),
        ),
        v.description('A list of phone numbers in E.164 format.'),
      ),
    ),
    politically_exposed_person: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the individual is a politically exposed person.'),
    ),
    preferred_name: v.pipe(
      v.nullable(v.string()),
      v.description("An individual's preferred name."),
    ),
    prefix: v.pipe(v.nullable(v.string()), v.description("An individual's prefix.")),
    primary_social_media_sites: v.pipe(
      v.array(v.string()),
      v.description("A list of the entity's primary social media URLs."),
    ),
    regulators: v.pipe(
      v.nullable(v.array(LegalEntityRegulatorSchema)),
      v.description('Array of regulatory bodies overseeing this institution.'),
    ),
    risk_rating: v.pipe(
      v.nullable(v.picklist(['low', 'medium', 'high'])),
      v.description('The risk rating of the legal entity. One of low, medium, high.'),
    ),
    service_provider_legal_entity_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The UUID of the parent legal entity in the service provider tree.'),
    ),
    status: v.pipe(
      v.nullable(v.picklist(['active', 'denied', 'draft', 'pending', 'suspended'])),
      v.description(
        'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
      ),
    ),
    suffix: v.pipe(v.nullable(v.string()), v.description("An individual's suffix.")),
    terms_of_use: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            accepted_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              ),
            ),
            ip_address: v.pipe(
              v.string(),
              v.description(
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              ),
            ),
          }),
        ),
      ),
      v.description('Acceptance of terms of use by the legal entity.'),
    ),
    third_party_verification: v.pipe(
      v.nullable(ThirdPartyVerificationSchema),
      v.description('Deprecated. Use `third_party_verifications` instead.'),
      v.metadata({ deprecated: true }),
    ),
    third_party_verifications: v.pipe(
      v.array(ThirdPartyVerificationSchema),
      v.description('A list of third-party verifications run by external vendors.'),
    ),
    ticker_symbol: v.pipe(
      v.nullable(v.string()),
      v.description('Stock ticker symbol for publicly traded companies.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    wealth_and_employment_details: v.nullable(LegalEntityWealthEmploymentDetailSchema),
    website: v.pipe(v.nullable(v.string()), v.description("The entity's primary website URL.")),
  }),
  v.check((input) => Object.keys(input).length >= 49),
)

export type ChildLegalEntity = v.InferOutput<typeof ChildLegalEntitySchema>

type LegalEntityAssociationType = {
  child_legal_entity: v.InferOutput<typeof ChildLegalEntitySchema>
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

export const LegalEntityAssociationSchema: v.GenericSchema<LegalEntityAssociationType> = v.pipe(
  v.strictObject({
    child_legal_entity: v.pipe(
      v.lazy(() => ChildLegalEntitySchema),
      v.description('The child legal entity.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    ownership_percentage: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description("The child entity's ownership percentage iff they are a beneficial owner."),
    ),
    parent_legal_entity_id: v.pipe(
      v.string(),
      v.description('The ID of the parent legal entity. This must be a business legal entity.'),
    ),
    relationship_types: v.array(
      v.pipe(
        v.picklist(['authorized_signer', 'beneficial_owner', 'control_person']),
        v.description(
          'A list of relationship types for how the child entity relates to parent entity.',
        ),
      ),
    ),
    title: v.pipe(
      v.nullable(v.string()),
      v.description('The job title of the child entity at the parent entity.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 11),
)

export type LegalEntityAssociation = v.InferOutput<typeof LegalEntityAssociationSchema>

export const LegalEntityAddressCreateRequestSchema = v.object({
  address_types: v.optional(
    v.pipe(
      v.array(
        v.picklist([
          'business',
          'business_physical',
          'business_registered',
          'mailing',
          'other',
          'po_box',
          'residential',
        ]),
      ),
      v.description('The types of this address.'),
    ),
  ),
  country: v.pipe(
    v.nullable(v.string()),
    v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
  ),
  line1: v.nullable(v.string()),
  line2: v.optional(v.nullable(v.string())),
  locality: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
    ),
  ),
  postal_code: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The postal code of the address.')),
  ),
  primary: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
      ),
    ),
  ),
  region: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      ),
    ),
  ),
})

export type LegalEntityAddressCreateRequest = v.InferOutput<
  typeof LegalEntityAddressCreateRequestSchema
>

export const IdentificationCreateRequestSchema = v.object({
  documents: v.optional(
    v.pipe(
      v.array(
        v.object({
          document_type: v.pipe(
            v.picklist([
              'articles_of_incorporation',
              'certificate_of_good_standing',
              'ein_letter',
              'generic',
              'identification_back',
              'identification_front',
              'proof_of_address',
            ]),
            v.description('A category given to the document, can be `null`.'),
          ),
          file_data: v.pipe(
            v.string(),
            v.description('Base64-encoded file content for the document.'),
          ),
          filename: v.optional(
            v.pipe(v.string(), v.description('The original filename of the document.')),
          ),
        }),
      ),
      v.description('A list of documents to attach to the identification.'),
    ),
  ),
  expiration_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The date when the Identification is no longer considered valid by the issuing authority.',
      ),
    ),
  ),
  id_number: v.pipe(v.string(), v.description('The ID number of identification document.')),
  id_type: v.pipe(
    v.picklist([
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
    ]),
    v.description('The type of ID number.'),
  ),
  issuing_country: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      ),
    ),
  ),
  issuing_region: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The region in which the identifcation was issued.'),
    ),
  ),
})

export type IdentificationCreateRequest = v.InferOutput<typeof IdentificationCreateRequestSchema>

type ChildLegalEntityCreateType = {
  addresses?: v.InferOutput<typeof LegalEntityAddressCreateRequestSchema>[] | undefined
  bank_settings?: v.InferOutput<typeof LegalEntityBankSettingSchema> | undefined
  business_description?: (string | null) | undefined
  business_designation?: 'exempt_financial_institution' | 'non_operating_business' | undefined
  business_name?: (string | null) | undefined
  citizenship_country?: (string | null) | undefined
  compliance_details?: ({ [key: string]: unknown } | null) | undefined
  connection_id?: (string | null) | undefined
  country_of_incorporation?: (string | null) | undefined
  date_formed?: (string | null) | undefined
  date_of_birth?: (string | null) | undefined
  documents?:
    | {
        document_type:
          | 'articles_of_incorporation'
          | 'certificate_of_good_standing'
          | 'ein_letter'
          | 'generic'
          | 'identification_back'
          | 'identification_front'
          | 'proof_of_address'
        file_data: string
        filename?: string | undefined
      }[]
    | undefined
  doing_business_as_names?: string[] | undefined
  email?: (string | null) | undefined
  expected_activity_volume?: (number | null) | undefined
  external_id?: (string | null) | undefined
  first_name?: (string | null) | undefined
  identifications?: v.InferOutput<typeof IdentificationCreateRequestSchema>[] | undefined
  industry_classifications?:
    | v.InferOutput<typeof LegalEntityIndustryClassificationSchema>[]
    | undefined
  intended_use?: (string | null) | undefined
  last_name?: (string | null) | undefined
  legal_entity_associations?:
    | (v.InferOutput<typeof LegalEntityAssociationInlineCreateRequestSchema>[] | null)
    | undefined
  legal_entity_type?: 'business' | 'individual' | undefined
  legal_structure?:
    | 'corporation'
    | 'llc'
    | 'non_profit'
    | 'partnership'
    | 'sole_proprietorship'
    | 'trust'
    | undefined
  listed_exchange?: (string | null) | undefined
  metadata?: { [key: string]: string } | undefined
  middle_name?: (string | null) | undefined
  operating_jurisdictions?: string[] | undefined
  phone_numbers?: { phone_number?: string | undefined }[] | undefined
  politically_exposed_person?: (boolean | null) | undefined
  preferred_name?: (string | null) | undefined
  prefix?: (string | null) | undefined
  primary_social_media_sites?: string[] | undefined
  regulators?: (v.InferOutput<typeof LegalEntityRegulatorSchema>[] | null) | undefined
  risk_rating?: 'low' | 'medium' | 'high' | undefined
  service_provider_legal_entity_id?: (string | null) | undefined
  suffix?: (string | null) | undefined
  terms_of_use?:
    | ({ accepted_at?: string | undefined; ip_address?: string | undefined } | null)
    | undefined
  third_party_verification?: v.InferOutput<typeof ThirdPartyVerificationSchema> | undefined
  third_party_verifications?: v.InferOutput<typeof ThirdPartyVerificationSchema>[] | undefined
  ticker_symbol?: (string | null) | undefined
  wealth_and_employment_details?:
    | v.InferOutput<typeof LegalEntityWealthEmploymentDetailSchema>
    | undefined
  website?: (string | null) | undefined
}

export const ChildLegalEntityCreateSchema: v.GenericSchema<ChildLegalEntityCreateType> = v.pipe(
  v.partial(
    v.strictObject({
      addresses: v.pipe(
        v.array(LegalEntityAddressCreateRequestSchema),
        v.description('A list of addresses for the entity.'),
      ),
      bank_settings: v.nullable(LegalEntityBankSettingSchema),
      business_description: v.pipe(
        v.nullable(v.string()),
        v.description('A description of the business.'),
      ),
      business_designation: v.pipe(
        v.nullable(v.picklist(['exempt_financial_institution', 'non_operating_business'])),
        v.description('Legal designation associated with the business.'),
      ),
      business_name: v.pipe(
        v.nullable(v.string()),
        v.description("The business's legal business name."),
      ),
      citizenship_country: v.pipe(
        v.nullable(v.string()),
        v.description('The country of citizenship for an individual.'),
      ),
      compliance_details: v.pipe(v.nullable(v.object({})), v.metadata({ deprecated: true })),
      connection_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
        ),
      ),
      country_of_incorporation: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
        ),
        v.metadata({ examples: ['US'] }),
      ),
      date_formed: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description("A business's formation date (YYYY-MM-DD)."),
      ),
      date_of_birth: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description("An individual's date of birth (YYYY-MM-DD)."),
      ),
      documents: v.pipe(
        v.array(
          v.object({
            document_type: v.pipe(
              v.picklist([
                'articles_of_incorporation',
                'certificate_of_good_standing',
                'ein_letter',
                'generic',
                'identification_back',
                'identification_front',
                'proof_of_address',
              ]),
              v.description('A category given to the document, can be `null`.'),
            ),
            file_data: v.pipe(
              v.string(),
              v.description('Base64-encoded file content for the document.'),
            ),
            filename: v.optional(
              v.pipe(v.string(), v.description('The original filename of the document.')),
            ),
          }),
        ),
        v.description(
          'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
        ),
      ),
      doing_business_as_names: v.array(
        v.pipe(
          v.string(),
          v.description(
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
          ),
        ),
      ),
      email: v.pipe(v.nullable(v.string()), v.description("The entity's primary email.")),
      expected_activity_volume: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Monthly expected transaction volume in USD.'),
      ),
      external_id: v.pipe(
        v.nullable(v.string()),
        v.description('An optional user-defined 180 character unique identifier.'),
      ),
      first_name: v.pipe(v.nullable(v.string()), v.description("An individual's first name.")),
      identifications: v.pipe(
        v.array(IdentificationCreateRequestSchema),
        v.description('A list of identifications for the legal entity.'),
      ),
      industry_classifications: v.pipe(
        v.array(LegalEntityIndustryClassificationSchema),
        v.description('A list of industry classifications for the legal entity.'),
      ),
      intended_use: v.pipe(
        v.nullable(v.string()),
        v.description('A description of the intended use of the legal entity.'),
      ),
      last_name: v.pipe(v.nullable(v.string()), v.description("An individual's last name.")),
      legal_entity_associations: v.pipe(
        v.nullable(v.array(v.lazy(() => LegalEntityAssociationInlineCreateRequestSchema))),
        v.description('The legal entity associations and its child legal entities.'),
      ),
      legal_entity_type: v.pipe(
        v.picklist(['business', 'individual']),
        v.description('The type of legal entity.'),
      ),
      legal_structure: v.pipe(
        v.nullable(
          v.picklist([
            'corporation',
            'llc',
            'non_profit',
            'partnership',
            'sole_proprietorship',
            'trust',
          ]),
        ),
        v.description("The business's legal structure."),
      ),
      listed_exchange: v.pipe(
        v.nullable(v.string()),
        v.description('ISO 10383 market identifier code.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
      ),
      middle_name: v.pipe(v.nullable(v.string()), v.description("An individual's middle name.")),
      operating_jurisdictions: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
        ),
        v.metadata({ examples: [['US', 'CA']] }),
      ),
      phone_numbers: v.array(
        v.pipe(
          v.partial(
            v.object({
              phone_number: v.pipe(
                v.string(),
                v.description(
                  'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                ),
              ),
            }),
          ),
          v.description('A list of phone numbers in E.164 format.'),
        ),
      ),
      politically_exposed_person: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the individual is a politically exposed person.'),
      ),
      preferred_name: v.pipe(
        v.nullable(v.string()),
        v.description("An individual's preferred name."),
      ),
      prefix: v.pipe(v.nullable(v.string()), v.description("An individual's prefix.")),
      primary_social_media_sites: v.pipe(
        v.array(v.string()),
        v.description("A list of the entity's primary social media URLs."),
      ),
      regulators: v.pipe(
        v.nullable(v.array(LegalEntityRegulatorSchema)),
        v.description('Array of regulatory bodies overseeing this institution.'),
      ),
      risk_rating: v.pipe(
        v.nullable(v.picklist(['low', 'medium', 'high'])),
        v.description('The risk rating of the legal entity. One of low, medium, high.'),
      ),
      service_provider_legal_entity_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The UUID of the parent legal entity in the service provider tree.'),
      ),
      suffix: v.pipe(v.nullable(v.string()), v.description("An individual's suffix.")),
      terms_of_use: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              accepted_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                ),
              ),
              ip_address: v.pipe(
                v.string(),
                v.description(
                  'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                ),
              ),
            }),
          ),
        ),
        v.description('Acceptance of terms of use by the legal entity.'),
      ),
      third_party_verification: v.pipe(
        v.nullable(ThirdPartyVerificationSchema),
        v.description('Deprecated. Use `third_party_verifications` instead.'),
        v.metadata({ deprecated: true }),
      ),
      third_party_verifications: v.pipe(
        v.array(ThirdPartyVerificationSchema),
        v.description('A list of third-party verifications run by external vendors.'),
      ),
      ticker_symbol: v.pipe(
        v.nullable(v.string()),
        v.description('Stock ticker symbol for publicly traded companies.'),
      ),
      wealth_and_employment_details: v.nullable(LegalEntityWealthEmploymentDetailSchema),
      website: v.pipe(v.nullable(v.string()), v.description("The entity's primary website URL.")),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 43),
)

export type ChildLegalEntityCreate = v.InferOutput<typeof ChildLegalEntityCreateSchema>

type LegalEntityAssociationInlineCreateRequestType = {
  child_legal_entity?: v.InferOutput<typeof ChildLegalEntityCreateSchema> | undefined
  child_legal_entity_id?: string | undefined
  ownership_percentage?: (number | null) | undefined
  relationship_types: ('authorized_signer' | 'beneficial_owner' | 'control_person')[]
  title?: (string | null) | undefined
}

export const LegalEntityAssociationInlineCreateRequestSchema: v.GenericSchema<LegalEntityAssociationInlineCreateRequestType> =
  v.object({
    child_legal_entity: v.optional(
      v.pipe(
        v.lazy(() => ChildLegalEntityCreateSchema),
        v.description('The child legal entity.'),
      ),
    ),
    child_legal_entity_id: v.optional(
      v.pipe(v.string(), v.description('The ID of the child legal entity.')),
    ),
    ownership_percentage: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description("The child entity's ownership percentage iff they are a beneficial owner."),
      ),
    ),
    relationship_types: v.array(
      v.pipe(
        v.picklist(['authorized_signer', 'beneficial_owner', 'control_person']),
        v.description(
          'A list of relationship types for how the child entity relates to parent entity.',
        ),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The job title of the child entity at the parent entity.'),
      ),
    ),
  })

export type LegalEntityAssociationInlineCreateRequest = v.InferOutput<
  typeof LegalEntityAssociationInlineCreateRequestSchema
>

export const ConnectionLegalEntitySchema = v.pipe(
  v.strictObject({
    connection_id: v.pipe(v.string(), v.description('The ID of the connection.')),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    legal_entity_id: v.pipe(v.string(), v.description('The ID of the legal entity.')),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    status: v.pipe(
      v.picklist(['completed', 'denied', 'failed', 'processing', 'suspended']),
      v.description('The status of the connection legal entity.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_id: v.pipe(v.string(), v.description('The ID of the legal entity at the vendor.')),
  }),
  v.check((input) => Object.keys(input).length >= 10),
)

export type ConnectionLegalEntity = v.InferOutput<typeof ConnectionLegalEntitySchema>

export const ConnectionLegalEntityCreateRequestSchema = v.object({
  connection_id: v.pipe(v.string(), v.description('The ID of the connection.')),
  legal_entity: v.optional(
    v.pipe(
      v.partial(
        v.object({
          addresses: v.pipe(
            v.array(LegalEntityAddressCreateRequestSchema),
            v.description('A list of addresses for the entity.'),
          ),
          bank_settings: v.nullable(LegalEntityBankSettingSchema),
          business_description: v.pipe(
            v.nullable(v.string()),
            v.description('A description of the business.'),
          ),
          business_designation: v.pipe(
            v.nullable(v.picklist(['exempt_financial_institution', 'non_operating_business'])),
            v.description('Legal designation associated with the business.'),
          ),
          business_name: v.pipe(
            v.nullable(v.string()),
            v.description("The business's legal business name."),
          ),
          citizenship_country: v.pipe(
            v.nullable(v.string()),
            v.description('The country of citizenship for an individual.'),
          ),
          compliance_details: v.pipe(v.nullable(v.object({})), v.metadata({ deprecated: true })),
          connection_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
            ),
          ),
          country_of_incorporation: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
            ),
            v.metadata({ examples: ['US'] }),
          ),
          date_formed: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description("A business's formation date (YYYY-MM-DD)."),
          ),
          date_of_birth: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description("An individual's date of birth (YYYY-MM-DD)."),
          ),
          documents: v.pipe(
            v.array(
              v.object({
                document_type: v.pipe(
                  v.picklist([
                    'articles_of_incorporation',
                    'certificate_of_good_standing',
                    'ein_letter',
                    'generic',
                    'identification_back',
                    'identification_front',
                    'proof_of_address',
                  ]),
                  v.description('A category given to the document, can be `null`.'),
                ),
                file_data: v.pipe(
                  v.string(),
                  v.description('Base64-encoded file content for the document.'),
                ),
                filename: v.optional(
                  v.pipe(v.string(), v.description('The original filename of the document.')),
                ),
              }),
            ),
            v.description(
              'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
            ),
          ),
          doing_business_as_names: v.array(
            v.pipe(
              v.string(),
              v.description(
                'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
              ),
            ),
          ),
          email: v.pipe(v.nullable(v.string()), v.description("The entity's primary email.")),
          expected_activity_volume: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Monthly expected transaction volume in USD.'),
          ),
          external_id: v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
          first_name: v.pipe(v.nullable(v.string()), v.description("An individual's first name.")),
          identifications: v.pipe(
            v.array(IdentificationCreateRequestSchema),
            v.description('A list of identifications for the legal entity.'),
          ),
          industry_classifications: v.pipe(
            v.array(LegalEntityIndustryClassificationSchema),
            v.description('A list of industry classifications for the legal entity.'),
          ),
          intended_use: v.pipe(
            v.nullable(v.string()),
            v.description('A description of the intended use of the legal entity.'),
          ),
          last_name: v.pipe(v.nullable(v.string()), v.description("An individual's last name.")),
          legal_entity_associations: v.pipe(
            v.nullable(v.array(LegalEntityAssociationInlineCreateRequestSchema)),
            v.description('The legal entity associations and its child legal entities.'),
          ),
          legal_entity_type: v.pipe(
            v.picklist(['business', 'individual']),
            v.description('The type of legal entity.'),
          ),
          legal_structure: v.pipe(
            v.nullable(
              v.picklist([
                'corporation',
                'llc',
                'non_profit',
                'partnership',
                'sole_proprietorship',
                'trust',
              ]),
            ),
            v.description("The business's legal structure."),
          ),
          listed_exchange: v.pipe(
            v.nullable(v.string()),
            v.description('ISO 10383 market identifier code.'),
          ),
          metadata: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
          middle_name: v.pipe(
            v.nullable(v.string()),
            v.description("An individual's middle name."),
          ),
          operating_jurisdictions: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
            ),
            v.metadata({ examples: [['US', 'CA']] }),
          ),
          phone_numbers: v.array(
            v.pipe(
              v.partial(
                v.object({
                  phone_number: v.pipe(
                    v.string(),
                    v.description(
                      'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                    ),
                  ),
                }),
              ),
              v.description('A list of phone numbers in E.164 format.'),
            ),
          ),
          politically_exposed_person: v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether the individual is a politically exposed person.'),
          ),
          preferred_name: v.pipe(
            v.nullable(v.string()),
            v.description("An individual's preferred name."),
          ),
          prefix: v.pipe(v.nullable(v.string()), v.description("An individual's prefix.")),
          primary_social_media_sites: v.pipe(
            v.array(v.string()),
            v.description("A list of the entity's primary social media URLs."),
          ),
          regulators: v.pipe(
            v.nullable(v.array(LegalEntityRegulatorSchema)),
            v.description('Array of regulatory bodies overseeing this institution.'),
          ),
          risk_rating: v.pipe(
            v.nullable(v.picklist(['low', 'medium', 'high'])),
            v.description('The risk rating of the legal entity. One of low, medium, high.'),
          ),
          service_provider_legal_entity_id: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The UUID of the parent legal entity in the service provider tree.'),
          ),
          suffix: v.pipe(v.nullable(v.string()), v.description("An individual's suffix.")),
          terms_of_use: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  accepted_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                    ),
                  ),
                  ip_address: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                    ),
                  ),
                }),
              ),
            ),
            v.description('Acceptance of terms of use by the legal entity.'),
          ),
          third_party_verification: v.pipe(
            v.nullable(ThirdPartyVerificationSchema),
            v.description('Deprecated. Use `third_party_verifications` instead.'),
            v.metadata({ deprecated: true }),
          ),
          third_party_verifications: v.pipe(
            v.array(ThirdPartyVerificationSchema),
            v.description('A list of third-party verifications run by external vendors.'),
          ),
          ticker_symbol: v.pipe(
            v.nullable(v.string()),
            v.description('Stock ticker symbol for publicly traded companies.'),
          ),
          wealth_and_employment_details: v.nullable(LegalEntityWealthEmploymentDetailSchema),
          website: v.pipe(
            v.nullable(v.string()),
            v.description("The entity's primary website URL."),
          ),
        }),
      ),
      v.description('The legal entity.'),
    ),
  ),
  legal_entity_id: v.optional(v.pipe(v.string(), v.description('The ID of the legal entity.'))),
})

export type ConnectionLegalEntityCreateRequest = v.InferOutput<
  typeof ConnectionLegalEntityCreateRequestSchema
>

export const ConnectionLegalEntityUpdateRequestSchema = v.partial(
  v.object({
    status: v.pipe(
      v.literal('processing'),
      v.description('The status of the connection legal entity.'),
    ),
  }),
)

export type ConnectionLegalEntityUpdateRequest = v.InferOutput<
  typeof ConnectionLegalEntityUpdateRequestSchema
>

export const CounterpartySchema = v.pipe(
  v.strictObject({
    accounts: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.strictObject({
              account_details: v.array(AccountDetailSchema),
              account_type: ExternalAccountTypeSchema,
              card_id: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              contact_details: v.array(ContactDetailSchema),
              created_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              discarded_at: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              external_id: v.pipe(
                v.nullable(v.string()),
                v.description('An optional user-defined 180 character unique identifier.'),
              ),
              id: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              ledger_account_id: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
                v.description(
                  'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
                ),
              ),
              live_mode: v.pipe(
                v.boolean(),
                v.description(
                  'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
                ),
              ),
              metadata: v.pipe(
                v.record(v.string(), v.string()),
                v.description(
                  'Additional data represented as key-value pairs. Both the key and value must be strings.',
                ),
                v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
              ),
              name: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
                ),
              ),
              object: v.string(),
              party_address: v.pipe(
                AddressSchema,
                v.description('The address associated with the owner or `null`.'),
              ),
              party_name: v.pipe(
                v.string(),
                v.description('The legal name of the entity which owns the account.'),
              ),
              party_type: v.pipe(
                v.nullable(v.picklist(['business', 'individual'])),
                v.description('Either `individual` or `business`.'),
              ),
              routing_details: v.array(RoutingDetailSchema),
              updated_at: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              verification_source: v.nullable(
                v.picklist(['ach_prenote', 'microdeposits', 'plaid']),
              ),
              verification_status: v.picklist(['pending_verification', 'unverified', 'verified']),
            }),
          ),
          v.check((input) => Object.keys(input).length >= 20),
        ),
      ),
      v.description('The accounts for this counterparty.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    email: v.pipe(
      v.nullable(v.pipe(v.string(), v.email())),
      v.description("The counterparty's email."),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    legal_entity_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The id of the legal entity.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('A human friendly name for this counterparty.'),
    ),
    object: v.string(),
    send_remittance_advice: v.pipe(
      v.boolean(),
      v.description(
        'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    verification_status: v.pipe(
      v.string(),
      v.description('The verification status of the counterparty.'),
      v.metadata({ deprecated: true }),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 14),
)

export type Counterparty = v.InferOutput<typeof CounterpartySchema>

export const CounterpartyCollectAccountRequestSchema = v.object({
  custom_redirect: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
      ),
    ),
  ),
  direction: v.pipe(
    v.picklist(['credit', 'debit']),
    v.description(
      'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description(
        'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
      ),
    ),
  ),
  send_email: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
      ),
    ),
  ),
})

export type CounterpartyCollectAccountRequest = v.InferOutput<
  typeof CounterpartyCollectAccountRequestSchema
>

export const CounterpartyCollectAccountResponseSchema = v.pipe(
  v.strictObject({
    form_link: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'This is the link to the secure Modern Treasury form. By default, Modern Treasury will send an email to your counterparty that includes a link to this form. However, if `send_email` is passed as `false` in the body then Modern Treasury will not send the email and you can send it to the counterparty directly.',
      ),
    ),
    id: v.pipe(v.string(), v.description('The id of the existing counterparty.')),
    is_resend: v.pipe(
      v.boolean(),
      v.description(
        'This field will be `true` if an email requesting account details has already been sent to this counterparty.',
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 3),
)

export type CounterpartyCollectAccountResponse = v.InferOutput<
  typeof CounterpartyCollectAccountResponseSchema
>

export const LegalEntityCreateRequestSchema = v.object({
  addresses: v.optional(
    v.pipe(
      v.array(LegalEntityAddressCreateRequestSchema),
      v.description('A list of addresses for the entity.'),
    ),
  ),
  bank_settings: v.optional(v.nullable(LegalEntityBankSettingSchema)),
  business_description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('A description of the business.')),
  ),
  business_designation: v.optional(
    v.pipe(
      v.nullable(v.picklist(['exempt_financial_institution', 'non_operating_business'])),
      v.description('Legal designation associated with the business.'),
    ),
  ),
  business_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description("The business's legal business name.")),
  ),
  citizenship_country: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The country of citizenship for an individual.')),
  ),
  compliance_details: v.optional(
    v.pipe(v.nullable(v.object({})), v.metadata({ deprecated: true })),
  ),
  connection_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
      ),
    ),
  ),
  country_of_incorporation: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      ),
      v.metadata({ examples: ['US'] }),
    ),
  ),
  date_formed: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("A business's formation date (YYYY-MM-DD)."),
    ),
  ),
  date_of_birth: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("An individual's date of birth (YYYY-MM-DD)."),
    ),
  ),
  documents: v.optional(
    v.pipe(
      v.array(
        v.object({
          document_type: v.pipe(
            v.picklist([
              'articles_of_incorporation',
              'certificate_of_good_standing',
              'ein_letter',
              'generic',
              'identification_back',
              'identification_front',
              'proof_of_address',
            ]),
            v.description('A category given to the document, can be `null`.'),
          ),
          file_data: v.pipe(
            v.string(),
            v.description('Base64-encoded file content for the document.'),
          ),
          filename: v.optional(
            v.pipe(v.string(), v.description('The original filename of the document.')),
          ),
        }),
      ),
      v.description(
        'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
      ),
    ),
  ),
  doing_business_as_names: v.optional(
    v.array(
      v.pipe(
        v.string(),
        v.description(
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        ),
      ),
    ),
  ),
  email: v.optional(v.pipe(v.nullable(v.string()), v.description("The entity's primary email."))),
  expected_activity_volume: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Monthly expected transaction volume in USD.'),
    ),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
  ),
  first_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description("An individual's first name.")),
  ),
  identifications: v.optional(
    v.pipe(
      v.array(IdentificationCreateRequestSchema),
      v.description('A list of identifications for the legal entity.'),
    ),
  ),
  industry_classifications: v.optional(
    v.pipe(
      v.array(LegalEntityIndustryClassificationSchema),
      v.description('A list of industry classifications for the legal entity.'),
    ),
  ),
  intended_use: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A description of the intended use of the legal entity.'),
    ),
  ),
  last_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description("An individual's last name.")),
  ),
  legal_entity_associations: v.optional(
    v.pipe(
      v.nullable(v.array(LegalEntityAssociationInlineCreateRequestSchema)),
      v.description('The legal entity associations and its child legal entities.'),
    ),
  ),
  legal_entity_type: v.pipe(
    v.picklist(['business', 'individual']),
    v.description('The type of legal entity.'),
  ),
  legal_structure: v.optional(
    v.pipe(
      v.nullable(
        v.picklist([
          'corporation',
          'llc',
          'non_profit',
          'partnership',
          'sole_proprietorship',
          'trust',
        ]),
      ),
      v.description("The business's legal structure."),
    ),
  ),
  listed_exchange: v.optional(
    v.pipe(v.nullable(v.string()), v.description('ISO 10383 market identifier code.')),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  middle_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description("An individual's middle name.")),
  ),
  operating_jurisdictions: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      ),
      v.metadata({ examples: [['US', 'CA']] }),
    ),
  ),
  phone_numbers: v.optional(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            phone_number: v.pipe(
              v.string(),
              v.description(
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              ),
            ),
          }),
        ),
        v.description('A list of phone numbers in E.164 format.'),
      ),
    ),
  ),
  politically_exposed_person: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the individual is a politically exposed person.'),
    ),
  ),
  preferred_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description("An individual's preferred name.")),
  ),
  prefix: v.optional(v.pipe(v.nullable(v.string()), v.description("An individual's prefix."))),
  primary_social_media_sites: v.optional(
    v.pipe(v.array(v.string()), v.description("A list of the entity's primary social media URLs.")),
  ),
  regulators: v.optional(
    v.pipe(
      v.nullable(v.array(LegalEntityRegulatorSchema)),
      v.description('Array of regulatory bodies overseeing this institution.'),
    ),
  ),
  risk_rating: v.optional(
    v.pipe(
      v.nullable(v.picklist(['low', 'medium', 'high'])),
      v.description('The risk rating of the legal entity. One of low, medium, high.'),
    ),
  ),
  service_provider_legal_entity_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The UUID of the parent legal entity in the service provider tree.'),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.literal('draft'),
      v.description(
        "Set to draft to create the legal entity as a draft. Omit to create it as pending. Inline child legal entities take the parent's status.",
      ),
    ),
  ),
  suffix: v.optional(v.pipe(v.nullable(v.string()), v.description("An individual's suffix."))),
  terms_of_use: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            accepted_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              ),
            ),
            ip_address: v.pipe(
              v.string(),
              v.description(
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              ),
            ),
          }),
        ),
      ),
      v.description('Acceptance of terms of use by the legal entity.'),
    ),
  ),
  third_party_verification: v.optional(
    v.pipe(
      v.nullable(ThirdPartyVerificationSchema),
      v.description('Deprecated. Use `third_party_verifications` instead.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  third_party_verifications: v.optional(
    v.pipe(
      v.array(ThirdPartyVerificationSchema),
      v.description('A list of third-party verifications run by external vendors.'),
    ),
  ),
  ticker_symbol: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Stock ticker symbol for publicly traded companies.'),
    ),
  ),
  wealth_and_employment_details: v.optional(v.nullable(LegalEntityWealthEmploymentDetailSchema)),
  website: v.optional(
    v.pipe(v.nullable(v.string()), v.description("The entity's primary website URL.")),
  ),
})

export type LegalEntityCreateRequest = v.InferOutput<typeof LegalEntityCreateRequestSchema>

export const CounterpartyCreateRequestSchema = v.object({
  accounts: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            account_details: v.array(
              v.object({
                account_number: v.string(),
                account_number_type: v.optional(
                  v.picklist([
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
            account_type: ExternalAccountTypeSchema,
            contact_details: v.array(ContactDetailCreateRequestSchema),
            external_id: v.pipe(
              v.nullable(v.string()),
              v.description('An optional user-defined 180 character unique identifier.'),
            ),
            ledger_account: v.pipe(
              LedgerAccountCreateRequestSchema,
              v.description(
                'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
              ),
            ),
            metadata: v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              ),
              v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
            ),
            name: v.pipe(
              v.nullable(v.string()),
              v.description(
                "A nickname for the external account. This is only for internal usage and won't affect any payments",
              ),
            ),
            party_address: v.pipe(
              AddressRequestSchema,
              v.description('Required if receiving wire payments.'),
            ),
            party_identifier: v.string(),
            party_name: v.pipe(
              v.string(),
              v.description(
                "If this value isn't provided, it will be inherited from the counterparty's name.",
              ),
            ),
            party_type: v.pipe(
              v.nullable(v.picklist(['business', 'individual'])),
              v.description('Either `individual` or `business`.'),
            ),
            plaid_processor_token: v.pipe(
              v.string(),
              v.description(
                "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
              ),
            ),
            routing_details: v.array(
              v.object({
                payment_type: v.optional(
                  v.picklist([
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
                routing_number: v.string(),
                routing_number_type: v.picklist([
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
          }),
        ),
      ),
      v.description('The accounts for this counterparty.'),
    ),
  ),
  email: v.optional(
    v.pipe(v.nullable(v.pipe(v.string(), v.email())), v.description("The counterparty's email.")),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
  ),
  legal_entity: v.optional(LegalEntityCreateRequestSchema),
  legal_entity_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The id of the legal entity.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('A human friendly name for this counterparty.'),
  ),
  send_remittance_advice: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
      ),
    ),
  ),
  taxpayer_identifier: v.optional(v.pipe(v.string(), v.description('Either a valid SSN or EIN.'))),
  verification_status: v.optional(
    v.pipe(
      v.string(),
      v.description('The verification status of the counterparty.'),
      v.metadata({ deprecated: true }),
    ),
  ),
})

export type CounterpartyCreateRequest = v.InferOutput<typeof CounterpartyCreateRequestSchema>

export const CounterpartyUpdateRequestSchema = v.partial(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description('A new email for the counterparty.'),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    legal_entity_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The id of the legal entity.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A new name for the counterparty. Will only update if passed.'),
    ),
    send_remittance_advice: v.pipe(
      v.boolean(),
      v.description(
        'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
      ),
    ),
    taxpayer_identifier: v.pipe(v.string(), v.description('Either a valid SSN or EIN.')),
  }),
)

export type CounterpartyUpdateRequest = v.InferOutput<typeof CounterpartyUpdateRequestSchema>

export const CurrentLedgerAccountBalanceStateSchema = v.pipe(
  v.strictObject({
    balances: LedgerBalancesSchema,
    ledger_account_lock_version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The current lock version of the ledger account.'),
    ),
    triggered: v.pipe(
      v.boolean(),
      v.description(
        "If `true`, the ledger account's balances satisfy the `alert_condition` at this lock version.",
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 3),
)

export type CurrentLedgerAccountBalanceState = v.InferOutput<
  typeof CurrentLedgerAccountBalanceStateSchema
>

export const DocumentCreateRequestSchema = v.object({
  document_type: v.optional(
    v.pipe(v.string(), v.description('A category given to the document, can be `null`.')),
  ),
  documentable_id: v.optional(
    v.pipe(v.string(), v.description('The unique identifier for the associated object.')),
  ),
  documentable_type: v.optional(
    v.picklist([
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
  file: v.file(),
})

export type DocumentCreateRequest = v.InferOutput<typeof DocumentCreateRequestSchema>

export const EmbeddableFlowSchema = v.pipe(
  v.strictObject({
    client_token: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    options: v.union([
      v.strictObject({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        type: v.literal('individual'),
      }),
      v.strictObject({
        counterparty_id: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        external_account_id: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payment_types: v.array(v.string()),
        receiving_countries: v.array(v.string()),
      }),
      v.strictObject({
        amount: v.pipe(v.number(), v.integer()),
        counterparty_id: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        currency: v.string(),
        direction: v.picklist(['credit', 'debit']),
        due_date: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        effective_date_selection_enabled: v.boolean(),
        existing_external_accounts_filter: v.nullable(v.literal('verified')),
        external_account_collection: v.picklist(['enabled', 'disabled']),
        originating_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_order_id: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        receiving_account_id: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        selected_effective_date: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    ]),
    status: v.pipe(
      v.picklist(['cancelled', 'completed', 'expired', 'pending']),
      v.description('The current status of the underlying flow.'),
    ),
    template: v.picklist(['legal_entity_onboarding', 'account_collection', 'payment']),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 10),
  v.check((input) => Object.keys(input).length <= 10),
)

export type EmbeddableFlow = v.InferOutput<typeof EmbeddableFlowSchema>

export const PaymentFlowCreateRequestSchema = v.object({
  amount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Required. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    ),
  ),
  counterparty_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Required. The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this model.',
    ),
  ),
  currency: v.pipe(v.string(), v.description('Required. The currency of the payment.')),
  direction: v.pipe(
    v.picklist(['credit', 'debit']),
    v.description(
      "Required. Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
    ),
  ),
  due_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Optional. Can only be passed in when `effective_date_selection_enabled` is `true`. When set, the due date is shown to your end-user in the pre-built UI as they are selecting a payment `effective_date`.',
      ),
    ),
  ),
  originating_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("Required. The ID of one of your organization's internal accounts."),
  ),
})

export type PaymentFlowCreateRequest = v.InferOutput<typeof PaymentFlowCreateRequestSchema>

export const EmbeddableFlowCreateRequestSchema = v.strictObject({
  options: v.pipe(
    v.union([
      AccountCollectionFlowCreateRequestSchema,
      PaymentFlowCreateRequestSchema,
      v.strictObject({ type: v.literal('individual') }),
    ]),
    v.description("The parameters for the selected template's flow."),
  ),
  template: v.picklist(['legal_entity_onboarding', 'account_collection', 'payment']),
})

export type EmbeddableFlowCreateRequest = v.InferOutput<typeof EmbeddableFlowCreateRequestSchema>

export const EmbeddableFlowUpdateRequestSchema = v.strictObject({
  status: v.pipe(
    v.literal('cancelled'),
    v.description(
      'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
    ),
  ),
})

export type EmbeddableFlowUpdateRequest = v.InferOutput<typeof EmbeddableFlowUpdateRequestSchema>

export const ErrorMessageSchema = v.object({
  errors: v.partial(
    v.object({
      code: v.picklist([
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
      message: v.string(),
      parameter: v.string(),
    }),
  ),
})

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const EventSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    data: v.pipe(v.any(), v.description('The body of the event.')),
    entity_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the entity for the event.'),
    ),
    event_name: v.pipe(v.string(), v.description('The name of the event.')),
    event_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time of the event.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    resource: v.pipe(v.string(), v.description('The type of resource for the event.')),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 10),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ExternalAccountSchema = v.pipe(
  v.strictObject({
    account_details: v.array(AccountDetailSchema),
    account_type: ExternalAccountTypeSchema,
    card_id: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    contact_details: v.array(ContactDetailSchema),
    counterparty_id: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
      ),
    ),
    object: v.string(),
    party_address: v.pipe(
      AddressSchema,
      v.description('The address associated with the owner or `null`.'),
    ),
    party_name: v.pipe(
      v.string(),
      v.description('The legal name of the entity which owns the account.'),
    ),
    party_type: v.pipe(
      v.nullable(v.picklist(['business', 'individual'])),
      v.description('Either `individual` or `business`.'),
    ),
    routing_details: v.array(RoutingDetailSchema),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    verification_source: v.nullable(v.picklist(['ach_prenote', 'microdeposits', 'plaid'])),
    verification_status: v.picklist(['pending_verification', 'unverified', 'verified']),
  }),
  v.check((input) => Object.keys(input).length >= 21),
)

export type ExternalAccount = v.InferOutput<typeof ExternalAccountSchema>

export const ExternalAccountCompleteVerificationRequestSchema = v.partial(
  v.object({
    amounts: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.integer())), v.maxLength(2)),
      v.metadata({ examples: [[2, 4]] }),
    ),
  }),
)

export type ExternalAccountCompleteVerificationRequest = v.InferOutput<
  typeof ExternalAccountCompleteVerificationRequestSchema
>

export const ExternalAccountCreateRequestSchema = v.object({
  account_details: v.optional(
    v.array(
      v.object({
        account_number: v.string(),
        account_number_type: v.optional(
          v.picklist([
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
  account_type: v.optional(ExternalAccountTypeSchema),
  contact_details: v.optional(v.array(ContactDetailCreateRequestSchema)),
  counterparty_id: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
  ),
  ledger_account: v.optional(
    v.pipe(
      LedgerAccountCreateRequestSchema,
      v.description(
        'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
      ),
    ),
  ),
  party_address: v.optional(
    v.pipe(AddressRequestSchema, v.description('Required if receiving wire payments.')),
  ),
  party_identifier: v.optional(v.string()),
  party_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "If this value isn't provided, it will be inherited from the counterparty's name.",
      ),
    ),
  ),
  party_type: v.optional(
    v.pipe(
      v.nullable(v.picklist(['business', 'individual'])),
      v.description('Either `individual` or `business`.'),
    ),
  ),
  plaid_processor_token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
      ),
    ),
  ),
  routing_details: v.optional(
    v.array(
      v.object({
        payment_type: v.optional(
          v.picklist([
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
        routing_number: v.string(),
        routing_number_type: v.picklist([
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

export type ExternalAccountCreateRequest = v.InferOutput<typeof ExternalAccountCreateRequestSchema>

export const ExternalAccountUpdateRequestSchema = v.partial(
  v.object({
    account_type: ExternalAccountTypeSchema,
    counterparty_id: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      ),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "A nickname for the external account. This is only for internal usage and won't affect any payments",
      ),
    ),
    party_address: v.nullable(AddressRequestSchema),
    party_name: v.pipe(
      v.string(),
      v.description(
        "If this value isn't provided, it will be inherited from the counterparty's name.",
      ),
    ),
    party_type: v.pipe(
      v.nullable(v.picklist(['business', 'individual'])),
      v.description('Either `individual` or `business`.'),
    ),
  }),
)

export type ExternalAccountUpdateRequest = v.InferOutput<typeof ExternalAccountUpdateRequestSchema>

export const ExternalAccountVerificationAttemptSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    external_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the external account.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    originating_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the internal account where the micro-deposits originate from.'),
    ),
    payment_type: v.pipe(
      v.picklist([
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
      v.description(
        'The type of payment that can be made to this account. Can be `ach`, `eft`, or `rtp`.',
      ),
    ),
    priority: v.pipe(
      v.nullable(v.picklist(['high', 'normal'])),
      v.description('The priority of the payment. Can be `normal` or `high`.'),
    ),
    status: v.pipe(
      v.picklist(['cancelled', 'failed', 'pending_verification', 'verified']),
      v.description(
        'The status of the verification attempt. Can be `pending_verification`, `verified`, `failed`, or `cancelled`.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 10),
)

export type ExternalAccountVerificationAttempt = v.InferOutput<
  typeof ExternalAccountVerificationAttemptSchema
>

export const ExternalAccountVerifyRequestSchema = v.object({
  currency: v.optional(
    v.pipe(CurrencySchema, v.description('Defaults to the currency of the originating account.')),
  ),
  fallback_type: v.optional(
    v.pipe(
      v.literal('ach'),
      v.description(
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
      ),
    ),
  ),
  originating_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
    ),
  ),
  payment_type: v.pipe(
    v.picklist([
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
    v.description('Can be `ach`, `eft`, or `rtp`.'),
  ),
  priority: v.optional(
    v.pipe(
      v.picklist(['high', 'normal']),
      v.description(
        'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
      ),
    ),
  ),
})

export type ExternalAccountVerifyRequest = v.InferOutput<typeof ExternalAccountVerifyRequestSchema>

export const ForeignExchangeQuoteSchema = v.strictObject({
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  effective_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp until when the quoted rate is valid.'),
  ),
  expires_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp until which the quote must be booked by.'),
  ),
  foreign_exchange_indicator: v.pipe(
    v.string(),
    v.description(
      'Either `fixed_to_variable` if the `base_amount` was specified, or `variable_to_fixed` if the `target_amount` was specified when requesting the quote.',
    ),
  ),
  foreign_exchange_rate: v.pipe(
    ForeignExchangeRateSchema,
    v.description('The serialized rate information represented by this quote.'),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  internal_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID for the `InternalAccount` this quote is associated with.'),
  ),
  live_mode: v.pipe(
    v.boolean(),
    v.description(
      'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    ),
  ),
  metadata: v.pipe(
    v.record(v.string(), v.string()),
    v.description(
      'Additional data represented as key-value pairs. Both the key and value must be strings.',
    ),
    v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
  ),
  object: v.string(),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  vendor_id: v.optional(
    v.pipe(v.string(), v.description('This vendor assigned ID for this quote.')),
  ),
})

export type ForeignExchangeQuote = v.InferOutput<typeof ForeignExchangeQuoteSchema>

export const ForeignExchangeQuoteCreateRequestSchema = v.strictObject({
  base_amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
      ),
    ),
  ),
  base_currency: v.optional(
    v.pipe(CurrencySchema, v.description('Currency to convert, often called the "sell" currency.')),
  ),
  effective_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp until when the quoted rate is valid.'),
    ),
  ),
  internal_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID for the `InternalAccount` this quote is associated with.'),
  ),
  target_amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
      ),
    ),
  ),
  target_currency: v.pipe(
    CurrencySchema,
    v.description('Currency to convert the `base_currency` to, often called the "buy" currency.'),
  ),
})

export type ForeignExchangeQuoteCreateRequest = v.InferOutput<
  typeof ForeignExchangeQuoteCreateRequestSchema
>

export const IdentificationUpdateRequestSchema = v.partial(
  v.object({
    expiration_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The date when the Identification is no longer considered valid by the issuing authority.',
      ),
    ),
    id_number: v.pipe(v.string(), v.description('The ID number of identification document.')),
    id_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of ID number.'),
    ),
    issuing_country: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      ),
    ),
    issuing_region: v.pipe(
      v.nullable(v.string()),
      v.description('The region in which the identifcation was issued.'),
    ),
  }),
)

export type IdentificationUpdateRequest = v.InferOutput<typeof IdentificationUpdateRequestSchema>

export const IncomingPaymentDetailSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    as_of_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date on which the corresponding transaction will occur.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.pipe(CurrencySchema, v.description('The currency of the incoming payment detail.')),
    data: v.pipe(
      v.any(),
      v.description(
        'The raw data from the payment pre-notification file that we get from the bank.',
      ),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description('One of `credit` or `debit`.'),
    ),
    failure_reason: v.pipe(
      v.nullable(v.string()),
      v.description('The reason the incoming payment detail failed, or `null`.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    internal_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the Internal Account for the incoming payment detail. This is always present.',
      ),
    ),
    ledger_transaction_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of the ledger transaction linked to the incoming payment detail or `null`.',
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    originating_account_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The account number of the originating account for the incoming payment detail.',
        ),
      ),
    ),
    originating_account_number_safe: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The last 4 digits of the originating account_number for the incoming payment detail.',
      ),
    ),
    originating_account_number_type: v.pipe(
      v.nullable(
        v.picklist([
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
      v.description('The type of the originating account number for the incoming payment detail.'),
    ),
    originating_party_address: v.optional(
      v.pipe(
        v.nullable(AddressSchema),
        v.description(
          'The address of the originating party for the incoming payment detail, or `null`.',
        ),
      ),
    ),
    originating_party_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The name of the originating party for the incoming payment detail.'),
      ),
    ),
    originating_party_vendor_identifier: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The vendor-assigned identifier for the originating party of the incoming payment detail, or `null`.',
        ),
      ),
    ),
    originating_routing_number: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The routing number of the originating account for the incoming payment detail.',
      ),
    ),
    originating_routing_number_type: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description('The type of the originating routing number for the incoming payment detail.'),
    ),
    receiving_account_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The account number of the receiving account for the incoming payment detail, or `null`.',
        ),
      ),
    ),
    receiving_account_number_safe: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The last 4 digits of the receiving account number for the incoming payment detail, or `null`.',
        ),
      ),
    ),
    reconciliation_status: v.pipe(
      v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
      v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
    ),
    status: v.pipe(
      v.picklist(['completed', 'failed', 'held', 'pending', 'returned']),
      v.description(
        'The current status of the incoming payment order. One of `pending`, `completed`, `returned`, `failed`, or `held`.',
      ),
    ),
    subtype: v.pipe(
      v.nullable(v.string()),
      v.description(
        'An additional layer of classification for the type of incoming payment detail. For example, a `type` of `stablecoin` may have a `subtype` of `ethereum` or `solana`.',
      ),
    ),
    transaction_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the reconciled Transaction or `null`.'),
    ),
    transaction_line_item_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the reconciled Transaction Line Item or `null`.'),
    ),
    type: v.pipe(
      v.picklist([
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
      v.description('One of: `ach`, `book`, `check`, `eft`, `rtp`, `sepa`, or `wire`.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    vendor_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The identifier of the vendor bank.'),
    ),
    virtual_account: v.pipe(
      v.nullable(VirtualAccountSchema),
      v.description(
        'If the incoming payment detail is in a virtual account, the serialized virtual account object.',
      ),
    ),
    virtual_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'If the incoming payment detail is in a virtual account, the ID of the Virtual Account.',
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 27),
)

export type IncomingPaymentDetail = v.InferOutput<typeof IncomingPaymentDetailSchema>

export const IncomingPaymentDetailCreateRequestSchema = v.object({
  amount: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
  ),
  as_of_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Defaults to today.'),
    ),
  ),
  currency: v.optional(
    v.nullable(
      v.pipe(CurrencySchema, v.description('Defaults to the currency of the originating account.')),
    ),
  ),
  data: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description(
        'An object passed through to the simulated IPD that could reflect what a vendor would pass. For `type: check` with `subtype: lockbox` (sandbox Modern Treasury payment accounts only), `data` must include `payor_name`, otherwise the request returns 422.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Defaults to a random description.')),
  ),
  direction: v.optional(
    v.pipe(v.picklist(['credit', 'debit']), v.description('One of `credit`, `debit`.')),
  ),
  internal_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of one of your internal accounts.'),
    ),
  ),
  subtype: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'An additional layer of classification for the type of incoming payment detail, e.g. `ethereum` for a `stablecoin` type. For `type: check`, `subtype: lockbox` simulates a lockbox check deposit.',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    v.description('One of `ach`, `wire`, `check`.'),
  ),
  virtual_account_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'An optional parameter to associate the incoming payment detail to a virtual account.',
      ),
    ),
  ),
})

export type IncomingPaymentDetailCreateRequest = v.InferOutput<
  typeof IncomingPaymentDetailCreateRequestSchema
>

export const IncomingPaymentDetailUpdateRequestSchema = v.partial(
  v.object({
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      ),
    ),
  }),
)

export type IncomingPaymentDetailUpdateRequest = v.InferOutput<
  typeof IncomingPaymentDetailUpdateRequestSchema
>

export const InternalAccountCreateRequestSchema = v.object({
  account_capabilities: v.optional(
    v.pipe(
      v.array(AccountCapabilitySchema),
      v.description(
        'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
      ),
    ),
  ),
  account_type: v.optional(
    v.pipe(
      v.picklist([
        'cash',
        'checking',
        'general_ledger',
        'loan',
        'non_resident',
        'other',
        'overdraft',
        'savings',
      ]),
      v.description(
        'The account type, used to provision the appropriate account at the financial institution.',
      ),
      v.metadata({ examples: ['checking'] }),
    ),
  ),
  allowed_ach_debit_company_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)))),
      v.description(
        'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
      ),
    ),
  ),
  connection_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The identifier of the financial institution the account belongs to. If not provided, defaults to the default connection, or the sole connection if only one exists.',
      ),
    ),
  ),
  counterparty_id: v.optional(
    v.pipe(v.string(), v.description('The Counterparty associated to this account.')),
  ),
  currency: v.pipe(
    v.picklist(['USD', 'CAD', 'USDC', 'USDT', 'PYUSD', 'USDG']),
    v.description('The currency of the internal account. Supports fiat and stablecoin currencies.'),
    v.metadata({ examples: ['USD'] }),
  ),
  debitable: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
      ),
    ),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
  ),
  legal_entity_id: v.optional(
    v.pipe(v.string(), v.description('The LegalEntity associated to this account.')),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description('The nickname of the account.')),
  parent_account_id: v.optional(
    v.pipe(v.string(), v.description('The parent internal account of this new account.')),
  ),
  party_address: v.optional(
    v.pipe(
      v.object({
        country: v.pipe(v.string(), v.description('Country code conforms to [ISO 3166-1 alpha-2]')),
        line1: v.string(),
        line2: v.optional(v.string()),
        locality: v.pipe(
          v.string(),
          v.description(
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          ),
        ),
        postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
        region: v.pipe(
          v.string(),
          v.description(
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          ),
        ),
      }),
      v.description('The address associated with the owner or null.'),
    ),
  ),
  party_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The legal name of the entity which owns the account.'),
    ),
  ),
  party_type: v.optional(
    v.pipe(
      v.nullable(v.picklist(['individual', 'business'])),
      v.description(
        'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
      ),
    ),
  ),
  requested_account_number_types: v.optional(
    v.pipe(
      v.array(
        v.picklist([
          'arbitrum_address',
          'avalanche_address',
          'base_address',
          'ethereum_address',
          'polygon_address',
          'solana_address',
        ]),
      ),
      v.description('An array of account number types requested for provisioning.'),
    ),
  ),
  title: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        'The account title at the financial institution, used in place of the party name. Defaults to the party name if not set. Only applicable to accounts created under supported connections. Please reach out to your customer success manager to enable this capability for your program.',
      ),
    ),
  ),
  vendor_attributes: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A hash of vendor specific attributes that will be used when creating the account at the vendor specified by the given connection.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
})

export type InternalAccountCreateRequest = v.InferOutput<typeof InternalAccountCreateRequestSchema>

export const InternalAccountUpdateRequestSchema = v.partial(
  v.object({
    allowed_ach_debit_company_ids: v.pipe(
      v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)))),
      v.description(
        'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
      ),
    ),
    contra_ledger_account_id: v.pipe(
      v.string(),
      v.description('The Contra Ledger Account associated to this account.'),
    ),
    counterparty_id: v.pipe(
      v.string(),
      v.description('The Counterparty associated to this account.'),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    ledger_account_id: v.pipe(
      v.string(),
      v.description('The Ledger Account associated to this account.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The nickname for the internal account.')),
    parent_account_id: v.pipe(
      v.string(),
      v.description('The parent internal account for this account.'),
    ),
    party_address: v.pipe(
      v.nullable(AddressRequestSchema),
      v.description(
        "The address associated with the owner of the internal account. Updating this value does not guarantee that the new address matches the address on record with the account's bank; you are responsible for verifying that the address is accurate.",
      ),
    ),
    party_type: v.pipe(
      v.nullable(v.picklist(['individual', 'business'])),
      v.description(
        'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
      ),
    ),
    status: v.pipe(
      v.literal('pending_closure'),
      v.description(
        'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
      ),
    ),
  }),
)

export type InternalAccountUpdateRequest = v.InferOutput<typeof InternalAccountUpdateRequestSchema>

export const InvoiceSchema = v.pipe(
  v.strictObject({
    amount_paid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Amount paid on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
      ),
    ),
    amount_remaining: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Amount remaining due on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
      ),
    ),
    contact_details: v.pipe(
      v.array(ContactDetailSchema),
      v.description("The invoicer's contact details displayed at the top of the invoice."),
    ),
    counterparty_billing_address: v.pipe(
      v.nullable(
        v.object({
          country: v.pipe(
            v.string(),
            v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
          ),
          line1: v.string(),
          line2: v.optional(v.string()),
          locality: v.pipe(
            v.string(),
            v.description(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
          ),
          postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
          region: v.pipe(
            v.string(),
            v.description(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          ),
        }),
      ),
      v.description("The counterparty's billing address."),
    ),
    counterparty_id: v.pipe(
      v.string(),
      v.description('The ID of the counterparty receiving the invoice.'),
    ),
    counterparty_shipping_address: v.pipe(
      v.nullable(
        v.object({
          country: v.pipe(
            v.string(),
            v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
          ),
          line1: v.string(),
          line2: v.optional(v.string()),
          locality: v.pipe(
            v.string(),
            v.description(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
          ),
          postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
          region: v.pipe(
            v.string(),
            v.description(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          ),
        }),
      ),
      v.description(
        "The counterparty's shipping address where physical goods should be delivered.",
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.pipe(
      CurrencySchema,
      v.description(
        'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('An optional free-form description of the invoice.'),
    ),
    due_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A future date by when the invoice needs to be paid.'),
    ),
    expected_payments: v.pipe(
      v.array(ExpectedPaymentSchema),
      v.description('The expected payments created for an unpaid invoice.'),
    ),
    fallback_payment_method: v.pipe(
      v.nullable(v.string()),
      v.description(
        'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
      ),
    ),
    hosted_url: v.pipe(
      v.string(),
      v.description('The URL of the hosted web UI where the invoice can be viewed.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    invoicer_address: v.pipe(
      v.nullable(
        v.object({
          country: v.pipe(
            v.string(),
            v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
          ),
          line1: v.string(),
          line2: v.optional(v.string()),
          locality: v.pipe(
            v.string(),
            v.description(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
          ),
          postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
          region: v.pipe(
            v.string(),
            v.description(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          ),
        }),
      ),
      v.description("The invoice issuer's business address."),
    ),
    invoicer_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the issuer for the invoice. Defaults to the name of the Organization.',
      ),
    ),
    issued_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The time at which the invoice was issued.'),
    ),
    ledger_account_settlement_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ledger account settlement object linked to the invoice.'),
      v.metadata({ deprecated: true }),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    notification_email_addresses: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
      ),
    ),
    notifications_enabled: v.pipe(
      v.boolean(),
      v.description(
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
      ),
    ),
    number: v.pipe(
      v.string(),
      v.description('A unique record number assigned to each invoice that is issued.'),
    ),
    object: v.string(),
    originating_account_id: v.pipe(
      v.string(),
      v.description('The ID of the internal account the invoice should be paid to.'),
    ),
    paid_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The time at which the invoice was paid.'),
    ),
    payment_effective_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      ),
    ),
    payment_method: v.pipe(
      v.nullable(v.picklist(['ui', 'manual', 'automatic'])),
      v.description(
        'When opening an invoice, whether to show the embedded payment UI , automatically debit the recipient, or rely on manual payment from the recipient.',
      ),
    ),
    payment_orders: v.pipe(
      v.array(PaymentOrderSchema),
      v.description(
        'The payment orders created for paying the invoice through the invoice payment UI.',
      ),
    ),
    payment_type: v.pipe(
      v.nullable(v.picklist(['eft', 'ach'])),
      v.description('One of `ach` or `eft`.'),
    ),
    pdf_url: v.pipe(
      v.nullable(v.string()),
      v.description('The URL where the invoice PDF can be downloaded.'),
    ),
    receiving_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The receiving account ID. Can be an `internal_account`.'),
    ),
    recipient_email: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      ),
    ),
    recipient_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      ),
    ),
    remind_after_overdue_days: v.pipe(
      v.nullable(v.array(v.pipe(v.number(), v.integer()))),
      v.description(
        'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
      ),
    ),
    status: v.pipe(
      v.picklist(['draft', 'paid', 'partially_paid', 'payment_pending', 'unpaid', 'voided']),
      v.description('The status of the invoice.'),
    ),
    total_amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Total amount due in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
      ),
    ),
    transaction_line_item_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('IDs of transaction line items associated with an invoice.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    virtual_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the virtual account the invoice should be paid to.'),
    ),
    voided_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The time at which the invoice was voided.'),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 41),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const InvoiceLineItemCreateRequestSchema = v.object({
  description: v.optional(
    v.pipe(v.string(), v.description('An optional free-form description of the line item.')),
  ),
  direction: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the line item, typically a product or SKU name.'),
  ),
  quantity: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
      ),
    ),
  ),
  unit_amount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
    ),
  ),
  unit_amount_decimal: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
      ),
    ),
  ),
})

export type InvoiceLineItemCreateRequest = v.InferOutput<typeof InvoiceLineItemCreateRequestSchema>

export const InvoiceCreateRequestSchema = v.object({
  auto_advance: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'When true, the invoice will progress to unpaid automatically and cannot be edited after entering that state. If the invoice fails to progress to unpaid, the errors will be returned and the invoice will not be created.',
      ),
    ),
  ),
  contact_details: v.optional(
    v.pipe(
      v.array(ContactDetailSchema),
      v.description("The invoicer's contact details displayed at the top of the invoice."),
    ),
  ),
  counterparty_billing_address: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          country: v.pipe(
            v.string(),
            v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
          ),
          line1: v.string(),
          line2: v.optional(v.string()),
          locality: v.pipe(
            v.string(),
            v.description(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
          ),
          postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
          region: v.pipe(
            v.string(),
            v.description(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          ),
        }),
      ),
      v.description("The counterparty's billing address."),
    ),
  ),
  counterparty_id: v.pipe(
    v.string(),
    v.description('The ID of the counterparty receiving the invoice.'),
  ),
  counterparty_shipping_address: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          country: v.pipe(
            v.string(),
            v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
          ),
          line1: v.string(),
          line2: v.optional(v.string()),
          locality: v.pipe(
            v.string(),
            v.description(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
          ),
          postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
          region: v.pipe(
            v.string(),
            v.description(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          ),
        }),
      ),
      v.description(
        "The counterparty's shipping address where physical goods should be delivered.",
      ),
    ),
  ),
  currency: v.optional(
    v.pipe(
      CurrencySchema,
      v.description(
        'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('A free-form description of the invoice.')),
  ),
  due_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('A future date by when the invoice needs to be paid.'),
  ),
  fallback_payment_method: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
      ),
    ),
  ),
  invoice_line_items: v.optional(
    v.pipe(
      v.nullable(v.array(InvoiceLineItemCreateRequestSchema)),
      v.description(
        'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
      ),
    ),
  ),
  invoicer_address: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          country: v.pipe(
            v.string(),
            v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
          ),
          line1: v.string(),
          line2: v.optional(v.string()),
          locality: v.pipe(
            v.string(),
            v.description(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
          ),
          postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
          region: v.pipe(
            v.string(),
            v.description(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          ),
        }),
      ),
      v.description("The invoice issuer's business address."),
    ),
  ),
  invoicer_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the issuer for the invoice. Defaults to the name of the Organization.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  notification_email_addresses: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
      ),
    ),
  ),
  notifications_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
      ),
    ),
  ),
  originating_account_id: v.pipe(
    v.string(),
    v.description('The ID of the internal account the invoice should be paid to.'),
  ),
  payment_effective_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      ),
    ),
  ),
  payment_method: v.optional(
    v.pipe(
      v.picklist(['ui', 'manual', 'automatic']),
      v.description(
        "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
      ),
    ),
  ),
  payment_type: v.optional(PaymentOrderTypeSchema),
  receiving_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The receiving account ID. Can be an `external_account`.'),
    ),
  ),
  recipient_email: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      ),
    ),
  ),
  recipient_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      ),
    ),
  ),
  remind_after_overdue_days: v.optional(
    v.pipe(
      v.nullable(v.array(v.pipe(v.number(), v.integer()))),
      v.description(
        'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
      ),
    ),
  ),
  virtual_account_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the virtual account the invoice should be paid to.'),
    ),
  ),
})

export type InvoiceCreateRequest = v.InferOutput<typeof InvoiceCreateRequestSchema>

export const InvoiceLineItemSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The total amount for this line item specified in the invoice currency's smallest unit.",
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('An optional free-form description of the line item.'),
    ),
    direction: v.pipe(
      v.string(),
      v.description(
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    invoice_id: v.pipe(v.string(), v.description('The ID of the invoice for this line item.')),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the line item, typically a product or SKU name.'),
    ),
    object: v.string(),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
      ),
    ),
    unit_amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
      ),
    ),
    unit_amount_decimal: v.pipe(
      v.string(),
      v.description(
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 14),
)

export type InvoiceLineItem = v.InferOutput<typeof InvoiceLineItemSchema>

export const InvoiceLineItemUpdateRequestSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('An optional free-form description of the line item.'),
    ),
    direction: v.pipe(
      v.string(),
      v.description(
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the line item, typically a product or SKU name.'),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
      ),
    ),
    unit_amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
      ),
    ),
    unit_amount_decimal: v.pipe(
      v.string(),
      v.description(
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
      ),
    ),
  }),
)

export type InvoiceLineItemUpdateRequest = v.InferOutput<typeof InvoiceLineItemUpdateRequestSchema>

export const InvoiceUpdateRequestSchema = v.partial(
  v.object({
    contact_details: v.pipe(
      v.array(ContactDetailSchema),
      v.description("The invoicer's contact details displayed at the top of the invoice."),
    ),
    counterparty_billing_address: v.pipe(
      v.nullable(
        v.object({
          country: v.pipe(
            v.string(),
            v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
          ),
          line1: v.string(),
          line2: v.optional(v.string()),
          locality: v.pipe(
            v.string(),
            v.description(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
          ),
          postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
          region: v.pipe(
            v.string(),
            v.description(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          ),
        }),
      ),
      v.description("The counterparty's billing address."),
    ),
    counterparty_id: v.pipe(
      v.string(),
      v.description('The ID of the counterparty receiving the invoice.'),
    ),
    counterparty_shipping_address: v.pipe(
      v.nullable(
        v.object({
          country: v.pipe(
            v.string(),
            v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
          ),
          line1: v.string(),
          line2: v.optional(v.string()),
          locality: v.pipe(
            v.string(),
            v.description(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
          ),
          postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
          region: v.pipe(
            v.string(),
            v.description(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          ),
        }),
      ),
      v.description(
        "The counterparty's shipping address where physical goods should be delivered.",
      ),
    ),
    currency: v.pipe(
      CurrencySchema,
      v.description(
        'Currency that the invoice is denominated in. Defaults to `USD` if not provided.',
      ),
    ),
    description: v.pipe(v.string(), v.description('A free-form description of the invoice.')),
    due_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A future date by when the invoice needs to be paid.'),
    ),
    fallback_payment_method: v.pipe(
      v.nullable(v.string()),
      v.description(
        'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
      ),
    ),
    invoice_line_items: v.pipe(
      v.nullable(v.array(InvoiceLineItemCreateRequestSchema)),
      v.description(
        'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
      ),
    ),
    invoicer_address: v.pipe(
      v.nullable(
        v.object({
          country: v.pipe(
            v.string(),
            v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
          ),
          line1: v.string(),
          line2: v.optional(v.string()),
          locality: v.pipe(
            v.string(),
            v.description(
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            ),
          ),
          postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
          region: v.pipe(
            v.string(),
            v.description(
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            ),
          ),
        }),
      ),
      v.description("The invoice issuer's business address."),
    ),
    invoicer_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the issuer for the invoice. Defaults to the name of the Organization.',
      ),
    ),
    metadata: v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    notification_email_addresses: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
      ),
    ),
    notifications_enabled: v.pipe(
      v.boolean(),
      v.description(
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
      ),
    ),
    originating_account_id: v.pipe(
      v.string(),
      v.description('The ID of the internal account the invoice should be paid to.'),
    ),
    payment_effective_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      ),
    ),
    payment_method: v.pipe(
      v.picklist(['ui', 'manual', 'automatic']),
      v.description(
        "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
      ),
    ),
    payment_type: PaymentOrderTypeSchema,
    receiving_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The receiving account ID. Can be an `external_account`.'),
    ),
    recipient_email: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      ),
    ),
    recipient_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      ),
    ),
    remind_after_overdue_days: v.pipe(
      v.nullable(v.array(v.pipe(v.number(), v.integer()))),
      v.description(
        'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
      ),
    ),
    virtual_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the virtual account the invoice should be paid to.'),
    ),
  }),
)

export type InvoiceUpdateRequest = v.InferOutput<typeof InvoiceUpdateRequestSchema>

export const LedgerSchema = v.pipe(
  v.looseObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional free-form description for internal use.'),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the ledger.')),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 9),
  v.check((input) => Object.keys(input).length <= 11),
)

export type Ledger = v.InferOutput<typeof LedgerSchema>

export const LedgerAccountBalanceMonitorSchema = v.pipe(
  v.strictObject({
    alert_condition: v.pipe(
      AlertConditionSchema,
      v.description(
        'Describes the condition that must be satisfied for the monitor to be triggered.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    current_ledger_account_balance_state: v.pipe(
      CurrentLedgerAccountBalanceStateSchema,
      v.description(
        "The ledger account's balances and the monitor state as of the current ledger account lock version.",
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional, free-form description for internal use.'),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_account_id: v.pipe(
      v.string(),
      v.description('The ledger account associated with this balance monitor.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 11),
)

export type LedgerAccountBalanceMonitor = v.InferOutput<typeof LedgerAccountBalanceMonitorSchema>

export const LedgerAccountBalanceMonitorCreateRequestSchema = v.object({
  alert_condition: v.pipe(
    AlertConditionCreateRequestSchema,
    v.description(
      'Describes the condition that must be satisfied for the monitor to be triggered.',
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('An optional, free-form description for internal use.')),
  ),
  ledger_account_id: v.pipe(
    v.string(),
    v.description('The ledger account associated with this balance monitor.'),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
})

export type LedgerAccountBalanceMonitorCreateRequest = v.InferOutput<
  typeof LedgerAccountBalanceMonitorCreateRequestSchema
>

export const LedgerAccountBalanceMonitorUpdateRequestSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('An optional, free-form description for internal use.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  }),
)

export type LedgerAccountBalanceMonitorUpdateRequest = v.InferOutput<
  typeof LedgerAccountBalanceMonitorUpdateRequestSchema
>

export const LedgerAccountCategorySchema = v.pipe(
  v.strictObject({
    balances: v.pipe(
      LedgerBalancesSchema,
      v.description(
        'The pending, posted, and available balances for this ledger account category. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account category.'),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the ledger that this account category belongs to.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the ledger account category.')),
    normal_balance: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description('The normal balance of the ledger account category.'),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 13),
)

export type LedgerAccountCategory = v.InferOutput<typeof LedgerAccountCategorySchema>

export const LedgerAccountCategoryCreateRequestSchema = v.object({
  currency: v.pipe(v.string(), v.description('The currency of the ledger account category.')),
  currency_exponent: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The currency exponent of the ledger account category.'),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account category.'),
    ),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
  ),
  ledger_account_category_ids: v.optional(
    v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The array of ledger account category ids that this ledger account category should be a child of.',
      ),
    ),
  ),
  ledger_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of the ledger that this account category belongs to.'),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the ledger account category.')),
  normal_balance: v.pipe(
    v.picklist(['credit', 'debit']),
    v.description('The normal balance of the ledger account category.'),
  ),
})

export type LedgerAccountCategoryCreateRequest = v.InferOutput<
  typeof LedgerAccountCategoryCreateRequestSchema
>

export const LedgerAccountCategoryUpdateRequestSchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account category.'),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the ledger account category.')),
  }),
)

export type LedgerAccountCategoryUpdateRequest = v.InferOutput<
  typeof LedgerAccountCategoryUpdateRequestSchema
>

export const LedgerAccountSettlementSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The amount of the ledger account settlement.'),
    ),
    contra_ledger_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.pipe(v.string(), v.description('The currency of the ledger account settlement.')),
    currency_exponent: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The currency exponent of the ledger account settlement.'),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account settlement.'),
    ),
    effective_at_upper_bound: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the ledger that this ledger account settlement belongs to.'),
    ),
    ledger_transaction_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The id of the ledger transaction that this settlement is associated with.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    settled_ledger_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
      ),
    ),
    settlement_entry_direction: v.pipe(
      v.nullable(v.string()),
      v.description('The direction of the ledger entry with the settlement_ledger_account.'),
    ),
    status: v.pipe(
      v.picklist(['archived', 'archiving', 'drafting', 'pending', 'posted', 'processing']),
      v.description(
        'The status of the ledger account settlement. One of `processing`, `pending`, `posted`, `archiving` or `archived`.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 17),
)

export type LedgerAccountSettlement = v.InferOutput<typeof LedgerAccountSettlementSchema>

export const LedgerAccountSettlementCreateRequestSchema = v.object({
  allow_either_direction: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "If true, the settlement amount and settlement_entry_direction will bring the settlement ledger account's balance closer to zero, even if the balance is negative.",
      ),
    ),
  ),
  contra_ledger_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account settlement.'),
    ),
  ),
  effective_at_upper_bound: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  settled_ledger_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
    ),
  ),
  skip_settlement_ledger_transaction: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['pending', 'posted', 'drafting'])),
      v.description(
        'The status of the ledger account settlement. It is set to `pending` by default. To post a ledger account settlement at creation, use `posted`.',
      ),
    ),
  ),
})

export type LedgerAccountSettlementCreateRequest = v.InferOutput<
  typeof LedgerAccountSettlementCreateRequestSchema
>

export const LedgerAccountSettlementEntriesDeleteRequestSchema = v.object({
  ledger_entry_ids: v.pipe(
    v.nullable(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    v.description(
      'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
    ),
  ),
})

export type LedgerAccountSettlementEntriesDeleteRequest = v.InferOutput<
  typeof LedgerAccountSettlementEntriesDeleteRequestSchema
>

export const LedgerAccountSettlementEntriesPatchRequestSchema = v.object({
  ledger_entry_ids: v.pipe(
    v.nullable(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    ),
    v.description(
      'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
    ),
  ),
})

export type LedgerAccountSettlementEntriesPatchRequest = v.InferOutput<
  typeof LedgerAccountSettlementEntriesPatchRequestSchema
>

export const LedgerAccountSettlementUpdateRequestSchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account settlement.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    skip_settlement_ledger_transaction: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
      ),
    ),
    status: v.pipe(
      v.picklist(['posted', 'archived']),
      v.description(
        'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
      ),
    ),
  }),
)

export type LedgerAccountSettlementUpdateRequest = v.InferOutput<
  typeof LedgerAccountSettlementUpdateRequestSchema
>

export const LedgerAccountStatementSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account statement.'),
    ),
    effective_at_lower_bound: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
      ),
    ),
    effective_at_upper_bound: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
      ),
    ),
    ending_balance: v.pipe(
      LedgerBalancesSchema,
      v.description(
        'The pending, posted, and available balances for this ledger account at the `effective_at_upper_bound`. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
      ),
    ),
    ledger_account_lock_version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Lock version of the ledger account at the time of statement generation.'),
    ),
    ledger_account_normal_balance: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description('The normal balance of the ledger account.'),
    ),
    ledger_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the ledger that this ledger account statement belongs to.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    starting_balance: v.pipe(
      LedgerBalancesSchema,
      v.description(
        'The pending, posted, and available balances for this ledger account at the `effective_at_lower_bound`. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 15),
)

export type LedgerAccountStatement = v.InferOutput<typeof LedgerAccountStatementSchema>

export const LedgerAccountStatementCreateRequestSchema = v.object({
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The description of the ledger account statement.'),
    ),
  ),
  effective_at_lower_bound: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    ),
  ),
  effective_at_upper_bound: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    ),
  ),
  ledger_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
})

export type LedgerAccountStatementCreateRequest = v.InferOutput<
  typeof LedgerAccountStatementCreateRequestSchema
>

export const LedgerCreateRequestSchema = v.object({
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An optional free-form description for internal use.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the ledger.')),
})

export type LedgerCreateRequest = v.InferOutput<typeof LedgerCreateRequestSchema>

export const LedgerEntryOfTransactionVersionSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      ),
    ),
    amount_string: v.pipe(
      v.string(),
      v.description(
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description(
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      ),
    ),
    effective_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_account_currency: v.pipe(
      v.string(),
      v.description('The currency of the ledger account.'),
    ),
    ledger_account_currency_exponent: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The currency exponent of the ledger account.'),
    ),
    ledger_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ledger account that this ledger entry is associated with.'),
    ),
    ledger_account_lock_version: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      ),
    ),
    ledger_transaction_id: v.pipe(
      v.string(),
      v.description('The ledger transaction that this ledger entry is associated with.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    resulting_ledger_account_balances: v.pipe(
      v.nullable(LedgerBalancesSchema),
      v.description(
        "The pending, posted, and available balances for this ledger entry's ledger account. The posted balance is the sum of all posted entries on the account. The pending balance is the sum of all pending and posted entries on the account. The available balance is the posted incoming entries minus the sum of the pending and posted outgoing amounts. Please see https://docs.moderntreasury.com/docs/transaction-status-and-balances for more details.",
      ),
    ),
    status: v.pipe(
      v.picklist(['archived', 'pending', 'posted']),
      v.description(
        'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 16),
)

export type LedgerEntryOfTransactionVersion = v.InferOutput<
  typeof LedgerEntryOfTransactionVersionSchema
>

export const LedgerEntryPartialPostCreateRequestSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
        ),
      ),
    ),
    amount_string: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
        ),
      ),
    ),
    available_balance_amount: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer()))),
        v.description(
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        ),
      ),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description(
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      ),
    ),
    ledger_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ledger account that this ledger entry is associated with.'),
    ),
    lock_version: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
      ),
    ),
    pending_balance_amount: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer()))),
        v.description(
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        ),
      ),
    ),
    posted_balance_amount: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer()))),
        v.description(
          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        ),
      ),
    ),
    show_resulting_ledger_account_balances: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'If true, response will include the balance of the associated ledger account for the entry.',
        ),
      ),
    ),
  }),
  v.description('At least one of "amount" or "amount_string" is required.'),
)

export type LedgerEntryPartialPostCreateRequest = v.InferOutput<
  typeof LedgerEntryPartialPostCreateRequestSchema
>

export const LedgerEntryUpdateRequestSchema = v.partial(
  v.object({
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  }),
)

export type LedgerEntryUpdateRequest = v.InferOutput<typeof LedgerEntryUpdateRequestSchema>

export const LedgerTransactionPartialPostCreateRequestSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
      ),
    ),
  ),
  effective_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  posted_ledger_entries: v.pipe(
    v.array(LedgerEntryPartialPostCreateRequestSchema),
    v.description(
      'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
    ),
  ),
})

export type LedgerTransactionPartialPostCreateRequest = v.InferOutput<
  typeof LedgerTransactionPartialPostCreateRequestSchema
>

export const LedgerTransactionReversalCreateRequestSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description(
        'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
      ),
    ),
    effective_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
      ),
    ),
    external_id: v.pipe(v.string(), v.description('Must be unique within the ledger.')),
    ledgerable_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
      ),
    ),
    ledgerable_type: v.pipe(
      v.picklist([
        'expected_payment',
        'incoming_payment_detail',
        'payment_order',
        'return',
        'reversal',
      ]),
      v.description(
        "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    status: v.pipe(
      v.picklist(['archived', 'pending', 'posted']),
      v.description(
        'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
      ),
    ),
  }),
)

export type LedgerTransactionReversalCreateRequest = v.InferOutput<
  typeof LedgerTransactionReversalCreateRequestSchema
>

export const LedgerTransactionVersionSchema = v.pipe(
  v.strictObject({
    archived_reason: v.pipe(
      v.nullable(v.string()),
      v.description(
        "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional description for internal use.'),
    ),
    effective_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      ),
    ),
    effective_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_entries: v.pipe(
      v.array(LedgerEntryOfTransactionVersionSchema),
      v.description('An array of ledger entry objects.'),
    ),
    ledger_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the ledger this ledger transaction belongs to.'),
    ),
    ledger_transaction_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the ledger transaction'),
    ),
    ledgerable_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      ),
    ),
    ledgerable_type: v.pipe(
      v.nullable(
        v.picklist([
          'expected_payment',
          'incoming_payment_detail',
          'payment_order',
          'return',
          'reversal',
        ]),
      ),
      v.description(
        'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    partially_posts_ledger_transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ID of the ledger transaction that this ledger transaction partially posts.',
      ),
    ),
    posted_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
      ),
    ),
    reversed_by_ledger_transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID of the ledger transaction that reversed this ledger transaction.'),
    ),
    reverses_ledger_transaction_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ID of the original ledger transaction. that this ledger transaction reverses.',
      ),
    ),
    status: v.pipe(
      v.picklist(['archived', 'pending', 'posted']),
      v.description('One of `pending`, `posted`, or `archived`.'),
    ),
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Version number of the ledger transaction.'),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 21),
)

export type LedgerTransactionVersion = v.InferOutput<typeof LedgerTransactionVersionSchema>

export const LedgerUpdateRequestSchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.description('An optional free-form description for internal use.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the ledger.')),
  }),
)

export type LedgerUpdateRequest = v.InferOutput<typeof LedgerUpdateRequestSchema>

export const LegacyDocumentCreateRequestSchema = v.object({
  document_type: v.optional(
    v.pipe(v.string(), v.description('A category given to the document, can be `null`.')),
  ),
  file: v.file(),
})

export type LegacyDocumentCreateRequest = v.InferOutput<typeof LegacyDocumentCreateRequestSchema>

export const LegalEntitySchema = v.pipe(
  v.strictObject({
    addresses: v.pipe(
      v.array(LegalEntityAddressSchema),
      v.description('A list of addresses for the entity.'),
    ),
    bank_settings: v.nullable(LegalEntityBankSettingSchema),
    business_description: v.pipe(
      v.nullable(v.string()),
      v.description('A description of the business.'),
    ),
    business_designation: v.pipe(
      v.nullable(v.picklist(['exempt_financial_institution', 'non_operating_business'])),
      v.description('Legal designation associated with the business.'),
    ),
    business_name: v.pipe(
      v.nullable(v.string()),
      v.description("The business's legal business name."),
    ),
    citizenship_country: v.pipe(
      v.nullable(v.string()),
      v.description('The country of citizenship for an individual.'),
    ),
    compliance_details: v.pipe(v.nullable(v.object({})), v.metadata({ deprecated: true })),
    country_of_incorporation: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      ),
      v.metadata({ examples: ['US'] }),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    date_formed: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("A business's formation date (YYYY-MM-DD)."),
    ),
    date_of_birth: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("An individual's date of birth (YYYY-MM-DD)."),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    documents: v.array(DocumentSchema),
    doing_business_as_names: v.array(
      v.pipe(
        v.string(),
        v.description(
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        ),
      ),
    ),
    email: v.pipe(v.nullable(v.string()), v.description("The entity's primary email.")),
    expected_activity_volume: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Monthly expected transaction volume in USD.'),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    first_name: v.pipe(v.nullable(v.string()), v.description("An individual's first name.")),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    identifications: v.pipe(
      v.array(IdentificationSchema),
      v.description('A list of identifications for the legal entity.'),
    ),
    industry_classifications: v.pipe(
      v.array(LegalEntityIndustryClassificationSchema),
      v.description('A list of industry classifications for the legal entity.'),
    ),
    intended_use: v.pipe(
      v.nullable(v.string()),
      v.description('A description of the intended use of the legal entity.'),
    ),
    last_name: v.pipe(v.nullable(v.string()), v.description("An individual's last name.")),
    legal_entity_associations: v.optional(
      v.pipe(
        v.nullable(v.array(LegalEntityAssociationSchema)),
        v.description('The legal entity associations and its child legal entities.'),
      ),
    ),
    legal_entity_type: v.pipe(
      v.picklist(['business', 'individual']),
      v.description('The type of legal entity.'),
    ),
    legal_structure: v.pipe(
      v.nullable(
        v.picklist([
          'corporation',
          'llc',
          'non_profit',
          'partnership',
          'sole_proprietorship',
          'trust',
        ]),
      ),
      v.description("The business's legal structure."),
    ),
    listed_exchange: v.pipe(
      v.nullable(v.string()),
      v.description('ISO 10383 market identifier code.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    middle_name: v.pipe(v.nullable(v.string()), v.description("An individual's middle name.")),
    object: v.string(),
    operating_jurisdictions: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      ),
      v.metadata({ examples: [['US', 'CA']] }),
    ),
    phone_numbers: v.array(
      v.pipe(
        v.partial(
          v.object({
            phone_number: v.pipe(
              v.string(),
              v.description(
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              ),
            ),
          }),
        ),
        v.description('A list of phone numbers in E.164 format.'),
      ),
    ),
    politically_exposed_person: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the individual is a politically exposed person.'),
    ),
    preferred_name: v.pipe(
      v.nullable(v.string()),
      v.description("An individual's preferred name."),
    ),
    prefix: v.pipe(v.nullable(v.string()), v.description("An individual's prefix.")),
    primary_social_media_sites: v.pipe(
      v.array(v.string()),
      v.description("A list of the entity's primary social media URLs."),
    ),
    regulators: v.pipe(
      v.nullable(v.array(LegalEntityRegulatorSchema)),
      v.description('Array of regulatory bodies overseeing this institution.'),
    ),
    risk_rating: v.pipe(
      v.nullable(v.picklist(['low', 'medium', 'high'])),
      v.description('The risk rating of the legal entity. One of low, medium, high.'),
    ),
    service_provider_legal_entity_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The UUID of the parent legal entity in the service provider tree.'),
    ),
    status: v.pipe(
      v.nullable(v.picklist(['active', 'denied', 'draft', 'pending', 'suspended'])),
      v.description(
        'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
      ),
    ),
    suffix: v.pipe(v.nullable(v.string()), v.description("An individual's suffix.")),
    terms_of_use: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            accepted_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              ),
            ),
            ip_address: v.pipe(
              v.string(),
              v.description(
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              ),
            ),
          }),
        ),
      ),
      v.description('Acceptance of terms of use by the legal entity.'),
    ),
    third_party_verification: v.pipe(
      v.nullable(ThirdPartyVerificationSchema),
      v.description('Deprecated. Use `third_party_verifications` instead.'),
      v.metadata({ deprecated: true }),
    ),
    third_party_verifications: v.pipe(
      v.array(ThirdPartyVerificationSchema),
      v.description('A list of third-party verifications run by external vendors.'),
    ),
    ticker_symbol: v.pipe(
      v.nullable(v.string()),
      v.description('Stock ticker symbol for publicly traded companies.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    wealth_and_employment_details: v.nullable(LegalEntityWealthEmploymentDetailSchema),
    website: v.pipe(v.nullable(v.string()), v.description("The entity's primary website URL.")),
  }),
  v.check((input) => Object.keys(input).length >= 48),
)

export type LegalEntity = v.InferOutput<typeof LegalEntitySchema>

export const LegalEntityAssociationCreateRequestSchema = v.object({
  child_legal_entity: v.optional(
    v.pipe(ChildLegalEntityCreateSchema, v.description('The child legal entity.')),
  ),
  child_legal_entity_id: v.optional(
    v.pipe(v.string(), v.description('The ID of the child legal entity.')),
  ),
  ownership_percentage: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description("The child entity's ownership percentage iff they are a beneficial owner."),
    ),
  ),
  parent_legal_entity_id: v.pipe(
    v.string(),
    v.description('The ID of the parent legal entity. This must be a business legal entity.'),
  ),
  relationship_types: v.array(
    v.pipe(
      v.picklist(['authorized_signer', 'beneficial_owner', 'control_person']),
      v.description(
        'A list of relationship types for how the child entity relates to parent entity.',
      ),
    ),
  ),
  title: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The job title of the child entity at the parent entity.'),
    ),
  ),
})

export type LegalEntityAssociationCreateRequest = v.InferOutput<
  typeof LegalEntityAssociationCreateRequestSchema
>

export const LegalEntityUpdateRequestSchema = v.partial(
  v.object({
    addresses: v.pipe(
      v.array(LegalEntityAddressCreateRequestSchema),
      v.description('A list of addresses for the entity.'),
    ),
    bank_settings: v.nullable(LegalEntityBankSettingSchema),
    business_description: v.pipe(
      v.nullable(v.string()),
      v.description('A description of the business.'),
    ),
    business_designation: v.pipe(
      v.nullable(v.picklist(['exempt_financial_institution', 'non_operating_business'])),
      v.description('Legal designation associated with the business.'),
    ),
    business_name: v.pipe(
      v.nullable(v.string()),
      v.description("The business's legal business name."),
    ),
    citizenship_country: v.pipe(
      v.nullable(v.string()),
      v.description('The country of citizenship for an individual.'),
    ),
    country_of_incorporation: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
      ),
      v.metadata({ examples: ['US'] }),
    ),
    date_formed: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("A business's formation date (YYYY-MM-DD)."),
    ),
    date_of_birth: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("An individual's date of birth (YYYY-MM-DD)."),
    ),
    doing_business_as_names: v.array(
      v.pipe(
        v.string(),
        v.description(
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        ),
      ),
    ),
    email: v.pipe(v.nullable(v.string()), v.description("The entity's primary email.")),
    expected_activity_volume: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Monthly expected transaction volume in USD.'),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
    first_name: v.pipe(v.nullable(v.string()), v.description("An individual's first name.")),
    identifications: v.pipe(
      v.array(IdentificationCreateRequestSchema),
      v.description('A list of identifications for the legal entity.'),
    ),
    industry_classifications: v.pipe(
      v.array(LegalEntityIndustryClassificationSchema),
      v.description('A list of industry classifications for the legal entity.'),
    ),
    intended_use: v.pipe(
      v.nullable(v.string()),
      v.description('A description of the intended use of the legal entity.'),
    ),
    last_name: v.pipe(v.nullable(v.string()), v.description("An individual's last name.")),
    legal_structure: v.pipe(
      v.nullable(
        v.picklist([
          'corporation',
          'llc',
          'non_profit',
          'partnership',
          'sole_proprietorship',
          'trust',
        ]),
      ),
      v.description("The business's legal structure."),
    ),
    listed_exchange: v.pipe(
      v.nullable(v.string()),
      v.description('ISO 10383 market identifier code.'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    middle_name: v.pipe(v.nullable(v.string()), v.description("An individual's middle name.")),
    operating_jurisdictions: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      ),
      v.metadata({ examples: [['US', 'CA']] }),
    ),
    phone_numbers: v.array(
      v.pipe(
        v.partial(
          v.object({
            phone_number: v.pipe(
              v.string(),
              v.description(
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              ),
            ),
          }),
        ),
        v.description('A list of phone numbers in E.164 format.'),
      ),
    ),
    politically_exposed_person: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the individual is a politically exposed person.'),
    ),
    preferred_name: v.pipe(
      v.nullable(v.string()),
      v.description("An individual's preferred name."),
    ),
    prefix: v.pipe(v.nullable(v.string()), v.description("An individual's prefix.")),
    primary_social_media_sites: v.pipe(
      v.array(v.string()),
      v.description("A list of the entity's primary social media URLs."),
    ),
    regulators: v.pipe(
      v.nullable(v.array(LegalEntityRegulatorSchema)),
      v.description('Array of regulatory bodies overseeing this institution.'),
    ),
    risk_rating: v.pipe(
      v.nullable(v.picklist(['low', 'medium', 'high'])),
      v.description('The risk rating of the legal entity. One of low, medium, high.'),
    ),
    service_provider_legal_entity_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The UUID of the parent legal entity in the service provider tree.'),
    ),
    status: v.pipe(
      v.literal('pending'),
      v.description(
        'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
      ),
    ),
    suffix: v.pipe(v.nullable(v.string()), v.description("An individual's suffix.")),
    terms_of_use: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            accepted_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              ),
            ),
            ip_address: v.pipe(
              v.string(),
              v.description(
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              ),
            ),
          }),
        ),
      ),
      v.description('Acceptance of terms of use by the legal entity.'),
    ),
    third_party_verification: v.pipe(
      v.nullable(ThirdPartyVerificationSchema),
      v.description('Deprecated. Use `third_party_verifications` instead.'),
      v.metadata({ deprecated: true }),
    ),
    third_party_verifications: v.pipe(
      v.array(ThirdPartyVerificationSchema),
      v.description('A list of third-party verifications run by external vendors.'),
    ),
    ticker_symbol: v.pipe(
      v.nullable(v.string()),
      v.description('Stock ticker symbol for publicly traded companies.'),
    ),
    wealth_and_employment_details: v.nullable(LegalEntityWealthEmploymentDetailSchema),
    website: v.pipe(v.nullable(v.string()), v.description("The entity's primary website URL.")),
  }),
)

export type LegalEntityUpdateRequest = v.InferOutput<typeof LegalEntityUpdateRequestSchema>

export const LegalEntityUpdateStatusRequestSchema = v.object({
  status: v.pipe(
    v.picklist(['active', 'suspended', 'denied']),
    v.description(
      'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
    ),
  ),
})

export type LegalEntityUpdateStatusRequest = v.InferOutput<
  typeof LegalEntityUpdateStatusRequestSchema
>

export const LineItemSchema = v.pipe(
  v.strictObject({
    accounting: AccountingSchema,
    accounting_category_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
    accounting_ledger_class_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('A free-form description of the line item.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    itemizable_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the payment order or expected payment.'),
    ),
    itemizable_type: v.pipe(
      v.picklist(['ExpectedPayment', 'PaymentOrder']),
      v.description('One of `payment_orders` or `expected_payments`.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 13),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const LineItemUpdateRequestSchema = v.partial(
  v.object({
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  }),
)

export type LineItemUpdateRequest = v.InferOutput<typeof LineItemUpdateRequestSchema>

export const PaymentActionSchema = v.pipe(
  v.strictObject({
    actionable_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the associated actionable object.'),
    ),
    actionable_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The type of the associated actionable object. One of `payment_order`, `expected_payment`.',
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    details: v.pipe(
      v.object({}),
      v.description('The specifc details of the payment action based on type.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    internal_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the internal account associated with the payment action.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    status: v.pipe(
      v.string(),
      v.description(
        'The current status of the payment action. One of `pending`, `processing`, `sent`, `acknowledged`, `cancelled`, or `failed`.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the payment action. Determines the action to be taken.'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 11),
)

export type PaymentAction = v.InferOutput<typeof PaymentActionSchema>

export const PaymentActionCreateRequestSchema = v.object({
  actionable_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Optional. The ID of the associated actionable object.'),
    ),
  ),
  actionable_type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Optional. The type of the associated actionable object. One of `payment_order`, `expected_payment`. Required if `actionable_id` is passed.',
      ),
    ),
  ),
  details: v.optional(
    v.pipe(
      v.object({}),
      v.description('Optional. The specifc details of the payment action based on type.'),
    ),
  ),
  internal_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Optional. The ID of one of your organization's internal accounts. Required if `actionable_id` is not passed.",
      ),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description('Required. The type of the payment action. Determines the action to be taken.'),
  ),
})

export type PaymentActionCreateRequest = v.InferOutput<typeof PaymentActionCreateRequestSchema>

export const PaymentActionUpdateRequestSchema = v.object({
  status: v.pipe(
    v.picklist([
      'pending',
      'processable',
      'processing',
      'sent',
      'acknowledged',
      'failed',
      'cancelled',
    ]),
    v.description(
      'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
    ),
  ),
})

export type PaymentActionUpdateRequest = v.InferOutput<typeof PaymentActionUpdateRequestSchema>

export const PaymentFlowSchema = v.pipe(
  v.partial(
    v.strictObject({
      amount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
        ),
      ),
      client_token: v.pipe(
        v.string(),
        v.description(
          'The client token of the payment flow. This token can be used to embed a payment workflow in your client-side application.',
        ),
      ),
      counterparty_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this counterparty.',
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      currency: v.pipe(v.string(), v.description('The currency of the payment.')),
      direction: v.pipe(
        v.picklist(['credit', 'debit']),
        v.description(
          "Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
        ),
      ),
      due_date: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'The due date for the flow. Can only be passed in when `effective_date_selection_enabled` is `true`.',
        ),
      ),
      effective_date_selection_enabled: v.pipe(
        v.boolean(),
        v.description(
          'When `true`, your end-user can schedule the payment `effective_date` while completing the pre-built UI.',
        ),
      ),
      existing_external_accounts_filter: v.pipe(
        v.nullable(v.literal('verified')),
        v.description(
          'When `verified` and `external_account_collection` is `enabled`, filters the list of external accounts your end-user can select to those with a `verification_status` of `verified`.',
        ),
      ),
      external_account_collection: v.pipe(
        v.picklist(['disabled', 'enabled']),
        v.description(
          'When `enabled`, your end-user can select from an existing external account when completing the flow. When `disabled`, your end-user must add new payment details when completing the flow.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      live_mode: v.pipe(
        v.boolean(),
        v.description(
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
        ),
      ),
      object: v.string(),
      originating_account_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description("The ID of one of your organization's internal accounts."),
      ),
      payment_order_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('If present, the ID of the payment order created using this flow.'),
      ),
      receiving_account_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('If present, the ID of the external account created using this flow.'),
      ),
      selected_effective_date: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        v.description(
          'This field is set after your end-user selects a payment date while completing the pre-built UI. This field is always `null` unless `effective_date_selection_enabled` is `true`.',
        ),
      ),
      status: v.pipe(
        v.picklist(['cancelled', 'completed', 'expired', 'pending']),
        v.description(
          'The current status of the payment flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 17),
  v.check((input) => Object.keys(input).length <= 19),
)

export type PaymentFlow = v.InferOutput<typeof PaymentFlowSchema>

export const PaymentFlowUpdateRequestSchema = v.object({
  status: v.pipe(
    v.literal('cancelled'),
    v.description(
      'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
    ),
  ),
})

export type PaymentFlowUpdateRequest = v.InferOutput<typeof PaymentFlowUpdateRequestSchema>

export const PaymentOrderDocumentCreateRequestSchema = v.object({
  document_type: v.optional(
    v.pipe(v.string(), v.description('A category given to the document, can be `null`.')),
  ),
  documentable_id: v.optional(
    v.pipe(v.string(), v.description('The unique identifier for the associated object.')),
  ),
  documentable_type: v.optional(
    v.picklist([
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
  file: v.file(),
})

export type PaymentOrderDocumentCreateRequest = v.InferOutput<
  typeof PaymentOrderDocumentCreateRequestSchema
>

export const PaymentOrderCreateRequestSchema = v.object({
  accounting: v.optional(AccountingSchema),
  accounting_category_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  accounting_ledger_class_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  amount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    ),
  ),
  charge_bearer: v.optional(
    v.pipe(
      v.nullable(v.picklist(['shared', 'sender', 'receiver'])),
      v.description(
        'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
      ),
    ),
  ),
  currency: v.optional(
    v.pipe(CurrencySchema, v.description('Defaults to the currency of the originating account.')),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('An optional description for internal use.')),
  ),
  direction: v.pipe(
    v.picklist(['credit', 'debit']),
    v.description(
      "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    ),
  ),
  documents: v.optional(
    v.pipe(
      v.array(PaymentOrderDocumentCreateRequestSchema),
      v.description(
        "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
      ),
    ),
  ),
  effective_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      ),
    ),
  ),
  end_to_end_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
      ),
    ),
  ),
  expires_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'RFP payments require an expires_at. This value must be past the effective_date.',
      ),
    ),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('An optional user-defined 180 character unique identifier.'),
    ),
  ),
  fallback_type: v.optional(
    v.pipe(
      v.literal('ach'),
      v.description(
        'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
      ),
    ),
  ),
  foreign_exchange_contract: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      ),
    ),
  ),
  foreign_exchange_indicator: v.optional(
    v.pipe(
      v.nullable(v.picklist(['fixed_to_variable', 'variable_to_fixed'])),
      v.description(
        'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
      ),
    ),
  ),
  ledger_transaction: v.optional(
    v.pipe(
      LedgerTransactionCreateRequestSchema,
      v.description(
        'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
      ),
    ),
  ),
  ledger_transaction_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
      ),
    ),
  ),
  line_items: v.optional(
    v.pipe(
      v.array(LineItemRequestSchema),
      v.description('An array of line items that must sum up to the amount of the payment order.'),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  nsf_protected: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
      ),
    ),
  ),
  originating_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("The ID of one of your organization's internal accounts."),
  ),
  originating_party_address: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            country: v.pipe(
              v.nullable(v.string()),
              v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
            ),
            line1: v.nullable(v.string()),
            line2: v.nullable(v.string()),
            locality: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              ),
            ),
            postal_code: v.pipe(
              v.nullable(v.string()),
              v.description('The postal code of the address.'),
            ),
            region: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
      ),
    ),
  ),
  originating_party_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      ),
    ),
  ),
  originating_secondary_party_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(35))),
      v.description(
        "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      ),
    ),
  ),
  priority: v.optional(
    v.pipe(
      v.picklist(['high', 'normal']),
      v.description(
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      ),
    ),
  ),
  process_after: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      ),
    ),
  ),
  purpose: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      ),
    ),
  ),
  receiving_account: v.optional(
    v.pipe(
      v.partial(
        v.object({
          account_details: v.array(
            v.object({
              account_number: v.string(),
              account_number_type: v.optional(
                v.picklist([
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
          account_type: ExternalAccountTypeSchema,
          contact_details: v.array(ContactDetailCreateRequestSchema),
          external_id: v.pipe(
            v.nullable(v.string()),
            v.description('An optional user-defined 180 character unique identifier.'),
          ),
          ledger_account: v.pipe(
            LedgerAccountCreateRequestSchema,
            v.description(
              'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
            ),
          ),
          metadata: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            ),
            v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
          ),
          name: v.pipe(
            v.nullable(v.string()),
            v.description(
              "A nickname for the external account. This is only for internal usage and won't affect any payments",
            ),
          ),
          party_address: v.pipe(
            AddressRequestSchema,
            v.description('Required if receiving wire payments.'),
          ),
          party_identifier: v.string(),
          party_name: v.pipe(
            v.string(),
            v.description(
              "If this value isn't provided, it will be inherited from the counterparty's name.",
            ),
          ),
          party_type: v.pipe(
            v.nullable(v.picklist(['business', 'individual'])),
            v.description('Either `individual` or `business`.'),
          ),
          plaid_processor_token: v.pipe(
            v.string(),
            v.description(
              "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
            ),
          ),
          routing_details: v.array(
            v.object({
              payment_type: v.optional(
                v.picklist([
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
              routing_number: v.string(),
              routing_number_type: v.picklist([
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
        }),
      ),
      v.description(
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      ),
    ),
  ),
  receiving_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      ),
    ),
  ),
  reconciliation_status: v.optional(
    v.pipe(
      v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
      v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
    ),
  ),
  remittance_information: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      ),
    ),
  ),
  send_remittance_advice: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      ),
    ),
  ),
  statement_descriptor: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      ),
    ),
  ),
  subtype: v.optional(PaymentOrderSubtypeSchema),
  transaction_monitoring_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'A flag that determines whether a payment order should go through transaction monitoring.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  type: PaymentOrderTypeSchema,
  ultimate_originating_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      ),
    ),
  ),
  ultimate_originating_party_address: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            country: v.pipe(
              v.string(),
              v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
            ),
            line1: v.string(),
            line2: v.string(),
            locality: v.pipe(
              v.string(),
              v.description(
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              ),
            ),
            postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
            region: v.pipe(
              v.string(),
              v.description(
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              ),
            ),
          }),
        ),
      ),
      v.description('Address of the ultimate originator of the payment order.'),
    ),
  ),
  ultimate_originating_party_identifier: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Identifier of the ultimate originator of the payment order.'),
    ),
  ),
  ultimate_originating_party_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Name of the ultimate originator of the payment order.'),
    ),
  ),
  ultimate_receiving_party_identifier: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Identifier of the ultimate funds recipient.')),
  ),
  ultimate_receiving_party_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Name of the ultimate funds recipient.')),
  ),
  vendor_attributes: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      ),
    ),
  ),
})

export type PaymentOrderCreateRequest = v.InferOutput<typeof PaymentOrderCreateRequestSchema>

export const PaymentReferenceObjectSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    reference_number: v.pipe(
      v.string(),
      v.description('The actual reference number assigned by the bank.'),
    ),
    reference_number_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of reference number.'),
    ),
    referenceable_id: v.pipe(
      v.string(),
      v.description(
        'The id of the referenceable to search for. Must be accompanied by the referenceable_type or will return an error.',
      ),
    ),
    referenceable_type: v.pipe(
      v.picklist(['payment_order', 'reversal', 'return', 'incoming_payment_detail', 'transaction']),
      v.description(
        'One of the referenceable types. This must be accompanied by the id of the referenceable or will return an error.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 9),
)

export type PaymentReferenceObject = v.InferOutput<typeof PaymentReferenceObjectSchema>

export const PingResponseSchema = v.pipe(
  v.strictObject({ ping: v.pipe(v.string(), v.metadata({ examples: ['pong'] })) }),
  v.check((input) => Object.keys(input).length >= 1),
)

export type PingResponse = v.InferOutput<typeof PingResponseSchema>

export const ReturnCreateRequestSchema = v.object({
  additional_information: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Some returns may include additional information from the bank. In these cases, this string will be present.',
      ),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description('The return code. For ACH returns, this is the required ACH return code.'),
    ),
  ),
  corrections: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            account_number: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated account number that should replace the one originally used on the outgoing payment.',
              ),
            ),
            company_id: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated company ID that should replace the one originally used on the outgoing payment.',
              ),
            ),
            company_name: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated company name that should replace the one originally used on the outgoing payment.',
              ),
            ),
            individual_identification_number: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated individual identification number that should replace the one originally used on the outgoing payment.',
              ),
            ),
            routing_number: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated routing number that should replace the one originally used on the outgoing payment.',
              ),
            ),
            transaction_code: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The updated account type code that should replace the one originally used on the outgoing payment.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
      ),
    ),
  ),
  data: v.optional(
    v.pipe(
      v.nullable(v.object({})),
      v.description('The raw data from the return file that we get from the bank.'),
    ),
  ),
  date_of_death: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
      ),
    ),
  ),
  ledger_transaction: v.optional(
    v.pipe(
      LedgerTransactionCreateRequestSchema,
      v.description(
        'Specifies a ledger transaction object that will be created with the return. If the ledger transaction cannot be created, then the return creation will fail. The resulting ledger transaction will mirror the status of the return.',
      ),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'An optional description of the reason for the return. This is for internal usage and will not be transmitted to the bank.”',
      ),
    ),
  ),
  reconciliation_status: v.optional(
    v.pipe(
      v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
      v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
    ),
  ),
  returnable_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('The ID of the object being returned or `null`.'),
  ),
  returnable_type: v.pipe(
    v.literal('incoming_payment_detail'),
    v.description(
      'The type of object being returned. Currently, this may only be incoming_payment_detail.',
    ),
  ),
})

export type ReturnCreateRequest = v.InferOutput<typeof ReturnCreateRequestSchema>

export const ReversalSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    internal_account_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the relevant Internal Account.'),
    ),
    ledger_transaction_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the ledger transaction linked to the reversal.'),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
    object: v.string(),
    payment_order_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The ID of the relevant Payment Order.'),
    ),
    reason: v.pipe(
      v.picklist([
        'duplicate',
        'incorrect_amount',
        'incorrect_receiving_account',
        'date_earlier_than_intended',
        'date_later_than_intended',
      ]),
      v.description('The reason for the reversal.'),
    ),
    reconciliation_status: v.pipe(
      v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
      v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
    ),
    status: v.pipe(
      v.picklist(['cancelled', 'completed', 'failed', 'pending', 'processing', 'returned', 'sent']),
      v.description('The current status of the reversal.'),
    ),
    transaction_ids: v.array(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('The ID of the relevant Transaction or `null`.'),
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 13),
)

export type Reversal = v.InferOutput<typeof ReversalSchema>

export const ReversalCreateRequestSchema = v.object({
  ledger_transaction: v.optional(
    v.pipe(
      LedgerTransactionCreateRequestSchema,
      v.description(
        'Specifies a ledger transaction object that will be created with the reversal. If the ledger transaction cannot be created, then the reversal creation will fail. The resulting ledger transaction will mirror the status of the reversal.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
      v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
    ),
  ),
  reason: v.pipe(
    v.picklist([
      'duplicate',
      'incorrect_amount',
      'incorrect_receiving_account',
      'date_earlier_than_intended',
      'date_later_than_intended',
    ]),
    v.description(
      'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
    ),
  ),
})

export type ReversalCreateRequest = v.InferOutput<typeof ReversalCreateRequestSchema>

export const RoutingDetailCreateRequestSchema = v.object({
  payment_type: v.optional(
    v.pipe(
      v.nullable(
        v.picklist([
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
      v.description(
        'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
      ),
    ),
  ),
  routing_number: v.pipe(v.string(), v.description('The routing number of the bank.')),
  routing_number_type: v.pipe(
    v.picklist([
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
    v.description(
      'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
    ),
  ),
})

export type RoutingDetailCreateRequest = v.InferOutput<typeof RoutingDetailCreateRequestSchema>

export const RoutingNumberLookupRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      bank_address: v.pipe(AddressRequestSchema, v.description('The address of the bank.')),
      bank_name: v.pipe(v.string(), v.description('The name of the bank.')),
      routing_number: v.pipe(v.string(), v.description('The routing number of the bank.')),
      routing_number_type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details. In sandbox mode we currently only support `aba` and `swift` with routing numbers '123456789' and 'GRINUST0XXX' respectively.",
        ),
      ),
      sanctions: v.pipe(
        v.any(),
        v.description(
          'An object containing key-value pairs, each with a sanctions list as the key and a boolean value representing whether the bank is on that particular sanctions list. Currently, this includes eu_con, uk_hmt, us_ofac, and un sanctions lists.',
        ),
      ),
      supported_payment_types: v.pipe(
        v.pipe(
          v.array(
            v.picklist([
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
          v.maxLength(25),
        ),
        v.description(
          "An array of payment types that are supported for this routing number. This can include `ach`, `wire`, `rtp`, `sepa`, `bacs`, `au_becs`, and 'fednow' currently.",
        ),
        v.metadata({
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
        }),
      ),
    }),
  ),
  v.check((input) => Object.keys(input).length >= 5),
)

export type RoutingNumberLookupRequest = v.InferOutput<typeof RoutingNumberLookupRequestSchema>

export const StandaloneIdentificationCreateRequestSchema = v.object({
  documents: v.optional(
    v.pipe(
      v.array(
        v.object({
          document_type: v.pipe(
            v.picklist([
              'articles_of_incorporation',
              'certificate_of_good_standing',
              'ein_letter',
              'generic',
              'identification_back',
              'identification_front',
              'proof_of_address',
            ]),
            v.description('A category given to the document, can be `null`.'),
          ),
          file_data: v.pipe(
            v.string(),
            v.description('Base64-encoded file content for the document.'),
          ),
          filename: v.optional(
            v.pipe(v.string(), v.description('The original filename of the document.')),
          ),
        }),
      ),
      v.description('A list of documents to attach to the identification.'),
    ),
  ),
  expiration_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The date when the Identification is no longer considered valid by the issuing authority.',
      ),
    ),
  ),
  id_number: v.pipe(v.string(), v.description('The ID number of identification document.')),
  id_type: v.pipe(
    v.picklist([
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
    ]),
    v.description('The type of ID number.'),
  ),
  issuing_country: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      ),
    ),
  ),
  issuing_region: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The region in which the identifcation was issued.'),
    ),
  ),
  legal_entity_id: v.pipe(
    v.string(),
    v.description('The ID of the Legal Entity the identification belongs to.'),
  ),
})

export type StandaloneIdentificationCreateRequest = v.InferOutput<
  typeof StandaloneIdentificationCreateRequestSchema
>

export const TransactionLineItemSchema = v.pipe(
  v.strictObject({
    amount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
      ),
    ),
    counterparty_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID for the counterparty for this transaction line item.'),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'If no matching object is found, `description` will be a free-form text field describing the line item. This field may contain personally identifiable information (PII) and is not included in API responses by default. Learn more about changing your settings at https://docs.moderntreasury.com/reference/personally-identifiable-information.',
      ),
    ),
    discarded_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    expected_payment_id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID of the reconciled Expected Payment, otherwise `null`.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment, or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    reconcilable: v.pipe(
      v.boolean(),
      v.description(
        'Describes whether this line item should be counted towards the corresponding transaction’s reconciliation.',
      ),
    ),
    reconciliation_group_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The ID of the reconciliation group this line item belongs to, otherwise `null`.',
      ),
    ),
    transactable_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'If a matching object exists in Modern Treasury, the ID will be populated here, otherwise `null`.',
      ),
    ),
    transactable_type: v.pipe(
      v.nullable(
        v.picklist([
          'incoming_payment_detail',
          'payment_order',
          'payment_order_attempt',
          'return',
          'reversal',
        ]),
      ),
      v.description(
        'If a matching object exists in Modern Treasury, the type will be populated here, otherwise `null`.',
      ),
    ),
    transaction_id: v.pipe(v.string(), v.description('The ID of the parent transaction.')),
    type: v.pipe(
      v.picklist(['originating', 'receiving']),
      v.description(
        'Indicates whether the line item is `originating` or `receiving` (see https://www.moderntreasury.com/journal/beginners-guide-to-ach for more).',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 16),
)

export type TransactionLineItem = v.InferOutput<typeof TransactionLineItemSchema>

export const TransactionLineItemCreateRequestSchema = v.object({
  amount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
    ),
  ),
  expected_payment_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the reconciled Expected Payment, otherwise `null`.'),
  ),
  transaction_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the parent transaction.'),
  ),
})

export type TransactionLineItemCreateRequest = v.InferOutput<
  typeof TransactionLineItemCreateRequestSchema
>

export const VirtualAccountCreateRequestSchema = v.object({
  account_details: v.optional(
    v.pipe(
      v.array(AccountDetailCreateRequestSchema),
      v.description('An array of account detail objects.'),
    ),
  ),
  counterparty_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the counterparty that the virtual account belongs to.'),
    ),
  ),
  credit_ledger_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of a credit normal ledger account. When money leaves the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
      ),
    ),
  ),
  debit_ledger_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('An optional description for internal use.')),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A user-defined identifier for the virtual account.'),
    ),
  ),
  internal_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the internal account that this virtual account is associated with.'),
  ),
  ledger_account: v.optional(
    v.pipe(
      LedgerAccountCreateRequestSchema,
      v.description(
        'Specifies a ledger account object that will be created with the virtual account. The resulting ledger account is linked to the virtual account for auto-ledgering IPDs.',
      ),
    ),
  ),
  ledger_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The ledger account that you'd like to link to the virtual account."),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description('The name of the virtual account.')),
  party_address: v.optional(
    v.pipe(
      AddressRequestSchema,
      v.description(
        "The address of the owner of the virtual account. When absent, the internal account's party address is used.",
      ),
    ),
  ),
  routing_details: v.optional(
    v.pipe(
      v.array(RoutingDetailCreateRequestSchema),
      v.description('An array of routing detail objects.'),
    ),
  ),
  virtual_account_setting_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the virtual account setting used to allocate this virtual account.'),
    ),
  ),
})

export type VirtualAccountCreateRequest = v.InferOutput<typeof VirtualAccountCreateRequestSchema>

export const VirtualAccountSettingSchema = v.pipe(
  v.strictObject({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    external_id: v.pipe(
      v.nullable(v.string()),
      v.description('A user-defined identifier for the virtual account setting.'),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    live_mode: v.pipe(
      v.boolean(),
      v.description(
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      ),
    ),
    object: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.check((input) => Object.keys(input).length >= 6),
)

export type VirtualAccountSetting = v.InferOutput<typeof VirtualAccountSettingSchema>

export const VirtualAccountSettingCreateRequestSchema = v.object({
  allocation_identifier: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The prefix, suffix, or bank-assigned identifier for the virtual account numbers.',
      ),
    ),
  ),
  allocation_length: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The total length of generated virtual account numbers.'),
    ),
  ),
  allocation_range_end: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The inclusive end of the virtual account number range.'),
    ),
  ),
  allocation_range_start: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The inclusive start of the virtual account number range.'),
    ),
  ),
  allocation_type: v.pipe(
    v.string(),
    v.description('The method used to allocate virtual account numbers.'),
  ),
  external_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A user-defined identifier for the virtual account setting.'),
    ),
  ),
  generated_allocation_identifier_length: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The length of a generated virtual account setting prefix.'),
    ),
  ),
  internal_account_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the internal account for the virtual account setting.'),
  ),
})

export type VirtualAccountSettingCreateRequest = v.InferOutput<
  typeof VirtualAccountSettingCreateRequestSchema
>

export const VirtualAccountUpdateRequestSchema = v.partial(
  v.object({
    counterparty_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The ledger account that you'd like to link to the virtual account."),
    ),
    metadata: v.record(v.string(), v.string()),
    name: v.nullable(v.string()),
    party_address: v.pipe(
      v.nullable(AddressRequestSchema),
      v.description(
        "The address of the owner of the virtual account. Omit to leave it unchanged; pass `null` to clear it, after which the internal account's party address is used.",
      ),
    ),
  }),
)

export type VirtualAccountUpdateRequest = v.InferOutput<typeof VirtualAccountUpdateRequestSchema>

export const BulkIdParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const BulkNameParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const MetadataQueryParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
    const out = Object.entries(input).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
      const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
      return name === undefined ? acc : { ...acc, [name]: value }
    }, {})
    return Object.keys(out).length > 0 ? out : input
  }),
  v.record(v.string(), v.string()),
)

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiAccountCollectionFlowsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      client_token: v.string(),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      external_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.string(),
    }),
  ),
  response: v.array(AccountCollectionFlowSchema),
})

export const postApiAccountCollectionFlowsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: AccountCollectionFlowCreateRequestSchema,
  response: AccountCollectionFlowSchema,
})

export const getApiAccountCollectionFlowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  response: AccountCollectionFlowSchema,
})

export const patchApiAccountCollectionFlowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: AccountCollectionFlowUpdateRequestSchema,
  response: AccountCollectionFlowSchema,
})

export const getApiBulkRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      action_type: v.picklist(['create', 'update', 'delete']),
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      resource_type: v.picklist([
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
      ]),
      status: v.picklist(['pending', 'processing', 'completed']),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(BulkRequestSchema),
})

export const postApiBulkRequestsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: BulkRequestCreateRequestSchema,
  response: BulkRequestSchema,
})

export const getApiBulkRequestsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BulkRequestSchema,
})

export const getApiBulkResultsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      entity_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      entity_type: v.picklist([
        'payment_order',
        'ledger_account',
        'ledger_transaction',
        'expected_payment',
        'transaction',
        'transaction_line_item',
        'bulk_error',
      ]),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      request_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      request_type: v.literal('bulk_request'),
      status: v.picklist(['pending', 'successful', 'failed']),
    }),
  ),
  response: v.array(BulkResultSchema),
})

export const getApiBulkResultsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BulkResultSchema,
})

export const getApiCasesHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.picklist(['open', 'resolved']),
      subject_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      subject_type: v.literal('legal_entity'),
    }),
  ),
  response: v.array(CaseSchema),
})

export const getApiCasesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CaseSchema,
})

export const getApiConnectionLegalEntitiesHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      connection_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      legal_entity_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.picklist(['completed', 'denied', 'failed', 'processing', 'suspended']),
    }),
  ),
  response: v.array(ConnectionLegalEntitySchema),
})

export const postApiConnectionLegalEntitiesHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: ConnectionLegalEntityCreateRequestSchema,
  response: ConnectionLegalEntitySchema,
})

export const getApiConnectionLegalEntitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  response: ConnectionLegalEntitySchema,
})

export const patchApiConnectionLegalEntitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ConnectionLegalEntityUpdateRequestSchema,
  response: ConnectionLegalEntitySchema,
})

export const getApiConnectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      entity: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      vendor_customer_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.array(ConnectionSchema),
})

export const getApiCounterpartiesHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      created_at_lower_bound: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_at_upper_bound: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      email: v.pipe(v.string(), v.email()),
      external_id: v.string(),
      legal_entity_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(CounterpartySchema),
})

export const postApiCounterpartiesHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: CounterpartyCreateRequestSchema,
  response: CounterpartySchema,
})

export const getApiCounterpartiesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CounterpartySchema,
})

export const deleteApiCounterpartiesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchApiCounterpartiesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CounterpartyUpdateRequestSchema,
  response: CounterpartySchema,
})

export const postApiCounterpartiesIdCollectAccountHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: CounterpartyCollectAccountRequestSchema,
  response: CounterpartyCollectAccountResponseSchema,
})

export const getApiDocumentsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      documentable_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      documentable_type: v.picklist([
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
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(DocumentSchema),
})

export const postApiDocumentsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  form: DocumentCreateRequestSchema,
  response: DocumentSchema,
})

export const getApiDocumentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DocumentSchema,
})

export const getApiDocumentsIdDownloadHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiEmbeddableFlowsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.string(),
      template: v.picklist(['legal_entity_onboarding', 'account_collection', 'payment']),
    }),
  ),
  response: v.array(EmbeddableFlowSchema),
})

export const postApiEmbeddableFlowsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: EmbeddableFlowCreateRequestSchema,
  response: EmbeddableFlowSchema,
})

export const getApiEmbeddableFlowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  response: EmbeddableFlowSchema,
})

export const patchApiEmbeddableFlowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: EmbeddableFlowUpdateRequestSchema,
  response: EmbeddableFlowSchema,
})

export const getApiEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      entity_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      event_name: v.string(),
      event_time_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      event_time_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      resource: v.string(),
    }),
  ),
  response: v.array(EventSchema),
})

export const getApiEventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: EventSchema,
})

export const getApiExpectedPaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      created_at_lower_bound: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_at_upper_bound: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      direction: v.picklist(['credit', 'debit']),
      external_id: v.string(),
      internal_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.picklist(['archived', 'partially_reconciled', 'reconciled', 'unreconciled']),
      type: v.picklist([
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
      updated_at_lower_bound: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at_upper_bound: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(ExpectedPaymentSchema),
})

export const postApiExpectedPaymentsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: ExpectedPaymentCreateRequestSchema,
  response: ExpectedPaymentSchema,
})

export const getApiExpectedPaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ExpectedPaymentSchema,
})

export const deleteApiExpectedPaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ExpectedPaymentSchema,
})

export const patchApiExpectedPaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ExpectedPaymentUpdateRequestSchema,
  response: ExpectedPaymentSchema,
})

export const getApiExternalAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      external_id: v.string(),
      party_name: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(ExternalAccountSchema),
})

export const postApiExternalAccountsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: ExternalAccountCreateRequestSchema,
  response: ExternalAccountSchema,
})

export const getApiExternalAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ExternalAccountSchema,
})

export const deleteApiExternalAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchApiExternalAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ExternalAccountUpdateRequestSchema,
  response: ExternalAccountSchema,
})

export const postApiExternalAccountsIdCompleteVerificationHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: ExternalAccountCompleteVerificationRequestSchema,
  response: ExternalAccountSchema,
})

export const postApiExternalAccountsIdVerifyHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: ExternalAccountVerifyRequestSchema,
  response: v.union([ExternalAccountSchema, ExternalAccountVerificationAttemptSchema]),
})

export const getApiForeignExchangeQuotesHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      base_currency: v.string(),
      effective_at_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      effective_at_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      expires_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      internal_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      target_currency: v.string(),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(ForeignExchangeQuoteSchema),
})

export const postApiForeignExchangeQuotesHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: ForeignExchangeQuoteCreateRequestSchema,
  response: ForeignExchangeQuoteSchema,
})

export const getApiForeignExchangeQuotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ForeignExchangeQuoteSchema,
})

export const getApiHoldsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.nullable(v.picklist(['active', 'resolved'])),
      target_id: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      target_type: v.nullable(v.literal('payment_order')),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(HoldSchema),
})

export const postApiHoldsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: v.object({
    metadata: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Additional metadata for the hold'),
      ),
    ),
    reason: v.optional(v.pipe(v.nullable(v.string()), v.description('The reason for the hold'))),
    status: v.pipe(v.literal('active'), v.description('The status of the hold')),
    target_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the target to hold'),
    ),
    target_type: v.pipe(v.literal('payment_order'), v.description('The type of target to hold')),
  }),
  response: HoldSchema,
})

export const getApiHoldsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: HoldSchema,
})

export const patchApiHoldsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    resolution: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The resolution of the hold')),
    ),
    status: v.pipe(v.literal('resolved'), v.description('The new status of the hold')),
  }),
  response: HoldSchema,
})

export const postApiIdentificationsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: StandaloneIdentificationCreateRequestSchema,
  response: IdentificationSchema,
})

export const getApiIdentificationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IdentificationSchema,
})

export const patchApiIdentificationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: IdentificationUpdateRequestSchema,
  response: IdentificationSchema,
})

export const getApiIncomingPaymentDetailsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      as_of_date_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      as_of_date_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      direction: v.picklist(['credit', 'debit']),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.picklist(['completed', 'failed', 'held', 'pending', 'returned']),
      subtype: v.string(),
      type: v.picklist([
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
      virtual_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(IncomingPaymentDetailSchema),
})

export const getApiIncomingPaymentDetailsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: IncomingPaymentDetailSchema,
})

export const patchApiIncomingPaymentDetailsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: IncomingPaymentDetailUpdateRequestSchema,
  response: IncomingPaymentDetailSchema,
})

export const getApiInternalAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      currency: CurrencySchema,
      external_id: v.string(),
      legal_entity_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      payment_direction: v.picklist(['credit', 'debit']),
      payment_type: v.picklist([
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
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.picklist([
        'active',
        'pending_activation',
        'suspended',
        'pending_closure',
        'closed',
      ]),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(InternalAccountSchema),
})

export const postApiInternalAccountsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: InternalAccountCreateRequestSchema,
  response: InternalAccountSchema,
})

export const getApiInternalAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InternalAccountSchema,
})

export const patchApiInternalAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: InternalAccountUpdateRequestSchema,
  response: InternalAccountSchema,
})

export const postApiInternalAccountsIdRequestClosureHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InternalAccountSchema,
})

export const patchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdHandler = defineHandler({
  param: v.object({ id: v.string(), internal_account_id: v.string() }),
  json: AccountCapabilityUpdateRequestSchema,
  response: AccountCapabilitySchema,
})

export const getApiInternalAccountsInternalAccountIdBalanceReportsHandler = defineHandler({
  param: v.object({
    internal_account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      as_of_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      balance_report_type: v.picklist(['intraday', 'other', 'previous_day', 'real_time']),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(BalanceReportSchema),
})

export const postApiInternalAccountsInternalAccountIdBalanceReportsHandler = defineHandler({
  param: v.object({
    internal_account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: BalanceReportCreateRequestSchema,
  response: BalanceReportSchema,
})

export const getApiInternalAccountsInternalAccountIdBalanceReportsIdHandler = defineHandler({
  param: v.object({
    id: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.literal('latest'),
    ]),
    internal_account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: BalanceReportSchema,
})

export const deleteApiInternalAccountsInternalAccountIdBalanceReportsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    internal_account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiInvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      created_at_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_at_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      due_date_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      due_date_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      expected_payment_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      number: v.string(),
      originating_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      payment_order_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.picklist([
        'draft',
        'paid',
        'partially_paid',
        'payment_pending',
        'unpaid',
        'voided',
      ]),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(InvoiceSchema),
})

export const postApiInvoicesHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: InvoiceCreateRequestSchema,
  response: InvoiceSchema,
})

export const getApiInvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InvoiceSchema,
})

export const patchApiInvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: InvoiceUpdateRequestSchema,
  response: InvoiceSchema,
})

export const putApiInvoicesIdPaymentOrdersPaymentOrderIdHandler = defineHandler({
  param: v.object({ id: v.string(), payment_order_id: v.string() }),
})

export const getApiInvoicesInvoiceIdInvoiceLineItemsHandler = defineHandler({
  param: v.object({
    invoice_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(InvoiceLineItemSchema),
})

export const postApiInvoicesInvoiceIdInvoiceLineItemsHandler = defineHandler({
  param: v.object({
    invoice_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: InvoiceLineItemCreateRequestSchema,
  response: InvoiceLineItemSchema,
})

export const getApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InvoiceLineItemSchema,
})

export const deleteApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: InvoiceLineItemSchema,
})

export const patchApiInvoicesInvoiceIdInvoiceLineItemsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    invoice_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: InvoiceLineItemUpdateRequestSchema,
  response: InvoiceLineItemSchema,
})

export const getApiJournalEntriesHandler = defineHandler({
  query: v.object({
    journal_report_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const getApiJournalEntriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiJournalReportsHandler = defineHandler({
  query: v.partial(v.object({ status: v.picklist(['draft', 'published', 'ready']) })),
})

export const getApiJournalReportsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchApiJournalReportsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(v.object({ metadata: v.object({}), status: v.string() })),
})

export const getApiJournalSourcesHandler = defineHandler({
  query: v.partial(
    v.object({
      journal_entry_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      journal_report_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      source_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      source_type: v.string(),
    }),
  ),
})

export const getApiJournalSourcesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiLedgerAccountBalanceMonitorsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      ledger_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'id[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(LedgerAccountBalanceMonitorSchema),
})

export const postApiLedgerAccountBalanceMonitorsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: LedgerAccountBalanceMonitorCreateRequestSchema,
  response: LedgerAccountBalanceMonitorSchema,
})

export const getApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LedgerAccountBalanceMonitorSchema,
})

export const deleteApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LedgerAccountBalanceMonitorSchema,
})

export const patchApiLedgerAccountBalanceMonitorsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: LedgerAccountBalanceMonitorUpdateRequestSchema,
  response: LedgerAccountBalanceMonitorSchema,
})

export const getApiLedgerAccountCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      balances: v.partial(
        v.strictObject({
          effective_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      currency: v.string(),
      external_id: v.string(),
      ledger_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      parent_ledger_account_category_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'id[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'name[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(LedgerAccountCategorySchema),
})

export const postApiLedgerAccountCategoriesHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: LedgerAccountCategoryCreateRequestSchema,
  response: LedgerAccountCategorySchema,
})

export const getApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      balances: v.partial(
        v.strictObject({
          as_of_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          effective_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    }),
  ),
  response: LedgerAccountCategorySchema,
})

export const deleteApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LedgerAccountCategorySchema,
})

export const patchApiLedgerAccountCategoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: LedgerAccountCategoryUpdateRequestSchema,
  response: LedgerAccountCategorySchema,
})

export const putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler =
  defineHandler({
    param: v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      sub_category_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  })

export const deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler =
  defineHandler({
    param: v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      sub_category_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  })

export const putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ledger_account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler = defineHandler(
  {
    param: v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  },
)

export const getApiLedgerAccountSettlementsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      created_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ledger_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_transaction_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      settled_ledger_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settlement_entry_direction: v.string(),
      updated_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'id[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(LedgerAccountSettlementSchema),
})

export const postApiLedgerAccountSettlementsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: LedgerAccountSettlementCreateRequestSchema,
  response: LedgerAccountSettlementSchema,
})

export const getApiLedgerAccountSettlementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LedgerAccountSettlementSchema,
})

export const patchApiLedgerAccountSettlementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: LedgerAccountSettlementUpdateRequestSchema,
  response: LedgerAccountSettlementSchema,
})

export const deleteApiLedgerAccountSettlementsIdLedgerEntriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: LedgerAccountSettlementEntriesDeleteRequestSchema,
})

export const patchApiLedgerAccountSettlementsIdLedgerEntriesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: LedgerAccountSettlementEntriesPatchRequestSchema,
})

export const postApiLedgerAccountStatementsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: LedgerAccountStatementCreateRequestSchema,
  response: LedgerAccountStatementSchema,
})

export const getApiLedgerAccountStatementsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LedgerAccountStatementSchema,
})

export const getApiLedgerAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      available_balance_amount: v.partial(
        v.strictObject({
          eq: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          not_eq: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
      balances: v.partial(
        v.strictObject({
          as_of_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          effective_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          effective_at_lower_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          effective_at_upper_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      created_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      currency: v.string(),
      external_id: v.string(),
      ledger_account_category_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      normal_balance: v.picklist(['credit', 'debit']),
      pending_balance_amount: v.partial(
        v.strictObject({
          eq: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          not_eq: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      posted_balance_amount: v.partial(
        v.strictObject({
          eq: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          not_eq: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
      updated_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'id[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'name[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(LedgerAccountSchema),
})

export const postApiLedgerAccountsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: LedgerAccountCreateRequestSchema,
  response: LedgerAccountSchema,
})

export const getApiLedgerAccountsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      balances: v.partial(
        v.strictObject({
          as_of_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          as_of_lock_version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          effective_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          effective_at_lower_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          effective_at_upper_bound: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    }),
  ),
  response: LedgerAccountSchema,
})

export const deleteApiLedgerAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LedgerAccountSchema,
})

export const patchApiLedgerAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: LedgerAccountUpdateRequestSchema,
  response: LedgerAccountSchema,
})

export const getApiLedgerEntriesHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      amount: v.partial(
        v.object({
          eq: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
      as_of_lock_version: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      direction: v.picklist(['credit', 'debit']),
      effective_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      effective_date: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ledger_account_category_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_account_lock_version: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ledger_account_payout_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_account_settlement_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_account_statement_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_transaction_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      order_by: v.partial(
        v.strictObject({
          created_at: v.picklist(['asc', 'desc']),
          effective_at: v.picklist(['asc', 'desc']),
        }),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      show_balances: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      show_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      status: v.picklist(['pending', 'posted', 'archived']),
      'status[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['pending', 'posted', 'archived'])),
      ),
      updated_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'id[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(LedgerEntrySchema),
})

export const getApiLedgerEntriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      show_balances: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: LedgerEntrySchema,
})

export const patchApiLedgerEntriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: LedgerEntryUpdateRequestSchema,
  response: LedgerEntrySchema,
})

export const getApiLedgerTransactionVersionsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      created_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ledger_account_statement_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_transaction_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      version: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  response: v.array(LedgerTransactionVersionSchema),
})

export const getApiLedgerTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      amount: v.partial(
        v.object({
          eq: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          gte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lt: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          lte: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
      effective_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      effective_date: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      external_id: v.string(),
      ledger_account_category_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_account_settlement_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledger_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledgerable_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ledgerable_type: v.picklist([
        'expected_payment',
        'incoming_payment_detail',
        'payment_order',
        'return',
        'reversal',
      ]),
      order_by: v.partial(
        v.strictObject({
          created_at: v.picklist(['asc', 'desc']),
          effective_at: v.picklist(['asc', 'desc']),
        }),
      ),
      partially_posts_ledger_transaction_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      posted_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      reverses_ledger_transaction_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.union([
        v.picklist(['pending', 'posted', 'archived']),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['pending', 'posted', 'archived'])),
        ),
      ]),
      updated_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'id[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(LedgerTransactionSchema),
})

export const postApiLedgerTransactionsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: LedgerTransactionCreateRequestSchema,
  response: LedgerTransactionSchema,
})

export const getApiLedgerTransactionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LedgerTransactionSchema,
})

export const patchApiLedgerTransactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: LedgerTransactionUpdateRequestSchema,
  response: LedgerTransactionSchema,
})

export const postApiLedgerTransactionsIdPartialPostHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: LedgerTransactionPartialPostCreateRequestSchema,
  response: LedgerTransactionSchema,
})

export const postApiLedgerTransactionsIdReversalHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: LedgerTransactionReversalCreateRequestSchema,
  response: LedgerTransactionSchema,
})

export const getApiLedgerTransactionsIdVersionsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      created_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      version: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'id[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(LedgerTransactionVersionSchema),
})

export const getApiLedgersHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      updated_at: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'id[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(LedgerSchema),
})

export const postApiLedgersHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: LedgerCreateRequestSchema,
  response: LedgerSchema,
})

export const getApiLedgersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LedgerSchema,
})

export const deleteApiLedgersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: LedgerSchema,
})

export const patchApiLedgersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: LedgerUpdateRequestSchema,
  response: LedgerSchema,
})

export const getApiLegalEntitiesHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      external_id: v.string(),
      legal_entity_type: v.picklist(['business', 'individual']),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      show_deleted: v.string(),
      status: v.picklist(['pending', 'draft', 'active', 'suspended', 'denied']),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(LegalEntitySchema),
})

export const postApiLegalEntitiesHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: LegalEntityCreateRequestSchema,
  response: LegalEntitySchema,
})

export const getApiLegalEntitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  response: LegalEntitySchema,
})

export const patchApiLegalEntitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: LegalEntityUpdateRequestSchema,
  response: LegalEntitySchema,
})

export const postApiLegalEntityAssociationsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: LegalEntityAssociationCreateRequestSchema,
  response: LegalEntityAssociationSchema,
})

export const deleteApiLegalEntityAssociationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LegalEntityAssociationSchema,
})

export const getApiPaymentActionsHandler = defineHandler({
  query: v.partial(
    v.object({
      actionable_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      actionable_type: v.string(),
      after_cursor: v.nullable(v.string()),
      created_at: v.partial(
        v.object({
          eq: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          gt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          gte: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          lt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          lte: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      internal_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.picklist([
        'pending',
        'processable',
        'processing',
        'sent',
        'acknowledged',
        'failed',
        'cancelled',
      ]),
      type: v.picklist(['void', 'stop', 'issue']),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(PaymentActionSchema),
})

export const postApiPaymentActionsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: PaymentActionCreateRequestSchema,
  response: PaymentActionSchema,
})

export const getApiPaymentActionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PaymentActionSchema,
})

export const patchApiPaymentActionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: PaymentActionUpdateRequestSchema,
  response: PaymentActionSchema,
})

export const getApiPaymentFlowsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      client_token: v.string(),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      originating_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      payment_order_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      receiving_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.string(),
    }),
  ),
  response: v.array(PaymentFlowSchema),
})

export const postApiPaymentFlowsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: PaymentFlowCreateRequestSchema,
  response: PaymentFlowSchema,
})

export const getApiPaymentFlowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  response: PaymentFlowSchema,
})

export const patchApiPaymentFlowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: PaymentFlowUpdateRequestSchema,
  response: PaymentFlowSchema,
})

export const getApiPaymentOrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      created_at_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      created_at_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      direction: v.picklist(['credit', 'debit']),
      effective_date_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      effective_date_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      external_id: v.string(),
      originating_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      priority: v.picklist(['high', 'normal']),
      process_after_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      process_after_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      reference_number: v.string(),
      status: v.picklist([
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
      transaction_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: v.picklist([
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
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(PaymentOrderSchema),
})

export const postApiPaymentOrdersHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  form: v.object({
    accounting: v.optional(AccountingSchema),
    accounting_category_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    accounting_ledger_class_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    amount: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.description(
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
      ),
    ),
    charge_bearer: v.optional(
      v.pipe(
        v.nullable(v.picklist(['shared', 'sender', 'receiver'])),
        v.description(
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        ),
      ),
    ),
    currency: v.optional(
      v.pipe(CurrencySchema, v.description('Defaults to the currency of the originating account.')),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional description for internal use.')),
    ),
    direction: v.pipe(
      v.picklist(['credit', 'debit']),
      v.description(
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      ),
    ),
    documents: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PaymentOrderDocumentCreateRequestSchema),
        ),
        v.description(
          "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
        ),
      ),
    ),
    effective_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
        ),
      ),
    ),
    end_to_end_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
        ),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'RFP payments require an expires_at. This value must be past the effective_date.',
        ),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional user-defined 180 character unique identifier.'),
      ),
    ),
    fallback_type: v.optional(
      v.pipe(
        v.literal('ach'),
        v.description(
          'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
        ),
      ),
    ),
    foreign_exchange_contract: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
        ),
      ),
    ),
    foreign_exchange_indicator: v.optional(
      v.pipe(
        v.nullable(v.picklist(['fixed_to_variable', 'variable_to_fixed'])),
        v.description(
          'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        ),
      ),
    ),
    ledger_transaction: v.optional(
      v.pipe(
        v.object({
          description: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('An optional description for internal use.'),
            ),
          ),
          effective_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
              ),
            ),
          ),
          effective_date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description(
                'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
              ),
            ),
          ),
          external_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
              ),
            ),
          ),
          ledger_entries: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.object({
                    amount: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
                        ),
                      ),
                    ),
                    amount_string: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
                        ),
                      ),
                    ),
                    available_balance_amount: v.optional(
                      v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.record(
                              v.string(),
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        v.description(
                          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                        ),
                      ),
                    ),
                    direction: v.pipe(
                      v.picklist(['credit', 'debit']),
                      v.description(
                        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
                      ),
                    ),
                    effective_at: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
                        ),
                      ),
                    ),
                    ledger_account_id: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description(
                        'The ledger account that this ledger entry is associated with.',
                      ),
                    ),
                    lock_version: v.optional(
                      v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                        v.description(
                          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
                        ),
                      ),
                    ),
                    metadata: v.optional(
                      v.pipe(
                        v.record(v.string(), v.string()),
                        v.description(
                          'Additional data represented as key-value pairs. Both the key and value must be strings.',
                        ),
                        v.metadata({
                          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                        }),
                      ),
                    ),
                    pending_balance_amount: v.optional(
                      v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.record(
                              v.string(),
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        v.description(
                          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                        ),
                      ),
                    ),
                    posted_balance_amount: v.optional(
                      v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.record(
                              v.string(),
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        v.description(
                          'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
                        ),
                      ),
                    ),
                    show_resulting_ledger_account_balances: v.optional(
                      v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          ),
                        ),
                        v.description(
                          'If true, response will include the balance of the associated ledger account for the entry.',
                        ),
                      ),
                    ),
                  }),
                  v.description('At least one of "amount" or "amount_string" is required.'),
                ),
              ),
            ),
            v.description('An array of ledger entry objects.'),
          ),
          ledgerable_id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
              ),
            ),
          ),
          ledgerable_type: v.optional(
            v.pipe(
              v.picklist([
                'expected_payment',
                'incoming_payment_detail',
                'payment_order',
                'return',
                'reversal',
              ]),
              v.description(
                'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
              ),
            ),
          ),
          metadata: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              ),
              v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
            ),
          ),
          status: v.optional(
            v.pipe(
              v.picklist(['archived', 'pending', 'posted']),
              v.description('To post a ledger transaction at creation, use `posted`.'),
            ),
          ),
        }),
        v.description(
          'Specifies a ledger transaction object that will be created with the payment order. If the ledger transaction cannot be created, then the payment order creation will fail. The resulting ledger transaction will mirror the status of the payment order.',
        ),
      ),
    ),
    ledger_transaction_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
        ),
      ),
    ),
    line_items: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              accounting_category_id: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
                  ),
                ),
              ),
              amount: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description(
                  "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
                ),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('A free-form description of the line item.'),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  ),
                  v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
                ),
              ),
            }),
          ),
        ),
        v.description(
          'An array of line items that must sum up to the amount of the payment order.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        ),
        v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
      ),
    ),
    nsf_protected: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
        ),
      ),
    ),
    originating_account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("The ID of one of your organization's internal accounts."),
    ),
    originating_party_address: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.partial(
              v.object({
                country: v.pipe(
                  v.nullable(v.string()),
                  v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
                ),
                line1: v.nullable(v.string()),
                line2: v.nullable(v.string()),
                locality: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  ),
                ),
                postal_code: v.pipe(
                  v.nullable(v.string()),
                  v.description('The postal code of the address.'),
                ),
                region: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  ),
                ),
              }),
            ),
          ),
        ),
        v.description(
          'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
        ),
      ),
    ),
    originating_party_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
        ),
      ),
    ),
    originating_secondary_party_name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(35))),
        v.description(
          "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
        ),
      ),
    ),
    priority: v.optional(
      v.pipe(
        v.picklist(['high', 'normal']),
        v.description(
          'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
        ),
      ),
    ),
    process_after: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
        ),
      ),
    ),
    purpose: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
        ),
      ),
    ),
    receiving_account: v.optional(
      v.pipe(
        v.partial(
          v.object({
            account_details: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  account_number: v.string(),
                  account_number_type: v.optional(
                    v.picklist([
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
            account_type: ExternalAccountTypeSchema,
            contact_details: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ContactDetailCreateRequestSchema),
            ),
            external_id: v.pipe(
              v.nullable(v.string()),
              v.description('An optional user-defined 180 character unique identifier.'),
            ),
            ledger_account: v.pipe(
              v.object({
                currency: v.pipe(v.string(), v.description('The currency of the ledger account.')),
                currency_exponent: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description('The currency exponent of the ledger account.'),
                  ),
                ),
                description: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('The description of the ledger account.'),
                  ),
                ),
                external_id: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('An optional user-defined 180 character unique identifier.'),
                  ),
                ),
                ledger_account_category_ids: v.optional(
                  v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                      ),
                    ),
                    v.description(
                      'The array of ledger account category ids that this ledger account should be a child of.',
                    ),
                  ),
                ),
                ledger_id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The id of the ledger that this account belongs to.'),
                ),
                ledgerable_id: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description(
                      'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
                    ),
                  ),
                ),
                ledgerable_type: v.optional(
                  v.pipe(
                    v.picklist(['external_account', 'internal_account', 'virtual_account']),
                    v.description(
                      'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
                    ),
                  ),
                ),
                metadata: v.optional(
                  v.pipe(
                    v.record(v.string(), v.string()),
                    v.description(
                      'Additional data represented as key-value pairs. Both the key and value must be strings.',
                    ),
                    v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
                  ),
                ),
                name: v.pipe(v.string(), v.description('The name of the ledger account.')),
                normal_balance: v.pipe(
                  v.picklist(['credit', 'debit']),
                  v.description('The normal balance of the ledger account.'),
                ),
              }),
              v.description(
                'Specifies a ledger account object that will be created with the external account. The resulting ledger account is linked to the external account for auto-ledgering Payment objects. See https://docs.moderntreasury.com/docs/linking-to-other-modern-treasury-objects for more details.',
              ),
            ),
            metadata: v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              ),
              v.metadata({ examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }] }),
            ),
            name: v.pipe(
              v.nullable(v.string()),
              v.description(
                "A nickname for the external account. This is only for internal usage and won't affect any payments",
              ),
            ),
            party_address: v.pipe(
              AddressRequestSchema,
              v.description('Required if receiving wire payments.'),
            ),
            party_identifier: v.string(),
            party_name: v.pipe(
              v.string(),
              v.description(
                "If this value isn't provided, it will be inherited from the counterparty's name.",
              ),
            ),
            party_type: v.pipe(
              v.nullable(v.picklist(['business', 'individual'])),
              v.description('Either `individual` or `business`.'),
            ),
            plaid_processor_token: v.pipe(
              v.string(),
              v.description(
                "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
              ),
            ),
            routing_details: v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.object({
                  payment_type: v.optional(
                    v.picklist([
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
                  routing_number: v.string(),
                  routing_number_type: v.picklist([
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
        ),
        v.description(
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
        ),
      ),
    ),
    receiving_account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
        ),
      ),
    ),
    reconciliation_status: v.optional(
      v.pipe(
        v.picklist(['unreconciled', 'tentatively_reconciled', 'reconciled']),
        v.description('One of `unreconciled`, `tentatively_reconciled` or `reconciled`.'),
      ),
    ),
    remittance_information: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
        ),
      ),
    ),
    send_remittance_advice: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description(
          'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
        ),
      ),
    ),
    statement_descriptor: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
        ),
      ),
    ),
    subtype: v.optional(PaymentOrderSubtypeSchema),
    transaction_monitoring_enabled: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'A flag that determines whether a payment order should go through transaction monitoring.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    type: PaymentOrderTypeSchema,
    ultimate_originating_account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
        ),
      ),
    ),
    ultimate_originating_party_address: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.partial(
              v.object({
                country: v.pipe(
                  v.string(),
                  v.description('Country code conforms to [ISO 3166-1 alpha-2]'),
                ),
                line1: v.string(),
                line2: v.string(),
                locality: v.pipe(
                  v.string(),
                  v.description(
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                  ),
                ),
                postal_code: v.pipe(v.string(), v.description('The postal code of the address.')),
                region: v.pipe(
                  v.string(),
                  v.description(
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                  ),
                ),
              }),
            ),
          ),
        ),
        v.description('Address of the ultimate originator of the payment order.'),
      ),
    ),
    ultimate_originating_party_identifier: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Identifier of the ultimate originator of the payment order.'),
      ),
    ),
    ultimate_originating_party_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Name of the ultimate originator of the payment order.'),
      ),
    ),
    ultimate_receiving_party_identifier: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Identifier of the ultimate funds recipient.')),
    ),
    ultimate_receiving_party_name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Name of the ultimate funds recipient.')),
    ),
    vendor_attributes: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
        ),
      ),
    ),
  }),
  json: PaymentOrderCreateRequestSchema,
  response: PaymentOrderSchema,
})

export const postApiPaymentOrdersCreateAsyncHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: PaymentOrderAsyncCreateRequestSchema,
  response: AsyncResponseSchema,
})

export const getApiPaymentOrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PaymentOrderSchema,
})

export const patchApiPaymentOrdersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PaymentOrderUpdateRequestSchema,
  response: PaymentOrderSchema,
})

export const getApiPaymentOrdersPaymentOrderIdReversalsHandler = defineHandler({
  param: v.object({
    payment_order_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ReversalSchema),
})

export const postApiPaymentOrdersPaymentOrderIdReversalsHandler = defineHandler({
  param: v.object({
    payment_order_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the payment order being reversed.'),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: ReversalCreateRequestSchema,
  response: ReversalSchema,
})

export const getApiPaymentOrdersPaymentOrderIdReversalsReversalIdHandler = defineHandler({
  param: v.object({
    payment_order_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    reversal_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ReversalSchema,
})

export const getApiPaymentReferencesHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      reference_number: v.string(),
      referenceable_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      referenceable_type: v.picklist([
        'payment_order',
        'return',
        'reversal',
        'incoming_payment_detail',
        'transaction',
      ]),
    }),
  ),
  response: v.array(PaymentReferenceObjectSchema),
})

export const getApiPaymentReferencesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PaymentReferenceObjectSchema,
})

export const getApiPingHandler = defineHandler({ response: PingResponseSchema })

export const getApiReturnsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      internal_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      returnable_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      returnable_type: v.picklist([
        'incoming_payment_detail',
        'payment_order',
        'return',
        'reversal',
      ]),
    }),
  ),
  response: v.array(ReturnSchema),
})

export const postApiReturnsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: ReturnCreateRequestSchema,
  response: ReturnSchema,
})

export const getApiReturnsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ReturnSchema,
})

export const patchApiSimulationsCasesIdResolveHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CaseResolveRequestSchema,
  response: CaseSchema,
})

export const postApiSimulationsIncomingPaymentDetailsCreateAsyncHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: IncomingPaymentDetailCreateRequestSchema,
  response: IncomingPaymentDetailSchema,
})

export const patchApiSimulationsLegalEntitiesIdUpdateStatusHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: LegalEntityUpdateStatusRequestSchema,
  response: LegalEntitySchema,
})

export const getApiTransactionLineItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      id: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      transaction_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: v.nullable(v.picklist(['originating', 'receiving'])),
    }),
  ),
  response: v.array(TransactionLineItemSchema),
})

export const postApiTransactionLineItemsHandler = defineHandler({
  json: TransactionLineItemCreateRequestSchema,
  response: TransactionLineItemSchema,
})

export const getApiTransactionLineItemsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TransactionLineItemSchema,
})

export const deleteApiTransactionLineItemsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      as_of_date_end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      as_of_date_start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.string(),
      direction: v.string(),
      internal_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      payment_type: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      posted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      vendor_id: v.string(),
      virtual_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(TransactionSchema),
})

export const postApiTransactionsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: TransactionCreateRequestSchema,
  response: TransactionSchema,
})

export const getApiTransactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TransactionSchema,
})

export const deleteApiTransactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchApiTransactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: TransactionUpdateRequestSchema,
  response: TransactionSchema,
})

export const getApiTransactionsTransactionIdLineItemsHandler = defineHandler({
  param: v.object({
    transaction_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.nullable(v.picklist(['originating', 'receiving'])),
    }),
  ),
  response: v.array(TransactionLineItemSchema),
})

export const getApiValidationsRoutingNumbersHandler = defineHandler({
  query: v.object({
    routing_number: v.string(),
    routing_number_type: v.picklist([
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
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      external_id: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(VirtualAccountSettingSchema),
})

export const postApiVirtualAccountSettingsHandler = defineHandler({
  json: VirtualAccountSettingCreateRequestSchema,
  response: VirtualAccountSettingSchema,
})

export const getApiVirtualAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      counterparty_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      external_id: v.string(),
      internal_account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      metadata: v.record(v.string(), v.string()),
    }),
  ),
  response: v.array(VirtualAccountSchema),
})

export const postApiVirtualAccountsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: VirtualAccountCreateRequestSchema,
  response: VirtualAccountSchema,
})

export const getApiVirtualAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: VirtualAccountSchema,
})

export const deleteApiVirtualAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: VirtualAccountSchema,
})

export const patchApiVirtualAccountsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: VirtualAccountUpdateRequestSchema,
  response: VirtualAccountSchema,
})

export const getApiAccountsTypeAccountIdAccountDetailsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    accounts_type: AccountsTypeSchema,
  }),
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(AccountDetailSchema),
})

export const postApiAccountsTypeAccountIdAccountDetailsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    accounts_type: v.literal('external_accounts'),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: AccountDetailCreateRequestSchema,
  response: AccountDetailSchema,
})

export const getApiAccountsTypeAccountIdAccountDetailsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    accounts_type: AccountsTypeSchema,
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AccountDetailSchema,
})

export const deleteApiAccountsTypeAccountIdAccountDetailsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    accounts_type: v.literal('external_accounts'),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiAccountsTypeAccountIdRoutingDetailsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    accounts_type: AccountsTypeSchema,
  }),
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RoutingDetailSchema),
})

export const postApiAccountsTypeAccountIdRoutingDetailsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    accounts_type: v.literal('external_accounts'),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: RoutingDetailCreateRequestSchema,
  response: RoutingDetailSchema,
})

export const getApiAccountsTypeAccountIdRoutingDetailsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    accounts_type: AccountsTypeSchema,
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: RoutingDetailSchema,
})

export const deleteApiAccountsTypeAccountIdRoutingDetailsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    accounts_type: v.literal('external_accounts'),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiDocumentableTypeDocumentableIdDocumentsHandler = defineHandler({
  param: v.object({
    documentable_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    documentable_type: v.picklist([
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
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      document_type: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(DocumentSchema),
})

export const postApiDocumentableTypeDocumentableIdDocumentsHandler = defineHandler({
  param: v.object({
    documentable_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    documentable_type: v.picklist([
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
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  form: LegacyDocumentCreateRequestSchema,
  response: DocumentSchema,
})

export const getApiDocumentableTypeDocumentableIdDocumentsIdHandler = defineHandler({
  param: v.object({
    documentable_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    documentable_type: v.picklist([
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
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DocumentSchema,
})

export const getApiDocumentableTypeDocumentableIdDocumentsIdDownloadHandler = defineHandler({
  param: v.object({
    documentable_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    documentable_type: v.picklist([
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
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiItemizableTypeItemizableIdLineItemsHandler = defineHandler({
  param: v.object({
    itemizable_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    itemizable_type: v.picklist(['expected_payments', 'payment_orders']),
  }),
  query: v.partial(
    v.object({
      after_cursor: v.nullable(v.string()),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(LineItemSchema),
})

export const getApiItemizableTypeItemizableIdLineItemsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    itemizable_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    itemizable_type: v.picklist(['expected_payments', 'payment_orders']),
  }),
  response: LineItemSchema,
})

export const patchApiItemizableTypeItemizableIdLineItemsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    itemizable_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    itemizable_type: v.picklist(['expected_payments', 'payment_orders']),
  }),
  json: LineItemUpdateRequestSchema,
  response: LineItemSchema,
})
