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

export const AccountCapabilitySchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        'One of `debit` or `credit`. Indicates the direction of money movement this capability is responsible for.',
    }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    identifier: Type.Union([
      Type.String({
        description:
          'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
      }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    payment_type: Type.Union(
      [
        Type.Literal('ach'),
        Type.Literal('au_becs'),
        Type.Literal('bacs'),
        Type.Literal('book'),
        Type.Literal('card'),
        Type.Literal('chats'),
        Type.Literal('check'),
        Type.Literal('cross_border'),
        Type.Literal('dk_nets'),
        Type.Literal('eft'),
        Type.Literal('gb_fps'),
        Type.Literal('masav'),
        Type.Literal('mx_ccen'),
        Type.Literal('neft'),
        Type.Literal('nics'),
        Type.Literal('nz_becs'),
        Type.Literal('pl_elixir'),
        Type.Literal('rtp'),
        Type.Literal('se_bankgirot'),
        Type.Literal('sepa'),
        Type.Literal('sg_giro'),
        Type.Literal('sic'),
        Type.Literal('stablecoin'),
        Type.Literal('wire'),
        Type.Literal('zengin'),
      ],
      {
        description:
          'Indicates the the type of payment this capability is responsible for originating.',
      },
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'account_capability', minProperties: 9, maxProperties: 9 },
)

export type AccountCapability = Static<typeof AccountCapabilitySchema>

export const AccountCapabilityUpdateRequestSchema = Type.Object(
  {
    identifier: Type.String({
      description:
        'A unique reference assigned by your bank for tracking and recognizing payment files. It is important this is formatted exactly how the bank assigned it.',
    }),
  },
  {
    ref: 'account_capability_update_request',
    additionalProperties: false,
    minProperties: 1,
    maxProperties: 1,
  },
)

export type AccountCapabilityUpdateRequest = Static<typeof AccountCapabilityUpdateRequestSchema>

export const AccountCollectionFlowSchema = Type.Object(
  {
    client_token: Type.Optional(
      Type.String({
        description:
          'The client token of the account collection flow.  This token can be used to embed account collection in your client-side application.',
      }),
    ),
    counterparty_id: Type.String({
      format: 'uuid',
      description:
        'The ID of a counterparty. An external account created with this flow will be associated with this counterparty.',
    }),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    external_account_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'If present, the ID of the external account created using this flow.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    live_mode: Type.Optional(
      Type.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    ),
    object: Type.Optional(Type.String()),
    payment_types: Type.Array(
      Type.Union([Type.Literal('ach'), Type.Literal('wire')], {
        description:
          'An account created with this flow will support payments of one of these types.',
      }),
    ),
    receiving_countries: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('USA'),
            Type.Literal('AUS'),
            Type.Literal('BEL'),
            Type.Literal('CAN'),
            Type.Literal('CHL'),
            Type.Literal('CHN'),
            Type.Literal('COL'),
            Type.Literal('FRA'),
            Type.Literal('DEU'),
            Type.Literal('HKG'),
            Type.Literal('IND'),
            Type.Literal('IRL'),
            Type.Literal('ITA'),
            Type.Literal('MEX'),
            Type.Literal('NLD'),
            Type.Literal('PER'),
            Type.Literal('ESP'),
            Type.Literal('GBR'),
          ],
          {
            description:
              'An account created with this flow will support wires from the US to these countries.',
          },
        ),
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('cancelled'),
          Type.Literal('completed'),
          Type.Literal('expired'),
          Type.Literal('pending'),
        ],
        {
          description:
            'The current status of the account collection flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
        },
      ),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'account_collection_flow', additionalProperties: false, minProperties: 10 },
)

export type AccountCollectionFlow = Static<typeof AccountCollectionFlowSchema>

export const AccountCollectionFlowCreateRequestSchema = Type.Object(
  {
    counterparty_id: Type.String({ format: 'uuid', description: 'Required.' }),
    payment_types: Type.Array(
      Type.String({ description: 'Required. At least one of `ach`, `wire` or `check`.' }),
    ),
    receiving_countries: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('USA'),
            Type.Literal('AUS'),
            Type.Literal('BEL'),
            Type.Literal('CAN'),
            Type.Literal('CHL'),
            Type.Literal('CHN'),
            Type.Literal('COL'),
            Type.Literal('FRA'),
            Type.Literal('DEU'),
            Type.Literal('HKG'),
            Type.Literal('IND'),
            Type.Literal('IRL'),
            Type.Literal('ITA'),
            Type.Literal('MEX'),
            Type.Literal('NLD'),
            Type.Literal('PER'),
            Type.Literal('ESP'),
            Type.Literal('GBR'),
          ],
          { description: 'Optional. Array of 3-digit ISO country codes.' },
        ),
      ),
    ),
  },
  { ref: 'account_collection_flow_create_request' },
)

export type AccountCollectionFlowCreateRequest = Static<
  typeof AccountCollectionFlowCreateRequestSchema
>

export const AccountCollectionFlowUpdateRequestSchema = Type.Object(
  {
    status: Type.Literal('cancelled', {
      description:
        'Required. The updated status of the account collection flow. Can only be used to mark a flow as `cancelled`.',
    }),
  },
  { ref: 'account_collection_flow_update_request' },
)

export type AccountCollectionFlowUpdateRequest = Static<
  typeof AccountCollectionFlowUpdateRequestSchema
>

export const AccountDetailSchema = Type.Object(
  {
    account_number: Type.Optional(
      Type.String({ description: 'The account number for the bank account.' }),
    ),
    account_number_safe: Type.String({ description: 'The last 4 digits of the account_number.' }),
    account_number_type: Type.Union(
      [
        Type.Literal('arbitrum_address'),
        Type.Literal('au_number'),
        Type.Literal('avalanche_address'),
        Type.Literal('base_address'),
        Type.Literal('card_token'),
        Type.Literal('clabe'),
        Type.Literal('ethereum_address'),
        Type.Literal('hk_number'),
        Type.Literal('iban'),
        Type.Literal('id_number'),
        Type.Literal('nz_number'),
        Type.Literal('other'),
        Type.Literal('polygon_address'),
        Type.Literal('sg_number'),
        Type.Literal('solana_address'),
      ],
      {
        description:
          'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
      },
    ),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'account_detail', additionalProperties: false, minProperties: 8, maxProperties: 9 },
)

export type AccountDetail = Static<typeof AccountDetailSchema>

export const AccountDetailCreateRequestSchema = Type.Object(
  {
    account_number: Type.String({ description: 'The account number for the bank account.' }),
    account_number_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('arbitrum_address'),
          Type.Literal('au_number'),
          Type.Literal('avalanche_address'),
          Type.Literal('base_address'),
          Type.Literal('card_token'),
          Type.Literal('clabe'),
          Type.Literal('ethereum_address'),
          Type.Literal('hk_number'),
          Type.Literal('iban'),
          Type.Literal('id_number'),
          Type.Literal('nz_number'),
          Type.Literal('other'),
          Type.Literal('polygon_address'),
          Type.Literal('sg_number'),
          Type.Literal('solana_address'),
        ],
        {
          description:
            'The type of the account number. For wallet addresses, use the chain-specific type (e.g. `ethereum_address`). Use `other` if the account number is in a generic format.',
        },
      ),
    ),
  },
  { ref: 'account_detail_create_request' },
)

export type AccountDetailCreateRequest = Static<typeof AccountDetailCreateRequestSchema>

export const AccountingSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    class_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'accounting', deprecated: true },
)

export type Accounting = Static<typeof AccountingSchema>

export const AccountsTypeSchema = Type.Union(
  [Type.Literal('external_accounts'), Type.Literal('internal_accounts')],
  { ref: 'accounts_type' },
)

export type AccountsType = Static<typeof AccountsTypeSchema>

export const AddressSchema = Type.Union([
  Type.Object(
    {
      country: Type.Union([
        Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
        Type.Null(),
      ]),
      created_at: Type.String({ format: 'date-time' }),
      id: Type.String({ format: 'uuid' }),
      line1: Type.Union([Type.String(), Type.Null()]),
      line2: Type.Union([Type.String(), Type.Null()]),
      live_mode: Type.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
      locality: Type.Union([
        Type.String({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        Type.Null(),
      ]),
      object: Type.String(),
      postal_code: Type.Union([
        Type.String({ description: 'The postal code of the address.' }),
        Type.Null(),
      ]),
      region: Type.Union([
        Type.String({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
        Type.Null(),
      ]),
      updated_at: Type.String({ format: 'date-time' }),
    },
    { ref: 'address', additionalProperties: false, minProperties: 11 },
  ),
  Type.Null(),
])

export type Address = Static<typeof AddressSchema>

export const AddressRequestSchema = Type.Object(
  {
    country: Type.Optional(
      Type.Union([
        Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
        Type.Null(),
      ]),
    ),
    line1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locality: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
        }),
        Type.Null(),
      ]),
    ),
    postal_code: Type.Optional(
      Type.Union([Type.String({ description: 'The postal code of the address.' }), Type.Null()]),
    ),
    region: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'address_request' },
)

export type AddressRequest = Static<typeof AddressRequestSchema>

export const AlertConditionSchema = Type.Object(
  {
    field: Type.String({
      description:
        'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
    }),
    operator: Type.String({
      description:
        'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
    }),
    value: Type.Integer({
      description:
        "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
    }),
  },
  { ref: 'alert_condition', additionalProperties: false, minProperties: 3 },
)

export type AlertCondition = Static<typeof AlertConditionSchema>

export const AlertConditionCreateRequestSchema = Type.Object(
  {
    field: Type.String({
      description:
        'One of `available_balance_amount`, `pending_balance_amount`, `posted_balance_amount`, `ledger_account_lock_version`.',
    }),
    operator: Type.String({
      description:
        'A logical operator to compare the `field` against the `value`. One of `less_than`, `less_than_or_equals`, `equals`, `greater_than_or_equals`, `greater_than`.',
    }),
    value: Type.Integer({
      description:
        "The monitor's `current_ledger_account_balance_state.triggered` will be `true` when comparing the `field` to this integer value using the `operator` is logically true.",
    }),
  },
  { ref: 'alert_condition_create_request' },
)

export type AlertConditionCreateRequest = Static<typeof AlertConditionCreateRequestSchema>

export const AsyncResponseSchema = Type.Object(
  { id: Type.String({ format: 'uuid' }), object: Type.String() },
  { ref: 'async_response', additionalProperties: false, minProperties: 2 },
)

export type AsyncResponse = Static<typeof AsyncResponseSchema>

export const CurrencySchema = Type.Union(
  [
    Type.Literal('AED'),
    Type.Literal('AFN'),
    Type.Literal('ALL'),
    Type.Literal('AMD'),
    Type.Literal('ANG'),
    Type.Literal('AOA'),
    Type.Literal('ARS'),
    Type.Literal('AUD'),
    Type.Literal('AWG'),
    Type.Literal('AZN'),
    Type.Literal('BAM'),
    Type.Literal('BBD'),
    Type.Literal('BCH'),
    Type.Literal('BDT'),
    Type.Literal('BGN'),
    Type.Literal('BHD'),
    Type.Literal('BIF'),
    Type.Literal('BMD'),
    Type.Literal('BND'),
    Type.Literal('BOB'),
    Type.Literal('BRL'),
    Type.Literal('BSD'),
    Type.Literal('BTC'),
    Type.Literal('BTN'),
    Type.Literal('BWP'),
    Type.Literal('BYN'),
    Type.Literal('BYR'),
    Type.Literal('BZD'),
    Type.Literal('CAD'),
    Type.Literal('CDF'),
    Type.Literal('CHF'),
    Type.Literal('CLF'),
    Type.Literal('CLP'),
    Type.Literal('CNH'),
    Type.Literal('CNY'),
    Type.Literal('COP'),
    Type.Literal('CRC'),
    Type.Literal('CUC'),
    Type.Literal('CUP'),
    Type.Literal('CVE'),
    Type.Literal('CZK'),
    Type.Literal('DJF'),
    Type.Literal('DKK'),
    Type.Literal('DOP'),
    Type.Literal('DZD'),
    Type.Literal('EEK'),
    Type.Literal('EGP'),
    Type.Literal('ERN'),
    Type.Literal('ETB'),
    Type.Literal('ETH'),
    Type.Literal('EUR'),
    Type.Literal('EURC'),
    Type.Literal('FJD'),
    Type.Literal('FKP'),
    Type.Literal('GBP'),
    Type.Literal('GBX'),
    Type.Literal('GEL'),
    Type.Literal('GGP'),
    Type.Literal('GHS'),
    Type.Literal('GIP'),
    Type.Literal('GMD'),
    Type.Literal('GNF'),
    Type.Literal('GTQ'),
    Type.Literal('GYD'),
    Type.Literal('HKD'),
    Type.Literal('HNL'),
    Type.Literal('HRK'),
    Type.Literal('HTG'),
    Type.Literal('HUF'),
    Type.Literal('IDR'),
    Type.Literal('ILS'),
    Type.Literal('IMP'),
    Type.Literal('INR'),
    Type.Literal('IQD'),
    Type.Literal('IRR'),
    Type.Literal('ISK'),
    Type.Literal('JEP'),
    Type.Literal('JMD'),
    Type.Literal('JOD'),
    Type.Literal('JPY'),
    Type.Literal('KES'),
    Type.Literal('KGS'),
    Type.Literal('KHR'),
    Type.Literal('KMF'),
    Type.Literal('KPW'),
    Type.Literal('KRW'),
    Type.Literal('KWD'),
    Type.Literal('KYD'),
    Type.Literal('KZT'),
    Type.Literal('LAK'),
    Type.Literal('LBP'),
    Type.Literal('LKR'),
    Type.Literal('LRD'),
    Type.Literal('LSL'),
    Type.Literal('LTL'),
    Type.Literal('LVL'),
    Type.Literal('LYD'),
    Type.Literal('MAD'),
    Type.Literal('MDL'),
    Type.Literal('MGA'),
    Type.Literal('MKD'),
    Type.Literal('MMK'),
    Type.Literal('MNT'),
    Type.Literal('MOP'),
    Type.Literal('MRO'),
    Type.Literal('MRU'),
    Type.Literal('MTL'),
    Type.Literal('MUR'),
    Type.Literal('MVR'),
    Type.Literal('MWK'),
    Type.Literal('MXN'),
    Type.Literal('MYR'),
    Type.Literal('MZN'),
    Type.Literal('NAD'),
    Type.Literal('NGN'),
    Type.Literal('NIO'),
    Type.Literal('NOK'),
    Type.Literal('NPR'),
    Type.Literal('NZD'),
    Type.Literal('OMR'),
    Type.Literal('OP'),
    Type.Literal('OUSD'),
    Type.Literal('PAB'),
    Type.Literal('PEN'),
    Type.Literal('PGK'),
    Type.Literal('PHP'),
    Type.Literal('PKR'),
    Type.Literal('PLN'),
    Type.Literal('PYG'),
    Type.Literal('PYUSD'),
    Type.Literal('QAR'),
    Type.Literal('RON'),
    Type.Literal('RSD'),
    Type.Literal('RUB'),
    Type.Literal('RWF'),
    Type.Literal('SAR'),
    Type.Literal('SBD'),
    Type.Literal('SCR'),
    Type.Literal('SDG'),
    Type.Literal('SEK'),
    Type.Literal('SGD'),
    Type.Literal('SHP'),
    Type.Literal('SKK'),
    Type.Literal('SLE'),
    Type.Literal('SLL'),
    Type.Literal('SOS'),
    Type.Literal('SRD'),
    Type.Literal('SSP'),
    Type.Literal('STD'),
    Type.Literal('STN'),
    Type.Literal('SVC'),
    Type.Literal('SYP'),
    Type.Literal('SZL'),
    Type.Literal('THB'),
    Type.Literal('TJS'),
    Type.Literal('TMM'),
    Type.Literal('TMT'),
    Type.Literal('TND'),
    Type.Literal('TOP'),
    Type.Literal('TRY'),
    Type.Literal('TTD'),
    Type.Literal('TWD'),
    Type.Literal('TZS'),
    Type.Literal('UAH'),
    Type.Literal('UGX'),
    Type.Literal('USD'),
    Type.Literal('USDC'),
    Type.Literal('USDG'),
    Type.Literal('USDT'),
    Type.Literal('UYU'),
    Type.Literal('UZS'),
    Type.Literal('VEF'),
    Type.Literal('VES'),
    Type.Literal('VND'),
    Type.Literal('VUV'),
    Type.Literal('WST'),
    Type.Literal('XAF'),
    Type.Literal('XAG'),
    Type.Literal('XAU'),
    Type.Literal('XBA'),
    Type.Literal('XBB'),
    Type.Literal('XBC'),
    Type.Literal('XBD'),
    Type.Literal('XCD'),
    Type.Literal('XCG'),
    Type.Literal('XDR'),
    Type.Literal('XFU'),
    Type.Literal('XOF'),
    Type.Literal('XPD'),
    Type.Literal('XPF'),
    Type.Literal('XPT'),
    Type.Literal('XTS'),
    Type.Literal('YER'),
    Type.Literal('ZAR'),
    Type.Literal('ZMK'),
    Type.Literal('ZMW'),
    Type.Literal('ZWD'),
    Type.Literal('ZWG'),
    Type.Literal('ZWL'),
    Type.Literal('ZWN'),
    Type.Literal('ZWR'),
  ],
  { ref: 'currency', description: 'Three-letter ISO currency code.' },
)

export type Currency = Static<typeof CurrencySchema>

export const BalanceSchema = Type.Object(
  {
    amount: Type.Integer({ description: 'The balance amount.' }),
    amount_string: Type.String({
      description:
        'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    as_of_date: Type.Union([
      Type.String({
        format: 'date',
        description: 'The date on which the balance became true for the account.',
      }),
      Type.Null(),
    ]),
    as_of_time: Type.Union([
      Type.String({
        format: 'time',
        description: 'The time on which the balance became true for the account.',
      }),
      Type.Null(),
    ]),
    balance_type: Type.Union(
      [
        Type.Literal('closing_available'),
        Type.Literal('closing_ledger'),
        Type.Literal('closing_pending_inflows'),
        Type.Literal('closing_pending_outflows'),
        Type.Literal('current_available'),
        Type.Literal('current_ledger'),
        Type.Literal('current_pending_inflows'),
        Type.Literal('current_pending_outflows'),
        Type.Literal('opening_available'),
        Type.Literal('opening_available_next_business_day'),
        Type.Literal('opening_ledger'),
        Type.Literal('other'),
        Type.Literal('previously_closed_book'),
      ],
      {
        description:
          "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
      },
    ),
    created_at: Type.String({ format: 'date-time' }),
    currency: CurrencySchema,
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
    value_date: Type.Union([
      Type.String({
        format: 'date',
        description: 'The date on which the balance becomes available.',
      }),
      Type.Null(),
    ]),
    vendor_code: Type.String({
      description: 'The code used by the bank when reporting this specific balance.',
    }),
    vendor_code_type: Type.Union([
      Type.String({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'balance', additionalProperties: false, minProperties: 14 },
)

export type Balance = Static<typeof BalanceSchema>

export const BalanceCreateRequestSchema = Type.Object(
  {
    amount: Type.Optional(Type.Integer({ description: 'The balance amount.' })),
    amount_string: Type.Optional(
      Type.String({
        description:
          'The amount of the balance as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    ),
    balance_type: Type.Union(
      [
        Type.Literal('closing_available'),
        Type.Literal('closing_ledger'),
        Type.Literal('closing_pending_inflows'),
        Type.Literal('closing_pending_outflows'),
        Type.Literal('current_available'),
        Type.Literal('current_ledger'),
        Type.Literal('current_pending_inflows'),
        Type.Literal('current_pending_outflows'),
        Type.Literal('opening_available'),
        Type.Literal('opening_available_next_business_day'),
        Type.Literal('opening_ledger'),
        Type.Literal('other'),
        Type.Literal('previously_closed_book'),
      ],
      {
        description:
          "The specific type of balance reported. One of `opening_ledger`, `closing_ledger`, `current_ledger`, `opening_available`, `opening_available_next_business_day`, `closing_available`, `closing_pending_inflows`, `closing_pending_outflows`, `current_available`, 'previously_closed_book', `current_pending_inflows`, `current_pending_outflows`, or `other`.",
      },
    ),
    vendor_code: Type.String({
      description: 'The code used by the bank when reporting this specific balance.',
    }),
    vendor_code_type: Type.Union([
      Type.String({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, or `us_bank`.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'balance_create_request',
    additionalProperties: false,
    minProperties: 3,
    description: 'At least one of "amount" or "amount_string" is required.',
  },
)

export type BalanceCreateRequest = Static<typeof BalanceCreateRequestSchema>

export const BalanceReportSchema = Type.Object(
  {
    as_of_date: Type.String({
      format: 'date',
      description: 'The date of the balance report in local time.',
    }),
    as_of_time: Type.String({
      format: 'time',
      description: 'The time (24-hour clock) of the balance report in local time.',
    }),
    balance_report_type: Type.Union(
      [
        Type.Literal('intraday'),
        Type.Literal('other'),
        Type.Literal('previous_day'),
        Type.Literal('real_time'),
      ],
      {
        description:
          'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
      },
    ),
    balances: Type.Array(BalanceSchema, { description: 'An array of `Balance` objects.' }),
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid' }),
    internal_account_id: Type.String({
      format: 'uuid',
      description: "The ID of one of your organization's Internal Accounts.",
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'balance_report', additionalProperties: false, minProperties: 10 },
)

export type BalanceReport = Static<typeof BalanceReportSchema>

export const BalanceReportCreateRequestSchema = Type.Object(
  {
    as_of_date: Type.String({
      format: 'date',
      description: 'The date of the balance report in local time.',
    }),
    as_of_time: Type.String({
      description: 'The time (24-hour clock) of the balance report in local time.',
    }),
    balance_report_type: Type.Union(
      [
        Type.Literal('intraday'),
        Type.Literal('other'),
        Type.Literal('previous_day'),
        Type.Literal('real_time'),
      ],
      {
        description:
          'The specific type of balance report. One of `intraday`, `previous_day`, `real_time`, or `other`.',
      },
    ),
    balances: Type.Array(BalanceCreateRequestSchema, {
      description: 'An array of `Balance` objects.',
    }),
  },
  { ref: 'balance_report_create_request' },
)

export type BalanceReportCreateRequest = Static<typeof BalanceReportCreateRequestSchema>

export const BulkErrorSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    request_errors: Type.Array(
      Type.Object({
        code: Type.Optional(Type.String()),
        message: Type.Optional(Type.String()),
        parameter: Type.Optional(Type.String()),
      }),
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'bulk_error', additionalProperties: false, minProperties: 6 },
)

export type BulkError = Static<typeof BulkErrorSchema>

export const BulkRequestSchema = Type.Object(
  {
    action_type: Type.Union(
      [Type.Literal('create'), Type.Literal('update'), Type.Literal('delete')],
      { description: 'One of create, or update.' },
    ),
    created_at: Type.String({ format: 'date-time' }),
    failed_result_count: Type.Integer({
      description: 'Total number of failed bulk results so far for this request',
    }),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    resource_type: Type.Union(
      [
        Type.Literal('payment_order'),
        Type.Literal('ledger_account'),
        Type.Literal('ledger_transaction'),
        Type.Literal('expected_payment'),
        Type.Literal('transaction'),
        Type.Literal('transaction_line_item'),
      ],
      { description: 'One of payment_order, expected_payment, or ledger_transaction.' },
    ),
    status: Type.Union(
      [Type.Literal('pending'), Type.Literal('processing'), Type.Literal('completed')],
      { description: 'One of pending, processing, or completed.' },
    ),
    success_result_count: Type.Integer({
      description: 'Total number of successful bulk results so far for this request',
    }),
    total_resource_count: Type.Integer({
      description:
        'Total number of items in the `resources` array. Once a bulk request is completed, `success_result_count` + `failed_result_count` will be equal to `total_result_count`.',
    }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'bulk_request', additionalProperties: false, minProperties: 12 },
)

export type BulkRequest = Static<typeof BulkRequestSchema>

export const LedgerEntryCreateRequestSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      }),
    ),
    amount_string: Type.Optional(
      Type.String({
        description:
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    ),
    available_balance_amount: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Integer(), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        Type.Null(),
      ]),
    ),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    effective_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      }),
    ),
    ledger_account_id: Type.String({
      format: 'uuid',
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    lock_version: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    pending_balance_amount: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Integer(), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        Type.Null(),
      ]),
    ),
    posted_balance_amount: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Integer(), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        Type.Null(),
      ]),
    ),
    show_resulting_ledger_account_balances: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, response will include the balance of the associated ledger account for the entry.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ledger_entry_create_request',
    description: 'At least one of "amount" or "amount_string" is required.',
  },
)

export type LedgerEntryCreateRequest = Static<typeof LedgerEntryCreateRequestSchema>

export const LedgerTransactionCreateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description for internal use.' }),
        Type.Null(),
      ]),
    ),
    effective_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      }),
    ),
    effective_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
      }),
    ),
    external_id: Type.Optional(
      Type.String({
        description:
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      }),
    ),
    ledger_entries: Type.Array(LedgerEntryCreateRequestSchema, {
      description: 'An array of ledger entry objects.',
    }),
    ledgerable_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
    ),
    ledgerable_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('expected_payment'),
          Type.Literal('incoming_payment_detail'),
          Type.Literal('payment_order'),
          Type.Literal('return'),
          Type.Literal('reversal'),
        ],
        {
          description:
            'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('archived'), Type.Literal('pending'), Type.Literal('posted')], {
        description: 'To post a ledger transaction at creation, use `posted`.',
      }),
    ),
  },
  { ref: 'ledger_transaction_create_request' },
)

export type LedgerTransactionCreateRequest = Static<typeof LedgerTransactionCreateRequestSchema>

export const LineItemRequestSchema = Type.Object(
  {
    accounting_category_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Integer({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A free-form description of the line item.' }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
  },
  { ref: 'line_item_request' },
)

export type LineItemRequest = Static<typeof LineItemRequestSchema>

export const ExternalAccountTypeSchema = Type.Union(
  [
    Type.Literal('cash'),
    Type.Literal('checking'),
    Type.Literal('general_ledger'),
    Type.Literal('hosted_wallet'),
    Type.Literal('loan'),
    Type.Literal('non_resident'),
    Type.Literal('other'),
    Type.Literal('overdraft'),
    Type.Literal('savings'),
    Type.Literal('self_hosted_wallet'),
  ],
  { ref: 'external_account_type', description: 'Can be `checking`, `savings` or `other`.' },
)

export type ExternalAccountType = Static<typeof ExternalAccountTypeSchema>

export const ContactDetailCreateRequestSchema = Type.Object(
  {
    contact_identifier: Type.Optional(Type.String()),
    contact_identifier_type: Type.Optional(
      Type.Union([Type.Literal('email'), Type.Literal('phone_number'), Type.Literal('website')]),
    ),
  },
  { ref: 'contact_detail_create_request' },
)

export type ContactDetailCreateRequest = Static<typeof ContactDetailCreateRequestSchema>

export const LedgerAccountCreateRequestSchema = Type.Object(
  {
    currency: Type.String({ description: 'The currency of the ledger account.' }),
    currency_exponent: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The currency exponent of the ledger account.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the ledger account.' }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    ledger_account_category_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'The array of ledger account category ids that this ledger account should be a child of.',
      }),
    ),
    ledger_id: Type.String({
      format: 'uuid',
      description: 'The id of the ledger that this account belongs to.',
    }),
    ledgerable_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
    ),
    ledgerable_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('external_account'),
          Type.Literal('internal_account'),
          Type.Literal('virtual_account'),
        ],
        {
          description:
            'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.String({ description: 'The name of the ledger account.' }),
    normal_balance: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description: 'The normal balance of the ledger account.',
    }),
  },
  { ref: 'ledger_account_create_request' },
)

export type LedgerAccountCreateRequest = Static<typeof LedgerAccountCreateRequestSchema>

export const PaymentOrderSubtypeSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('0C'),
      Type.Literal('0N'),
      Type.Literal('0S'),
      Type.Literal('CCD'),
      Type.Literal('CIE'),
      Type.Literal('CTX'),
      Type.Literal('IAT'),
      Type.Literal('PPD'),
      Type.Literal('TEL'),
      Type.Literal('WEB'),
      Type.Literal('arbitrum'),
      Type.Literal('au_becs'),
      Type.Literal('avalanche'),
      Type.Literal('bacs'),
      Type.Literal('base'),
      Type.Literal('chats'),
      Type.Literal('digital'),
      Type.Literal('dk_nets'),
      Type.Literal('eft'),
      Type.Literal('ethereum'),
      Type.Literal('masav'),
      Type.Literal('mx_ccen'),
      Type.Literal('neft'),
      Type.Literal('nics'),
      Type.Literal('nz_becs'),
      Type.Literal('pl_elixir'),
      Type.Literal('polygon'),
      Type.Literal('print'),
      Type.Literal('remote_deposit'),
      Type.Literal('se_bankgirot'),
      Type.Literal('sepa'),
      Type.Literal('sg_giro'),
      Type.Literal('sic'),
      Type.Literal('solana'),
      Type.Literal('zengin'),
    ],
    {
      ref: 'payment_order_subtype',
      description:
        'An additional layer of classification for the type of payment order you are doing. This field is only used for `ach` payment orders currently. For `ach`  payment orders, the `subtype`  represents the SEC code. We currently support `CCD`, `PPD`, `IAT`, `CTX`, `WEB`, `CIE`, and `TEL`.',
    },
  ),
  Type.Null(),
])

export type PaymentOrderSubtype = Static<typeof PaymentOrderSubtypeSchema>

export const PaymentOrderTypeSchema = Type.Union(
  [
    Type.Literal('ach'),
    Type.Literal('au_becs'),
    Type.Literal('bacs'),
    Type.Literal('book'),
    Type.Literal('card'),
    Type.Literal('chats'),
    Type.Literal('check'),
    Type.Literal('cross_border'),
    Type.Literal('dk_nets'),
    Type.Literal('eft'),
    Type.Literal('gb_fps'),
    Type.Literal('masav'),
    Type.Literal('mx_ccen'),
    Type.Literal('neft'),
    Type.Literal('nics'),
    Type.Literal('nz_becs'),
    Type.Literal('pl_elixir'),
    Type.Literal('rtp'),
    Type.Literal('se_bankgirot'),
    Type.Literal('sepa'),
    Type.Literal('sg_giro'),
    Type.Literal('sic'),
    Type.Literal('stablecoin'),
    Type.Literal('wire'),
    Type.Literal('zengin'),
  ],
  {
    ref: 'payment_order_type',
    description:
      'One of `ach`, `se_bankgirot`, `eft`, `wire`, `check`, `book`, `rtp`, `sepa`, `bacs`, `au_becs`, `neft`, `nics`, `nz_national_clearing_code`, `sic`, `zengin`.',
  },
)

export type PaymentOrderType = Static<typeof PaymentOrderTypeSchema>

export const PaymentOrderAsyncCreateRequestSchema = Type.Object(
  {
    accounting: Type.Optional(AccountingSchema),
    accounting_category_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    accounting_ledger_class_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Integer({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    }),
    charge_bearer: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('shared'), Type.Literal('sender'), Type.Literal('receiver')], {
          description:
            'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(CurrencySchema),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description for internal use.' }),
        Type.Null(),
      ]),
    ),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    effective_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      }),
    ),
    end_to_end_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
        }),
        Type.Null(),
      ]),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'RFP payments require an expires_at. This value must be past the effective_date.',
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    fallback_type: Type.Optional(
      Type.Literal('ach', {
        description:
          'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
      }),
    ),
    foreign_exchange_contract: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
        }),
        Type.Null(),
      ]),
    ),
    foreign_exchange_indicator: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('fixed_to_variable'), Type.Literal('variable_to_fixed')], {
          description:
            'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        }),
        Type.Null(),
      ]),
    ),
    ledger_transaction: Type.Optional(LedgerTransactionCreateRequestSchema),
    ledger_transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
      }),
    ),
    line_items: Type.Optional(
      Type.Array(LineItemRequestSchema, {
        description: 'An array of line items that must sum up to the amount of the payment order.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    nsf_protected: Type.Optional(
      Type.Boolean({
        description:
          'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
      }),
    ),
    originating_account_id: Type.String({
      format: 'uuid',
      description: "The ID of one of your organization's internal accounts.",
    }),
    originating_party_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.Optional(
              Type.Union([
                Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
                Type.Null(),
              ]),
            ),
            line1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            locality: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                }),
                Type.Null(),
              ]),
            ),
            postal_code: Type.Optional(
              Type.Union([
                Type.String({ description: 'The postal code of the address.' }),
                Type.Null(),
              ]),
            ),
            region: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
          },
        ),
        Type.Null(),
      ]),
    ),
    originating_party_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
        }),
        Type.Null(),
      ]),
    ),
    originating_secondary_party_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 35,
          description:
            "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
        }),
        Type.Null(),
      ]),
    ),
    priority: Type.Optional(
      Type.Union([Type.Literal('high'), Type.Literal('normal')], {
        description:
          'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      }),
    ),
    process_after: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
        }),
        Type.Null(),
      ]),
    ),
    purpose: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
        }),
        Type.Null(),
      ]),
    ),
    receiving_account: Type.Optional(
      Type.Object(
        {
          account_details: Type.Optional(
            Type.Array(
              Type.Object({
                account_number: Type.String(),
                account_number_type: Type.Optional(
                  Type.Union([
                    Type.Literal('arbitrum_address'),
                    Type.Literal('au_number'),
                    Type.Literal('avalanche_address'),
                    Type.Literal('base_address'),
                    Type.Literal('card_token'),
                    Type.Literal('clabe'),
                    Type.Literal('ethereum_address'),
                    Type.Literal('hk_number'),
                    Type.Literal('iban'),
                    Type.Literal('id_number'),
                    Type.Literal('nz_number'),
                    Type.Literal('other'),
                    Type.Literal('polygon_address'),
                    Type.Literal('sg_number'),
                    Type.Literal('solana_address'),
                  ]),
                ),
              }),
            ),
          ),
          account_type: Type.Optional(ExternalAccountTypeSchema),
          contact_details: Type.Optional(Type.Array(ContactDetailCreateRequestSchema)),
          external_id: Type.Optional(
            Type.Union([
              Type.String({
                description: 'An optional user-defined 180 character unique identifier.',
              }),
              Type.Null(),
            ]),
          ),
          ledger_account: Type.Optional(LedgerAccountCreateRequestSchema),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              }),
              Type.Null(),
            ]),
          ),
          party_address: Type.Optional(AddressRequestSchema),
          party_identifier: Type.Optional(Type.String()),
          party_name: Type.Optional(
            Type.String({
              description:
                "If this value isn't provided, it will be inherited from the counterparty's name.",
            }),
          ),
          party_type: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('business'), Type.Literal('individual')], {
                description: 'Either `individual` or `business`.',
              }),
              Type.Null(),
            ]),
          ),
          plaid_processor_token: Type.Optional(
            Type.String({
              description:
                "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
            }),
          ),
          routing_details: Type.Optional(
            Type.Array(
              Type.Object({
                payment_type: Type.Optional(
                  Type.Union([
                    Type.Literal('ach'),
                    Type.Literal('au_becs'),
                    Type.Literal('bacs'),
                    Type.Literal('book'),
                    Type.Literal('card'),
                    Type.Literal('chats'),
                    Type.Literal('check'),
                    Type.Literal('cross_border'),
                    Type.Literal('dk_nets'),
                    Type.Literal('eft'),
                    Type.Literal('gb_fps'),
                    Type.Literal('masav'),
                    Type.Literal('mx_ccen'),
                    Type.Literal('neft'),
                    Type.Literal('nics'),
                    Type.Literal('nz_becs'),
                    Type.Literal('pl_elixir'),
                    Type.Literal('rtp'),
                    Type.Literal('se_bankgirot'),
                    Type.Literal('sepa'),
                    Type.Literal('sg_giro'),
                    Type.Literal('sic'),
                    Type.Literal('stablecoin'),
                    Type.Literal('wire'),
                    Type.Literal('zengin'),
                  ]),
                ),
                routing_number: Type.String(),
                routing_number_type: Type.Union([
                  Type.Literal('aba'),
                  Type.Literal('au_bsb'),
                  Type.Literal('br_codigo'),
                  Type.Literal('ca_cpa'),
                  Type.Literal('chips'),
                  Type.Literal('cnaps'),
                  Type.Literal('dk_interbank_clearing_code'),
                  Type.Literal('gb_sort_code'),
                  Type.Literal('hk_interbank_clearing_code'),
                  Type.Literal('il_bank_code'),
                  Type.Literal('in_ifsc'),
                  Type.Literal('jp_zengin_code'),
                  Type.Literal('my_branch_code'),
                  Type.Literal('mx_bank_identifier'),
                  Type.Literal('nz_national_clearing_code'),
                  Type.Literal('pl_national_clearing_code'),
                  Type.Literal('se_bankgiro_clearing_code'),
                  Type.Literal('sg_interbank_clearing_code'),
                  Type.Literal('swift'),
                  Type.Literal('vasp'),
                  Type.Literal('za_national_clearing_code'),
                ]),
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
    receiving_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      }),
    ),
    reconciliation_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('unreconciled'),
          Type.Literal('tentatively_reconciled'),
          Type.Literal('reconciled'),
        ],
        { description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' },
      ),
    ),
    remittance_information: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
        }),
        Type.Null(),
      ]),
    ),
    send_remittance_advice: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
        }),
        Type.Null(),
      ]),
    ),
    statement_descriptor: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
        }),
        Type.Null(),
      ]),
    ),
    subtype: Type.Optional(PaymentOrderSubtypeSchema),
    transaction_monitoring_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A flag that determines whether a payment order should go through transaction monitoring.',
        deprecated: true,
      }),
    ),
    type: PaymentOrderTypeSchema,
    ultimate_originating_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      }),
    ),
    ultimate_originating_party_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.Optional(
              Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            ),
            line1: Type.Optional(Type.String()),
            line2: Type.Optional(Type.String()),
            locality: Type.Optional(
              Type.String({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
            ),
            postal_code: Type.Optional(
              Type.String({ description: 'The postal code of the address.' }),
            ),
            region: Type.Optional(
              Type.String({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
            ),
          },
          { description: 'Address of the ultimate originator of the payment order.' },
        ),
        Type.Null(),
      ]),
    ),
    ultimate_originating_party_identifier: Type.Optional(
      Type.Union([
        Type.String({ description: 'Identifier of the ultimate originator of the payment order.' }),
        Type.Null(),
      ]),
    ),
    ultimate_originating_party_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the ultimate originator of the payment order.' }),
        Type.Null(),
      ]),
    ),
    ultimate_receiving_party_identifier: Type.Optional(
      Type.Union([
        Type.String({ description: 'Identifier of the ultimate funds recipient.' }),
        Type.Null(),
      ]),
    ),
    ultimate_receiving_party_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the ultimate funds recipient.' }),
        Type.Null(),
      ]),
    ),
    vendor_attributes: Type.Optional(
      Type.Any({
        description:
          'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      }),
    ),
  },
  { ref: 'payment_order_async_create_request' },
)

export type PaymentOrderAsyncCreateRequest = Static<typeof PaymentOrderAsyncCreateRequestSchema>

export const ReconciliationRuleVariableSchema = Type.Object(
  {
    amount_lower_bound: Type.Integer({
      description:
        "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    amount_upper_bound: Type.Integer({
      description:
        "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    counterparty_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The ID of the counterparty you expect for this payment',
        }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(CurrencySchema),
    custom_identifiers: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'A hash of custom identifiers for this payment',
        }),
        Type.Null(),
      ]),
    ),
    date_lower_bound: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The earliest date the payment may come in. Format is yyyy-mm-dd',
        }),
        Type.Null(),
      ]),
    ),
    date_upper_bound: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The latest date the payment may come in. Format is yyyy-mm-dd',
        }),
        Type.Null(),
      ]),
    ),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
    }),
    internal_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the Internal Account for the expected payment',
    }),
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('ach'),
            Type.Literal('au_becs'),
            Type.Literal('bacs'),
            Type.Literal('book'),
            Type.Literal('card'),
            Type.Literal('chats'),
            Type.Literal('check'),
            Type.Literal('cross_border'),
            Type.Literal('dk_nets'),
            Type.Literal('eft'),
            Type.Literal('gb_fps'),
            Type.Literal('masav'),
            Type.Literal('mx_ccen'),
            Type.Literal('neft'),
            Type.Literal('nics'),
            Type.Literal('nz_becs'),
            Type.Literal('pl_elixir'),
            Type.Literal('rtp'),
            Type.Literal('se_bankgirot'),
            Type.Literal('sepa'),
            Type.Literal('sg_giro'),
            Type.Literal('sic'),
            Type.Literal('stablecoin'),
            Type.Literal('wire'),
            Type.Literal('zengin'),
          ],
          { description: 'One of ach, au_becs, bacs, book, check, eft, rtp, sepa, wire' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'reconciliation_rule_variable', additionalProperties: false, minProperties: 10 },
)

export type ReconciliationRuleVariable = Static<typeof ReconciliationRuleVariableSchema>

export const ExpectedPaymentTypeSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('ach'),
      Type.Literal('au_becs'),
      Type.Literal('bacs'),
      Type.Literal('book'),
      Type.Literal('card'),
      Type.Literal('chats'),
      Type.Literal('check'),
      Type.Literal('cross_border'),
      Type.Literal('dk_nets'),
      Type.Literal('eft'),
      Type.Literal('gb_fps'),
      Type.Literal('masav'),
      Type.Literal('mx_ccen'),
      Type.Literal('neft'),
      Type.Literal('nics'),
      Type.Literal('nz_becs'),
      Type.Literal('pl_elixir'),
      Type.Literal('rtp'),
      Type.Literal('se_bankgirot'),
      Type.Literal('sepa'),
      Type.Literal('sg_giro'),
      Type.Literal('sic'),
      Type.Literal('stablecoin'),
      Type.Literal('wire'),
      Type.Literal('zengin'),
    ],
    {
      ref: 'expected_payment_type',
      description: 'One of: ach, au_becs, bacs, book, check, eft, rtp, sepa, wire.',
    },
  ),
  Type.Null(),
])

export type ExpectedPaymentType = Static<typeof ExpectedPaymentTypeSchema>

export const ExpectedPaymentCreateRequestSchema = Type.Object(
  {
    amount_lower_bound: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        }),
        Type.Null(),
      ]),
    ),
    amount_reconciled: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        }),
        Type.Null(),
      ]),
    ),
    amount_reconciled_direction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
          description:
            'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
        }),
        Type.Null(),
      ]),
    ),
    amount_unreconciled: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        }),
        Type.Null(),
      ]),
    ),
    amount_unreconciled_direction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
          description:
            'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
        }),
        Type.Null(),
      ]),
    ),
    amount_upper_bound: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        }),
        Type.Null(),
      ]),
    ),
    counterparty_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The ID of the counterparty you expect for this payment.',
        }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(Type.Union([CurrencySchema, Type.Null()])),
    date_lower_bound: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The earliest date the payment may come in. Format: yyyy-mm-dd',
        }),
        Type.Null(),
      ]),
    ),
    date_upper_bound: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The latest date the payment may come in. Format: yyyy-mm-dd',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description for internal use.' }),
        Type.Null(),
      ]),
    ),
    direction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
          description:
            'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    internal_account_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The ID of the Internal Account for the expected payment.',
        }),
        Type.Null(),
      ]),
    ),
    ledger_transaction: Type.Optional(LedgerTransactionCreateRequestSchema),
    ledger_transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon expected payment creation. Once the expected payment is created, the status of the ledger transaction tracks the expected payment automatically.',
      }),
    ),
    line_items: Type.Optional(Type.Array(LineItemRequestSchema)),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    reconciliation_filters: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The reconciliation filters you have for this payment.' }),
        Type.Null(),
      ]),
    ),
    reconciliation_groups: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The reconciliation groups you have for this payment.' }),
        Type.Null(),
      ]),
    ),
    reconciliation_rule_variables: Type.Optional(
      Type.Array(ReconciliationRuleVariableSchema, {
        description: 'An array of reconciliation rule variables for this payment.',
      }),
    ),
    remittance_information: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
        }),
        Type.Null(),
      ]),
    ),
    statement_descriptor: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(ExpectedPaymentTypeSchema),
  },
  { ref: 'expected_payment_create_request' },
)

export type ExpectedPaymentCreateRequest = Static<typeof ExpectedPaymentCreateRequestSchema>

export const TransactionCreateRequestSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    ),
    amount_string: Type.Optional(
      Type.String({
        description:
          'The transaction amount as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    ),
    as_of_date: Type.Union([
      Type.String({ format: 'date', description: 'The date on which the transaction occurred.' }),
      Type.Null(),
    ]),
    direction: Type.String({ description: 'Either `credit` or `debit`.' }),
    internal_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the relevant Internal Account.',
    }),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    posted: Type.Optional(
      Type.Boolean({
        description: 'This field will be `true` if the transaction has posted to the account.',
      }),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('ach'),
            Type.Literal('au_becs'),
            Type.Literal('bacs'),
            Type.Literal('book'),
            Type.Literal('card'),
            Type.Literal('chats'),
            Type.Literal('check'),
            Type.Literal('cross_border'),
            Type.Literal('dk_nets'),
            Type.Literal('eft'),
            Type.Literal('gb_fps'),
            Type.Literal('masav'),
            Type.Literal('mx_ccen'),
            Type.Literal('neft'),
            Type.Literal('nics'),
            Type.Literal('nz_becs'),
            Type.Literal('pl_elixir'),
            Type.Literal('rtp'),
            Type.Literal('se_bankgirot'),
            Type.Literal('sepa'),
            Type.Literal('sg_giro'),
            Type.Literal('sic'),
            Type.Literal('stablecoin'),
            Type.Literal('wire'),
            Type.Literal('zengin'),
            Type.Literal('other'),
          ],
          {
            description:
              'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
          },
        ),
        Type.Null(),
      ]),
    ),
    vendor_code: Type.Union([
      Type.String({
        description:
          "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
      }),
      Type.Null(),
    ]),
    vendor_code_type: Type.Union([
      Type.String({
        description:
          'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
      }),
      Type.Null(),
    ]),
    vendor_customer_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An identifier given to this transaction by the bank, often `null`.',
        }),
        Type.Null(),
      ]),
    ),
    vendor_description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The transaction detail text that often appears in on your bank statement and in your banking portal.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'transaction_create_request',
    description: 'At least one of "amount" or "amount_string" is required.',
  },
)

export type TransactionCreateRequest = Static<typeof TransactionCreateRequestSchema>

export const PaymentOrderUpdateRequestSchema = Type.Object(
  {
    accounting: Type.Optional(AccountingSchema),
    accounting_category_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    accounting_ledger_class_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Optional(
      Type.Integer({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
      }),
    ),
    charge_bearer: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('shared'), Type.Literal('sender'), Type.Literal('receiver')], {
          description:
            'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        }),
        Type.Null(),
      ]),
    ),
    counterparty_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Required when receiving_account_id is passed the ID of an external account.',
        }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(CurrencySchema),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description for internal use.' }),
        Type.Null(),
      ]),
    ),
    direction: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description:
          "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
      }),
    ),
    effective_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      }),
    ),
    end_to_end_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
        }),
        Type.Null(),
      ]),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'RFP payments require an expires_at. This value must be past the effective_date.',
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    fallback_type: Type.Optional(
      Type.Literal('ach', {
        description:
          'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
      }),
    ),
    foreign_exchange_contract: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
        }),
        Type.Null(),
      ]),
    ),
    foreign_exchange_indicator: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('fixed_to_variable'), Type.Literal('variable_to_fixed')], {
          description:
            'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        }),
        Type.Null(),
      ]),
    ),
    line_items: Type.Optional(
      Type.Array(LineItemRequestSchema, {
        description: 'An array of line items that must sum up to the amount of the payment order.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    nsf_protected: Type.Optional(
      Type.Boolean({
        description:
          'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
      }),
    ),
    originating_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: "The ID of one of your organization's internal accounts.",
      }),
    ),
    originating_party_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.Optional(
              Type.Union([
                Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
                Type.Null(),
              ]),
            ),
            line1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            locality: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                }),
                Type.Null(),
              ]),
            ),
            postal_code: Type.Optional(
              Type.Union([
                Type.String({ description: 'The postal code of the address.' }),
                Type.Null(),
              ]),
            ),
            region: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
          },
        ),
        Type.Null(),
      ]),
    ),
    originating_party_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
        }),
        Type.Null(),
      ]),
    ),
    originating_secondary_party_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 35,
          description:
            "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
        }),
        Type.Null(),
      ]),
    ),
    priority: Type.Optional(
      Type.Union([Type.Literal('high'), Type.Literal('normal')], {
        description:
          'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      }),
    ),
    process_after: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
        }),
        Type.Null(),
      ]),
    ),
    purpose: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
        }),
        Type.Null(),
      ]),
    ),
    receiving_account: Type.Optional(
      Type.Object(
        {
          account_details: Type.Optional(
            Type.Array(
              Type.Object({
                account_number: Type.String(),
                account_number_type: Type.Optional(
                  Type.Union([
                    Type.Literal('arbitrum_address'),
                    Type.Literal('au_number'),
                    Type.Literal('avalanche_address'),
                    Type.Literal('base_address'),
                    Type.Literal('card_token'),
                    Type.Literal('clabe'),
                    Type.Literal('ethereum_address'),
                    Type.Literal('hk_number'),
                    Type.Literal('iban'),
                    Type.Literal('id_number'),
                    Type.Literal('nz_number'),
                    Type.Literal('other'),
                    Type.Literal('polygon_address'),
                    Type.Literal('sg_number'),
                    Type.Literal('solana_address'),
                  ]),
                ),
              }),
            ),
          ),
          account_type: Type.Optional(ExternalAccountTypeSchema),
          contact_details: Type.Optional(Type.Array(ContactDetailCreateRequestSchema)),
          external_id: Type.Optional(
            Type.Union([
              Type.String({
                description: 'An optional user-defined 180 character unique identifier.',
              }),
              Type.Null(),
            ]),
          ),
          ledger_account: Type.Optional(LedgerAccountCreateRequestSchema),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              }),
              Type.Null(),
            ]),
          ),
          party_address: Type.Optional(AddressRequestSchema),
          party_identifier: Type.Optional(Type.String()),
          party_name: Type.Optional(
            Type.String({
              description:
                "If this value isn't provided, it will be inherited from the counterparty's name.",
            }),
          ),
          party_type: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('business'), Type.Literal('individual')], {
                description: 'Either `individual` or `business`.',
              }),
              Type.Null(),
            ]),
          ),
          plaid_processor_token: Type.Optional(
            Type.String({
              description:
                "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
            }),
          ),
          routing_details: Type.Optional(
            Type.Array(
              Type.Object({
                payment_type: Type.Optional(
                  Type.Union([
                    Type.Literal('ach'),
                    Type.Literal('au_becs'),
                    Type.Literal('bacs'),
                    Type.Literal('book'),
                    Type.Literal('card'),
                    Type.Literal('chats'),
                    Type.Literal('check'),
                    Type.Literal('cross_border'),
                    Type.Literal('dk_nets'),
                    Type.Literal('eft'),
                    Type.Literal('gb_fps'),
                    Type.Literal('masav'),
                    Type.Literal('mx_ccen'),
                    Type.Literal('neft'),
                    Type.Literal('nics'),
                    Type.Literal('nz_becs'),
                    Type.Literal('pl_elixir'),
                    Type.Literal('rtp'),
                    Type.Literal('se_bankgirot'),
                    Type.Literal('sepa'),
                    Type.Literal('sg_giro'),
                    Type.Literal('sic'),
                    Type.Literal('stablecoin'),
                    Type.Literal('wire'),
                    Type.Literal('zengin'),
                  ]),
                ),
                routing_number: Type.String(),
                routing_number_type: Type.Union([
                  Type.Literal('aba'),
                  Type.Literal('au_bsb'),
                  Type.Literal('br_codigo'),
                  Type.Literal('ca_cpa'),
                  Type.Literal('chips'),
                  Type.Literal('cnaps'),
                  Type.Literal('dk_interbank_clearing_code'),
                  Type.Literal('gb_sort_code'),
                  Type.Literal('hk_interbank_clearing_code'),
                  Type.Literal('il_bank_code'),
                  Type.Literal('in_ifsc'),
                  Type.Literal('jp_zengin_code'),
                  Type.Literal('my_branch_code'),
                  Type.Literal('mx_bank_identifier'),
                  Type.Literal('nz_national_clearing_code'),
                  Type.Literal('pl_national_clearing_code'),
                  Type.Literal('se_bankgiro_clearing_code'),
                  Type.Literal('sg_interbank_clearing_code'),
                  Type.Literal('swift'),
                  Type.Literal('vasp'),
                  Type.Literal('za_national_clearing_code'),
                ]),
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
    receiving_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      }),
    ),
    reconciliation_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('unreconciled'),
          Type.Literal('tentatively_reconciled'),
          Type.Literal('reconciled'),
        ],
        { description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' },
      ),
    ),
    remittance_information: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
        }),
        Type.Null(),
      ]),
    ),
    send_remittance_advice: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
        }),
        Type.Null(),
      ]),
    ),
    statement_descriptor: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('approved'),
          Type.Literal('cancelled'),
          Type.Literal('completed'),
          Type.Literal('denied'),
          Type.Literal('failed'),
          Type.Literal('held'),
          Type.Literal('needs_approval'),
          Type.Literal('pending'),
          Type.Literal('processing'),
          Type.Literal('returned'),
          Type.Literal('reversed'),
          Type.Literal('sent'),
          Type.Literal('stopped'),
        ],
        {
          description:
            'To cancel a payment order, use `cancelled`. To redraft a returned payment order, use `approved`. To undo approval on a denied or approved payment order, use `needs_approval`.',
        },
      ),
    ),
    subtype: Type.Optional(PaymentOrderSubtypeSchema),
    type: Type.Optional(PaymentOrderTypeSchema),
    ultimate_originating_party_identifier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This represents the identifier by which the person is known to the receiver when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
        }),
        Type.Null(),
      ]),
    ),
    ultimate_originating_party_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This represents the name of the person that the payment is on behalf of when using the CIE subtype for ACH payments. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
        }),
        Type.Null(),
      ]),
    ),
    ultimate_receiving_party_identifier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This represents the name of the merchant that the payment is being sent to when using the CIE subtype for ACH payments. Only the first 22 characters of this string will be used. Any additional characters will be truncated.',
        }),
        Type.Null(),
      ]),
    ),
    ultimate_receiving_party_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This represents the identifier by which the merchant is known to the person initiating an ACH payment with CIE subtype. Only the first 15 characters of this string will be used. Any additional characters will be truncated.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'payment_order_update_request' },
)

export type PaymentOrderUpdateRequest = Static<typeof PaymentOrderUpdateRequestSchema>

export const ExpectedPaymentUpdateRequestSchema = Type.Object(
  {
    amount_lower_bound: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        }),
        Type.Null(),
      ]),
    ),
    amount_reconciled: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        }),
        Type.Null(),
      ]),
    ),
    amount_reconciled_direction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
          description:
            'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
        }),
        Type.Null(),
      ]),
    ),
    amount_unreconciled: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        }),
        Type.Null(),
      ]),
    ),
    amount_unreconciled_direction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
          description:
            'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
        }),
        Type.Null(),
      ]),
    ),
    amount_upper_bound: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        }),
        Type.Null(),
      ]),
    ),
    counterparty_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The ID of the counterparty you expect for this payment.',
        }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(Type.Union([CurrencySchema, Type.Null()])),
    date_lower_bound: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The earliest date the payment may come in. Format: yyyy-mm-dd',
        }),
        Type.Null(),
      ]),
    ),
    date_upper_bound: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The latest date the payment may come in. Format: yyyy-mm-dd',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description for internal use.' }),
        Type.Null(),
      ]),
    ),
    direction: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
          description:
            'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    internal_account_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The ID of the Internal Account for the expected payment.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    reconciliation_filters: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The reconciliation filters you have for this payment.' }),
        Type.Null(),
      ]),
    ),
    reconciliation_groups: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The reconciliation groups you have for this payment.' }),
        Type.Null(),
      ]),
    ),
    reconciliation_rule_variables: Type.Optional(
      Type.Array(ReconciliationRuleVariableSchema, {
        description: 'An array of reconciliation rule variables for this payment.',
      }),
    ),
    remittance_information: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
        }),
        Type.Null(),
      ]),
    ),
    statement_descriptor: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('reconciled', {
          description:
            "The Expected Payment's status can be updated from partially_reconciled to reconciled.",
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(ExpectedPaymentTypeSchema),
  },
  { ref: 'expected_payment_update_request' },
)

export type ExpectedPaymentUpdateRequest = Static<typeof ExpectedPaymentUpdateRequestSchema>

export const TransactionUpdateRequestSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      }),
    ),
  },
  { ref: 'transaction_update_request' },
)

export type TransactionUpdateRequest = Static<typeof TransactionUpdateRequestSchema>

export const LedgerTransactionUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description for internal use.' }),
        Type.Null(),
      ]),
    ),
    effective_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
      }),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
        }),
        Type.Null(),
      ]),
    ),
    ledger_entries: Type.Optional(
      Type.Array(LedgerEntryCreateRequestSchema, {
        description: 'An array of ledger entry objects.',
      }),
    ),
    ledgerable_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
    ),
    ledgerable_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('expected_payment'),
          Type.Literal('incoming_payment_detail'),
          Type.Literal('payment_order'),
          Type.Literal('return'),
          Type.Literal('reversal'),
        ],
        {
          description:
            'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('archived'), Type.Literal('pending'), Type.Literal('posted')], {
        description: 'To post a ledger transaction at creation, use `posted`.',
      }),
    ),
  },
  { ref: 'ledger_transaction_update_request' },
)

export type LedgerTransactionUpdateRequest = Static<typeof LedgerTransactionUpdateRequestSchema>

export const LedgerAccountUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the ledger account.' }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the ledger account.' })),
  },
  { ref: 'ledger_account_update_request' },
)

export type LedgerAccountUpdateRequest = Static<typeof LedgerAccountUpdateRequestSchema>

export const BulkRequestCreateRequestSchema = Type.Object(
  {
    action_type: Type.Union(
      [Type.Literal('create'), Type.Literal('update'), Type.Literal('delete')],
      { description: 'One of create, or update.' },
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    resource_type: Type.Union(
      [
        Type.Literal('payment_order'),
        Type.Literal('ledger_account'),
        Type.Literal('ledger_transaction'),
        Type.Literal('expected_payment'),
        Type.Literal('transaction'),
        Type.Literal('transaction_line_item'),
      ],
      { description: 'One of payment_order, expected_payment, or ledger_transaction.' },
    ),
    resources: Type.Array(
      Type.Union([
        PaymentOrderAsyncCreateRequestSchema,
        ExpectedPaymentCreateRequestSchema,
        LedgerTransactionCreateRequestSchema,
        LedgerAccountCreateRequestSchema,
        TransactionCreateRequestSchema,
        Type.Object({ id: Type.Optional(Type.String({ format: 'uuid' })) }),
        Type.Intersect([
          PaymentOrderUpdateRequestSchema,
          Type.Object({ id: Type.Optional(Type.String({ format: 'uuid' })) }),
        ]),
        Type.Intersect([
          ExpectedPaymentUpdateRequestSchema,
          Type.Object({ id: Type.Optional(Type.String({ format: 'uuid' })) }),
        ]),
        Type.Intersect([
          TransactionUpdateRequestSchema,
          Type.Object({ id: Type.Optional(Type.String({ format: 'uuid' })) }),
        ]),
        Type.Intersect([
          LedgerTransactionUpdateRequestSchema,
          Type.Object({ id: Type.Optional(Type.String({ format: 'uuid' })) }),
        ]),
        Type.Intersect([
          LedgerAccountUpdateRequestSchema,
          Type.Object({ id: Type.Optional(Type.String({ format: 'uuid' })) }),
        ]),
      ]),
      {
        description:
          'An array of objects where each object contains the input params for a single `action_type` request on a `resource_type` resource',
      },
    ),
  },
  { ref: 'bulk_request_create_request' },
)

export type BulkRequestCreateRequest = Static<typeof BulkRequestCreateRequestSchema>

export const HoldSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Optional(
      Type.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Additional metadata for the hold',
        }),
        Type.Null(),
      ]),
    ),
    object: Type.Literal('hold', { description: 'The type of object' }),
    reason: Type.Optional(
      Type.Union([Type.String({ description: 'The reason for the hold' }), Type.Null()]),
    ),
    resolution: Type.Optional(
      Type.Union([Type.String({ description: 'The resolution of the hold' }), Type.Null()]),
    ),
    resolved_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'When the hold was resolved' }),
        Type.Null(),
      ]),
    ),
    status: Type.Union([Type.Literal('active'), Type.Literal('resolved')], {
      description: 'The status of the hold',
    }),
    target_id: Type.String({ format: 'uuid', description: 'The ID of the target being held' }),
    target_type: Type.Literal('payment_order', { description: 'The type of target being held' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'hold', additionalProperties: false },
)

export type Hold = Static<typeof HoldSchema>

export const PaymentReferenceSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    reference_number: Type.String({ description: 'The vendor reference number.' }),
    reference_number_type: Type.Union(
      [
        Type.Literal('ach_original_trace_number'),
        Type.Literal('ach_trace_number'),
        Type.Literal('bankprov_payment_activity_date'),
        Type.Literal('bankprov_payment_id'),
        Type.Literal('blockchain_transaction_hash'),
        Type.Literal('blockchain_transaction_index'),
        Type.Literal('bnk_dev_prenotification_id'),
        Type.Literal('bnk_dev_transfer_id'),
        Type.Literal('bny_mellon_transaction_reference_number'),
        Type.Literal('bofa_end_to_end_id'),
        Type.Literal('bofa_neft_clearing_reference_number'),
        Type.Literal('bofa_transaction_id'),
        Type.Literal('check_number'),
        Type.Literal('chips_uid'),
        Type.Literal('citibank_reference_number'),
        Type.Literal('citibank_worldlink_clearing_system_reference_number'),
        Type.Literal('column_fx_quote_id'),
        Type.Literal('column_reversal_pair_transfer_id'),
        Type.Literal('column_transfer_id'),
        Type.Literal('cross_river_card_network'),
        Type.Literal('cross_river_card_trace_number'),
        Type.Literal('cross_river_core_transaction_id'),
        Type.Literal('cross_river_fed_batch_id'),
        Type.Literal('cross_river_payment_id'),
        Type.Literal('cross_river_retrieval_reference_id'),
        Type.Literal('cross_river_service_message'),
        Type.Literal('cross_river_transaction_id'),
        Type.Literal('currencycloud_conversion_id'),
        Type.Literal('currencycloud_payment_id'),
        Type.Literal('eft_trace_number'),
        Type.Literal('end_to_end_identification'),
        Type.Literal('evolve_core_batch'),
        Type.Literal('evolve_core_file_key'),
        Type.Literal('evolve_core_seq'),
        Type.Literal('evolve_transaction_id'),
        Type.Literal('fake_vendor_payment_id'),
        Type.Literal('fedwire_imad'),
        Type.Literal('fedwire_omad'),
        Type.Literal('first_republic_internal_id'),
        Type.Literal('goldman_sachs_collection_request_id'),
        Type.Literal('goldman_sachs_end_to_end_id'),
        Type.Literal('goldman_sachs_payment_request_id'),
        Type.Literal('goldman_sachs_request_id'),
        Type.Literal('goldman_sachs_unique_payment_id'),
        Type.Literal('instruction_identification'),
        Type.Literal('jpmc_ccn'),
        Type.Literal('jpmc_clearing_system_reference'),
        Type.Literal('jpmc_customer_reference_id'),
        Type.Literal('jpmc_end_to_end_id'),
        Type.Literal('jpmc_firm_root_id'),
        Type.Literal('jpmc_fx_trn_id'),
        Type.Literal('jpmc_p3_id'),
        Type.Literal('jpmc_payment_batch_id'),
        Type.Literal('jpmc_payment_information_id'),
        Type.Literal('jpmc_payment_returned_datetime'),
        Type.Literal('jpmc_transaction_reference_number'),
        Type.Literal('lob_check_id'),
        Type.Literal('other'),
        Type.Literal('partial_swift_mir'),
        Type.Literal('paxos_crypto_withdrawal_id'),
        Type.Literal('paxos_fiat_withdrawal_id'),
        Type.Literal('paxos_group_id'),
        Type.Literal('paxos_orchestration_id'),
        Type.Literal('paxos_transfer_id'),
        Type.Literal('pnc_clearing_reference'),
        Type.Literal('pnc_instruction_id'),
        Type.Literal('pnc_multipayment_id'),
        Type.Literal('pnc_payment_trace_id'),
        Type.Literal('pnc_request_for_payment_id'),
        Type.Literal('pnc_transaction_reference_number'),
        Type.Literal('rbc_wire_reference_id'),
        Type.Literal('return_identification'),
        Type.Literal('rtp_instruction_id'),
        Type.Literal('silvergate_payment_id'),
        Type.Literal('svb_end_to_end_id'),
        Type.Literal('svb_payment_id'),
        Type.Literal('swift_mir'),
        Type.Literal('swift_uetr'),
        Type.Literal('transaction_identification'),
        Type.Literal('turnkey_activity_id'),
        Type.Literal('turnkey_send_transaction_status_id'),
        Type.Literal('uetr'),
        Type.Literal('umb_product_partner_account_number'),
        Type.Literal('usbank_payment_application_reference_id'),
        Type.Literal('usbank_payment_id'),
        Type.Literal('usbank_pending_rtp_payment_id'),
        Type.Literal('usbank_posted_rtp_payment_id'),
        Type.Literal('wells_fargo_end_to_end_id'),
        Type.Literal('wells_fargo_payment_id'),
        Type.Literal('wells_fargo_trace_number'),
        Type.Literal('wells_fargo_uetr'),
        Type.Literal('western_alliance_payment_id'),
        Type.Literal('western_alliance_transaction_id'),
        Type.Literal('western_alliance_wire_confirmation_number'),
      ],
      { description: 'The type of the reference number. Referring to the vendor payment id.' },
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'payment_reference', additionalProperties: false, minProperties: 7 },
)

export type PaymentReference = Static<typeof PaymentReferenceSchema>

export const ReturnSchema = Type.Cyclic(
  {
    ReturnSchema: Type.Object(
      {
        additional_information: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Some returns may include additional information from the bank. In these cases, this string will be present.',
            }),
            Type.Null(),
          ]),
        ),
        amount: Type.Integer({
          description:
            "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
        }),
        code: Type.Union([
          Type.Union(
            [
              Type.Literal('901'),
              Type.Literal('902'),
              Type.Literal('903'),
              Type.Literal('904'),
              Type.Literal('905'),
              Type.Literal('907'),
              Type.Literal('908'),
              Type.Literal('909'),
              Type.Literal('910'),
              Type.Literal('911'),
              Type.Literal('912'),
              Type.Literal('914'),
              Type.Literal('C01'),
              Type.Literal('C02'),
              Type.Literal('C03'),
              Type.Literal('C05'),
              Type.Literal('C06'),
              Type.Literal('C07'),
              Type.Literal('C08'),
              Type.Literal('C09'),
              Type.Literal('C13'),
              Type.Literal('C14'),
              Type.Literal('R01'),
              Type.Literal('R02'),
              Type.Literal('R03'),
              Type.Literal('R04'),
              Type.Literal('R05'),
              Type.Literal('R06'),
              Type.Literal('R07'),
              Type.Literal('R08'),
              Type.Literal('R09'),
              Type.Literal('R10'),
              Type.Literal('R11'),
              Type.Literal('R12'),
              Type.Literal('R13'),
              Type.Literal('R14'),
              Type.Literal('R15'),
              Type.Literal('R16'),
              Type.Literal('R17'),
              Type.Literal('R18'),
              Type.Literal('R19'),
              Type.Literal('R20'),
              Type.Literal('R21'),
              Type.Literal('R22'),
              Type.Literal('R23'),
              Type.Literal('R24'),
              Type.Literal('R25'),
              Type.Literal('R26'),
              Type.Literal('R27'),
              Type.Literal('R28'),
              Type.Literal('R29'),
              Type.Literal('R30'),
              Type.Literal('R31'),
              Type.Literal('R32'),
              Type.Literal('R33'),
              Type.Literal('R34'),
              Type.Literal('R35'),
              Type.Literal('R36'),
              Type.Literal('R37'),
              Type.Literal('R38'),
              Type.Literal('R39'),
              Type.Literal('R40'),
              Type.Literal('R41'),
              Type.Literal('R42'),
              Type.Literal('R43'),
              Type.Literal('R44'),
              Type.Literal('R45'),
              Type.Literal('R46'),
              Type.Literal('R47'),
              Type.Literal('R50'),
              Type.Literal('R51'),
              Type.Literal('R52'),
              Type.Literal('R53'),
              Type.Literal('R61'),
              Type.Literal('R62'),
              Type.Literal('R67'),
              Type.Literal('R68'),
              Type.Literal('R69'),
              Type.Literal('R70'),
              Type.Literal('R71'),
              Type.Literal('R72'),
              Type.Literal('R73'),
              Type.Literal('R74'),
              Type.Literal('R75'),
              Type.Literal('R76'),
              Type.Literal('R77'),
              Type.Literal('R80'),
              Type.Literal('R81'),
              Type.Literal('R82'),
              Type.Literal('R83'),
              Type.Literal('R84'),
              Type.Literal('R85'),
              Type.Literal('currencycloud'),
            ],
            {
              description:
                'The return code. For ACH returns, this is the required ACH return code.',
            },
          ),
          Type.Null(),
        ]),
        corrections: Type.Union([
          Type.Object(
            {
              account_number: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The updated account number that should replace the one originally used on the outgoing payment.',
                  }),
                  Type.Null(),
                ]),
              ),
              company_id: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The updated company ID that should replace the one originally used on the outgoing payment.',
                  }),
                  Type.Null(),
                ]),
              ),
              company_name: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The updated company name that should replace the one originally used on the outgoing payment.',
                  }),
                  Type.Null(),
                ]),
              ),
              individual_identification_number: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The updated individual identification number that should replace the one originally used on the outgoing payment.',
                  }),
                  Type.Null(),
                ]),
              ),
              routing_number: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The updated routing number that should replace the one originally used on the outgoing payment.',
                  }),
                  Type.Null(),
                ]),
              ),
              transaction_code: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The updated account type code that should replace the one originally used on the outgoing payment.',
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
            },
          ),
          Type.Null(),
        ]),
        created_at: Type.String({ format: 'date-time' }),
        currency: CurrencySchema,
        current_return: Type.Union([Type.Ref('ReturnSchema'), Type.Null()]),
        data: Type.Optional(
          Type.Union([
            Type.Object(
              {},
              { description: 'The raw data from the return file that we get from the bank.' },
            ),
            Type.Null(),
          ]),
        ),
        date_of_death: Type.Union([
          Type.String({
            format: 'date',
            description:
              'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
          }),
          Type.Null(),
        ]),
        discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        failure_reason: Type.Union([
          Type.String({
            description:
              'If an originating return failed to be processed by the bank, a description of the failure reason will be available.',
          }),
          Type.Null(),
        ]),
        id: Type.String({ format: 'uuid' }),
        internal_account_id: Type.Union([
          Type.String({ format: 'uuid', description: 'The ID of the relevant Internal Account.' }),
          Type.Null(),
        ]),
        ledger_transaction_id: Type.Union([
          Type.String({
            format: 'uuid',
            description: 'The ID of the ledger transaction linked to the return.',
          }),
          Type.Null(),
        ]),
        live_mode: Type.Boolean({
          description:
            'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
        }),
        object: Type.String(),
        reason: Type.Union([
          Type.String({
            description:
              'Often the bank will provide an explanation for the return, which is a short human readable string.',
          }),
          Type.Null(),
        ]),
        reconciliation_status: Type.Union(
          [
            Type.Literal('unreconciled'),
            Type.Literal('tentatively_reconciled'),
            Type.Literal('reconciled'),
          ],
          { description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' },
        ),
        reference_numbers: Type.Array(PaymentReferenceSchema, {
          description: 'An array of Payment Reference objects.',
        }),
        returnable_id: Type.Union([
          Type.String({
            format: 'uuid',
            description: 'The ID of the object being returned or `null`.',
          }),
          Type.Null(),
        ]),
        returnable_type: Type.Union([
          Type.Union(
            [
              Type.Literal('incoming_payment_detail'),
              Type.Literal('payment_order'),
              Type.Literal('return'),
              Type.Literal('reversal'),
            ],
            { description: 'The type of object being returned or `null`.' },
          ),
          Type.Null(),
        ]),
        role: Type.Union([Type.Literal('originating'), Type.Literal('receiving')], {
          description: 'The role of the return, can be `originating` or `receiving`.',
        }),
        status: Type.Union(
          [
            Type.Literal('cancelled'),
            Type.Literal('completed'),
            Type.Literal('failed'),
            Type.Literal('pending'),
            Type.Literal('processing'),
            Type.Literal('returned'),
            Type.Literal('sent'),
          ],
          { description: 'The current status of the return.' },
        ),
        transaction_id: Type.Union([
          Type.String({
            format: 'uuid',
            description: 'The ID of the relevant Transaction or `null`.',
          }),
          Type.Null(),
        ]),
        transaction_line_item_id: Type.Union([
          Type.String({
            format: 'uuid',
            description: 'The ID of the relevant Transaction Line Item or `null`.',
          }),
          Type.Null(),
        ]),
        type: Type.Union(
          [
            Type.Literal('ach'),
            Type.Literal('ach_noc'),
            Type.Literal('au_becs'),
            Type.Literal('bacs'),
            Type.Literal('book'),
            Type.Literal('check'),
            Type.Literal('cross_border'),
            Type.Literal('eft'),
            Type.Literal('gb_fps'),
            Type.Literal('manual'),
            Type.Literal('neft'),
            Type.Literal('nz_becs'),
            Type.Literal('rtp'),
            Type.Literal('sepa'),
            Type.Literal('stablecoin'),
            Type.Literal('wire'),
            Type.Literal('zengin'),
          ],
          {
            description:
              'The type of return. Can be one of: `ach`, `ach_noc`, `au_becs`, `bacs`, `eft`, `manual`, `paper_item`, `wire`.',
          },
        ),
        updated_at: Type.String({ format: 'date-time' }),
      },
      { additionalProperties: false, minProperties: 25 },
    ),
  },
  'ReturnSchema',
  { ref: 'return' },
)

export type Return = Static<typeof ReturnSchema>

export const ForeignExchangeRateSchema = Type.Object(
  {
    base_amount: Type.Integer({
      description:
        'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
    }),
    base_currency: CurrencySchema,
    exponent: Type.Integer({
      description:
        'The exponent component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    }),
    rate_string: Type.String({ description: 'A string representation of the rate.' }),
    target_amount: Type.Integer({
      description:
        'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
    }),
    target_currency: CurrencySchema,
    value: Type.Integer({
      description:
        'The whole number component of the rate. The decimal is calculated as `value` / (10 ^ `exponent`).',
    }),
  },
  { ref: 'foreign_exchange_rate', additionalProperties: false },
)

export type ForeignExchangeRate = Static<typeof ForeignExchangeRateSchema>

export const ContactDetailSchema = Type.Object(
  {
    contact_identifier: Type.String(),
    contact_identifier_type: Type.Union([
      Type.Literal('email'),
      Type.Literal('phone_number'),
      Type.Literal('website'),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'contact_detail', additionalProperties: false, minProperties: 8 },
)

export type ContactDetail = Static<typeof ContactDetailSchema>

export const RoutingDetailSchema = Type.Object(
  {
    bank_address: AddressSchema,
    bank_name: Type.String({ description: 'The name of the bank.' }),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    payment_type: Type.Union([
      Type.Union(
        [
          Type.Literal('ach'),
          Type.Literal('au_becs'),
          Type.Literal('bacs'),
          Type.Literal('book'),
          Type.Literal('card'),
          Type.Literal('chats'),
          Type.Literal('check'),
          Type.Literal('cross_border'),
          Type.Literal('dk_nets'),
          Type.Literal('eft'),
          Type.Literal('gb_fps'),
          Type.Literal('masav'),
          Type.Literal('mx_ccen'),
          Type.Literal('neft'),
          Type.Literal('nics'),
          Type.Literal('nz_becs'),
          Type.Literal('pl_elixir'),
          Type.Literal('rtp'),
          Type.Literal('se_bankgirot'),
          Type.Literal('sepa'),
          Type.Literal('sg_giro'),
          Type.Literal('sic'),
          Type.Literal('stablecoin'),
          Type.Literal('wire'),
          Type.Literal('zengin'),
        ],
        {
          description:
            'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
        },
      ),
      Type.Null(),
    ]),
    routing_number: Type.String({ description: 'The routing number of the bank.' }),
    routing_number_type: Type.Union(
      [
        Type.Literal('aba'),
        Type.Literal('au_bsb'),
        Type.Literal('br_codigo'),
        Type.Literal('ca_cpa'),
        Type.Literal('chips'),
        Type.Literal('cnaps'),
        Type.Literal('dk_interbank_clearing_code'),
        Type.Literal('gb_sort_code'),
        Type.Literal('hk_interbank_clearing_code'),
        Type.Literal('il_bank_code'),
        Type.Literal('in_ifsc'),
        Type.Literal('jp_zengin_code'),
        Type.Literal('mx_bank_identifier'),
        Type.Literal('my_branch_code'),
        Type.Literal('nz_national_clearing_code'),
        Type.Literal('pl_national_clearing_code'),
        Type.Literal('se_bankgiro_clearing_code'),
        Type.Literal('sg_interbank_clearing_code'),
        Type.Literal('swift'),
        Type.Literal('vasp'),
        Type.Literal('za_national_clearing_code'),
      ],
      {
        description:
          'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
      },
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'routing_detail', additionalProperties: false, minProperties: 11 },
)

export type RoutingDetail = Static<typeof RoutingDetailSchema>

export const ConnectionSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
    vendor_customer_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'An identifier given to this connection by the bank.',
      }),
      Type.Null(),
    ]),
    vendor_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the bank or vendor.',
    }),
    vendor_name: Type.String({ description: 'A human-friendly name for the bank or vendor.' }),
  },
  { ref: 'connection', additionalProperties: false, minProperties: 9 },
)

export type Connection = Static<typeof ConnectionSchema>

export const InternalAccountSchema = Type.Object(
  {
    account_capabilities: Type.Array(AccountCapabilitySchema, {
      description:
        'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
    }),
    account_details: Type.Array(AccountDetailSchema, {
      description: 'An array of account detail objects.',
    }),
    account_type: Type.Union([
      Type.Union(
        [
          Type.Literal('cash'),
          Type.Literal('checking'),
          Type.Literal('general_ledger'),
          Type.Literal('hosted_wallet'),
          Type.Literal('loan'),
          Type.Literal('non_resident'),
          Type.Literal('other'),
          Type.Literal('overdraft'),
          Type.Literal('savings'),
          Type.Literal('self_hosted_wallet'),
        ],
        { description: 'Can be checking, savings or other.' },
      ),
      Type.Null(),
    ]),
    allowed_ach_debit_company_ids: Type.Union([
      Type.Array(Type.String(), {
        description:
          'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
      }),
      Type.Null(),
    ]),
    connection: ConnectionSchema,
    contra_ledger_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'If the internal account links to a contra ledger account in Modern Treasury, the id of the contra ledger account will be populated here.',
      }),
      Type.Null(),
    ]),
    counterparty_id: Type.Union([
      Type.String({ format: 'uuid', description: 'The Counterparty associated to this account.' }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    currency: CurrencySchema,
    debitable: Type.Union([
      Type.Boolean({
        description:
          'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
      }),
      Type.Null(),
    ]),
    external_id: Type.Union([
      Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    ledger_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'If the internal account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      }),
      Type.Null(),
    ]),
    legal_entity_id: Type.Union([
      Type.String({ format: 'uuid', description: 'The Legal Entity associated to this account.' }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Type.Union([Type.String({ description: 'A nickname for the account.' }), Type.Null()]),
    object: Type.String(),
    parent_account_id: Type.Union([
      Type.String({ format: 'uuid', description: 'The parent InternalAccount of this account.' }),
      Type.Null(),
    ]),
    party_address: AddressSchema,
    party_name: Type.String({
      description: 'The legal name of the entity which owns the account.',
    }),
    party_type: Type.Union([
      Type.Union([Type.Literal('business'), Type.Literal('individual')], {
        description:
          'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
      }),
      Type.Null(),
    ]),
    routing_details: Type.Array(RoutingDetailSchema, {
      description: 'An array of routing detail objects.',
    }),
    status: Type.Union([
      Type.Union(
        [
          Type.Literal('active'),
          Type.Literal('closed'),
          Type.Literal('pending_activation'),
          Type.Literal('pending_closure'),
          Type.Literal('suspended'),
        ],
        { description: 'The internal account status.' },
      ),
      Type.Null(),
    ]),
    title: Type.String({
      description:
        'The account title at the financial institution. Defaults to the party name unless a custom title was set on creation. Custom titles are only applicable to accounts created under supported connections.',
    }),
    updated_at: Type.String({ format: 'date-time' }),
    vendor_id: Type.Union([
      Type.String({ description: 'The vendor ID associated with this account.' }),
      Type.Null(),
    ]),
  },
  { ref: 'internal_account', additionalProperties: false, minProperties: 26 },
)

export type InternalAccount = Static<typeof InternalAccountSchema>

export const VirtualAccountSchema = Type.Object(
  {
    account_details: Type.Array(AccountDetailSchema, {
      description: 'An array of account detail objects.',
    }),
    counterparty_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of a counterparty that the virtual account belongs to. Optional.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    credit_ledger_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of a credit normal ledger account. When money enters the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
      }),
      Type.Null(),
    ]),
    debit_ledger_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
      }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({ description: 'An optional free-form description for internal use.' }),
      Type.Null(),
    ]),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    external_id: Type.Union([
      Type.String({ description: 'A user-defined identifier for the virtual account.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    internal_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the internal account that the virtual account is in.',
    }),
    ledger_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'If the virtual account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Type.String({ description: 'The name of the virtual account.' }),
    object: Type.String(),
    party_address: Type.Union([AddressSchema, Type.Null()]),
    routing_details: Type.Array(RoutingDetailSchema, {
      description:
        'An array of routing detail objects. These will be the routing details of the internal account.',
    }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'virtual_account', additionalProperties: false, minProperties: 18 },
)

export type VirtualAccount = Static<typeof VirtualAccountSchema>

export const PaymentOrderSchema = Type.Object(
  {
    accounting: AccountingSchema,
    accounting_category_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      Type.Null(),
    ]),
    accounting_ledger_class_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      Type.Null(),
    ]),
    amount: Type.Integer({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    }),
    batch_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of the batch in which the payment order is included. Only populated after the payment order begins processing.',
      }),
      Type.Null(),
    ]),
    charge_bearer: Type.Union([
      Type.Union([Type.Literal('shared'), Type.Literal('sender'), Type.Literal('receiver')], {
        description:
          'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
      }),
      Type.Null(),
    ]),
    counterparty_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'If the payment order is tied to a specific Counterparty, their id will appear, otherwise `null`.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    currency: CurrencySchema,
    current_hold: Type.Union([HoldSchema, Type.Null()]),
    current_return: Type.Union([ReturnSchema, Type.Null()]),
    description: Type.Union([
      Type.String({ description: 'An optional description for internal use.' }),
      Type.Null(),
    ]),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    effective_date: Type.String({
      format: 'date',
      description:
        "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
    }),
    expires_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'RFP payments require an expires_at. This value must be past the effective_date.',
      }),
      Type.Null(),
    ]),
    external_id: Type.Union([
      Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      Type.Null(),
    ]),
    foreign_exchange_contract: Type.Union([
      Type.String({
        description:
          'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
      }),
      Type.Null(),
    ]),
    foreign_exchange_indicator: Type.Union([
      Type.Union([Type.Literal('fixed_to_variable'), Type.Literal('variable_to_fixed')], {
        description:
          'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
      }),
      Type.Null(),
    ]),
    foreign_exchange_rate: Type.Union([ForeignExchangeRateSchema, Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    ledger_transaction_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the ledger transaction linked to the payment order.',
      }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    nsf_protected: Type.Boolean({
      description:
        'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
    }),
    object: Type.String(),
    originating_account_id: Type.String({
      format: 'uuid',
      description: "The ID of one of your organization's internal accounts.",
    }),
    originating_account_type: Type.Union([
      Type.Literal('internal_account'),
      Type.Literal('virtual_account'),
    ]),
    originating_party_address: Type.Union([
      Type.Object(
        {
          country: Type.Optional(
            Type.Union([
              Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
              Type.Null(),
            ]),
          ),
          line1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          locality: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
              Type.Null(),
            ]),
          ),
          postal_code: Type.Optional(
            Type.Union([
              Type.String({ description: 'The postal code of the address.' }),
              Type.Null(),
            ]),
          ),
          region: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          description:
            'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
        },
      ),
      Type.Null(),
    ]),
    originating_party_name: Type.Union([
      Type.String({
        description:
          "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
      }),
      Type.Null(),
    ]),
    originating_secondary_party_name: Type.Union([
      Type.String({
        maxLength: 35,
        description:
          "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
      }),
      Type.Null(),
    ]),
    priority: Type.Union([Type.Literal('high'), Type.Literal('normal')], {
      description:
        'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
    }),
    process_after: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
      }),
      Type.Null(),
    ]),
    purpose: Type.Union([
      Type.String({
        description:
          'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
      }),
      Type.Null(),
    ]),
    receiving_account: Type.Union([
      Type.Union(
        [
          Type.Object(
            {
              account_details: Type.Optional(Type.Array(AccountDetailSchema)),
              account_type: Type.Optional(ExternalAccountTypeSchema),
              card_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
              contact_details: Type.Optional(Type.Array(ContactDetailSchema)),
              created_at: Type.Optional(Type.String({ format: 'date-time' })),
              discarded_at: Type.Optional(
                Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              ),
              external_id: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'An optional user-defined 180 character unique identifier.',
                  }),
                  Type.Null(),
                ]),
              ),
              id: Type.Optional(Type.String({ format: 'uuid' })),
              ledger_account_id: Type.Optional(
                Type.Union([
                  Type.String({
                    format: 'uuid',
                    description:
                      'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
                  }),
                  Type.Null(),
                ]),
              ),
              live_mode: Type.Optional(
                Type.Boolean({
                  description:
                    'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
                }),
              ),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  description:
                    'Additional data represented as key-value pairs. Both the key and value must be strings.',
                  examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
                }),
              ),
              name: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "A nickname for the external account. This is only for internal usage and won't affect any payments",
                  }),
                  Type.Null(),
                ]),
              ),
              object: Type.Optional(Type.String()),
              party_address: Type.Optional(AddressSchema),
              party_name: Type.Optional(
                Type.String({
                  description: 'The legal name of the entity which owns the account.',
                }),
              ),
              party_type: Type.Optional(
                Type.Union([
                  Type.Union([Type.Literal('business'), Type.Literal('individual')], {
                    description: 'Either `individual` or `business`.',
                  }),
                  Type.Null(),
                ]),
              ),
              routing_details: Type.Optional(Type.Array(RoutingDetailSchema)),
              updated_at: Type.Optional(Type.String({ format: 'date-time' })),
              verification_source: Type.Optional(
                Type.Union([
                  Type.Union([
                    Type.Literal('ach_prenote'),
                    Type.Literal('microdeposits'),
                    Type.Literal('plaid'),
                  ]),
                  Type.Null(),
                ]),
              ),
              verification_status: Type.Optional(
                Type.Union([
                  Type.Literal('pending_verification'),
                  Type.Literal('unverified'),
                  Type.Literal('verified'),
                ]),
              ),
            },
            { additionalProperties: false, minProperties: 20 },
          ),
          InternalAccountSchema,
        ],
        {
          description: 'The receiving account. Can be an `external_account` or `internal_account`.',
          deprecated: true,
        },
      ),
      Type.Null(),
    ]),
    receiving_account_id: Type.String({
      format: 'uuid',
      description: 'The receiving account ID. Can be an `external_account` or `internal_account`.',
    }),
    receiving_account_type: Type.Union([
      Type.Literal('internal_account'),
      Type.Literal('external_account'),
    ]),
    reconciliation_status: Type.Union(
      [
        Type.Literal('unreconciled'),
        Type.Literal('tentatively_reconciled'),
        Type.Literal('reconciled'),
      ],
      { description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' },
    ),
    reference_numbers: Type.Array(PaymentReferenceSchema),
    remittance_information: Type.Union([
      Type.String({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
      Type.Null(),
    ]),
    send_remittance_advice: Type.Union([
      Type.Boolean({
        description:
          'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
      }),
      Type.Null(),
    ]),
    statement_descriptor: Type.Union([
      Type.String({
        description:
          "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
      }),
      Type.Null(),
    ]),
    status: Type.Union(
      [
        Type.Literal('approved'),
        Type.Literal('cancelled'),
        Type.Literal('completed'),
        Type.Literal('denied'),
        Type.Literal('failed'),
        Type.Literal('held'),
        Type.Literal('needs_approval'),
        Type.Literal('pending'),
        Type.Literal('processing'),
        Type.Literal('returned'),
        Type.Literal('reversed'),
        Type.Literal('sent'),
        Type.Literal('stopped'),
      ],
      { description: 'The current status of the payment order.' },
    ),
    subtype: PaymentOrderSubtypeSchema,
    transaction_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'The IDs of all the transactions associated to this payment order. Usually, you will only have a single transaction ID. However, if a payment order initially results in a Return, but gets redrafted and is later successfully completed, it can have many transactions.',
    }),
    type: PaymentOrderTypeSchema,
    ultimate_originating_account: Type.Union([
      Type.Union([VirtualAccountSchema, InternalAccountSchema], {
        description:
          'The account to which the originating of this payment should be attributed to. Can be a `virtual_account` or `internal_account`.',
      }),
      Type.Null(),
    ]),
    ultimate_originating_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      }),
      Type.Null(),
    ]),
    ultimate_originating_account_type: Type.Union([
      Type.Union([Type.Literal('internal_account'), Type.Literal('virtual_account')]),
      Type.Null(),
    ]),
    ultimate_originating_party_identifier: Type.Union([
      Type.String({ description: 'Identifier of the ultimate originator of the payment order.' }),
      Type.Null(),
    ]),
    ultimate_originating_party_name: Type.Union([
      Type.String({ description: 'Name of the ultimate originator of the payment order.' }),
      Type.Null(),
    ]),
    ultimate_receiving_party_identifier: Type.Union([Type.String(), Type.Null()]),
    ultimate_receiving_party_name: Type.Union([Type.String(), Type.Null()]),
    updated_at: Type.String({ format: 'date-time' }),
    vendor_attributes: Type.Union([
      Type.Object(
        {},
        {
          description:
            'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
        },
      ),
      Type.Null(),
    ]),
    vendor_failure_reason: Type.Union([
      Type.String({
        description:
          "This field will be populated if a vendor failure occurs. Logic shouldn't be built on its value as it is free-form.",
      }),
      Type.Null(),
    ]),
  },
  { ref: 'payment_order', additionalProperties: false, minProperties: 55 },
)

export type PaymentOrder = Static<typeof PaymentOrderSchema>

export const ExpectedPaymentSchema = Type.Object(
  {
    amount_lower_bound: Type.Union([
      Type.Integer({
        description:
          "The lowest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      Type.Null(),
    ]),
    amount_reconciled: Type.Union([
      Type.Integer({
        description:
          "The amount reconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      Type.Null(),
    ]),
    amount_reconciled_direction: Type.Union([
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description:
          'One of credit or debit. Indicates whether amount_reconciled is a credit or debit amount.',
      }),
      Type.Null(),
    ]),
    amount_unreconciled: Type.Union([
      Type.Integer({
        description:
          "The amount that remains unreconciled for this expected payment. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      Type.Null(),
    ]),
    amount_unreconciled_direction: Type.Union([
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description:
          'One of credit or debit. Indicates whether amount_unreconciled is a credit or debit amount.',
      }),
      Type.Null(),
    ]),
    amount_upper_bound: Type.Union([
      Type.Integer({
        description:
          "The highest amount this expected payment may be equal to. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
      Type.Null(),
    ]),
    counterparty_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the counterparty you expect for this payment.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    currency: Type.Union([CurrencySchema, Type.Null()]),
    date_lower_bound: Type.Union([
      Type.String({
        format: 'date',
        description: 'The earliest date the payment may come in. Format: yyyy-mm-dd',
      }),
      Type.Null(),
    ]),
    date_upper_bound: Type.Union([
      Type.String({
        format: 'date',
        description: 'The latest date the payment may come in. Format: yyyy-mm-dd',
      }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({ description: 'An optional description for internal use.' }),
      Type.Null(),
    ]),
    direction: Type.Union([
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description:
          'One of credit or debit. When you are receiving money, use credit. When you are being charged, use debit.',
      }),
      Type.Null(),
    ]),
    external_id: Type.Union([
      Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    internal_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the Internal Account for the expected payment.',
      }),
      Type.Null(),
    ]),
    ledger_transaction_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the ledger transaction linked to the expected payment.',
      }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    reconciliation_filters: Type.Union([
      Type.Object({}, { description: 'The reconciliation filters you have for this payment.' }),
      Type.Null(),
    ]),
    reconciliation_groups: Type.Union([
      Type.Object({}, { description: 'The reconciliation groups you have for this payment.' }),
      Type.Null(),
    ]),
    reconciliation_method: Type.Union([
      Type.Union([Type.Literal('automatic'), Type.Literal('manual')], {
        description:
          'One of manual if this expected payment was manually reconciled in the dashboard, automatic if it was automatically reconciled by Modern Treasury, or null if it is unreconciled.',
      }),
      Type.Null(),
    ]),
    reconciliation_rule_variables: Type.Array(ReconciliationRuleVariableSchema, {
      description: 'An array of reconciliation rule variables for this payment.',
    }),
    remittance_information: Type.Union([
      Type.String({
        description:
          'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
      }),
      Type.Null(),
    ]),
    statement_descriptor: Type.Union([
      Type.String({
        description:
          'The statement description you expect to see on the transaction. For ACH payments, this will be the full line item passed from the bank. For wire payments, this will be the OBI field on the wire. For check payments, this will be the memo field.',
      }),
      Type.Null(),
    ]),
    status: Type.Union(
      [
        Type.Literal('archived'),
        Type.Literal('partially_reconciled'),
        Type.Literal('reconciled'),
        Type.Literal('unreconciled'),
      ],
      { description: 'One of unreconciled, partially_reconciled, reconciled, or archived.' },
    ),
    transaction_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the Transaction this expected payment object has been matched to.',
      }),
      Type.Null(),
    ]),
    transaction_line_item_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of the Transaction Line Item this expected payment has been matched to.',
      }),
      Type.Null(),
    ]),
    type: ExpectedPaymentTypeSchema,
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'expected_payment', additionalProperties: false, minProperties: 31 },
)

export type ExpectedPayment = Static<typeof ExpectedPaymentSchema>

export const LedgerBalanceSchema = Type.Object(
  {
    amount: Type.Integer(),
    amount_string: Type.String(),
    credits: Type.Integer(),
    credits_string: Type.String(),
    currency: Type.String({ description: 'The currency of the ledger account.' }),
    currency_exponent: Type.Integer({
      description: 'The currency exponent of the ledger account.',
    }),
    debits: Type.Integer(),
    debits_string: Type.String(),
  },
  { ref: 'ledger_balance', additionalProperties: false, minProperties: 8 },
)

export type LedgerBalance = Static<typeof LedgerBalanceSchema>

export const LedgerBalancesSchema = Type.Object(
  {
    available_balance: LedgerBalanceSchema,
    pending_balance: LedgerBalanceSchema,
    posted_balance: LedgerBalanceSchema,
  },
  { ref: 'ledger_balances', additionalProperties: false, minProperties: 3 },
)

export type LedgerBalances = Static<typeof LedgerBalancesSchema>

export const LedgerEntrySchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
    amount_string: Type.String({
      description:
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    created_at: Type.String({ format: 'date-time' }),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    effective_at: Type.String({
      format: 'date-time',
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    id: Type.String({ format: 'uuid' }),
    ledger_account_currency: Type.String({ description: 'The currency of the ledger account.' }),
    ledger_account_currency_exponent: Type.Integer({
      description: 'The currency exponent of the ledger account.',
    }),
    ledger_account_id: Type.String({
      format: 'uuid',
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    ledger_account_lock_version: Type.Union([
      Type.Integer({
        description:
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      }),
      Type.Null(),
    ]),
    ledger_transaction_id: Type.String({
      description: 'The ledger transaction that this ledger entry is associated with.',
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    resulting_ledger_account_balances: Type.Union([LedgerBalancesSchema, Type.Null()]),
    status: Type.Union(
      [Type.Literal('archived'), Type.Literal('pending'), Type.Literal('posted')],
      {
        description:
          'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
      },
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ledger_entry', additionalProperties: false, minProperties: 18 },
)

export type LedgerEntry = Static<typeof LedgerEntrySchema>

export const LedgerTransactionSchema = Type.Object(
  {
    archived_reason: Type.Union([
      Type.String({
        description:
          "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    description: Type.Union([
      Type.String({ description: 'An optional description for internal use.' }),
      Type.Null(),
    ]),
    effective_at: Type.String({
      format: 'date-time',
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    effective_date: Type.String({
      format: 'date',
      description:
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
    }),
    external_id: Type.Union([
      Type.String({
        description:
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    ledger_entries: Type.Array(LedgerEntrySchema, {
      description: 'An array of ledger entry objects.',
    }),
    ledger_id: Type.String({
      format: 'uuid',
      description: 'The ID of the ledger this ledger transaction belongs to.',
    }),
    ledgerable_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
      Type.Null(),
    ]),
    ledgerable_type: Type.Union([
      Type.Union(
        [
          Type.Literal('expected_payment'),
          Type.Literal('incoming_payment_detail'),
          Type.Literal('payment_order'),
          Type.Literal('return'),
          Type.Literal('reversal'),
        ],
        {
          description:
            'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
        },
      ),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    partially_posts_ledger_transaction_id: Type.Union([
      Type.String({
        description:
          'The ID of the ledger transaction that this ledger transaction partially posts.',
      }),
      Type.Null(),
    ]),
    posted_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
      }),
      Type.Null(),
    ]),
    reversed_by_ledger_transaction_id: Type.Union([
      Type.String({
        description: 'The ID of the ledger transaction that reversed this ledger transaction.',
      }),
      Type.Null(),
    ]),
    reverses_ledger_transaction_id: Type.Union([
      Type.String({
        description:
          'The ID of the original ledger transaction that this ledger transaction reverses.',
      }),
      Type.Null(),
    ]),
    status: Type.Union(
      [Type.Literal('archived'), Type.Literal('pending'), Type.Literal('posted')],
      { description: 'To post a ledger transaction at creation, use `posted`.' },
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ledger_transaction', additionalProperties: false, minProperties: 20 },
)

export type LedgerTransaction = Static<typeof LedgerTransactionSchema>

export const LedgerBalancesWithEffectiveAtSchema = Type.Object(
  {
    available_balance: LedgerBalanceSchema,
    effective_at_lower_bound: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The inclusive lower bound of the effective_at timestamp for the returned balances.',
      }),
      Type.Null(),
    ]),
    effective_at_upper_bound: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The exclusive upper bound of the effective_at timestamp for the returned balances.',
      }),
      Type.Null(),
    ]),
    pending_balance: LedgerBalanceSchema,
    posted_balance: LedgerBalanceSchema,
  },
  { ref: 'ledger_balances_with_effective_at', additionalProperties: false, minProperties: 5 },
)

export type LedgerBalancesWithEffectiveAt = Static<typeof LedgerBalancesWithEffectiveAtSchema>

export const LedgerAccountSchema = Type.Object(
  {
    balances: LedgerBalancesWithEffectiveAtSchema,
    created_at: Type.String({ format: 'date-time' }),
    description: Type.Union([
      Type.String({ description: 'The description of the ledger account.' }),
      Type.Null(),
    ]),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    external_id: Type.Union([
      Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    ledger_id: Type.String({
      format: 'uuid',
      description: 'The id of the ledger that this account belongs to.',
    }),
    ledgerable_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'If the ledger account links to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
      Type.Null(),
    ]),
    ledgerable_type: Type.Union([
      Type.Union(
        [
          Type.Literal('external_account'),
          Type.Literal('internal_account'),
          Type.Literal('virtual_account'),
        ],
        {
          description:
            'If the ledger account links to another object in Modern Treasury, the type will be populated here, otherwise null. The value is one of internal_account or external_account.',
        },
      ),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    lock_version: Type.Integer({ description: 'Lock version of the ledger account.' }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Type.String({ description: 'The name of the ledger account.' }),
    normal_balance: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description: 'The normal balance of the ledger account.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ledger_account', additionalProperties: false, minProperties: 16 },
)

export type LedgerAccount = Static<typeof LedgerAccountSchema>

export const TransactionSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    amount_string: Type.String({
      description:
        'The amount of the transaction as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    as_of_date: Type.Union([
      Type.String({ format: 'date', description: 'The date on which the transaction occurred.' }),
      Type.Null(),
    ]),
    as_of_time: Type.Union([
      Type.String({
        format: 'time',
        description:
          'The time on which the transaction occurred. Depending on the granularity of the timestamp information received from the bank, it may be `null`.',
      }),
      Type.Null(),
    ]),
    as_of_timezone: Type.Union([
      Type.String({
        description:
          'The timezone in which the `as_of_time` is represented. Can be `null` if the bank does not provide timezone info.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    currency: CurrencySchema,
    custom_identifiers: Type.Record(Type.String(), Type.String(), {
      description:
        'An object containing key-value pairs, each with a custom identifier as the key and a string value.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    details: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'This field contains additional information that the bank provided about the transaction. This is structured data. Some of the data in here might overlap with what is in the `vendor_description`. For example, the OBI could be a part of the vendor description, and it would also be included in here. The attributes that are passed through the details field will vary based on your banking partner. Currently, the following keys may be in the details object: `originator_name`, `originator_to_beneficiary_information`.',
      }),
    ),
    direction: Type.String({ description: 'Either `credit` or `debit`.' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    foreign_exchange_rate: Type.Union([ForeignExchangeRateSchema, Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    internal_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the relevant Internal Account.',
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    posted: Type.Boolean({
      description: 'This field will be `true` if the transaction has posted to the account.',
    }),
    reconciled: Type.Boolean({
      description:
        "This field will be `true` if a transaction is reconciled by the Modern Treasury system. This means that it has transaction line items that sum up to the transaction's amount.",
    }),
    type: Type.Union(
      [
        Type.Literal('ach'),
        Type.Literal('au_becs'),
        Type.Literal('bacs'),
        Type.Literal('book'),
        Type.Literal('card'),
        Type.Literal('chats'),
        Type.Literal('check'),
        Type.Literal('cross_border'),
        Type.Literal('dk_nets'),
        Type.Literal('eft'),
        Type.Literal('gb_fps'),
        Type.Literal('masav'),
        Type.Literal('mx_ccen'),
        Type.Literal('neft'),
        Type.Literal('nics'),
        Type.Literal('nz_becs'),
        Type.Literal('pl_elixir'),
        Type.Literal('rtp'),
        Type.Literal('se_bankgirot'),
        Type.Literal('sepa'),
        Type.Literal('sg_giro'),
        Type.Literal('sic'),
        Type.Literal('stablecoin'),
        Type.Literal('wire'),
        Type.Literal('zengin'),
        Type.Literal('other'),
      ],
      {
        description:
          'The type of the transaction. Examples could be `card, `ach`, `wire`, `check`, `rtp`, or `book`.',
      },
    ),
    updated_at: Type.String({ format: 'date-time' }),
    vendor_code: Type.Union([
      Type.String({
        description:
          "When applicable, the bank-given code that determines the transaction's category. For most banks this is the BAI2/BTRS transaction code.",
      }),
      Type.Null(),
    ]),
    vendor_code_type: Type.Union([
      Type.Union(
        [
          Type.Literal('bai2'),
          Type.Literal('banking_circle'),
          Type.Literal('bankprov'),
          Type.Literal('bnk_dev'),
          Type.Literal('cleartouch'),
          Type.Literal('coinbase_prime'),
          Type.Literal('column'),
          Type.Literal('cross_river'),
          Type.Literal('currencycloud'),
          Type.Literal('dwolla'),
          Type.Literal('evolve'),
          Type.Literal('fake_vendor'),
          Type.Literal('goldman_sachs'),
          Type.Literal('iso20022'),
          Type.Literal('jpmc'),
          Type.Literal('modern_treasury'),
          Type.Literal('mx'),
          Type.Literal('one_money'),
          Type.Literal('paxos'),
          Type.Literal('paypal'),
          Type.Literal('pnc'),
          Type.Literal('silvergate'),
          Type.Literal('swift'),
          Type.Literal('turnkey'),
          Type.Literal('us_bank'),
          Type.Literal('user'),
          Type.Literal('western_alliance'),
        ],
        {
          description:
            'The type of `vendor_code` being reported. Can be one of `bai2`, `bankprov`, `bnk_dev`, `cleartouch`, `currencycloud`, `cross_river`, `dwolla`, `evolve`, `goldman_sachs`, `iso20022`, `jpmc`, `mx`, `silvergate`, `swift`, `us_bank`, or others.',
        },
      ),
      Type.Null(),
    ]),
    vendor_customer_id: Type.Union([
      Type.String({
        description: 'An identifier given to this transaction by the bank, often `null`.',
      }),
      Type.Null(),
    ]),
    vendor_description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The transaction detail text that often appears in on your bank statement and in your banking portal.',
        }),
        Type.Null(),
      ]),
    ),
    vendor_id: Type.Union([
      Type.String({ description: 'An identifier given to this transaction by the bank.' }),
      Type.Null(),
    ]),
  },
  { ref: 'transaction', additionalProperties: false, minProperties: 24 },
)

export type Transaction = Static<typeof TransactionSchema>

export const BulkResultSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    entity: Type.Union(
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
    entity_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier for the result entity object.',
    }),
    entity_type: Type.Union(
      [
        Type.Literal('payment_order'),
        Type.Literal('ledger_account'),
        Type.Literal('ledger_transaction'),
        Type.Literal('expected_payment'),
        Type.Literal('transaction'),
        Type.Literal('transaction_line_item'),
        Type.Literal('bulk_error'),
      ],
      {
        description:
          'The type of the result entity object. For a successful bulk result, this is the same as the `resource_type` of the bulk request. For a failed bulk result, this is always bulk_error',
      },
    ),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    request_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier for the request that created this bulk result. This is the ID of the bulk request when `request_type` is bulk_request',
    }),
    request_params: Type.Union([
      Type.Record(Type.String(), Type.String(), {
        description:
          'An optional object that contains the provided input params for the request that created this result. This is an item in the `resources` array for the bulk_request',
      }),
      Type.Null(),
    ]),
    request_type: Type.Literal('bulk_request', {
      description:
        'The type of the request that created this result. bulk_request is the only supported `request_type`',
    }),
    status: Type.Union(
      [Type.Literal('pending'), Type.Literal('successful'), Type.Literal('failed')],
      { description: 'One of successful or failed.' },
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'bulk_result', additionalProperties: false, minProperties: 12 },
)

export type BulkResult = Static<typeof BulkResultSchema>

export const RequestedActionSchema = Type.Object(
  {
    category: Type.Union(
      [
        Type.Literal('onboarding_articles_of_incorporation_failure'),
        Type.Literal('onboarding_business_registry_verification_failure'),
        Type.Literal('onboarding_database_failure'),
        Type.Literal('onboarding_proof_of_address_failure'),
        Type.Literal('onboarding_ssn_check_failure'),
        Type.Literal('onboarding_tin_check_failure'),
      ],
      { description: 'The category of the requested action.' },
    ),
    created_at: Type.String({ format: 'date-time' }),
    field: Type.Union([
      Type.Union(
        [
          Type.Literal('articles_of_incorporation'),
          Type.Literal('ein_letter'),
          Type.Literal('legal_entity_details'),
          Type.Literal('proof_of_address'),
        ],
        { description: 'The field that needs to be corrected or provided, if any.' },
      ),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    instructions: Type.Union([
      Type.String({ description: 'Instructions on how to resolve the requested action.' }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    reasons: Type.Array(Type.String(), { description: 'The reasons the action was requested.' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'requested_action', additionalProperties: false, minProperties: 9 },
)

export type RequestedAction = Static<typeof RequestedActionSchema>

export const CaseSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    requested_actions: Type.Array(RequestedActionSchema, {
      description: 'The pending actions requested to resolve the case.',
    }),
    resolved_actions: Type.Array(RequestedActionSchema, {
      description: 'The requested actions that have been resolved.',
    }),
    status: Type.Union([Type.Literal('open'), Type.Literal('resolved')], {
      description: 'The status of the case.',
    }),
    subject_id: Type.String({
      format: 'uuid',
      description: 'The ID of the object the case is about.',
    }),
    subject_type: Type.String({ description: 'The type of the object the case is about.' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'case', additionalProperties: false, minProperties: 10 },
)

export type Case = Static<typeof CaseSchema>

export const CaseResolveRequestSchema = Type.Object(
  {
    category: Type.Optional(
      Type.Union([
        Type.Literal('onboarding.proof_of_address_failure'),
        Type.Literal('onboarding.business_registry_verification_failure'),
        Type.Literal('onboarding.tin_check_failure'),
        Type.Literal('onboarding.ssn_check_failure'),
        Type.Literal('onboarding.database_failure'),
      ]),
    ),
  },
  { ref: 'case_resolve_request' },
)

export type CaseResolveRequest = Static<typeof CaseResolveRequestSchema>

export const LegalEntityAddressSchema = Type.Object(
  {
    address_types: Type.Array(
      Type.Union([
        Type.Literal('business'),
        Type.Literal('business_physical'),
        Type.Literal('business_registered'),
        Type.Literal('mailing'),
        Type.Literal('other'),
        Type.Literal('po_box'),
        Type.Literal('residential'),
      ]),
      { description: 'The types of this address.' },
    ),
    country: Type.Union([
      Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    line1: Type.Union([Type.String(), Type.Null()]),
    line2: Type.Union([Type.String(), Type.Null()]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    locality: Type.Union([
      Type.String({
        description:
          'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      }),
      Type.Null(),
    ]),
    object: Type.String(),
    postal_code: Type.Union([
      Type.String({ description: 'The postal code of the address.' }),
      Type.Null(),
    ]),
    primary: Type.Union([
      Type.Boolean({
        description:
          'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
      }),
      Type.Null(),
    ]),
    region: Type.Union([
      Type.String({
        description:
          'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'legal_entity_address', additionalProperties: false, minProperties: 14 },
)

export type LegalEntityAddress = Static<typeof LegalEntityAddressSchema>

export const LegalEntityBankSettingSchema = Type.Object(
  {
    backup_withholding_percentage: Type.Union([
      Type.Integer({
        description: 'The percentage of backup withholding to apply to the legal entity.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    enable_backup_withholding: Type.Union([
      Type.Boolean({
        description:
          'Whether backup withholding is enabled. See more here - https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    privacy_opt_out: Type.Union([
      Type.Boolean({
        description: 'Cross River Bank specific setting to opt out of privacy policy.',
      }),
      Type.Null(),
    ]),
    regulation_o: Type.Union([
      Type.Boolean({
        description:
          'It covers, among other types of insider loans, extensions of credit by a member bank to an executive officer, director, or principal shareholder of the member bank; a bank holding company of which the member bank is a subsidiary; and any other subsidiary of that bank holding company.',
      }),
      Type.Null(),
    ]),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'legal_entity_bank_setting', additionalProperties: false, minProperties: 10 },
)

export type LegalEntityBankSetting = Static<typeof LegalEntityBankSettingSchema>

export const DocumentSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    document_type: Type.Union([
      Type.String({ description: 'A category given to the document, can be `null`.' }),
      Type.Null(),
    ]),
    documentable_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The unique identifier for the associated object.',
      }),
      Type.Null(),
    ]),
    documentable_type: Type.Union([
      Type.Union(
        [
          Type.Literal('connection'),
          Type.Literal('counterparty'),
          Type.Literal('expected_payment'),
          Type.Literal('identification'),
          Type.Literal('incoming_payment_detail'),
          Type.Literal('internal_account'),
          Type.Literal('legal_entity'),
          Type.Literal('payment_order'),
          Type.Literal('return'),
          Type.Literal('transaction'),
        ],
        {
          description:
            'The type of the associated object. Currently can be one of `connection`, `counterparty`, `expected_payment`, `identification`, `incoming_payment_detail`, `internal_account`, `legal_entity`, `payment_order`, `return`, or `transaction`.',
        },
      ),
      Type.Null(),
    ]),
    file: Type.Object(
      {
        content_type: Type.Optional(
          Type.String({ description: 'The MIME content type of the document.' }),
        ),
        filename: Type.Optional(
          Type.String({ description: 'The original filename of the document.' }),
        ),
        size: Type.Optional(Type.Integer({ description: 'The size of the document in bytes.' })),
      },
      { additionalProperties: false, minProperties: 3 },
    ),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    source: Type.String({
      description: 'The source of the document. Can be `vendor`, `customer`, or `modern_treasury`.',
    }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'document', minProperties: 11 },
)

export type Document = Static<typeof DocumentSchema>

export const IdentificationSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    documents: Type.Array(DocumentSchema),
    expiration_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date when the Identification is no longer considered valid by the issuing authority.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    id_type: Type.Union(
      [
        Type.Literal('ad_nrt'),
        Type.Literal('ae_eid'),
        Type.Literal('ae_trn'),
        Type.Literal('ag_tin'),
        Type.Literal('ai_tin'),
        Type.Literal('al_nid'),
        Type.Literal('al_nipt'),
        Type.Literal('am_tin'),
        Type.Literal('ao_nif'),
        Type.Literal('ar_cuil'),
        Type.Literal('ar_cuit'),
        Type.Literal('at_atin'),
        Type.Literal('at_vat'),
        Type.Literal('au_abn'),
        Type.Literal('au_tfn'),
        Type.Literal('aw_tin'),
        Type.Literal('az_pin'),
        Type.Literal('bb_tin'),
        Type.Literal('bd_tin'),
        Type.Literal('be_ent'),
        Type.Literal('be_nrn'),
        Type.Literal('bf_ifu'),
        Type.Literal('bg_egn'),
        Type.Literal('bh_cpr'),
        Type.Literal('bh_vat'),
        Type.Literal('bj_ifu'),
        Type.Literal('bo_nit'),
        Type.Literal('br_cnpj'),
        Type.Literal('br_cpf'),
        Type.Literal('bs_tin'),
        Type.Literal('bt_bin'),
        Type.Literal('bw_tin'),
        Type.Literal('bz_tin'),
        Type.Literal('ca_bn'),
        Type.Literal('ca_sin'),
        Type.Literal('ch_ahv'),
        Type.Literal('ch_uid'),
        Type.Literal('ci_ncc'),
        Type.Literal('cl_run'),
        Type.Literal('cl_rut'),
        Type.Literal('cm_niu'),
        Type.Literal('co_cedulas'),
        Type.Literal('co_nit'),
        Type.Literal('cr_cpf'),
        Type.Literal('cw_crib'),
        Type.Literal('cy_tin'),
        Type.Literal('cz_ico'),
        Type.Literal('cz_rc'),
        Type.Literal('de_stid'),
        Type.Literal('de_stnr'),
        Type.Literal('de_vat'),
        Type.Literal('dk_cpr'),
        Type.Literal('dk_cvr'),
        Type.Literal('dm_tin'),
        Type.Literal('do_cedula'),
        Type.Literal('do_rnc'),
        Type.Literal('drivers_license'),
        Type.Literal('ec_ruc'),
        Type.Literal('ee_ik'),
        Type.Literal('ee_rk'),
        Type.Literal('es_nie'),
        Type.Literal('es_nif'),
        Type.Literal('fi_hetu'),
        Type.Literal('fi_ytj'),
        Type.Literal('fj_tin'),
        Type.Literal('fo_ptal'),
        Type.Literal('fr_nif'),
        Type.Literal('fr_siren'),
        Type.Literal('fr_vat'),
        Type.Literal('gb_nino'),
        Type.Literal('gb_utr'),
        Type.Literal('gb_vat'),
        Type.Literal('gd_tin'),
        Type.Literal('ge_ic'),
        Type.Literal('ge_pn'),
        Type.Literal('ge_tin'),
        Type.Literal('generic_international'),
        Type.Literal('gg_sin'),
        Type.Literal('gh_pin'),
        Type.Literal('gh_tin'),
        Type.Literal('gi_trn'),
        Type.Literal('gl_cpr'),
        Type.Literal('gl_ger'),
        Type.Literal('gm_tin'),
        Type.Literal('gr_vat'),
        Type.Literal('gt_nit'),
        Type.Literal('hk_brn'),
        Type.Literal('hk_hkid'),
        Type.Literal('hn_id'),
        Type.Literal('hn_rtn'),
        Type.Literal('hr_oib'),
        Type.Literal('hu_adj'),
        Type.Literal('hu_anum'),
        Type.Literal('id_nik'),
        Type.Literal('id_npwp'),
        Type.Literal('ie_pps'),
        Type.Literal('ie_trn'),
        Type.Literal('il_cn'),
        Type.Literal('il_pin'),
        Type.Literal('im_trn'),
        Type.Literal('in_lei'),
        Type.Literal('is_knt'),
        Type.Literal('it_cf'),
        Type.Literal('it_piva'),
        Type.Literal('je_ssn'),
        Type.Literal('je_tin'),
        Type.Literal('jm_trn'),
        Type.Literal('jo_tin'),
        Type.Literal('jp_hb'),
        Type.Literal('jp_mn'),
        Type.Literal('ke_pin'),
        Type.Literal('kg_pin'),
        Type.Literal('kn_tin'),
        Type.Literal('kr_brn'),
        Type.Literal('kr_crn'),
        Type.Literal('kr_rrn'),
        Type.Literal('kw_cid'),
        Type.Literal('kz_bin'),
        Type.Literal('kz_iin'),
        Type.Literal('la_tin'),
        Type.Literal('lc_tin'),
        Type.Literal('li_peid'),
        Type.Literal('lk_tin'),
        Type.Literal('ls_tin'),
        Type.Literal('lt_ak'),
        Type.Literal('lt_jak'),
        Type.Literal('lu_mtc'),
        Type.Literal('lu_vat'),
        Type.Literal('lv_pk'),
        Type.Literal('lv_rn'),
        Type.Literal('md_idnp'),
        Type.Literal('me_jmbg'),
        Type.Literal('me_pib'),
        Type.Literal('mg_nif'),
        Type.Literal('mh_ssn'),
        Type.Literal('mo_bir'),
        Type.Literal('mo_tin_b'),
        Type.Literal('mo_tin_i'),
        Type.Literal('mr_nif'),
        Type.Literal('mt_tin'),
        Type.Literal('mt_vat'),
        Type.Literal('mu_tan'),
        Type.Literal('mw_tpin'),
        Type.Literal('mx_curp'),
        Type.Literal('mx_ine'),
        Type.Literal('mx_rfc'),
        Type.Literal('my_npc'),
        Type.Literal('my_nric'),
        Type.Literal('my_tin_b'),
        Type.Literal('mz_nuit'),
        Type.Literal('na_tin'),
        Type.Literal('national_id'),
        Type.Literal('nl_bsn'),
        Type.Literal('nl_btw'),
        Type.Literal('nl_rsin'),
        Type.Literal('no_fdn'),
        Type.Literal('no_mva'),
        Type.Literal('no_orgnr'),
        Type.Literal('nr_tin'),
        Type.Literal('nz_ird'),
        Type.Literal('om_cid'),
        Type.Literal('pa_cedula'),
        Type.Literal('pa_ruc'),
        Type.Literal('passport'),
        Type.Literal('pe_ruc'),
        Type.Literal('pg_tin'),
        Type.Literal('ph_tin'),
        Type.Literal('pl_nip'),
        Type.Literal('pl_pesel'),
        Type.Literal('pt_nif'),
        Type.Literal('py_ruc'),
        Type.Literal('qa_qid'),
        Type.Literal('qa_tin'),
        Type.Literal('ro_cnp'),
        Type.Literal('ro_cui'),
        Type.Literal('rw_tin'),
        Type.Literal('sa_tin'),
        Type.Literal('sa_vat'),
        Type.Literal('se_orgnr'),
        Type.Literal('se_pnmr'),
        Type.Literal('sg_fin'),
        Type.Literal('sg_nric'),
        Type.Literal('sg_uen'),
        Type.Literal('si_dav'),
        Type.Literal('si_tin'),
        Type.Literal('sk_ico'),
        Type.Literal('sk_rc'),
        Type.Literal('sl_tin'),
        Type.Literal('sm_ssi'),
        Type.Literal('sz_tin'),
        Type.Literal('tg_nif'),
        Type.Literal('th_jid'),
        Type.Literal('th_pin'),
        Type.Literal('tj_inn'),
        Type.Literal('to_tin'),
        Type.Literal('tr_tckn'),
        Type.Literal('tt_bir'),
        Type.Literal('tw_nric'),
        Type.Literal('tw_ubn'),
        Type.Literal('ug_tin'),
        Type.Literal('us_ein'),
        Type.Literal('us_itin'),
        Type.Literal('us_ssn'),
        Type.Literal('uy_rut'),
        Type.Literal('uz_inn'),
        Type.Literal('uz_pin'),
        Type.Literal('vn_tin'),
        Type.Literal('za_trn'),
        Type.Literal('za_vat'),
        Type.Literal('zm_tpin'),
      ],
      { description: 'The type of ID number.' },
    ),
    issuing_country: Type.Union([
      Type.String({
        description:
          'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
      }),
      Type.Null(),
    ]),
    issuing_region: Type.Union([
      Type.String({ description: 'The region in which the identifcation was issued.' }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'identification', additionalProperties: false, minProperties: 11 },
)

export type Identification = Static<typeof IdentificationSchema>

export const LegalEntityIndustryClassificationSchema = Type.Object(
  {
    classification_codes: Type.Array(Type.String(), {
      description: 'The industry classification codes for the legal entity.',
    }),
    classification_type: Type.Union(
      [
        Type.Literal('anzsic'),
        Type.Literal('bics'),
        Type.Literal('gics'),
        Type.Literal('hsics'),
        Type.Literal('icb'),
        Type.Literal('isic'),
        Type.Literal('mgecs'),
        Type.Literal('nace'),
        Type.Literal('naics'),
        Type.Literal('rbics'),
        Type.Literal('sic'),
        Type.Literal('sni'),
        Type.Literal('trbc'),
        Type.Literal('uksic'),
        Type.Literal('unspsc'),
      ],
      { description: 'The classification system of the classification codes.' },
    ),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'legal_entity_industry_classification', additionalProperties: false, minProperties: 8 },
)

export type LegalEntityIndustryClassification = Static<
  typeof LegalEntityIndustryClassificationSchema
>

export const LegalEntityRegulatorSchema = Type.Object(
  {
    jurisdiction: Type.String({
      description:
        'The country code where the regulator operates in the ISO 3166-1 alpha-2 format (e.g., "US", "CA", "GB").',
    }),
    name: Type.String({ description: 'Full name of the regulatory body.' }),
    registration_number: Type.String({
      description: 'Registration or identification number with the regulator.',
    }),
  },
  { ref: 'legal_entity_regulator', additionalProperties: false },
)

export type LegalEntityRegulator = Static<typeof LegalEntityRegulatorSchema>

export const ThirdPartyVerificationSchema = Type.Object(
  {
    comment: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional comment about the verification.' }),
        Type.Null(),
      ]),
    ),
    outcome: Type.Union([Type.Literal('passed'), Type.Literal('failed')], {
      description: 'The outcome of the verification. One of `passed` or `failed`.',
    }),
    vendor: Type.Union(
      [
        Type.Literal('persona'),
        Type.Literal('middesk'),
        Type.Literal('alloy'),
        Type.Literal('idology'),
        Type.Literal('socure'),
        Type.Literal('sumsub'),
        Type.Literal('veriff'),
        Type.Literal('smarty'),
      ],
      { description: 'The vendor that performed the verification, e.g. `persona`.' },
    ),
    vendor_verification_id: Type.String({
      description: "The identification of the third party verification in `vendor`'s system.",
    }),
    verification_category: Type.Union(
      [
        Type.Literal('legal_name'),
        Type.Literal('date_of_birth'),
        Type.Literal('address'),
        Type.Literal('government_id_number'),
        Type.Literal('tax_id'),
        Type.Literal('adverse_media'),
      ],
      { description: 'The category of verification performed.' },
    ),
    verification_method: Type.String({
      description: 'The method used to perform the verification.',
    }),
    verification_time: Type.String({
      format: 'date-time',
      description: 'The timestamp when the verification was performed.',
    }),
  },
  { ref: 'third_party_verification', additionalProperties: false },
)

export type ThirdPartyVerification = Static<typeof ThirdPartyVerificationSchema>

export const LegalEntityWealthEmploymentDetailSchema = Type.Object(
  {
    annual_income: Type.Union([
      Type.Integer({ description: 'The annual income of the individual in USD.' }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    employer_country: Type.Union([
      Type.String({ description: 'The country in which the employer is located.' }),
      Type.Null(),
    ]),
    employer_name: Type.Union([
      Type.String({ description: 'The name of the employer.' }),
      Type.Null(),
    ]),
    employer_state: Type.Union([
      Type.String({
        description:
          'The state in which the employer is located. This field is free-form text; for US states, we recommend a two-letter abbreviation (e.g. CA).',
      }),
      Type.Null(),
    ]),
    employment_status: Type.Union([
      Type.Union(
        [
          Type.Literal('employed'),
          Type.Literal('retired'),
          Type.Literal('self_employed'),
          Type.Literal('student'),
          Type.Literal('unemployed'),
        ],
        { description: 'The employment status of the individual.' },
      ),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    income_country: Type.Union([
      Type.String({ description: "The country in which the individual's income is earned." }),
      Type.Null(),
    ]),
    income_source: Type.Union([
      Type.Union(
        [
          Type.Literal('family_support'),
          Type.Literal('government_benefits'),
          Type.Literal('inheritance'),
          Type.Literal('investments'),
          Type.Literal('rental_income'),
          Type.Literal('retirement'),
          Type.Literal('salary'),
          Type.Literal('self_employed'),
        ],
        { description: "The source of the individual's income." },
      ),
      Type.Null(),
    ]),
    income_state: Type.Union([
      Type.String({ description: "The state in which the individual's income is earned." }),
      Type.Null(),
    ]),
    industry: Type.Union([
      Type.Union(
        [
          Type.Literal('accounting'),
          Type.Literal('agriculture'),
          Type.Literal('automotive'),
          Type.Literal('chemical_manufacturing'),
          Type.Literal('construction'),
          Type.Literal('educational_medical'),
          Type.Literal('food_service'),
          Type.Literal('finance'),
          Type.Literal('gasoline'),
          Type.Literal('health_stores'),
          Type.Literal('laundry'),
          Type.Literal('maintenance'),
          Type.Literal('manufacturing'),
          Type.Literal('merchant_wholesale'),
          Type.Literal('mining'),
          Type.Literal('performing_arts'),
          Type.Literal('professional_non_legal'),
          Type.Literal('public_administration'),
          Type.Literal('publishing'),
          Type.Literal('real_estate'),
          Type.Literal('recreation_gambling'),
          Type.Literal('religious_charity'),
          Type.Literal('rental_services'),
          Type.Literal('retail_clothing'),
          Type.Literal('retail_electronics'),
          Type.Literal('retail_food'),
          Type.Literal('retail_furnishing'),
          Type.Literal('retail_home'),
          Type.Literal('retail_non_store'),
          Type.Literal('retail_sporting'),
          Type.Literal('transportation'),
          Type.Literal('travel'),
          Type.Literal('utilities'),
        ],
        { description: 'The industry of the individual.' },
      ),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    occupation: Type.Union([
      Type.Union(
        [
          Type.Literal('consulting'),
          Type.Literal('executive'),
          Type.Literal('finance_accounting'),
          Type.Literal('food_services'),
          Type.Literal('government'),
          Type.Literal('healthcare'),
          Type.Literal('legal_services'),
          Type.Literal('manufacturing'),
          Type.Literal('other'),
          Type.Literal('sales'),
          Type.Literal('science_engineering'),
          Type.Literal('technology'),
        ],
        { description: 'The occupation of the individual.' },
      ),
      Type.Null(),
    ]),
    source_of_funds: Type.Union([
      Type.Union(
        [
          Type.Literal('alimony'),
          Type.Literal('annuity'),
          Type.Literal('business_owner'),
          Type.Literal('business_revenue'),
          Type.Literal('debt_financing'),
          Type.Literal('general_employee'),
          Type.Literal('government_benefits'),
          Type.Literal('homemaker'),
          Type.Literal('inheritance_gift'),
          Type.Literal('intercompany_loan'),
          Type.Literal('investment'),
          Type.Literal('investor_funding'),
          Type.Literal('legal_settlement'),
          Type.Literal('lottery'),
          Type.Literal('real_estate'),
          Type.Literal('retained_earnings_or_savings'),
          Type.Literal('retired'),
          Type.Literal('retirement'),
          Type.Literal('salary'),
          Type.Literal('sale_of_business_assets'),
          Type.Literal('sale_of_real_estate'),
          Type.Literal('self_employed'),
          Type.Literal('senior_executive'),
          Type.Literal('trust_income'),
        ],
        { description: "The source of the individual's funds." },
      ),
      Type.Null(),
    ]),
    updated_at: Type.String({ format: 'date-time' }),
    wealth_source: Type.Union([
      Type.Union(
        [
          Type.Literal('business_sale'),
          Type.Literal('family_support'),
          Type.Literal('government_benefits'),
          Type.Literal('inheritance'),
          Type.Literal('investments'),
          Type.Literal('other'),
          Type.Literal('rental_income'),
          Type.Literal('retirement'),
          Type.Literal('salary'),
          Type.Literal('self_employed'),
        ],
        { description: "The source of the individual's wealth." },
      ),
      Type.Null(),
    ]),
  },
  { ref: 'legal_entity_wealth_employment_detail', additionalProperties: false, minProperties: 18 },
)

export type LegalEntityWealthEmploymentDetail = Static<
  typeof LegalEntityWealthEmploymentDetailSchema
>

export const ChildLegalEntitySchema = Type.Cyclic(
  {
    LegalEntityAssociationSchema: Type.Object(
      {
        child_legal_entity: Type.Ref('ChildLegalEntitySchema', {
          description: 'The child legal entity.',
        }),
        created_at: Type.String({ format: 'date-time' }),
        discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        id: Type.String({ format: 'uuid' }),
        live_mode: Type.Boolean({
          description:
            'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
        }),
        object: Type.String(),
        ownership_percentage: Type.Union([
          Type.Integer({
            description: "The child entity's ownership percentage iff they are a beneficial owner.",
          }),
          Type.Null(),
        ]),
        parent_legal_entity_id: Type.String({
          description: 'The ID of the parent legal entity. This must be a business legal entity.',
        }),
        relationship_types: Type.Array(
          Type.Union(
            [
              Type.Literal('authorized_signer'),
              Type.Literal('beneficial_owner'),
              Type.Literal('control_person'),
            ],
            {
              description:
                'A list of relationship types for how the child entity relates to parent entity.',
            },
          ),
        ),
        title: Type.Union([
          Type.String({ description: 'The job title of the child entity at the parent entity.' }),
          Type.Null(),
        ]),
        updated_at: Type.String({ format: 'date-time' }),
      },
      { additionalProperties: false, minProperties: 11 },
    ),
    ChildLegalEntitySchema: Type.Object(
      {
        addresses: Type.Array(LegalEntityAddressSchema, {
          description: 'A list of addresses for the entity.',
        }),
        bank_settings: Type.Union([LegalEntityBankSettingSchema, Type.Null()]),
        business_description: Type.Union([
          Type.String({ description: 'A description of the business.' }),
          Type.Null(),
        ]),
        business_designation: Type.Union([
          Type.Union(
            [Type.Literal('exempt_financial_institution'), Type.Literal('non_operating_business')],
            { description: 'Legal designation associated with the business.' },
          ),
          Type.Null(),
        ]),
        business_name: Type.Union([
          Type.String({ description: "The business's legal business name." }),
          Type.Null(),
        ]),
        citizenship_country: Type.Union([
          Type.String({ description: 'The country of citizenship for an individual.' }),
          Type.Null(),
        ]),
        compliance_details: Type.Union([Type.Object({}, { deprecated: true }), Type.Null()]),
        country_of_incorporation: Type.Union([
          Type.String({
            description:
              'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
            examples: ['US'],
          }),
          Type.Null(),
        ]),
        created_at: Type.String({ format: 'date-time' }),
        date_formed: Type.Union([
          Type.String({ format: 'date', description: "A business's formation date (YYYY-MM-DD)." }),
          Type.Null(),
        ]),
        date_of_birth: Type.Union([
          Type.String({
            format: 'date',
            description: "An individual's date of birth (YYYY-MM-DD).",
          }),
          Type.Null(),
        ]),
        discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        documents: Type.Array(DocumentSchema),
        doing_business_as_names: Type.Array(
          Type.String({
            description:
              'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
          }),
        ),
        email: Type.Union([
          Type.String({ description: "The entity's primary email." }),
          Type.Null(),
        ]),
        expected_activity_volume: Type.Union([
          Type.Integer({ description: 'Monthly expected transaction volume in USD.' }),
          Type.Null(),
        ]),
        external_id: Type.Union([
          Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
          Type.Null(),
        ]),
        first_name: Type.Union([
          Type.String({ description: "An individual's first name." }),
          Type.Null(),
        ]),
        id: Type.String({ format: 'uuid' }),
        identifications: Type.Array(IdentificationSchema, {
          description: 'A list of identifications for the legal entity.',
        }),
        industry_classifications: Type.Array(LegalEntityIndustryClassificationSchema, {
          description: 'A list of industry classifications for the legal entity.',
        }),
        intended_use: Type.Union([
          Type.String({ description: 'A description of the intended use of the legal entity.' }),
          Type.Null(),
        ]),
        last_name: Type.Union([
          Type.String({ description: "An individual's last name." }),
          Type.Null(),
        ]),
        legal_entity_associations: Type.Union([
          Type.Array(Type.Ref('LegalEntityAssociationSchema'), {
            description: 'The legal entity associations and its child legal entities.',
            examples: [[]],
          }),
          Type.Null(),
        ]),
        legal_entity_type: Type.Union([Type.Literal('business'), Type.Literal('individual')], {
          description: 'The type of legal entity.',
        }),
        legal_structure: Type.Union([
          Type.Union(
            [
              Type.Literal('corporation'),
              Type.Literal('llc'),
              Type.Literal('non_profit'),
              Type.Literal('partnership'),
              Type.Literal('sole_proprietorship'),
              Type.Literal('trust'),
            ],
            { description: "The business's legal structure." },
          ),
          Type.Null(),
        ]),
        listed_exchange: Type.Union([
          Type.String({ description: 'ISO 10383 market identifier code.' }),
          Type.Null(),
        ]),
        live_mode: Type.Boolean({
          description:
            'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
        }),
        metadata: Type.Record(Type.String(), Type.String(), {
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
        middle_name: Type.Union([
          Type.String({ description: "An individual's middle name." }),
          Type.Null(),
        ]),
        object: Type.String(),
        operating_jurisdictions: Type.Array(Type.String(), {
          description:
            'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
          examples: [['US', 'CA']],
        }),
        phone_numbers: Type.Array(
          Type.Object(
            {
              phone_number: Type.Optional(
                Type.String({
                  description:
                    'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                }),
              ),
            },
            { description: 'A list of phone numbers in E.164 format.' },
          ),
        ),
        politically_exposed_person: Type.Union([
          Type.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
          Type.Null(),
        ]),
        preferred_name: Type.Union([
          Type.String({ description: "An individual's preferred name." }),
          Type.Null(),
        ]),
        prefix: Type.Union([Type.String({ description: "An individual's prefix." }), Type.Null()]),
        primary_social_media_sites: Type.Array(Type.String(), {
          description: "A list of the entity's primary social media URLs.",
        }),
        regulators: Type.Union([
          Type.Array(LegalEntityRegulatorSchema, {
            description: 'Array of regulatory bodies overseeing this institution.',
          }),
          Type.Null(),
        ]),
        risk_rating: Type.Union([
          Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
            description: 'The risk rating of the legal entity. One of low, medium, high.',
          }),
          Type.Null(),
        ]),
        service_provider_legal_entity_id: Type.Union([
          Type.String({
            format: 'uuid',
            description: 'The UUID of the parent legal entity in the service provider tree.',
          }),
          Type.Null(),
        ]),
        status: Type.Union([
          Type.Union(
            [
              Type.Literal('active'),
              Type.Literal('denied'),
              Type.Literal('draft'),
              Type.Literal('pending'),
              Type.Literal('suspended'),
            ],
            {
              description:
                'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
            },
          ),
          Type.Null(),
        ]),
        suffix: Type.Union([Type.String({ description: "An individual's suffix." }), Type.Null()]),
        terms_of_use: Type.Union([
          Type.Object(
            {
              accepted_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                }),
              ),
              ip_address: Type.Optional(
                Type.String({
                  description:
                    'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                }),
              ),
            },
            { description: 'Acceptance of terms of use by the legal entity.' },
          ),
          Type.Null(),
        ]),
        third_party_verification: Type.Union([ThirdPartyVerificationSchema, Type.Null()]),
        third_party_verifications: Type.Array(ThirdPartyVerificationSchema, {
          description: 'A list of third-party verifications run by external vendors.',
        }),
        ticker_symbol: Type.Union([
          Type.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
          Type.Null(),
        ]),
        updated_at: Type.String({ format: 'date-time' }),
        wealth_and_employment_details: Type.Union([
          LegalEntityWealthEmploymentDetailSchema,
          Type.Null(),
        ]),
        website: Type.Union([
          Type.String({ description: "The entity's primary website URL." }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, minProperties: 49 },
    ),
  },
  'ChildLegalEntitySchema',
  { ref: 'child_legal_entity' },
)

export type ChildLegalEntity = Static<typeof ChildLegalEntitySchema>

export const LegalEntityAssociationSchema = Type.Cyclic(
  {
    ChildLegalEntitySchema: Type.Object(
      {
        addresses: Type.Array(LegalEntityAddressSchema, {
          description: 'A list of addresses for the entity.',
        }),
        bank_settings: Type.Union([LegalEntityBankSettingSchema, Type.Null()]),
        business_description: Type.Union([
          Type.String({ description: 'A description of the business.' }),
          Type.Null(),
        ]),
        business_designation: Type.Union([
          Type.Union(
            [Type.Literal('exempt_financial_institution'), Type.Literal('non_operating_business')],
            { description: 'Legal designation associated with the business.' },
          ),
          Type.Null(),
        ]),
        business_name: Type.Union([
          Type.String({ description: "The business's legal business name." }),
          Type.Null(),
        ]),
        citizenship_country: Type.Union([
          Type.String({ description: 'The country of citizenship for an individual.' }),
          Type.Null(),
        ]),
        compliance_details: Type.Union([Type.Object({}, { deprecated: true }), Type.Null()]),
        country_of_incorporation: Type.Union([
          Type.String({
            description:
              'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
            examples: ['US'],
          }),
          Type.Null(),
        ]),
        created_at: Type.String({ format: 'date-time' }),
        date_formed: Type.Union([
          Type.String({ format: 'date', description: "A business's formation date (YYYY-MM-DD)." }),
          Type.Null(),
        ]),
        date_of_birth: Type.Union([
          Type.String({
            format: 'date',
            description: "An individual's date of birth (YYYY-MM-DD).",
          }),
          Type.Null(),
        ]),
        discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        documents: Type.Array(DocumentSchema),
        doing_business_as_names: Type.Array(
          Type.String({
            description:
              'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
          }),
        ),
        email: Type.Union([
          Type.String({ description: "The entity's primary email." }),
          Type.Null(),
        ]),
        expected_activity_volume: Type.Union([
          Type.Integer({ description: 'Monthly expected transaction volume in USD.' }),
          Type.Null(),
        ]),
        external_id: Type.Union([
          Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
          Type.Null(),
        ]),
        first_name: Type.Union([
          Type.String({ description: "An individual's first name." }),
          Type.Null(),
        ]),
        id: Type.String({ format: 'uuid' }),
        identifications: Type.Array(IdentificationSchema, {
          description: 'A list of identifications for the legal entity.',
        }),
        industry_classifications: Type.Array(LegalEntityIndustryClassificationSchema, {
          description: 'A list of industry classifications for the legal entity.',
        }),
        intended_use: Type.Union([
          Type.String({ description: 'A description of the intended use of the legal entity.' }),
          Type.Null(),
        ]),
        last_name: Type.Union([
          Type.String({ description: "An individual's last name." }),
          Type.Null(),
        ]),
        legal_entity_associations: Type.Union([
          Type.Array(Type.Ref('LegalEntityAssociationSchema'), {
            description: 'The legal entity associations and its child legal entities.',
            examples: [[]],
          }),
          Type.Null(),
        ]),
        legal_entity_type: Type.Union([Type.Literal('business'), Type.Literal('individual')], {
          description: 'The type of legal entity.',
        }),
        legal_structure: Type.Union([
          Type.Union(
            [
              Type.Literal('corporation'),
              Type.Literal('llc'),
              Type.Literal('non_profit'),
              Type.Literal('partnership'),
              Type.Literal('sole_proprietorship'),
              Type.Literal('trust'),
            ],
            { description: "The business's legal structure." },
          ),
          Type.Null(),
        ]),
        listed_exchange: Type.Union([
          Type.String({ description: 'ISO 10383 market identifier code.' }),
          Type.Null(),
        ]),
        live_mode: Type.Boolean({
          description:
            'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
        }),
        metadata: Type.Record(Type.String(), Type.String(), {
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
        middle_name: Type.Union([
          Type.String({ description: "An individual's middle name." }),
          Type.Null(),
        ]),
        object: Type.String(),
        operating_jurisdictions: Type.Array(Type.String(), {
          description:
            'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
          examples: [['US', 'CA']],
        }),
        phone_numbers: Type.Array(
          Type.Object(
            {
              phone_number: Type.Optional(
                Type.String({
                  description:
                    'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                }),
              ),
            },
            { description: 'A list of phone numbers in E.164 format.' },
          ),
        ),
        politically_exposed_person: Type.Union([
          Type.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
          Type.Null(),
        ]),
        preferred_name: Type.Union([
          Type.String({ description: "An individual's preferred name." }),
          Type.Null(),
        ]),
        prefix: Type.Union([Type.String({ description: "An individual's prefix." }), Type.Null()]),
        primary_social_media_sites: Type.Array(Type.String(), {
          description: "A list of the entity's primary social media URLs.",
        }),
        regulators: Type.Union([
          Type.Array(LegalEntityRegulatorSchema, {
            description: 'Array of regulatory bodies overseeing this institution.',
          }),
          Type.Null(),
        ]),
        risk_rating: Type.Union([
          Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
            description: 'The risk rating of the legal entity. One of low, medium, high.',
          }),
          Type.Null(),
        ]),
        service_provider_legal_entity_id: Type.Union([
          Type.String({
            format: 'uuid',
            description: 'The UUID of the parent legal entity in the service provider tree.',
          }),
          Type.Null(),
        ]),
        status: Type.Union([
          Type.Union(
            [
              Type.Literal('active'),
              Type.Literal('denied'),
              Type.Literal('draft'),
              Type.Literal('pending'),
              Type.Literal('suspended'),
            ],
            {
              description:
                'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
            },
          ),
          Type.Null(),
        ]),
        suffix: Type.Union([Type.String({ description: "An individual's suffix." }), Type.Null()]),
        terms_of_use: Type.Union([
          Type.Object(
            {
              accepted_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                }),
              ),
              ip_address: Type.Optional(
                Type.String({
                  description:
                    'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                }),
              ),
            },
            { description: 'Acceptance of terms of use by the legal entity.' },
          ),
          Type.Null(),
        ]),
        third_party_verification: Type.Union([ThirdPartyVerificationSchema, Type.Null()]),
        third_party_verifications: Type.Array(ThirdPartyVerificationSchema, {
          description: 'A list of third-party verifications run by external vendors.',
        }),
        ticker_symbol: Type.Union([
          Type.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
          Type.Null(),
        ]),
        updated_at: Type.String({ format: 'date-time' }),
        wealth_and_employment_details: Type.Union([
          LegalEntityWealthEmploymentDetailSchema,
          Type.Null(),
        ]),
        website: Type.Union([
          Type.String({ description: "The entity's primary website URL." }),
          Type.Null(),
        ]),
      },
      { additionalProperties: false, minProperties: 49 },
    ),
    LegalEntityAssociationSchema: Type.Object(
      {
        child_legal_entity: Type.Ref('ChildLegalEntitySchema', {
          description: 'The child legal entity.',
        }),
        created_at: Type.String({ format: 'date-time' }),
        discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        id: Type.String({ format: 'uuid' }),
        live_mode: Type.Boolean({
          description:
            'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
        }),
        object: Type.String(),
        ownership_percentage: Type.Union([
          Type.Integer({
            description: "The child entity's ownership percentage iff they are a beneficial owner.",
          }),
          Type.Null(),
        ]),
        parent_legal_entity_id: Type.String({
          description: 'The ID of the parent legal entity. This must be a business legal entity.',
        }),
        relationship_types: Type.Array(
          Type.Union(
            [
              Type.Literal('authorized_signer'),
              Type.Literal('beneficial_owner'),
              Type.Literal('control_person'),
            ],
            {
              description:
                'A list of relationship types for how the child entity relates to parent entity.',
            },
          ),
        ),
        title: Type.Union([
          Type.String({ description: 'The job title of the child entity at the parent entity.' }),
          Type.Null(),
        ]),
        updated_at: Type.String({ format: 'date-time' }),
      },
      { additionalProperties: false, minProperties: 11 },
    ),
  },
  'LegalEntityAssociationSchema',
  { ref: 'legal_entity_association' },
)

export type LegalEntityAssociation = Static<typeof LegalEntityAssociationSchema>

export const LegalEntityAddressCreateRequestSchema = Type.Object(
  {
    address_types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('business'),
          Type.Literal('business_physical'),
          Type.Literal('business_registered'),
          Type.Literal('mailing'),
          Type.Literal('other'),
          Type.Literal('po_box'),
          Type.Literal('residential'),
        ]),
        { description: 'The types of this address.' },
      ),
    ),
    country: Type.Union([
      Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
      Type.Null(),
    ]),
    line1: Type.Union([Type.String(), Type.Null()]),
    line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    locality: Type.Union([
      Type.String({
        description:
          'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
      }),
      Type.Null(),
    ]),
    postal_code: Type.Optional(
      Type.Union([Type.String({ description: 'The postal code of the address.' }), Type.Null()]),
    ),
    primary: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether this address is the primary address for the legal entity. Optional; when omitted it is inferred from the address types.',
        }),
        Type.Null(),
      ]),
    ),
    region: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'legal_entity_address_create_request' },
)

export type LegalEntityAddressCreateRequest = Static<typeof LegalEntityAddressCreateRequestSchema>

export const IdentificationCreateRequestSchema = Type.Object(
  {
    documents: Type.Optional(
      Type.Array(
        Type.Object({
          document_type: Type.Union(
            [
              Type.Literal('articles_of_incorporation'),
              Type.Literal('certificate_of_good_standing'),
              Type.Literal('ein_letter'),
              Type.Literal('generic'),
              Type.Literal('identification_back'),
              Type.Literal('identification_front'),
              Type.Literal('proof_of_address'),
            ],
            { description: 'A category given to the document, can be `null`.' },
          ),
          file_data: Type.String({ description: 'Base64-encoded file content for the document.' }),
          filename: Type.Optional(
            Type.String({ description: 'The original filename of the document.' }),
          ),
        }),
        { description: 'A list of documents to attach to the identification.' },
      ),
    ),
    expiration_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date when the Identification is no longer considered valid by the issuing authority.',
        }),
        Type.Null(),
      ]),
    ),
    id_number: Type.String({ description: 'The ID number of identification document.' }),
    id_type: Type.Union(
      [
        Type.Literal('ad_nrt'),
        Type.Literal('ae_eid'),
        Type.Literal('ae_trn'),
        Type.Literal('ag_tin'),
        Type.Literal('ai_tin'),
        Type.Literal('al_nid'),
        Type.Literal('al_nipt'),
        Type.Literal('am_tin'),
        Type.Literal('ao_nif'),
        Type.Literal('ar_cuil'),
        Type.Literal('ar_cuit'),
        Type.Literal('at_atin'),
        Type.Literal('at_vat'),
        Type.Literal('au_abn'),
        Type.Literal('au_tfn'),
        Type.Literal('aw_tin'),
        Type.Literal('az_pin'),
        Type.Literal('bb_tin'),
        Type.Literal('bd_tin'),
        Type.Literal('be_ent'),
        Type.Literal('be_nrn'),
        Type.Literal('bf_ifu'),
        Type.Literal('bg_egn'),
        Type.Literal('bh_cpr'),
        Type.Literal('bh_vat'),
        Type.Literal('bj_ifu'),
        Type.Literal('bo_nit'),
        Type.Literal('br_cnpj'),
        Type.Literal('br_cpf'),
        Type.Literal('bs_tin'),
        Type.Literal('bt_bin'),
        Type.Literal('bw_tin'),
        Type.Literal('bz_tin'),
        Type.Literal('ca_bn'),
        Type.Literal('ca_sin'),
        Type.Literal('ch_ahv'),
        Type.Literal('ch_uid'),
        Type.Literal('ci_ncc'),
        Type.Literal('cl_run'),
        Type.Literal('cl_rut'),
        Type.Literal('cm_niu'),
        Type.Literal('co_cedulas'),
        Type.Literal('co_nit'),
        Type.Literal('cr_cpf'),
        Type.Literal('cw_crib'),
        Type.Literal('cy_tin'),
        Type.Literal('cz_ico'),
        Type.Literal('cz_rc'),
        Type.Literal('de_stid'),
        Type.Literal('de_stnr'),
        Type.Literal('de_vat'),
        Type.Literal('dk_cpr'),
        Type.Literal('dk_cvr'),
        Type.Literal('dm_tin'),
        Type.Literal('do_cedula'),
        Type.Literal('do_rnc'),
        Type.Literal('drivers_license'),
        Type.Literal('ec_ruc'),
        Type.Literal('ee_ik'),
        Type.Literal('ee_rk'),
        Type.Literal('es_nie'),
        Type.Literal('es_nif'),
        Type.Literal('fi_hetu'),
        Type.Literal('fi_ytj'),
        Type.Literal('fj_tin'),
        Type.Literal('fo_ptal'),
        Type.Literal('fr_nif'),
        Type.Literal('fr_siren'),
        Type.Literal('fr_vat'),
        Type.Literal('gb_nino'),
        Type.Literal('gb_utr'),
        Type.Literal('gb_vat'),
        Type.Literal('gd_tin'),
        Type.Literal('ge_ic'),
        Type.Literal('ge_pn'),
        Type.Literal('ge_tin'),
        Type.Literal('generic_international'),
        Type.Literal('gg_sin'),
        Type.Literal('gh_pin'),
        Type.Literal('gh_tin'),
        Type.Literal('gi_trn'),
        Type.Literal('gl_cpr'),
        Type.Literal('gl_ger'),
        Type.Literal('gm_tin'),
        Type.Literal('gr_vat'),
        Type.Literal('gt_nit'),
        Type.Literal('hk_brn'),
        Type.Literal('hk_hkid'),
        Type.Literal('hn_id'),
        Type.Literal('hn_rtn'),
        Type.Literal('hr_oib'),
        Type.Literal('hu_adj'),
        Type.Literal('hu_anum'),
        Type.Literal('id_nik'),
        Type.Literal('id_npwp'),
        Type.Literal('ie_pps'),
        Type.Literal('ie_trn'),
        Type.Literal('il_cn'),
        Type.Literal('il_pin'),
        Type.Literal('im_trn'),
        Type.Literal('in_lei'),
        Type.Literal('is_knt'),
        Type.Literal('it_cf'),
        Type.Literal('it_piva'),
        Type.Literal('je_ssn'),
        Type.Literal('je_tin'),
        Type.Literal('jm_trn'),
        Type.Literal('jo_tin'),
        Type.Literal('jp_hb'),
        Type.Literal('jp_mn'),
        Type.Literal('ke_pin'),
        Type.Literal('kg_pin'),
        Type.Literal('kn_tin'),
        Type.Literal('kr_brn'),
        Type.Literal('kr_crn'),
        Type.Literal('kr_rrn'),
        Type.Literal('kw_cid'),
        Type.Literal('kz_bin'),
        Type.Literal('kz_iin'),
        Type.Literal('la_tin'),
        Type.Literal('lc_tin'),
        Type.Literal('li_peid'),
        Type.Literal('lk_tin'),
        Type.Literal('ls_tin'),
        Type.Literal('lt_ak'),
        Type.Literal('lt_jak'),
        Type.Literal('lu_mtc'),
        Type.Literal('lu_vat'),
        Type.Literal('lv_pk'),
        Type.Literal('lv_rn'),
        Type.Literal('md_idnp'),
        Type.Literal('me_jmbg'),
        Type.Literal('me_pib'),
        Type.Literal('mg_nif'),
        Type.Literal('mh_ssn'),
        Type.Literal('mo_bir'),
        Type.Literal('mo_tin_b'),
        Type.Literal('mo_tin_i'),
        Type.Literal('mr_nif'),
        Type.Literal('mt_tin'),
        Type.Literal('mt_vat'),
        Type.Literal('mu_tan'),
        Type.Literal('mw_tpin'),
        Type.Literal('mx_curp'),
        Type.Literal('mx_ine'),
        Type.Literal('mx_rfc'),
        Type.Literal('my_npc'),
        Type.Literal('my_nric'),
        Type.Literal('my_tin_b'),
        Type.Literal('mz_nuit'),
        Type.Literal('na_tin'),
        Type.Literal('national_id'),
        Type.Literal('nl_bsn'),
        Type.Literal('nl_btw'),
        Type.Literal('nl_rsin'),
        Type.Literal('no_fdn'),
        Type.Literal('no_mva'),
        Type.Literal('no_orgnr'),
        Type.Literal('nr_tin'),
        Type.Literal('nz_ird'),
        Type.Literal('om_cid'),
        Type.Literal('pa_cedula'),
        Type.Literal('pa_ruc'),
        Type.Literal('passport'),
        Type.Literal('pe_ruc'),
        Type.Literal('pg_tin'),
        Type.Literal('ph_tin'),
        Type.Literal('pl_nip'),
        Type.Literal('pl_pesel'),
        Type.Literal('pt_nif'),
        Type.Literal('py_ruc'),
        Type.Literal('qa_qid'),
        Type.Literal('qa_tin'),
        Type.Literal('ro_cnp'),
        Type.Literal('ro_cui'),
        Type.Literal('rw_tin'),
        Type.Literal('sa_tin'),
        Type.Literal('sa_vat'),
        Type.Literal('se_orgnr'),
        Type.Literal('se_pnmr'),
        Type.Literal('sg_fin'),
        Type.Literal('sg_nric'),
        Type.Literal('sg_uen'),
        Type.Literal('si_dav'),
        Type.Literal('si_tin'),
        Type.Literal('sk_ico'),
        Type.Literal('sk_rc'),
        Type.Literal('sl_tin'),
        Type.Literal('sm_ssi'),
        Type.Literal('sz_tin'),
        Type.Literal('tg_nif'),
        Type.Literal('th_jid'),
        Type.Literal('th_pin'),
        Type.Literal('tj_inn'),
        Type.Literal('to_tin'),
        Type.Literal('tr_tckn'),
        Type.Literal('tt_bir'),
        Type.Literal('tw_nric'),
        Type.Literal('tw_ubn'),
        Type.Literal('ug_tin'),
        Type.Literal('us_ein'),
        Type.Literal('us_itin'),
        Type.Literal('us_ssn'),
        Type.Literal('uy_rut'),
        Type.Literal('uz_inn'),
        Type.Literal('uz_pin'),
        Type.Literal('vn_tin'),
        Type.Literal('za_trn'),
        Type.Literal('za_vat'),
        Type.Literal('zm_tpin'),
      ],
      { description: 'The type of ID number.' },
    ),
    issuing_country: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
        }),
        Type.Null(),
      ]),
    ),
    issuing_region: Type.Optional(
      Type.Union([
        Type.String({ description: 'The region in which the identifcation was issued.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'identification_create_request' },
)

export type IdentificationCreateRequest = Static<typeof IdentificationCreateRequestSchema>

export const ChildLegalEntityCreateSchema = Type.Cyclic(
  {
    LegalEntityAssociationInlineCreateRequestSchema: Type.Object({
      child_legal_entity: Type.Optional(
        Type.Ref('ChildLegalEntityCreateSchema', { description: 'The child legal entity.' }),
      ),
      child_legal_entity_id: Type.Optional(
        Type.String({ description: 'The ID of the child legal entity.' }),
      ),
      ownership_percentage: Type.Optional(
        Type.Union([
          Type.Integer({
            description: "The child entity's ownership percentage iff they are a beneficial owner.",
          }),
          Type.Null(),
        ]),
      ),
      relationship_types: Type.Array(
        Type.Union(
          [
            Type.Literal('authorized_signer'),
            Type.Literal('beneficial_owner'),
            Type.Literal('control_person'),
          ],
          {
            description:
              'A list of relationship types for how the child entity relates to parent entity.',
          },
        ),
      ),
      title: Type.Optional(
        Type.Union([
          Type.String({ description: 'The job title of the child entity at the parent entity.' }),
          Type.Null(),
        ]),
      ),
    }),
    ChildLegalEntityCreateSchema: Type.Object(
      {
        addresses: Type.Optional(
          Type.Array(LegalEntityAddressCreateRequestSchema, {
            description: 'A list of addresses for the entity.',
          }),
        ),
        bank_settings: Type.Optional(Type.Union([LegalEntityBankSettingSchema, Type.Null()])),
        business_description: Type.Optional(
          Type.Union([Type.String({ description: 'A description of the business.' }), Type.Null()]),
        ),
        business_designation: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('exempt_financial_institution'),
                Type.Literal('non_operating_business'),
              ],
              { description: 'Legal designation associated with the business.' },
            ),
            Type.Null(),
          ]),
        ),
        business_name: Type.Optional(
          Type.Union([
            Type.String({ description: "The business's legal business name." }),
            Type.Null(),
          ]),
        ),
        citizenship_country: Type.Optional(
          Type.Union([
            Type.String({ description: 'The country of citizenship for an individual.' }),
            Type.Null(),
          ]),
        ),
        compliance_details: Type.Optional(
          Type.Union([Type.Object({}, { deprecated: true }), Type.Null()]),
        ),
        connection_id: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
            }),
            Type.Null(),
          ]),
        ),
        country_of_incorporation: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
              examples: ['US'],
            }),
            Type.Null(),
          ]),
        ),
        date_formed: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date',
              description: "A business's formation date (YYYY-MM-DD).",
            }),
            Type.Null(),
          ]),
        ),
        date_of_birth: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date',
              description: "An individual's date of birth (YYYY-MM-DD).",
            }),
            Type.Null(),
          ]),
        ),
        documents: Type.Optional(
          Type.Array(
            Type.Object({
              document_type: Type.Union(
                [
                  Type.Literal('articles_of_incorporation'),
                  Type.Literal('certificate_of_good_standing'),
                  Type.Literal('ein_letter'),
                  Type.Literal('generic'),
                  Type.Literal('identification_back'),
                  Type.Literal('identification_front'),
                  Type.Literal('proof_of_address'),
                ],
                { description: 'A category given to the document, can be `null`.' },
              ),
              file_data: Type.String({
                description: 'Base64-encoded file content for the document.',
              }),
              filename: Type.Optional(
                Type.String({ description: 'The original filename of the document.' }),
              ),
            }),
            {
              description:
                'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
            },
          ),
        ),
        doing_business_as_names: Type.Optional(
          Type.Array(
            Type.String({
              description:
                'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
            }),
          ),
        ),
        email: Type.Optional(
          Type.Union([Type.String({ description: "The entity's primary email." }), Type.Null()]),
        ),
        expected_activity_volume: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Monthly expected transaction volume in USD.' }),
            Type.Null(),
          ]),
        ),
        external_id: Type.Optional(
          Type.Union([
            Type.String({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
            Type.Null(),
          ]),
        ),
        first_name: Type.Optional(
          Type.Union([Type.String({ description: "An individual's first name." }), Type.Null()]),
        ),
        identifications: Type.Optional(
          Type.Array(IdentificationCreateRequestSchema, {
            description: 'A list of identifications for the legal entity.',
          }),
        ),
        industry_classifications: Type.Optional(
          Type.Array(LegalEntityIndustryClassificationSchema, {
            description: 'A list of industry classifications for the legal entity.',
          }),
        ),
        intended_use: Type.Optional(
          Type.Union([
            Type.String({ description: 'A description of the intended use of the legal entity.' }),
            Type.Null(),
          ]),
        ),
        last_name: Type.Optional(
          Type.Union([Type.String({ description: "An individual's last name." }), Type.Null()]),
        ),
        legal_entity_associations: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('LegalEntityAssociationInlineCreateRequestSchema'), {
              description: 'The legal entity associations and its child legal entities.',
            }),
            Type.Null(),
          ]),
        ),
        legal_entity_type: Type.Optional(
          Type.Union([Type.Literal('business'), Type.Literal('individual')], {
            description: 'The type of legal entity.',
          }),
        ),
        legal_structure: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('corporation'),
                Type.Literal('llc'),
                Type.Literal('non_profit'),
                Type.Literal('partnership'),
                Type.Literal('sole_proprietorship'),
                Type.Literal('trust'),
              ],
              { description: "The business's legal structure." },
            ),
            Type.Null(),
          ]),
        ),
        listed_exchange: Type.Optional(
          Type.Union([
            Type.String({ description: 'ISO 10383 market identifier code.' }),
            Type.Null(),
          ]),
        ),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          }),
        ),
        middle_name: Type.Optional(
          Type.Union([Type.String({ description: "An individual's middle name." }), Type.Null()]),
        ),
        operating_jurisdictions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
            examples: [['US', 'CA']],
          }),
        ),
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object(
              {
                phone_number: Type.Optional(
                  Type.String({
                    description:
                      'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                  }),
                ),
              },
              { description: 'A list of phone numbers in E.164 format.' },
            ),
          ),
        ),
        politically_exposed_person: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Whether the individual is a politically exposed person.',
            }),
            Type.Null(),
          ]),
        ),
        preferred_name: Type.Optional(
          Type.Union([
            Type.String({ description: "An individual's preferred name." }),
            Type.Null(),
          ]),
        ),
        prefix: Type.Optional(
          Type.Union([Type.String({ description: "An individual's prefix." }), Type.Null()]),
        ),
        primary_social_media_sites: Type.Optional(
          Type.Array(Type.String(), {
            description: "A list of the entity's primary social media URLs.",
          }),
        ),
        regulators: Type.Optional(
          Type.Union([
            Type.Array(LegalEntityRegulatorSchema, {
              description: 'Array of regulatory bodies overseeing this institution.',
            }),
            Type.Null(),
          ]),
        ),
        risk_rating: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
              description: 'The risk rating of the legal entity. One of low, medium, high.',
            }),
            Type.Null(),
          ]),
        ),
        service_provider_legal_entity_id: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'The UUID of the parent legal entity in the service provider tree.',
            }),
            Type.Null(),
          ]),
        ),
        suffix: Type.Optional(
          Type.Union([Type.String({ description: "An individual's suffix." }), Type.Null()]),
        ),
        terms_of_use: Type.Optional(
          Type.Union([
            Type.Object(
              {
                accepted_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                  }),
                ),
                ip_address: Type.Optional(
                  Type.String({
                    description:
                      'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                  }),
                ),
              },
              { description: 'Acceptance of terms of use by the legal entity.' },
            ),
            Type.Null(),
          ]),
        ),
        third_party_verification: Type.Optional(
          Type.Union([ThirdPartyVerificationSchema, Type.Null()]),
        ),
        third_party_verifications: Type.Optional(
          Type.Array(ThirdPartyVerificationSchema, {
            description: 'A list of third-party verifications run by external vendors.',
          }),
        ),
        ticker_symbol: Type.Optional(
          Type.Union([
            Type.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
            Type.Null(),
          ]),
        ),
        wealth_and_employment_details: Type.Optional(
          Type.Union([LegalEntityWealthEmploymentDetailSchema, Type.Null()]),
        ),
        website: Type.Optional(
          Type.Union([
            Type.String({ description: "The entity's primary website URL." }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false, minProperties: 43 },
    ),
  },
  'ChildLegalEntityCreateSchema',
  { ref: 'child_legal_entity_create' },
)

export type ChildLegalEntityCreate = Static<typeof ChildLegalEntityCreateSchema>

export const LegalEntityAssociationInlineCreateRequestSchema = Type.Cyclic(
  {
    ChildLegalEntityCreateSchema: Type.Object(
      {
        addresses: Type.Optional(
          Type.Array(LegalEntityAddressCreateRequestSchema, {
            description: 'A list of addresses for the entity.',
          }),
        ),
        bank_settings: Type.Optional(Type.Union([LegalEntityBankSettingSchema, Type.Null()])),
        business_description: Type.Optional(
          Type.Union([Type.String({ description: 'A description of the business.' }), Type.Null()]),
        ),
        business_designation: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('exempt_financial_institution'),
                Type.Literal('non_operating_business'),
              ],
              { description: 'Legal designation associated with the business.' },
            ),
            Type.Null(),
          ]),
        ),
        business_name: Type.Optional(
          Type.Union([
            Type.String({ description: "The business's legal business name." }),
            Type.Null(),
          ]),
        ),
        citizenship_country: Type.Optional(
          Type.Union([
            Type.String({ description: 'The country of citizenship for an individual.' }),
            Type.Null(),
          ]),
        ),
        compliance_details: Type.Optional(
          Type.Union([Type.Object({}, { deprecated: true }), Type.Null()]),
        ),
        connection_id: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
            }),
            Type.Null(),
          ]),
        ),
        country_of_incorporation: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
              examples: ['US'],
            }),
            Type.Null(),
          ]),
        ),
        date_formed: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date',
              description: "A business's formation date (YYYY-MM-DD).",
            }),
            Type.Null(),
          ]),
        ),
        date_of_birth: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date',
              description: "An individual's date of birth (YYYY-MM-DD).",
            }),
            Type.Null(),
          ]),
        ),
        documents: Type.Optional(
          Type.Array(
            Type.Object({
              document_type: Type.Union(
                [
                  Type.Literal('articles_of_incorporation'),
                  Type.Literal('certificate_of_good_standing'),
                  Type.Literal('ein_letter'),
                  Type.Literal('generic'),
                  Type.Literal('identification_back'),
                  Type.Literal('identification_front'),
                  Type.Literal('proof_of_address'),
                ],
                { description: 'A category given to the document, can be `null`.' },
              ),
              file_data: Type.String({
                description: 'Base64-encoded file content for the document.',
              }),
              filename: Type.Optional(
                Type.String({ description: 'The original filename of the document.' }),
              ),
            }),
            {
              description:
                'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
            },
          ),
        ),
        doing_business_as_names: Type.Optional(
          Type.Array(
            Type.String({
              description:
                'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
            }),
          ),
        ),
        email: Type.Optional(
          Type.Union([Type.String({ description: "The entity's primary email." }), Type.Null()]),
        ),
        expected_activity_volume: Type.Optional(
          Type.Union([
            Type.Integer({ description: 'Monthly expected transaction volume in USD.' }),
            Type.Null(),
          ]),
        ),
        external_id: Type.Optional(
          Type.Union([
            Type.String({
              description: 'An optional user-defined 180 character unique identifier.',
            }),
            Type.Null(),
          ]),
        ),
        first_name: Type.Optional(
          Type.Union([Type.String({ description: "An individual's first name." }), Type.Null()]),
        ),
        identifications: Type.Optional(
          Type.Array(IdentificationCreateRequestSchema, {
            description: 'A list of identifications for the legal entity.',
          }),
        ),
        industry_classifications: Type.Optional(
          Type.Array(LegalEntityIndustryClassificationSchema, {
            description: 'A list of industry classifications for the legal entity.',
          }),
        ),
        intended_use: Type.Optional(
          Type.Union([
            Type.String({ description: 'A description of the intended use of the legal entity.' }),
            Type.Null(),
          ]),
        ),
        last_name: Type.Optional(
          Type.Union([Type.String({ description: "An individual's last name." }), Type.Null()]),
        ),
        legal_entity_associations: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('LegalEntityAssociationInlineCreateRequestSchema'), {
              description: 'The legal entity associations and its child legal entities.',
            }),
            Type.Null(),
          ]),
        ),
        legal_entity_type: Type.Optional(
          Type.Union([Type.Literal('business'), Type.Literal('individual')], {
            description: 'The type of legal entity.',
          }),
        ),
        legal_structure: Type.Optional(
          Type.Union([
            Type.Union(
              [
                Type.Literal('corporation'),
                Type.Literal('llc'),
                Type.Literal('non_profit'),
                Type.Literal('partnership'),
                Type.Literal('sole_proprietorship'),
                Type.Literal('trust'),
              ],
              { description: "The business's legal structure." },
            ),
            Type.Null(),
          ]),
        ),
        listed_exchange: Type.Optional(
          Type.Union([
            Type.String({ description: 'ISO 10383 market identifier code.' }),
            Type.Null(),
          ]),
        ),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Additional data represented as key-value pairs. Both the key and value must be strings.',
            examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
          }),
        ),
        middle_name: Type.Optional(
          Type.Union([Type.String({ description: "An individual's middle name." }), Type.Null()]),
        ),
        operating_jurisdictions: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
            examples: [['US', 'CA']],
          }),
        ),
        phone_numbers: Type.Optional(
          Type.Array(
            Type.Object(
              {
                phone_number: Type.Optional(
                  Type.String({
                    description:
                      'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                  }),
                ),
              },
              { description: 'A list of phone numbers in E.164 format.' },
            ),
          ),
        ),
        politically_exposed_person: Type.Optional(
          Type.Union([
            Type.Boolean({
              description: 'Whether the individual is a politically exposed person.',
            }),
            Type.Null(),
          ]),
        ),
        preferred_name: Type.Optional(
          Type.Union([
            Type.String({ description: "An individual's preferred name." }),
            Type.Null(),
          ]),
        ),
        prefix: Type.Optional(
          Type.Union([Type.String({ description: "An individual's prefix." }), Type.Null()]),
        ),
        primary_social_media_sites: Type.Optional(
          Type.Array(Type.String(), {
            description: "A list of the entity's primary social media URLs.",
          }),
        ),
        regulators: Type.Optional(
          Type.Union([
            Type.Array(LegalEntityRegulatorSchema, {
              description: 'Array of regulatory bodies overseeing this institution.',
            }),
            Type.Null(),
          ]),
        ),
        risk_rating: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
              description: 'The risk rating of the legal entity. One of low, medium, high.',
            }),
            Type.Null(),
          ]),
        ),
        service_provider_legal_entity_id: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description: 'The UUID of the parent legal entity in the service provider tree.',
            }),
            Type.Null(),
          ]),
        ),
        suffix: Type.Optional(
          Type.Union([Type.String({ description: "An individual's suffix." }), Type.Null()]),
        ),
        terms_of_use: Type.Optional(
          Type.Union([
            Type.Object(
              {
                accepted_at: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                  }),
                ),
                ip_address: Type.Optional(
                  Type.String({
                    description:
                      'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                  }),
                ),
              },
              { description: 'Acceptance of terms of use by the legal entity.' },
            ),
            Type.Null(),
          ]),
        ),
        third_party_verification: Type.Optional(
          Type.Union([ThirdPartyVerificationSchema, Type.Null()]),
        ),
        third_party_verifications: Type.Optional(
          Type.Array(ThirdPartyVerificationSchema, {
            description: 'A list of third-party verifications run by external vendors.',
          }),
        ),
        ticker_symbol: Type.Optional(
          Type.Union([
            Type.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
            Type.Null(),
          ]),
        ),
        wealth_and_employment_details: Type.Optional(
          Type.Union([LegalEntityWealthEmploymentDetailSchema, Type.Null()]),
        ),
        website: Type.Optional(
          Type.Union([
            Type.String({ description: "The entity's primary website URL." }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false, minProperties: 43 },
    ),
    LegalEntityAssociationInlineCreateRequestSchema: Type.Object({
      child_legal_entity: Type.Optional(
        Type.Ref('ChildLegalEntityCreateSchema', { description: 'The child legal entity.' }),
      ),
      child_legal_entity_id: Type.Optional(
        Type.String({ description: 'The ID of the child legal entity.' }),
      ),
      ownership_percentage: Type.Optional(
        Type.Union([
          Type.Integer({
            description: "The child entity's ownership percentage iff they are a beneficial owner.",
          }),
          Type.Null(),
        ]),
      ),
      relationship_types: Type.Array(
        Type.Union(
          [
            Type.Literal('authorized_signer'),
            Type.Literal('beneficial_owner'),
            Type.Literal('control_person'),
          ],
          {
            description:
              'A list of relationship types for how the child entity relates to parent entity.',
          },
        ),
      ),
      title: Type.Optional(
        Type.Union([
          Type.String({ description: 'The job title of the child entity at the parent entity.' }),
          Type.Null(),
        ]),
      ),
    }),
  },
  'LegalEntityAssociationInlineCreateRequestSchema',
  { ref: 'legal_entity_association_inline_create_request' },
)

export type LegalEntityAssociationInlineCreateRequest = Static<
  typeof LegalEntityAssociationInlineCreateRequestSchema
>

export const ConnectionLegalEntitySchema = Type.Object(
  {
    connection_id: Type.String({ description: 'The ID of the connection.' }),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    legal_entity_id: Type.String({ description: 'The ID of the legal entity.' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    status: Type.Union(
      [
        Type.Literal('completed'),
        Type.Literal('denied'),
        Type.Literal('failed'),
        Type.Literal('processing'),
        Type.Literal('suspended'),
      ],
      { description: 'The status of the connection legal entity.' },
    ),
    updated_at: Type.String({ format: 'date-time' }),
    vendor_id: Type.String({ description: 'The ID of the legal entity at the vendor.' }),
  },
  { ref: 'connection_legal_entity', additionalProperties: false, minProperties: 10 },
)

export type ConnectionLegalEntity = Static<typeof ConnectionLegalEntitySchema>

export const ConnectionLegalEntityCreateRequestSchema = Type.Object(
  {
    connection_id: Type.String({ description: 'The ID of the connection.' }),
    legal_entity: Type.Optional(
      Type.Object(
        {
          addresses: Type.Optional(
            Type.Array(LegalEntityAddressCreateRequestSchema, {
              description: 'A list of addresses for the entity.',
            }),
          ),
          bank_settings: Type.Optional(Type.Union([LegalEntityBankSettingSchema, Type.Null()])),
          business_description: Type.Optional(
            Type.Union([
              Type.String({ description: 'A description of the business.' }),
              Type.Null(),
            ]),
          ),
          business_designation: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('exempt_financial_institution'),
                  Type.Literal('non_operating_business'),
                ],
                { description: 'Legal designation associated with the business.' },
              ),
              Type.Null(),
            ]),
          ),
          business_name: Type.Optional(
            Type.Union([
              Type.String({ description: "The business's legal business name." }),
              Type.Null(),
            ]),
          ),
          citizenship_country: Type.Optional(
            Type.Union([
              Type.String({ description: 'The country of citizenship for an individual.' }),
              Type.Null(),
            ]),
          ),
          compliance_details: Type.Optional(
            Type.Union([Type.Object({}, { deprecated: true }), Type.Null()]),
          ),
          connection_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
              }),
              Type.Null(),
            ]),
          ),
          country_of_incorporation: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
                examples: ['US'],
              }),
              Type.Null(),
            ]),
          ),
          date_formed: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description: "A business's formation date (YYYY-MM-DD).",
              }),
              Type.Null(),
            ]),
          ),
          date_of_birth: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description: "An individual's date of birth (YYYY-MM-DD).",
              }),
              Type.Null(),
            ]),
          ),
          documents: Type.Optional(
            Type.Array(
              Type.Object({
                document_type: Type.Union(
                  [
                    Type.Literal('articles_of_incorporation'),
                    Type.Literal('certificate_of_good_standing'),
                    Type.Literal('ein_letter'),
                    Type.Literal('generic'),
                    Type.Literal('identification_back'),
                    Type.Literal('identification_front'),
                    Type.Literal('proof_of_address'),
                  ],
                  { description: 'A category given to the document, can be `null`.' },
                ),
                file_data: Type.String({
                  description: 'Base64-encoded file content for the document.',
                }),
                filename: Type.Optional(
                  Type.String({ description: 'The original filename of the document.' }),
                ),
              }),
              {
                description:
                  'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
              },
            ),
          ),
          doing_business_as_names: Type.Optional(
            Type.Array(
              Type.String({
                description:
                  'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
              }),
            ),
          ),
          email: Type.Optional(
            Type.Union([Type.String({ description: "The entity's primary email." }), Type.Null()]),
          ),
          expected_activity_volume: Type.Optional(
            Type.Union([
              Type.Integer({ description: 'Monthly expected transaction volume in USD.' }),
              Type.Null(),
            ]),
          ),
          external_id: Type.Optional(
            Type.Union([
              Type.String({
                description: 'An optional user-defined 180 character unique identifier.',
              }),
              Type.Null(),
            ]),
          ),
          first_name: Type.Optional(
            Type.Union([Type.String({ description: "An individual's first name." }), Type.Null()]),
          ),
          identifications: Type.Optional(
            Type.Array(IdentificationCreateRequestSchema, {
              description: 'A list of identifications for the legal entity.',
            }),
          ),
          industry_classifications: Type.Optional(
            Type.Array(LegalEntityIndustryClassificationSchema, {
              description: 'A list of industry classifications for the legal entity.',
            }),
          ),
          intended_use: Type.Optional(
            Type.Union([
              Type.String({
                description: 'A description of the intended use of the legal entity.',
              }),
              Type.Null(),
            ]),
          ),
          last_name: Type.Optional(
            Type.Union([Type.String({ description: "An individual's last name." }), Type.Null()]),
          ),
          legal_entity_associations: Type.Optional(
            Type.Union([
              Type.Array(LegalEntityAssociationInlineCreateRequestSchema, {
                description: 'The legal entity associations and its child legal entities.',
              }),
              Type.Null(),
            ]),
          ),
          legal_entity_type: Type.Optional(
            Type.Union([Type.Literal('business'), Type.Literal('individual')], {
              description: 'The type of legal entity.',
            }),
          ),
          legal_structure: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Type.Literal('corporation'),
                  Type.Literal('llc'),
                  Type.Literal('non_profit'),
                  Type.Literal('partnership'),
                  Type.Literal('sole_proprietorship'),
                  Type.Literal('trust'),
                ],
                { description: "The business's legal structure." },
              ),
              Type.Null(),
            ]),
          ),
          listed_exchange: Type.Optional(
            Type.Union([
              Type.String({ description: 'ISO 10383 market identifier code.' }),
              Type.Null(),
            ]),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          middle_name: Type.Optional(
            Type.Union([Type.String({ description: "An individual's middle name." }), Type.Null()]),
          ),
          operating_jurisdictions: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
              examples: [['US', 'CA']],
            }),
          ),
          phone_numbers: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  phone_number: Type.Optional(
                    Type.String({
                      description:
                        'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
                    }),
                  ),
                },
                { description: 'A list of phone numbers in E.164 format.' },
              ),
            ),
          ),
          politically_exposed_person: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'Whether the individual is a politically exposed person.',
              }),
              Type.Null(),
            ]),
          ),
          preferred_name: Type.Optional(
            Type.Union([
              Type.String({ description: "An individual's preferred name." }),
              Type.Null(),
            ]),
          ),
          prefix: Type.Optional(
            Type.Union([Type.String({ description: "An individual's prefix." }), Type.Null()]),
          ),
          primary_social_media_sites: Type.Optional(
            Type.Array(Type.String(), {
              description: "A list of the entity's primary social media URLs.",
            }),
          ),
          regulators: Type.Optional(
            Type.Union([
              Type.Array(LegalEntityRegulatorSchema, {
                description: 'Array of regulatory bodies overseeing this institution.',
              }),
              Type.Null(),
            ]),
          ),
          risk_rating: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
                description: 'The risk rating of the legal entity. One of low, medium, high.',
              }),
              Type.Null(),
            ]),
          ),
          service_provider_legal_entity_id: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description: 'The UUID of the parent legal entity in the service provider tree.',
              }),
              Type.Null(),
            ]),
          ),
          suffix: Type.Optional(
            Type.Union([Type.String({ description: "An individual's suffix." }), Type.Null()]),
          ),
          terms_of_use: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  accepted_at: Type.Optional(
                    Type.String({
                      format: 'date-time',
                      description:
                        'The ISO 8601 timestamp indicating when the terms of use were accepted.',
                    }),
                  ),
                  ip_address: Type.Optional(
                    Type.String({
                      description:
                        'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
                    }),
                  ),
                },
                { description: 'Acceptance of terms of use by the legal entity.' },
              ),
              Type.Null(),
            ]),
          ),
          third_party_verification: Type.Optional(
            Type.Union([ThirdPartyVerificationSchema, Type.Null()]),
          ),
          third_party_verifications: Type.Optional(
            Type.Array(ThirdPartyVerificationSchema, {
              description: 'A list of third-party verifications run by external vendors.',
            }),
          ),
          ticker_symbol: Type.Optional(
            Type.Union([
              Type.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
              Type.Null(),
            ]),
          ),
          wealth_and_employment_details: Type.Optional(
            Type.Union([LegalEntityWealthEmploymentDetailSchema, Type.Null()]),
          ),
          website: Type.Optional(
            Type.Union([
              Type.String({ description: "The entity's primary website URL." }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'The legal entity.' },
      ),
    ),
    legal_entity_id: Type.Optional(Type.String({ description: 'The ID of the legal entity.' })),
  },
  { ref: 'connection_legal_entity_create_request' },
)

export type ConnectionLegalEntityCreateRequest = Static<
  typeof ConnectionLegalEntityCreateRequestSchema
>

export const ConnectionLegalEntityUpdateRequestSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Literal('processing', { description: 'The status of the connection legal entity.' }),
    ),
  },
  { ref: 'connection_legal_entity_update_request' },
)

export type ConnectionLegalEntityUpdateRequest = Static<
  typeof ConnectionLegalEntityUpdateRequestSchema
>

export const CounterpartySchema = Type.Object(
  {
    accounts: Type.Array(
      Type.Object(
        {
          account_details: Type.Optional(Type.Array(AccountDetailSchema)),
          account_type: Type.Optional(ExternalAccountTypeSchema),
          card_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          contact_details: Type.Optional(Type.Array(ContactDetailSchema)),
          created_at: Type.Optional(Type.String({ format: 'date-time' })),
          discarded_at: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
          ),
          external_id: Type.Optional(
            Type.Union([
              Type.String({
                description: 'An optional user-defined 180 character unique identifier.',
              }),
              Type.Null(),
            ]),
          ),
          id: Type.Optional(Type.String({ format: 'uuid' })),
          ledger_account_id: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description:
                  'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
              }),
              Type.Null(),
            ]),
          ),
          live_mode: Type.Optional(
            Type.Boolean({
              description:
                'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
            }),
          ),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              }),
              Type.Null(),
            ]),
          ),
          object: Type.Optional(Type.String()),
          party_address: Type.Optional(AddressSchema),
          party_name: Type.Optional(
            Type.String({ description: 'The legal name of the entity which owns the account.' }),
          ),
          party_type: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('business'), Type.Literal('individual')], {
                description: 'Either `individual` or `business`.',
              }),
              Type.Null(),
            ]),
          ),
          routing_details: Type.Optional(Type.Array(RoutingDetailSchema)),
          updated_at: Type.Optional(Type.String({ format: 'date-time' })),
          verification_source: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Literal('ach_prenote'),
                Type.Literal('microdeposits'),
                Type.Literal('plaid'),
              ]),
              Type.Null(),
            ]),
          ),
          verification_status: Type.Optional(
            Type.Union([
              Type.Literal('pending_verification'),
              Type.Literal('unverified'),
              Type.Literal('verified'),
            ]),
          ),
        },
        { additionalProperties: false, minProperties: 20 },
      ),
      { description: 'The accounts for this counterparty.' },
    ),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    email: Type.Union([
      Type.String({ format: 'email', description: "The counterparty's email." }),
      Type.Null(),
    ]),
    external_id: Type.Union([
      Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    legal_entity_id: Type.Union([
      Type.String({ format: 'uuid', description: 'The id of the legal entity.' }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Type.Union([
      Type.String({ description: 'A human friendly name for this counterparty.' }),
      Type.Null(),
    ]),
    object: Type.String(),
    send_remittance_advice: Type.Boolean({
      description:
        'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
    }),
    updated_at: Type.String({ format: 'date-time' }),
    verification_status: Type.String({
      description: 'The verification status of the counterparty.',
      deprecated: true,
    }),
  },
  { ref: 'counterparty', additionalProperties: false, minProperties: 14 },
)

export type Counterparty = Static<typeof CounterpartySchema>

export const CounterpartyCollectAccountRequestSchema = Type.Object(
  {
    custom_redirect: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL you want your customer to visit upon filling out the form. By default, they will be sent to a Modern Treasury landing page. This must be a valid HTTPS URL if set.',
      }),
    ),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        'One of `credit` or `debit`. Use `credit` when you want to pay a counterparty. Use `debit` when you need to charge a counterparty. This field helps us send a more tailored email to your counterparties."',
    }),
    fields: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('name'),
          Type.Literal('nameOnAccount'),
          Type.Literal('taxpayerIdentifier'),
          Type.Literal('accountType'),
          Type.Literal('accountNumber'),
          Type.Literal('ibanNumber'),
          Type.Literal('clabeNumber'),
          Type.Literal('walletAddress'),
          Type.Literal('routingNumber'),
          Type.Literal('abaWireRoutingNumber'),
          Type.Literal('swiftCode'),
          Type.Literal('auBsb'),
          Type.Literal('caCpa'),
          Type.Literal('cnaps'),
          Type.Literal('gbSortCode'),
          Type.Literal('inIfsc'),
          Type.Literal('myBranchCode'),
          Type.Literal('brCodigo'),
          Type.Literal('routingNumberType'),
          Type.Literal('address'),
          Type.Literal('jpZenginCode'),
          Type.Literal('seBankgiroClearingCode'),
          Type.Literal('nzNationalClearingCode'),
          Type.Literal('hkInterbankClearingCode'),
          Type.Literal('dkInterbankClearingCode'),
          Type.Literal('zaNationalClearingCode'),
        ]),
        {
          description:
            'The list of fields you want on the form. This field is optional and if it is not set, will default to [\\"nameOnAccount\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\"]. The full list of options is [\\"name\\", \\"nameOnAccount\\", \\"taxpayerIdentifier\\", \\"accountType\\", \\"accountNumber\\", \\"routingNumber\\", \\"address\\", \\"ibanNumber\\", \\"swiftCode\\"].',
        },
      ),
    ),
    send_email: Type.Optional(
      Type.Boolean({
        description:
          'By default, Modern Treasury will send an email to your counterparty that includes a link to the form they must fill out. However, if you would like to send the counterparty the link, you can set this parameter to `false`. The JSON body will include the link to the secure Modern Treasury form.',
      }),
    ),
  },
  { ref: 'counterparty_collect_account_request' },
)

export type CounterpartyCollectAccountRequest = Static<
  typeof CounterpartyCollectAccountRequestSchema
>

export const CounterpartyCollectAccountResponseSchema = Type.Object(
  {
    form_link: Type.String({
      format: 'uri',
      description:
        'This is the link to the secure Modern Treasury form. By default, Modern Treasury will send an email to your counterparty that includes a link to this form. However, if `send_email` is passed as `false` in the body then Modern Treasury will not send the email and you can send it to the counterparty directly.',
    }),
    id: Type.String({ description: 'The id of the existing counterparty.' }),
    is_resend: Type.Boolean({
      description:
        'This field will be `true` if an email requesting account details has already been sent to this counterparty.',
    }),
  },
  { ref: 'counterparty_collect_account_response', additionalProperties: false, minProperties: 3 },
)

export type CounterpartyCollectAccountResponse = Static<
  typeof CounterpartyCollectAccountResponseSchema
>

export const LegalEntityCreateRequestSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(LegalEntityAddressCreateRequestSchema, {
        description: 'A list of addresses for the entity.',
      }),
    ),
    bank_settings: Type.Optional(Type.Union([LegalEntityBankSettingSchema, Type.Null()])),
    business_description: Type.Optional(
      Type.Union([Type.String({ description: 'A description of the business.' }), Type.Null()]),
    ),
    business_designation: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('exempt_financial_institution'), Type.Literal('non_operating_business')],
          { description: 'Legal designation associated with the business.' },
        ),
        Type.Null(),
      ]),
    ),
    business_name: Type.Optional(
      Type.Union([
        Type.String({ description: "The business's legal business name." }),
        Type.Null(),
      ]),
    ),
    citizenship_country: Type.Optional(
      Type.Union([
        Type.String({ description: 'The country of citizenship for an individual.' }),
        Type.Null(),
      ]),
    ),
    compliance_details: Type.Optional(
      Type.Union([Type.Object({}, { deprecated: true }), Type.Null()]),
    ),
    connection_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The connection ID for the connection the legal entity is associated with. Defaults to the id of the connection designated with an is_default value of true or the id of an existing operational connection if only one is available. Pass in a value of null to prevent the connection from being associated with the legal entity.',
        }),
        Type.Null(),
      ]),
    ),
    country_of_incorporation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
          examples: ['US'],
        }),
        Type.Null(),
      ]),
    ),
    date_formed: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: "A business's formation date (YYYY-MM-DD)." }),
        Type.Null(),
      ]),
    ),
    date_of_birth: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: "An individual's date of birth (YYYY-MM-DD)." }),
        Type.Null(),
      ]),
    ),
    documents: Type.Optional(
      Type.Array(
        Type.Object({
          document_type: Type.Union(
            [
              Type.Literal('articles_of_incorporation'),
              Type.Literal('certificate_of_good_standing'),
              Type.Literal('ein_letter'),
              Type.Literal('generic'),
              Type.Literal('identification_back'),
              Type.Literal('identification_front'),
              Type.Literal('proof_of_address'),
            ],
            { description: 'A category given to the document, can be `null`.' },
          ),
          file_data: Type.String({ description: 'Base64-encoded file content for the document.' }),
          filename: Type.Optional(
            Type.String({ description: 'The original filename of the document.' }),
          ),
        }),
        {
          description:
            'A list of documents to attach to the legal entity (e.g. articles of incorporation, certificate of good standing, proof of address).',
        },
      ),
    ),
    doing_business_as_names: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        }),
      ),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ description: "The entity's primary email." }), Type.Null()]),
    ),
    expected_activity_volume: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Monthly expected transaction volume in USD.' }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    first_name: Type.Optional(
      Type.Union([Type.String({ description: "An individual's first name." }), Type.Null()]),
    ),
    identifications: Type.Optional(
      Type.Array(IdentificationCreateRequestSchema, {
        description: 'A list of identifications for the legal entity.',
      }),
    ),
    industry_classifications: Type.Optional(
      Type.Array(LegalEntityIndustryClassificationSchema, {
        description: 'A list of industry classifications for the legal entity.',
      }),
    ),
    intended_use: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the intended use of the legal entity.' }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(
      Type.Union([Type.String({ description: "An individual's last name." }), Type.Null()]),
    ),
    legal_entity_associations: Type.Optional(
      Type.Union([
        Type.Array(LegalEntityAssociationInlineCreateRequestSchema, {
          description: 'The legal entity associations and its child legal entities.',
        }),
        Type.Null(),
      ]),
    ),
    legal_entity_type: Type.Union([Type.Literal('business'), Type.Literal('individual')], {
      description: 'The type of legal entity.',
    }),
    legal_structure: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('corporation'),
            Type.Literal('llc'),
            Type.Literal('non_profit'),
            Type.Literal('partnership'),
            Type.Literal('sole_proprietorship'),
            Type.Literal('trust'),
          ],
          { description: "The business's legal structure." },
        ),
        Type.Null(),
      ]),
    ),
    listed_exchange: Type.Optional(
      Type.Union([Type.String({ description: 'ISO 10383 market identifier code.' }), Type.Null()]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    middle_name: Type.Optional(
      Type.Union([Type.String({ description: "An individual's middle name." }), Type.Null()]),
    ),
    operating_jurisdictions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
        examples: [['US', 'CA']],
      }),
    ),
    phone_numbers: Type.Optional(
      Type.Array(
        Type.Object(
          {
            phone_number: Type.Optional(
              Type.String({
                description:
                  'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              }),
            ),
          },
          { description: 'A list of phone numbers in E.164 format.' },
        ),
      ),
    ),
    politically_exposed_person: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
        Type.Null(),
      ]),
    ),
    preferred_name: Type.Optional(
      Type.Union([Type.String({ description: "An individual's preferred name." }), Type.Null()]),
    ),
    prefix: Type.Optional(
      Type.Union([Type.String({ description: "An individual's prefix." }), Type.Null()]),
    ),
    primary_social_media_sites: Type.Optional(
      Type.Array(Type.String(), {
        description: "A list of the entity's primary social media URLs.",
      }),
    ),
    regulators: Type.Optional(
      Type.Union([
        Type.Array(LegalEntityRegulatorSchema, {
          description: 'Array of regulatory bodies overseeing this institution.',
        }),
        Type.Null(),
      ]),
    ),
    risk_rating: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
          description: 'The risk rating of the legal entity. One of low, medium, high.',
        }),
        Type.Null(),
      ]),
    ),
    service_provider_legal_entity_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The UUID of the parent legal entity in the service provider tree.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Literal('draft', {
        description:
          "Set to draft to create the legal entity as a draft. Omit to create it as pending. Inline child legal entities take the parent's status.",
      }),
    ),
    suffix: Type.Optional(
      Type.Union([Type.String({ description: "An individual's suffix." }), Type.Null()]),
    ),
    terms_of_use: Type.Optional(
      Type.Union([
        Type.Object(
          {
            accepted_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              }),
            ),
            ip_address: Type.Optional(
              Type.String({
                description:
                  'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              }),
            ),
          },
          { description: 'Acceptance of terms of use by the legal entity.' },
        ),
        Type.Null(),
      ]),
    ),
    third_party_verification: Type.Optional(
      Type.Union([ThirdPartyVerificationSchema, Type.Null()]),
    ),
    third_party_verifications: Type.Optional(
      Type.Array(ThirdPartyVerificationSchema, {
        description: 'A list of third-party verifications run by external vendors.',
      }),
    ),
    ticker_symbol: Type.Optional(
      Type.Union([
        Type.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
        Type.Null(),
      ]),
    ),
    wealth_and_employment_details: Type.Optional(
      Type.Union([LegalEntityWealthEmploymentDetailSchema, Type.Null()]),
    ),
    website: Type.Optional(
      Type.Union([Type.String({ description: "The entity's primary website URL." }), Type.Null()]),
    ),
  },
  { ref: 'legal_entity_create_request' },
)

export type LegalEntityCreateRequest = Static<typeof LegalEntityCreateRequestSchema>

export const CounterpartyCreateRequestSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(
        Type.Object({
          account_details: Type.Optional(
            Type.Array(
              Type.Object({
                account_number: Type.String(),
                account_number_type: Type.Optional(
                  Type.Union([
                    Type.Literal('arbitrum_address'),
                    Type.Literal('au_number'),
                    Type.Literal('avalanche_address'),
                    Type.Literal('base_address'),
                    Type.Literal('card_token'),
                    Type.Literal('clabe'),
                    Type.Literal('ethereum_address'),
                    Type.Literal('hk_number'),
                    Type.Literal('iban'),
                    Type.Literal('id_number'),
                    Type.Literal('nz_number'),
                    Type.Literal('other'),
                    Type.Literal('polygon_address'),
                    Type.Literal('sg_number'),
                    Type.Literal('solana_address'),
                  ]),
                ),
              }),
            ),
          ),
          account_type: Type.Optional(ExternalAccountTypeSchema),
          contact_details: Type.Optional(Type.Array(ContactDetailCreateRequestSchema)),
          external_id: Type.Optional(
            Type.Union([
              Type.String({
                description: 'An optional user-defined 180 character unique identifier.',
              }),
              Type.Null(),
            ]),
          ),
          ledger_account: Type.Optional(LedgerAccountCreateRequestSchema),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              }),
              Type.Null(),
            ]),
          ),
          party_address: Type.Optional(AddressRequestSchema),
          party_identifier: Type.Optional(Type.String()),
          party_name: Type.Optional(
            Type.String({
              description:
                "If this value isn't provided, it will be inherited from the counterparty's name.",
            }),
          ),
          party_type: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('business'), Type.Literal('individual')], {
                description: 'Either `individual` or `business`.',
              }),
              Type.Null(),
            ]),
          ),
          plaid_processor_token: Type.Optional(
            Type.String({
              description:
                "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
            }),
          ),
          routing_details: Type.Optional(
            Type.Array(
              Type.Object({
                payment_type: Type.Optional(
                  Type.Union([
                    Type.Literal('ach'),
                    Type.Literal('au_becs'),
                    Type.Literal('bacs'),
                    Type.Literal('book'),
                    Type.Literal('card'),
                    Type.Literal('chats'),
                    Type.Literal('check'),
                    Type.Literal('cross_border'),
                    Type.Literal('dk_nets'),
                    Type.Literal('eft'),
                    Type.Literal('gb_fps'),
                    Type.Literal('masav'),
                    Type.Literal('mx_ccen'),
                    Type.Literal('neft'),
                    Type.Literal('nics'),
                    Type.Literal('nz_becs'),
                    Type.Literal('pl_elixir'),
                    Type.Literal('rtp'),
                    Type.Literal('se_bankgirot'),
                    Type.Literal('sepa'),
                    Type.Literal('sg_giro'),
                    Type.Literal('sic'),
                    Type.Literal('stablecoin'),
                    Type.Literal('wire'),
                    Type.Literal('zengin'),
                  ]),
                ),
                routing_number: Type.String(),
                routing_number_type: Type.Union([
                  Type.Literal('aba'),
                  Type.Literal('au_bsb'),
                  Type.Literal('br_codigo'),
                  Type.Literal('ca_cpa'),
                  Type.Literal('chips'),
                  Type.Literal('cnaps'),
                  Type.Literal('dk_interbank_clearing_code'),
                  Type.Literal('gb_sort_code'),
                  Type.Literal('hk_interbank_clearing_code'),
                  Type.Literal('il_bank_code'),
                  Type.Literal('in_ifsc'),
                  Type.Literal('jp_zengin_code'),
                  Type.Literal('my_branch_code'),
                  Type.Literal('mx_bank_identifier'),
                  Type.Literal('nz_national_clearing_code'),
                  Type.Literal('pl_national_clearing_code'),
                  Type.Literal('se_bankgiro_clearing_code'),
                  Type.Literal('sg_interbank_clearing_code'),
                  Type.Literal('swift'),
                  Type.Literal('vasp'),
                  Type.Literal('za_national_clearing_code'),
                ]),
              }),
            ),
          ),
        }),
        { description: 'The accounts for this counterparty.' },
      ),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ format: 'email', description: "The counterparty's email." }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    legal_entity: Type.Optional(LegalEntityCreateRequestSchema),
    legal_entity_id: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'The id of the legal entity.' }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.Union([
      Type.String({ description: 'A human friendly name for this counterparty.' }),
      Type.Null(),
    ]),
    send_remittance_advice: Type.Optional(
      Type.Boolean({
        description:
          'Send an email to the counterparty whenever an associated payment order is sent to the bank.',
      }),
    ),
    taxpayer_identifier: Type.Optional(Type.String({ description: 'Either a valid SSN or EIN.' })),
    verification_status: Type.Optional(
      Type.String({
        description: 'The verification status of the counterparty.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'counterparty_create_request' },
)

export type CounterpartyCreateRequest = Static<typeof CounterpartyCreateRequestSchema>

export const CounterpartyUpdateRequestSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ format: 'email', description: 'A new email for the counterparty.' }),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    legal_entity_id: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'The id of the legal entity.' }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'A new name for the counterparty. Will only update if passed.' }),
    ),
    send_remittance_advice: Type.Optional(
      Type.Boolean({
        description:
          'If this is `true`, Modern Treasury will send an email to the counterparty whenever an associated payment order is sent to the bank.',
      }),
    ),
    taxpayer_identifier: Type.Optional(Type.String({ description: 'Either a valid SSN or EIN.' })),
  },
  { ref: 'counterparty_update_request' },
)

export type CounterpartyUpdateRequest = Static<typeof CounterpartyUpdateRequestSchema>

export const CurrentLedgerAccountBalanceStateSchema = Type.Object(
  {
    balances: LedgerBalancesSchema,
    ledger_account_lock_version: Type.Integer({
      description: 'The current lock version of the ledger account.',
    }),
    triggered: Type.Boolean({
      description:
        "If `true`, the ledger account's balances satisfy the `alert_condition` at this lock version.",
    }),
  },
  { ref: 'current_ledger_account_balance_state', additionalProperties: false, minProperties: 3 },
)

export type CurrentLedgerAccountBalanceState = Static<typeof CurrentLedgerAccountBalanceStateSchema>

export const DocumentCreateRequestSchema = Type.Object(
  {
    document_type: Type.Optional(
      Type.String({ description: 'A category given to the document, can be `null`.' }),
    ),
    documentable_id: Type.Optional(
      Type.String({ description: 'The unique identifier for the associated object.' }),
    ),
    documentable_type: Type.Optional(
      Type.Union([
        Type.Literal('connection'),
        Type.Literal('counterparty'),
        Type.Literal('expected_payment'),
        Type.Literal('identification'),
        Type.Literal('incoming_payment_detail'),
        Type.Literal('internal_account'),
        Type.Literal('legal_entity'),
        Type.Literal('payment_order'),
        Type.Literal('return'),
        Type.Literal('transaction'),
      ]),
    ),
    file: Type.String(),
  },
  { ref: 'document_create_request' },
)

export type DocumentCreateRequest = Static<typeof DocumentCreateRequestSchema>

export const EmbeddableFlowSchema = Type.Object(
  {
    client_token: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    expires_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    options: Type.Union([
      Type.Object(
        { legal_entity_id: Type.String({ format: 'uuid' }), type: Type.Literal('individual') },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          counterparty_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
          external_account_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
          payment_types: Type.Array(Type.String()),
          receiving_countries: Type.Array(Type.String()),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          amount: Type.Integer(),
          counterparty_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
          currency: Type.String(),
          direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')]),
          due_date: Type.Union([Type.String({ format: 'date' }), Type.Null()]),
          effective_date_selection_enabled: Type.Boolean(),
          existing_external_accounts_filter: Type.Union([Type.Literal('verified'), Type.Null()]),
          external_account_collection: Type.Union([
            Type.Literal('enabled'),
            Type.Literal('disabled'),
          ]),
          originating_account_id: Type.String({ format: 'uuid' }),
          payment_order_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
          receiving_account_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
          selected_effective_date: Type.Union([Type.String({ format: 'date' }), Type.Null()]),
        },
        { additionalProperties: false },
      ),
    ]),
    status: Type.Union(
      [
        Type.Literal('cancelled'),
        Type.Literal('completed'),
        Type.Literal('expired'),
        Type.Literal('pending'),
      ],
      { description: 'The current status of the underlying flow.' },
    ),
    template: Type.Union([
      Type.Literal('legal_entity_onboarding'),
      Type.Literal('account_collection'),
      Type.Literal('payment'),
    ]),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'embeddable_flow', additionalProperties: false, minProperties: 10, maxProperties: 10 },
)

export type EmbeddableFlow = Static<typeof EmbeddableFlowSchema>

export const PaymentFlowCreateRequestSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        "Required. Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
    counterparty_id: Type.String({
      format: 'uuid',
      description:
        'Required. The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this model.',
    }),
    currency: Type.String({ description: 'Required. The currency of the payment.' }),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        "Required. Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
    }),
    due_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Optional. Can only be passed in when `effective_date_selection_enabled` is `true`. When set, the due date is shown to your end-user in the pre-built UI as they are selecting a payment `effective_date`.',
      }),
    ),
    originating_account_id: Type.String({
      format: 'uuid',
      description: "Required. The ID of one of your organization's internal accounts.",
    }),
  },
  { ref: 'payment_flow_create_request' },
)

export type PaymentFlowCreateRequest = Static<typeof PaymentFlowCreateRequestSchema>

export const EmbeddableFlowCreateRequestSchema = Type.Object(
  {
    options: Type.Union(
      [
        AccountCollectionFlowCreateRequestSchema,
        PaymentFlowCreateRequestSchema,
        Type.Object({ type: Type.Literal('individual') }, { additionalProperties: false }),
      ],
      { description: "The parameters for the selected template's flow." },
    ),
    template: Type.Union([
      Type.Literal('legal_entity_onboarding'),
      Type.Literal('account_collection'),
      Type.Literal('payment'),
    ]),
  },
  { ref: 'embeddable_flow_create_request', additionalProperties: false },
)

export type EmbeddableFlowCreateRequest = Static<typeof EmbeddableFlowCreateRequestSchema>

export const EmbeddableFlowUpdateRequestSchema = Type.Object(
  {
    status: Type.Literal('cancelled', {
      description:
        'The updated status of the flow. Can only be used to mark the flow as `cancelled`.',
    }),
  },
  { ref: 'embeddable_flow_update_request', additionalProperties: false },
)

export type EmbeddableFlowUpdateRequest = Static<typeof EmbeddableFlowUpdateRequestSchema>

export const ErrorMessageSchema = Type.Object(
  {
    errors: Type.Object({
      code: Type.Optional(
        Type.Union([
          Type.Literal('parameter_invalid'),
          Type.Literal('parameter_missing'),
          Type.Literal('resource_not_found'),
          Type.Literal('not_found'),
          Type.Literal('forbidden'),
          Type.Literal('invalid_ip'),
          Type.Literal('invalid_key'),
          Type.Literal('header_invalid'),
          Type.Literal('expired_key'),
          Type.Literal('conflict'),
          Type.Literal('too_many_requests'),
        ]),
      ),
      message: Type.Optional(Type.String()),
      parameter: Type.Optional(Type.String()),
    }),
  },
  { ref: 'error_message' },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const EventSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    data: Type.Any({ description: 'The body of the event.' }),
    entity_id: Type.String({ format: 'uuid', description: 'The ID of the entity for the event.' }),
    event_name: Type.String({ description: 'The name of the event.' }),
    event_time: Type.String({ format: 'date-time', description: 'The time of the event.' }),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    resource: Type.String({ description: 'The type of resource for the event.' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'event', additionalProperties: false, minProperties: 10 },
)

export type Event = Static<typeof EventSchema>

export const ExternalAccountSchema = Type.Object(
  {
    account_details: Type.Array(AccountDetailSchema),
    account_type: ExternalAccountTypeSchema,
    card_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    contact_details: Type.Array(ContactDetailSchema),
    counterparty_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    created_at: Type.String({ format: 'date-time' }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    external_id: Type.Union([
      Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    ledger_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'If the external account links to a ledger account in Modern Treasury, the id of the ledger account will be populated here.',
      }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Type.Union([
      Type.String({
        description:
          "A nickname for the external account. This is only for internal usage and won't affect any payments",
      }),
      Type.Null(),
    ]),
    object: Type.String(),
    party_address: AddressSchema,
    party_name: Type.String({
      description: 'The legal name of the entity which owns the account.',
    }),
    party_type: Type.Union([
      Type.Union([Type.Literal('business'), Type.Literal('individual')], {
        description: 'Either `individual` or `business`.',
      }),
      Type.Null(),
    ]),
    routing_details: Type.Array(RoutingDetailSchema),
    updated_at: Type.String({ format: 'date-time' }),
    verification_source: Type.Union([
      Type.Union([
        Type.Literal('ach_prenote'),
        Type.Literal('microdeposits'),
        Type.Literal('plaid'),
      ]),
      Type.Null(),
    ]),
    verification_status: Type.Union([
      Type.Literal('pending_verification'),
      Type.Literal('unverified'),
      Type.Literal('verified'),
    ]),
  },
  { ref: 'external_account', additionalProperties: false, minProperties: 21 },
)

export type ExternalAccount = Static<typeof ExternalAccountSchema>

export const ExternalAccountCompleteVerificationRequestSchema = Type.Object(
  { amounts: Type.Optional(Type.Array(Type.Integer(), { maxItems: 2, examples: [[2, 4]] })) },
  { ref: 'external_account_complete_verification_request' },
)

export type ExternalAccountCompleteVerificationRequest = Static<
  typeof ExternalAccountCompleteVerificationRequestSchema
>

export const ExternalAccountCreateRequestSchema = Type.Object(
  {
    account_details: Type.Optional(
      Type.Array(
        Type.Object({
          account_number: Type.String(),
          account_number_type: Type.Optional(
            Type.Union([
              Type.Literal('arbitrum_address'),
              Type.Literal('au_number'),
              Type.Literal('avalanche_address'),
              Type.Literal('base_address'),
              Type.Literal('card_token'),
              Type.Literal('clabe'),
              Type.Literal('ethereum_address'),
              Type.Literal('hk_number'),
              Type.Literal('iban'),
              Type.Literal('id_number'),
              Type.Literal('nz_number'),
              Type.Literal('other'),
              Type.Literal('polygon_address'),
              Type.Literal('sg_number'),
              Type.Literal('solana_address'),
            ]),
          ),
        }),
      ),
    ),
    account_type: Type.Optional(ExternalAccountTypeSchema),
    contact_details: Type.Optional(Type.Array(ContactDetailCreateRequestSchema)),
    counterparty_id: Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    ledger_account: Type.Optional(LedgerAccountCreateRequestSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "A nickname for the external account. This is only for internal usage and won't affect any payments",
        }),
        Type.Null(),
      ]),
    ),
    party_address: Type.Optional(AddressRequestSchema),
    party_identifier: Type.Optional(Type.String()),
    party_name: Type.Optional(
      Type.String({
        description:
          "If this value isn't provided, it will be inherited from the counterparty's name.",
      }),
    ),
    party_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('business'), Type.Literal('individual')], {
          description: 'Either `individual` or `business`.',
        }),
        Type.Null(),
      ]),
    ),
    plaid_processor_token: Type.Optional(
      Type.String({
        description:
          "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
      }),
    ),
    routing_details: Type.Optional(
      Type.Array(
        Type.Object({
          payment_type: Type.Optional(
            Type.Union([
              Type.Literal('ach'),
              Type.Literal('au_becs'),
              Type.Literal('bacs'),
              Type.Literal('book'),
              Type.Literal('card'),
              Type.Literal('chats'),
              Type.Literal('check'),
              Type.Literal('cross_border'),
              Type.Literal('dk_nets'),
              Type.Literal('eft'),
              Type.Literal('gb_fps'),
              Type.Literal('masav'),
              Type.Literal('mx_ccen'),
              Type.Literal('neft'),
              Type.Literal('nics'),
              Type.Literal('nz_becs'),
              Type.Literal('pl_elixir'),
              Type.Literal('rtp'),
              Type.Literal('se_bankgirot'),
              Type.Literal('sepa'),
              Type.Literal('sg_giro'),
              Type.Literal('sic'),
              Type.Literal('stablecoin'),
              Type.Literal('wire'),
              Type.Literal('zengin'),
            ]),
          ),
          routing_number: Type.String(),
          routing_number_type: Type.Union([
            Type.Literal('aba'),
            Type.Literal('au_bsb'),
            Type.Literal('br_codigo'),
            Type.Literal('ca_cpa'),
            Type.Literal('chips'),
            Type.Literal('cnaps'),
            Type.Literal('dk_interbank_clearing_code'),
            Type.Literal('gb_sort_code'),
            Type.Literal('hk_interbank_clearing_code'),
            Type.Literal('il_bank_code'),
            Type.Literal('in_ifsc'),
            Type.Literal('jp_zengin_code'),
            Type.Literal('my_branch_code'),
            Type.Literal('mx_bank_identifier'),
            Type.Literal('nz_national_clearing_code'),
            Type.Literal('pl_national_clearing_code'),
            Type.Literal('se_bankgiro_clearing_code'),
            Type.Literal('sg_interbank_clearing_code'),
            Type.Literal('swift'),
            Type.Literal('vasp'),
            Type.Literal('za_national_clearing_code'),
          ]),
        }),
      ),
    ),
  },
  { ref: 'external_account_create_request' },
)

export type ExternalAccountCreateRequest = Static<typeof ExternalAccountCreateRequestSchema>

export const ExternalAccountUpdateRequestSchema = Type.Object(
  {
    account_type: Type.Optional(ExternalAccountTypeSchema),
    counterparty_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "A nickname for the external account. This is only for internal usage and won't affect any payments",
        }),
        Type.Null(),
      ]),
    ),
    party_address: Type.Optional(Type.Union([AddressRequestSchema, Type.Null()])),
    party_name: Type.Optional(
      Type.String({
        description:
          "If this value isn't provided, it will be inherited from the counterparty's name.",
      }),
    ),
    party_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('business'), Type.Literal('individual')], {
          description: 'Either `individual` or `business`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'external_account_update_request' },
)

export type ExternalAccountUpdateRequest = Static<typeof ExternalAccountUpdateRequestSchema>

export const ExternalAccountVerificationAttemptSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    external_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the external account.',
    }),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    originating_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the internal account where the micro-deposits originate from.',
    }),
    payment_type: Type.Union(
      [
        Type.Literal('ach'),
        Type.Literal('au_becs'),
        Type.Literal('bacs'),
        Type.Literal('book'),
        Type.Literal('card'),
        Type.Literal('chats'),
        Type.Literal('check'),
        Type.Literal('cross_border'),
        Type.Literal('dk_nets'),
        Type.Literal('eft'),
        Type.Literal('gb_fps'),
        Type.Literal('masav'),
        Type.Literal('mx_ccen'),
        Type.Literal('neft'),
        Type.Literal('nics'),
        Type.Literal('nz_becs'),
        Type.Literal('pl_elixir'),
        Type.Literal('rtp'),
        Type.Literal('se_bankgirot'),
        Type.Literal('sepa'),
        Type.Literal('sg_giro'),
        Type.Literal('sic'),
        Type.Literal('stablecoin'),
        Type.Literal('wire'),
        Type.Literal('zengin'),
      ],
      {
        description:
          'The type of payment that can be made to this account. Can be `ach`, `eft`, or `rtp`.',
      },
    ),
    priority: Type.Union([
      Type.Union([Type.Literal('high'), Type.Literal('normal')], {
        description: 'The priority of the payment. Can be `normal` or `high`.',
      }),
      Type.Null(),
    ]),
    status: Type.Union(
      [
        Type.Literal('cancelled'),
        Type.Literal('failed'),
        Type.Literal('pending_verification'),
        Type.Literal('verified'),
      ],
      {
        description:
          'The status of the verification attempt. Can be `pending_verification`, `verified`, `failed`, or `cancelled`.',
      },
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'external_account_verification_attempt', additionalProperties: false, minProperties: 10 },
)

export type ExternalAccountVerificationAttempt = Static<
  typeof ExternalAccountVerificationAttemptSchema
>

export const ExternalAccountVerifyRequestSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    fallback_type: Type.Optional(
      Type.Literal('ach', {
        description:
          'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (payment_type=rtp and fallback_type=ach)',
      }),
    ),
    originating_account_id: Type.String({
      format: 'uuid',
      description:
        'The ID of the internal account where the micro-deposits originate from. Both credit and debit capabilities must be enabled.',
    }),
    payment_type: Type.Union(
      [
        Type.Literal('ach'),
        Type.Literal('au_becs'),
        Type.Literal('bacs'),
        Type.Literal('book'),
        Type.Literal('card'),
        Type.Literal('chats'),
        Type.Literal('check'),
        Type.Literal('cross_border'),
        Type.Literal('dk_nets'),
        Type.Literal('eft'),
        Type.Literal('gb_fps'),
        Type.Literal('masav'),
        Type.Literal('mx_ccen'),
        Type.Literal('neft'),
        Type.Literal('nics'),
        Type.Literal('nz_becs'),
        Type.Literal('pl_elixir'),
        Type.Literal('rtp'),
        Type.Literal('se_bankgirot'),
        Type.Literal('sepa'),
        Type.Literal('sg_giro'),
        Type.Literal('sic'),
        Type.Literal('stablecoin'),
        Type.Literal('wire'),
        Type.Literal('zengin'),
      ],
      { description: 'Can be `ach`, `eft`, or `rtp`.' },
    ),
    priority: Type.Optional(
      Type.Union([Type.Literal('high'), Type.Literal('normal')], {
        description:
          'Either `normal` or `high`. For ACH payments, `high` represents a same-day ACH transfer. This will apply to both `payment_type` and `fallback_type`.',
      }),
    ),
  },
  { ref: 'external_account_verify_request' },
)

export type ExternalAccountVerifyRequest = Static<typeof ExternalAccountVerifyRequestSchema>

export const ForeignExchangeQuoteSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    effective_at: Type.String({
      format: 'date-time',
      description: 'The timestamp until when the quoted rate is valid.',
    }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'The timestamp until which the quote must be booked by.',
    }),
    foreign_exchange_indicator: Type.String({
      description:
        'Either `fixed_to_variable` if the `base_amount` was specified, or `variable_to_fixed` if the `target_amount` was specified when requesting the quote.',
    }),
    foreign_exchange_rate: ForeignExchangeRateSchema,
    id: Type.String({ format: 'uuid' }),
    internal_account_id: Type.String({
      format: 'uuid',
      description: 'The ID for the `InternalAccount` this quote is associated with.',
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
    vendor_id: Type.Optional(
      Type.String({ description: 'This vendor assigned ID for this quote.' }),
    ),
  },
  { ref: 'foreign_exchange_quote', additionalProperties: false },
)

export type ForeignExchangeQuote = Static<typeof ForeignExchangeQuoteSchema>

export const ForeignExchangeQuoteCreateRequestSchema = Type.Object(
  {
    base_amount: Type.Optional(
      Type.Integer({
        description:
          'Amount in the lowest denomination of the `base_currency` to convert, often called the "sell" amount.',
      }),
    ),
    base_currency: Type.Optional(CurrencySchema),
    effective_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp until when the quoted rate is valid.',
      }),
    ),
    internal_account_id: Type.String({
      format: 'uuid',
      description: 'The ID for the `InternalAccount` this quote is associated with.',
    }),
    target_amount: Type.Optional(
      Type.Integer({
        description:
          'Amount in the lowest denomination of the `target_currency`, often called the "buy" amount.',
      }),
    ),
    target_currency: CurrencySchema,
  },
  { ref: 'foreign_exchange_quote_create_request', additionalProperties: false },
)

export type ForeignExchangeQuoteCreateRequest = Static<
  typeof ForeignExchangeQuoteCreateRequestSchema
>

export const IdentificationUpdateRequestSchema = Type.Object(
  {
    expiration_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date when the Identification is no longer considered valid by the issuing authority.',
        }),
        Type.Null(),
      ]),
    ),
    id_number: Type.Optional(
      Type.String({ description: 'The ID number of identification document.' }),
    ),
    id_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ad_nrt'),
          Type.Literal('ae_eid'),
          Type.Literal('ae_trn'),
          Type.Literal('ag_tin'),
          Type.Literal('ai_tin'),
          Type.Literal('al_nid'),
          Type.Literal('al_nipt'),
          Type.Literal('am_tin'),
          Type.Literal('ao_nif'),
          Type.Literal('ar_cuil'),
          Type.Literal('ar_cuit'),
          Type.Literal('at_atin'),
          Type.Literal('at_vat'),
          Type.Literal('au_abn'),
          Type.Literal('au_tfn'),
          Type.Literal('aw_tin'),
          Type.Literal('az_pin'),
          Type.Literal('bb_tin'),
          Type.Literal('bd_tin'),
          Type.Literal('be_ent'),
          Type.Literal('be_nrn'),
          Type.Literal('bf_ifu'),
          Type.Literal('bg_egn'),
          Type.Literal('bh_cpr'),
          Type.Literal('bh_vat'),
          Type.Literal('bj_ifu'),
          Type.Literal('bo_nit'),
          Type.Literal('br_cnpj'),
          Type.Literal('br_cpf'),
          Type.Literal('bs_tin'),
          Type.Literal('bt_bin'),
          Type.Literal('bw_tin'),
          Type.Literal('bz_tin'),
          Type.Literal('ca_bn'),
          Type.Literal('ca_sin'),
          Type.Literal('ch_ahv'),
          Type.Literal('ch_uid'),
          Type.Literal('ci_ncc'),
          Type.Literal('cl_run'),
          Type.Literal('cl_rut'),
          Type.Literal('cm_niu'),
          Type.Literal('co_cedulas'),
          Type.Literal('co_nit'),
          Type.Literal('cr_cpf'),
          Type.Literal('cw_crib'),
          Type.Literal('cy_tin'),
          Type.Literal('cz_ico'),
          Type.Literal('cz_rc'),
          Type.Literal('de_stid'),
          Type.Literal('de_stnr'),
          Type.Literal('de_vat'),
          Type.Literal('dk_cpr'),
          Type.Literal('dk_cvr'),
          Type.Literal('dm_tin'),
          Type.Literal('do_cedula'),
          Type.Literal('do_rnc'),
          Type.Literal('drivers_license'),
          Type.Literal('ec_ruc'),
          Type.Literal('ee_ik'),
          Type.Literal('ee_rk'),
          Type.Literal('es_nie'),
          Type.Literal('es_nif'),
          Type.Literal('fi_hetu'),
          Type.Literal('fi_ytj'),
          Type.Literal('fj_tin'),
          Type.Literal('fo_ptal'),
          Type.Literal('fr_nif'),
          Type.Literal('fr_siren'),
          Type.Literal('fr_vat'),
          Type.Literal('gb_nino'),
          Type.Literal('gb_utr'),
          Type.Literal('gb_vat'),
          Type.Literal('gd_tin'),
          Type.Literal('ge_ic'),
          Type.Literal('ge_pn'),
          Type.Literal('ge_tin'),
          Type.Literal('generic_international'),
          Type.Literal('gg_sin'),
          Type.Literal('gh_pin'),
          Type.Literal('gh_tin'),
          Type.Literal('gi_trn'),
          Type.Literal('gl_cpr'),
          Type.Literal('gl_ger'),
          Type.Literal('gm_tin'),
          Type.Literal('gr_vat'),
          Type.Literal('gt_nit'),
          Type.Literal('hk_brn'),
          Type.Literal('hk_hkid'),
          Type.Literal('hn_id'),
          Type.Literal('hn_rtn'),
          Type.Literal('hr_oib'),
          Type.Literal('hu_adj'),
          Type.Literal('hu_anum'),
          Type.Literal('id_nik'),
          Type.Literal('id_npwp'),
          Type.Literal('ie_pps'),
          Type.Literal('ie_trn'),
          Type.Literal('il_cn'),
          Type.Literal('il_pin'),
          Type.Literal('im_trn'),
          Type.Literal('in_lei'),
          Type.Literal('is_knt'),
          Type.Literal('it_cf'),
          Type.Literal('it_piva'),
          Type.Literal('je_ssn'),
          Type.Literal('je_tin'),
          Type.Literal('jm_trn'),
          Type.Literal('jo_tin'),
          Type.Literal('jp_hb'),
          Type.Literal('jp_mn'),
          Type.Literal('ke_pin'),
          Type.Literal('kg_pin'),
          Type.Literal('kn_tin'),
          Type.Literal('kr_brn'),
          Type.Literal('kr_crn'),
          Type.Literal('kr_rrn'),
          Type.Literal('kw_cid'),
          Type.Literal('kz_bin'),
          Type.Literal('kz_iin'),
          Type.Literal('la_tin'),
          Type.Literal('lc_tin'),
          Type.Literal('li_peid'),
          Type.Literal('lk_tin'),
          Type.Literal('ls_tin'),
          Type.Literal('lt_ak'),
          Type.Literal('lt_jak'),
          Type.Literal('lu_mtc'),
          Type.Literal('lu_vat'),
          Type.Literal('lv_pk'),
          Type.Literal('lv_rn'),
          Type.Literal('md_idnp'),
          Type.Literal('me_jmbg'),
          Type.Literal('me_pib'),
          Type.Literal('mg_nif'),
          Type.Literal('mh_ssn'),
          Type.Literal('mo_bir'),
          Type.Literal('mo_tin_b'),
          Type.Literal('mo_tin_i'),
          Type.Literal('mr_nif'),
          Type.Literal('mt_tin'),
          Type.Literal('mt_vat'),
          Type.Literal('mu_tan'),
          Type.Literal('mw_tpin'),
          Type.Literal('mx_curp'),
          Type.Literal('mx_ine'),
          Type.Literal('mx_rfc'),
          Type.Literal('my_npc'),
          Type.Literal('my_nric'),
          Type.Literal('my_tin_b'),
          Type.Literal('mz_nuit'),
          Type.Literal('na_tin'),
          Type.Literal('national_id'),
          Type.Literal('nl_bsn'),
          Type.Literal('nl_btw'),
          Type.Literal('nl_rsin'),
          Type.Literal('no_fdn'),
          Type.Literal('no_mva'),
          Type.Literal('no_orgnr'),
          Type.Literal('nr_tin'),
          Type.Literal('nz_ird'),
          Type.Literal('om_cid'),
          Type.Literal('pa_cedula'),
          Type.Literal('pa_ruc'),
          Type.Literal('passport'),
          Type.Literal('pe_ruc'),
          Type.Literal('pg_tin'),
          Type.Literal('ph_tin'),
          Type.Literal('pl_nip'),
          Type.Literal('pl_pesel'),
          Type.Literal('pt_nif'),
          Type.Literal('py_ruc'),
          Type.Literal('qa_qid'),
          Type.Literal('qa_tin'),
          Type.Literal('ro_cnp'),
          Type.Literal('ro_cui'),
          Type.Literal('rw_tin'),
          Type.Literal('sa_tin'),
          Type.Literal('sa_vat'),
          Type.Literal('se_orgnr'),
          Type.Literal('se_pnmr'),
          Type.Literal('sg_fin'),
          Type.Literal('sg_nric'),
          Type.Literal('sg_uen'),
          Type.Literal('si_dav'),
          Type.Literal('si_tin'),
          Type.Literal('sk_ico'),
          Type.Literal('sk_rc'),
          Type.Literal('sl_tin'),
          Type.Literal('sm_ssi'),
          Type.Literal('sz_tin'),
          Type.Literal('tg_nif'),
          Type.Literal('th_jid'),
          Type.Literal('th_pin'),
          Type.Literal('tj_inn'),
          Type.Literal('to_tin'),
          Type.Literal('tr_tckn'),
          Type.Literal('tt_bir'),
          Type.Literal('tw_nric'),
          Type.Literal('tw_ubn'),
          Type.Literal('ug_tin'),
          Type.Literal('us_ein'),
          Type.Literal('us_itin'),
          Type.Literal('us_ssn'),
          Type.Literal('uy_rut'),
          Type.Literal('uz_inn'),
          Type.Literal('uz_pin'),
          Type.Literal('vn_tin'),
          Type.Literal('za_trn'),
          Type.Literal('za_vat'),
          Type.Literal('zm_tpin'),
        ],
        { description: 'The type of ID number.' },
      ),
    ),
    issuing_country: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
        }),
        Type.Null(),
      ]),
    ),
    issuing_region: Type.Optional(
      Type.Union([
        Type.String({ description: 'The region in which the identifcation was issued.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'identification_update_request' },
)

export type IdentificationUpdateRequest = Static<typeof IdentificationUpdateRequestSchema>

export const IncomingPaymentDetailSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    as_of_date: Type.String({
      format: 'date',
      description: 'The date on which the corresponding transaction will occur.',
    }),
    created_at: Type.String({ format: 'date-time' }),
    currency: CurrencySchema,
    data: Type.Any({
      description: 'The raw data from the payment pre-notification file that we get from the bank.',
    }),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description: 'One of `credit` or `debit`.',
    }),
    failure_reason: Type.Union([
      Type.String({ description: 'The reason the incoming payment detail failed, or `null`.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    internal_account_id: Type.String({
      format: 'uuid',
      description:
        'The ID of the Internal Account for the incoming payment detail. This is always present.',
    }),
    ledger_transaction_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of the ledger transaction linked to the incoming payment detail or `null`.',
      }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    originating_account_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The account number of the originating account for the incoming payment detail.',
        }),
        Type.Null(),
      ]),
    ),
    originating_account_number_safe: Type.Union([
      Type.String({
        description:
          'The last 4 digits of the originating account_number for the incoming payment detail.',
      }),
      Type.Null(),
    ]),
    originating_account_number_type: Type.Union([
      Type.Union(
        [
          Type.Literal('arbitrum_address'),
          Type.Literal('au_number'),
          Type.Literal('avalanche_address'),
          Type.Literal('base_address'),
          Type.Literal('card_token'),
          Type.Literal('clabe'),
          Type.Literal('ethereum_address'),
          Type.Literal('hk_number'),
          Type.Literal('iban'),
          Type.Literal('id_number'),
          Type.Literal('nz_number'),
          Type.Literal('other'),
          Type.Literal('polygon_address'),
          Type.Literal('sg_number'),
          Type.Literal('solana_address'),
        ],
        {
          description:
            'The type of the originating account number for the incoming payment detail.',
        },
      ),
      Type.Null(),
    ]),
    originating_party_address: Type.Optional(Type.Union([AddressSchema, Type.Null()])),
    originating_party_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the originating party for the incoming payment detail.',
        }),
        Type.Null(),
      ]),
    ),
    originating_party_vendor_identifier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The vendor-assigned identifier for the originating party of the incoming payment detail, or `null`.',
        }),
        Type.Null(),
      ]),
    ),
    originating_routing_number: Type.Union([
      Type.String({
        description:
          'The routing number of the originating account for the incoming payment detail.',
      }),
      Type.Null(),
    ]),
    originating_routing_number_type: Type.Union([
      Type.Union(
        [
          Type.Literal('aba'),
          Type.Literal('au_bsb'),
          Type.Literal('br_codigo'),
          Type.Literal('ca_cpa'),
          Type.Literal('chips'),
          Type.Literal('cnaps'),
          Type.Literal('dk_interbank_clearing_code'),
          Type.Literal('gb_sort_code'),
          Type.Literal('hk_interbank_clearing_code'),
          Type.Literal('il_bank_code'),
          Type.Literal('in_ifsc'),
          Type.Literal('jp_zengin_code'),
          Type.Literal('mx_bank_identifier'),
          Type.Literal('my_branch_code'),
          Type.Literal('nz_national_clearing_code'),
          Type.Literal('pl_national_clearing_code'),
          Type.Literal('se_bankgiro_clearing_code'),
          Type.Literal('sg_interbank_clearing_code'),
          Type.Literal('swift'),
          Type.Literal('vasp'),
          Type.Literal('za_national_clearing_code'),
        ],
        {
          description:
            'The type of the originating routing number for the incoming payment detail.',
        },
      ),
      Type.Null(),
    ]),
    receiving_account_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The account number of the receiving account for the incoming payment detail, or `null`.',
        }),
        Type.Null(),
      ]),
    ),
    receiving_account_number_safe: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The last 4 digits of the receiving account number for the incoming payment detail, or `null`.',
        }),
        Type.Null(),
      ]),
    ),
    reconciliation_status: Type.Union(
      [
        Type.Literal('unreconciled'),
        Type.Literal('tentatively_reconciled'),
        Type.Literal('reconciled'),
      ],
      { description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' },
    ),
    status: Type.Union(
      [
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('held'),
        Type.Literal('pending'),
        Type.Literal('returned'),
      ],
      {
        description:
          'The current status of the incoming payment order. One of `pending`, `completed`, `returned`, `failed`, or `held`.',
      },
    ),
    subtype: Type.Union([
      Type.String({
        description:
          'An additional layer of classification for the type of incoming payment detail. For example, a `type` of `stablecoin` may have a `subtype` of `ethereum` or `solana`.',
      }),
      Type.Null(),
    ]),
    transaction_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the reconciled Transaction or `null`.',
      }),
      Type.Null(),
    ]),
    transaction_line_item_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the reconciled Transaction Line Item or `null`.',
      }),
      Type.Null(),
    ]),
    type: Type.Union(
      [
        Type.Literal('ach'),
        Type.Literal('au_becs'),
        Type.Literal('bacs'),
        Type.Literal('book'),
        Type.Literal('check'),
        Type.Literal('eft'),
        Type.Literal('neft'),
        Type.Literal('nz_becs'),
        Type.Literal('rtp'),
        Type.Literal('sepa'),
        Type.Literal('stablecoin'),
        Type.Literal('wire'),
        Type.Literal('zengin'),
      ],
      { description: 'One of: `ach`, `book`, `check`, `eft`, `rtp`, `sepa`, or `wire`.' },
    ),
    updated_at: Type.String({ format: 'date-time' }),
    vendor_id: Type.Union([
      Type.String({ format: 'uuid', description: 'The identifier of the vendor bank.' }),
      Type.Null(),
    ]),
    virtual_account: Type.Union([VirtualAccountSchema, Type.Null()]),
    virtual_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'If the incoming payment detail is in a virtual account, the ID of the Virtual Account.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'incoming_payment_detail', additionalProperties: false, minProperties: 27 },
)

export type IncomingPaymentDetail = Static<typeof IncomingPaymentDetailSchema>

export const IncomingPaymentDetailCreateRequestSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
      }),
    ),
    as_of_date: Type.Optional(
      Type.Union([Type.String({ format: 'date', description: 'Defaults to today.' }), Type.Null()]),
    ),
    currency: Type.Optional(Type.Union([CurrencySchema, Type.Null()])),
    data: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'An object passed through to the simulated IPD that could reflect what a vendor would pass. For `type: check` with `subtype: lockbox` (sandbox Modern Treasury payment accounts only), `data` must include `payor_name`, otherwise the request returns 422.',
          },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Defaults to a random description.' }), Type.Null()]),
    ),
    direction: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description: 'One of `credit`, `debit`.',
      }),
    ),
    internal_account_id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of one of your internal accounts.' }),
    ),
    subtype: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An additional layer of classification for the type of incoming payment detail, e.g. `ethereum` for a `stablecoin` type. For `type: check`, `subtype: lockbox` simulates a lockbox check deposit.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Union(
      [
        Type.Literal('ach'),
        Type.Literal('au_becs'),
        Type.Literal('bacs'),
        Type.Literal('book'),
        Type.Literal('check'),
        Type.Literal('eft'),
        Type.Literal('neft'),
        Type.Literal('nz_becs'),
        Type.Literal('rtp'),
        Type.Literal('sepa'),
        Type.Literal('stablecoin'),
        Type.Literal('wire'),
        Type.Literal('zengin'),
      ],
      { description: 'One of `ach`, `wire`, `check`.' },
    ),
    virtual_account_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'An optional parameter to associate the incoming payment detail to a virtual account.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'incoming_payment_detail_create_request' },
)

export type IncomingPaymentDetailCreateRequest = Static<
  typeof IncomingPaymentDetailCreateRequestSchema
>

export const IncomingPaymentDetailUpdateRequestSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      }),
    ),
  },
  { ref: 'incoming_payment_detail_update_request' },
)

export type IncomingPaymentDetailUpdateRequest = Static<
  typeof IncomingPaymentDetailUpdateRequestSchema
>

export const InternalAccountCreateRequestSchema = Type.Object(
  {
    account_capabilities: Type.Optional(
      Type.Array(AccountCapabilitySchema, {
        description:
          'An array of AccountCapability objects that list the originating abilities of the internal account and any relevant information for them.',
      }),
    ),
    account_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('cash'),
          Type.Literal('checking'),
          Type.Literal('general_ledger'),
          Type.Literal('loan'),
          Type.Literal('non_resident'),
          Type.Literal('other'),
          Type.Literal('overdraft'),
          Type.Literal('savings'),
        ],
        {
          description:
            'The account type, used to provision the appropriate account at the financial institution.',
          examples: ['checking'],
        },
      ),
    ),
    allowed_ach_debit_company_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ minLength: 1, maxLength: 10 }), {
          description:
            'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
        }),
        Type.Null(),
      ]),
    ),
    connection_id: Type.Optional(
      Type.String({
        description:
          'The identifier of the financial institution the account belongs to. If not provided, defaults to the default connection, or the sole connection if only one exists.',
      }),
    ),
    counterparty_id: Type.Optional(
      Type.String({ description: 'The Counterparty associated to this account.' }),
    ),
    currency: Type.Union(
      [
        Type.Literal('USD'),
        Type.Literal('CAD'),
        Type.Literal('USDC'),
        Type.Literal('USDT'),
        Type.Literal('PYUSD'),
        Type.Literal('USDG'),
      ],
      {
        description:
          'The currency of the internal account. Supports fiat and stablecoin currencies.',
        examples: ['USD'],
      },
    ),
    debitable: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Whether this account can receive ACH debits. Only applicable to accounts created under a Modern Treasury PSP connection, or `null` for Bring Your Own Bank accounts. Defaults to `false`. Configurable only on creation. Please reach out to your customer success manager to enable this capability for your connection.',
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    legal_entity_id: Type.Optional(
      Type.String({ description: 'The LegalEntity associated to this account.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
      }),
    ),
    name: Type.String({ description: 'The nickname of the account.' }),
    parent_account_id: Type.Optional(
      Type.String({ description: 'The parent internal account of this new account.' }),
    ),
    party_address: Type.Optional(
      Type.Object(
        {
          country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: Type.String(),
          line2: Type.Optional(Type.String()),
          locality: Type.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: Type.String({ description: 'The postal code of the address.' }),
          region: Type.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        { description: 'The address associated with the owner or null.' },
      ),
    ),
    party_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The legal name of the entity which owns the account.' }),
        Type.Null(),
      ]),
    ),
    party_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('individual'), Type.Literal('business')], {
          description:
            'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
        }),
        Type.Null(),
      ]),
    ),
    requested_account_number_types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('arbitrum_address'),
          Type.Literal('avalanche_address'),
          Type.Literal('base_address'),
          Type.Literal('ethereum_address'),
          Type.Literal('polygon_address'),
          Type.Literal('solana_address'),
        ]),
        { description: 'An array of account number types requested for provisioning.' },
      ),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The account title at the financial institution, used in place of the party name. Defaults to the party name if not set. Only applicable to accounts created under supported connections. Please reach out to your customer success manager to enable this capability for your program.',
        }),
        Type.Null(),
      ]),
    ),
    vendor_attributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A hash of vendor specific attributes that will be used when creating the account at the vendor specified by the given connection.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
  },
  { ref: 'internal_account_create_request' },
)

export type InternalAccountCreateRequest = Static<typeof InternalAccountCreateRequestSchema>

export const InternalAccountUpdateRequestSchema = Type.Object(
  {
    allowed_ach_debit_company_ids: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ minLength: 1, maxLength: 10 }), {
          description:
            'The ACH Company IDs allowed to debit this account. `null` allows every company. An empty array allows none. Debits from any other company are returned with code R10. Only applicable to debitable accounts under a Modern Treasury PSP connection.',
        }),
        Type.Null(),
      ]),
    ),
    contra_ledger_account_id: Type.Optional(
      Type.String({ description: 'The Contra Ledger Account associated to this account.' }),
    ),
    counterparty_id: Type.Optional(
      Type.String({ description: 'The Counterparty associated to this account.' }),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    ledger_account_id: Type.Optional(
      Type.String({ description: 'The Ledger Account associated to this account.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data in the form of key-value pairs. Pairs can be removed by passing an empty string or `null` as the value.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The nickname for the internal account.' })),
    parent_account_id: Type.Optional(
      Type.String({ description: 'The parent internal account for this account.' }),
    ),
    party_address: Type.Optional(Type.Union([AddressRequestSchema, Type.Null()])),
    party_type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('individual'), Type.Literal('business')], {
          description:
            'Either individual or business. Inherits from associated LegalEntity legal_entity_type, if one exists.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Literal('pending_closure', {
        description:
          'Requests closure of the internal account. The resulting status may be `closed` for vendors that close synchronously.',
      }),
    ),
  },
  { ref: 'internal_account_update_request' },
)

export type InternalAccountUpdateRequest = Static<typeof InternalAccountUpdateRequestSchema>

export const InvoiceSchema = Type.Object(
  {
    amount_paid: Type.Integer({
      description:
        "Amount paid on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
    }),
    amount_remaining: Type.Integer({
      description:
        "Amount remaining due on the invoice in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
    }),
    contact_details: Type.Array(ContactDetailSchema, {
      description: "The invoicer's contact details displayed at the top of the invoice.",
    }),
    counterparty_billing_address: Type.Union([
      Type.Object(
        {
          country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: Type.String(),
          line2: Type.Optional(Type.String()),
          locality: Type.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: Type.String({ description: 'The postal code of the address.' }),
          region: Type.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        { description: "The counterparty's billing address." },
      ),
      Type.Null(),
    ]),
    counterparty_id: Type.String({
      description: 'The ID of the counterparty receiving the invoice.',
    }),
    counterparty_shipping_address: Type.Union([
      Type.Object(
        {
          country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: Type.String(),
          line2: Type.Optional(Type.String()),
          locality: Type.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: Type.String({ description: 'The postal code of the address.' }),
          region: Type.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        {
          description:
            "The counterparty's shipping address where physical goods should be delivered.",
        },
      ),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    currency: CurrencySchema,
    description: Type.String({ description: 'An optional free-form description of the invoice.' }),
    due_date: Type.String({
      format: 'date-time',
      description: 'A future date by when the invoice needs to be paid.',
    }),
    expected_payments: Type.Array(ExpectedPaymentSchema, {
      description: 'The expected payments created for an unpaid invoice.',
    }),
    fallback_payment_method: Type.Union([
      Type.String({
        description:
          'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
      }),
      Type.Null(),
    ]),
    hosted_url: Type.String({
      description: 'The URL of the hosted web UI where the invoice can be viewed.',
    }),
    id: Type.String({ format: 'uuid' }),
    invoicer_address: Type.Union([
      Type.Object(
        {
          country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
          line1: Type.String(),
          line2: Type.Optional(Type.String()),
          locality: Type.String({
            description:
              'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
          }),
          postal_code: Type.String({ description: 'The postal code of the address.' }),
          region: Type.String({
            description:
              'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
          }),
        },
        { description: "The invoice issuer's business address." },
      ),
      Type.Null(),
    ]),
    invoicer_name: Type.Union([
      Type.String({
        description:
          'The name of the issuer for the invoice. Defaults to the name of the Organization.',
      }),
      Type.Null(),
    ]),
    issued_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The time at which the invoice was issued.',
      }),
      Type.Null(),
    ]),
    ledger_account_settlement_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ledger account settlement object linked to the invoice.',
        deprecated: true,
      }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Union([
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
      Type.Null(),
    ]),
    notification_email_addresses: Type.Union([
      Type.Array(Type.String(), {
        description:
          "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
      }),
      Type.Null(),
    ]),
    notifications_enabled: Type.Boolean({
      description:
        'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
    }),
    number: Type.String({
      description: 'A unique record number assigned to each invoice that is issued.',
    }),
    object: Type.String(),
    originating_account_id: Type.String({
      description: 'The ID of the internal account the invoice should be paid to.',
    }),
    paid_at: Type.Union([
      Type.String({ format: 'date-time', description: 'The time at which the invoice was paid.' }),
      Type.Null(),
    ]),
    payment_effective_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      }),
      Type.Null(),
    ]),
    payment_method: Type.Union([
      Type.Union([Type.Literal('ui'), Type.Literal('manual'), Type.Literal('automatic')], {
        description:
          'When opening an invoice, whether to show the embedded payment UI , automatically debit the recipient, or rely on manual payment from the recipient.',
      }),
      Type.Null(),
    ]),
    payment_orders: Type.Array(PaymentOrderSchema, {
      description:
        'The payment orders created for paying the invoice through the invoice payment UI.',
    }),
    payment_type: Type.Union([
      Type.Union([Type.Literal('eft'), Type.Literal('ach')], {
        description: 'One of `ach` or `eft`.',
      }),
      Type.Null(),
    ]),
    pdf_url: Type.Union([
      Type.String({ description: 'The URL where the invoice PDF can be downloaded.' }),
      Type.Null(),
    ]),
    receiving_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The receiving account ID. Can be an `internal_account`.',
      }),
      Type.Null(),
    ]),
    recipient_email: Type.Union([
      Type.String({
        description:
          "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
      Type.Null(),
    ]),
    recipient_name: Type.Union([
      Type.String({
        description:
          "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
      }),
      Type.Null(),
    ]),
    remind_after_overdue_days: Type.Union([
      Type.Array(Type.Integer(), {
        description:
          'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
      }),
      Type.Null(),
    ]),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('paid'),
        Type.Literal('partially_paid'),
        Type.Literal('payment_pending'),
        Type.Literal('unpaid'),
        Type.Literal('voided'),
      ],
      { description: 'The status of the invoice.' },
    ),
    total_amount: Type.Integer({
      description:
        "Total amount due in specified currency's smallest unit, e.g., $10 USD would be represented as 1000.",
    }),
    transaction_line_item_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description: 'IDs of transaction line items associated with an invoice.',
    }),
    updated_at: Type.String({ format: 'date-time' }),
    virtual_account_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the virtual account the invoice should be paid to.',
      }),
      Type.Null(),
    ]),
    voided_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The time at which the invoice was voided.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'invoice', additionalProperties: false, minProperties: 41 },
)

export type Invoice = Static<typeof InvoiceSchema>

export const InvoiceLineItemCreateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'An optional free-form description of the line item.' }),
    ),
    direction: Type.Optional(
      Type.String({
        description:
          "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.String({
      description: 'The name of the line item, typically a product or SKU name.',
    }),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
      }),
    ),
    unit_amount: Type.Integer({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
    }),
    unit_amount_decimal: Type.Optional(
      Type.String({
        description:
          "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
      }),
    ),
  },
  { ref: 'invoice_line_item_create_request' },
)

export type InvoiceLineItemCreateRequest = Static<typeof InvoiceLineItemCreateRequestSchema>

export const InvoiceCreateRequestSchema = Type.Object(
  {
    auto_advance: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'When true, the invoice will progress to unpaid automatically and cannot be edited after entering that state. If the invoice fails to progress to unpaid, the errors will be returned and the invoice will not be created.',
        }),
        Type.Null(),
      ]),
    ),
    contact_details: Type.Optional(
      Type.Array(ContactDetailSchema, {
        description: "The invoicer's contact details displayed at the top of the invoice.",
      }),
    ),
    counterparty_billing_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            line1: Type.String(),
            line2: Type.Optional(Type.String()),
            locality: Type.String({
              description:
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            }),
            postal_code: Type.String({ description: 'The postal code of the address.' }),
            region: Type.String({
              description:
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            }),
          },
          { description: "The counterparty's billing address." },
        ),
        Type.Null(),
      ]),
    ),
    counterparty_id: Type.String({
      description: 'The ID of the counterparty receiving the invoice.',
    }),
    counterparty_shipping_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            line1: Type.String(),
            line2: Type.Optional(Type.String()),
            locality: Type.String({
              description:
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            }),
            postal_code: Type.String({ description: 'The postal code of the address.' }),
            region: Type.String({
              description:
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            }),
          },
          {
            description:
              "The counterparty's shipping address where physical goods should be delivered.",
          },
        ),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(CurrencySchema),
    description: Type.Optional(
      Type.String({ description: 'A free-form description of the invoice.' }),
    ),
    due_date: Type.String({
      format: 'date-time',
      description: 'A future date by when the invoice needs to be paid.',
    }),
    fallback_payment_method: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
        }),
        Type.Null(),
      ]),
    ),
    invoice_line_items: Type.Optional(
      Type.Union([
        Type.Array(InvoiceLineItemCreateRequestSchema, {
          description:
            'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
        }),
        Type.Null(),
      ]),
    ),
    invoicer_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            line1: Type.String(),
            line2: Type.Optional(Type.String()),
            locality: Type.String({
              description:
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            }),
            postal_code: Type.String({ description: 'The postal code of the address.' }),
            region: Type.String({
              description:
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            }),
          },
          { description: "The invoice issuer's business address." },
        ),
        Type.Null(),
      ]),
    ),
    invoicer_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the issuer for the invoice. Defaults to the name of the Organization.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
        Type.Null(),
      ]),
    ),
    notification_email_addresses: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
        }),
        Type.Null(),
      ]),
    ),
    notifications_enabled: Type.Optional(
      Type.Boolean({
        description:
          'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
      }),
    ),
    originating_account_id: Type.String({
      description: 'The ID of the internal account the invoice should be paid to.',
    }),
    payment_effective_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      }),
    ),
    payment_method: Type.Optional(
      Type.Union([Type.Literal('ui'), Type.Literal('manual'), Type.Literal('automatic')], {
        description:
          "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
      }),
    ),
    payment_type: Type.Optional(PaymentOrderTypeSchema),
    receiving_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The receiving account ID. Can be an `external_account`.',
      }),
    ),
    recipient_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
        }),
        Type.Null(),
      ]),
    ),
    recipient_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
        }),
        Type.Null(),
      ]),
    ),
    remind_after_overdue_days: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
        }),
        Type.Null(),
      ]),
    ),
    virtual_account_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The ID of the virtual account the invoice should be paid to.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'invoice_create_request' },
)

export type InvoiceCreateRequest = Static<typeof InvoiceCreateRequestSchema>

export const InvoiceLineItemSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        "The total amount for this line item specified in the invoice currency's smallest unit.",
    }),
    created_at: Type.String({ format: 'date-time' }),
    description: Type.String({
      description: 'An optional free-form description of the line item.',
    }),
    direction: Type.String({
      description:
        "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
    }),
    id: Type.String({ format: 'uuid' }),
    invoice_id: Type.String({ description: 'The ID of the invoice for this line item.' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Type.String({
      description: 'The name of the line item, typically a product or SKU name.',
    }),
    object: Type.String(),
    quantity: Type.Integer({
      description:
        'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
    }),
    unit_amount: Type.Integer({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
    }),
    unit_amount_decimal: Type.String({
      description:
        "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
    }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'invoice_line_item', additionalProperties: false, minProperties: 14 },
)

export type InvoiceLineItem = Static<typeof InvoiceLineItemSchema>

export const InvoiceLineItemUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'An optional free-form description of the line item.' }),
    ),
    direction: Type.Optional(
      Type.String({
        description:
          "Either `debit` or `credit`. `debit` indicates that a client owes the business money           and increases the invoice's `total_amount` due. `credit` has the opposite intention and effect.",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the line item, typically a product or SKU name.' }),
    ),
    quantity: Type.Optional(
      Type.Integer({
        description:
          'The number of units of a product or service that this line item is for.           Must be a whole number. Defaults to 1 if not provided.',
      }),
    ),
    unit_amount: Type.Optional(
      Type.Integer({
        description:
          "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit.",
      }),
    ),
    unit_amount_decimal: Type.Optional(
      Type.String({
        description:
          "The cost per unit of the product or service that this line item is for,           specified in the invoice currency's smallest unit. Accepts decimal strings with up to 12 decimals",
      }),
    ),
  },
  { ref: 'invoice_line_item_update_request' },
)

export type InvoiceLineItemUpdateRequest = Static<typeof InvoiceLineItemUpdateRequestSchema>

export const InvoiceUpdateRequestSchema = Type.Object(
  {
    contact_details: Type.Optional(
      Type.Array(ContactDetailSchema, {
        description: "The invoicer's contact details displayed at the top of the invoice.",
      }),
    ),
    counterparty_billing_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            line1: Type.String(),
            line2: Type.Optional(Type.String()),
            locality: Type.String({
              description:
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            }),
            postal_code: Type.String({ description: 'The postal code of the address.' }),
            region: Type.String({
              description:
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            }),
          },
          { description: "The counterparty's billing address." },
        ),
        Type.Null(),
      ]),
    ),
    counterparty_id: Type.Optional(
      Type.String({ description: 'The ID of the counterparty receiving the invoice.' }),
    ),
    counterparty_shipping_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            line1: Type.String(),
            line2: Type.Optional(Type.String()),
            locality: Type.String({
              description:
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            }),
            postal_code: Type.String({ description: 'The postal code of the address.' }),
            region: Type.String({
              description:
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            }),
          },
          {
            description:
              "The counterparty's shipping address where physical goods should be delivered.",
          },
        ),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(CurrencySchema),
    description: Type.Optional(
      Type.String({ description: 'A free-form description of the invoice.' }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A future date by when the invoice needs to be paid.',
      }),
    ),
    fallback_payment_method: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'When payment_method is automatic, the fallback payment method to use when an automatic payment fails. One of `manual` or `ui`.',
        }),
        Type.Null(),
      ]),
    ),
    invoice_line_items: Type.Optional(
      Type.Union([
        Type.Array(InvoiceLineItemCreateRequestSchema, {
          description:
            'An array of invoice line items. The API supports a maximum of 50 invoice line items per invoice. If a greater number of invoice line items is required, please contact support.',
        }),
        Type.Null(),
      ]),
    ),
    invoicer_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            line1: Type.String(),
            line2: Type.Optional(Type.String()),
            locality: Type.String({
              description:
                'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
            }),
            postal_code: Type.String({ description: 'The postal code of the address.' }),
            region: Type.String({
              description:
                'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
            }),
          },
          { description: "The invoice issuer's business address." },
        ),
        Type.Null(),
      ]),
    ),
    invoicer_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the issuer for the invoice. Defaults to the name of the Organization.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description:
            'Additional data represented as key-value pairs. Both the key and value must be strings.',
          examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
        }),
        Type.Null(),
      ]),
    ),
    notification_email_addresses: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            "Emails in addition to the counterparty email to send invoice status notifications to. At least one email is required if notifications are enabled and the counterparty doesn't have an email.",
        }),
        Type.Null(),
      ]),
    ),
    notifications_enabled: Type.Optional(
      Type.Boolean({
        description:
          'If true, the invoice will send email notifications to the invoice recipients about invoice status changes.',
      }),
    ),
    originating_account_id: Type.Optional(
      Type.String({ description: 'The ID of the internal account the invoice should be paid to.' }),
    ),
    payment_effective_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      }),
    ),
    payment_method: Type.Optional(
      Type.Union([Type.Literal('ui'), Type.Literal('manual'), Type.Literal('automatic')], {
        description:
          "The method by which the invoice can be paid. `ui` will show the embedded payment collection flow. `automatic` will automatically initiate payment based upon the account details of the receiving_account id.\\nIf the invoice amount is positive, the automatically initiated payment order's direction will be debit. If the invoice amount is negative, the automatically initiated payment order's direction will be credit. One of `manual`, `ui`, or `automatic`.",
      }),
    ),
    payment_type: Type.Optional(PaymentOrderTypeSchema),
    receiving_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The receiving account ID. Can be an `external_account`.',
      }),
    ),
    recipient_email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The email of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
        }),
        Type.Null(),
      ]),
    ),
    recipient_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The name of the recipient of the invoice. Leaving this value as null will fallback to using the counterparty's name.",
        }),
        Type.Null(),
      ]),
    ),
    remind_after_overdue_days: Type.Optional(
      Type.Union([
        Type.Array(Type.Integer(), {
          description:
            'Number of days after due date when overdue reminder emails will be sent out to invoice recipients.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Invoice status must be updated in a `PATCH` request that does not modify any other invoice attributes.             Valid state transitions are `draft` to `unpaid`, `draft`, `unpaid` or `paid` to `voided`, and `draft` or             `unpaid` to `paid`.',
      }),
    ),
    virtual_account_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The ID of the virtual account the invoice should be paid to.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'invoice_update_request' },
)

export type InvoiceUpdateRequest = Static<typeof InvoiceUpdateRequestSchema>

export const LedgerSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    description: Type.Union([
      Type.String({ description: 'An optional free-form description for internal use.' }),
      Type.Null(),
    ]),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Type.String({ description: 'The name of the ledger.' }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ledger', minProperties: 9, maxProperties: 11 },
)

export type Ledger = Static<typeof LedgerSchema>

export const LedgerAccountBalanceMonitorSchema = Type.Object(
  {
    alert_condition: AlertConditionSchema,
    created_at: Type.String({ format: 'date-time' }),
    current_ledger_account_balance_state: CurrentLedgerAccountBalanceStateSchema,
    description: Type.Union([
      Type.String({ description: 'An optional, free-form description for internal use.' }),
      Type.Null(),
    ]),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    id: Type.String({ format: 'uuid' }),
    ledger_account_id: Type.String({
      description: 'The ledger account associated with this balance monitor.',
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ledger_account_balance_monitor', additionalProperties: false, minProperties: 11 },
)

export type LedgerAccountBalanceMonitor = Static<typeof LedgerAccountBalanceMonitorSchema>

export const LedgerAccountBalanceMonitorCreateRequestSchema = Type.Object(
  {
    alert_condition: AlertConditionCreateRequestSchema,
    description: Type.Optional(
      Type.String({ description: 'An optional, free-form description for internal use.' }),
    ),
    ledger_account_id: Type.String({
      description: 'The ledger account associated with this balance monitor.',
    }),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
  },
  { ref: 'ledger_account_balance_monitor_create_request' },
)

export type LedgerAccountBalanceMonitorCreateRequest = Static<
  typeof LedgerAccountBalanceMonitorCreateRequestSchema
>

export const LedgerAccountBalanceMonitorUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'An optional, free-form description for internal use.' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
  },
  { ref: 'ledger_account_balance_monitor_update_request' },
)

export type LedgerAccountBalanceMonitorUpdateRequest = Static<
  typeof LedgerAccountBalanceMonitorUpdateRequestSchema
>

export const LedgerAccountCategorySchema = Type.Object(
  {
    balances: LedgerBalancesSchema,
    created_at: Type.String({ format: 'date-time' }),
    description: Type.Union([
      Type.String({ description: 'The description of the ledger account category.' }),
      Type.Null(),
    ]),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    external_id: Type.Union([
      Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    ledger_id: Type.String({
      format: 'uuid',
      description: 'The id of the ledger that this account category belongs to.',
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    name: Type.String({ description: 'The name of the ledger account category.' }),
    normal_balance: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description: 'The normal balance of the ledger account category.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ledger_account_category', additionalProperties: false, minProperties: 13 },
)

export type LedgerAccountCategory = Static<typeof LedgerAccountCategorySchema>

export const LedgerAccountCategoryCreateRequestSchema = Type.Object(
  {
    currency: Type.String({ description: 'The currency of the ledger account category.' }),
    currency_exponent: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The currency exponent of the ledger account category.' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the ledger account category.' }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    ledger_account_category_ids: Type.Optional(
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'The array of ledger account category ids that this ledger account category should be a child of.',
      }),
    ),
    ledger_id: Type.String({
      format: 'uuid',
      description: 'The id of the ledger that this account category belongs to.',
    }),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.String({ description: 'The name of the ledger account category.' }),
    normal_balance: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description: 'The normal balance of the ledger account category.',
    }),
  },
  { ref: 'ledger_account_category_create_request' },
)

export type LedgerAccountCategoryCreateRequest = Static<
  typeof LedgerAccountCategoryCreateRequestSchema
>

export const LedgerAccountCategoryUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the ledger account category.' }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the ledger account category.' })),
  },
  { ref: 'ledger_account_category_update_request' },
)

export type LedgerAccountCategoryUpdateRequest = Static<
  typeof LedgerAccountCategoryUpdateRequestSchema
>

export const LedgerAccountSettlementSchema = Type.Object(
  {
    amount: Type.Union([
      Type.Integer({ description: 'The amount of the ledger account settlement.' }),
      Type.Null(),
    ]),
    contra_ledger_account_id: Type.String({
      format: 'uuid',
      description:
        'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
    }),
    created_at: Type.String({ format: 'date-time' }),
    currency: Type.String({ description: 'The currency of the ledger account settlement.' }),
    currency_exponent: Type.Union([
      Type.Integer({ description: 'The currency exponent of the ledger account settlement.' }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({ description: 'The description of the ledger account settlement.' }),
      Type.Null(),
    ]),
    effective_at_upper_bound: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    ledger_id: Type.String({
      format: 'uuid',
      description: 'The id of the ledger that this ledger account settlement belongs to.',
    }),
    ledger_transaction_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The id of the ledger transaction that this settlement is associated with.',
      }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    settled_ledger_account_id: Type.String({
      format: 'uuid',
      description:
        'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
    }),
    settlement_entry_direction: Type.Union([
      Type.String({
        description: 'The direction of the ledger entry with the settlement_ledger_account.',
      }),
      Type.Null(),
    ]),
    status: Type.Union(
      [
        Type.Literal('archived'),
        Type.Literal('archiving'),
        Type.Literal('drafting'),
        Type.Literal('pending'),
        Type.Literal('posted'),
        Type.Literal('processing'),
      ],
      {
        description:
          'The status of the ledger account settlement. One of `processing`, `pending`, `posted`, `archiving` or `archived`.',
      },
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ledger_account_settlement', additionalProperties: false, minProperties: 17 },
)

export type LedgerAccountSettlement = Static<typeof LedgerAccountSettlementSchema>

export const LedgerAccountSettlementCreateRequestSchema = Type.Object(
  {
    allow_either_direction: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "If true, the settlement amount and settlement_entry_direction will bring the settlement ledger account's balance closer to zero, even if the balance is negative.",
        }),
        Type.Null(),
      ]),
    ),
    contra_ledger_account_id: Type.String({
      format: 'uuid',
      description:
        'The id of the contra ledger account that sends to or receives funds from the settled ledger account.',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the ledger account settlement.' }),
        Type.Null(),
      ]),
    ),
    effective_at_upper_bound: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account settlement. The default value is the created_at timestamp of the ledger account settlement.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    settled_ledger_account_id: Type.String({
      format: 'uuid',
      description:
        'The id of the settled ledger account whose ledger entries are queried against, and its balance is reduced as a result.',
    }),
    skip_settlement_ledger_transaction: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('pending'), Type.Literal('posted'), Type.Literal('drafting')], {
          description:
            'The status of the ledger account settlement. It is set to `pending` by default. To post a ledger account settlement at creation, use `posted`.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ledger_account_settlement_create_request' },
)

export type LedgerAccountSettlementCreateRequest = Static<
  typeof LedgerAccountSettlementCreateRequestSchema
>

export const LedgerAccountSettlementEntriesDeleteRequestSchema = Type.Object(
  {
    ledger_entry_ids: Type.Union([
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'ledger_account_settlement_entries_delete_request' },
)

export type LedgerAccountSettlementEntriesDeleteRequest = Static<
  typeof LedgerAccountSettlementEntriesDeleteRequestSchema
>

export const LedgerAccountSettlementEntriesPatchRequestSchema = Type.Object(
  {
    ledger_entry_ids: Type.Union([
      Type.Array(Type.String({ format: 'uuid' }), {
        description:
          'The ids of the ledger entries that are to be added or removed from the ledger account settlement.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'ledger_account_settlement_entries_patch_request' },
)

export type LedgerAccountSettlementEntriesPatchRequest = Static<
  typeof LedgerAccountSettlementEntriesPatchRequestSchema
>

export const LedgerAccountSettlementUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the ledger account settlement.' }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    skip_settlement_ledger_transaction: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'It is set to `false` by default. It should be set to `true` when migrating existing settlements.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('posted'), Type.Literal('archived')], {
        description:
          'To post a pending ledger account settlement, use `posted`. To archive a pending ledger transaction, use `archived`.',
      }),
    ),
  },
  { ref: 'ledger_account_settlement_update_request' },
)

export type LedgerAccountSettlementUpdateRequest = Static<
  typeof LedgerAccountSettlementUpdateRequestSchema
>

export const LedgerAccountStatementSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    description: Type.Union([
      Type.String({ description: 'The description of the ledger account statement.' }),
      Type.Null(),
    ]),
    effective_at_lower_bound: Type.String({
      format: 'date-time',
      description:
        'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
    effective_at_upper_bound: Type.String({
      format: 'date-time',
      description:
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
    ending_balance: LedgerBalancesSchema,
    id: Type.String({ format: 'uuid' }),
    ledger_account_id: Type.String({
      format: 'uuid',
      description:
        'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
    }),
    ledger_account_lock_version: Type.Integer({
      description: 'Lock version of the ledger account at the time of statement generation.',
    }),
    ledger_account_normal_balance: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description: 'The normal balance of the ledger account.',
    }),
    ledger_id: Type.String({
      format: 'uuid',
      description: 'The id of the ledger that this ledger account statement belongs to.',
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    starting_balance: LedgerBalancesSchema,
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'ledger_account_statement', additionalProperties: false, minProperties: 15 },
)

export type LedgerAccountStatement = Static<typeof LedgerAccountStatementSchema>

export const LedgerAccountStatementCreateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the ledger account statement.' }),
        Type.Null(),
      ]),
    ),
    effective_at_lower_bound: Type.String({
      format: 'date-time',
      description:
        'The inclusive lower bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
    effective_at_upper_bound: Type.String({
      format: 'date-time',
      description:
        'The exclusive upper bound of the effective_at timestamp of the ledger entries to be included in the ledger account statement.',
    }),
    ledger_account_id: Type.String({
      format: 'uuid',
      description:
        'The id of the ledger account whose ledger entries are queried against, and its balances are computed as a result.',
    }),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
  },
  { ref: 'ledger_account_statement_create_request' },
)

export type LedgerAccountStatementCreateRequest = Static<
  typeof LedgerAccountStatementCreateRequestSchema
>

export const LedgerCreateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional free-form description for internal use.' }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.String({ description: 'The name of the ledger.' }),
  },
  { ref: 'ledger_create_request' },
)

export type LedgerCreateRequest = Static<typeof LedgerCreateRequestSchema>

export const LedgerEntryOfTransactionVersionSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
    }),
    amount_string: Type.String({
      description:
        'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
    }),
    created_at: Type.String({ format: 'date-time' }),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    effective_at: Type.String({
      format: 'date-time',
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    id: Type.String({ format: 'uuid' }),
    ledger_account_currency: Type.String({ description: 'The currency of the ledger account.' }),
    ledger_account_currency_exponent: Type.Integer({
      description: 'The currency exponent of the ledger account.',
    }),
    ledger_account_id: Type.String({
      format: 'uuid',
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    ledger_account_lock_version: Type.Union([
      Type.Integer({
        description:
          'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
      }),
      Type.Null(),
    ]),
    ledger_transaction_id: Type.String({
      description: 'The ledger transaction that this ledger entry is associated with.',
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    resulting_ledger_account_balances: Type.Union([LedgerBalancesSchema, Type.Null()]),
    status: Type.Union(
      [Type.Literal('archived'), Type.Literal('pending'), Type.Literal('posted')],
      {
        description:
          'Equal to the state of the ledger transaction when the ledger entry was created. One of `pending`, `posted`, or `archived`.',
      },
    ),
  },
  { ref: 'ledger_entry_of_transaction_version', additionalProperties: false, minProperties: 16 },
)

export type LedgerEntryOfTransactionVersion = Static<typeof LedgerEntryOfTransactionVersionSchema>

export const LedgerEntryPartialPostCreateRequestSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      }),
    ),
    amount_string: Type.Optional(
      Type.String({
        description:
          'The amount of the ledger entry as a string, preserving full precision for values that may exceed safe integer limits in some languages.',
      }),
    ),
    available_balance_amount: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Integer(), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s available balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        Type.Null(),
      ]),
    ),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    ledger_account_id: Type.String({
      format: 'uuid',
      description: 'The ledger account that this ledger entry is associated with.',
    }),
    lock_version: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Lock version of the ledger account. This can be passed when creating a ledger transaction to only succeed if no ledger transactions have posted since the given version. See our post about Designing the Ledgers API with Optimistic Locking for more details.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    pending_balance_amount: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Integer(), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s pending balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        Type.Null(),
      ]),
    ),
    posted_balance_amount: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Integer(), {
          description:
            'Use `gt` (>), `gte` (>=), `lt` (<), `lte` (<=), or `eq` (=) to lock on the account’s posted balance. If any of these conditions would be false after the transaction is created, the entire call will fail with error code 422.',
        }),
        Type.Null(),
      ]),
    ),
    show_resulting_ledger_account_balances: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'If true, response will include the balance of the associated ledger account for the entry.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ledger_entry_partial_post_create_request',
    description: 'At least one of "amount" or "amount_string" is required.',
  },
)

export type LedgerEntryPartialPostCreateRequest = Static<
  typeof LedgerEntryPartialPostCreateRequestSchema
>

export const LedgerEntryUpdateRequestSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
  },
  { ref: 'ledger_entry_update_request' },
)

export type LedgerEntryUpdateRequest = Static<typeof LedgerEntryUpdateRequestSchema>

export const LedgerTransactionPartialPostCreateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'An optional free-form description for the posted ledger transaction. Maximum of 1000 characters allowed.',
      }),
    ),
    effective_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp (IS08601 format) at which the posted ledger transaction happened for reporting purposes.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    posted_ledger_entries: Type.Array(LedgerEntryPartialPostCreateRequestSchema, {
      description:
        'An array of ledger entry objects to be set on the posted ledger transaction. There must be one entry for each of the existing entries with a lesser amount than the existing entry.',
    }),
  },
  { ref: 'ledger_transaction_partial_post_create_request' },
)

export type LedgerTransactionPartialPostCreateRequest = Static<
  typeof LedgerTransactionPartialPostCreateRequestSchema
>

export const LedgerTransactionReversalCreateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'An optional free-form description for the reversal ledger transaction. Maximum of 1000 characters allowed.',
      }),
    ),
    effective_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The timestamp (ISO8601 format) at which the reversal ledger transaction happened for reporting purposes. It defaults to the `effective_at` of the original ledger transaction if not provided.',
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(Type.String({ description: 'Must be unique within the ledger.' })),
    ledgerable_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
      }),
    ),
    ledgerable_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('expected_payment'),
          Type.Literal('incoming_payment_detail'),
          Type.Literal('payment_order'),
          Type.Literal('return'),
          Type.Literal('reversal'),
        ],
        {
          description:
            "Specify this if you'd like to link the reversal ledger transaction to a Payment object like Return or Reversal.",
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data to be added to the reversal ledger transaction as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('archived'), Type.Literal('pending'), Type.Literal('posted')], {
        description:
          'Status of the reversal ledger transaction. It defaults to `posted` if not provided.',
      }),
    ),
  },
  { ref: 'ledger_transaction_reversal_create_request' },
)

export type LedgerTransactionReversalCreateRequest = Static<
  typeof LedgerTransactionReversalCreateRequestSchema
>

export const LedgerTransactionVersionSchema = Type.Object(
  {
    archived_reason: Type.Union([
      Type.String({
        description:
          "System-set reason why the ledger transaction was archived; currently only 'balance_lock_failure' for transactions that violated balance constraints. Only populated when archive_on_balance_lock_failure is true and a balance lock violation occurs, otherwise null.",
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    description: Type.Union([
      Type.String({ description: 'An optional description for internal use.' }),
      Type.Null(),
    ]),
    effective_at: Type.String({
      format: 'date-time',
      description:
        'The timestamp (ISO8601 format) at which the ledger transaction happened for reporting purposes.',
    }),
    effective_date: Type.String({
      format: 'date',
      description:
        'The date (YYYY-MM-DD) on which the ledger transaction happened for reporting purposes.',
    }),
    external_id: Type.Union([
      Type.String({
        description:
          'A unique string to represent the ledger transaction. Only one pending or posted ledger transaction may have this ID in the ledger.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    ledger_entries: Type.Array(LedgerEntryOfTransactionVersionSchema, {
      description: 'An array of ledger entry objects.',
    }),
    ledger_id: Type.String({
      format: 'uuid',
      description: 'The ID of the ledger this ledger transaction belongs to.',
    }),
    ledger_transaction_id: Type.String({
      format: 'uuid',
      description: 'The ID of the ledger transaction',
    }),
    ledgerable_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'If the ledger transaction can be reconciled to another object in Modern Treasury, the id will be populated here, otherwise null.',
      }),
      Type.Null(),
    ]),
    ledgerable_type: Type.Union([
      Type.Union(
        [
          Type.Literal('expected_payment'),
          Type.Literal('incoming_payment_detail'),
          Type.Literal('payment_order'),
          Type.Literal('return'),
          Type.Literal('reversal'),
        ],
        {
          description:
            'If the ledger transaction can be reconciled to another object in Modern Treasury, the type will be populated here, otherwise null. This can be one of payment_order, incoming_payment_detail, expected_payment, return, or reversal.',
        },
      ),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    partially_posts_ledger_transaction_id: Type.Union([
      Type.String({
        description:
          'The ID of the ledger transaction that this ledger transaction partially posts.',
      }),
      Type.Null(),
    ]),
    posted_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The time on which the ledger transaction posted. This is null if the ledger transaction is pending.',
      }),
      Type.Null(),
    ]),
    reversed_by_ledger_transaction_id: Type.Union([
      Type.String({
        description: 'The ID of the ledger transaction that reversed this ledger transaction.',
      }),
      Type.Null(),
    ]),
    reverses_ledger_transaction_id: Type.Union([
      Type.String({
        description:
          'The ID of the original ledger transaction. that this ledger transaction reverses.',
      }),
      Type.Null(),
    ]),
    status: Type.Union(
      [Type.Literal('archived'), Type.Literal('pending'), Type.Literal('posted')],
      { description: 'One of `pending`, `posted`, or `archived`.' },
    ),
    version: Type.Integer({ description: 'Version number of the ledger transaction.' }),
  },
  { ref: 'ledger_transaction_version', additionalProperties: false, minProperties: 21 },
)

export type LedgerTransactionVersion = Static<typeof LedgerTransactionVersionSchema>

export const LedgerUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional free-form description for internal use.' }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the ledger.' })),
  },
  { ref: 'ledger_update_request' },
)

export type LedgerUpdateRequest = Static<typeof LedgerUpdateRequestSchema>

export const LegacyDocumentCreateRequestSchema = Type.Object(
  {
    document_type: Type.Optional(
      Type.String({ description: 'A category given to the document, can be `null`.' }),
    ),
    file: Type.String(),
  },
  { ref: 'legacy_document_create_request' },
)

export type LegacyDocumentCreateRequest = Static<typeof LegacyDocumentCreateRequestSchema>

export const LegalEntitySchema = Type.Object(
  {
    addresses: Type.Array(LegalEntityAddressSchema, {
      description: 'A list of addresses for the entity.',
    }),
    bank_settings: Type.Union([LegalEntityBankSettingSchema, Type.Null()]),
    business_description: Type.Union([
      Type.String({ description: 'A description of the business.' }),
      Type.Null(),
    ]),
    business_designation: Type.Union([
      Type.Union(
        [Type.Literal('exempt_financial_institution'), Type.Literal('non_operating_business')],
        { description: 'Legal designation associated with the business.' },
      ),
      Type.Null(),
    ]),
    business_name: Type.Union([
      Type.String({ description: "The business's legal business name." }),
      Type.Null(),
    ]),
    citizenship_country: Type.Union([
      Type.String({ description: 'The country of citizenship for an individual.' }),
      Type.Null(),
    ]),
    compliance_details: Type.Union([Type.Object({}, { deprecated: true }), Type.Null()]),
    country_of_incorporation: Type.Union([
      Type.String({
        description:
          'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
        examples: ['US'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    date_formed: Type.Union([
      Type.String({ format: 'date', description: "A business's formation date (YYYY-MM-DD)." }),
      Type.Null(),
    ]),
    date_of_birth: Type.Union([
      Type.String({ format: 'date', description: "An individual's date of birth (YYYY-MM-DD)." }),
      Type.Null(),
    ]),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    documents: Type.Array(DocumentSchema),
    doing_business_as_names: Type.Array(
      Type.String({
        description:
          'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
      }),
    ),
    email: Type.Union([Type.String({ description: "The entity's primary email." }), Type.Null()]),
    expected_activity_volume: Type.Union([
      Type.Integer({ description: 'Monthly expected transaction volume in USD.' }),
      Type.Null(),
    ]),
    external_id: Type.Union([
      Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
      Type.Null(),
    ]),
    first_name: Type.Union([
      Type.String({ description: "An individual's first name." }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    identifications: Type.Array(IdentificationSchema, {
      description: 'A list of identifications for the legal entity.',
    }),
    industry_classifications: Type.Array(LegalEntityIndustryClassificationSchema, {
      description: 'A list of industry classifications for the legal entity.',
    }),
    intended_use: Type.Union([
      Type.String({ description: 'A description of the intended use of the legal entity.' }),
      Type.Null(),
    ]),
    last_name: Type.Union([
      Type.String({ description: "An individual's last name." }),
      Type.Null(),
    ]),
    legal_entity_associations: Type.Optional(
      Type.Union([
        Type.Array(LegalEntityAssociationSchema, {
          description: 'The legal entity associations and its child legal entities.',
        }),
        Type.Null(),
      ]),
    ),
    legal_entity_type: Type.Union([Type.Literal('business'), Type.Literal('individual')], {
      description: 'The type of legal entity.',
    }),
    legal_structure: Type.Union([
      Type.Union(
        [
          Type.Literal('corporation'),
          Type.Literal('llc'),
          Type.Literal('non_profit'),
          Type.Literal('partnership'),
          Type.Literal('sole_proprietorship'),
          Type.Literal('trust'),
        ],
        { description: "The business's legal structure." },
      ),
      Type.Null(),
    ]),
    listed_exchange: Type.Union([
      Type.String({ description: 'ISO 10383 market identifier code.' }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    middle_name: Type.Union([
      Type.String({ description: "An individual's middle name." }),
      Type.Null(),
    ]),
    object: Type.String(),
    operating_jurisdictions: Type.Array(Type.String(), {
      description:
        'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
      examples: [['US', 'CA']],
    }),
    phone_numbers: Type.Array(
      Type.Object(
        {
          phone_number: Type.Optional(
            Type.String({
              description:
                'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
            }),
          ),
        },
        { description: 'A list of phone numbers in E.164 format.' },
      ),
    ),
    politically_exposed_person: Type.Union([
      Type.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
      Type.Null(),
    ]),
    preferred_name: Type.Union([
      Type.String({ description: "An individual's preferred name." }),
      Type.Null(),
    ]),
    prefix: Type.Union([Type.String({ description: "An individual's prefix." }), Type.Null()]),
    primary_social_media_sites: Type.Array(Type.String(), {
      description: "A list of the entity's primary social media URLs.",
    }),
    regulators: Type.Union([
      Type.Array(LegalEntityRegulatorSchema, {
        description: 'Array of regulatory bodies overseeing this institution.',
      }),
      Type.Null(),
    ]),
    risk_rating: Type.Union([
      Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
        description: 'The risk rating of the legal entity. One of low, medium, high.',
      }),
      Type.Null(),
    ]),
    service_provider_legal_entity_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The UUID of the parent legal entity in the service provider tree.',
      }),
      Type.Null(),
    ]),
    status: Type.Union([
      Type.Union(
        [
          Type.Literal('active'),
          Type.Literal('denied'),
          Type.Literal('draft'),
          Type.Literal('pending'),
          Type.Literal('suspended'),
        ],
        {
          description:
            'The activation status of the legal entity. One of draft, pending, active, suspended, or denied.',
        },
      ),
      Type.Null(),
    ]),
    suffix: Type.Union([Type.String({ description: "An individual's suffix." }), Type.Null()]),
    terms_of_use: Type.Union([
      Type.Object(
        {
          accepted_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The ISO 8601 timestamp indicating when the terms of use were accepted.',
            }),
          ),
          ip_address: Type.Optional(
            Type.String({
              description:
                'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
            }),
          ),
        },
        { description: 'Acceptance of terms of use by the legal entity.' },
      ),
      Type.Null(),
    ]),
    third_party_verification: Type.Union([ThirdPartyVerificationSchema, Type.Null()]),
    third_party_verifications: Type.Array(ThirdPartyVerificationSchema, {
      description: 'A list of third-party verifications run by external vendors.',
    }),
    ticker_symbol: Type.Union([
      Type.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
      Type.Null(),
    ]),
    updated_at: Type.String({ format: 'date-time' }),
    wealth_and_employment_details: Type.Union([
      LegalEntityWealthEmploymentDetailSchema,
      Type.Null(),
    ]),
    website: Type.Union([
      Type.String({ description: "The entity's primary website URL." }),
      Type.Null(),
    ]),
  },
  { ref: 'legal_entity', additionalProperties: false, minProperties: 48 },
)

export type LegalEntity = Static<typeof LegalEntitySchema>

export const LegalEntityAssociationCreateRequestSchema = Type.Object(
  {
    child_legal_entity: Type.Optional(ChildLegalEntityCreateSchema),
    child_legal_entity_id: Type.Optional(
      Type.String({ description: 'The ID of the child legal entity.' }),
    ),
    ownership_percentage: Type.Optional(
      Type.Union([
        Type.Integer({
          description: "The child entity's ownership percentage iff they are a beneficial owner.",
        }),
        Type.Null(),
      ]),
    ),
    parent_legal_entity_id: Type.String({
      description: 'The ID of the parent legal entity. This must be a business legal entity.',
    }),
    relationship_types: Type.Array(
      Type.Union(
        [
          Type.Literal('authorized_signer'),
          Type.Literal('beneficial_owner'),
          Type.Literal('control_person'),
        ],
        {
          description:
            'A list of relationship types for how the child entity relates to parent entity.',
        },
      ),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({ description: 'The job title of the child entity at the parent entity.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'legal_entity_association_create_request' },
)

export type LegalEntityAssociationCreateRequest = Static<
  typeof LegalEntityAssociationCreateRequestSchema
>

export const LegalEntityUpdateRequestSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(LegalEntityAddressCreateRequestSchema, {
        description: 'A list of addresses for the entity.',
      }),
    ),
    bank_settings: Type.Optional(Type.Union([LegalEntityBankSettingSchema, Type.Null()])),
    business_description: Type.Optional(
      Type.Union([Type.String({ description: 'A description of the business.' }), Type.Null()]),
    ),
    business_designation: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('exempt_financial_institution'), Type.Literal('non_operating_business')],
          { description: 'Legal designation associated with the business.' },
        ),
        Type.Null(),
      ]),
    ),
    business_name: Type.Optional(
      Type.Union([
        Type.String({ description: "The business's legal business name." }),
        Type.Null(),
      ]),
    ),
    citizenship_country: Type.Optional(
      Type.Union([
        Type.String({ description: 'The country of citizenship for an individual.' }),
        Type.Null(),
      ]),
    ),
    country_of_incorporation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The country where the business is incorporated, as an ISO 3166-1 alpha-2 country code (e.g. US).',
          examples: ['US'],
        }),
        Type.Null(),
      ]),
    ),
    date_formed: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: "A business's formation date (YYYY-MM-DD)." }),
        Type.Null(),
      ]),
    ),
    date_of_birth: Type.Optional(
      Type.Union([
        Type.String({ format: 'date', description: "An individual's date of birth (YYYY-MM-DD)." }),
        Type.Null(),
      ]),
    ),
    doing_business_as_names: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'A list of "Doing Business As" (DBA) / trade names for a business, different than their legal business name.',
        }),
      ),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ description: "The entity's primary email." }), Type.Null()]),
    ),
    expected_activity_volume: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Monthly expected transaction volume in USD.' }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    first_name: Type.Optional(
      Type.Union([Type.String({ description: "An individual's first name." }), Type.Null()]),
    ),
    identifications: Type.Optional(
      Type.Array(IdentificationCreateRequestSchema, {
        description: 'A list of identifications for the legal entity.',
      }),
    ),
    industry_classifications: Type.Optional(
      Type.Array(LegalEntityIndustryClassificationSchema, {
        description: 'A list of industry classifications for the legal entity.',
      }),
    ),
    intended_use: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the intended use of the legal entity.' }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(
      Type.Union([Type.String({ description: "An individual's last name." }), Type.Null()]),
    ),
    legal_structure: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('corporation'),
            Type.Literal('llc'),
            Type.Literal('non_profit'),
            Type.Literal('partnership'),
            Type.Literal('sole_proprietorship'),
            Type.Literal('trust'),
          ],
          { description: "The business's legal structure." },
        ),
        Type.Null(),
      ]),
    ),
    listed_exchange: Type.Optional(
      Type.Union([Type.String({ description: 'ISO 10383 market identifier code.' }), Type.Null()]),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    middle_name: Type.Optional(
      Type.Union([Type.String({ description: "An individual's middle name." }), Type.Null()]),
    ),
    operating_jurisdictions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of countries where the business operates, as ISO 3166-1 alpha-2 country codes (e.g. ["US", "CA"]).',
        examples: [['US', 'CA']],
      }),
    ),
    phone_numbers: Type.Optional(
      Type.Array(
        Type.Object(
          {
            phone_number: Type.Optional(
              Type.String({
                description:
                  'A phone number in E.164 format. This format is strictly validated: include a leading + and country code, followed by digits only (no spaces or dashes), e.g. +12025551234.',
              }),
            ),
          },
          { description: 'A list of phone numbers in E.164 format.' },
        ),
      ),
    ),
    politically_exposed_person: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the individual is a politically exposed person.' }),
        Type.Null(),
      ]),
    ),
    preferred_name: Type.Optional(
      Type.Union([Type.String({ description: "An individual's preferred name." }), Type.Null()]),
    ),
    prefix: Type.Optional(
      Type.Union([Type.String({ description: "An individual's prefix." }), Type.Null()]),
    ),
    primary_social_media_sites: Type.Optional(
      Type.Array(Type.String(), {
        description: "A list of the entity's primary social media URLs.",
      }),
    ),
    regulators: Type.Optional(
      Type.Union([
        Type.Array(LegalEntityRegulatorSchema, {
          description: 'Array of regulatory bodies overseeing this institution.',
        }),
        Type.Null(),
      ]),
    ),
    risk_rating: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
          description: 'The risk rating of the legal entity. One of low, medium, high.',
        }),
        Type.Null(),
      ]),
    ),
    service_provider_legal_entity_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The UUID of the parent legal entity in the service provider tree.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Literal('pending', {
        description:
          'Set to pending to submit a draft legal entity for processing. Only valid while the legal entity is draft, and must be the only attribute in the request. Draft child legal entities are submitted with it.',
      }),
    ),
    suffix: Type.Optional(
      Type.Union([Type.String({ description: "An individual's suffix." }), Type.Null()]),
    ),
    terms_of_use: Type.Optional(
      Type.Union([
        Type.Object(
          {
            accepted_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The ISO 8601 timestamp indicating when the terms of use were accepted.',
              }),
            ),
            ip_address: Type.Optional(
              Type.String({
                description:
                  'The IP address from which the terms of use were accepted. Supports both IPv4 and IPv6 formats.',
              }),
            ),
          },
          { description: 'Acceptance of terms of use by the legal entity.' },
        ),
        Type.Null(),
      ]),
    ),
    third_party_verification: Type.Optional(
      Type.Union([ThirdPartyVerificationSchema, Type.Null()]),
    ),
    third_party_verifications: Type.Optional(
      Type.Array(ThirdPartyVerificationSchema, {
        description: 'A list of third-party verifications run by external vendors.',
      }),
    ),
    ticker_symbol: Type.Optional(
      Type.Union([
        Type.String({ description: 'Stock ticker symbol for publicly traded companies.' }),
        Type.Null(),
      ]),
    ),
    wealth_and_employment_details: Type.Optional(
      Type.Union([LegalEntityWealthEmploymentDetailSchema, Type.Null()]),
    ),
    website: Type.Optional(
      Type.Union([Type.String({ description: "The entity's primary website URL." }), Type.Null()]),
    ),
  },
  { ref: 'legal_entity_update_request' },
)

export type LegalEntityUpdateRequest = Static<typeof LegalEntityUpdateRequestSchema>

export const LegalEntityUpdateStatusRequestSchema = Type.Object(
  {
    status: Type.Union(
      [Type.Literal('active'), Type.Literal('suspended'), Type.Literal('denied')],
      {
        description:
          'The target status for the legal entity. One of `active`, `suspended`, or `denied`. Valid transitions depend on the current status.',
      },
    ),
  },
  { ref: 'legal_entity_update_status_request' },
)

export type LegalEntityUpdateStatusRequest = Static<typeof LegalEntityUpdateStatusRequestSchema>

export const LineItemSchema = Type.Object(
  {
    accounting: AccountingSchema,
    accounting_category_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      Type.Null(),
    ]),
    accounting_ledger_class_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'The ID of one of the class objects in your accounting system. Class objects track segments of your business independent of client or project. Note that these will only be accessible if your accounting system has been connected.',
        deprecated: true,
      }),
      Type.Null(),
    ]),
    amount: Type.Integer({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000.",
    }),
    created_at: Type.String({ format: 'date-time' }),
    description: Type.Union([
      Type.String({ description: 'A free-form description of the line item.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    itemizable_id: Type.String({
      format: 'uuid',
      description: 'The ID of the payment order or expected payment.',
    }),
    itemizable_type: Type.Union([Type.Literal('ExpectedPayment'), Type.Literal('PaymentOrder')], {
      description: 'One of `payment_orders` or `expected_payments`.',
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'line_item', additionalProperties: false, minProperties: 13 },
)

export type LineItem = Static<typeof LineItemSchema>

export const LineItemUpdateRequestSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
  },
  { ref: 'line_item_update_request' },
)

export type LineItemUpdateRequest = Static<typeof LineItemUpdateRequestSchema>

export const PaymentActionSchema = Type.Object(
  {
    actionable_id: Type.Union([
      Type.String({ format: 'uuid', description: 'The ID of the associated actionable object.' }),
      Type.Null(),
    ]),
    actionable_type: Type.Union([
      Type.String({
        description:
          'The type of the associated actionable object. One of `payment_order`, `expected_payment`.',
      }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    details: Type.Object(
      {},
      { description: 'The specifc details of the payment action based on type.' },
    ),
    id: Type.String({ format: 'uuid' }),
    internal_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the internal account associated with the payment action.',
    }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    status: Type.String({
      description:
        'The current status of the payment action. One of `pending`, `processing`, `sent`, `acknowledged`, `cancelled`, or `failed`.',
    }),
    type: Type.String({
      description: 'The type of the payment action. Determines the action to be taken.',
    }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'payment_action', additionalProperties: false, minProperties: 11 },
)

export type PaymentAction = Static<typeof PaymentActionSchema>

export const PaymentActionCreateRequestSchema = Type.Object(
  {
    actionable_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Optional. The ID of the associated actionable object.',
      }),
    ),
    actionable_type: Type.Optional(
      Type.String({
        description:
          'Optional. The type of the associated actionable object. One of `payment_order`, `expected_payment`. Required if `actionable_id` is passed.',
      }),
    ),
    details: Type.Optional(
      Type.Object(
        {},
        { description: 'Optional. The specifc details of the payment action based on type.' },
      ),
    ),
    internal_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Optional. The ID of one of your organization's internal accounts. Required if `actionable_id` is not passed.",
      }),
    ),
    type: Type.String({
      description: 'Required. The type of the payment action. Determines the action to be taken.',
    }),
  },
  { ref: 'payment_action_create_request' },
)

export type PaymentActionCreateRequest = Static<typeof PaymentActionCreateRequestSchema>

export const PaymentActionUpdateRequestSchema = Type.Object(
  {
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('processable'),
        Type.Literal('processing'),
        Type.Literal('sent'),
        Type.Literal('acknowledged'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
      ],
      {
        description:
          'Optional. Set the status of the payment action to `cancelled` to cancel the payment action. This will only work if the payment action is in a `pending` state.',
      },
    ),
  },
  { ref: 'payment_action_update_request' },
)

export type PaymentActionUpdateRequest = Static<typeof PaymentActionUpdateRequestSchema>

export const PaymentFlowSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Integer({
        description:
          "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000. Can be any integer up to 36 digits.",
      }),
    ),
    client_token: Type.Optional(
      Type.String({
        description:
          'The client token of the payment flow. This token can be used to embed a payment workflow in your client-side application.',
      }),
    ),
    counterparty_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of a counterparty associated with the payment. As part of the payment workflow an external account will be associated with this counterparty.',
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    currency: Type.Optional(Type.String({ description: 'The currency of the payment.' })),
    direction: Type.Optional(
      Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
        description:
          "Describes the direction money is flowing in the transaction. Can only be `debit`. A `debit` pulls money from someone else's account to your own.",
      }),
    ),
    due_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The due date for the flow. Can only be passed in when `effective_date_selection_enabled` is `true`.',
        }),
        Type.Null(),
      ]),
    ),
    effective_date_selection_enabled: Type.Optional(
      Type.Boolean({
        description:
          'When `true`, your end-user can schedule the payment `effective_date` while completing the pre-built UI.',
      }),
    ),
    existing_external_accounts_filter: Type.Optional(
      Type.Union([
        Type.Literal('verified', {
          description:
            'When `verified` and `external_account_collection` is `enabled`, filters the list of external accounts your end-user can select to those with a `verification_status` of `verified`.',
        }),
        Type.Null(),
      ]),
    ),
    external_account_collection: Type.Optional(
      Type.Union([Type.Literal('disabled'), Type.Literal('enabled')], {
        description:
          'When `enabled`, your end-user can select from an existing external account when completing the flow. When `disabled`, your end-user must add new payment details when completing the flow.',
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    live_mode: Type.Optional(
      Type.Boolean({
        description:
          'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
      }),
    ),
    object: Type.Optional(Type.String()),
    originating_account_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: "The ID of one of your organization's internal accounts.",
        }),
        Type.Null(),
      ]),
    ),
    payment_order_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'If present, the ID of the payment order created using this flow.',
        }),
        Type.Null(),
      ]),
    ),
    receiving_account_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'If present, the ID of the external account created using this flow.',
        }),
        Type.Null(),
      ]),
    ),
    selected_effective_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'This field is set after your end-user selects a payment date while completing the pre-built UI. This field is always `null` unless `effective_date_selection_enabled` is `true`.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('cancelled'),
          Type.Literal('completed'),
          Type.Literal('expired'),
          Type.Literal('pending'),
        ],
        {
          description:
            'The current status of the payment flow. One of `pending`, `completed`, `expired`, or `cancelled`.',
        },
      ),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'payment_flow', additionalProperties: false, minProperties: 17, maxProperties: 19 },
)

export type PaymentFlow = Static<typeof PaymentFlowSchema>

export const PaymentFlowUpdateRequestSchema = Type.Object(
  {
    status: Type.Literal('cancelled', {
      description:
        'Required. The updated status of the payment flow. Can only be used to mark a flow as `cancelled`.',
    }),
  },
  { ref: 'payment_flow_update_request' },
)

export type PaymentFlowUpdateRequest = Static<typeof PaymentFlowUpdateRequestSchema>

export const PaymentOrderDocumentCreateRequestSchema = Type.Object(
  {
    document_type: Type.Optional(
      Type.String({ description: 'A category given to the document, can be `null`.' }),
    ),
    documentable_id: Type.Optional(
      Type.String({ description: 'The unique identifier for the associated object.' }),
    ),
    documentable_type: Type.Optional(
      Type.Union([
        Type.Literal('connection'),
        Type.Literal('counterparty'),
        Type.Literal('expected_payment'),
        Type.Literal('identification'),
        Type.Literal('incoming_payment_detail'),
        Type.Literal('internal_account'),
        Type.Literal('legal_entity'),
        Type.Literal('payment_order'),
        Type.Literal('return'),
        Type.Literal('transaction'),
      ]),
    ),
    file: Type.String(),
  },
  { ref: 'payment_order_document_create_request' },
)

export type PaymentOrderDocumentCreateRequest = Static<
  typeof PaymentOrderDocumentCreateRequestSchema
>

export const PaymentOrderCreateRequestSchema = Type.Object(
  {
    accounting: Type.Optional(AccountingSchema),
    accounting_category_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of one of your accounting categories. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    accounting_ledger_class_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of one of your accounting ledger classes. Note that these will only be accessible if your accounting system has been connected.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    amount: Type.Integer({
      description:
        "Value in specified currency's smallest unit. e.g. $10 would be represented as 1000 (cents). For RTP, the maximum amount allowed by the network is $10,000,000.",
    }),
    charge_bearer: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('shared'), Type.Literal('sender'), Type.Literal('receiver')], {
          description:
            'The party that will pay the fees for the payment order. See https://docs.moderntreasury.com/payments/docs/charge-bearer to understand the differences between the options.',
        }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(CurrencySchema),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional description for internal use.' }),
        Type.Null(),
      ]),
    ),
    direction: Type.Union([Type.Literal('credit'), Type.Literal('debit')], {
      description:
        "One of `credit`, `debit`. Describes the direction money is flowing in the transaction. A `credit` moves money from your account to someone else's. A `debit` pulls money from someone else's account to your own. Note that wire, rtp, and check payments will always be `credit`.",
    }),
    documents: Type.Optional(
      Type.Array(PaymentOrderDocumentCreateRequestSchema, {
        description:
          "An array of documents to be attached to the payment order. Note that if you attach documents, the request's content type must be `multipart/form-data`.",
      }),
    ),
    effective_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "Date transactions are to be posted to the participants' account. Defaults to the current business day or the next business day if the current day is a bank holiday or weekend. Format: yyyy-mm-dd.",
      }),
    ),
    end_to_end_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A unique identifier passed through to the receiving bank. Only supported for `ach` (maximum 15 characters) and `wire` (maximum 35 characters). If not provided, Modern Treasury generates one. Some banks may truncate this value or use their own identifier instead.',
        }),
        Type.Null(),
      ]),
    ),
    expires_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'RFP payments require an expires_at. This value must be past the effective_date.',
        }),
        Type.Null(),
      ]),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'An optional user-defined 180 character unique identifier.' }),
        Type.Null(),
      ]),
    ),
    fallback_type: Type.Optional(
      Type.Literal('ach', {
        description:
          'A payment type to fallback to if the original type is not valid for the receiving account. Currently, this only supports falling back from RTP to ACH (type=rtp and fallback_type=ach)',
      }),
    ),
    foreign_exchange_contract: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If present, indicates a specific foreign exchange contract number that has been generated by your financial institution.',
        }),
        Type.Null(),
      ]),
    ),
    foreign_exchange_indicator: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('fixed_to_variable'), Type.Literal('variable_to_fixed')], {
          description:
            'Indicates the type of FX transfer to initiate, can be either `variable_to_fixed`, `fixed_to_variable`, or `null` if the payment order currency matches the originating account currency.',
        }),
        Type.Null(),
      ]),
    ),
    ledger_transaction: Type.Optional(LedgerTransactionCreateRequestSchema),
    ledger_transaction_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Either ledger_transaction or ledger_transaction_id can be provided. Only a pending ledger transaction can be attached upon payment order creation. Once the payment order is created, the status of the ledger transaction tracks the payment order automatically.',
      }),
    ),
    line_items: Type.Optional(
      Type.Array(LineItemRequestSchema, {
        description: 'An array of line items that must sum up to the amount of the payment order.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    nsf_protected: Type.Optional(
      Type.Boolean({
        description:
          'A boolean to determine if NSF Protection is enabled for this payment order. Note that this setting must also be turned on in your organization settings page.',
      }),
    ),
    originating_account_id: Type.String({
      format: 'uuid',
      description: "The ID of one of your organization's internal accounts.",
    }),
    originating_party_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.Optional(
              Type.Union([
                Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
                Type.Null(),
              ]),
            ),
            line1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            line2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            locality: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
                }),
                Type.Null(),
              ]),
            ),
            postal_code: Type.Optional(
              Type.Union([
                Type.String({ description: 'The postal code of the address.' }),
                Type.Null(),
              ]),
            ),
            region: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'If present, this address will override the default originating party address used on the payment order. This works across all payment types.',
          },
        ),
        Type.Null(),
      ]),
    ),
    originating_party_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "If present, this will replace your default company name on receiver's bank statement. This field can only be used for ACH payments currently. For ACH, only the first 16 characters of this string will be used. Any additional characters will be truncated.",
        }),
        Type.Null(),
      ]),
    ),
    originating_secondary_party_name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 35,
          description:
            "Secondary name for the legal entity making the payment.  Can be used for e.g. check signatures where the originating party wishes to retain their company's display name but use an employee's name for the signature.",
        }),
        Type.Null(),
      ]),
    ),
    priority: Type.Optional(
      Type.Union([Type.Literal('high'), Type.Literal('normal')], {
        description:
          'Either `normal` or `high`. For ACH and EFT payments, `high` represents a same-day ACH or EFT transfer, respectively. For check payments, `high` can mean an overnight check rather than standard mail.',
      }),
    ),
    process_after: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'If present, Modern Treasury will not process the payment until after this time. If `process_after` is past the cutoff for `effective_date`, `process_after` will take precedence and `effective_date` will automatically update to reflect the earliest possible sending date after `process_after`. Format is ISO8601 timestamp.',
        }),
        Type.Null(),
      ]),
    ),
    purpose: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For `wire`, this is usually the purpose which is transmitted via the "InstrForDbtrAgt" field in the ISO20022 file. For `eft`, this field is the 3 digit CPA Code that will be attached to the payment.',
        }),
        Type.Null(),
      ]),
    ),
    receiving_account: Type.Optional(
      Type.Object(
        {
          account_details: Type.Optional(
            Type.Array(
              Type.Object({
                account_number: Type.String(),
                account_number_type: Type.Optional(
                  Type.Union([
                    Type.Literal('arbitrum_address'),
                    Type.Literal('au_number'),
                    Type.Literal('avalanche_address'),
                    Type.Literal('base_address'),
                    Type.Literal('card_token'),
                    Type.Literal('clabe'),
                    Type.Literal('ethereum_address'),
                    Type.Literal('hk_number'),
                    Type.Literal('iban'),
                    Type.Literal('id_number'),
                    Type.Literal('nz_number'),
                    Type.Literal('other'),
                    Type.Literal('polygon_address'),
                    Type.Literal('sg_number'),
                    Type.Literal('solana_address'),
                  ]),
                ),
              }),
            ),
          ),
          account_type: Type.Optional(ExternalAccountTypeSchema),
          contact_details: Type.Optional(Type.Array(ContactDetailCreateRequestSchema)),
          external_id: Type.Optional(
            Type.Union([
              Type.String({
                description: 'An optional user-defined 180 character unique identifier.',
              }),
              Type.Null(),
            ]),
          ),
          ledger_account: Type.Optional(LedgerAccountCreateRequestSchema),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description:
                'Additional data represented as key-value pairs. Both the key and value must be strings.',
              examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
            }),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "A nickname for the external account. This is only for internal usage and won't affect any payments",
              }),
              Type.Null(),
            ]),
          ),
          party_address: Type.Optional(AddressRequestSchema),
          party_identifier: Type.Optional(Type.String()),
          party_name: Type.Optional(
            Type.String({
              description:
                "If this value isn't provided, it will be inherited from the counterparty's name.",
            }),
          ),
          party_type: Type.Optional(
            Type.Union([
              Type.Union([Type.Literal('business'), Type.Literal('individual')], {
                description: 'Either `individual` or `business`.',
              }),
              Type.Null(),
            ]),
          ),
          plaid_processor_token: Type.Optional(
            Type.String({
              description:
                "If you've enabled the Modern Treasury + Plaid integration in your Plaid account, you can pass the processor token in this field.",
            }),
          ),
          routing_details: Type.Optional(
            Type.Array(
              Type.Object({
                payment_type: Type.Optional(
                  Type.Union([
                    Type.Literal('ach'),
                    Type.Literal('au_becs'),
                    Type.Literal('bacs'),
                    Type.Literal('book'),
                    Type.Literal('card'),
                    Type.Literal('chats'),
                    Type.Literal('check'),
                    Type.Literal('cross_border'),
                    Type.Literal('dk_nets'),
                    Type.Literal('eft'),
                    Type.Literal('gb_fps'),
                    Type.Literal('masav'),
                    Type.Literal('mx_ccen'),
                    Type.Literal('neft'),
                    Type.Literal('nics'),
                    Type.Literal('nz_becs'),
                    Type.Literal('pl_elixir'),
                    Type.Literal('rtp'),
                    Type.Literal('se_bankgirot'),
                    Type.Literal('sepa'),
                    Type.Literal('sg_giro'),
                    Type.Literal('sic'),
                    Type.Literal('stablecoin'),
                    Type.Literal('wire'),
                    Type.Literal('zengin'),
                  ]),
                ),
                routing_number: Type.String(),
                routing_number_type: Type.Union([
                  Type.Literal('aba'),
                  Type.Literal('au_bsb'),
                  Type.Literal('br_codigo'),
                  Type.Literal('ca_cpa'),
                  Type.Literal('chips'),
                  Type.Literal('cnaps'),
                  Type.Literal('dk_interbank_clearing_code'),
                  Type.Literal('gb_sort_code'),
                  Type.Literal('hk_interbank_clearing_code'),
                  Type.Literal('il_bank_code'),
                  Type.Literal('in_ifsc'),
                  Type.Literal('jp_zengin_code'),
                  Type.Literal('my_branch_code'),
                  Type.Literal('mx_bank_identifier'),
                  Type.Literal('nz_national_clearing_code'),
                  Type.Literal('pl_national_clearing_code'),
                  Type.Literal('se_bankgiro_clearing_code'),
                  Type.Literal('sg_interbank_clearing_code'),
                  Type.Literal('swift'),
                  Type.Literal('vasp'),
                  Type.Literal('za_national_clearing_code'),
                ]),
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
    receiving_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Either `receiving_account` or `receiving_account_id` must be present. When using `receiving_account_id`, you may pass the id of an external account or an internal account.',
      }),
    ),
    reconciliation_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('unreconciled'),
          Type.Literal('tentatively_reconciled'),
          Type.Literal('reconciled'),
        ],
        { description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' },
      ),
    ),
    remittance_information: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'For `ach`, this field will be passed through on an addenda record. For `wire` payments the field will be passed through as the "Originator to Beneficiary Information", also known as OBI or Fedwire tag 6000.',
        }),
        Type.Null(),
      ]),
    ),
    send_remittance_advice: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Send an email to the counterparty when the payment order is sent to the bank. If `null`, `send_remittance_advice` on the Counterparty is used.',
        }),
        Type.Null(),
      ]),
    ),
    statement_descriptor: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "An optional descriptor which will appear in the receiver's statement. For `check` payments this field will be used as the memo line. For `ach` the maximum length is 10 characters. Note that for ACH payments, the name on your bank account will be included automatically by the bank, so you can use the characters for other useful information. For `eft` the maximum length is 15 characters.",
        }),
        Type.Null(),
      ]),
    ),
    subtype: Type.Optional(PaymentOrderSubtypeSchema),
    transaction_monitoring_enabled: Type.Optional(
      Type.Boolean({
        description:
          'A flag that determines whether a payment order should go through transaction monitoring.',
        deprecated: true,
      }),
    ),
    type: PaymentOrderTypeSchema,
    ultimate_originating_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ultimate originating account ID. Can be a `virtual_account` or `internal_account`.',
      }),
    ),
    ultimate_originating_party_address: Type.Optional(
      Type.Union([
        Type.Object(
          {
            country: Type.Optional(
              Type.String({ description: 'Country code conforms to [ISO 3166-1 alpha-2]' }),
            ),
            line1: Type.Optional(Type.String()),
            line2: Type.Optional(Type.String()),
            locality: Type.Optional(
              Type.String({
                description:
                  'Locality or City. Use the full city name rather than an abbreviation (e.g. San Francisco).',
              }),
            ),
            postal_code: Type.Optional(
              Type.String({ description: 'The postal code of the address.' }),
            ),
            region: Type.Optional(
              Type.String({
                description:
                  'Region or State. This field is free-form; for US states, we recommend a two-letter code (e.g. CA). Full state names are also accepted.',
              }),
            ),
          },
          { description: 'Address of the ultimate originator of the payment order.' },
        ),
        Type.Null(),
      ]),
    ),
    ultimate_originating_party_identifier: Type.Optional(
      Type.Union([
        Type.String({ description: 'Identifier of the ultimate originator of the payment order.' }),
        Type.Null(),
      ]),
    ),
    ultimate_originating_party_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the ultimate originator of the payment order.' }),
        Type.Null(),
      ]),
    ),
    ultimate_receiving_party_identifier: Type.Optional(
      Type.Union([
        Type.String({ description: 'Identifier of the ultimate funds recipient.' }),
        Type.Null(),
      ]),
    ),
    ultimate_receiving_party_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the ultimate funds recipient.' }),
        Type.Null(),
      ]),
    ),
    vendor_attributes: Type.Optional(
      Type.Any({
        description:
          'Additional vendor specific fields for this payment. Data must be represented as key-value pairs.',
      }),
    ),
  },
  { ref: 'payment_order_create_request' },
)

export type PaymentOrderCreateRequest = Static<typeof PaymentOrderCreateRequestSchema>

export const PaymentReferenceObjectSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    reference_number: Type.String({
      description: 'The actual reference number assigned by the bank.',
    }),
    reference_number_type: Type.Union(
      [
        Type.Literal('ach_original_trace_number'),
        Type.Literal('ach_trace_number'),
        Type.Literal('bankprov_payment_activity_date'),
        Type.Literal('bankprov_payment_id'),
        Type.Literal('blockchain_transaction_hash'),
        Type.Literal('blockchain_transaction_index'),
        Type.Literal('bnk_dev_prenotification_id'),
        Type.Literal('bnk_dev_transfer_id'),
        Type.Literal('bny_mellon_transaction_reference_number'),
        Type.Literal('bofa_end_to_end_id'),
        Type.Literal('bofa_neft_clearing_reference_number'),
        Type.Literal('bofa_transaction_id'),
        Type.Literal('check_number'),
        Type.Literal('chips_uid'),
        Type.Literal('citibank_reference_number'),
        Type.Literal('citibank_worldlink_clearing_system_reference_number'),
        Type.Literal('column_fx_quote_id'),
        Type.Literal('column_reversal_pair_transfer_id'),
        Type.Literal('column_transfer_id'),
        Type.Literal('cross_river_card_network'),
        Type.Literal('cross_river_card_trace_number'),
        Type.Literal('cross_river_core_transaction_id'),
        Type.Literal('cross_river_fed_batch_id'),
        Type.Literal('cross_river_payment_id'),
        Type.Literal('cross_river_retrieval_reference_id'),
        Type.Literal('cross_river_service_message'),
        Type.Literal('cross_river_transaction_id'),
        Type.Literal('currencycloud_conversion_id'),
        Type.Literal('currencycloud_payment_id'),
        Type.Literal('eft_trace_number'),
        Type.Literal('end_to_end_identification'),
        Type.Literal('evolve_core_batch'),
        Type.Literal('evolve_core_file_key'),
        Type.Literal('evolve_core_seq'),
        Type.Literal('evolve_transaction_id'),
        Type.Literal('fake_vendor_payment_id'),
        Type.Literal('fedwire_imad'),
        Type.Literal('fedwire_omad'),
        Type.Literal('first_republic_internal_id'),
        Type.Literal('goldman_sachs_collection_request_id'),
        Type.Literal('goldman_sachs_end_to_end_id'),
        Type.Literal('goldman_sachs_payment_request_id'),
        Type.Literal('goldman_sachs_request_id'),
        Type.Literal('goldman_sachs_unique_payment_id'),
        Type.Literal('instruction_identification'),
        Type.Literal('jpmc_ccn'),
        Type.Literal('jpmc_clearing_system_reference'),
        Type.Literal('jpmc_customer_reference_id'),
        Type.Literal('jpmc_end_to_end_id'),
        Type.Literal('jpmc_firm_root_id'),
        Type.Literal('jpmc_fx_trn_id'),
        Type.Literal('jpmc_p3_id'),
        Type.Literal('jpmc_payment_batch_id'),
        Type.Literal('jpmc_payment_information_id'),
        Type.Literal('jpmc_payment_returned_datetime'),
        Type.Literal('jpmc_transaction_reference_number'),
        Type.Literal('lob_check_id'),
        Type.Literal('other'),
        Type.Literal('partial_swift_mir'),
        Type.Literal('paxos_crypto_withdrawal_id'),
        Type.Literal('paxos_fiat_withdrawal_id'),
        Type.Literal('paxos_group_id'),
        Type.Literal('paxos_orchestration_id'),
        Type.Literal('paxos_transfer_id'),
        Type.Literal('pnc_clearing_reference'),
        Type.Literal('pnc_instruction_id'),
        Type.Literal('pnc_multipayment_id'),
        Type.Literal('pnc_payment_trace_id'),
        Type.Literal('pnc_request_for_payment_id'),
        Type.Literal('pnc_transaction_reference_number'),
        Type.Literal('rbc_wire_reference_id'),
        Type.Literal('return_identification'),
        Type.Literal('rtp_instruction_id'),
        Type.Literal('silvergate_payment_id'),
        Type.Literal('svb_end_to_end_id'),
        Type.Literal('svb_payment_id'),
        Type.Literal('swift_mir'),
        Type.Literal('swift_uetr'),
        Type.Literal('transaction_identification'),
        Type.Literal('turnkey_activity_id'),
        Type.Literal('turnkey_send_transaction_status_id'),
        Type.Literal('uetr'),
        Type.Literal('umb_product_partner_account_number'),
        Type.Literal('usbank_payment_application_reference_id'),
        Type.Literal('usbank_payment_id'),
        Type.Literal('usbank_pending_rtp_payment_id'),
        Type.Literal('usbank_posted_rtp_payment_id'),
        Type.Literal('wells_fargo_end_to_end_id'),
        Type.Literal('wells_fargo_payment_id'),
        Type.Literal('wells_fargo_trace_number'),
        Type.Literal('wells_fargo_uetr'),
        Type.Literal('western_alliance_payment_id'),
        Type.Literal('western_alliance_transaction_id'),
        Type.Literal('western_alliance_wire_confirmation_number'),
      ],
      { description: 'The type of reference number.' },
    ),
    referenceable_id: Type.String({
      description:
        'The id of the referenceable to search for. Must be accompanied by the referenceable_type or will return an error.',
    }),
    referenceable_type: Type.Union(
      [
        Type.Literal('payment_order'),
        Type.Literal('reversal'),
        Type.Literal('return'),
        Type.Literal('incoming_payment_detail'),
        Type.Literal('transaction'),
      ],
      {
        description:
          'One of the referenceable types. This must be accompanied by the id of the referenceable or will return an error.',
      },
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'payment_reference_object', additionalProperties: false, minProperties: 9 },
)

export type PaymentReferenceObject = Static<typeof PaymentReferenceObjectSchema>

export const PingResponseSchema = Type.Object(
  { ping: Type.String({ examples: ['pong'] }) },
  { ref: 'ping_response', additionalProperties: false, minProperties: 1 },
)

export type PingResponse = Static<typeof PingResponseSchema>

export const ReturnCreateRequestSchema = Type.Object(
  {
    additional_information: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Some returns may include additional information from the bank. In these cases, this string will be present.',
        }),
        Type.Null(),
      ]),
    ),
    code: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('901'),
            Type.Literal('902'),
            Type.Literal('903'),
            Type.Literal('904'),
            Type.Literal('905'),
            Type.Literal('907'),
            Type.Literal('908'),
            Type.Literal('909'),
            Type.Literal('910'),
            Type.Literal('911'),
            Type.Literal('912'),
            Type.Literal('914'),
            Type.Literal('C01'),
            Type.Literal('C02'),
            Type.Literal('C03'),
            Type.Literal('C05'),
            Type.Literal('C06'),
            Type.Literal('C07'),
            Type.Literal('C08'),
            Type.Literal('C09'),
            Type.Literal('C13'),
            Type.Literal('C14'),
            Type.Literal('R01'),
            Type.Literal('R02'),
            Type.Literal('R03'),
            Type.Literal('R04'),
            Type.Literal('R05'),
            Type.Literal('R06'),
            Type.Literal('R07'),
            Type.Literal('R08'),
            Type.Literal('R09'),
            Type.Literal('R10'),
            Type.Literal('R11'),
            Type.Literal('R12'),
            Type.Literal('R13'),
            Type.Literal('R14'),
            Type.Literal('R15'),
            Type.Literal('R16'),
            Type.Literal('R17'),
            Type.Literal('R18'),
            Type.Literal('R19'),
            Type.Literal('R20'),
            Type.Literal('R21'),
            Type.Literal('R22'),
            Type.Literal('R23'),
            Type.Literal('R24'),
            Type.Literal('R25'),
            Type.Literal('R26'),
            Type.Literal('R27'),
            Type.Literal('R28'),
            Type.Literal('R29'),
            Type.Literal('R30'),
            Type.Literal('R31'),
            Type.Literal('R32'),
            Type.Literal('R33'),
            Type.Literal('R34'),
            Type.Literal('R35'),
            Type.Literal('R36'),
            Type.Literal('R37'),
            Type.Literal('R38'),
            Type.Literal('R39'),
            Type.Literal('R40'),
            Type.Literal('R41'),
            Type.Literal('R42'),
            Type.Literal('R43'),
            Type.Literal('R44'),
            Type.Literal('R45'),
            Type.Literal('R46'),
            Type.Literal('R47'),
            Type.Literal('R50'),
            Type.Literal('R51'),
            Type.Literal('R52'),
            Type.Literal('R53'),
            Type.Literal('R61'),
            Type.Literal('R62'),
            Type.Literal('R67'),
            Type.Literal('R68'),
            Type.Literal('R69'),
            Type.Literal('R70'),
            Type.Literal('R71'),
            Type.Literal('R72'),
            Type.Literal('R73'),
            Type.Literal('R74'),
            Type.Literal('R75'),
            Type.Literal('R76'),
            Type.Literal('R77'),
            Type.Literal('R80'),
            Type.Literal('R81'),
            Type.Literal('R82'),
            Type.Literal('R83'),
            Type.Literal('R84'),
            Type.Literal('R85'),
            Type.Literal('currencycloud'),
          ],
          {
            description: 'The return code. For ACH returns, this is the required ACH return code.',
          },
        ),
        Type.Null(),
      ]),
    ),
    corrections: Type.Optional(
      Type.Union([
        Type.Object(
          {
            account_number: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The updated account number that should replace the one originally used on the outgoing payment.',
                }),
                Type.Null(),
              ]),
            ),
            company_id: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The updated company ID that should replace the one originally used on the outgoing payment.',
                }),
                Type.Null(),
              ]),
            ),
            company_name: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The updated company name that should replace the one originally used on the outgoing payment.',
                }),
                Type.Null(),
              ]),
            ),
            individual_identification_number: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The updated individual identification number that should replace the one originally used on the outgoing payment.',
                }),
                Type.Null(),
              ]),
            ),
            routing_number: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The updated routing number that should replace the one originally used on the outgoing payment.',
                }),
                Type.Null(),
              ]),
            ),
            transaction_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The updated account type code that should replace the one originally used on the outgoing payment.',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Only relevant for ACH NOC returns. This is an object containing all of the new and corrected information provided by the bank that was previously incorrect on the original outgoing payment.',
          },
        ),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          { description: 'The raw data from the return file that we get from the bank.' },
        ),
        Type.Null(),
      ]),
    ),
    date_of_death: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'If the return code is `R14` or `R15` this is the date the deceased counterparty passed away.',
        }),
        Type.Null(),
      ]),
    ),
    ledger_transaction: Type.Optional(LedgerTransactionCreateRequestSchema),
    reason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional description of the reason for the return. This is for internal usage and will not be transmitted to the bank.”',
        }),
        Type.Null(),
      ]),
    ),
    reconciliation_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('unreconciled'),
          Type.Literal('tentatively_reconciled'),
          Type.Literal('reconciled'),
        ],
        { description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' },
      ),
    ),
    returnable_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the object being returned or `null`.',
      }),
      Type.Null(),
    ]),
    returnable_type: Type.Literal('incoming_payment_detail', {
      description:
        'The type of object being returned. Currently, this may only be incoming_payment_detail.',
    }),
  },
  { ref: 'return_create_request' },
)

export type ReturnCreateRequest = Static<typeof ReturnCreateRequestSchema>

export const ReversalSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid' }),
    internal_account_id: Type.Union([
      Type.String({ format: 'uuid', description: 'The ID of the relevant Internal Account.' }),
      Type.Null(),
    ]),
    ledger_transaction_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'The ID of the ledger transaction linked to the reversal.',
      }),
      Type.Null(),
    ]),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      description:
        'Additional data represented as key-value pairs. Both the key and value must be strings.',
      examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
    }),
    object: Type.String(),
    payment_order_id: Type.Union([
      Type.String({ format: 'uuid', description: 'The ID of the relevant Payment Order.' }),
      Type.Null(),
    ]),
    reason: Type.Union(
      [
        Type.Literal('duplicate'),
        Type.Literal('incorrect_amount'),
        Type.Literal('incorrect_receiving_account'),
        Type.Literal('date_earlier_than_intended'),
        Type.Literal('date_later_than_intended'),
      ],
      { description: 'The reason for the reversal.' },
    ),
    reconciliation_status: Type.Union(
      [
        Type.Literal('unreconciled'),
        Type.Literal('tentatively_reconciled'),
        Type.Literal('reconciled'),
      ],
      { description: 'One of `unreconciled`, `tentatively_reconciled` or `reconciled`.' },
    ),
    status: Type.Union(
      [
        Type.Literal('cancelled'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('pending'),
        Type.Literal('processing'),
        Type.Literal('returned'),
        Type.Literal('sent'),
      ],
      { description: 'The current status of the reversal.' },
    ),
    transaction_ids: Type.Array(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The ID of the relevant Transaction or `null`.',
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'reversal', additionalProperties: false, minProperties: 13 },
)

export type Reversal = Static<typeof ReversalSchema>

export const ReversalCreateRequestSchema = Type.Object(
  {
    ledger_transaction: Type.Optional(LedgerTransactionCreateRequestSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
        examples: [{ foo: 'bar', key: 'value', modern: 'treasury' }],
      }),
    ),
    reason: Type.Union(
      [
        Type.Literal('duplicate'),
        Type.Literal('incorrect_amount'),
        Type.Literal('incorrect_receiving_account'),
        Type.Literal('date_earlier_than_intended'),
        Type.Literal('date_later_than_intended'),
      ],
      {
        description:
          'The reason for the reversal. Must be one of `duplicate`, `incorrect_amount`, `incorrect_receiving_account`, `date_earlier_than_intended`, `date_later_than_intended`.',
      },
    ),
  },
  { ref: 'reversal_create_request' },
)

export type ReversalCreateRequest = Static<typeof ReversalCreateRequestSchema>

export const RoutingDetailCreateRequestSchema = Type.Object(
  {
    payment_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('ach'),
            Type.Literal('au_becs'),
            Type.Literal('bacs'),
            Type.Literal('book'),
            Type.Literal('card'),
            Type.Literal('chats'),
            Type.Literal('check'),
            Type.Literal('cross_border'),
            Type.Literal('dk_nets'),
            Type.Literal('eft'),
            Type.Literal('gb_fps'),
            Type.Literal('masav'),
            Type.Literal('mx_ccen'),
            Type.Literal('neft'),
            Type.Literal('nics'),
            Type.Literal('nz_becs'),
            Type.Literal('pl_elixir'),
            Type.Literal('rtp'),
            Type.Literal('se_bankgirot'),
            Type.Literal('sepa'),
            Type.Literal('sg_giro'),
            Type.Literal('sic'),
            Type.Literal('stablecoin'),
            Type.Literal('wire'),
            Type.Literal('zengin'),
          ],
          {
            description:
              'If the routing detail is to be used for a specific payment type this field will be populated, otherwise null.',
          },
        ),
        Type.Null(),
      ]),
    ),
    routing_number: Type.String({ description: 'The routing number of the bank.' }),
    routing_number_type: Type.Union(
      [
        Type.Literal('aba'),
        Type.Literal('au_bsb'),
        Type.Literal('br_codigo'),
        Type.Literal('ca_cpa'),
        Type.Literal('chips'),
        Type.Literal('cnaps'),
        Type.Literal('dk_interbank_clearing_code'),
        Type.Literal('gb_sort_code'),
        Type.Literal('hk_interbank_clearing_code'),
        Type.Literal('il_bank_code'),
        Type.Literal('in_ifsc'),
        Type.Literal('jp_zengin_code'),
        Type.Literal('mx_bank_identifier'),
        Type.Literal('my_branch_code'),
        Type.Literal('nz_national_clearing_code'),
        Type.Literal('pl_national_clearing_code'),
        Type.Literal('se_bankgiro_clearing_code'),
        Type.Literal('sg_interbank_clearing_code'),
        Type.Literal('swift'),
        Type.Literal('vasp'),
        Type.Literal('za_national_clearing_code'),
      ],
      {
        description:
          'The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details.',
      },
    ),
  },
  { ref: 'routing_detail_create_request' },
)

export type RoutingDetailCreateRequest = Static<typeof RoutingDetailCreateRequestSchema>

export const RoutingNumberLookupRequestSchema = Type.Object(
  {
    bank_address: Type.Optional(AddressRequestSchema),
    bank_name: Type.Optional(Type.String({ description: 'The name of the bank.' })),
    routing_number: Type.Optional(Type.String({ description: 'The routing number of the bank.' })),
    routing_number_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('aba'),
          Type.Literal('au_bsb'),
          Type.Literal('ca_cpa'),
          Type.Literal('gb_sort_code'),
          Type.Literal('in_ifsc'),
          Type.Literal('nz_national_clearing_code'),
          Type.Literal('se_bankgiro_clearing_code'),
          Type.Literal('swift'),
          Type.Literal('vasp'),
          Type.Literal('za_national_clearing_code'),
        ],
        {
          description:
            "The type of routing number. See https://docs.moderntreasury.com/platform/reference/routing-detail-object for more details. In sandbox mode we currently only support `aba` and `swift` with routing numbers '123456789' and 'GRINUST0XXX' respectively.",
        },
      ),
    ),
    sanctions: Type.Optional(
      Type.Any({
        description:
          'An object containing key-value pairs, each with a sanctions list as the key and a boolean value representing whether the bank is on that particular sanctions list. Currently, this includes eu_con, uk_hmt, us_ofac, and un sanctions lists.',
      }),
    ),
    supported_payment_types: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ach'),
          Type.Literal('au_becs'),
          Type.Literal('bacs'),
          Type.Literal('book'),
          Type.Literal('card'),
          Type.Literal('chats'),
          Type.Literal('check'),
          Type.Literal('cross_border'),
          Type.Literal('dk_nets'),
          Type.Literal('eft'),
          Type.Literal('gb_fps'),
          Type.Literal('masav'),
          Type.Literal('mx_ccen'),
          Type.Literal('neft'),
          Type.Literal('nics'),
          Type.Literal('nz_becs'),
          Type.Literal('pl_elixir'),
          Type.Literal('rtp'),
          Type.Literal('se_bankgirot'),
          Type.Literal('sepa'),
          Type.Literal('sg_giro'),
          Type.Literal('sic'),
          Type.Literal('stablecoin'),
          Type.Literal('wire'),
          Type.Literal('zengin'),
        ]),
        {
          maxItems: 25,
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
        },
      ),
    ),
  },
  { ref: 'routing_number_lookup_request', additionalProperties: false, minProperties: 5 },
)

export type RoutingNumberLookupRequest = Static<typeof RoutingNumberLookupRequestSchema>

export const StandaloneIdentificationCreateRequestSchema = Type.Object(
  {
    documents: Type.Optional(
      Type.Array(
        Type.Object({
          document_type: Type.Union(
            [
              Type.Literal('articles_of_incorporation'),
              Type.Literal('certificate_of_good_standing'),
              Type.Literal('ein_letter'),
              Type.Literal('generic'),
              Type.Literal('identification_back'),
              Type.Literal('identification_front'),
              Type.Literal('proof_of_address'),
            ],
            { description: 'A category given to the document, can be `null`.' },
          ),
          file_data: Type.String({ description: 'Base64-encoded file content for the document.' }),
          filename: Type.Optional(
            Type.String({ description: 'The original filename of the document.' }),
          ),
        }),
        { description: 'A list of documents to attach to the identification.' },
      ),
    ),
    expiration_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The date when the Identification is no longer considered valid by the issuing authority.',
        }),
        Type.Null(),
      ]),
    ),
    id_number: Type.String({ description: 'The ID number of identification document.' }),
    id_type: Type.Union(
      [
        Type.Literal('ad_nrt'),
        Type.Literal('ae_eid'),
        Type.Literal('ae_trn'),
        Type.Literal('ag_tin'),
        Type.Literal('ai_tin'),
        Type.Literal('al_nid'),
        Type.Literal('al_nipt'),
        Type.Literal('am_tin'),
        Type.Literal('ao_nif'),
        Type.Literal('ar_cuil'),
        Type.Literal('ar_cuit'),
        Type.Literal('at_atin'),
        Type.Literal('at_vat'),
        Type.Literal('au_abn'),
        Type.Literal('au_tfn'),
        Type.Literal('aw_tin'),
        Type.Literal('az_pin'),
        Type.Literal('bb_tin'),
        Type.Literal('bd_tin'),
        Type.Literal('be_ent'),
        Type.Literal('be_nrn'),
        Type.Literal('bf_ifu'),
        Type.Literal('bg_egn'),
        Type.Literal('bh_cpr'),
        Type.Literal('bh_vat'),
        Type.Literal('bj_ifu'),
        Type.Literal('bo_nit'),
        Type.Literal('br_cnpj'),
        Type.Literal('br_cpf'),
        Type.Literal('bs_tin'),
        Type.Literal('bt_bin'),
        Type.Literal('bw_tin'),
        Type.Literal('bz_tin'),
        Type.Literal('ca_bn'),
        Type.Literal('ca_sin'),
        Type.Literal('ch_ahv'),
        Type.Literal('ch_uid'),
        Type.Literal('ci_ncc'),
        Type.Literal('cl_run'),
        Type.Literal('cl_rut'),
        Type.Literal('cm_niu'),
        Type.Literal('co_cedulas'),
        Type.Literal('co_nit'),
        Type.Literal('cr_cpf'),
        Type.Literal('cw_crib'),
        Type.Literal('cy_tin'),
        Type.Literal('cz_ico'),
        Type.Literal('cz_rc'),
        Type.Literal('de_stid'),
        Type.Literal('de_stnr'),
        Type.Literal('de_vat'),
        Type.Literal('dk_cpr'),
        Type.Literal('dk_cvr'),
        Type.Literal('dm_tin'),
        Type.Literal('do_cedula'),
        Type.Literal('do_rnc'),
        Type.Literal('drivers_license'),
        Type.Literal('ec_ruc'),
        Type.Literal('ee_ik'),
        Type.Literal('ee_rk'),
        Type.Literal('es_nie'),
        Type.Literal('es_nif'),
        Type.Literal('fi_hetu'),
        Type.Literal('fi_ytj'),
        Type.Literal('fj_tin'),
        Type.Literal('fo_ptal'),
        Type.Literal('fr_nif'),
        Type.Literal('fr_siren'),
        Type.Literal('fr_vat'),
        Type.Literal('gb_nino'),
        Type.Literal('gb_utr'),
        Type.Literal('gb_vat'),
        Type.Literal('gd_tin'),
        Type.Literal('ge_ic'),
        Type.Literal('ge_pn'),
        Type.Literal('ge_tin'),
        Type.Literal('generic_international'),
        Type.Literal('gg_sin'),
        Type.Literal('gh_pin'),
        Type.Literal('gh_tin'),
        Type.Literal('gi_trn'),
        Type.Literal('gl_cpr'),
        Type.Literal('gl_ger'),
        Type.Literal('gm_tin'),
        Type.Literal('gr_vat'),
        Type.Literal('gt_nit'),
        Type.Literal('hk_brn'),
        Type.Literal('hk_hkid'),
        Type.Literal('hn_id'),
        Type.Literal('hn_rtn'),
        Type.Literal('hr_oib'),
        Type.Literal('hu_adj'),
        Type.Literal('hu_anum'),
        Type.Literal('id_nik'),
        Type.Literal('id_npwp'),
        Type.Literal('ie_pps'),
        Type.Literal('ie_trn'),
        Type.Literal('il_cn'),
        Type.Literal('il_pin'),
        Type.Literal('im_trn'),
        Type.Literal('in_lei'),
        Type.Literal('is_knt'),
        Type.Literal('it_cf'),
        Type.Literal('it_piva'),
        Type.Literal('je_ssn'),
        Type.Literal('je_tin'),
        Type.Literal('jm_trn'),
        Type.Literal('jo_tin'),
        Type.Literal('jp_hb'),
        Type.Literal('jp_mn'),
        Type.Literal('ke_pin'),
        Type.Literal('kg_pin'),
        Type.Literal('kn_tin'),
        Type.Literal('kr_brn'),
        Type.Literal('kr_crn'),
        Type.Literal('kr_rrn'),
        Type.Literal('kw_cid'),
        Type.Literal('kz_bin'),
        Type.Literal('kz_iin'),
        Type.Literal('la_tin'),
        Type.Literal('lc_tin'),
        Type.Literal('li_peid'),
        Type.Literal('lk_tin'),
        Type.Literal('ls_tin'),
        Type.Literal('lt_ak'),
        Type.Literal('lt_jak'),
        Type.Literal('lu_mtc'),
        Type.Literal('lu_vat'),
        Type.Literal('lv_pk'),
        Type.Literal('lv_rn'),
        Type.Literal('md_idnp'),
        Type.Literal('me_jmbg'),
        Type.Literal('me_pib'),
        Type.Literal('mg_nif'),
        Type.Literal('mh_ssn'),
        Type.Literal('mo_bir'),
        Type.Literal('mo_tin_b'),
        Type.Literal('mo_tin_i'),
        Type.Literal('mr_nif'),
        Type.Literal('mt_tin'),
        Type.Literal('mt_vat'),
        Type.Literal('mu_tan'),
        Type.Literal('mw_tpin'),
        Type.Literal('mx_curp'),
        Type.Literal('mx_ine'),
        Type.Literal('mx_rfc'),
        Type.Literal('my_npc'),
        Type.Literal('my_nric'),
        Type.Literal('my_tin_b'),
        Type.Literal('mz_nuit'),
        Type.Literal('na_tin'),
        Type.Literal('national_id'),
        Type.Literal('nl_bsn'),
        Type.Literal('nl_btw'),
        Type.Literal('nl_rsin'),
        Type.Literal('no_fdn'),
        Type.Literal('no_mva'),
        Type.Literal('no_orgnr'),
        Type.Literal('nr_tin'),
        Type.Literal('nz_ird'),
        Type.Literal('om_cid'),
        Type.Literal('pa_cedula'),
        Type.Literal('pa_ruc'),
        Type.Literal('passport'),
        Type.Literal('pe_ruc'),
        Type.Literal('pg_tin'),
        Type.Literal('ph_tin'),
        Type.Literal('pl_nip'),
        Type.Literal('pl_pesel'),
        Type.Literal('pt_nif'),
        Type.Literal('py_ruc'),
        Type.Literal('qa_qid'),
        Type.Literal('qa_tin'),
        Type.Literal('ro_cnp'),
        Type.Literal('ro_cui'),
        Type.Literal('rw_tin'),
        Type.Literal('sa_tin'),
        Type.Literal('sa_vat'),
        Type.Literal('se_orgnr'),
        Type.Literal('se_pnmr'),
        Type.Literal('sg_fin'),
        Type.Literal('sg_nric'),
        Type.Literal('sg_uen'),
        Type.Literal('si_dav'),
        Type.Literal('si_tin'),
        Type.Literal('sk_ico'),
        Type.Literal('sk_rc'),
        Type.Literal('sl_tin'),
        Type.Literal('sm_ssi'),
        Type.Literal('sz_tin'),
        Type.Literal('tg_nif'),
        Type.Literal('th_jid'),
        Type.Literal('th_pin'),
        Type.Literal('tj_inn'),
        Type.Literal('to_tin'),
        Type.Literal('tr_tckn'),
        Type.Literal('tt_bir'),
        Type.Literal('tw_nric'),
        Type.Literal('tw_ubn'),
        Type.Literal('ug_tin'),
        Type.Literal('us_ein'),
        Type.Literal('us_itin'),
        Type.Literal('us_ssn'),
        Type.Literal('uy_rut'),
        Type.Literal('uz_inn'),
        Type.Literal('uz_pin'),
        Type.Literal('vn_tin'),
        Type.Literal('za_trn'),
        Type.Literal('za_vat'),
        Type.Literal('zm_tpin'),
      ],
      { description: 'The type of ID number.' },
    ),
    issuing_country: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ISO 3166-1 alpha-2 country code of the country that issued the identification',
        }),
        Type.Null(),
      ]),
    ),
    issuing_region: Type.Optional(
      Type.Union([
        Type.String({ description: 'The region in which the identifcation was issued.' }),
        Type.Null(),
      ]),
    ),
    legal_entity_id: Type.String({
      description: 'The ID of the Legal Entity the identification belongs to.',
    }),
  },
  { ref: 'standalone_identification_create_request' },
)

export type StandaloneIdentificationCreateRequest = Static<
  typeof StandaloneIdentificationCreateRequestSchema
>

export const TransactionLineItemSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
    }),
    counterparty_id: Type.Union([
      Type.String({ description: 'The ID for the counterparty for this transaction line item.' }),
      Type.Null(),
    ]),
    created_at: Type.String({ format: 'date-time' }),
    description: Type.String({
      description:
        'If no matching object is found, `description` will be a free-form text field describing the line item. This field may contain personally identifiable information (PII) and is not included in API responses by default. Learn more about changing your settings at https://docs.moderntreasury.com/reference/personally-identifiable-information.',
    }),
    discarded_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    expected_payment_id: Type.Union([
      Type.String({ description: 'The ID of the reconciled Expected Payment, otherwise `null`.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment, or false if it exists in the test environment.',
    }),
    object: Type.String(),
    reconcilable: Type.Boolean({
      description:
        'Describes whether this line item should be counted towards the corresponding transaction’s reconciliation.',
    }),
    reconciliation_group_id: Type.Union([
      Type.String({
        description:
          'The ID of the reconciliation group this line item belongs to, otherwise `null`.',
      }),
      Type.Null(),
    ]),
    transactable_id: Type.Union([
      Type.String({
        description:
          'If a matching object exists in Modern Treasury, the ID will be populated here, otherwise `null`.',
      }),
      Type.Null(),
    ]),
    transactable_type: Type.Union([
      Type.Union(
        [
          Type.Literal('incoming_payment_detail'),
          Type.Literal('payment_order'),
          Type.Literal('payment_order_attempt'),
          Type.Literal('return'),
          Type.Literal('reversal'),
        ],
        {
          description:
            'If a matching object exists in Modern Treasury, the type will be populated here, otherwise `null`.',
        },
      ),
      Type.Null(),
    ]),
    transaction_id: Type.String({ description: 'The ID of the parent transaction.' }),
    type: Type.Union([Type.Literal('originating'), Type.Literal('receiving')], {
      description:
        'Indicates whether the line item is `originating` or `receiving` (see https://www.moderntreasury.com/journal/beginners-guide-to-ach for more).',
    }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'transaction_line_item', additionalProperties: false, minProperties: 16 },
)

export type TransactionLineItem = Static<typeof TransactionLineItemSchema>

export const TransactionLineItemCreateRequestSchema = Type.Object(
  {
    amount: Type.Integer({
      description:
        "If a matching object exists in Modern Treasury, `amount` will be populated. Value in specified currency's smallest unit (taken from parent Transaction).",
    }),
    expected_payment_id: Type.String({
      format: 'uuid',
      description: 'The ID of the reconciled Expected Payment, otherwise `null`.',
    }),
    transaction_id: Type.String({
      format: 'uuid',
      description: 'The ID of the parent transaction.',
    }),
  },
  { ref: 'transaction_line_item_create_request' },
)

export type TransactionLineItemCreateRequest = Static<typeof TransactionLineItemCreateRequestSchema>

export const VirtualAccountCreateRequestSchema = Type.Object(
  {
    account_details: Type.Optional(
      Type.Array(AccountDetailCreateRequestSchema, {
        description: 'An array of account detail objects.',
      }),
    ),
    counterparty_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the counterparty that the virtual account belongs to.',
      }),
    ),
    credit_ledger_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of a credit normal ledger account. When money leaves the virtual account, this ledger account will be credited. Must be accompanied by a debit_ledger_account_id if present.',
      }),
    ),
    debit_ledger_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of a debit normal ledger account. When money enters the virtual account, this ledger account will be debited. Must be accompanied by a credit_ledger_account_id if present.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'An optional description for internal use.' }),
    ),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'A user-defined identifier for the virtual account.' }),
        Type.Null(),
      ]),
    ),
    internal_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the internal account that this virtual account is associated with.',
    }),
    ledger_account: Type.Optional(LedgerAccountCreateRequestSchema),
    ledger_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: "The ledger account that you'd like to link to the virtual account.",
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional data represented as key-value pairs. Both the key and value must be strings.',
      }),
    ),
    name: Type.String({ description: 'The name of the virtual account.' }),
    party_address: Type.Optional(AddressRequestSchema),
    routing_details: Type.Optional(
      Type.Array(RoutingDetailCreateRequestSchema, {
        description: 'An array of routing detail objects.',
      }),
    ),
    virtual_account_setting_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the virtual account setting used to allocate this virtual account.',
      }),
    ),
  },
  { ref: 'virtual_account_create_request' },
)

export type VirtualAccountCreateRequest = Static<typeof VirtualAccountCreateRequestSchema>

export const VirtualAccountSettingSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    external_id: Type.Union([
      Type.String({ description: 'A user-defined identifier for the virtual account setting.' }),
      Type.Null(),
    ]),
    id: Type.String({ format: 'uuid' }),
    live_mode: Type.Boolean({
      description:
        'This field will be true if this object exists in the live environment or false if it exists in the test environment.',
    }),
    object: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'virtual_account_setting', additionalProperties: false, minProperties: 6 },
)

export type VirtualAccountSetting = Static<typeof VirtualAccountSettingSchema>

export const VirtualAccountSettingCreateRequestSchema = Type.Object(
  {
    allocation_identifier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The prefix, suffix, or bank-assigned identifier for the virtual account numbers.',
        }),
        Type.Null(),
      ]),
    ),
    allocation_length: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The total length of generated virtual account numbers.' }),
        Type.Null(),
      ]),
    ),
    allocation_range_end: Type.Optional(
      Type.Union([
        Type.String({ description: 'The inclusive end of the virtual account number range.' }),
        Type.Null(),
      ]),
    ),
    allocation_range_start: Type.Optional(
      Type.Union([
        Type.String({ description: 'The inclusive start of the virtual account number range.' }),
        Type.Null(),
      ]),
    ),
    allocation_type: Type.String({
      description: 'The method used to allocate virtual account numbers.',
    }),
    external_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'A user-defined identifier for the virtual account setting.' }),
        Type.Null(),
      ]),
    ),
    generated_allocation_identifier_length: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The length of a generated virtual account setting prefix.' }),
        Type.Null(),
      ]),
    ),
    internal_account_id: Type.String({
      format: 'uuid',
      description: 'The ID of the internal account for the virtual account setting.',
    }),
  },
  { ref: 'virtual_account_setting_create_request' },
)

export type VirtualAccountSettingCreateRequest = Static<
  typeof VirtualAccountSettingCreateRequestSchema
>

export const VirtualAccountUpdateRequestSchema = Type.Object(
  {
    counterparty_id: Type.Optional(Type.String({ format: 'uuid' })),
    ledger_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: "The ledger account that you'd like to link to the virtual account.",
      }),
    ),
    metadata: Type.Optional(Type.Record(Type.String(), Type.String())),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    party_address: Type.Optional(Type.Union([AddressRequestSchema, Type.Null()])),
  },
  { ref: 'virtual_account_update_request' },
)

export type VirtualAccountUpdateRequest = Static<typeof VirtualAccountUpdateRequestSchema>

export const BulkIdParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const BulkNameParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const MetadataQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Record(Type.String(), Type.String())),
)

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
