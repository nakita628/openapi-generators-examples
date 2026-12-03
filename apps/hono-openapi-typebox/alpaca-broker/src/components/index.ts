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

export const ACHRelationshipSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    account_owner_name: Type.String({ minLength: 1, description: 'Name of the account owner' }),
    bank_account_number: Type.Optional(Type.String({ minLength: 1 })),
    bank_account_type: Type.Optional(
      Type.Union([Type.Literal('CHECKING'), Type.Literal('SAVINGS')], {
        description: 'Must be CHECKING or SAVINGS',
      }),
    ),
    bank_routing_number: Type.Optional(Type.String({ minLength: 1 })),
    created_at: Type.String({
      format: 'date-time',
      description: 'Format: 2020-01-01T01:01:01Z',
      examples: ['2021-03-16T18:38:01.942282Z'],
    }),
    id: Type.String({ format: 'uuid', examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    nickname: Type.Optional(Type.String({ minLength: 1 })),
    status: Type.Union([
      Type.Literal('QUEUED'),
      Type.Literal('APPROVED'),
      Type.Literal('REJECTED'),
      Type.Literal('PENDING'),
      Type.Literal('CANCEL_REQUESTED'),
    ]),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Format: 2020-01-01T01:01:01Z',
      examples: ['2021-03-16T18:38:01.942282Z'],
    }),
  },
  { ref: 'ACHRelationship' },
)

export type ACHRelationship = Static<typeof ACHRelationshipSchema>

export const APRTierDetailsSchema = Type.Object(
  {
    as_of: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date on which the total balance was recorded, at the end of the day. YYYY-MM-DD format.\n',
        examples: ['2024-09-27'],
      }),
    ),
    total_accounts: Type.Optional(
      Type.Integer({
        description: 'The total number of accounts assigned this APR tier.',
        examples: [42],
      }),
    ),
    total_balance: Type.Optional(
      Type.String({
        description: 'The total balance of funds in this APR tier.',
        examples: ['10485.76'],
      }),
    ),
  },
  { ref: 'APRTierDetails', description: 'Additional details of the APR tier\n' },
)

export type APRTierDetails = Static<typeof APRTierDetailsSchema>

export const APRTierSchema = Type.Object(
  {
    account_rate_bps: Type.Optional(
      Type.Integer({
        description: 'The annualized account interest rate, in basis points.',
        examples: [450],
      }),
    ),
    correspondent_rate_bps: Type.Optional(
      Type.Integer({
        description: 'The annualized correspondent fee rate, in basis points.',
        examples: [25],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp the APR tier was created, in RFC 3339 format.',
        examples: ['2024-09-16T20:06:32.207729Z'],
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency of the APR tier', examples: ['USD'] }),
    ),
    details: Type.Optional(APRTierDetailsSchema),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The unique identifier of the APR tier',
        examples: ['150df7eb-31e7-46b3-8848-a54ca21ff3bc'],
      }),
    ),
    is_default: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is the default APR tier for its currency. Each currency has at most one default tier. When true, an account that signs the required Alpaca Customer Agreement revision without providing cash_interest may be automatically enrolled in this tier. Do not rely on a default tier for enrollment; always set apr_tier_name explicitly via Create Account or Update Account.\n',
        examples: [false],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The unique name of the APR tier', examples: ['gold'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the last update to the APR tier, in RFC 3339 format.',
        examples: ['2024-09-16T20:06:32.207729Z'],
      }),
    ),
  },
  { ref: 'APRTier' },
)

export type APRTier = Static<typeof APRTierSchema>

export const CommonNTAActivityV2Schema = Type.Object(
  {
    group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Optional group ID which can help grouping together related activities',
      }),
    ),
    system_date: Type.String({
      format: 'date',
      minLength: 1,
      description: 'The date when the activity was booked',
    }),
  },
  {
    ref: 'CommonNTAActivityV2',
    description: 'Shared fields for non-trade (NTA) activity records.',
  },
)

export type CommonNTAActivityV2 = Static<typeof CommonNTAActivityV2Schema>

export const CommonAcatActivityV2Schema = Type.Object(
  {
    external_id: Type.String({ description: 'The ID that DTCC assigned to this transfer' }),
    hold_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'Hold date when the transfers settle',
      }),
    ),
    request_id: Type.String({ format: 'uuid', description: 'The ID for original ACATS request' }),
  },
  { ref: 'CommonAcatActivityV2' },
)

export type CommonAcatActivityV2 = Static<typeof CommonAcatActivityV2Schema>

export const AcatcActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonAcatActivityV2Schema],
  { ref: 'AcatcActivityV2', description: 'Automated customer account transfer service (cash)' },
)

export type AcatcActivityV2 = Static<typeof AcatcActivityV2Schema>

export const AcatsAccountTypeSchema = Type.Union(
  [
    Type.Literal('AGENCY'),
    Type.Literal('BANK_CUSTODY'),
    Type.Literal('BENEFICIARY'),
    Type.Literal('BENEFICIARY_ROTH_IRA'),
    Type.Literal('CORPORATE'),
    Type.Literal('CO_TRUSTEE'),
    Type.Literal('COVERDELL_IRA'),
    Type.Literal('CUSTODIAN_UGMA'),
    Type.Literal('DIRECT_ROLLOVER'),
    Type.Literal('ESTATE'),
    Type.Literal('HSA'),
    Type.Literal('IRA'),
    Type.Literal('JOINT'),
    Type.Literal('MEDICAL_SAVINGS_ACCOUNT'),
    Type.Literal('OTHER'),
    Type.Literal('QUALIFIED_OR_PROFIT_SHARING_OR_PENSION'),
    Type.Literal('ROTH_401K'),
    Type.Literal('ROTH_IRA'),
    Type.Literal('ROTH_SEP'),
    Type.Literal('ROTH_SIMPLE'),
    Type.Literal('ROTH_SOLO_401K'),
    Type.Literal('SARSEP'),
    Type.Literal('SEP_IRA'),
    Type.Literal('SIMPLE_IRA'),
    Type.Literal('SINGLE'),
    Type.Literal('SOLO_401K'),
    Type.Literal('TRUST'),
    Type.Literal('TYPE_401K'),
    Type.Literal('TYPE_403B'),
    Type.Literal('TYPE_457_PLAN'),
    Type.Literal('TYPE_529_PLAN'),
  ],
  { ref: 'AcatsAccountType', description: 'Account type, as represented by DTCC' },
)

export type AcatsAccountType = Static<typeof AcatsAccountTypeSchema>

export const AcatsActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    CommonAcatActivityV2Schema,
    Type.Object({
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'AcatsActivityV2', description: 'Automated customer account transfer service (stock)' },
)

export type AcatsActivityV2 = Static<typeof AcatsActivityV2Schema>

export const AcatsPositionSchema = Type.Union(
  [Type.Literal('LONG'), Type.Literal('SHORT'), Type.Literal('CREDIT'), Type.Literal('DEBIT')],
  {
    ref: 'AcatsPosition',
    description:
      'Position type. `LONG` and `SHORT` apply to security positions; `CREDIT` and `DEBIT` apply to cash positions.',
  },
)

export type AcatsPosition = Static<typeof AcatsPositionSchema>

export const AcatsAssetSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({
        description: 'Positive number indicating the market value of the assets being transferred',
      }),
    ),
    asset_class: Type.Union(
      [Type.Literal('EQUITY'), Type.Literal('CASH'), Type.Literal('OPTION'), Type.Literal('OTHER')],
      { description: 'Asset type' },
    ),
    asset_description: Type.String({
      description: "Description, usually from DTCC's Security Master File",
    }),
    currency_code: Type.Optional(
      Type.String({ description: 'ISO currency code in which amount is denominated' }),
    ),
    cusip: Type.Optional(
      Type.String({
        description:
          'CUSIP security identifier for the asset. Only returned when a CUSIP was provided for this asset at the time the transfer was initiated, in which case it is returned alongside `symbol`.',
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          '**Deprecation notice:**\nUse `symbol` or `cusip` instead. Returned with all assets only for backward compatibility while consumers migrate.\n\nSince: 2026-08-04\nSunset: 2027-02-04\n\n---\n\nISIN for the asset.',
        deprecated: true,
      }),
    ),
    position: AcatsPositionSchema,
    qty: Type.Optional(
      Type.String({
        description: 'Positive number indicating how many shares or units are being transferred',
      }),
    ),
    rejection_message: Type.Optional(
      Type.String({
        description: 'Human readable reason for why an asset is considered ineligible for transfer',
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('NOT_VALIDATED'),
        Type.Literal('REQUESTED'),
        Type.Literal('DELETED'),
        Type.Literal('SETTLED'),
        Type.Literal('REVERSED'),
        Type.Literal('INTERFACE_REJECTED'),
      ],
      { description: 'Status' },
    ),
    symbol: Type.Optional(
      Type.String({
        description:
          'Symbol identifier for the asset. Always returned when a symbol is known for the asset, including when the transfer was initiated with a CUSIP.',
      }),
    ),
  },
  {
    ref: 'AcatsAsset',
    description: 'An asset included in an ACATS transfer.',
    examples: [
      {
        amount: '24223.62',
        asset_class: 'EQUITY',
        asset_description: 'APPLE INC',
        currency_code: 'USD',
        cusip: '037833100',
        position: 'LONG',
        qty: '123',
        status: 'SETTLED',
        symbol: 'AAPL',
      },
    ],
  },
)

export type AcatsAsset = Static<typeof AcatsAssetSchema>

export const AcatsCashBalanceSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({
        description:
          'Amount of cash to be transferred. Can be positive or negative. Use `transfer_all` to transfer the entire balance instead of specifying an amount -- `amount` and `transfer_all: true` are mutually exclusive, and sending both is rejected with HTTP 400.',
      }),
    ),
    currency: Type.Literal('USD', {
      description:
        'Currency of the cash balance. Only `USD` is currently supported; any other value is rejected with HTTP 400. Each currency may appear at most once in the `cash` array.',
    }),
    transfer_all: Type.Optional(
      Type.Boolean({
        description:
          'Set to true to transfer the entire balance of this currency. Must not be combined with `amount`. Setting it to `false` without an `amount` is rejected with HTTP 400.',
      }),
    ),
  },
  {
    ref: 'AcatsCashBalance',
    description: 'Cash balance',
    examples: [{ amount: '10000', currency: 'USD' }],
  },
)

export type AcatsCashBalance = Static<typeof AcatsCashBalanceSchema>

export const AcatsContraAccountDetailsSchema = Type.Object(
  {
    account_number: Type.String({ description: 'Account number at the contra broker' }),
    broker_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 100,
        description:
          'Name of the contra broker (non-functional, used for auditability and display purposes)',
      }),
    ),
    broker_number: Type.String({ description: 'Clearing number of the contra broker' }),
    customer_name: Type.String({ description: 'Name on the account at the contra broker' }),
    customer_tax_id: Type.String({ description: 'Tax ID on the account at the contra broker' }),
  },
  {
    ref: 'AcatsContraAccountDetails',
    description: 'Contra account details',
    examples: [
      {
        account_number: '12345678A',
        broker_number: '1234',
        customer_name: 'John Smith',
        customer_tax_id: '911923333',
      },
    ],
  },
)

export type AcatsContraAccountDetails = Static<typeof AcatsContraAccountDetailsSchema>

export const AcatsContraBrokerTypeSchema = Type.Union(
  [Type.Literal('BANK'), Type.Literal('BROKER')],
  { ref: 'AcatsContraBrokerType', description: 'ACATS participant type' },
)

export type AcatsContraBrokerType = Static<typeof AcatsContraBrokerTypeSchema>

export const AcatsContraBrokerSchema = Type.Object(
  {
    name: Type.String({ description: 'Participant name' }),
    number: Type.String({ description: 'DTCC account number' }),
    type: AcatsContraBrokerTypeSchema,
  },
  {
    ref: 'AcatsContraBroker',
    description:
      'A contra broker or bank participating in ACATS, identified by its DTCC account number.',
  },
)

export type AcatsContraBroker = Static<typeof AcatsContraBrokerSchema>

export const AcatsDtccStatusSchema = Type.Union(
  [
    Type.Literal('REQUEST'),
    Type.Literal('REQUEST_ADJUST'),
    Type.Literal('REQUEST_ADJUST_PAST'),
    Type.Literal('REQUEST_PAST'),
    Type.Literal('REQUEST_REJECT'),
    Type.Literal('REVIEW'),
    Type.Literal('REVIEW_ADJUST_DELIVERER'),
    Type.Literal('REVIEW_ERROR'),
    Type.Literal('REVIEW_ACCELERATE'),
    Type.Literal('REVIEW_ADJUST_RECEIVER_ACCELERATE'),
    Type.Literal('SETTLE_PREP'),
    Type.Literal('SETTLE_CLOSE'),
    Type.Literal('CLOSE_PURGE'),
    Type.Literal('REQUEST_PTR'),
    Type.Literal('MEMO_PURGE_PARTIAL_TRANSFER_REQUEST_RECEIVER'),
    Type.Literal('REJECT'),
    Type.Literal('SYSTEM_REJECTED'),
  ],
  { ref: 'AcatsDtccStatus', description: 'Transfer status as tracked by DTCC' },
)

export type AcatsDtccStatus = Static<typeof AcatsDtccStatusSchema>

export const AcatsDtccTransferTypeSchema = Type.Union(
  [
    Type.Literal('FUL'),
    Type.Literal('FRV'),
    Type.Literal('MFC'),
    Type.Literal('PTD'),
    Type.Literal('PTR'),
    Type.Literal('RCL'),
    Type.Literal('RCR'),
    Type.Literal('PTF'),
  ],
  { ref: 'AcatsDtccTransferType', description: 'ACATS transfer type' },
)

export type AcatsDtccTransferType = Static<typeof AcatsDtccTransferTypeSchema>

export const AcatsEquitySchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'AcatsEquity',
  description:
    'Equity asset requested in a partial transfer. Identify the security with either `cusip` or `symbol` -- provide one, not both. Prefer `cusip` when you have it: it is a stable, unambiguous identifier. Use `symbol` only when a CUSIP is not available, as ticker symbols can change or be reused over time.',
  examples: [{ position: 'LONG', qty: '2', symbol: 'AAPL' }],
})

export type AcatsEquity = Static<typeof AcatsEquitySchema>

export const AcatsErrorSchema = Type.Object(
  { message: Type.String() },
  {
    ref: 'AcatsError',
    description: 'Body for responses with HTTP status codes indicating an error',
    examples: [{ message: 'contra broker number is required' }],
  },
)

export type AcatsError = Static<typeof AcatsErrorSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const FullTransferSchema = Type.Intersect(
  [Type.Object({ type: Type.Literal('FULL') }), Type.Object({}), Type.Object({})],
  {
    ref: 'FullTransfer',
    description:
      'Transfers the entire account. `cash` and `securities.equities`, if sent, must be empty.',
  },
)

export type FullTransfer = Static<typeof FullTransferSchema>

export const AcatsSecuritiesSchema = Type.Object(
  { equities: Type.Optional(Type.Array(AcatsEquitySchema)) },
  { ref: 'AcatsSecurities', description: 'List of securities to transfer' },
)

export type AcatsSecurities = Static<typeof AcatsSecuritiesSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PartialTransferSchema = Type.Object(
  {
    cash: Type.Optional(
      Type.Array(AcatsCashBalanceSchema, { description: 'Cash amounts to transfer.' }),
    ),
    securities: Type.Optional(AcatsSecuritiesSchema),
    type: Type.Literal('PARTIAL'),
  },
  {
    ref: 'PartialTransfer',
    if: Type.Object({}),
    then: Type.Object({
      securities: Type.Object({ equities: Type.Array(Type.Any(), { minItems: 1 }) }),
    }),
    description:
      'Transfers selected assets. Must carry a non-empty `cash` array, a non-empty `securities.equities` array, or both.',
  },
)

export type PartialTransfer = Static<typeof PartialTransferSchema>

export const AcatsInitiateTransferTypeSchema = Type.Union(
  [Type.Literal('FULL'), Type.Literal('PARTIAL')],
  { ref: 'AcatsInitiateTransferType', description: 'Transfer type' },
)

export type AcatsInitiateTransferType = Static<typeof AcatsInitiateTransferTypeSchema>

export const AcatsInitiateTransferDetailsSchema = Type.Union(
  [
    Type.Intersect([FullTransferSchema, Type.Object({ type: Type.Literal('FULL') })]),
    Type.Intersect([PartialTransferSchema, Type.Object({ type: Type.Literal('PARTIAL') })]),
  ],
  {
    ref: 'AcatsInitiateTransferDetails',
    description:
      'Transfer details. The two transfer types are mutually exclusive in what they accept:\n- `FULL`: do not include a non-empty `cash` or `securities.equities` array (the entire account will be transferred). Including either non-empty is rejected with HTTP 400.\n- `PARTIAL`: specify which assets to transfer using the `cash` and/or `securities` objects. At least one of the two must be present and non-empty, otherwise the request is rejected with HTTP 400.\n',
    examples: [
      {
        cash: [{ amount: '10000', currency: 'USD' }],
        securities: {
          equities: [
            { cusip: '037833100', position: 'LONG', qty: '2' },
            { cusip: '78462F103', position: 'SHORT' },
          ],
        },
        type: 'PARTIAL',
      },
    ],
  },
)

export type AcatsInitiateTransferDetails = Static<typeof AcatsInitiateTransferDetailsSchema>

export const AcatsInitiateTransferRequestSchema = Type.Object(
  {
    contra_account_details: AcatsContraAccountDetailsSchema,
    ip_address: Type.String({
      description: 'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
      examples: ['203.0.113.42'],
    }),
    signed_at: Type.String({
      format: 'date-time',
      description:
        'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
      examples: ['2026-04-29T13:00:00Z'],
    }),
    transfer_details: AcatsInitiateTransferDetailsSchema,
    validate_account_number: Type.Optional(
      Type.Boolean({
        description:
          "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
        default: false,
      }),
    ),
  },
  {
    ref: 'AcatsInitiateTransferRequest',
    description: 'Request body for initiating an incoming ACATS transfer.',
    examples: [
      {
        contra_account_details: {
          account_number: 'A00000123',
          broker_number: '0158',
          customer_name: 'Jane Doe',
          customer_tax_id: '123456789',
        },
        ip_address: '203.0.113.42',
        signed_at: '2026-04-29T13:00:00Z',
        transfer_details: {
          cash: [{ amount: '10000', currency: 'USD' }],
          securities: {
            equities: [
              { position: 'LONG', qty: '2', symbol: 'AAPL' },
              { cusip: '123456789', position: 'LONG', qty: '5' },
              { position: 'SHORT', symbol: 'TSLA' },
            ],
          },
          type: 'PARTIAL',
        },
      },
    ],
  },
)

export type AcatsInitiateTransferRequest = Static<typeof AcatsInitiateTransferRequestSchema>

export const AcatsInitiateTransferResponseSchema = Type.Object(
  {
    acats_id: Type.String({
      description: 'The ID of the ACATS transfer that was just initiated',
      examples: ['2c827687-ddd3-4ad9-bee8-0a3cdad35301'],
    }),
  },
  {
    ref: 'AcatsInitiateTransferResponse',
    description: 'Response returned when an ACATS transfer has been accepted for processing.',
  },
)

export type AcatsInitiateTransferResponse = Static<typeof AcatsInitiateTransferResponseSchema>

export const AcatsListAssetsResponseSchema = Type.Array(AcatsAssetSchema, {
  ref: 'AcatsListAssetsResponse',
  description: 'The list of assets associated with an ACATS transfer.',
  examples: [
    [
      {
        asset_class: 'EQUITY',
        asset_description: 'APPLE INC',
        cusip: '037833100',
        position: 'LONG',
        qty: '10',
        status: 'SETTLED',
        symbol: 'AAPL',
      },
      {
        amount: '1250.75',
        asset_class: 'CASH',
        asset_description: 'US DOLLAR',
        currency_code: 'USD',
        position: 'CREDIT',
        status: 'SETTLED',
      },
    ],
  ],
})

export type AcatsListAssetsResponse = Static<typeof AcatsListAssetsResponseSchema>

export const AcatsListContraBrokersResponseSchema = Type.Object(
  { brokers: Type.Optional(Type.Array(AcatsContraBrokerSchema)) },
  {
    ref: 'AcatsListContraBrokersResponse',
    description: 'Response containing the list of valid ACATS contra brokers.',
    examples: [
      {
        brokers: [
          { name: 'Example Brokerage Inc.', number: '0001', type: 'BROKER' },
          { name: 'Example Bank, N.A.', number: '0002', type: 'BANK' },
        ],
      },
    ],
  },
)

export type AcatsListContraBrokersResponse = Static<typeof AcatsListContraBrokersResponseSchema>

export const AcatsPageTokenSchema = Type.String({
  ref: 'AcatsPageToken',
  description:
    'Page token, pass it back unchanged in the `page_token` query parameter to fetch the next or previous page.',
  examples: ['eyJjcmVhdGVkX2F0IjoiMjAyNi0wNC0yOFQxNDozMDowMFoiLCJpZCI6IjAxQUJDIn0='],
})

export type AcatsPageToken = Static<typeof AcatsPageTokenSchema>

export const AcatsTimestampSchema = Type.String({
  ref: 'AcatsTimestamp',
  format: 'date-time',
  description: 'Timestamp in RFC-3339 format with microsecond precision',
  examples: ['2026-01-01T00:00:00Z'],
})

export type AcatsTimestamp = Static<typeof AcatsTimestampSchema>

export const AcatsTransferDirectionSchema = Type.Union(
  [Type.Literal('INCOMING'), Type.Literal('OUTGOING')],
  { ref: 'AcatsTransferDirection', description: 'Transfer direction' },
)

export type AcatsTransferDirection = Static<typeof AcatsTransferDirectionSchema>

export const AcatsRejectionDetailsSchema = Type.Object(
  {
    rejection_message: Type.Optional(
      Type.String({ description: 'Human readable message regarding the reason for the rejection' }),
    ),
    rejection_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('SS_TAX_ID_MISMATCH'),
          Type.Literal('ACCOUNT_TITLE_MISMATCH'),
          Type.Literal('DOCUMENTATION_NEEDED'),
          Type.Literal('ACCOUNT_FLAT'),
          Type.Literal('INVALID_ACCOUNT_NUMBER'),
          Type.Literal('DUPLICATE'),
          Type.Literal('ACCOUNT_IN_DISTRIBUTION_OR_TRANSFER'),
          Type.Literal('CLIENT_RESCINDED'),
          Type.Literal('MISSING_AUTHORIZATION_SIGNATURE'),
          Type.Literal('ACCOUNT_VIOLATES_CREDIT_POLICY_OF_RECEIVING_FIRM'),
          Type.Literal('UNRECOGNIZED_FOR_RESIDUAL_CREDIT_BALANCE'),
          Type.Literal('PARTIAL_TRANSFER_DELIVERER_INITIATED_REJECT'),
          Type.Literal('FAIL_REVERSAL_REJECT'),
          Type.Literal('RECLAIM_REJECT'),
          Type.Literal('MUTUAL_FUND_CLEANUP'),
          Type.Literal('SYSTEM_REJECTED'),
          Type.Literal('INVALID_PARTICIPANT'),
          Type.Literal('ASSOCIATED_RECORD_NOT_PRESENT_OR_INVALID'),
          Type.Literal('MISSED_CUTOFF'),
        ],
        { description: 'Rejection reason, as returned by DTCC' },
      ),
    ),
  },
  {
    ref: 'AcatsRejectionDetails',
    description: 'Why the transfer was rejected, only present on transfers in rejected status',
  },
)

export type AcatsRejectionDetails = Static<typeof AcatsRejectionDetailsSchema>

export const AcatsTransferStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('REJECTED'),
    Type.Literal('SETTLED'),
  ],
  { ref: 'AcatsTransferStatus', description: 'Transfer status as tracked by Alpaca' },
)

export type AcatsTransferStatus = Static<typeof AcatsTransferStatusSchema>

export const AcatsStatusDetailsSchema = Type.Object(
  {
    dtcc_status: Type.Optional(AcatsDtccStatusSchema),
    transfer_status: Type.Optional(AcatsTransferStatusSchema),
  },
  { ref: 'AcatsStatusDetails', description: 'Status details' },
)

export type AcatsStatusDetails = Static<typeof AcatsStatusDetailsSchema>

export const AcatsTransferSchema = Type.Object(
  {
    acats_id: Type.String({ format: 'uuid', description: 'The ID of the ACATS transfer' }),
    account_id: Type.String({
      format: 'uuid',
      description: 'Account ID associated with the ACATS transfer',
    }),
    account_name: Type.Optional(
      Type.String({ description: 'Name on the Alpaca account associated with the transfer' }),
    ),
    account_number: Type.String({ description: 'Account number at Alpaca' }),
    account_type: Type.Optional(AcatsAccountTypeSchema),
    contra_account_number: Type.String({ description: 'Account number at the contra broker' }),
    contra_broker_name: Type.Optional(Type.String({ description: 'Name of the contra broker' })),
    contra_broker_number: Type.String({ description: 'DTCC account number for the contra broker' }),
    contra_broker_type: Type.Optional(AcatsContraBrokerTypeSchema),
    created_at: AcatsTimestampSchema,
    direction: AcatsTransferDirectionSchema,
    ip_address: Type.Optional(
      Type.String({ description: "User's IP address (IPv4 or IPv6) at time of submission" }),
    ),
    original_transfer_identifier: Type.Optional(
      Type.String({ description: 'DTCC transfer identifier for a previous, related transfer' }),
    ),
    rejection_details: Type.Optional(AcatsRejectionDetailsSchema),
    settlement_date: Type.Optional(AcatsTimestampSchema),
    status: AcatsStatusDetailsSchema,
    total_transfer_value: Type.Optional(
      Type.String({
        description:
          'Total transfer value is the sum of the market value of all assets and securities in an ACAT at the time of settlement, plus any cash balance.',
      }),
    ),
    transfer_identifier: Type.Optional(
      Type.String({ description: 'DTCC transfer identifier, also known as the control number' }),
    ),
    transfer_type: AcatsDtccTransferTypeSchema,
  },
  {
    ref: 'AcatsTransfer',
    description: 'An ACATS transfer and its current status.',
    examples: [
      {
        acats_id: '2c827687-ddd3-4ad9-bee8-0a3cdad35301',
        account_id: '9ac16d7d-1f6e-445b-8e51-807e77ba2902',
        account_name: 'John Doe',
        account_number: '12345678',
        account_type: 'SINGLE',
        contra_account_number: 'A00000123',
        contra_broker_name: 'Alpaca Clearing',
        contra_broker_number: '00001234',
        contra_broker_type: 'BANK',
        created_at: '2026-04-21T12:41:03.505862Z',
        direction: 'INCOMING',
        ip_address: '203.0.113.42',
        rejection_details: {
          rejection_message: 'SS# Tax ID Mismatch',
          rejection_reason: 'SS_TAX_ID_MISMATCH',
        },
        status: { dtcc_status: 'REJECT', transfer_status: 'REJECTED' },
        total_transfer_value: '24223.62',
        transfer_identifier: '03251237654321',
        transfer_type: 'FUL',
      },
    ],
  },
)

export type AcatsTransfer = Static<typeof AcatsTransferSchema>

export const AcatsListTransfersResponseSchema = Type.Object(
  {
    page_token_next: Type.Optional(AcatsPageTokenSchema),
    page_token_previous: Type.Optional(AcatsPageTokenSchema),
    pending_transfers: Type.Optional(
      Type.Integer({ description: 'The count of ACATS transfers pending review', examples: [37] }),
    ),
    transfers: Type.Array(AcatsTransferSchema),
  },
  {
    ref: 'AcatsListTransfersResponse',
    description: 'A page of ACATS transfers, with optional pagination tokens.',
    examples: [
      {
        page_token_next: 'eyJjcmVhdGVkX2F0IjoiMjAyNi0wNC0yOFQxNDozMDowMFoiLCJpZCI6IjAxQUJDIn0=',
        pending_transfers: 37,
        transfers: [
          {
            acats_id: '2c827687-ddd3-4ad9-bee8-0a3cdad35301',
            account_id: '9ac16d7d-1f6e-445b-8e51-807e77ba2902',
            account_name: 'John Doe',
            account_number: '12345678',
            account_type: 'SINGLE',
            contra_account_number: 'A00000123',
            contra_broker_name: 'Alpaca Clearing',
            contra_broker_number: '00001234',
            contra_broker_type: 'BANK',
            created_at: '2026-04-21T12:41:03.505862Z',
            direction: 'INCOMING',
            ip_address: '203.0.113.42',
            rejection_details: {
              rejection_message: 'SS# Tax ID Mismatch',
              rejection_reason: 'SS_TAX_ID_MISMATCH',
            },
            status: { dtcc_status: 'REJECT', transfer_status: 'REJECTED' },
            total_transfer_value: '24223.62',
            transfer_identifier: '03251237654321',
            transfer_type: 'FUL',
          },
        ],
      },
    ],
  },
)

export type AcatsListTransfersResponse = Static<typeof AcatsListTransfersResponseSchema>

export const AcatsSortDirectionSchema = Type.Optional(
  Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
    ref: 'AcatsSortDirection',
    description: 'Sort direction for list results.',
    default: 'DESC',
  }),
)

export type AcatsSortDirection = Static<typeof AcatsSortDirectionSchema>

export const AccountTypeSchema = Type.Union(
  [
    Type.Literal('trading'),
    Type.Literal('custodial'),
    Type.Literal('donor_advised'),
    Type.Literal('ira'),
    Type.Literal('trust'),
    Type.Literal('omnibus_non_disclosed'),
    Type.Literal('omnibus_sub'),
    Type.Literal('hsa'),
    Type.Literal('joint'),
  ],
  {
    ref: 'AccountType',
    description: 'The account type returned for the account.',
    examples: ['trading'],
  },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const AgreementTypeSchema = Type.Union(
  [
    Type.Literal('margin_agreement'),
    Type.Literal('account_agreement'),
    Type.Literal('customer_agreement'),
    Type.Literal('crypto_agreement'),
    Type.Literal('options_agreement'),
    Type.Literal('custodian_customer_agreement'),
    Type.Literal('trusted_contact_consent'),
    Type.Literal('master_securities_lending_agreement'),
    Type.Literal('certifications_and_resolutions_statement'),
    Type.Literal('joint_account_agreement'),
    Type.Literal('foreign_markets_addendum'),
  ],
  {
    ref: 'AgreementType',
    description: 'The type of agreement the customer signed.',
    examples: ['customer_agreement'],
  },
)

export type AgreementType = Static<typeof AgreementTypeSchema>

export const AgreementSchema = Type.Object(
  {
    agreement: AgreementTypeSchema,
    ip_address: Type.String({
      format: 'ipv4',
      description: 'The ip_address the signed agreements were sent from by the user.',
      examples: ['185.13.21.99'],
    }),
    revision: Type.Optional(
      Type.String({
        description:
          'The agreement revision.\nThe format is XX.YYYY.MM where XX is an incrementing revision number, YYYY is the year and MM is the month.\nIf the revision is not specified in a POST or PATCH request, the active revision will be used, which will align with the [Alpaca Documents Library](https://alpaca.markets/disclosures).\n',
      }),
    ),
    signed_at: Type.String({
      format: 'date-time',
      description: 'The timestamp the agreement was signed.',
      examples: ['2019-09-11T18:09:33Z'],
    }),
  },
  { ref: 'Agreement' },
)

export type Agreement = Static<typeof AgreementSchema>

export const AccountCashInterestProgramSchema = Type.Object(
  {
    apr_tier_name: Type.Optional(
      Type.String({
        description: 'The unique name of the APR tier for a specific program',
        examples: ['gold'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('PENDING_CHANGE')],
        {
          description:
            'The status of the account within a cash interest program. One of:\n- **ACTIVE**\nThe account is enrolled and eligible for idle cash to be swept at the end of day (EOD).\n- **INACTIVE**\nThe account is not enrolled due to it either not being eligible (e.g. the updated Alpaca Customer Agreement has not been signed), an APR tier needs to be assigned, or they have been unenrolled.\n- **PENDING_CHANGE**\nAn enrollment, APR Tier change, or unenrollment is in progress\n',
          examples: ['ACTIVE'],
        },
      ),
    ),
  },
  { ref: 'AccountCashInterestProgram' },
)

export type AccountCashInterestProgram = Static<typeof AccountCashInterestProgramSchema>

export const AccountCashInterestResponseSchema = Type.Object(
  { USD: Type.Optional(AccountCashInterestProgramSchema) },
  {
    ref: 'AccountCashInterestResponse',
    description: "The configuration and status of the account's USD cash interest program\n",
  },
)

export type AccountCashInterestResponse = Static<typeof AccountCashInterestResponseSchema>

export const StreetAddressSchema = Type.String({
  ref: 'StreetAddress',
  examples: ['20 N San Mateo Dr'],
})

export type StreetAddress = Static<typeof StreetAddressSchema>

export const ContactSchema = Type.Object(
  {
    city: Type.String({ examples: ['San Mateo'] }),
    country: Type.Optional(
      Type.String({
        description:
          'country code in ISO 3166-1 alpha-3 format, representing the country the person/entity resides in.',
        examples: ['USA'],
      }),
    ),
    email_address: Type.String({ format: 'email', examples: ['john.doe@example.com'] }),
    phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Phone number should include the country code, format: "+15555555555"',
          examples: ['+15556667788'],
        }),
        Type.Null(),
      ]),
    ),
    postal_code: Type.Optional(Type.String({ examples: ['94401'] })),
    state: Type.Optional(
      Type.String({
        description:
          "Required if the country or country_of_tax_residence (in the identity model below) is 'USA'.",
        examples: ['CA'],
      }),
    ),
    street_address: Type.Array(StreetAddressSchema, {
      description:
        "The user's street address. If multiple lines in address, pass in as additional array elements. Maximum of 3 objects in array",
    }),
    unit: Type.Optional(
      Type.String({ description: 'The specific apartment number if applicable' }),
    ),
  },
  {
    ref: 'Contact',
    description: 'Contact is the model for the account owner contact information.\n',
  },
)

export type Contact = Static<typeof ContactSchema>

export const AccountStatusSchema = Type.Union(
  [
    Type.Literal('INACTIVE'),
    Type.Literal('PAPER_ONLY'),
    Type.Literal('ONBOARDING'),
    Type.Literal('SUBMITTED'),
    Type.Literal('SUBMISSION_FAILED'),
    Type.Literal('ACTION_REQUIRED'),
    Type.Literal('ACCOUNT_UPDATED'),
    Type.Literal('APPROVAL_PENDING'),
    Type.Literal('APPROVED'),
    Type.Literal('REJECTED'),
    Type.Literal('ACTIVE'),
    Type.Literal('ACCOUNT_CLOSED'),
  ],
  {
    ref: 'AccountStatus',
    description:
      'Designates the current status of this account\n\nPossible Values:\n- **INACTIVE**\nAccount not set to trade given asset.\n- **PAPER_ONLY**\nThe account is limited to paper trading.\n- **ONBOARDING**\nAn application is expected for this user, but has not been submitted yet.\n- **SUBMITTED**\nThe application has been submitted and is being processed.\n- **SUBMISSION_FAILED**\nUsed to display if failure on submission\n- **ACTION_REQUIRED**\nThe application requires manual action.\n- **ACCOUNT_UPDATED**\nUsed to display when Account has been modified by user\n- **APPROVAL_PENDING**\nInitial value. The application approval process is in progress.\n- **APPROVED**\nThe account application has been approved, and waiting to be ACTIVE\n- **REJECTED**\nThe account application is rejected for some reason\n- **ACTIVE**\nThe account is fully active. Trading and funding are processed under this status.\n- **ACCOUNT_CLOSED**\nThe account is closed.\n',
    examples: ['ACTIVE'],
  },
)

export type AccountStatus = Static<typeof AccountStatusSchema>

export const CurrencySchema = Type.String({
  ref: 'Currency',
  description:
    '"USD" // US Dollar\n"JPY" // Japanese Yen\n"EUR" // Euro\n"CAD" // Canadian Dollar\n"GBP" // British Pound Sterling\n"CHF" // Swiss Franc\n"TRY" // Turkish Lira\n"AUD" // Australian Dollar\n"CZK" // Czech Koruna\n"SEK" // Swedish Krona\n"DKK" // Danish Krone\n"SGD" // Singapore Dollar\n"HKD" // Hong Kong Dollar\n"HUF" // Hungarian Forint\n"NZD" // New Zealand Dollar\n"NOK" // Norwegian Krone\n"PLN" // Poland Złoty',
  examples: ['USD'],
})

export type Currency = Static<typeof CurrencySchema>

export const DisclosureContextAnnotationSchema = Type.Object(
  {
    company_city: Type.Optional(
      Type.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    company_compliance_email: Type.Optional(
      Type.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    company_country: Type.Optional(
      Type.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    company_name: Type.Optional(
      Type.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    company_state: Type.Optional(
      Type.String({ description: 'Required if and only if `company_country` is `USA`.' }),
    ),
    company_street_address: Type.Optional(
      Type.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    context_type: Type.Union(
      [
        Type.Literal('CONTROLLED_FIRM'),
        Type.Literal('IMMEDIATE_FAMILY_EXPOSED'),
        Type.Literal('AFFILIATE_FIRM'),
      ],
      {
        description:
          'Specifies the type of disclosure annotation. Valid types are FINRA affiliations, for users affiliated with or employed by a FINRA member firm, a Stock Exchange Member, FINRA, Registered Investment Advisor, or a Municipal Securities Broker/Dealer; Company control relationships, for senior executives, and 10% or greater shareholders, of a publicly traded company; and immediate family members of politically exposed individuals.',
      },
    ),
    family_name: Type.Optional(
      Type.String({
        description: 'Required for immediate family members of politically exposed persons.',
      }),
    ),
    given_name: Type.Optional(
      Type.String({
        description: 'Required for immediate family members of politically exposed persons.',
      }),
    ),
  },
  { ref: 'DisclosureContextAnnotation' },
)

export type DisclosureContextAnnotation = Static<typeof DisclosureContextAnnotationSchema>

export const DisclosuresSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Union([
        Type.Array(DisclosureContextAnnotationSchema, {
          description:
            'Array of annotations describing the rationale for marking `is_control_person`, `is_affiliated_exchange_or_finra`, and/or `immediate_family_exposed` as true',
        }),
        Type.Null(),
      ]),
    ),
    employer_address: Type.Optional(
      Type.String({ description: "The employer's address if the user is employed." }),
    ),
    employer_name: Type.Optional(
      Type.String({ description: 'The name of the employer if the user is employed.' }),
    ),
    employment_position: Type.Optional(
      Type.String({ description: "The user's position if they are employed." }),
    ),
    employment_sector: Type.Optional(
      Type.Union(
        [
          Type.Literal('agriculture'),
          Type.Literal('business_management'),
          Type.Literal('computers_and_it'),
          Type.Literal('construction'),
          Type.Literal('education'),
          Type.Literal('finance'),
          Type.Literal('government'),
          Type.Literal('healthcare'),
          Type.Literal('hospitality'),
          Type.Literal('manufacturing'),
          Type.Literal('marketing'),
          Type.Literal('media'),
          Type.Literal('other'),
          Type.Literal('science'),
          Type.Literal('self_employed'),
          Type.Literal('transportation'),
          Type.Literal('not_employed'),
        ],
        {
          description:
            'The industry sector of employment.\nIf the `employment_status` is `unemployed` or `student`, set this property to `not_employed`.\nIf the `employment_status` is `retired`, set this to `self_employed`.\n',
        },
      ),
    ),
    employment_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('unemployed'),
          Type.Literal('employed'),
          Type.Literal('student'),
          Type.Literal('retired'),
        ],
        { description: 'One of the following: `employed`, `unemployed`, `retired`, or `student`.' },
      ),
    ),
    immediate_family_exposed: Type.Boolean({
      description:
        "If your user's immediate family member (sibling, husband/wife, child, parent) is either politically exposed or holds a control position.",
    }),
    is_affiliated_exchange_or_finra: Type.Boolean({
      description: 'Whether user is affiliated with any exchanges or FINRA.',
    }),
    is_control_person: Type.Boolean({
      description:
        'Whether user holds a controlling position in a publicly traded company, member of the board of directors or has policy making abilities in a publicly traded company.',
    }),
    is_politically_exposed: Type.Boolean({
      description: 'Whether the user is politically exposed.',
    }),
  },
  {
    ref: 'Disclosures',
    description:
      'Disclosures fields denote if the account owner falls under\neach category defined by FINRA rule. The client has to ask\nquestions for the end user and the values should reflect\ntheir answers.\nIf one of the answers is true (yes), the account goes into\nACTION_REQUIRED status.\n',
    examples: [
      {
        immediate_family_exposed: false,
        is_affiliated_exchange_or_finra: false,
        is_control_person: false,
        is_politically_exposed: false,
      },
    ],
  },
)

export type Disclosures = Static<typeof DisclosuresSchema>

export const OwnerDocumentTypeSchema = Type.Union(
  [
    Type.Literal('account_approval_letter'),
    Type.Literal('address_verification'),
    Type.Literal('cip_result'),
    Type.Literal('company_formation'),
    Type.Literal('date_of_birth_verification'),
    Type.Literal('entity_operating_document'),
    Type.Literal('entity_registration'),
    Type.Literal('hio_declaration_form'),
    Type.Literal('identity_verification'),
    Type.Literal('limited_trading_authorization'),
    Type.Literal('pep_declaration_form'),
    Type.Literal('tax_id_verification'),
    Type.Literal('w8ben'),
    Type.Literal('w9'),
  ],
  {
    ref: 'OwnerDocumentType',
    description: 'The type of the owner document',
    examples: ['identity_verification'],
  },
)

export type OwnerDocumentType = Static<typeof OwnerDocumentTypeSchema>

export const OwnerDocumentSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    document_sub_type: Type.Optional(
      Type.String({ description: 'The sub-type of the document. This is a free-form property.' }),
    ),
    document_type: OwnerDocumentTypeSchema,
    id: Type.String({ format: 'uuid' }),
    mime_type: Type.Optional(Type.String()),
  },
  {
    ref: 'OwnerDocument',
    description: 'A document associated with an owner of the account',
    examples: [
      {
        created_at: '2019-09-30T23:55:31.185998Z',
        document_sub_type: 'passport',
        document_type: 'identity_verification',
        id: '0d18ae51-3c94-4511-b209-101e1666416b',
        mime_type: 'image/jpeg',
      },
    ],
  },
)

export type OwnerDocument = Static<typeof OwnerDocumentSchema>

export const AccountDRIPResponseSchema = Type.Object(
  {
    equities_dividend_reinvestments: Type.Boolean({
      description:
        'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
      examples: [true],
    }),
  },
  {
    ref: 'AccountDRIPResponse',
    description:
      "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting.\nThis field is returned only when DRIP was turned on for the account at least once.\n",
    examples: [{ equities_dividend_reinvestments: true }],
  },
)

export type AccountDRIPResponse = Static<typeof AccountDRIPResponseSchema>

export const EnabledAssetClassSchema = Type.Union(
  [Type.Literal('us_equity'), Type.Literal('us_option'), Type.Literal('crypto')],
  {
    ref: 'EnabledAssetClass',
    description:
      "An asset class that can be enabled on a brokerage account, i.e. a value that may appear in an account's `enabled_assets`. This differs from `AssetClass` (which also covers order and asset metadata) by excluding `ipo`, which is not an enable-able asset.",
  },
)

export type EnabledAssetClass = Static<typeof EnabledAssetClassSchema>

export const AccountFPSLItemSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
        description:
          'The status of the account for this FPSL market. One of:\n- **ACTIVE**\nThe account is successfully enrolled for FPSL for this market.\n- **INACTIVE**\nThe account is not enrolled for FPSL for this market due to it either not being eligible, an FPSL tier has not been assigned, or it has been unenrolled.\n',
        examples: ['ACTIVE'],
      }),
    ),
    tier_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The id of the FPSL tier for this market',
        examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
      }),
    ),
  },
  { ref: 'AccountFPSLItem' },
)

export type AccountFPSLItem = Static<typeof AccountFPSLItemSchema>

export const AccountFPSLResponseSchema = Type.Object(
  { US: Type.Optional(AccountFPSLItemSchema) },
  {
    ref: 'AccountFPSLResponse',
    description:
      "The account's Fully Paid Securities Lending (FPSL) configuration.\nThis is only returned for accounts that have FPSL enabled.\n",
  },
)

export type AccountFPSLResponse = Static<typeof AccountFPSLResponseSchema>

export const IdentificationSchema = Type.Object(
  {
    expiry_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The expiry date in "YYYY-MM-DD" format. It must be later than today (UTC) and no earlier than `issued_date`.',
        examples: ['2030-01-01'],
        writeOnly: true,
      }),
    ),
    issued_country: Type.Optional(
      Type.String({
        description:
          'Required on write. [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) code of the issuing country.\n',
        examples: ['GBR'],
        writeOnly: true,
      }),
    ),
    issued_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The issue date in "YYYY-MM-DD" format. It can\'t be later than today (UTC).',
        examples: ['2020-01-01'],
        writeOnly: true,
      }),
    ),
    number: Type.Optional(
      Type.String({
        description:
          'Required on write. The identification number. An `LEI` number is 20 characters long and must pass the ISO 17442 check digits, or the request fails with 422. Lowercase letters are accepted and stored in uppercase.\n',
        examples: ['5493001KJTIIGC8Y1R12'],
        writeOnly: true,
      }),
    ),
    type: Type.String({
      description:
        'The identification type, for example `passport`, `national_id` or `LEI`. `LEI` is uppercase.',
      examples: ['LEI'],
    }),
  },
  {
    ref: 'Identification',
    description:
      'An identity document or identifier of the account owner. Responses return only `type`.',
    examples: [{ issued_country: 'GBR', number: '5493001KJTIIGC8Y1R12', type: 'LEI' }],
  },
)

export type Identification = Static<typeof IdentificationSchema>

export const TaxIdTypeSchema = Type.Union(
  [
    Type.Literal('USA_SSN'),
    Type.Literal('USA_EIN'),
    Type.Literal('USA_ITIN'),
    Type.Literal('USA_TIN'),
    Type.Literal('ABW_PN'),
    Type.Literal('AGO_NIF'),
    Type.Literal('ALB_NIPT'),
    Type.Literal('AND_NRT'),
    Type.Literal('ARE_EID'),
    Type.Literal('ARE_TRN'),
    Type.Literal('ARG_AG_CUIT'),
    Type.Literal('ARG_AR_CUIT'),
    Type.Literal('ARM_SSN'),
    Type.Literal('ARM_TIN'),
    Type.Literal('AUS_ABN'),
    Type.Literal('AUS_TFN'),
    Type.Literal('AUT_UID'),
    Type.Literal('AUT_VNR'),
    Type.Literal('AZE_FIN'),
    Type.Literal('AZE_VOEN'),
    Type.Literal('BEL_BCE'),
    Type.Literal('BEL_NN'),
    Type.Literal('BEN_IFU'),
    Type.Literal('BFA_IFU'),
    Type.Literal('BGD_TIN'),
    Type.Literal('BGR_EGN'),
    Type.Literal('BGR_EIK'),
    Type.Literal('BHR_CPR'),
    Type.Literal('BIH_JMBG'),
    Type.Literal('BLR_ID'),
    Type.Literal('BLR_UNP'),
    Type.Literal('BLZ_TIN'),
    Type.Literal('BOL_NIT'),
    Type.Literal('BRA_CNPJ'),
    Type.Literal('BRA_CPF'),
    Type.Literal('BRB_TIN'),
    Type.Literal('BTN_TPN'),
    Type.Literal('BWA_TIN'),
    Type.Literal('CAN_BN'),
    Type.Literal('CAN_SIN'),
    Type.Literal('CHE_AHV'),
    Type.Literal('CHE_UID'),
    Type.Literal('CHL_RUT'),
    Type.Literal('CHN_RID'),
    Type.Literal('CHN_USCC'),
    Type.Literal('CIV_NCC'),
    Type.Literal('CMR_NIU'),
    Type.Literal('COK_RMD'),
    Type.Literal('COL_CC'),
    Type.Literal('COL_CE'),
    Type.Literal('COL_NIT'),
    Type.Literal('COL_NUIP'),
    Type.Literal('COL_PPT'),
    Type.Literal('CPV_NIF'),
    Type.Literal('CRI_CJ'),
    Type.Literal('CRI_DIMEX'),
    Type.Literal('CRI_NITE'),
    Type.Literal('CRI_PIN'),
    Type.Literal('CUW_CRIB'),
    Type.Literal('CYP_TIC'),
    Type.Literal('CZE_TIN'),
    Type.Literal('DEU_TAX_ID'),
    Type.Literal('DEU_UST_ID'),
    Type.Literal('DNK_CPR'),
    Type.Literal('DNK_CVR'),
    Type.Literal('DOM_CED'),
    Type.Literal('DOM_RNC'),
    Type.Literal('DZA_NIF'),
    Type.Literal('ECU_RUC'),
    Type.Literal('EGY_NID'),
    Type.Literal('EGY_TRN'),
    Type.Literal('ESP_DNI'),
    Type.Literal('ESP_NIE'),
    Type.Literal('ESP_NIF'),
    Type.Literal('EST_IK'),
    Type.Literal('EST_RC'),
    Type.Literal('ETH_TIN'),
    Type.Literal('FIN_HETU'),
    Type.Literal('FIN_YTU'),
    Type.Literal('FJI_TIN'),
    Type.Literal('FRA_SIREN'),
    Type.Literal('FRA_SPI'),
    Type.Literal('GAB_NIF'),
    Type.Literal('GBR_CRN'),
    Type.Literal('GBR_NINO'),
    Type.Literal('GBR_UTR'),
    Type.Literal('GEO_PID'),
    Type.Literal('GEO_TIN'),
    Type.Literal('GHA_TIN'),
    Type.Literal('GRC_AFM'),
    Type.Literal('GTM_NIT'),
    Type.Literal('HKG_BRN'),
    Type.Literal('HKG_HKID'),
    Type.Literal('HND_RTN'),
    Type.Literal('HRV_OIB'),
    Type.Literal('HTI_NIF'),
    Type.Literal('HUN_ENT'),
    Type.Literal('HUN_TIN'),
    Type.Literal('IDN_KTP'),
    Type.Literal('IDN_NWPW'),
    Type.Literal('IND_GSTIN'),
    Type.Literal('IND_PAN'),
    Type.Literal('IRL_CRO'),
    Type.Literal('IRL_PPS'),
    Type.Literal('IRN_NID'),
    Type.Literal('ISL_KT'),
    Type.Literal('ISR_CORP'),
    Type.Literal('ISR_TAX_ID'),
    Type.Literal('ITA_PIVA'),
    Type.Literal('ITA_TAX_ID'),
    Type.Literal('JAM_TRN'),
    Type.Literal('JOR_NID'),
    Type.Literal('JPN_CORP'),
    Type.Literal('JPN_TAX_ID'),
    Type.Literal('KAZ_BIN'),
    Type.Literal('KAZ_IIN'),
    Type.Literal('KEN_KRA_PIN'),
    Type.Literal('KGZ_INN'),
    Type.Literal('KHM_NID'),
    Type.Literal('KOR_BRN'),
    Type.Literal('KOR_RRN'),
    Type.Literal('KWT_CID'),
    Type.Literal('LBN_TIN'),
    Type.Literal('LKA_NIC'),
    Type.Literal('LKA_TIN'),
    Type.Literal('LTU_AK'),
    Type.Literal('LTU_JAK'),
    Type.Literal('LUX_NIN'),
    Type.Literal('LUX_TVA'),
    Type.Literal('LVA_PK'),
    Type.Literal('LVA_REG'),
    Type.Literal('MAC_TIN'),
    Type.Literal('MAR_CIN'),
    Type.Literal('MAR_ICE'),
    Type.Literal('MDA_IDNO'),
    Type.Literal('MDA_IDNP'),
    Type.Literal('MEX_CURP'),
    Type.Literal('MEX_RFC'),
    Type.Literal('MKD_EDB'),
    Type.Literal('MKD_EMBG'),
    Type.Literal('MLI_NIF'),
    Type.Literal('MLT_ID'),
    Type.Literal('MLT_VAT'),
    Type.Literal('MNE_JMBG'),
    Type.Literal('MNE_PIB'),
    Type.Literal('MNG_RD'),
    Type.Literal('MOZ_NUIT'),
    Type.Literal('MUS_NID'),
    Type.Literal('MUS_TAN_ENT'),
    Type.Literal('MUS_TAN_IND'),
    Type.Literal('MWI_TPIN'),
    Type.Literal('MYS_MYKAD'),
    Type.Literal('MYS_ROC'),
    Type.Literal('NAM_TIN'),
    Type.Literal('NGA_NIN'),
    Type.Literal('NGA_TIN'),
    Type.Literal('NIC_RUC'),
    Type.Literal('NLD_BTW'),
    Type.Literal('NLD_KVK'),
    Type.Literal('NLD_OBN'),
    Type.Literal('NLD_TIN'),
    Type.Literal('NOR_FNR'),
    Type.Literal('NOR_ORG'),
    Type.Literal('NPL_PAN'),
    Type.Literal('NZL_IRD'),
    Type.Literal('NZL_NZBN'),
    Type.Literal('OMN_CID'),
    Type.Literal('PAK_NIC'),
    Type.Literal('PAK_NTN'),
    Type.Literal('PAN_RUC'),
    Type.Literal('PER_RUC'),
    Type.Literal('PHL_TIN'),
    Type.Literal('POL_NIP'),
    Type.Literal('POL_PESEL'),
    Type.Literal('PRT_NIF'),
    Type.Literal('PRY_RUC'),
    Type.Literal('QAT_QID'),
    Type.Literal('ROU_CNP'),
    Type.Literal('ROU_CUI'),
    Type.Literal('RUS_INN_ENT'),
    Type.Literal('RUS_INN_IND'),
    Type.Literal('RWA_TIN'),
    Type.Literal('SAU_TIN'),
    Type.Literal('SAU_VAT'),
    Type.Literal('SEN_NINEA'),
    Type.Literal('SGP_ASGD'),
    Type.Literal('SGP_FIN'),
    Type.Literal('SGP_ITR'),
    Type.Literal('SGP_NRIC'),
    Type.Literal('SGP_UEN'),
    Type.Literal('SLV_NIT'),
    Type.Literal('SRB_JMBG'),
    Type.Literal('SRB_PIB'),
    Type.Literal('SVK_ICO'),
    Type.Literal('SVK_TIN'),
    Type.Literal('SVN_DAS'),
    Type.Literal('SVN_MS'),
    Type.Literal('SWE_ORG'),
    Type.Literal('SWE_TAX_ID'),
    Type.Literal('SWZ_TIN'),
    Type.Literal('SXM_CRIB'),
    Type.Literal('SYR_TIN'),
    Type.Literal('THA_NID'),
    Type.Literal('THA_TIN'),
    Type.Literal('TJK_TIN'),
    Type.Literal('TTO_BIR'),
    Type.Literal('TUN_CIN'),
    Type.Literal('TUN_MF'),
    Type.Literal('TUR_TIN'),
    Type.Literal('TWN_GUI'),
    Type.Literal('TWN_NID'),
    Type.Literal('TZA_TIN'),
    Type.Literal('UGA_TIN'),
    Type.Literal('UKR_EDRPOU'),
    Type.Literal('UKR_RNTRC'),
    Type.Literal('URY_CI'),
    Type.Literal('URY_RUT'),
    Type.Literal('UZB_INN'),
    Type.Literal('UZB_PINFL'),
    Type.Literal('VEN_RIF'),
    Type.Literal('VNM_MST_BRN'),
    Type.Literal('VNM_MST_CORP'),
    Type.Literal('VNM_MST_PIN'),
    Type.Literal('WSM_TIN'),
    Type.Literal('XXK_PID'),
    Type.Literal('ZAF_CRN'),
    Type.Literal('ZAF_ID'),
    Type.Literal('ZMB_TPIN'),
    Type.Literal('ZWE_TIN'),
    Type.Literal('NATIONAL_ID'),
    Type.Literal('PASSPORT'),
    Type.Literal('PERMANENT_RESIDENT'),
    Type.Literal('DRIVER_LICENSE'),
    Type.Literal('OTHER_GOV_ID'),
    Type.Literal('NOT_SPECIFIED'),
  ],
  {
    ref: 'TaxIdType',
    description:
      "The type of the tax ID or other government-issued identification number.\n\nEach country-specific type is meant for accounts whose `country_of_tax_residence` is the country it is named after, and some are also meant for that country's associated jurisdictions, such as its territories. For correspondents with strict tax ID validation, the type must match `country_of_tax_residence` and be supported in the account's booking center, so a listed type can still be rejected when the account is validated. The \"for individuals\" and \"for entities\" notes describe who each type is typically issued to, and aren't checked when the account is validated.\n\nPossible values are:\n\n- **USA_SSN**: USA SSN (Social Security Number), for individuals\n- **USA_EIN**: USA EIN (Employer Identification Number), for entities\n- **USA_ITIN**: USA ITIN (Individual Taxpayer Identification Number), for individuals\n- **USA_TIN**: USA TIN (Taxpayer Identification Number), for entities\n- **ABW_PN**: Aruba Persoonsnummer (Aruba TIN), for individuals and entities\n- **AGO_NIF**: Angola NIF (Número de Identificação Fiscal), for individuals and entities\n- **ALB_NIPT**: Albania NIPT (Numri i Identifikimit të Personit të Tatueshëm), for individuals and entities\n- **AND_NRT**: Andorra NRT (Número de Registre Tributari), for individuals and entities\n- **ARE_EID**: UAE Emirates ID, for individuals\n- **ARE_TRN**: UAE TRN (Tax Registration Number), for entities\n- **ARG_AG_CUIT**: Legacy value for an Argentina CUIT. Use `ARG_AR_CUIT` instead.\n- **ARG_AR_CUIT**: Argentina CUIT (Clave Única de Identificación Tributaria), for individuals and entities\n- **ARM_SSN**: Armenia SSN (Social Security Number), for individuals\n- **ARM_TIN**: Armenia TIN (Tax Identification Number), for entities\n- **AUS_ABN**: Australia ABN (Australian business number), for entities\n- **AUS_TFN**: Australia TFN (Tax File Number), for individuals and entities\n- **AUT_UID**: Austria UID-Nummer (VAT Identification Number), for entities\n- **AUT_VNR**: Austria Versicherungsnummer (Social Insurance Number), for individuals\n- **AZE_FIN**: Azerbaijan FIN (Fərdi İdentifikasiya Nömrəsi), for individuals\n- **AZE_VOEN**: Azerbaijan VÖEN (Tax Identification Number), for entities\n- **BEL_BCE**: Belgium BCE/KBO (Enterprise Number), for entities\n- **BEL_NN**: Belgium NN (Numéro National / Rijksregisternummer), for individuals\n- **BEN_IFU**: Benin IFU (Identifiant Fiscal Unique), for individuals and entities\n- **BFA_IFU**: Burkina Faso IFU (Identifiant Financier Unique), for individuals and entities\n- **BGD_TIN**: Bangladesh TIN (Tax Identification Number), for individuals and entities\n- **BGR_EGN**: Bulgaria EGN (Edinen Grazhdanski Nomer), for individuals\n- **BGR_EIK**: Bulgaria EIK/BULSTAT (Entity Identification Code), for entities\n- **BHR_CPR**: Bahrain CPR (Central Population Registry), for individuals\n- **BIH_JMBG**: Bosnia and Herzegovina JMBG (Jedinstveni Matični Broj Građana), for individuals\n- **BLR_ID**: Belarus Personal Identification Number, for individuals\n- **BLR_UNP**: Belarus UNP (Uchyotny Nomer Platelshchika), for entities\n- **BLZ_TIN**: Belize TIN (Tax Identification Number), for individuals and entities\n- **BOL_NIT**: Bolivia NIT (Número de Identificación Tributaria), for individuals and entities\n- **BRA_CNPJ**: Brazil CNPJ (Cadastro Nacional da Pessoa Jurídica), for entities\n- **BRA_CPF**: Brazil CPF (Cadastro de Pessoas Físicas), for individuals\n- **BRB_TIN**: Barbados TIN (Tax Identification Number), for individuals and entities\n- **BTN_TPN**: Bhutan TPN (Taxpayer Number), for individuals and entities\n- **BWA_TIN**: Botswana TIN (Tax Identification Number), for individuals and entities\n- **CAN_BN**: Canada BN (Business Number), for entities\n- **CAN_SIN**: Canada SIN (Social Insurance Number), for individuals\n- **CHE_AHV**: Switzerland AHV/AVS (Social Insurance Number), for individuals\n- **CHE_UID**: Switzerland UID (Unternehmens-Identifikationsnummer), for entities\n- **CHL_RUT**: Chile RUT (Rol Único Tributario), for individuals and entities\n- **CHN_RID**: China Resident Identity Card Number (居民身份证号码), for individuals\n- **CHN_USCC**: China USCC (Unified Social Credit Code / 统一社会信用代码), for entities\n- **CIV_NCC**: Côte d'Ivoire NCC (Numéro de Compte Contribuable), for individuals and entities\n- **CMR_NIU**: Cameroon NIU (Numéro d'Identifiant Unique), for individuals and entities\n- **COK_RMD**: Cook Islands RMD Number (Revenue Management Division), for individuals and entities\n- **COL_CC**: Colombia CC (Cédula de Ciudadanía), for individuals\n- **COL_CE**: Colombia CE (Cédula de Extranjería), for individuals\n- **COL_NIT**: Colombia NIT (Número de Identificación Tributaria), for individuals and entities\n- **COL_NUIP**: Colombia NUIP (Número Único de Identificación Personal), for individuals\n- **COL_PPT**: Colombia PPT (Permiso por Protección Temporal), for individuals\n- **CPV_NIF**: Cabo Verde NIF (Número de Identificação Fiscal), for individuals and entities\n- **CRI_CJ**: Costa Rica Cédula Jurídica (Legal Entity ID), for entities\n- **CRI_DIMEX**: Costa Rica DIMEX (Documento de Identificación Migratorio para Extranjeros), for individuals\n- **CRI_NITE**: Costa Rica NITE (Número de Identificación Tributaria Especial), for individuals and entities\n- **CRI_PIN**: Costa Rica Personal Identification Number (PIN), for individuals\n- **CUW_CRIB**: Curaçao CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **CYP_TIC**: Cyprus TIC (Tax Identification Code), for individuals and entities\n- **CZE_TIN**: Czech Republic TIN (Tax Identification Number), for individuals and entities\n- **DEU_TAX_ID**: Germany Tax ID (Identifikationsnummer), for individuals\n- **DEU_UST_ID**: Germany USt-IdNr (Umsatzsteuer-Identifikationsnummer), for entities\n- **DNK_CPR**: Denmark CPR-nummer (Det Centrale Personregister), for individuals\n- **DNK_CVR**: Denmark CVR-nummer (Det Centrale Virksomhedsregister), for entities\n- **DOM_CED**: Dominican Republic Cédula de Identidad y Electoral, for individuals\n- **DOM_RNC**: Dominican Republic RNC (Registro Nacional del Contribuyente), for entities\n- **DZA_NIF**: Algeria NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **ECU_RUC**: Ecuador RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **EGY_NID**: Egypt National ID Number, for individuals\n- **EGY_TRN**: Egypt Tax Registration Number, for entities\n- **ESP_DNI**: Spain DNI (Documento Nacional de Identidad), for individuals\n- **ESP_NIE**: Spain NIE (Número de Identidad de Extranjero), for individuals\n- **ESP_NIF**: Spain NIF (Número de Identificación Fiscal), for individuals and entities\n- **EST_IK**: Estonia Isikukood (Personal Identification Code), for individuals\n- **EST_RC**: Estonia Registrikood (Registry Code), for entities\n- **ETH_TIN**: Ethiopia TIN (Tax Identification Number), for individuals and entities\n- **FIN_HETU**: Finland HETU (Henkilötunnus), for individuals\n- **FIN_YTU**: Finland Y-tunnus (Business ID), for entities\n- **FJI_TIN**: Fiji TIN (Tax Identification Number), for individuals and entities\n- **FRA_SIREN**: France SIREN (Business tax ID), for entities\n- **FRA_SPI**: France SPI (Reference tax number), for individuals\n- **GAB_NIF**: Gabon NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **GBR_CRN**: UK CRN (Companies House Registration Number), for entities\n- **GBR_NINO**: UK NINO (National Insurance Number), for individuals\n- **GBR_UTR**: UK UTR (Unique Taxpayer Reference), for individuals and entities\n- **GEO_PID**: Georgia Personal Identification Number, for individuals\n- **GEO_TIN**: Georgia TIN (Tax Identification Number), for entities\n- **GHA_TIN**: Ghana TIN (Tax Identification Number), for individuals and entities\n- **GRC_AFM**: Greece AFM (Arithmos Forologikou Mitroou), for individuals and entities\n- **GTM_NIT**: Guatemala NIT (Número de Identificación Tributaria), for individuals and entities\n- **HKG_BRN**: Hong Kong BRN (Business Registration Number), for entities\n- **HKG_HKID**: Hong Kong HKID (Hong Kong Identity Card), for individuals\n- **HND_RTN**: Honduras RTN (Registro Tributario Nacional), for individuals and entities\n- **HRV_OIB**: Croatia OIB (Osobni Identifikacijski Broj), for individuals\n- **HTI_NIF**: Haiti NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **HUN_ENT**: Hungary Adószám (Entity Tax Number), for entities\n- **HUN_TIN**: Hungary TIN (Tax Identification Number), for individuals\n- **IDN_KTP**: Indonesia KTP (Indonesian Identity Card), for individuals\n- **IDN_NWPW**: Indonesia NPWP (Nomor Pokok Wajib Pajak), for individuals and entities. The code is spelled `IDN_NWPW`, not `IDN_NPWP`.\n- **IND_GSTIN**: India GSTIN (Goods and Services Tax Identification Number), for entities\n- **IND_PAN**: India PAN (Permanent Account Number), for individuals\n- **IRL_CRO**: Ireland CRO (Companies Registration Office Number), for entities\n- **IRL_PPS**: Ireland PPS (Personal Public Service Number), for individuals\n- **IRN_NID**: Iran National ID (Kode Melli), for individuals\n- **ISL_KT**: Iceland Kennitala (National Identification Number), for individuals\n- **ISR_CORP**: Israel Company Number (Mispar Chevra), for entities\n- **ISR_TAX_ID**: Israel Tax ID (Teudat Zehut), for individuals\n- **ITA_PIVA**: Italy Partita IVA (VAT Number), for entities\n- **ITA_TAX_ID**: Italy Tax ID (Codice fiscale), for individuals\n- **JAM_TRN**: Jamaica TRN (Taxpayer Registration Number), for individuals and entities\n- **JOR_NID**: Jordan National ID Number, for individuals\n- **JPN_CORP**: Japan Corporate Number (法人番号), for entities\n- **JPN_TAX_ID**: Japan Tax ID (kojin bango), for individuals\n- **KAZ_BIN**: Kazakhstan BIN (Business Identification Number), for entities\n- **KAZ_IIN**: Kazakhstan IIN (Individual Identification Number), for individuals\n- **KEN_KRA_PIN**: Kenya KRA PIN (Kenya Revenue Authority PIN), for individuals and entities\n- **KGZ_INN**: Kyrgyzstan INN (Individual Tax Number), for individuals\n- **KHM_NID**: Cambodia National ID Number, for individuals\n- **KOR_BRN**: South Korea BRN (Business Registration Number), for entities\n- **KOR_RRN**: South Korea RRN (Resident Registration Number), for individuals\n- **KWT_CID**: Kuwait Civil ID Number, for individuals\n- **LBN_TIN**: Lebanon TIN (Tax Identification Number), for individuals and entities\n- **LKA_NIC**: Sri Lanka NIC (National Identity Card), for individuals\n- **LKA_TIN**: Sri Lanka TIN (Tax Identification Number), for entities\n- **LTU_AK**: Lithuania Asmens Kodas (Personal Code), for individuals\n- **LTU_JAK**: Lithuania Juridinio Asmens Kodas (Legal Entity Code), for entities\n- **LUX_NIN**: Luxembourg Matricule (National Identification Number), for individuals\n- **LUX_TVA**: Luxembourg Numéro TVA (VAT Number), for entities\n- **LVA_PK**: Latvia Personas Kods (Personal Code), for individuals\n- **LVA_REG**: Latvia Reģistrācijas Numurs (Registration Number), for entities\n- **MAC_TIN**: Macao Taxpayer Number, for individuals and entities\n- **MAR_CIN**: Morocco CIN (Carte d'Identité Nationale), for individuals\n- **MAR_ICE**: Morocco ICE (Identifiant Commun de l'Entreprise), for entities\n- **MDA_IDNO**: Moldova IDNO (State Identification Number of Entity), for entities\n- **MDA_IDNP**: Moldova IDNP (Personal Identification Number), for individuals\n- **MEX_CURP**: Mexico CURP (Clave Única de Registro de Población), for individuals\n- **MEX_RFC**: Mexico RFC (Registro Federal de Contribuyentes), for individuals and entities\n- **MKD_EDB**: North Macedonia EDB (Unique Tax Number), for entities\n- **MKD_EMBG**: North Macedonia EMBG (Unique Master Citizen Number), for individuals\n- **MLI_NIF**: Mali NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **MLT_ID**: Malta Identity Card Number, for individuals\n- **MLT_VAT**: Malta VAT Number, for entities\n- **MNE_JMBG**: Montenegro Unique Master Citizen Number, for individuals\n- **MNE_PIB**: Montenegro PIB (Tax Identification Number), for entities\n- **MNG_RD**: Mongolia Register Number, for individuals\n- **MOZ_NUIT**: Mozambique NUIT (Tax Identification Number), for individuals and entities\n- **MUS_NID**: Mauritius National Identity Card Number, for individuals\n- **MUS_TAN_ENT**: Mauritius TAN (Entity Tax Account Number), for entities\n- **MUS_TAN_IND**: Mauritius TAN (Individual Tax Account Number), for individuals\n- **MWI_TPIN**: Malawi TPIN (Taxpayer Identification Number), for individuals and entities\n- **MYS_MYKAD**: Malaysia MyKad (National Registration Identity Card), for individuals\n- **MYS_ROC**: Malaysia ROC (Companies Commission Registration Number), for entities\n- **NAM_TIN**: Namibia TIN (Tax Identification Number), for individuals and entities\n- **NGA_NIN**: Nigeria NIN (National Identification Number), for individuals\n- **NGA_TIN**: Nigeria TIN (Tax Identification Number), for entities\n- **NIC_RUC**: Nicaragua RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **NLD_BTW**: Netherlands Btw-identificatienummer (btw-id), for entities\n- **NLD_KVK**: Netherlands KVK (Kamer van Koophandel), for entities\n- **NLD_OBN**: Netherlands Omzetbelastingnummer (ob-nummer), for entities\n- **NLD_TIN**: Netherlands BSN (Burgerservicenummer), for individuals\n- **NOR_FNR**: Norway Fødselsnummer (National Identity Number), for individuals\n- **NOR_ORG**: Norway Organisasjonsnummer (Organisation Number), for entities\n- **NPL_PAN**: Nepal PAN (Permanent Account Number), for individuals and entities\n- **NZL_IRD**: New Zealand IRD Number (Inland Revenue Department), for individuals and entities\n- **NZL_NZBN**: New Zealand NZBN (New Zealand Business Number), for entities\n- **OMN_CID**: Oman Civil ID Number, for individuals\n- **PAK_NIC**: Pakistan NIC (National Identity Card), for individuals\n- **PAK_NTN**: Pakistan NTN (National Tax Number), for individuals and entities\n- **PAN_RUC**: Panama RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PER_RUC**: Peru RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PHL_TIN**: Philippines TIN (Tax Identification Number), for individuals and entities\n- **POL_NIP**: Poland NIP (Numer Identyfikacji Podatkowej), for entities\n- **POL_PESEL**: Poland PESEL (Polish National Identification Number), for individuals\n- **PRT_NIF**: Portugal NIF (Número de Identificação Fiscal), for individuals and entities\n- **PRY_RUC**: Paraguay RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **QAT_QID**: Qatar QID (Qatar Identity Number), for individuals\n- **ROU_CNP**: Romania CNP (Cod Numeric Personal), for individuals\n- **ROU_CUI**: Romania CUI (Cod Unic de Înregistrare), for entities\n- **RUS_INN_ENT**: Russia INN (Entity Tax Number), for entities\n- **RUS_INN_IND**: Russia INN (Individual Tax Number), for individuals\n- **RWA_TIN**: Rwanda TIN (Tax Identification Number), for individuals and entities\n- **SAU_TIN**: Saudi Arabia TIN (Tax Identification Number), for individuals and entities\n- **SAU_VAT**: Saudi Arabia VAT Registration Number, for entities\n- **SEN_NINEA**: Senegal NINEA (Numéro d'Identification Nationale des Entreprises), for entities\n- **SGP_ASGD**: Singapore ASGD, for individuals\n- **SGP_FIN**: Singapore FIN, for individuals\n- **SGP_ITR**: Singapore ITR, for individuals and entities\n- **SGP_NRIC**: Singapore NRIC, for individuals\n- **SGP_UEN**: Singapore UEN (Unique Entity Number), for entities\n- **SLV_NIT**: El Salvador NIT (Número de Identificación Tributaria), for individuals and entities\n- **SRB_JMBG**: Serbia JMBG (Unique Master Citizen Number), for individuals\n- **SRB_PIB**: Serbia PIB (Tax Identification Number), for entities\n- **SVK_ICO**: Slovakia IČO (Identification Number of Organisation), for entities\n- **SVK_TIN**: Slovakia TIN (Tax Identification Number), for individuals\n- **SVN_DAS**: Slovenia Davčna Številka (Tax Number), for individuals and entities\n- **SVN_MS**: Slovenia Matična Številka (Registration Number), for entities\n- **SWE_ORG**: Sweden Organisationsnummer (Organisation Number), for entities\n- **SWE_TAX_ID**: Sweden Tax ID (Personnummer), for individuals\n- **SWZ_TIN**: Eswatini TIN (Tax Identification Number), for individuals and entities\n- **SXM_CRIB**: Sint Maarten CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **SYR_TIN**: Syria TIN (Tax Identification Number), for individuals and entities\n- **THA_NID**: Thailand National ID Card Number (เลขประจำตัวประชาชน), for individuals\n- **THA_TIN**: Thailand Tax ID (เลขประจำตัวผู้เสียภาษี), for entities\n- **TJK_TIN**: Tajikistan TIN (Tax Identification Number), for individuals and entities\n- **TTO_BIR**: Trinidad and Tobago BIR (Board of Inland Revenue File Number), for individuals and entities\n- **TUN_CIN**: Tunisia CIN (Carte d'Identité Nationale), for individuals\n- **TUN_MF**: Tunisia Matricule Fiscal (Tax Identification Number), for entities\n- **TUR_TIN**: Turkey TIN (Tax Identification Number), for individuals and entities\n- **TWN_GUI**: Taiwan GUI (Unified Business Number / 統一編號), for entities\n- **TWN_NID**: Taiwan National ID Number (身分證字號), for individuals\n- **TZA_TIN**: Tanzania TIN (Tax Identification Number), for individuals and entities\n- **UGA_TIN**: Uganda TIN (Tax Identification Number), for individuals and entities\n- **UKR_EDRPOU**: Ukraine EDRPOU (Entity Identification Code), for entities\n- **UKR_RNTRC**: Ukraine RNTRC (Individual Tax Number), for individuals\n- **URY_CI**: Uruguay CI (Cédula de Identidad), for individuals\n- **URY_RUT**: Uruguay RUT (Rol Único Tributario), for entities\n- **UZB_INN**: Uzbekistan INN (Entity Tax Number), for entities\n- **UZB_PINFL**: Uzbekistan PINFL (Personal Identification Number), for individuals\n- **VEN_RIF**: Venezuela RIF (Registro de Información Fiscal), for individuals and entities\n- **VNM_MST_BRN**: Vietnam MST Branch (Mã số thuế đơn vị phụ thuộc), for entities\n- **VNM_MST_CORP**: Vietnam MST Enterprise (Mã số thuế doanh nghiệp), for individuals and entities\n- **VNM_MST_PIN**: Vietnam PIN (Personal identification number / Số định danh cá nhân), for individuals\n- **WSM_TIN**: Samoa TIN (Tax Identification Number), for individuals and entities\n- **XXK_PID**: Kosovo Personal Identification Number, for individuals\n- **ZAF_CRN**: South Africa Company Registration Number, for entities\n- **ZAF_ID**: South African ID Number, for individuals\n- **ZMB_TPIN**: Zambia TPIN (Taxpayer Identification Number), for individuals and entities\n- **ZWE_TIN**: Zimbabwe TIN (Tax Identification Number), for individuals and entities\n- **NATIONAL_ID**: National ID number, if a tax ID number is not available\n- **PASSPORT**: Passport number, if a tax ID number is not available\n- **PERMANENT_RESIDENT**: Permanent resident number, if a tax ID number is not available\n- **DRIVER_LICENSE**: Driver's license number, if a tax ID number is not available\n- **OTHER_GOV_ID**: Other government issued identifier, if a tax ID number is not available\n- **NOT_SPECIFIED**: Other Tax IDs",
    examples: ['USA_SSN'],
  },
)

export type TaxIdType = Static<typeof TaxIdTypeSchema>

export const IdentitySchema = Type.Object(
  {
    annual_income_max: Type.Optional(
      Type.String({
        description: "The upper bound of the user's annual income.",
        examples: ['100000'],
      }),
    ),
    annual_income_min: Type.Optional(
      Type.String({
        description: "The lower bound of the user's annual income.",
        examples: ['50000'],
      }),
    ),
    country_of_birth: Type.Optional(
      Type.String({
        description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
        examples: ['USA'],
      }),
    ),
    country_of_citizenship: Type.Optional(
      Type.String({
        description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
        examples: ['USA'],
      }),
    ),
    country_of_tax_residence: Type.String({
      description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
      examples: ['USA'],
    }),
    date_of_birth: Type.String({
      format: 'date',
      description: 'The date of birth in "YYYY-MM-DD" format.',
      examples: ['1990-01-01'],
    }),
    date_of_departure_from_usa: Type.Optional(
      Type.String({ format: 'date', description: 'Required if `visa_type` = B1 or B2' }),
    ),
    family_name: Type.String({
      description: 'The last name (surname) of the user.',
      examples: ['Doe'],
    }),
    funding_source: Type.Array(
      Type.Union([
        Type.Literal('employment_income'),
        Type.Literal('investments'),
        Type.Literal('inheritance'),
        Type.Literal('business_income'),
        Type.Literal('savings'),
        Type.Literal('family'),
      ]),
      {
        description:
          'Can be one or more of the following: `employment_income`, `investments`, `inheritance`, `business_income`, `savings`, `family`.',
      },
    ),
    given_name: Type.String({
      description: 'The first/given name of the user.',
      examples: ['John'],
    }),
    identifications: Type.Optional(
      Type.Array(IdentificationSchema, {
        description:
          'Identity documents and identifiers other than the tax ID, such as a passport or an LEI. On update, the array replaces every stored identification except the tax ID, which only `tax_id` and `tax_id_type` change.\n\nAccount responses include this field only for natural persons, and each entry has only `type`. Responses also list the tax ID as an entry typed with its tax ID type, for example `USA_SSN`, or `NOT_SPECIFIED` when the type is unknown. Omit that entry on update.\n',
      }),
    ),
    investment_experience_with_options: Type.Optional(
      Type.Union(
        [Type.Literal('none'), Type.Literal('1_to_5_years'), Type.Literal('over_5_years')],
        {
          description: "The user's level of expertise and familiarity with investing in Options.\n",
        },
      ),
    ),
    investment_experience_with_stocks: Type.Optional(
      Type.Union(
        [Type.Literal('none'), Type.Literal('1_to_5_years'), Type.Literal('over_5_years')],
        {
          description:
            "The user's level of expertise and familiarity with investing in US Equities.\n",
        },
      ),
    ),
    investment_objective: Type.Optional(
      Type.Union(
        [
          Type.Literal('generate_income'),
          Type.Literal('preserve_wealth'),
          Type.Literal('market_speculation'),
          Type.Literal('growth'),
          Type.Literal('balance_preserve_wealth_with_growth'),
        ],
        {
          description:
            "The user's investment objective. This field is deprecated. Please use the top level `investment_objective` field.\n",
          deprecated: true,
        },
      ),
    ),
    investment_time_horizon: Type.Optional(
      Type.Union(
        [
          Type.Literal('less_than_1_year'),
          Type.Literal('1_to_2_years'),
          Type.Literal('3_to_5_years'),
          Type.Literal('6_to_10_years'),
          Type.Literal('more_than_10_years'),
        ],
        {
          description:
            'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field is deprecated. Please use the top level `investment_time_horizon` field.\n',
          deprecated: true,
        },
      ),
    ),
    liquid_net_worth_max: Type.Optional(
      Type.String({
        description: "The upper bound of the user's liquid net worth.",
        examples: ['500000'],
      }),
    ),
    liquid_net_worth_min: Type.Optional(
      Type.String({
        description: "The lower bound of the user's liquid net worth.",
        examples: ['100000'],
      }),
    ),
    liquidity_needs: Type.Optional(
      Type.Union(
        [
          Type.Literal('very_important'),
          Type.Literal('important'),
          Type.Literal('somewhat_important'),
          Type.Literal('does_not_matter'),
        ],
        {
          description:
            "The user's ability to quickly and easily convert all or part of their investments in this account to cash without significant loss in value. This field is deprecated. Please use the top level `liquidity_needs` field.\n",
          deprecated: true,
        },
      ),
    ),
    marital_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('SINGLE'),
          Type.Literal('MARRIED'),
          Type.Literal('DIVORCED'),
          Type.Literal('WIDOWED'),
        ],
        { description: 'The marital status of the user.\n' },
      ),
    ),
    middle_name: Type.Optional(Type.String({ description: 'The middle name of the user.' })),
    number_of_dependents: Type.Optional(
      Type.Integer({ description: 'The number of dependents the user has.\n' }),
    ),
    permanent_resident: Type.Optional(
      Type.Boolean({ description: 'Only used to collect permanent residence status in the USA.' }),
    ),
    risk_tolerance: Type.Optional(
      Type.Union(
        [Type.Literal('conservative'), Type.Literal('moderate'), Type.Literal('significant_risk')],
        {
          description:
            "The user's investment risk tolerance. This field is deprecated. Please use the top level `risk_tolerance` field.\n",
          deprecated: true,
        },
      ),
    ),
    tax_id: Type.Optional(
      Type.String({
        description: 'If this is provided, `tax_id_type` is required.',
        examples: ['666-55-4321'],
      }),
    ),
    tax_id_type: Type.Optional(
      Type.Union([TaxIdTypeSchema, Type.Null()], {
        description:
          'Required on write when `tax_id` is set. May be `null` on read when unset or for sparse identity on OmniSub / omnibus-non-disclosed accounts.\n\nAn LEI is not a tax ID: a request with `tax_id_type` set to `LEI`, in any case, fails with 422. Send the LEI in `identifications` and the national tax ID in `tax_id`.\n',
      }),
    ),
    total_net_worth_max: Type.Optional(
      Type.String({
        description: "The upper bound of the user's total net worth.",
        examples: ['1000000'],
      }),
    ),
    total_net_worth_min: Type.Optional(
      Type.String({
        description: "The lower bound of the user's total net worth.",
        examples: ['100000'],
      }),
    ),
    visa_expiration_date: Type.Optional(
      Type.String({ format: 'date', description: 'Required if `visa_type` is set.' }),
    ),
    visa_type: Type.Optional(
      Type.String({
        description: 'Only used to collect visa types for users residing in the USA.',
      }),
    ),
  },
  {
    ref: 'Identity',
    description: "Identity is the model to provide account owner's identity information.\n",
    examples: [
      {
        country_of_birth: 'AUS',
        country_of_citizenship: 'AUS',
        country_of_tax_residence: 'USA',
        date_of_birth: '1990-01-01',
        family_name: 'Doe',
        funding_source: ['employment_income'],
        given_name: 'John',
        tax_id: '666-55-4321',
        tax_id_type: 'USA_SSN',
      },
    ],
  },
)

export type Identity = Static<typeof IdentitySchema>

export const TrustedContactSchema = Type.Union([Type.Any(), Type.Any(), Type.Any()], {
  ref: 'TrustedContact',
  description:
    'This model input is optional. However, the client should make a reasonable effort to obtain the trusted contact information. See [FINRA Notice 17-11](https://www.finra.org/sites/default/files/Regulatory-Notice-17-11.pdf) for more details.\n\nAt least one of the following is required:\n- `email_address`\n- `phone_number`\n- `street_address`\n',
  examples: [{ email_address: 'jane.doe@example.com', family_name: 'Doe', given_name: 'Jane' }],
})

export type TrustedContact = Static<typeof TrustedContactSchema>

export const AccountSchema = Type.Object(
  {
    account_number: Type.Union([
      Type.String({
        description: 'A human-readable account number that can be shown to the end user',
      }),
      Type.Null(),
    ]),
    account_type: Type.Optional(AccountTypeSchema),
    agreements: Type.Optional(Type.Array(AgreementSchema)),
    allow_instant_ach: Type.Optional(
      Type.Boolean({
        description: 'Determines whether the account is enabled for Instant ACH by the partner.',
      }),
    ),
    cash_interest: Type.Optional(AccountCashInterestResponseSchema),
    contact: Type.Optional(ContactSchema),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp (RFC3339) of account creation.',
    }),
    crypto_status: Type.Optional(AccountStatusSchema),
    currency: CurrencySchema,
    disclosures: Type.Optional(DisclosuresSchema),
    documents: Type.Optional(
      Type.Array(OwnerDocumentSchema, {
        description: 'The documents associated with the primary owner of the account',
      }),
    ),
    drip: Type.Optional(AccountDRIPResponseSchema),
    enabled_assets: Type.Optional(
      Type.Array(EnabledAssetClassSchema, {
        description:
          'Assets the user has enabled and is able to trade once status and/or crypto_status are ACTIVE',
      }),
    ),
    fpsl: Type.Optional(AccountFPSLResponseSchema),
    id: Type.String({
      format: 'uuid',
      description: 'UUID that identifies the account for later reference',
    }),
    identity: Type.Optional(IdentitySchema),
    instant_ach_blocked: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
      }),
    ),
    last_equity: Type.String({
      description: 'EOD equity calculation (cash + long market value + short market value)',
    }),
    primary_account_holder_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: "UUID of the account's primary holder when available; otherwise `null`.",
        }),
        Type.Null(),
      ]),
    ),
    status: AccountStatusSchema,
    trusted_contact: Type.Optional(TrustedContactSchema),
  },
  {
    ref: 'Account',
    description:
      'Represents high level account info. Used when returning entire account information would not be useful like the getAllAccounts operation',
    examples: [
      {
        account_number: '9034005019',
        created_at: '2019-09-30T23:55:31.185998Z',
        currency: 'USD',
        id: '0d18ae51-3c94-4511-b209-101e1666416b',
        last_equity: '1500.65',
        primary_account_holder_id: null,
        status: 'APPROVED',
      },
    ],
  },
)

export type Account = Static<typeof AccountSchema>

export const AccountCashInterestEventSchema = Type.Object(
  {
    apr_tier_name_from: Type.Optional(
      Type.String({ description: 'The APR tier name before the change' }),
    ),
    apr_tier_name_to: Type.Optional(
      Type.String({ description: 'The APR tier name after the change' }),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'The currency of the cash interest program that changed.',
        examples: ['USD'],
      }),
    ),
    status_from: Type.Optional(
      Type.String({
        description: 'The cash_interest program status of the account before the change',
      }),
    ),
    status_to: Type.Optional(
      Type.String({
        description: 'The cash_interest program status of the account after the change',
      }),
    ),
  },
  {
    ref: 'AccountCashInterestEvent',
    description:
      "This property is included when the account's cash interest program had changed due to an enrollment, APR tier change, or unenrollment.\nThe from and to status or APR tier name will be included in the event, depending on the change.\n",
  },
)

export type AccountCashInterestEvent = Static<typeof AccountCashInterestEventSchema>

export const AccountCashInterestPatchSchema = Type.Object(
  { USD: Type.Optional(AccountCashInterestProgramSchema) },
  {
    ref: 'AccountCashInterestPatch',
    description:
      "Use this property to change the account's configuration for the USD cash interest program.\nTo enroll the account, specify the apr_tier_name. The status should not be specified on enrollment.\nTo change the APR tier, specify the new apr_tier_name. The status should not be specified on tier changes.\nThe unenroll, set the status to INACTIVE.\nAfter any change, the response will contain a status of PENDING_CHANGE.\nAn event showing the status change to ACTIVE (for enrollment or tier changes) or INACTIVE (for unenrollment) will be generated when the change is complete.\n",
  },
)

export type AccountCashInterestPatch = Static<typeof AccountCashInterestPatchSchema>

export const AccountCashInterestPostSchema = Type.Object(
  { USD: Type.Optional(AccountCashInterestProgramSchema) },
  {
    ref: 'AccountCashInterestPost',
    description:
      "The configuration of the account's USD cash interest program when creating an account.\nIf cash_interest is not provided and the request signs the required Alpaca Customer Agreement revision, the account may be enrolled in a default APR tier automatically. Do not rely on this; provide the cash_interest object with the desired apr_tier_name. The status should not be specified on enrollment.\nThe response will contain a status of PENDING_CHANGE. An event showing the status change to ACTIVE will be generated when the enrollment is complete.\n",
  },
)

export type AccountCashInterestPost = Static<typeof AccountCashInterestPostSchema>

export const AccountConfigurationsSchema = Type.Object(
  {
    disable_overnight_trading: Type.Optional(
      Type.Boolean({ description: 'If true, overnight trading is disabled.' }),
    ),
    fractional_trading: Type.Optional(
      Type.Boolean({
        description: 'If true, account is able to participate in fractional trading',
      }),
    ),
    max_margin_multiplier: Type.Optional(
      Type.String({
        description:
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
      }),
    ),
    max_options_trading_level: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      }),
    ),
    no_shorting: Type.Optional(
      Type.Boolean({ description: 'If true, account becomes long-only mode.' }),
    ),
    ptp_no_exception_entry: Type.Optional(
      Type.Boolean({
        description:
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
      }),
    ),
    suspend_trade: Type.Optional(Type.Boolean({ description: 'If true, new orders are blocked.' })),
    trade_confirm_email: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('none')], {
        description: 'all or none. If none, emails for order fills are not sent.',
      }),
    ),
  },
  {
    ref: 'AccountConfigurations',
    description: 'Represents additional configuration settings for an account',
  },
)

export type AccountConfigurations = Static<typeof AccountConfigurationsSchema>

export const AccountSubTypeSchema = Type.Union(
  [Type.Literal('traditional'), Type.Literal('roth')],
  {
    ref: 'AccountSubType',
    description: 'IRA Account only\n\nPossible values are:\n\n- traditional\n- roth',
    examples: ['traditional'],
  },
)

export type AccountSubType = Static<typeof AccountSubTypeSchema>

export const AccountCreationTypeSchema = Type.Union(
  [
    Type.Literal('trading'),
    Type.Literal('custodial'),
    Type.Literal('donor_advised'),
    Type.Literal('ira'),
  ],
  { ref: 'AccountCreationType', description: 'The account type to create.', examples: ['trading'] },
)

export type AccountCreationType = Static<typeof AccountCreationTypeSchema>

export const BeneficiarySchema = Type.Object(
  {
    date_of_birth: Type.String({
      format: 'date',
      description: 'Date of birth in YYYY-MM-DD format. It cannot be in the future.',
      examples: ['1970-01-01'],
    }),
    family_name: Type.String({
      minLength: 1,
      description: 'Beneficiary family name.',
      examples: ['Doe'],
    }),
    given_name: Type.String({
      minLength: 1,
      description: 'Beneficiary given name.',
      examples: ['Jane'],
    }),
    middle_name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Beneficiary middle name. Omit this field or send null when the beneficiary has no middle name. An empty string is rejected. Account responses always include the field and use null when it is unset.\n',
          examples: ['P'],
        }),
        Type.Null(),
      ]),
    ),
    relationship: Type.Union([Type.Literal('spouse'), Type.Literal('other')], {
      description: 'Relationship of the beneficiary to the account holder.',
      examples: ['spouse'],
    }),
    share_pct: Type.String({
      description:
        'Share of the account allocated to this beneficiary, as a decimal string. The value must be greater than 0 and at most 100, with at most two decimal places.\n',
      examples: ['100'],
    }),
    tax_id: Type.String({
      minLength: 1,
      description:
        'Beneficiary tax identifier. Create and update requests require a USA SSN. Account responses always return the masked value `xxx-xx-xxxx`.\n',
      examples: ['xxx-xx-xxxx'],
    }),
    tax_id_type: Type.Literal('USA_SSN', {
      description: 'Tax identifier type.',
      examples: ['USA_SSN'],
    }),
    type: Type.Union([Type.Literal('primary'), Type.Literal('contingent')], {
      description:
        'Whether this beneficiary is primary or contingent. An account with beneficiaries needs at least one primary beneficiary. The `share_pct` values of all primary beneficiaries must add up to 100, and the `share_pct` values of all contingent beneficiaries, if any, must also add up to 100.\n',
      examples: ['primary'],
    }),
  },
  {
    ref: 'Beneficiary',
    description:
      'Beneficiary of an IRA account. The same shape is used on account create, account update, and account responses.\n',
    examples: [
      {
        date_of_birth: '1970-01-01',
        family_name: 'Doe',
        given_name: 'Jane',
        middle_name: null,
        relationship: 'spouse',
        share_pct: '100',
        tax_id: 'xxx-xx-xxxx',
        tax_id_type: 'USA_SSN',
        type: 'primary',
      },
    ],
  },
)

export type Beneficiary = Static<typeof BeneficiarySchema>

export const W8benDocumentSchema = Type.Object(
  {
    additional_conditions: Type.Optional(
      Type.String({ description: 'Any additional conditions to specify' }),
    ),
    country_citizen: Type.String({ description: 'The country that the applicant is a citizen of' }),
    date: Type.String({ format: 'date', description: 'date signed' }),
    date_of_birth: Type.String({ format: 'date', description: 'date of birth of applicant' }),
    foreign_tax_id: Type.Optional(
      Type.String({ description: "Applicant's tax id in their home country" }),
    ),
    ftin_not_required: Type.Optional(
      Type.Boolean({ description: 'Required if foreign_tax_id and tax_id_ssn are empty.' }),
    ),
    full_name: Type.String({ description: 'Full name of applicant' }),
    income_type: Type.Optional(Type.String({ description: 'Income type of applicant' })),
    ip_address: Type.String({ description: 'IP address of applicant when signed' }),
    mailing_address_city_state: Type.Optional(
      Type.String({ description: 'Mailing city/state of applicant' }),
    ),
    mailing_address_country: Type.Optional(
      Type.String({ description: 'Mailing country for applicant' }),
    ),
    mailing_address_street: Type.Optional(
      Type.String({ description: 'Mailing street address for applicant' }),
    ),
    paragraph_number: Type.Optional(Type.String()),
    percent_rate_withholding: Type.Optional(Type.Integer()),
    permanent_address_city_state: Type.String({ description: 'Permanent city/state of applicant' }),
    permanent_address_country: Type.String({
      description: 'Permanent country of residence of applicant',
    }),
    permanent_address_street: Type.String({ description: 'Permanent street address of applicant' }),
    reference_number: Type.Optional(Type.String()),
    residency: Type.Optional(Type.String({ description: 'Country of residency of applicant' })),
    revision: Type.String({ description: 'Revision of the W8BEN form' }),
    signer_full_name: Type.String({ description: 'Full name of signing user' }),
    tax_id_ssn: Type.Optional(Type.String({ description: 'TaxID/SSN of applicant' })),
    timestamp: Type.String({
      format: 'time',
      description: 'Timestamp when form data was gathered',
    }),
  },
  {
    ref: 'W8benDocument',
    description:
      'Use this property (instead of the content property) to upload W-8 BEN data in JSON format.',
    examples: [
      {
        additional_conditions: 'None',
        country_citizen: 'Australia',
        date: '2021-06-14',
        date_of_birth: '1970-01-01',
        foreign_tax_id: '123 456 789',
        ftin_not_required: false,
        full_name: 'John Doe',
        income_type: 'interest',
        ip_address: '127.0.0.1',
        mailing_address_city_state: 'Adelaide, South Australia',
        mailing_address_country: 'Australia',
        mailing_address_street: '51 Main St',
        paragraph_number: '15',
        percent_rate_withholding: 5,
        permanent_address_city_state: 'Adelaide, South Australia',
        permanent_address_country: 'Australia',
        permanent_address_street: '20 Main St',
        reference_number: 'abc123',
        residency: 'Australia',
        revision: '10-2021',
        signer_full_name: 'Mr. Signing User',
        tax_id_ssn: '123-00-456',
        timestamp: '2021-06-14T09:31:05Z',
      },
    ],
  },
)

export type W8benDocument = Static<typeof W8benDocumentSchema>

export const OwnerDocumentUploadRequestSchema = Type.Object(
  {
    content: Type.String({
      description:
        'The base64 string encoding of the document contents. This property is required unless content_data is provided.',
      examples: ['/9j/Cg=='],
    }),
    content_data: Type.Optional(W8benDocumentSchema),
    document_sub_type: Type.Optional(
      Type.String({
        description: 'The specific type of document, e.g. passport. This is a free-form property.',
        examples: ['passport'],
      }),
    ),
    document_type: OwnerDocumentTypeSchema,
    mime_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('application/pdf'),
          Type.Literal('image/png'),
          Type.Literal('image/jpeg'),
          Type.Literal('application/json'),
        ],
        {
          description:
            'This field is required if content is specified. ENUM: application/pdf, image/png, or image/jpeg. If document_type is w8ben then application/json is also accepted',
          examples: ['image/jpeg'],
        },
      ),
    ),
  },
  {
    ref: 'OwnerDocumentUploadRequest',
    description: 'The request to upload a document for an owner of the account',
    examples: [
      {
        content: '/9j/Cg==',
        document_sub_type: 'passport',
        document_type: 'identity_verification',
        mime_type: 'image/jpeg',
      },
    ],
  },
)

export type OwnerDocumentUploadRequest = Static<typeof OwnerDocumentUploadRequestSchema>

export const AccountDRIPRequestSchema = Type.Object(
  {
    equities_dividend_reinvestments: Type.Optional(
      Type.Boolean({
        description:
          'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'AccountDRIPRequest',
    description:
      "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting. Omit `drip` to keep the current setting.\n\nTo turn DRIP on, the account must have a signed customer agreement at the revision that Alpaca requires. The agreement can already be on the account, or you can send it in `agreements` in the same request. Otherwise the request fails with HTTP 422, and the error message names the required revision.\n\nDRIP enrollment must be available in the environment. While it is not, a request that turns DRIP on is accepted with HTTP 200 and does not enroll the account. The agreement is not checked, and the response has no `drip` object unless the account was enrolled before.\n\nDRIP is not available for `donor_advised`, `trust`, `omnibus_sub`, and `omnibus_non_disclosed` accounts. A request that turns DRIP on for one of these accounts fails with HTTP 422, even while DRIP enrollment is unavailable. A request that turns DRIP off is accepted.\n",
    examples: [{ equities_dividend_reinvestments: true }],
  },
)

export type AccountDRIPRequest = Static<typeof AccountDRIPRequestSchema>

export const AccountFPSLItemPostSchema = Type.Object(
  {
    tier_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The id of the FPSL tier for this market',
        examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
      }),
    ),
  },
  { ref: 'AccountFPSLItemPost' },
)

export type AccountFPSLItemPost = Static<typeof AccountFPSLItemPostSchema>

export const AccountFPSLPostSchema = Type.Object(
  { US: Type.Optional(AccountFPSLItemPostSchema) },
  {
    ref: 'AccountFPSLPost',
    description:
      "The account's Fully Paid Securities Lending (FPSL) configuration.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nCurrently only the US market is supported.\n",
  },
)

export type AccountFPSLPost = Static<typeof AccountFPSLPostSchema>

export const CustodialAccountMinorIdentitySchema = Type.Object(
  {
    country_of_birth: Type.Optional(Type.String()),
    country_of_citizenship: Type.Optional(Type.String()),
    country_of_tax_residence: Type.String(),
    date_of_birth: Type.String({ format: 'date' }),
    email: Type.String({ format: 'email' }),
    family_name: Type.String(),
    given_name: Type.String(),
    state: Type.String(),
    tax_id: Type.Optional(Type.String()),
    tax_id_type: TaxIdTypeSchema,
  },
  {
    ref: 'CustodialAccountMinorIdentity',
    description:
      'Represents Identity information for a minor that an account of type "custodial" is for',
  },
)

export type CustodialAccountMinorIdentity = Static<typeof CustodialAccountMinorIdentitySchema>

export const AccountCreationRequestSchema = Type.Object(
  {
    account_sub_type: Type.Optional(AccountSubTypeSchema),
    account_type: Type.Optional(
      Type.Intersect([AccountCreationTypeSchema], {
        default: 'trading',
        description: 'The account type. Defaults to `trading` when omitted.',
      }),
    ),
    agreements: Type.Optional(
      Type.Array(AgreementSchema, {
        description:
          'Agreements submitted for the account or holder. Required agreement types depend on account type, enabled assets, existing holder agreements, and correspondent configuration. The server validates required coverage.',
      }),
    ),
    allow_instant_ach: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether the account will be enabled for Instant ACH by the partner. Defaults to false if not provided.',
        default: false,
      }),
    ),
    beneficiaries: Type.Optional(
      Type.Array(BeneficiarySchema, {
        description: 'IRA Account only. A user can submit max 6 beneficiaries.',
      }),
    ),
    cash_interest: Type.Optional(AccountCashInterestPostSchema),
    contact: Type.Optional(ContactSchema),
    disclosures: Type.Optional(DisclosuresSchema),
    documents: Type.Optional(Type.Array(OwnerDocumentUploadRequestSchema)),
    drip: Type.Optional(AccountDRIPRequestSchema),
    enabled_assets: Type.Optional(
      Type.Array(EnabledAssetClassSchema, {
        description:
          'Will default to `us_equity`. Alpaca has the ability to update the default value upon request.',
      }),
    ),
    entity_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'UUID of an existing legal entity used as the holder of a donor-advised account. Required for donor-advised accounts.',
      }),
    ),
    fpsl: Type.Optional(AccountFPSLPostSchema),
    identity: Type.Optional(IdentitySchema),
    investment_objective: Type.Optional(
      Type.Union(
        [
          Type.Literal('generate_income'),
          Type.Literal('preserve_wealth'),
          Type.Literal('market_speculation'),
          Type.Literal('growth'),
          Type.Literal('balance_preserve_wealth_with_growth'),
        ],
        {
          description:
            "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
        },
      ),
    ),
    investment_time_horizon: Type.Optional(
      Type.Union(
        [
          Type.Literal('less_than_1_year'),
          Type.Literal('1_to_2_years'),
          Type.Literal('3_to_5_years'),
          Type.Literal('6_to_10_years'),
          Type.Literal('more_than_10_years'),
        ],
        {
          description:
            'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
        },
      ),
    ),
    liquidity_needs: Type.Optional(
      Type.Union(
        [
          Type.Literal('very_important'),
          Type.Literal('important'),
          Type.Literal('somewhat_important'),
          Type.Literal('does_not_matter'),
        ],
        {
          description:
            "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
        },
      ),
    ),
    minor_identity: Type.Optional(CustodialAccountMinorIdentitySchema),
    primary_account_holder_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'UUID of an existing party to use as the primary account holder. Among the documented account types, existing holders are supported for trading and IRA accounts.\n\nWhen provided, omit inline holder fields such as `contact`, `identity`, `disclosures`, and `minor_identity`. The server validates the referenced party, account-type compatibility, eligibility, and required agreements.\n',
      }),
    ),
    risk_tolerance: Type.Optional(
      Type.Union(
        [Type.Literal('conservative'), Type.Literal('moderate'), Type.Literal('significant_risk')],
        {
          description:
            "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
        },
      ),
    ),
    trading_configurations: Type.Optional(AccountConfigurationsSchema),
    trusted_contact: Type.Optional(TrustedContactSchema),
  },
  {
    ref: 'AccountCreationRequest',
    description:
      'Fields accepted when creating an account. Requirements vary by account type, enabled assets, existing holder agreements, and correspondent configuration. The server enforces conditional requirements that are not represented statically in this schema.\n\nAccount-specific requirements:\n- Trading accounts require inline `identity` plus `contact`, or an existing holder through `primary_account_holder_id`. Individual US equity accounts created with inline identity also require `disclosures`.\n- Custodial accounts require `identity` and `minor_identity`. US equity accounts also require `disclosures`.\n- IRA accounts require `account_sub_type`, US equity, and either inline `identity` or an existing holder through `primary_account_holder_id`; they do not support crypto. IRA accounts created with inline identity also require `disclosures`.\n- Donor-advised accounts require `entity_id`.\n',
  },
)

export type AccountCreationRequest = Static<typeof AccountCreationRequestSchema>

export const AccountDocumentTypeSchema = Type.Union(
  [
    Type.Literal('account_application'),
    Type.Literal('account_statement'),
    Type.Literal('crypto_account_statement'),
    Type.Literal('options_application'),
    Type.Literal('tax_statement'),
    Type.Literal('trade_confirmation_json'),
    Type.Literal('trade_confirmation'),
  ],
  {
    ref: 'AccountDocumentType',
    description: 'The type of the account document\n',
    examples: ['account_application'],
  },
)

export type AccountDocumentType = Static<typeof AccountDocumentTypeSchema>

export const AccountDocumentSchema = Type.Object(
  {
    date: Type.String({ format: 'date' }),
    id: Type.String({ format: 'uuid' }),
    name: Type.Optional(Type.String()),
    sub_type: Type.Optional(
      Type.String({ description: 'The sub-type of the document. This is a free-form property.' }),
    ),
    type: AccountDocumentTypeSchema,
  },
  {
    ref: 'AccountDocument',
    description: 'A document associated with an account',
    examples: [
      {
        date: '2019-09-30',
        id: '0d18ae51-3c94-4511-b209-101e1666416b',
        sub_type: '1099-Comp',
        type: 'account_statement',
      },
    ],
  },
)

export type AccountDocument = Static<typeof AccountDocumentSchema>

export const CustodialAccountTypeSchema = Type.Union([Type.Literal('UTMA'), Type.Literal('UGMA')], {
  ref: 'CustodialAccountType',
  description:
    'Represents the type of custodial account based on the state where the beneficiary resides.\nThis value is returned only when the `country_of_tax_residence` is `USA`. For other countries, this property is not included in the response.\n\n**Possible Return Values**\n\n`UTMA` - Indicates that the custodial account is governed by the Uniform Transfers to Minors Act.\n`UGMA` - Indicates that the custodial account is governed by the Uniform Gifts to Minors Act.',
})

export type CustodialAccountType = Static<typeof CustodialAccountTypeSchema>

export const KYCResultTypeSchema = Type.String({
  ref: 'KYCResultType',
  description:
    'A KYC reason identifier used as a property name in `KYCResultTypeSet`. The set is extensible, so integrations must tolerate and preserve unrecognized values.',
  examples: ['IDENTITY_VERIFICATION', 'compromised_document'],
})

export type KYCResultType = Static<typeof KYCResultTypeSchema>

export const KYCResultTypeSetSchema = Type.Union([
  Type.Record(Type.String(), Type.Object({}, { maxProperties: 0 }), {
    ref: 'KYCResultTypeSet',
    propertyNames: KYCResultTypeSchema,
    description:
      'A nullable set of KYC reason identifiers represented as property names with empty object values. See `KYCResults` for documented identifiers and interpretation guidance.',
    examples: [null, {}, { IDENTITY_VERIFICATION: {}, WATCHLIST_HIT: {} }],
  }),
  Type.Null(),
])

export type KYCResultTypeSet = Static<typeof KYCResultTypeSetSchema>

export const KYCResultsSchema = Type.Union([
  Type.Object(
    {
      accept: Type.Optional(KYCResultTypeSetSchema),
      additional_information: Type.Optional(
        Type.String({ description: 'Used to display a custom message.' }),
      ),
      indeterminate: Type.Optional(KYCResultTypeSetSchema),
      reject: Type.Optional(KYCResultTypeSetSchema),
      summary: Type.Optional(
        Type.Union([Type.Literal('pass'), Type.Literal('fail')], {
          description:
            'Either `pass` or `fail`. Used to indicate if KYC has completed and passed or not. This field is used for internal purposes only.',
        }),
      ),
    },
    {
      ref: 'KYCResults',
      description:
        "Holds information about the result of KYC.\n\n`accept`, `indeterminate`, and `reject` are nullable sets represented as objects. Each property name is a KYC reason identifier, and every property value is always an empty object (`{}`) carrying no nested data. For example:\n\n```json\n{\n  \"IDENTITY_VERIFICATION\": {},\n  \"WATCHLIST_HIT\": {}\n}\n```\n\nInterpret each reason together with its enclosing result category and `additional_information`.\n\nDocumented reason identifiers:\n- `IDENTITY_VERIFICATION`: A government-issued identity document is required to verify the account owner's identity.\n- `TAX_IDENTIFICATION`: A tax identification document is required to verify the account owner's tax identification number.\n- `ADDRESS_VERIFICATION`: Additional documentation, such as a government-issued ID or statement, may be required to verify the account owner's residential address.\n- `DATE_OF_BIRTH`: A government-issued identity document is required to verify the account owner's date of birth.\n- `SELFIE_VERIFICATION`: A live selfie of the account owner is required to verify identity.\n- `PEP`: The account owner disclosed politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP`: The account owner disclosed that an immediate family member is politically exposed, and additional information may be required.\n- `CONTROL_PERSON`: Additional company information may be required because the account owner disclosed a control position.\n- `AFFILIATED`: Additional firm information may be required because the account owner disclosed an affiliation with FINRA or an exchange.\n- `VISA_TYPE_OTHER`: The account owner's visa type and expiration date may be required because the submitted visa type was \"other.\"\n- `W8BEN_CORRECTION`: A new W-8BEN with corrected identifying information is required.\n- `COUNTRY_NOT_SUPPORTED`: The account owner's country of tax residence or legal residence is not supported for this account.\n- `WATCHLIST_HIT`: Watchlist screening returned a result that requires further review; no action is needed from the account owner unless separately requested.\n- `OTHER`: See `additional_information` for a custom message describing what is required from the account owner.\n- `OTHER_PARTNER`: See `additional_information` for a custom message intended for the Broker API partner.\n- `CITIZENSHIP_COUNTRY_NOT_SUPPORTED`: The account owner's country of citizenship is not supported for this account.\n- `DIFFERING_COUNTRY`: A submitted identity document was issued by a country different from the account owner's country of tax residence.\n- `WL_PEP_SCREENING`: Watchlist screening returned a result related to possible political exposure.\n- `WL_LEGAL_REGULATORY_WARNING`: Watchlist screening returned a legal or regulatory warning result.\n- `UNDER_MINIMUM_AGE`: The account owner does not meet the minimum age requirement for this account.\n- `PEP_FOREIGN`: The account owner disclosed foreign politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP_FOREIGN`: The account owner disclosed that an immediate family member has foreign politically exposed person status, and additional information may be required.\n- `DISCRETIONARY`: The account is designated for discretionary trading by a registered investment adviser and requires review.\n- `HIO`: Additional information and a declaration form may be required because the account owner disclosed being the head of an international organization.\n- `INTERNAL_CHECK`: A non-specific account-opening check contributed to the KYC outcome; no more specific reason is available.\n- `compromised_document`: The identity document check indicated that the document may be compromised.\n- `data_comparison`: Data extracted from the identity document did not pass comparison checks and requires review.\n- `image_integrity`: A document or selfie image did not pass image-integrity checks and requires review.\n\nThe set of reason identifiers is extensible, so integrations must tolerate and preserve unrecognized values.\n",
    },
  ),
  Type.Null(),
])

export type KYCResults = Static<typeof KYCResultsSchema>

export const AccountExtendedSchema = Type.Object(
  {
    account_name: Type.Optional(Type.String()),
    account_number: Type.Union([Type.String(), Type.Null()]),
    account_sub_type: Type.Optional(AccountSubTypeSchema),
    account_type: AccountTypeSchema,
    agreements: Type.Optional(Type.Array(AgreementSchema)),
    allow_instant_ach: Type.Optional(
      Type.Boolean({
        description: 'Determines whether the account is enabled for Instant ACH by the partner.',
      }),
    ),
    beneficiaries: Type.Optional(Type.Array(BeneficiarySchema)),
    cash_interest: Type.Optional(AccountCashInterestResponseSchema),
    contact: Type.Optional(ContactSchema),
    created_at: Type.String({ format: 'date-time' }),
    crypto_status: Type.Optional(AccountStatusSchema),
    currency: CurrencySchema,
    custodial_account_type: Type.Optional(CustodialAccountTypeSchema),
    disclosures: Type.Optional(DisclosuresSchema),
    documents: Type.Optional(
      Type.Array(OwnerDocumentSchema, {
        description: 'The documents associated with the primary owner of the account',
      }),
    ),
    drip: Type.Optional(AccountDRIPResponseSchema),
    enabled_assets: Type.Optional(Type.Array(EnabledAssetClassSchema)),
    fpsl: Type.Optional(AccountFPSLResponseSchema),
    id: Type.String({ format: 'uuid' }),
    identity: Type.Optional(IdentitySchema),
    instant_ach_blocked: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
      }),
    ),
    investment_objective: Type.Optional(
      Type.Union(
        [
          Type.Literal('generate_income'),
          Type.Literal('preserve_wealth'),
          Type.Literal('market_speculation'),
          Type.Literal('growth'),
          Type.Literal('balance_preserve_wealth_with_growth'),
        ],
        {
          description:
            "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
        },
      ),
    ),
    investment_time_horizon: Type.Optional(
      Type.Union(
        [
          Type.Literal('less_than_1_year'),
          Type.Literal('1_to_2_years'),
          Type.Literal('3_to_5_years'),
          Type.Literal('6_to_10_years'),
          Type.Literal('more_than_10_years'),
        ],
        {
          description:
            'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
        },
      ),
    ),
    kyc_results: Type.Optional(KYCResultsSchema),
    last_equity: Type.String(),
    liquidity_needs: Type.Optional(
      Type.Union(
        [
          Type.Literal('very_important'),
          Type.Literal('important'),
          Type.Literal('somewhat_important'),
          Type.Literal('does_not_matter'),
        ],
        {
          description:
            "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
        },
      ),
    ),
    minor_identity: Type.Optional(CustodialAccountMinorIdentitySchema),
    primary_account_holder_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: "UUID of the account's primary holder when available; otherwise `null`.",
        }),
        Type.Null(),
      ]),
    ),
    risk_tolerance: Type.Optional(
      Type.Union(
        [Type.Literal('conservative'), Type.Literal('moderate'), Type.Literal('significant_risk')],
        {
          description:
            "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
        },
      ),
    ),
    status: AccountStatusSchema,
    trading_configurations: Type.Optional(AccountConfigurationsSchema),
    trusted_contact: Type.Optional(TrustedContactSchema),
    usd: Type.Optional(
      Type.Object(
        { last_equity: Type.Optional(Type.String({ examples: ['123.45'] })) },
        { description: 'values in USD. This is returned for LCT (non-USD) accounts only.' },
      ),
    ),
  },
  {
    ref: 'AccountExtended',
    description:
      'Represents an account with all data available. If your api response is missing some of these fields, there is a good chance you are using a route that returns `Account` instances instead of these.',
    examples: [
      {
        account_number: '601842165',
        account_type: 'trading',
        agreements: [
          {
            agreement: 'margin_agreement',
            ip_address: '127.0.0.1',
            revision: '16.2021.05',
            signed_at: '2022-01-21T21:25:26.579487214Z',
          },
          {
            agreement: 'customer_agreement',
            ip_address: '127.0.0.1',
            revision: '22.2024.08',
            signed_at: '2022-01-21T21:25:26.579487214Z',
          },
        ],
        beneficiaries: [
          {
            date_of_birth: '1970-01-01',
            family_name: 'Smith',
            given_name: 'John',
            middle_name: 'P',
            relationship: 'spouse',
            share_pct: '100',
            tax_id: 'xxx-xx-xxxx',
            tax_id_type: 'USA_SSN',
            type: 'primary',
          },
        ],
        contact: {
          city: 'San Mateo',
          country: 'USA',
          email_address: 'strange_elbakyan_97324509@example.com',
          phone_number: '614-555-0697',
          postal_code: '94401',
          state: 'CA',
          street_address: ['20 N San Mateo Dr'],
        },
        created_at: '2022-01-21T21:25:26.583576Z',
        crypto_status: 'INACTIVE',
        currency: 'USD',
        disclosures: {
          immediate_family_exposed: false,
          is_affiliated_exchange_or_finra: false,
          is_control_person: false,
          is_discretionary: false,
          is_politically_exposed: false,
        },
        documents: [
          {
            content: 'https://example.com/documents/identity-verification.jpg',
            created_at: '2022-01-21T21:25:28.184231Z',
            document_sub_type: 'passport',
            document_type: 'identity_verification',
            id: 'd5af1585-6c60-494d-9ea5-c5df62704229',
          },
        ],
        id: '3dcb795c-3ccc-402a-abb9-07e26a1b1326',
        identity: {
          country_of_birth: 'USA',
          country_of_citizenship: 'USA',
          country_of_tax_residence: 'USA',
          date_of_birth: '1970-01-01',
          family_name: 'Elbakyan',
          funding_source: ['employment_income'],
          given_name: 'Strange',
          tax_id_type: 'USA_SSN',
        },
        last_equity: '40645.13',
        primary_account_holder_id: null,
        status: 'ACTIVE',
        trusted_contact: {
          email_address: 'strange_elbakyan_97324509@example.com',
          family_name: 'Doe',
          given_name: 'Jane',
        },
      },
    ],
  },
)

export type AccountExtended = Static<typeof AccountExtendedSchema>

export const AccountFPSLEventSchema = Type.Object(
  {
    US: Type.Optional(
      Type.Object({
        status_from: Type.Optional(
          Type.String({ description: 'The FPSL program status of the account before the change' }),
        ),
        status_to: Type.Optional(
          Type.String({ description: 'The FPSL program status of the account after the change' }),
        ),
        tier_from: Type.Optional(Type.String({ description: 'The tier id before the change' })),
        tier_to: Type.Optional(Type.String({ description: 'The tier id after the change' })),
      }),
    ),
  },
  {
    ref: 'AccountFPSLEvent',
    description:
      "This property is included when the account's FPSL information had changed due to an enrollment, tier change, or unenrollment.\nThe from and to status or tier id will be included in the event, depending on the change.\n",
  },
)

export type AccountFPSLEvent = Static<typeof AccountFPSLEventSchema>

export const AccountFPSLPatchSchema = Type.Object(
  { US: Type.Optional(AccountFPSLItemSchema) },
  {
    ref: 'AccountFPSLPatch',
    description:
      "The account's Fully Paid Securities Lending (FPSL) configuration.\nUse this property to change the account's configuration for the FPSL program.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nTo change the tier, specify the new tier_id. The status should not be specified on tier changes.\nTo unenroll, set the status to INACTIVE.\nTo re-enroll the account, set the status to ACTIVE. You can also specify the tier_id in case you want to change it.\nCurrently only US market is supported.\n",
  },
)

export type AccountFPSLPatch = Static<typeof AccountFPSLPatchSchema>

export const AccountLimitSchema = Type.Object(
  {
    account_no: Type.String(),
    amount_available: Type.String(),
    amount_in_use: Type.String(),
    amount_limit: Type.String(),
  },
  { ref: 'AccountLimit' },
)

export type AccountLimit = Static<typeof AccountLimitSchema>

export const RestrictToLiquidationReasonsSchema = Type.Object(
  {
    ach_return: Type.Optional(
      Type.Boolean({ description: 'Set when an incoming ACH transfer gets rejected' }),
    ),
    position_to_equity_ratio: Type.Optional(
      Type.Boolean({
        description: 'Set when the position to equity ration exceeds the maximum limit',
      }),
    ),
    unspecified: Type.Optional(Type.Boolean({ description: 'Default value for unknown reason' })),
  },
  {
    ref: 'RestrictToLiquidationReasons',
    description: 'Reasons why the liquidation only flag was set',
  },
)

export type RestrictToLiquidationReasons = Static<typeof RestrictToLiquidationReasonsSchema>

export const AdminConfigurationsEventSchema = Type.Object(
  {
    acct_daily_transfer_limit: Type.Optional(
      Type.Object(
        {
          from: Type.Optional(
            Type.String({ description: 'Old value of the daily transfer limit' }),
          ),
          to: Type.Optional(Type.String({ description: 'New value of the daily transfer limit' })),
        },
        { description: 'The correspondent level daily transfer limit override was changed' },
      ),
    ),
    allow_instant_ach: Type.Optional(
      Type.Boolean({ description: 'If true, the account is allowed to perform instant ACH' }),
    ),
    disable_algodash_access: Type.Optional(
      Type.Boolean({ description: 'If true, the account is allowed to access algo dash' }),
    ),
    disable_api_key: Type.Optional(
      Type.Boolean({ description: "If true, the account's API key will be disabled" }),
    ),
    disable_crypto: Type.Optional(
      Type.Boolean({ description: 'If true, the account is not allowed to trade cryptos' }),
    ),
    disable_day_trading: Type.Optional(
      Type.Boolean({
        description:
          'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
      }),
    ),
    disable_fractional: Type.Optional(
      Type.Boolean({
        description: 'If true, the account cannot create orders for fractional share positions',
      }),
    ),
    disable_shorting: Type.Optional(
      Type.Boolean({
        description: 'If true the account is not allowed to create short position orders',
      }),
    ),
    incoming_transfers_blocked: Type.Optional(
      Type.Boolean({ description: 'If true, incoming transfers to this account are rejected' }),
    ),
    max_margin_multiplier: Type.Optional(
      Type.Object(
        {
          from: Type.Optional(Type.String({ description: 'Old value of margin multiplier' })),
          to: Type.Optional(Type.String({ description: 'New value of margin multiplier' })),
        },
        { description: 'Max margin multiplier was changed by admin to this value' },
      ),
    ),
    max_options_trading_level: Type.Optional(
      Type.Object(
        {
          from: Type.Optional(
            Type.String({ description: 'Old value of max options trading level' }),
          ),
          to: Type.Optional(Type.String({ description: 'New value of max options trading level' })),
        },
        {
          description:
            'Max options trading level was changed by admin to this value. It can be 0, 1, 2, or 3.',
        },
      ),
    ),
    outgoing_transfers_blocked: Type.Optional(
      Type.Boolean({ description: 'If true, outgoing transfers from this account are rejected' }),
    ),
    restrict_to_liquidation_reasons: Type.Optional(RestrictToLiquidationReasonsSchema),
  },
  {
    ref: 'AdminConfigurationsEvent',
    description:
      'Represents a change to admin configurations, as broadcast over the **events** streaming API. Only fields whose value changed are included; unrelated update events will not include a flag that did not change.\n\nDepending on the type of the Admin Configuration, the sent event will behave differently. For bool flags we are only sending the new value.\n\nFor example, the following payload means that the disable_shorting flag was set to true:\n\n```\n{\n  "disable_shorting": true\n}\n```\n\nFor other data types, we are embedding the old and new values into the payload. For example changing the max_margin_multiplier from 4 to 1 will yield this payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": 4,\n    "to": 1\n  }\n}\n```\n\nIntroducing an override value from the default will yield a null value as `from`. For example restricting the max_margin_multiplier to 1 from default will yield the following payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": null,\n    "to": 1\n  }\n}\n```',
  },
)

export type AdminConfigurationsEvent = Static<typeof AdminConfigurationsEventSchema>

export const OptionsApprovalEventSchema = Type.Object(
  {
    approved_level_from: Type.Optional(
      Type.Integer({ description: 'The approved options level before the change' }),
    ),
    approved_level_to: Type.Optional(
      Type.Integer({ description: 'The approved options level after the change' }),
    ),
  },
  {
    ref: 'OptionsApprovalEvent',
    description: "This property is included when the account's approved options level changes.\n",
  },
)

export type OptionsApprovalEvent = Static<typeof OptionsApprovalEventSchema>

export const AccountStatusEventSchema = Type.Object(
  {
    account_blocked: Type.Optional(
      Type.Boolean({
        description: 'If true the account was blocked, if false, the account got unblocked',
      }),
    ),
    account_id: Type.String({
      minLength: 1,
      description: 'The unique identifier of the account that was changed',
    }),
    account_number: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The account number of the account that was changed',
      }),
    ),
    admin_configurations: Type.Optional(AdminConfigurationsEventSchema),
    at: Type.String({ minLength: 1, description: 'timestamp of event' }),
    cash_interest: Type.Optional(AccountCashInterestEventSchema),
    crypto_status_from: Type.Optional(
      Type.String({ description: 'account crypto_status changed from' }),
    ),
    crypto_status_to: Type.Optional(
      Type.String({ description: 'account crypto_status changed to' }),
    ),
    event_id: Type.Optional(
      Type.Integer({
        description:
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
      }),
    ),
    event_ulid: Type.String({
      description: 'lexically sortable, monotonically increasing character array',
    }),
    fpsl: Type.Optional(AccountFPSLEventSchema),
    kyc_results: Type.Optional(KYCResultsSchema),
    options: Type.Optional(OptionsApprovalEventSchema),
    reason: Type.Optional(Type.String({ minLength: 1, deprecated: true })),
    status_from: Type.Optional(
      Type.String({ description: 'The account status before the change', examples: ['APPROVED'] }),
    ),
    status_to: Type.Optional(
      Type.String({ description: 'The account status after the change', examples: ['ACTIVE'] }),
    ),
    trading_blocked: Type.Optional(
      Type.Boolean({
        description:
          'If true the account cannot trade going forward, if false, the ban has been lifted',
      }),
    ),
  },
  {
    ref: 'AccountStatusEvent',
    description:
      'Represents a change to certain account properties, sent over the events streaming API.\n',
    examples: [
      {
        account_id: '4db36989-6565-4011-9126-39fe6b3d9bf6',
        at: '2021-06-14T09:59:15.232782Z',
        event_id: 122039,
        event_ulid: '01F84ZC0H0Q1QN7XPNWX44HF5J',
        status_from: '',
        status_to: 'APPROVED',
      },
    ],
  },
)

export type AccountStatusEvent = Static<typeof AccountStatusEventSchema>

export const USDAccountTradingLimitSchema = Type.Object(
  {
    available: Type.Optional(
      Type.String({ description: 'The remaining net buying limit that can be used for trading.' }),
    ),
    daily_net_limit: Type.Optional(
      Type.String({
        description:
          'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
      }),
    ),
    held: Type.Optional(
      Type.String({ description: 'The limit that is currently being held for open orders' }),
    ),
    used: Type.Optional(
      Type.String({
        description:
          'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
      }),
    ),
  },
  { ref: 'USDAccountTradingLimit' },
)

export type USDAccountTradingLimit = Static<typeof USDAccountTradingLimitSchema>

export const AccountTradingLimitSchema = Type.Object(
  {
    available: Type.Optional(
      Type.String({ description: 'The remaining net buying limit that can be used for trading.' }),
    ),
    daily_net_limit: Type.Optional(
      Type.String({
        description:
          'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
      }),
    ),
    held: Type.Optional(
      Type.String({ description: 'The limit that is currently being held for open orders' }),
    ),
    swap_rate: Type.Optional(
      Type.String({
        description: 'The swap rate is applicable for Local Currency Trading (LCT) accounts',
      }),
    ),
    usd: Type.Optional(USDAccountTradingLimitSchema),
    used: Type.Optional(
      Type.String({
        description:
          'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
      }),
    ),
  },
  { ref: 'AccountTradingLimit' },
)

export type AccountTradingLimit = Static<typeof AccountTradingLimitSchema>

export const AccountUpdateRequestSchema = Type.Object(
  {
    agreements: Type.Optional(
      Type.Array(AgreementSchema, {
        description:
          'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
      }),
    ),
    allow_instant_ach: Type.Optional(
      Type.Boolean({
        description:
          'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
      }),
    ),
    beneficiaries: Type.Optional(Type.Array(BeneficiarySchema)),
    cash_interest: Type.Optional(AccountCashInterestPatchSchema),
    contact: Type.Optional(ContactSchema),
    disclosures: Type.Optional(DisclosuresSchema),
    drip: Type.Optional(AccountDRIPRequestSchema),
    enabled_assets: Type.Optional(
      Type.Array(EnabledAssetClassSchema, {
        description:
          'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
      }),
    ),
    fpsl: Type.Optional(AccountFPSLPatchSchema),
    identity: Type.Optional(IdentitySchema),
    primary_account_holder_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
      }),
    ),
    trusted_contact: Type.Optional(TrustedContactSchema),
  },
  {
    ref: 'AccountUpdateRequest',
    examples: [
      {
        beneficiaries: [
          {
            date_of_birth: '1970-01-01',
            family_name: 'Smith',
            given_name: 'John',
            middle_name: 'P',
            relationship: 'spouse',
            share_pct: '100',
            tax_id: '666-55-1234',
            tax_id_type: 'USA_SSN',
            type: 'primary',
          },
        ],
        contact: {
          city: 'San Mateo',
          country: 'USA',
          email_address: 'john.doe@example.com',
          phone_number: '+15556667788',
          postal_code: '94401',
          state: 'CA',
          street_address: ['20 N San Mateo Dr'],
        },
        disclosures: {
          immediate_family_exposed: false,
          is_affiliated_exchange_or_finra: false,
          is_control_person: false,
          is_politically_exposed: false,
        },
        enabled_assets: ['us_equity', 'crypto'],
        identity: {
          country_of_birth: 'AUS',
          country_of_citizenship: 'AUS',
          country_of_tax_residence: 'USA',
          date_of_birth: '1990-01-01',
          family_name: 'Doe',
          funding_source: ['employment_income'],
          given_name: 'John',
          tax_id: '666-55-4321',
          tax_id_type: 'USA_SSN',
        },
        trusted_contact: {
          email_address: 'jane.doe@example.com',
          family_name: 'Doe',
          given_name: 'Jane',
        },
      },
    ],
  },
)

export type AccountUpdateRequest = Static<typeof AccountUpdateRequestSchema>

export const ActivityTypeSchema = Type.Union(
  [
    Type.Literal('FILL'),
    Type.Literal('ACATC'),
    Type.Literal('ACATS'),
    Type.Literal('ALLOC'),
    Type.Literal('CFEE'),
    Type.Literal('CGD'),
    Type.Literal('CIL'),
    Type.Literal('CORR'),
    Type.Literal('CSD'),
    Type.Literal('CSR'),
    Type.Literal('CSW'),
    Type.Literal('DIV'),
    Type.Literal('DIVCGL'),
    Type.Literal('DIVCGS'),
    Type.Literal('DIVFEE'),
    Type.Literal('DIVFT'),
    Type.Literal('DIVNRA'),
    Type.Literal('DIVROC'),
    Type.Literal('DIVTW'),
    Type.Literal('DIVTXEX'),
    Type.Literal('DIVWH'),
    Type.Literal('DTCS'),
    Type.Literal('DVF'),
    Type.Literal('ECEXP'),
    Type.Literal('EXTRD'),
    Type.Literal('FEE'),
    Type.Literal('FIMAT'),
    Type.Literal('FXCNV'),
    Type.Literal('FXTRD'),
    Type.Literal('INT'),
    Type.Literal('INTNRA'),
    Type.Literal('INTTW'),
    Type.Literal('INVPNL'),
    Type.Literal('JNL'),
    Type.Literal('JNLC'),
    Type.Literal('JNLS'),
    Type.Literal('MA'),
    Type.Literal('MEM'),
    Type.Literal('NC'),
    Type.Literal('OPASN'),
    Type.Literal('OPCA'),
    Type.Literal('OPCSH'),
    Type.Literal('OPEXC'),
    Type.Literal('OPEXP'),
    Type.Literal('OPTRD'),
    Type.Literal('PTC'),
    Type.Literal('PTR'),
    Type.Literal('REO'),
    Type.Literal('REORG'),
    Type.Literal('SC'),
    Type.Literal('SEG'),
    Type.Literal('SPIN'),
    Type.Literal('SPLIT'),
    Type.Literal('SSO'),
    Type.Literal('SSP'),
    Type.Literal('SUB'),
    Type.Literal('VOF'),
    Type.Literal('WH'),
    Type.Literal('FOPT'),
    Type.Literal('OCT'),
  ],
  {
    ref: 'ActivityType',
    description:
      'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits `ECJL`, crypto-deposit `JNLC`, and `SWP`.\n\n`TRANS` and `MISC` are filter aliases. They are not returned as `activity_type`.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type `FILL`.\n\n- **FILL**\n  Order Fills (Partial/Full)\n- **ACATC**\n  ACATS IN/OUT (Cash)\n- **ACATS**\n  ACATS IN/OUT (Securities)\n- **ALLOC**\n  Allocation\n- **CFEE**\n  Crypto fee\n- **CGD**\n  Capital Gains Distribution\n- **CIL**\n  Cash in Lieu of Stock\n- **CORR**\n  Correction\n- **CSD**\n  Cash deposit (+), including returned withdrawals\n- **CSR**\n  Cash receipt (-)\n- **CSW**\n  Cash withdrawal (-), including returned deposits\n- **DIV**\n  Dividend\n- **DIVCGL**\n  Dividend (Capital Gains Long Term)\n- **DIVCGS**\n  Dividend (Capital Gains Short Term)\n- **DIVFEE**\n  Dividend fee\n- **DIVFT**\n  Dividend adjusted (Foreign Tax Withheld)\n- **DIVNRA**\n  Dividend Adjusted (NRA Withheld)\n- **DIVROC**\n  Dividend Return of Capital\n- **DIVTW**\n  Dividend adjusted (Tefra Withheld)\n- **DIVTXEX**\n  Dividend (Tax Exempt)\n- **DIVWH**\n  Dividend withholding\n- **DTCS**\n  DTC security settlement\n- **DVF**\n  DVP flip\n- **ECEXP**\n  Event contract expiration\n- **EXTRD**\n  External trade\n- **FEE**\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n- **FIMAT**\n  Fixed income maturity\n- **FXCNV**\n  FX conversion\n- **FXTRD**\n  FX trade\n- **INT**\n  Interest (Credit/Margin)\n- **INTNRA**\n  Interest adjusted (NRA Withheld)\n- **INTTW**\n  Interest adjusted (Tefra Withheld)\n- **INVPNL**\n  Inventory profit and loss\n- **JNL**\n  Journal entry\n- **JNLC**\n  Journal Entry (Cash)\n- **JNLS**\n  Journal Entry (Stock)\n- **MA**\n  Merger/Acquisition\n- **MEM**\n  Memopost\n- **NC**\n  Name change\n- **OPASN**\n   Option Assignment\n- **OPCA**\n  Option Corporate Action\n- **OPCSH**\n   Option cash deliverable for non-standard contracts\n- **OPEXC**\n  Option Exercise\n- **OPEXP**\n  Option Expiration\n- **OPTRD**\n  Option Trade\n- **PTC**\n  Pass Thru Change\n- **PTR**\n  Pass Thru Rebate\n- **REO**\n  Reorganization\n- **REORG**\n  Worthless removal CA\n- **SC**\n  Symbol change\n- **SEG**\n  Segregation\n- **SPIN**\n  Stock Spinoff\n- **SPLIT**\n  Stock Split\n- **SSO**\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n- **SSP**\n  Former stock split code. Current splits use `SPLIT`.\n- **SUB**\n  Subscription\n- **VOF**\n  Voluntary Offering (tender, warrant, rights, or exchange offers)\n- **WH**\n  Withholding\n- **FOPT**\n  Free of Payment Transfers\n- **OCT**\n  On Chain Transactions (blockchain deposits/withdrawals)',
  },
)

export type ActivityType = Static<typeof ActivityTypeSchema>

export const OrderStatusSchema = Type.Union(
  [
    Type.Literal('new'),
    Type.Literal('partially_filled'),
    Type.Literal('filled'),
    Type.Literal('done_for_day'),
    Type.Literal('canceled'),
    Type.Literal('expired'),
    Type.Literal('replaced'),
    Type.Literal('pending_cancel'),
    Type.Literal('pending_replace'),
    Type.Literal('accepted'),
    Type.Literal('pending_new'),
    Type.Literal('accepted_for_bidding'),
    Type.Literal('stopped'),
    Type.Literal('rejected'),
    Type.Literal('suspended'),
    Type.Literal('calculated'),
  ],
  { ref: 'OrderStatus', examples: ['filled'] },
)

export type OrderStatus = Static<typeof OrderStatusSchema>

export const TradeActivitySideSchema = Type.Union(
  [Type.Literal('buy'), Type.Literal('sell'), Type.Literal('sell_short')],
  {
    ref: 'TradeActivitySide',
    description:
      'Side of the fill on a trade activity. Includes `sell_short` when the fill short-sells. Distinct from `OrderSide`, which is only `buy` / `sell` for order requests and responses.',
    examples: ['buy'],
  },
)

export type TradeActivitySide = Static<typeof TradeActivitySideSchema>

export const TradeActivitySchema = Type.Object(
  {
    cum_qty: Type.Optional(
      Type.String({
        description: 'Valid only for trading activity types. Null for non-trading activities.',
        examples: ['0.9723'],
      }),
    ),
    leaves_qty: Type.Optional(
      Type.String({
        description: 'Valid only for trading activity types. Null for non-trading activities.',
        examples: ['0.5123'],
      }),
    ),
    order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
        examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
      }),
    ),
    order_status: Type.Optional(OrderStatusSchema),
    price: Type.Optional(
      Type.String({
        description: 'Valid only for trading activity types. Null for non-trading activities.',
        examples: ['3.1415'],
      }),
    ),
    qty: Type.Optional(
      Type.String({
        description: 'Valid only for trading activity types. Null for non-trading activities.',
        examples: ['0.38921'],
      }),
    ),
    side: Type.Optional(TradeActivitySideSchema),
    symbol: Type.Optional(
      Type.String({
        description: 'Valid only for trading activity types. Null for non-trading activities.',
        examples: ['AAPL'],
      }),
    ),
    transaction_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
        examples: ['2021-05-10T14:01:04.650275Z'],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('fill'), Type.Literal('partial_fill')], {
        description: 'Valid only for trading activity types. Null for non-trading activities.',
        examples: ['fill'],
      }),
    ),
  },
  { ref: 'TradeActivity' },
)

export type TradeActivity = Static<typeof TradeActivitySchema>

export const ActivitySubTypeSchema = Type.String({
  ref: 'ActivitySubType',
  description:
    'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types:\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (one cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
})

export type ActivitySubType = Static<typeof ActivitySubTypeSchema>

export const NonTradeActivitySchema = Type.Object(
  {
    activity_sub_type: Type.Optional(ActivitySubTypeSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        examples: ['2021-05-10T14:01:04.650275Z'],
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Currency denomination of the activity. USD by default.' }),
    ),
    cusip: Type.Optional(
      Type.String({
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        examples: ['037833100'],
      }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        examples: ['2021-05-21'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        examples: ['Example description'],
      }),
    ),
    group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'ID used to link activities who share a sibling relationship',
        examples: ['13d96cf3-1cbe-4632-b2f2-86a9df5a3b9d'],
      }),
    ),
    net_amount: Type.Optional(
      Type.String({
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        examples: ['1234'],
      }),
    ),
    per_share_amount: Type.Optional(
      Type.String({
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        examples: ['0.38921'],
      }),
    ),
    qty: Type.Optional(
      Type.String({
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        examples: ['0.38921'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('executed'), Type.Literal('correct'), Type.Literal('canceled')], {
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        examples: ['executed'],
      }),
    ),
    symbol: Type.Optional(
      Type.String({
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        examples: ['AAPL'],
      }),
    ),
    transfer_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The transfer ID of the associated deposit or withdrawal. Populated for `OCT` (On Chain Transactions) activities.',
        examples: ['bacddbc5-1a45-4a54-8f6d-c3f2f9d2e2a1'],
      }),
    ),
  },
  { ref: 'NonTradeActivity' },
)

export type NonTradeActivity = Static<typeof NonTradeActivitySchema>

export const ActivitySchema = Type.Intersect(
  [
    Type.Object({
      account_id: Type.Optional(
        Type.String({ format: 'uuid', examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] }),
      ),
      activity_type: Type.Optional(ActivityTypeSchema),
      id: Type.Optional(
        Type.String({ examples: ['20220208125959696::88b5f678-fef5-447b-af15-f21e367e6d8c'] }),
      ),
    }),
    Type.Union([TradeActivitySchema, NonTradeActivitySchema]),
  ],
  { ref: 'Activity', description: 'Base for activity types' },
)

export type Activity = Static<typeof ActivitySchema>

export const ActivityEventV2AssetSchema = Type.Object(
  {
    cusip: Type.Optional(
      Type.String({
        description: 'CUSIP. Only present for US assets when permitted by licensing.',
        examples: ['037833100'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
        examples: ['790f3f26-4e7c-4f46-93f4-0425a28873da'],
      }),
    ),
    isin: Type.Optional(
      Type.String({
        description:
          'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
        examples: ['US0378331005'],
      }),
    ),
    symbol: Type.Optional(
      Type.String({ description: 'Symbol. For options, the contract symbol.', examples: ['AAPL'] }),
    ),
  },
  {
    ref: 'ActivityEventV2Asset',
    description:
      'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
    examples: [
      { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
      { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
    ],
  },
)

export type ActivityEventV2Asset = Static<typeof ActivityEventV2AssetSchema>

export const ActivityEventV2CommonFieldsSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid', description: 'Account UUID' }),
    activity_subtype: Type.Optional(
      Type.String({ description: 'Sub category for activity type, if any' }),
    ),
    activity_type: Type.String({
      description:
        'The type of the activity, which can be trade or any of the non trade activities',
    }),
    asset: Type.Optional(ActivityEventV2AssetSchema),
    at: Type.String({ format: 'date-time', minLength: 1, description: 'Timestamp of event' }),
    currency: Type.String({ description: 'Currency code in ISO format' }),
    event_id: Type.String({
      description: 'Lexically sortable, monotonically increasing character string',
    }),
    executed_at: Type.String({
      format: 'date-time',
      minLength: 1,
      description: 'Execution time for the activity event',
    }),
    net_amount: Type.Optional(
      Type.String({
        description: 'The net amount of money (positive or negative) associated with the activity',
      }),
    ),
    previous_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
      }),
    ),
    price: Type.Optional(
      Type.String({ description: 'The price of the security involved with the activity' }),
    ),
    qty: Type.Optional(
      Type.String({ description: 'The quantity of the security involved with the activity' }),
    ),
    ref_id: Type.String({
      format: 'uuid',
      description:
        'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
    }),
    settle_date: Type.String({
      format: 'date',
      minLength: 1,
      description: 'Date when the activity settled',
    }),
    status: Type.String({ description: 'Status of the activity' }),
    swap_fee_bps: Type.Optional(
      Type.String({
        description:
          'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
      }),
    ),
    swap_rate: Type.Optional(
      Type.String({
        description:
          'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
      }),
    ),
  },
  {
    ref: 'ActivityEventV2CommonFields',
    description: 'Represents the common fields for all Activity V2 Events',
  },
)

export type ActivityEventV2CommonFields = Static<typeof ActivityEventV2CommonFieldsSchema>

export const ActivityV2DetailTRDSchema = Type.Object(
  {
    asset_id: Type.String({
      format: 'uuid',
      description: 'Asset ID (For options this represents the option contract ID)',
    }),
    client_order_id: Type.Optional(
      Type.String({ description: 'Order ID provided by the customer' }),
    ),
    commission: Type.Optional(
      Type.String({ description: 'Commission to collect from the account holder' }),
    ),
    cum_qty: Type.String({ description: 'Total filled quantity on the order' }),
    cusip: Type.Optional(
      Type.String({ description: 'CUSIP of the security involved with the activity' }),
    ),
    execution_type: Type.Union(
      [
        Type.Literal('fill'),
        Type.Literal('partial_fill'),
        Type.Literal('trade_correct'),
        Type.Literal('trade_bust'),
      ],
      { description: 'The execution type' },
    ),
    leaves_qty: Type.String({
      description: 'Unfilled quantity on the order, when order is filled value could be 0',
    }),
    order_id: Type.String({ format: 'uuid', description: 'Order ID generated by Alpaca' }),
    order_status: Type.String({ description: 'Identifies the current status of the order' }),
    settlement_currency: Type.Optional(
      Type.String({
        description: 'Settlement currency of the order. Omitted when the order has none.',
      }),
    ),
    side: Type.Union([Type.Literal('buy'), Type.Literal('sell')], {
      description: 'Represents what side of the transaction an order was on',
    }),
    symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
  },
  { ref: 'ActivityV2DetailTRD', description: 'Activity details for a fill or partial_fill event' },
)

export type ActivityV2DetailTRD = Static<typeof ActivityV2DetailTRDSchema>

export const CommonCaActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      ca_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'The unique identifier for this corporate action',
        }),
      ),
      position_date: Type.String({
        format: 'date',
        minLength: 1,
        description: 'The position_date for this corporate action',
      }),
      reorg_id: Type.Optional(
        Type.String({
          description: 'The reorg identifier, if present in the source corporate action definition',
        }),
      ),
    }),
  ],
  { ref: 'CommonCaActivityV2' },
)

export type CommonCaActivityV2 = Static<typeof CommonCaActivityV2Schema>

export const DIVSPDActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      cash_payout: Type.String({ description: 'Total cash amount paid' }),
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      due_bill_off_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'When due bills stop applying for this event',
        }),
      ),
      due_bill_on_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'When due bills begin to apply for this event',
        }),
      ),
      entitled_qty: Type.String({
        description: 'Quantity of shares entitled to receive cash in lieu',
      }),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      foreign: Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description:
          'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        examples: ['false'],
      }),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      payable_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The payable_date for this corporate action',
        }),
      ),
      rate: Type.String({ description: 'Cash payout per share' }),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      special: Type.Union([Type.Literal('true'), Type.Literal('false')], {
        description:
          'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        examples: ['false'],
      }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'DIVSPDActivityV2', description: 'Substitute payment in lieu of dividend' },
)

export type DIVSPDActivityV2 = Static<typeof DIVSPDActivityV2Schema>

export const CommonCDIVActivityV2Schema = Type.Object(
  {
    cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
    due_bill_off_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'When due bills stop applying for this event',
      }),
    ),
    due_bill_on_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'When due bills begin to apply for this event',
      }),
    ),
    ex_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The ex_date for this corporate action',
      }),
    ),
    foreign: Type.Union([Type.Literal('true'), Type.Literal('false')], {
      description:
        'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      examples: ['false'],
    }),
    isin: Type.Optional(
      Type.String({ description: 'The ISIN of the security involved with the activity' }),
    ),
    payable_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The payable_date for this corporate action',
      }),
    ),
    rate: Type.String({ description: 'Dividend rate per share' }),
    record_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The record_date for this corporate action',
      }),
    ),
    special: Type.Union([Type.Literal('true'), Type.Literal('false')], {
      description:
        'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      examples: ['false'],
    }),
    symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
  },
  { ref: 'CommonCDIVActivityV2' },
)

export type CommonCDIVActivityV2 = Static<typeof CommonCDIVActivityV2Schema>

export const CDIVActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonCDIVActivityV2Schema,
    Type.Object({
      cash_payout: Type.String({ description: 'Total cash amount paid' }),
      entitled_qty: Type.String({
        description: 'Quantity of shares entitled to receive the dividend or return of capital',
      }),
    }),
  ],
  {
    ref: 'CDIVActivityV2',
    description:
      'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
  },
)

export type CDIVActivityV2 = Static<typeof CDIVActivityV2Schema>

export const CommonSDIVActivityV2Schema = Type.Object(
  {
    cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
    ex_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The ex_date for this corporate action',
      }),
    ),
    isin: Type.Optional(
      Type.String({ description: 'The ISIN of the security involved with the activity' }),
    ),
    payable_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The payable_date for this corporate action',
      }),
    ),
    rate: Type.String({ description: 'Dividend rate per share' }),
    record_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The record_date for this corporate action',
      }),
    ),
    symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
  },
  { ref: 'CommonSDIVActivityV2' },
)

export type CommonSDIVActivityV2 = Static<typeof CommonSDIVActivityV2Schema>

export const SDIVActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSDIVActivityV2Schema,
    Type.Object({
      entitled_qty: Type.String({
        description: 'Quantity of shares entitled to receive the dividend',
      }),
      new_qty: Type.String({ description: 'The total number of shares after the dividend' }),
      paid_qty: Type.String({ description: 'The paid quantity' }),
    }),
  ],
  { ref: 'SDIVActivityV2', description: 'Stock dividend' },
)

export type SDIVActivityV2 = Static<typeof SDIVActivityV2Schema>

export const CGDActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      cash_payout: Type.String({ description: 'Cash amount paid for this leg' }),
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      entitled_qty: Type.String({
        description: 'Quantity of shares entitled to receive the capital gains distribution',
      }),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      long_term_rate: Type.Optional(
        Type.String({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        }),
      ),
      payable_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The payable_date for this corporate action',
        }),
      ),
      rate: Type.String({ description: 'Distribution rate per share for this leg (LTCG or STCG)' }),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      short_term_rate: Type.Optional(
        Type.String({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  {
    ref: 'CGDActivityV2',
    description:
      "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  },
)

export type CGDActivityV2 = Static<typeof CGDActivityV2Schema>

export const CommonSplitActivityV2Schema = Type.Object(
  {
    new_cusip: Type.String({ description: 'CUSIP of the new security after the split' }),
    new_isin: Type.Optional(
      Type.String({ description: 'ISIN of the new security after the split' }),
    ),
    new_rate: Type.String({ description: 'Ratio of new shares received' }),
    old_cusip: Type.String({ description: 'CUSIP of the old security before the split' }),
    old_isin: Type.Optional(
      Type.String({ description: 'ISIN of the old security before the split' }),
    ),
    old_rate: Type.String({ description: 'Ratio of old shares exchanged' }),
    payable_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The payable_date for this corporate action',
      }),
    ),
  },
  { ref: 'CommonSplitActivityV2' },
)

export type CommonSplitActivityV2 = Static<typeof CommonSplitActivityV2Schema>

export const CommonSplitStockActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSplitActivityV2Schema,
    Type.Object({
      new_qty: Type.String({ description: 'The new quantity after the split' }),
      old_qty: Type.String({ description: 'The old quantity before the split' }),
    }),
  ],
  { ref: 'CommonSplitStockActivityV2' },
)

export type CommonSplitStockActivityV2 = Static<typeof CommonSplitStockActivityV2Schema>

export const ForwardSplitActivityV2Schema = Type.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    Type.Object({
      due_bill_redemption_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'When due bills related to the split are redeemed',
        }),
      ),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security being split' }),
    }),
  ],
  { ref: 'ForwardSplitActivityV2', description: 'Forward stock split' },
)

export type ForwardSplitActivityV2 = Static<typeof ForwardSplitActivityV2Schema>

export const ReverseSplitActivityV2Schema = Type.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    Type.Object({
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      new_symbol: Type.Optional(
        Type.String({ description: 'Symbol of the new security after the split' }),
      ),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'ReverseSplitActivityV2', description: 'Reverse stock split' },
)

export type ReverseSplitActivityV2 = Static<typeof ReverseSplitActivityV2Schema>

export const UnitSplitActivityV2Schema = Type.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    Type.Object({
      alternate_cusip: Type.String({
        description: 'CUSIP for the alternate security after the split',
      }),
      alternate_isin: Type.Optional(
        Type.String({ description: 'ISIN for the alternate security after the split' }),
      ),
      alternate_qty: Type.String({ description: 'Quantity of alternate shares received' }),
      alternate_rate: Type.String({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: Type.String({
        description: 'Symbol for the alternate security after the split',
      }),
      effective_date: Type.String({
        format: 'date',
        minLength: 1,
        description: 'When the unit split becomes effective',
      }),
      new_symbol: Type.String({ description: 'Symbol of the new security after the split' }),
      old_symbol: Type.String({ description: 'Symbol of the old security before the split' }),
    }),
  ],
  { ref: 'UnitSplitActivityV2', description: 'Unit split' },
)

export type UnitSplitActivityV2 = Static<typeof UnitSplitActivityV2Schema>

export const CommonSpinoffActivityV2Schema = Type.Object(
  {
    due_bill_redemption_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'When due bills related to the spinoff are redeemed',
      }),
    ),
    ex_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The ex_date for this corporate action',
      }),
    ),
    new_cusip: Type.String({ description: 'CUSIP of the new security' }),
    new_isin: Type.Optional(Type.String({ description: 'ISIN of the new security' })),
    new_price: Type.String({ description: 'Market price of new shares after the spinoff' }),
    new_rate: Type.String({ description: 'Ratio of new shares received' }),
    new_symbol: Type.String({ description: 'Symbol of the new security' }),
    payable_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The payable_date for this corporate action',
      }),
    ),
    record_date: Type.Optional(
      Type.String({
        format: 'date',
        minLength: 1,
        description: 'The record_date for this corporate action',
      }),
    ),
    source_cusip: Type.String({ description: 'CUSIP of the parent security' }),
    source_isin: Type.Optional(Type.String({ description: 'ISIN of the parent security' })),
    source_price: Type.String({ description: 'Market price of parent shares before the spinoff' }),
    source_rate: Type.String({ description: 'Ratio of parent shares' }),
    source_symbol: Type.String({ description: 'Symbol of the parent security' }),
  },
  { ref: 'CommonSpinoffActivityV2' },
)

export type CommonSpinoffActivityV2 = Static<typeof CommonSpinoffActivityV2Schema>

export const SpinoffActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSpinoffActivityV2Schema,
    Type.Object({
      new_qty: Type.String({ description: 'The new quantity' }),
      source_qty: Type.String({ description: 'The source quantity' }),
    }),
  ],
  { ref: 'SpinoffActivityV2', description: 'Spinoff' },
)

export type SpinoffActivityV2 = Static<typeof SpinoffActivityV2Schema>

export const CommonMAActivityV2Schema = Type.Object(
  {
    acquiree_cusip: Type.String({ description: 'CUSIP of the acquiree' }),
    acquiree_isin: Type.Optional(Type.String({ description: 'ISIN of the acquiree' })),
    acquiree_rate: Type.Optional(Type.String({ description: 'Rate of the acquiree' })),
    acquiree_symbol: Type.String({ description: 'Symbol of the acquiree' }),
    acquirer_cusip: Type.Optional(Type.String({ description: 'CUSIP of the acquirer' })),
    acquirer_isin: Type.Optional(Type.String({ description: 'ISIN of the acquirer' })),
    acquirer_rate: Type.Optional(Type.String({ description: 'Rate of the acquirer' })),
    acquirer_symbol: Type.Optional(Type.String({ description: 'Symbol of the acquirer' })),
    effective_date: Type.String({
      format: 'date',
      minLength: 1,
      description: 'When the merger/acquisition becomes effective',
    }),
    payable_date: Type.String({ format: 'date', minLength: 1, description: 'The payable date' }),
  },
  { ref: 'CommonMAActivityV2' },
)

export type CommonMAActivityV2 = Static<typeof CommonMAActivityV2Schema>

export const MAActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonMAActivityV2Schema,
    Type.Object({
      acquiree_qty: Type.String({ description: 'Quantity of the acquiree' }),
      acquirer_qty: Type.Optional(Type.String({ description: 'Quantity of the acquirer' })),
      cash_payout: Type.Optional(Type.String({ description: 'The cash payout' })),
      cash_rate: Type.Optional(Type.String({ description: 'The cash rate' })),
    }),
  ],
  { ref: 'MAActivityV2', description: 'Merger and acquisition' },
)

export type MAActivityV2 = Static<typeof MAActivityV2Schema>

export const CommonNCActivityV2Schema = Type.Object(
  {
    new_cusip: Type.String({ description: 'New CUSIP for the name change' }),
    new_symbol: Type.String({ description: 'New symbol for the name change' }),
    old_cusip: Type.String({ description: 'Old CUSIP for the name change' }),
    old_symbol: Type.String({ description: 'Old symbol for the name change' }),
  },
  { ref: 'CommonNCActivityV2' },
)

export type CommonNCActivityV2 = Static<typeof CommonNCActivityV2Schema>

export const NCActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonNCActivityV2Schema,
    Type.Object({ position_qty: Type.String({ description: 'The position quantity' }) }),
  ],
  { ref: 'NCActivityV2', description: 'Name change' },
)

export type NCActivityV2 = Static<typeof NCActivityV2Schema>

export const FixedIncomeRedemptionActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      ca_id: Type.String({ description: 'The unique identifier for this corporate action' }),
      cash_payout: Type.String({ description: 'The cash payout' }),
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      payment_date: Type.String({ format: 'date', minLength: 1, description: 'The payment date' }),
      qty: Type.String({ description: 'Quantity for the redemption' }),
    }),
  ],
  { ref: 'FixedIncomeRedemptionActivityV2', description: 'Redemption' },
)

export type FixedIncomeRedemptionActivityV2 = Static<typeof FixedIncomeRedemptionActivityV2Schema>

export const FixedIncomeInterestTypeSchema = Type.Union(
  [Type.Literal('coupon'), Type.Literal('accrued')],
  {
    ref: 'FixedIncomeInterestType',
    description: 'Distinguishes coupon payments from accrued interest on INT/FI activities.',
    examples: ['accrued'],
  },
)

export type FixedIncomeInterestType = Static<typeof FixedIncomeInterestTypeSchema>

export const CommonFixedIncomeInterestActivityV2Schema = Type.Object(
  {
    accrued_interest_rate: Type.Optional(
      Type.String({
        description: 'Accrued interest rate (present for accrued-interest-on-call variants)',
      }),
    ),
    cash_payout: Type.String({ description: 'The cash payout for this interest activity' }),
    cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
    entitled_qty: Type.String({
      description: 'The entitled quantity (principal / face amount)',
      examples: ['1000'],
    }),
    interest_type: FixedIncomeInterestTypeSchema,
    isin: Type.Optional(
      Type.String({ description: 'The ISIN of the security involved with the activity' }),
    ),
    order_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
        examples: ['257bf308-a6b7-4777-8cf6-00dc441dc4d3'],
      }),
    ),
    parent_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
        examples: ['46aecae1-4629-4bcf-b441-0d8c847a1787'],
      }),
    ),
    payment_date: Type.Optional(Type.String({ format: 'date', description: 'The payment date' })),
    price: Type.Optional(
      Type.String({ description: 'Call price used for accrued-interest-on-call variants' }),
    ),
    rate: Type.Optional(
      Type.String({ description: 'Coupon rate amount (present for regular coupon payments)' }),
    ),
    record_date: Type.Optional(Type.String({ format: 'date', description: 'The record date' })),
  },
  {
    ref: 'CommonFixedIncomeInterestActivityV2',
    description:
      'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
  },
)

export type CommonFixedIncomeInterestActivityV2 = Static<
  typeof CommonFixedIncomeInterestActivityV2Schema
>

export const FixedIncomeInterestActivityV2Schema = Type.Intersect(
  [CommonCaActivityV2Schema, CommonFixedIncomeInterestActivityV2Schema],
  { ref: 'FixedIncomeInterestActivityV2', description: 'Fixed income interest (INT/FI)' },
)

export type FixedIncomeInterestActivityV2 = Static<typeof FixedIncomeInterestActivityV2Schema>

export const CommonREOActivityV2Schema = Type.Object(
  {
    cash_payout: Type.Optional(Type.String({ description: 'Cash payout amount' })),
    cash_rate: Type.Optional(Type.String({ description: 'Cash rate per share' })),
    cusip: Type.Optional(Type.String({ description: 'CUSIP received on this stock leg' })),
    effective_date: Type.Optional(
      Type.String({ format: 'date', description: 'Effective date of the reorganization' }),
    ),
    isin: Type.Optional(Type.String({ description: 'ISIN received on this stock leg' })),
    new_rate: Type.Optional(Type.String({ description: 'New ratio for this stock leg' })),
    payable_date: Type.String({
      format: 'date',
      description: 'Payable date of the reorganization',
    }),
    qty: Type.Optional(Type.String({ description: 'Quantity received on this stock leg' })),
    removed_qty: Type.Optional(
      Type.String({ description: 'Positive quantity removed from the source position' }),
    ),
    source_cusip: Type.String({ description: 'CUSIP of the source security' }),
    source_isin: Type.Optional(Type.String({ description: 'ISIN of the source security' })),
    source_qty: Type.Optional(Type.String({ description: 'Source position quantity' })),
    source_rate: Type.Optional(Type.String({ description: 'Source ratio for this stock leg' })),
    source_symbol: Type.String({
      description: 'Symbol of the source security',
      examples: ['CEPT'],
    }),
    symbol: Type.Optional(
      Type.String({ description: 'Symbol received on this stock leg', examples: ['SECZ'] }),
    ),
  },
  {
    ref: 'CommonREOActivityV2',
    description:
      'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
  },
)

export type CommonREOActivityV2 = Static<typeof CommonREOActivityV2Schema>

export const REOActivityV2Schema = Type.Intersect(
  [CommonCaActivityV2Schema, CommonREOActivityV2Schema],
  { ref: 'REOActivityV2', description: 'Reorganization (REO)' },
)

export type REOActivityV2 = Static<typeof REOActivityV2Schema>

export const RightsDistributionActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      expiration_date: Type.Optional(
        Type.String({
          format: 'date',
          description: 'The expiration date for the rights distribution',
        }),
      ),
      new_cusip: Type.String({ description: 'The new CUSIP' }),
      new_qty: Type.String({ description: 'The new quantity' }),
      new_symbol: Type.String({ description: 'The new symbol' }),
      payable_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The payable_date for this corporate action',
        }),
      ),
      rate: Type.String({ description: 'The rate for the rights distribution' }),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      source_cusip: Type.String({ description: 'The source CUSIP' }),
      source_qty: Type.String({ description: 'The source quantity' }),
      source_symbol: Type.String({ description: 'The source symbol' }),
    }),
  ],
  { ref: 'RightsDistributionActivityV2', description: 'Rights distribution' },
)

export type RightsDistributionActivityV2 = Static<typeof RightsDistributionActivityV2Schema>

export const CommonVOFSubtypeActivityV2Schema = Type.Object(
  {
    new_cusip: Type.Optional(Type.String({ description: 'CUSIP of the new security' })),
    new_symbol: Type.Optional(Type.String({ description: 'Symbol of the new security' })),
    source_cusip: Type.String({ description: 'CUSIP of the parent security' }),
    source_symbol: Type.String({ description: 'Symbol of the parent security' }),
  },
  { ref: 'CommonVOFSubtypeActivityV2' },
)

export type CommonVOFSubtypeActivityV2 = Static<typeof CommonVOFSubtypeActivityV2Schema>

export const RightsSubscriptionElectionActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonVOFSubtypeActivityV2Schema],
  { ref: 'RightsSubscriptionElectionActivityV2' },
)

export type RightsSubscriptionElectionActivityV2 = Static<
  typeof RightsSubscriptionElectionActivityV2Schema
>

export const TenderOfferActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonVOFSubtypeActivityV2Schema],
  { ref: 'TenderOfferActivityV2' },
)

export type TenderOfferActivityV2 = Static<typeof TenderOfferActivityV2Schema>

export const ExchangeOfferActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonVOFSubtypeActivityV2Schema],
  { ref: 'ExchangeOfferActivityV2' },
)

export type ExchangeOfferActivityV2 = Static<typeof ExchangeOfferActivityV2Schema>

export const WarrantExerciseElectionActivityV2Schema = Type.Intersect(
  [CommonNTAActivityV2Schema, CommonVOFSubtypeActivityV2Schema],
  { ref: 'WarrantExerciseElectionActivityV2' },
)

export type WarrantExerciseElectionActivityV2 = Static<
  typeof WarrantExerciseElectionActivityV2Schema
>

export const WRMActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      removed_qty: Type.String({ description: 'The removed quantity' }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'WRMActivityV2', description: 'Worthless Removal' },
)

export type WRMActivityV2 = Static<typeof WRMActivityV2Schema>

export const CommonOPCAActivityV2Schema = Type.Intersect(
  [
    CommonCaActivityV2Schema,
    Type.Object({
      new_contract_symbol: Type.String({ description: 'The new contract symbol' }),
      new_qty: Type.Optional(
        Type.String({
          description:
            "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
        }),
      ),
      old_contract_symbol: Type.String({ description: 'The old contract symbol' }),
      old_qty: Type.Optional(
        Type.String({
          description:
            "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
        }),
      ),
      qty: Type.Optional(
        Type.String({
          description:
            "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
        }),
      ),
    }),
  ],
  { ref: 'CommonOPCAActivityV2' },
)

export type CommonOPCAActivityV2 = Static<typeof CommonOPCAActivityV2Schema>

export const OpcaCDIVActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonCDIVActivityV2Schema],
  {
    ref: 'OpcaCDIVActivityV2',
    description: 'Options corporate action of cash dividend or return of capital',
  },
)

export type OpcaCDIVActivityV2 = Static<typeof OpcaCDIVActivityV2Schema>

export const OpcaSDIVActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonSDIVActivityV2Schema],
  { ref: 'OpcaSDIVActivityV2', description: 'Options corporate action of stock dividend' },
)

export type OpcaSDIVActivityV2 = Static<typeof OpcaSDIVActivityV2Schema>

export const OpcaMAActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonMAActivityV2Schema],
  { ref: 'OpcaMAActivityV2', description: 'Options corporate action of Mergers & Acquisitions' },
)

export type OpcaMAActivityV2 = Static<typeof OpcaMAActivityV2Schema>

export const OpcaNCActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonNCActivityV2Schema],
  { ref: 'OpcaNCActivityV2', description: 'Options corporate action of name changes' },
)

export type OpcaNCActivityV2 = Static<typeof OpcaNCActivityV2Schema>

export const OpcaSPINActivityV2Schema = Type.Intersect(
  [CommonOPCAActivityV2Schema, CommonSpinoffActivityV2Schema],
  { ref: 'OpcaSPINActivityV2', description: 'Options corporate action of spin-offs' },
)

export type OpcaSPINActivityV2 = Static<typeof OpcaSPINActivityV2Schema>

export const OpcaFSPLITActivityV2Schema = Type.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    Type.Object({
      due_bill_redemption_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'When due bills related to the split are redeemed',
        }),
      ),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'OpcaFSPLITActivityV2', description: 'Options corporate action of forward-splits' },
)

export type OpcaFSPLITActivityV2 = Static<typeof OpcaFSPLITActivityV2Schema>

export const OpcaRSPLITActivityV2Schema = Type.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    Type.Object({
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for this corporate action',
        }),
      ),
      new_symbol: Type.Optional(
        Type.String({ description: 'Symbol of the new security after the split' }),
      ),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for this corporate action',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'OpcaRSPLITActivityV2', description: 'Options corporate action of reverse-splits' },
)

export type OpcaRSPLITActivityV2 = Static<typeof OpcaRSPLITActivityV2Schema>

export const OpcaUSPLITActivityV2Schema = Type.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    Type.Object({
      alternate_cusip: Type.String({
        description: 'CUSIP for the alternate security after the split',
      }),
      alternate_rate: Type.String({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: Type.String({
        description: 'Symbol for the alternate security after the split',
      }),
      effective_date: Type.String({
        format: 'date',
        minLength: 1,
        description: 'When the unit split becomes effective',
      }),
      new_symbol: Type.String({ description: 'Symbol of the new security after the unit split' }),
      old_symbol: Type.String({
        description: 'The old symbol of the security involved with the activity',
      }),
    }),
  ],
  { ref: 'OpcaUSPLITActivityV2', description: 'Options corporate action of unit-splits' },
)

export type OpcaUSPLITActivityV2 = Static<typeof OpcaUSPLITActivityV2Schema>

export const OpcaCGDActivityV2Schema = Type.Intersect(
  [
    CommonOPCAActivityV2Schema,
    Type.Object({
      cusip: Type.String({ description: 'The CUSIP of the underlying security' }),
      ex_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The ex_date for the underlying capital gains distribution',
        }),
      ),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the underlying security, when applicable' }),
      ),
      long_term_rate: Type.Optional(
        Type.String({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        }),
      ),
      payable_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The payable_date for the underlying capital gains distribution',
        }),
      ),
      rate: Type.String({
        description:
          'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
      }),
      record_date: Type.Optional(
        Type.String({
          format: 'date',
          minLength: 1,
          description: 'The record_date for the underlying capital gains distribution',
        }),
      ),
      short_term_rate: Type.Optional(
        Type.String({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the underlying security' }),
    }),
  ],
  {
    ref: 'OpcaCGDActivityV2',
    description:
      'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  },
)

export type OpcaCGDActivityV2 = Static<typeof OpcaCGDActivityV2Schema>

export const CommonOptionsActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object(
      {
        contract_symbol: Type.Optional(
          Type.String({
            description: 'The contract symbol of the security involved with the activity',
          }),
        ),
        cusip: Type.Optional(
          Type.String({ description: 'The CUSIP of the security involved with the activity' }),
        ),
        symbol: Type.Optional(
          Type.String({ description: 'The symbol of the security involved with the activity' }),
        ),
        group_id: Type.Unknown(),
      },
      { description: 'Shared fields for option-related non-trade activity records.' },
    ),
  ],
  { ref: 'CommonOptionsActivityV2' },
)

export type CommonOptionsActivityV2 = Static<typeof CommonOptionsActivityV2Schema>

export const OPASNActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  { ref: 'OPASNActivityV2', description: 'Option assignment' },
)

export type OPASNActivityV2 = Static<typeof OPASNActivityV2Schema>

export const OPEXCActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  { ref: 'OPEXCActivityV2', description: 'Option exercise' },
)

export type OPEXCActivityV2 = Static<typeof OPEXCActivityV2Schema>

export const OPEXPActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  { ref: 'OPEXPActivityV2', description: 'Option expiry' },
)

export type OPEXPActivityV2 = Static<typeof OPEXPActivityV2Schema>

export const OPTRDActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  {
    ref: 'OPTRDActivityV2',
    description: 'Trading activity that is paired with the assignment/exercise',
  },
)

export type OPTRDActivityV2 = Static<typeof OPTRDActivityV2Schema>

export const OPCSHActivityV2Schema = Type.Intersect(
  [CommonOptionsActivityV2Schema, Type.Object({})],
  { ref: 'OPCSHActivityV2', description: 'Option cash deliverable for non-standard contracts' },
)

export type OPCSHActivityV2 = Static<typeof OPCSHActivityV2Schema>

export const FOPTActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      contra: Type.String({ description: 'Contra for the transfer' }),
      external_id: Type.String({ description: 'External ID of the transfer' }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'FOPTActivityV2', description: 'Free-of-payment (FOP) transfers' },
)

export type FOPTActivityV2 = Static<typeof FOPTActivityV2Schema>

export const DIVNRAActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      parent_id: Type.String({ format: 'uuid', description: 'The ref_id of the parent dividend' }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
      tax_country: Type.Optional(
        Type.String({
          description:
            'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
          examples: ['THA'],
        }),
      ),
      tax_rate: Type.Optional(
        Type.String({
          description:
            'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
          examples: ['0.15'],
        }),
      ),
    }),
  ],
  { ref: 'DIVNRAActivityV2', description: 'Dividend withholding for non resident aliens' },
)

export type DIVNRAActivityV2 = Static<typeof DIVNRAActivityV2Schema>

export const DIVWHActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      cusip: Type.String({ description: 'The CUSIP of the security involved with the activity' }),
      isin: Type.Optional(
        Type.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      parent_id: Type.String({ format: 'uuid', description: 'The ref_id of the parent dividend' }),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  {
    ref: 'DIVWHActivityV2',
    description: 'Dividend tax withholding (e.g. foreign withholding on global securities)',
  },
)

export type DIVWHActivityV2 = Static<typeof DIVWHActivityV2Schema>

export const CommonJournalActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      journal_id: Type.Optional(Type.String({ format: 'uuid', description: "The journal's ID" })),
    }),
  ],
  {
    ref: 'CommonJournalActivityV2',
    description: 'Shared fields for journal non-trade activity records.',
  },
)

export type CommonJournalActivityV2 = Static<typeof CommonJournalActivityV2Schema>

export const JNLSActivityV2Schema = Type.Intersect(
  [
    CommonJournalActivityV2Schema,
    Type.Object({
      issuer: Type.Optional(
        Type.String({
          description:
            'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
          examples: ['xstocks'],
        }),
      ),
      symbol: Type.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { ref: 'JNLSActivityV2', description: 'Journal entry (stock)' },
)

export type JNLSActivityV2 = Static<typeof JNLSActivityV2Schema>

export const JNLCActivityV2Schema = Type.Intersect(
  [CommonJournalActivityV2Schema, Type.Object({})],
  { ref: 'JNLCActivityV2', description: 'Journal entry (cash)' },
)

export type JNLCActivityV2 = Static<typeof JNLCActivityV2Schema>

export const CSWActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      bank_transaction_id: Type.Optional(
        Type.String({ format: 'uuid', description: "The bank transaction's ID" }),
      ),
    }),
  ],
  { ref: 'CSWActivityV2', description: 'Cash withdrawal' },
)

export type CSWActivityV2 = Static<typeof CSWActivityV2Schema>

export const FEEActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      execution_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
        }),
      ),
      order_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
        }),
      ),
      parent_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
        }),
      ),
      swap_rate: Type.Optional(
        Type.String({
          description: 'Exchange rate on the fee. Sent when the fee has a non-zero rate.',
        }),
      ),
    }),
  ],
  { ref: 'FEEActivityV2', description: 'Fee' },
)

export type FEEActivityV2 = Static<typeof FEEActivityV2Schema>

export const MEMActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({ transfer_id: Type.String({ format: 'uuid', description: "The transfer's ID" }) }),
  ],
  { ref: 'MEMActivityV2', description: 'Instant funding memopost' },
)

export type MEMActivityV2 = Static<typeof MEMActivityV2Schema>

export const OCTActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      symbol: Type.String({
        description: 'The symbol of the asset involved with the on chain transaction',
      }),
      transfer_id: Type.String({
        format: 'uuid',
        description: 'The transfer ID of the associated deposit or withdrawal',
      }),
    }),
  ],
  { ref: 'OCTActivityV2', description: 'On chain transaction (blockchain deposit/withdrawal)' },
)

export type OCTActivityV2 = Static<typeof OCTActivityV2Schema>

export const FXTRDActivityV2Schema = Type.Intersect(
  [
    CommonNTAActivityV2Schema,
    Type.Object({
      order_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Order ID of the conversion, when the activity has one.',
        }),
      ),
      swap_rate: Type.Optional(
        Type.String({
          description:
            'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
        }),
      ),
    }),
  ],
  { ref: 'FXTRDActivityV2', description: 'Currency conversion.' },
)

export type FXTRDActivityV2 = Static<typeof FXTRDActivityV2Schema>

export const ActivityV2DetailNTASchema = Type.Union(
  [
    DIVSPDActivityV2Schema,
    CDIVActivityV2Schema,
    SDIVActivityV2Schema,
    CGDActivityV2Schema,
    ForwardSplitActivityV2Schema,
    ReverseSplitActivityV2Schema,
    UnitSplitActivityV2Schema,
    SpinoffActivityV2Schema,
    MAActivityV2Schema,
    NCActivityV2Schema,
    FixedIncomeRedemptionActivityV2Schema,
    FixedIncomeInterestActivityV2Schema,
    REOActivityV2Schema,
    RightsDistributionActivityV2Schema,
    RightsSubscriptionElectionActivityV2Schema,
    TenderOfferActivityV2Schema,
    ExchangeOfferActivityV2Schema,
    WarrantExerciseElectionActivityV2Schema,
    WRMActivityV2Schema,
    OpcaCDIVActivityV2Schema,
    OpcaSDIVActivityV2Schema,
    OpcaMAActivityV2Schema,
    OpcaNCActivityV2Schema,
    OpcaSPINActivityV2Schema,
    OpcaFSPLITActivityV2Schema,
    OpcaRSPLITActivityV2Schema,
    OpcaUSPLITActivityV2Schema,
    OpcaCGDActivityV2Schema,
    OPASNActivityV2Schema,
    OPEXCActivityV2Schema,
    OPEXPActivityV2Schema,
    OPTRDActivityV2Schema,
    OPCSHActivityV2Schema,
    AcatsActivityV2Schema,
    AcatcActivityV2Schema,
    FOPTActivityV2Schema,
    DIVNRAActivityV2Schema,
    DIVWHActivityV2Schema,
    JNLSActivityV2Schema,
    JNLCActivityV2Schema,
    CSWActivityV2Schema,
    FEEActivityV2Schema,
    MEMActivityV2Schema,
    OCTActivityV2Schema,
    FXTRDActivityV2Schema,
  ],
  { ref: 'ActivityV2DetailNTA' },
)

export type ActivityV2DetailNTA = Static<typeof ActivityV2DetailNTASchema>

export const ActivityEventV2Schema = Type.Intersect(
  [
    ActivityEventV2CommonFieldsSchema,
    Type.Object({ details: Type.Union([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]) }),
  ],
  {
    ref: 'ActivityEventV2',
    description: 'Represents an account activity, sent over the Event Streaming API.',
  },
)

export type ActivityEventV2 = Static<typeof ActivityEventV2Schema>

export const ActivityTypeFilterSchema = Type.Union(
  [
    Type.Literal('ACATC'),
    Type.Literal('ACATS'),
    Type.Literal('ALLOC'),
    Type.Literal('CFEE'),
    Type.Literal('CGD'),
    Type.Literal('CIL'),
    Type.Literal('CSD'),
    Type.Literal('CSR'),
    Type.Literal('CSW'),
    Type.Literal('DIV'),
    Type.Literal('DIVCGL'),
    Type.Literal('DIVCGS'),
    Type.Literal('DIVFEE'),
    Type.Literal('DIVFT'),
    Type.Literal('DIVNRA'),
    Type.Literal('DIVROC'),
    Type.Literal('DIVTW'),
    Type.Literal('DIVTXEX'),
    Type.Literal('DIVWH'),
    Type.Literal('DVF'),
    Type.Literal('ECEXP'),
    Type.Literal('EXTRD'),
    Type.Literal('FEE'),
    Type.Literal('FIMAT'),
    Type.Literal('FXCNV'),
    Type.Literal('FXTRD'),
    Type.Literal('INT'),
    Type.Literal('INTNRA'),
    Type.Literal('INTTW'),
    Type.Literal('INVPNL'),
    Type.Literal('JNL'),
    Type.Literal('JNLC'),
    Type.Literal('JNLS'),
    Type.Literal('MA'),
    Type.Literal('MEM'),
    Type.Literal('NC'),
    Type.Literal('OCT'),
    Type.Literal('OPASN'),
    Type.Literal('OPCA'),
    Type.Literal('OPCSH'),
    Type.Literal('OPEXC'),
    Type.Literal('OPEXP'),
    Type.Literal('OPTRD'),
    Type.Literal('PTC'),
    Type.Literal('PTR'),
    Type.Literal('REO'),
    Type.Literal('REORG'),
    Type.Literal('SC'),
    Type.Literal('SPIN'),
    Type.Literal('SPLIT'),
    Type.Literal('SUB'),
    Type.Literal('SWP'),
    Type.Literal('TRD'),
    Type.Literal('VOF'),
    Type.Literal('WH'),
    Type.Literal('FOPT'),
    Type.Literal('FILL'),
    Type.Literal('MISC'),
    Type.Literal('TRANS'),
  ],
  {
    ref: 'ActivityTypeFilter',
    description:
      'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- **TRANS**\n  Cash transactions (`CSD`, `CSR`, and `CSW`). Filter value only; not returned as an activity type.\n- **MISC**\n  A fixed group of less common activity types, such as `ACATC`, `INT`, and `JNLC`. `FEE`, `CFEE`, `DIV`, `SPLIT`, `SPIN`, `OPCA`, `VOF`, `WH`, `OCT`, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
  },
)

export type ActivityTypeFilter = Static<typeof ActivityTypeFilterSchema>

export const AdminActionBelongsToKindSchema = Type.Union(
  [Type.Literal('account'), Type.Literal('owner'), Type.Literal('correspondent')],
  { ref: 'AdminActionBelongsToKind' },
)

export type AdminActionBelongsToKind = Static<typeof AdminActionBelongsToKindSchema>

export const AdminActionBelongsToSchema = Type.Object(
  {
    id_reference: Type.Optional(Type.String()),
    kind: Type.Optional(AdminActionBelongsToKindSchema),
  },
  {
    ref: 'AdminActionBelongsTo',
    description: 'Represents structure of an Identifier for all AdminAction type',
  },
)

export type AdminActionBelongsTo = Static<typeof AdminActionBelongsToSchema>

export const AdminActionCategorySchema = Type.Union(
  [Type.Literal('accounts'), Type.Literal('order'), Type.Literal('other'), Type.Literal('acats')],
  { ref: 'AdminActionCategory', description: 'Category of the Admin Action' },
)

export type AdminActionCategory = Static<typeof AdminActionCategorySchema>

export const AdminActionCreatedByKindSchema = Type.Union(
  [Type.Literal('admin'), Type.Literal('service')],
  { ref: 'AdminActionCreatedByKind' },
)

export type AdminActionCreatedByKind = Static<typeof AdminActionCreatedByKindSchema>

export const AdminActionCreatedBySchema = Type.Object(
  {
    id_reference: Type.Optional(Type.String()),
    kind: Type.Optional(AdminActionCreatedByKindSchema),
  },
  {
    ref: 'AdminActionCreatedBy',
    description: "Represents structure of an Creator's Identifier for all AdminAction type\n",
  },
)

export type AdminActionCreatedBy = Static<typeof AdminActionCreatedBySchema>

export const AdminActionTypeSchema = Type.Union(
  [
    Type.Literal('liquidation_admin_event'),
    Type.Literal('legacy_note_admin_event'),
    Type.Literal('note_admin_event'),
    Type.Literal('transaction_cancel_admin_event'),
    Type.Literal('acats_status_admin_event'),
  ],
  { ref: 'AdminActionType', description: 'Type of the Admin Action' },
)

export type AdminActionType = Static<typeof AdminActionTypeSchema>

export const AdminActionVisibilitySchema = Type.Union(
  [Type.Literal('internal'), Type.Literal('external'), Type.Literal('correspondent_only')],
  { ref: 'AdminActionVisibility', description: 'Visibility of the Admin Action' },
)

export type AdminActionVisibility = Static<typeof AdminActionVisibilitySchema>

export const AdminActionEventGeneralSchema = Type.Object(
  {
    at: Type.String({ format: 'date-time', description: 'Timestamp of event' }),
    belongs_to: Type.Optional(AdminActionBelongsToSchema),
    belongs_to_id_reference: Type.String({
      description: 'The ID of the entity that this event belongs to',
    }),
    belongs_to_kind: AdminActionBelongsToKindSchema,
    category: AdminActionCategorySchema,
    correspondent: Type.String({ description: 'Related correspondent' }),
    created_by: Type.Optional(AdminActionCreatedBySchema),
    created_by_id_reference: Type.String({
      description: 'The ID of the entity that created this event',
    }),
    created_by_kind: AdminActionCreatedByKindSchema,
    event_id: Type.String({
      description: 'Lexically sortable, monotonically increasing character array',
    }),
    note: Type.String({ description: 'Free text form description of the admin action' }),
    replaces_event_id: Type.Optional(
      Type.String({ description: 'Id of the replaced event (optional)' }),
    ),
    type: AdminActionTypeSchema,
    visibility: AdminActionVisibilitySchema,
  },
  {
    ref: 'AdminActionEventGeneral',
    description: 'Represents general fields for all AdminAction type',
  },
)

export type AdminActionEventGeneral = Static<typeof AdminActionEventGeneralSchema>

export const AdminActionAcatsTransferDirectionSchema = Type.Union(
  [Type.Literal('INCOMING'), Type.Literal('OUTGOING'), Type.Literal('UNSPECIFIED')],
  {
    ref: 'AdminActionAcatsTransferDirection',
    description:
      'Direction of the ACATS transfer. `UNSPECIFIED` is sent when the direction is not known; use the ACATS endpoints to get the transfer direction.',
  },
)

export type AdminActionAcatsTransferDirection = Static<
  typeof AdminActionAcatsTransferDirectionSchema
>

export const AdminActionAcatsTransferTypeSchema = Type.Union(
  [Type.Literal('FULL'), Type.Literal('PARTIAL'), Type.Literal('RCR'), Type.Literal('UNSPECIFIED')],
  {
    ref: 'AdminActionAcatsTransferType',
    description:
      'Type of the ACATS transfer. Note this is a simplified classification and differs from the DTCC transfer type code (`FUL`, `PTR`, ...) returned as `transfer_type` by the ACATS endpoints. `UNSPECIFIED` is sent when the type is not known or does not map to one of the other values; use the ACATS endpoints to get the DTCC transfer type.',
  },
)

export type AdminActionAcatsTransferType = Static<typeof AdminActionAcatsTransferTypeSchema>

export const AdminActionAcatsStatusDetailsSchema = Type.Object(
  {
    broker_name: Type.Optional(
      Type.String({ description: 'Name of the contra broker. Omitted if not available.' }),
    ),
    broker_number: Type.Optional(
      Type.String({
        description: 'DTCC participant number of the contra broker. Omitted if not available.',
      }),
    ),
    dtcc_reject_reason: Type.Optional(
      Type.String({
        description:
          'Rejection reason, as returned by DTCC. Omitted if the transfer has not been rejected by DTCC. Uses the same values as `rejection_details.rejection_reason` on the ACATS transfer; DTCC system rejections may carry additional DTCC system reject reason codes, so treat unknown values as a generic rejection. May already be present on an `IN_PROGRESS` event, before the transfer is marked `REJECTED`.',
        examples: ['ACCOUNT_TITLE_MISMATCH'],
      }),
    ),
    dtcc_status: Type.Optional(
      Type.String({
        description:
          'Transfer status as tracked by DTCC. Omitted until DTCC reports a status for the transfer. Usually one of the values of `status.dtcc_status` on the ACATS transfer; other values may appear, for example in sandbox, so treat unknown values as an intermediate status.',
        examples: ['REVIEW'],
      }),
    ),
    rejection_message: Type.Optional(
      Type.String({
        description:
          'Human readable message regarding the reason for the rejection. Omitted if not available.',
      }),
    ),
    transfer_direction: AdminActionAcatsTransferDirectionSchema,
    transfer_status: Type.String({
      description:
        'Transfer status as tracked by Alpaca. Usually one of `PENDING`, `IN_PROGRESS`, `REJECTED` or `SETTLED`, matching `status.transfer_status` on the ACATS transfer. Other values may appear in some cases, so treat unknown values as still in progress and use the ACATS endpoints for the current state.',
      examples: ['IN_PROGRESS'],
    }),
    transfer_type: AdminActionAcatsTransferTypeSchema,
  },
  {
    ref: 'AdminActionAcatsStatusDetails',
    description: 'Status details of the ACATS transfer at the time of the event.',
  },
)

export type AdminActionAcatsStatusDetails = Static<typeof AdminActionAcatsStatusDetailsSchema>

export const AdminActionAcatsStatusSchema = Type.Intersect(
  [
    AdminActionEventGeneralSchema,
    Type.Object({
      context: Type.Object(
        {
          acats_id: Type.String({ format: 'uuid', description: 'The ID of the ACATS transfer' }),
          status_details: AdminActionAcatsStatusDetailsSchema,
          transfer_identifier: Type.String({
            description:
              'The ACATS control number (identifier) from the DTCC system. Empty until the transfer has been submitted to and acknowledged by DTCC, for example while the transfer is `PENDING`.',
          }),
        },
        { description: 'Variable schema type which depends on the type' },
      ),
      type: Type.Optional(
        Type.Literal('acats_status_admin_event', {
          description: 'ACATS status discriminator value.',
        }),
      ),
    }),
  ],
  {
    ref: 'AdminActionAcatsStatus',
    description:
      'Represents structure of an AcatsStatus type AdminAction.\n\nSent for ACATS transfers on accounts of correspondents with ACATS API access, whenever the transfer changes state: when the transfer is created (`PENDING`), when it is approved and submitted to DTCC (`IN_PROGRESS`), on each subsequent DTCC status change, and when it is `REJECTED` or `SETTLED`. Sent for both incoming and outgoing transfers, including transfers not initiated through the ACATS API.\n\nThe same status may be delivered more than once for a transfer. Use `context.acats_id` to correlate events with the transfer returned by the ACATS endpoints.\n',
    examples: [
      {
        at: '2026-09-29T14:03:12.123456Z',
        belongs_to_id_reference: 'dfb80abb-7f52-35bd-b820-cad7e3edafec',
        belongs_to_kind: 'account',
        category: 'acats',
        context: {
          acats_id: '635e4b4a-baea-4b4d-a47e-406f3a9c6667',
          status_details: {
            broker_name: 'Example Brokerage Inc.',
            broker_number: '0001',
            dtcc_reject_reason: 'ACCOUNT_TITLE_MISMATCH',
            dtcc_status: 'REJECT',
            rejection_message: 'The account title does not match the account at the contra broker.',
            transfer_direction: 'INCOMING',
            transfer_status: 'REJECTED',
            transfer_type: 'FULL',
          },
          transfer_identifier: '20262720012345',
        },
        correspondent: 'LPCA',
        created_by_id_reference: 'acats',
        created_by_kind: 'service',
        event_id: '01K6BJ3Z8Q4W2X5V7N9R0T1Y3M',
        note: '',
        type: 'acats_status_admin_event',
        visibility: 'external',
      },
    ],
  },
)

export type AdminActionAcatsStatus = Static<typeof AdminActionAcatsStatusSchema>

export const AdminActionLegacyNoteSchema = Type.Intersect(
  [
    AdminActionEventGeneralSchema,
    Type.Object({
      context: Type.Object({}, { description: 'Variable schema type which depends on the type' }),
      type: Type.Optional(
        Type.Union([Type.Literal('note_admin_event'), Type.Literal('legacy_note_admin_event')], {
          description:
            'Admin note discriminator value. Sent as `note_admin_event`; `legacy_note_admin_event` is accepted for older events.',
        }),
      ),
    }),
  ],
  {
    ref: 'AdminActionLegacyNote',
    description: 'Represents structure of a LegacyNote type AdminAction',
    examples: [
      {
        at: '2023-03-06T16:38:01Z',
        belongs_to_id_reference: '0bbf1dd7-4235-4eca-8b1a-0db63572c735',
        belongs_to_kind: 'account',
        category: 'other',
        context: {},
        correspondent: 'LPCA',
        created_by_id_reference: '19455a3c-595f-457f-97b3-64a2b5aeae96',
        created_by_kind: 'admin',
        event_id: '01GTVS4FVS2KJDTPYH2WM6NAXF',
        note: 'Performed action: Positions split AMZN (long): 1.011266402\n',
        type: 'note_admin_event',
        visibility: 'internal',
      },
    ],
  },
)

export type AdminActionLegacyNote = Static<typeof AdminActionLegacyNoteSchema>

export const AdminActionLiquidationSchema = Type.Intersect(
  [
    AdminActionEventGeneralSchema,
    Type.Object({
      context: Type.Object(
        {
          available_qty: Type.Optional(Type.String()),
          error: Type.Optional(Type.String()),
          reason: Type.Optional(Type.String()),
          requested_qty: Type.Optional(Type.String()),
          symbol: Type.Optional(Type.String()),
        },
        { description: 'Variable schema type which depends on the type' },
      ),
      type: Type.Optional(
        Type.Literal('liquidation_admin_event', {
          description: 'Liquidation discriminator value.',
        }),
      ),
    }),
  ],
  {
    ref: 'AdminActionLiquidation',
    description: 'Represents structure of a Liquidation type AdminAction',
    examples: [
      {
        at: '2023-03-06T16:38:01Z',
        belongs_to_id_reference: '0bbf1dd7-4235-4eca-8b1a-0db63572c735',
        belongs_to_kind: 'account',
        category: 'accounts',
        context: {
          available_qty: '0.0001',
          error: '',
          reason: 'Liquidation due to real time risk',
          requested_qty: '0.0001',
          symbol: 'TSLA',
        },
        correspondent: 'LPCA',
        created_by_id_reference: '19455a3c-595f-457f-97b3-64a2b5aeae96',
        created_by_kind: 'admin',
        event_id: '01GTVS4FVS2KJDTPYH2WM6NAXF',
        note: 'Performed action: Position liquidated: Asset: TSLA, Quantity: 0.0001, Reason: Liquidation due to real time risk\n',
        type: 'liquidation_admin_event',
        visibility: 'external',
      },
    ],
  },
)

export type AdminActionLiquidation = Static<typeof AdminActionLiquidationSchema>

export const AdminActionTransactionCancelSchema = Type.Intersect(
  [
    AdminActionEventGeneralSchema,
    Type.Object({
      context: Type.Object(
        {
          entry_type: Type.Optional(Type.String()),
          external_id: Type.Optional(Type.String()),
          transaction_id: Type.Optional(Type.String({ format: 'uuid' })),
        },
        { description: 'Variable schema type which depends on the type' },
      ),
      type: Type.Optional(
        Type.Literal('transaction_cancel_admin_event', {
          description: 'Transaction cancel discriminator value.',
        }),
      ),
    }),
  ],
  {
    ref: 'AdminActionTransactionCancel',
    description: 'Represents structure of a TransactionCancel type AdminAction',
    examples: [
      {
        at: '2023-03-06T16:38:01Z',
        belongs_to_id_reference: '0bbf1dd7-4235-4eca-8b1a-0db63572c735',
        belongs_to_kind: 'account',
        category: 'accounts',
        context: {
          entry_type: 'JNLC',
          external_id: 'd5eede2c-1c08-45df-9800-87ad5eefc11f',
          transaction_id: 'fdf18af2-142b-409e-8aad-d1731e276af0',
        },
        correspondent: 'LPCA',
        created_by_id_reference: '19455a3c-595f-457f-97b3-64a2b5aeae96',
        created_by_kind: 'admin',
        event_id: '01GTVS4FVS2KJDTPYH2WM6NAXF',
        note: '"Transaction fdf18af2-142b-409e-8aad-d1731e276af0 cancelled for LPCA-12345678\n',
        type: 'transaction_cancel_admin_event',
        visibility: 'external',
      },
    ],
  },
)

export type AdminActionTransactionCancel = Static<typeof AdminActionTransactionCancelSchema>

export const AdminConfigurationsSchema = Type.Object(
  {
    acct_daily_transfer_limit: Type.Optional(
      Type.String({ description: 'Override the correspondent level daily transfer limits' }),
    ),
    allow_instant_ach: Type.Optional(
      Type.Boolean({ description: 'If true, the account is allowed to perform instant ACH' }),
    ),
    disable_algodash_access: Type.Optional(
      Type.Boolean({ description: 'If true, the account is allowed to access algo dash' }),
    ),
    disable_api_key: Type.Optional(
      Type.Boolean({ description: "If true, the account's API key will be disabled" }),
    ),
    disable_crypto: Type.Optional(
      Type.Boolean({ description: 'If true, the account is not allowed to trade cryptos' }),
    ),
    disable_day_trading: Type.Optional(
      Type.Boolean({
        description:
          'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
      }),
    ),
    disable_fractional: Type.Optional(
      Type.Boolean({
        description: 'If true, the account cannot create orders for fractional share positions',
      }),
    ),
    disable_shorting: Type.Optional(
      Type.Boolean({
        description: 'If true the account is not allowed to create short position orders',
      }),
    ),
    incoming_transfers_blocked: Type.Optional(
      Type.Boolean({ description: 'If true, incoming transfers to this account are rejected' }),
    ),
    max_margin_multiplier: Type.Optional(
      Type.String({
        description:
          'The max margin multiplier set by admin for this account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
      }),
    ),
    max_options_trading_level: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The max options trading level set by admin for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
      }),
    ),
    outgoing_transfers_blocked: Type.Optional(
      Type.Boolean({ description: 'If true, outgoing transfers from this account are rejected' }),
    ),
    restrict_to_liquidation_reasons: Type.Optional(RestrictToLiquidationReasonsSchema),
  },
  {
    ref: 'AdminConfigurations',
    description:
      'These configurations show account properties that are overridden either by Alpaca Broker Operations or an automated process.\n\nThese values cannot be modified by the Broker Partners.\n\nThis schema represents the current, effective value of each configuration (e.g. as returned by the get trading account endpoint). For the shape of the payloads broadcast by the **events** streaming API when these values change, see [AdminConfigurationsEvent](#/components/schemas/AdminConfigurationsEvent).',
  },
)

export type AdminConfigurations = Static<typeof AdminConfigurationsSchema>

export const AdvancedInstructionsSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Literal('DMA', {
        description:
          'The advanced routing algorithm to use for the order. Only `DMA` (Direct Market Access) is supported.',
        examples: ['DMA'],
      }),
    ),
    destination: Type.Optional(
      Type.Union([Type.Literal('IEX'), Type.Literal('MEMX')], {
        description: 'Target exchange for order execution. Required when `algorithm` is `DMA`.',
        examples: ['IEX'],
      }),
    ),
    display_qty: Type.Optional(
      Type.String({
        description:
          'Maximum shares displayed on the exchange at any time. Must be in round lot increments.',
        examples: ['100'],
      }),
    ),
  },
  {
    ref: 'AdvancedInstructions',
    description:
      'Advanced instructions for Direct Market Access (DMA) routing. When `algorithm` is `DMA`,\nthe order is routed directly to the exchange specified in `destination`. Note that this feature is only\navailable to partners/correspondents who have been enabled for DMA.',
    examples: [{ algorithm: 'DMA', destination: 'IEX', display_qty: '100' }],
  },
)

export type AdvancedInstructions = Static<typeof AdvancedInstructionsSchema>

export const AssetClassSchema = Type.Union(
  [
    Type.Literal('us_equity'),
    Type.Literal('us_option'),
    Type.Literal('us_index'),
    Type.Literal('crypto'),
    Type.Literal('crypto_perp'),
    Type.Literal('ipo'),
  ],
  {
    ref: 'AssetClass',
    description:
      'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
  },
)

export type AssetClass = Static<typeof AssetClassSchema>

export const AggregatePositionResponseSchema = Type.Object(
  {
    asset_type: Type.Optional(AssetClassSchema),
    closing_price: Type.Optional(
      Type.String({ description: 'EOD asset price per share at session close' }),
    ),
    cusip: Type.Optional(Type.String({ description: "Cusip (9 digits, can start with 0's)" })),
    long_market_value: Type.Optional(
      Type.String({
        description: "Aggregate notional dollar amount of the partner's long positions",
      }),
    ),
    long_qty: Type.Optional(
      Type.String({ description: 'Aggregate number of shares that the partner is long' }),
    ),
    num_accounts: Type.Optional(
      Type.Integer({
        description: 'Number of accounts that have a position in this asset (either long or short)',
      }),
    ),
    short_market_value: Type.Optional(
      Type.String({
        description: "Aggregate notional dollar amount of the partner's short positions",
      }),
    ),
    short_qty: Type.Optional(
      Type.String({ description: 'Aggregate number of shares that the partner is short' }),
    ),
    symbol: Type.Optional(Type.String({ description: 'Symbol of asset' })),
  },
  {
    ref: 'AggregatePositionResponse',
    examples: [
      {
        asset_type: 'us_equity',
        closing_price: '148.4700',
        cusip: '037833100',
        long_market_value: '148.4700',
        long_qty: '1',
        num_accounts: 1,
        short_market_value: '0',
        short_qty: '0',
        symbol: 'AAPL',
      },
    ],
  },
)

export type AggregatePositionResponse = Static<typeof AggregatePositionResponseSchema>

export const AnnouncementCASubTypeSchema = Type.Union(
  [
    Type.Literal('cash'),
    Type.Literal('stock'),
    Type.Literal('merger_update'),
    Type.Literal('merger_completion'),
    Type.Literal('stock_split'),
    Type.Literal('unit_split'),
    Type.Literal('reverse_split'),
    Type.Literal('recapitalization'),
    Type.Literal('spinoff'),
  ],
  {
    ref: 'AnnouncementCASubType',
    description:
      'Announcements have both a type and a subtype to categorize them. This model represents the lower level abstract "sub types" of Announcement. Please see the AnnouncementCAType model for higher level descriptions of the possible types\n\nPossible values are:\n\n- from the `dividend` type:\n  - **cash**\n\n    A cash payment based on the number of shares the account holds on the record date.\n  - **stock**\n\n    A stock payment based on the number of shares the account holds on the record date.\n\n- from the `merger` type:\n  - **merger_update**\n\n    An update to the terms of an upcoming merger. This can happen any number of times before the merger is completed and can be tracked by using the id parameter.\n\n  - **merger_completion**\n\n    A final update in the terms of the merger in which the initiating_symbol will acquire the target_symbol. Any previous terms updates for this announcement will have the same id value.\n\n- from the `split` type:\n  - **stock_split**\n\n    An increase in the number of shares outstanding with a decrease in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **unit_split**\n\n    A separation of a unit into its component securities. This announcement returns initiating_symbol, target_symbol, old_rate, and new_rate. It does not include the alternate security; that leg is on the corporate-actions and market-data unit-split records.\n  - **reverse_split**\n\n    A decrease in the number of shares outstanding with an increase in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **recapitalization**\n\n    A stock recapitalization, typically used by a company to adjust debt and equity ratios.\n\n- from the `spinoff` type:\n  - **spinoff**\n\n    A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
  },
)

export type AnnouncementCASubType = Static<typeof AnnouncementCASubTypeSchema>

export const AnnouncementCATypeSchema = Type.Union(
  [
    Type.Literal('dividend'),
    Type.Literal('merger'),
    Type.Literal('split'),
    Type.Literal('spinoff'),
  ],
  {
    ref: 'AnnouncementCAType',
    description:
      'Announcements have both a type and a subtype to categorize them. This model represents the higher level abstract "types" of Announcement. Please see the AnnouncementCASubType model for finer grain descriptions of the subtypes\n\nPossible values are:\n- dividend\n  can have `cash` and `stock` subtypes\n- merger\n  has `merger_update` and `merger_completion` sub types\n- split\n  has `stock_split`, `unit_split`, `reverse_split`, and `recapitalization` sub types\n- spinoff\n  currently has only the `spinoff` subtype and thus is just this higher level category for now. A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
    examples: ['dividend'],
  },
)

export type AnnouncementCAType = Static<typeof AnnouncementCATypeSchema>

export const AnnouncementSchema = Type.Object(
  {
    ca_sub_type: AnnouncementCASubTypeSchema,
    ca_type: AnnouncementCATypeSchema,
    cash: Type.Union([
      Type.String({
        minLength: 1,
        description:
          'The amount of cash to be paid per share held by an account on the record date.',
      }),
      Type.Null(),
    ]),
    corporate_action_id: Type.String({
      minLength: 1,
      description:
        "ID that remains consistent across all announcements for the same corporate action. Unlike 'id', this can be used to connect multiple announcements to see how the terms have changed throughout the lifecycle of the corporate action event.",
    }),
    declaration_date: Type.String({
      minLength: 1,
      description: 'Date the corporate action or subsequent terms update was announced.',
    }),
    ex_date: Type.Union([
      Type.String({
        minLength: 1,
        description:
          'The first date that purchasing a security will not result in a corporate action entitlement.',
      }),
      Type.Null(),
    ]),
    id: Type.String({ minLength: 1, description: 'ID that is specific to a single announcement.' }),
    initiating_original_cusip: Type.String({
      minLength: 1,
      description: 'CUSIP of the company initiating the announcement.',
    }),
    initiating_symbol: Type.String({
      minLength: 1,
      description: 'Symbol of the company initiating the announcement.',
    }),
    new_rate: Type.Union([
      Type.String({
        minLength: 1,
        description: 'The numerator to determine any quantity change ratios in positions.',
      }),
      Type.Null(),
    ]),
    old_rate: Type.Union([
      Type.String({
        minLength: 1,
        description: 'The denominator to determine any quantity change ratios in positions.',
      }),
      Type.Null(),
    ]),
    payable_date: Type.String({
      minLength: 1,
      description:
        'The date the announcement will take effect. On this date, account stock and cash balances are expected to be processed accordingly.',
    }),
    record_date: Type.Union([
      Type.String({
        minLength: 1,
        description:
          'The date an account must hold a settled position in the security in order to receive the corporate action entitlement.',
      }),
      Type.Null(),
    ]),
    target_original_cusip: Type.Union([
      Type.String({
        minLength: 1,
        description: 'CUSIP of the child company involved in the announcement.',
      }),
      Type.Null(),
    ]),
    target_symbol: Type.Union([
      Type.String({
        minLength: 1,
        description: 'Symbol of the child company involved in the announcement.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'Announcement',
    description:
      "The announcements endpoint contains public information on previous and upcoming dividends, mergers, spinoffs, and stock splits.\n\nAnnouncement data is made available through the API as soon as it is ingested by Alpaca, which is typically the following trading day after the declaration date. This provides insight into future account stock position and cash balance changes that will take effect on an announcement's payable date. Additionally, viewing previous announcement details can improve bookkeeping and reconciling previous account cash and position changes.",
    examples: [
      {
        ca_sub_type: 'cash',
        ca_type: 'dividend',
        cash: '0',
        corporate_action_id: '78467X109_AA22',
        declaration_date: '2021-12-19',
        ex_date: '2022-01-21',
        id: 'bebc5ece-34be-47e9-b944-687e69a102be',
        initiating_original_cusip: '252787106',
        initiating_symbol: 'DIA',
        new_rate: '1',
        old_rate: '1',
        payable_date: '2022-02-14',
        record_date: '2022-01-24',
        target_original_cusip: '252787106',
        target_symbol: 'DIA',
      },
    ],
  },
)

export type Announcement = Static<typeof AnnouncementSchema>

export const ExchangeSchema = Type.Union(
  [
    Type.Literal('AMEX'),
    Type.Literal('ARCA'),
    Type.Literal('BATS'),
    Type.Literal('NYSE'),
    Type.Literal('NASDAQ'),
    Type.Literal('NYSEARCA'),
    Type.Literal('OTC'),
    Type.Literal('TXSE'),
    Type.Literal('CRYPTO'),
    Type.Literal('ERSX'),
    Type.Literal('CRXL'),
    Type.Literal('ASCX'),
    Type.Literal('INDEX'),
    Type.Literal(''),
  ],
  {
    ref: 'Exchange',
    description:
      'Represents the exchange where an asset is traded.\n\nFor Stocks:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nFor Crypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nFor crypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
    examples: ['NASDAQ'],
  },
)

export type Exchange = Static<typeof ExchangeSchema>

export const AssetSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ptp_no_exception'),
          Type.Literal('ptp_with_exception'),
          Type.Literal('ipo'),
          Type.Literal('has_options'),
          Type.Literal('options_late_close'),
          Type.Literal('fractional_eh_enabled'),
          Type.Literal('overnight_tradable'),
          Type.Literal('overnight_halted'),
        ]),
        {
          description:
            "Unique characteristics of the asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
          examples: [['ptp_no_exception', 'ipo']],
        },
      ),
    ),
    borrow_status: Type.Optional(
      Type.Union([Type.Literal('easy_to_borrow'), Type.Literal('hard_to_borrow')], {
        description:
          'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
        examples: ['easy_to_borrow'],
      }),
    ),
    class: AssetClassSchema,
    exchange: ExchangeSchema,
    fractionable: Type.Boolean({ description: 'Asset is fractionable or not', examples: [true] }),
    id: Type.String({
      format: 'uuid',
      description:
        'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v1/options/contracts/{symbol_or_id}`.\n',
      examples: ['904837e3-3b76-47ec-b432-046db621571b'],
    }),
    maintenance_margin_requirement: Type.Optional(
      Type.Number({
        description:
          '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
        deprecated: true,
      }),
    ),
    margin_requirement_long: Type.String({
      description:
        "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
      examples: ['100'],
    }),
    margin_requirement_short: Type.String({
      description:
        "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
      examples: ['30'],
    }),
    marginable: Type.Boolean({ description: 'Asset is marginable or not', examples: [true] }),
    min_order_size: Type.Optional(
      Type.String({ description: 'Minimum order size.  Field available for crypto only.' }),
    ),
    min_trade_increment: Type.Optional(
      Type.String({
        description:
          'Amount a trade quantity can be incremented by. Field available for crypto only.',
      }),
    ),
    name: Type.String({
      description: 'The official name of the asset',
      examples: ['Apple Inc. Common Stock'],
    }),
    price_increment: Type.Optional(
      Type.String({
        description: 'Amount the price can be incremented by. Field available for crypto only.',
      }),
    ),
    shortable: Type.Boolean({ description: 'Asset is shortable or not', examples: [true] }),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'active or inactive',
      examples: ['active'],
    }),
    symbol: Type.String({ description: 'The symbol of the asset', examples: ['AAPL'] }),
    tradable: Type.Boolean({ description: 'Asset is tradable on Alpaca or not', examples: [true] }),
  },
  {
    ref: 'Asset',
    description:
      'Assets are sorted by asset class, exchange and symbol. Some assets are not tradable with Alpaca. These assets will be marked with the flag tradable=false',
  },
)

export type Asset = Static<typeof AssetSchema>

export const AssetEntryRequirementsSchema = Type.Object(
  {
    regt_long: Type.Optional(
      Type.String({
        description:
          "The percentage of the asset's market value required as Reg T (2x) buying power to open a long position",
        examples: ['0.5'],
      }),
    ),
    regt_short: Type.Optional(
      Type.String({
        description:
          "The percentage of the asset's market value required as Reg T (2x) buying power to open a short position",
        examples: ['0.5'],
      }),
    ),
    symbol: Type.String({
      description: 'The symbol (or asset id) of the requested asset',
      examples: ['AAPL'],
    }),
  },
  {
    ref: 'AssetEntryRequirements',
    description:
      'Defines the necessary conditions that must be met to initiate a position for a specific asset',
  },
)

export type AssetEntryRequirements = Static<typeof AssetEntryRequirementsSchema>

export const AuthorizeOAuthTokenResponseSchema = Type.Object(
  {
    client_id: Type.String({ minLength: 1, description: 'OAuth `client_id`' }),
    code: Type.String({ minLength: 1, description: 'OAuth code to exchange with token' }),
    redirect_uri: Type.String({ minLength: 1, description: 'Redirect URI of OAuth flow' }),
    scope: Type.String({ description: 'Granted scopes' }),
  },
  {
    ref: 'AuthorizeOAuthTokenResponse',
    description: '',
    examples: [
      {
        client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
        code: '912b5502-c983-40f7-a01d-6a66f13a754d',
        redirect_uri: 'http://localhost',
        scope: '',
      },
    ],
  },
)

export type AuthorizeOAuthTokenResponse = Static<typeof AuthorizeOAuthTokenResponseSchema>

export const BankAdditionalFieldsSchema = Type.Object(
  {
    intermediary_bank1_bic: Type.Optional(
      Type.String({
        description:
          'The primary intermediary (correspondent) bank to be used when routing the international wire transfer to the beneficiary bank.',
      }),
    ),
    intermediary_bank2_bic: Type.Optional(
      Type.String({
        description:
          'An additional intermediary bank to be used if the wire transfer requires multiple correspondent banks before reaching the beneficiary bank.',
      }),
    ),
    intermediary_bank3_bic: Type.Optional(
      Type.String({
        description:
          'A tertiary intermediary bank used in complex international wire routes that require three correspondent banks prior to reaching the beneficiary bank.',
      }),
    ),
  },
  {
    ref: 'BankAdditionalFields',
    description:
      'Additional wire instructions used to explicitly specify intermediary (correspondent) banks for international wire transfers. If omitted, intermediary banks may be automatically selected by downstream institutions, which can result in delays or additional charges.\n',
  },
)

export type BankAdditionalFields = Static<typeof BankAdditionalFieldsSchema>

export const BankSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ format: 'uuid' })),
    account_number: Type.String(),
    bank_code: Type.String({ description: '9-Digit ABA RTN (Routing Number) or BIC' }),
    bank_code_type: Type.Union([Type.Literal('ABA'), Type.Literal('BIC')], {
      description: 'ABA (Domestic) or BIC (International)',
    }),
    city: Type.Optional(Type.String({ description: 'Only for international banks' })),
    country: Type.Optional(Type.String({ description: 'Only for international banks' })),
    created_at: Type.String({
      format: 'date-time',
      description: 'Format: 2020-01-01T01:01:01Z',
      examples: ['2021-03-16T18:38:01.942282Z'],
    }),
    extra_fields: Type.Optional(BankAdditionalFieldsSchema),
    id: Type.String({ format: 'uuid', examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    name: Type.String({ description: 'Name of recipient bank' }),
    postal_code: Type.Optional(Type.String({ description: 'Only for international banks' })),
    state_province: Type.Optional(Type.String({ description: 'Only for international banks' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('QUEUED'),
          Type.Literal('SENT_TO_CLEARING'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
          Type.Literal('CANCELED'),
        ],
        { description: 'QUEUED, SENT_TO_CLEARING, APPROVED, REJECTED, CANCELED' },
      ),
    ),
    street_address: Type.Optional(Type.String({ description: 'Only for international banks' })),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Format: 2020-01-01T01:01:01Z',
      examples: ['2021-03-16T18:38:01.942282Z'],
    }),
  },
  {
    ref: 'Bank',
    examples: [
      {
        account_id: '56712986-9ff7-4d8f-8e52-077e099e533e',
        account_number: '123456789abc',
        bank_code: '123456789',
        bank_code_type: 'ABA',
        city: '',
        country: '',
        created_at: '2022-02-11T21:35:19.268681613Z',
        id: '8475c676-68e3-4cfc-a683-9ca2f47a6172',
        name: 'Bank XYZ',
        postal_code: '',
        state_province: '',
        status: 'QUEUED',
        street_address: '',
        updated_at: '2022-02-11T21:35:19.268681613Z',
      },
    ],
  },
)

export type Bank = Static<typeof BankSchema>

export const BatchCreateFundingWalletRequestSchema = Type.Object(
  {
    account_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of UUID account ids which will have funding wallets created',
      }),
    ),
  },
  { ref: 'BatchCreateFundingWalletRequest' },
)

export type BatchCreateFundingWalletRequest = Static<typeof BatchCreateFundingWalletRequestSchema>

export const FundingWalletStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('pending'), Type.Literal('disabled')],
  {
    ref: 'FundingWalletStatus',
    description:
      'Status:\n * `active`: The funding wallet is ready\n * `pending`: The funding wallet is being processed\n * `disabled`: The funding wallet is disabled\n',
  },
)

export type FundingWalletStatus = Static<typeof FundingWalletStatusSchema>

export const FundingWalletSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    created_at: Type.String({ format: 'date-time' }),
    status: FundingWalletStatusSchema,
  },
  { ref: 'FundingWallet' },
)

export type FundingWallet = Static<typeof FundingWalletSchema>

export const BatchCreateFundingWalletResponseSchema = Type.Object(
  { funding_wallets: Type.Optional(Type.Array(FundingWalletSchema)) },
  { ref: 'BatchCreateFundingWalletResponse' },
)

export type BatchCreateFundingWalletResponse = Static<typeof BatchCreateFundingWalletResponseSchema>

export const BatchJournalRequestSchema = Type.Object(
  {
    correspondent: Type.Optional(
      Type.String({ description: 'The 4-character correspondent code', examples: ['LPCA'] }),
    ),
    entries: Type.Array(
      Type.Object({
        amount: Type.Union([
          Type.String({ description: "Journal amount in the entry's `currency`" }),
          Type.Null(),
        ]),
        currency: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies. All entries in a batch should use the same currency.",
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.String({ description: 'Journal entry description, gets returned in the response' }),
        ),
        qty: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        symbol: Type.Optional(Type.String()),
        to_account: Type.String({
          format: 'uuid',
          description: 'The ID of the account that you want to journal funds into',
        }),
        transmitter_account_number: Type.Optional(
          Type.String({
            description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters',
          }),
        ),
        transmitter_address: Type.Optional(
          Type.String({
            description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters',
          }),
        ),
        transmitter_financial_institution: Type.Optional(
          Type.String({
            description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters',
          }),
        ),
        transmitter_name: Type.Optional(
          Type.String({
            description: 'Only valid for JNLC journals. Null for JNLS. Max 255 characters.',
          }),
        ),
        transmitter_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
      }),
      {
        minItems: 1,
        description:
          'An array of objects describing which accounts you want to move funds into and how much to move into each account',
      },
    ),
    entry_type: Type.Literal('JNLC', { description: 'Only supports `JNLC` for now' }),
    from_account: Type.String({
      format: 'uuid',
      description:
        'The account id that is the originator of the funds being moved. Most likely is your Sweep Firm Account',
    }),
  },
  {
    ref: 'BatchJournalRequest',
    description:
      'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a request of many Journals out of one account to many others at once.',
  },
)

export type BatchJournalRequest = Static<typeof BatchJournalRequestSchema>

export const JournalStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('canceled'),
    Type.Literal('executed'),
    Type.Literal('activity_created'),
    Type.Literal('queued'),
    Type.Literal('rejected'),
    Type.Literal('deleted'),
    Type.Literal('refused'),
    Type.Literal('sent_to_clearing'),
    Type.Literal('correct'),
  ],
  {
    ref: 'JournalStatus',
    description:
      "Represents the status that a Journal instance can be in.\n\n**Current Values**\n\nqueued\tJournal in queue to be processed. Journal is not processed yet.\n\nsent_to_clearing\tJournal sent to be processed by Alpaca's booking system. The journal is not processed yet.\n\npending\t    Journal pending to be processed as it requires manual approval from Alpaca operations (for example due to hitting JNLC daily limits).\n\nexecuted\tJournal executed and balances updated for both sides of \nthe journal transaction. This is not a final status, journals can be reversed if there is an error.\n\nactivity_created\tNon-trade activity has been created for journal (JNLC v2-only).\n\nrejected\tJournal rejected. Please try again.\n\ncanceled\tJournal canceled. This is a **FINAL** status.\n\nrefused\tJournal refused. Please try again.\n\ndeleted\tJournal deleted. This is a **FINAL** status.\n\ncorrect\tJournal is corrected. Previously executed journal is cancelled and a new journal is corrected amount is created. This is a **FINAL** status.",
  },
)

export type JournalStatus = Static<typeof JournalStatusSchema>

export const TransmitterInfoSchema = Type.Object(
  {
    originator_bank_account_number: Type.Optional(
      Type.String({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      }),
    ),
    originator_bank_name: Type.Optional(
      Type.String({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      }),
    ),
    originator_city: Type.Optional(Type.String()),
    originator_country: Type.Optional(
      Type.String({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      }),
    ),
    originator_full_name: Type.Optional(
      Type.String({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      }),
    ),
    originator_postal_code: Type.Optional(Type.String()),
    originator_state: Type.Optional(Type.String()),
    originator_street_address: Type.Optional(Type.String()),
    other_identifying_information: Type.Optional(
      Type.String({
        description:
          "Used to facilitate transfer lookup in the event it is required. Recommended to be the originating bank's reference number for the transfer\n",
      }),
    ),
  },
  {
    ref: 'TransmitterInfo',
    description:
      'Information about the transmitter to satisfy travel rule requirements. Required if the requesting correspondent qualifies as a financial institution\n',
  },
)

export type TransmitterInfo = Static<typeof TransmitterInfoSchema>

export const JournalBaseSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The creation time when supplied by the endpoint.',
      }),
    ),
    currency: Type.String({ description: 'Currency denomination of the journal.' }),
    description: Type.String({ description: 'The journal description.' }),
    from_account: Type.String({
      format: 'uuid',
      description: 'The account ID that initiated the journal.',
    }),
    id: Type.String({ format: 'uuid', description: 'The journal ID.' }),
    net_amount: Type.Union([
      Type.String({ description: 'The cash amount, or null when not applicable.' }),
      Type.Null(),
    ]),
    price: Type.Union([
      Type.String({ description: 'The journaled security price, or null when not applicable.' }),
      Type.Null(),
    ]),
    qty: Type.Union([
      Type.String({ description: 'The journaled security quantity, or null when not applicable.' }),
      Type.Null(),
    ]),
    settle_date: Type.Union([
      Type.String({
        format: 'date',
        description: 'The settlement date, or null until one is assigned.',
      }),
      Type.Null(),
    ]),
    status: JournalStatusSchema,
    symbol: Type.Union([
      Type.String({ description: 'The journaled security symbol, or null for a cash journal.' }),
      Type.Null(),
    ]),
    system_date: Type.Union([
      Type.String({
        format: 'date',
        description: 'The booking-system date, or null until one is assigned.',
      }),
      Type.Null(),
    ]),
    to_account: Type.String({
      format: 'uuid',
      description: 'The account ID that received the journal.',
    }),
    transmitter_info: Type.Optional(TransmitterInfoSchema),
  },
  {
    ref: 'JournalBase',
    description: 'Shared response fields returned for cash and securities journals.',
  },
)

export type JournalBase = Static<typeof JournalBaseSchema>

export const JNLCSchema = Type.Intersect(
  [
    JournalBaseSchema,
    Type.Object({
      entry_type: Type.Literal('JNLC', { description: 'Cash journal discriminator value.' }),
      transmitter_account_number: Type.Optional(
        Type.String({
          maxLength: 255,
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
      transmitter_address: Type.Optional(
        Type.String({
          maxLength: 255,
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
      transmitter_financial_institution: Type.Optional(
        Type.String({
          maxLength: 255,
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
      transmitter_name: Type.Optional(
        Type.String({
          maxLength: 255,
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
      transmitter_timestamp: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'Optional for JNLC journals. RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
    }),
  ],
  {
    ref: 'JNLC',
    description: 'A cash journal response with all shared Journal fields.',
    examples: [
      {
        currency: 'USD',
        description: '',
        entry_type: 'JNLC',
        from_account: '8f8c8cee-2591-4f83-be12-82c659b5e748',
        id: '56f106e5-25a4-4eee-96fa-25bb05dc86bc',
        net_amount: '1000',
        price: null,
        qty: null,
        settle_date: null,
        status: 'pending',
        symbol: null,
        system_date: null,
        to_account: '399f85f1-cbbd-4eaa-a934-70027fb5c1de',
      },
    ],
  },
)

export type JNLC = Static<typeof JNLCSchema>

export const BatchJournalResponseJNLCSchema = Type.Intersect(
  [
    JNLCSchema,
    Type.Object({
      error_message: Type.Optional(
        Type.String({
          minLength: 1,
          description:
            'Description of why this journal transaction failed. Omitted for successful results.',
        }),
      ),
    }),
  ],
  {
    ref: 'BatchJournalResponseJNLC',
    description: 'A cash journal result returned by the forward batch endpoint.',
    examples: [
      {
        currency: 'USD',
        description: '',
        entry_type: 'JNLC',
        from_account: '8f8c8cee-2591-4f83-be12-82c659b5e748',
        id: '56f106e5-25a4-4eee-96fa-25bb05dc86bc',
        net_amount: '1000',
        price: null,
        qty: null,
        settle_date: null,
        status: 'pending',
        symbol: null,
        system_date: null,
        to_account: '399f85f1-cbbd-4eaa-a934-70027fb5c1de',
      },
      {
        currency: 'USD',
        description: '',
        entry_type: 'JNLC',
        error_message: 'The destination account is not eligible to receive this journal.',
        from_account: '8f8c8cee-2591-4f83-be12-82c659b5e748',
        id: 'c79bcd51-4bea-4d1d-9b3c-f37f5035b8f7',
        net_amount: '250',
        price: null,
        qty: null,
        settle_date: null,
        status: 'refused',
        symbol: null,
        system_date: null,
        to_account: 'd5f7dbea-cb40-4ea6-a56d-e30d572ee84f',
      },
    ],
  },
)

export type BatchJournalResponseJNLC = Static<typeof BatchJournalResponseJNLCSchema>

export const JNLSSchema = Type.Intersect(
  [
    JournalBaseSchema,
    Type.Object({
      entry_type: Type.Literal('JNLS', { description: 'Securities journal discriminator value.' }),
    }),
  ],
  {
    ref: 'JNLS',
    description: 'A securities journal response with all shared Journal fields.',
    examples: [
      {
        currency: 'USD',
        description: 'this is a test journal',
        entry_type: 'JNLS',
        from_account: '8f4f3d11-4483-4199-840f-6c5fe0b7ca24',
        id: 'f45f67e8-d1fc-4136-aa4f-cf4460aecdfc',
        net_amount: null,
        price: '128.23',
        qty: '0.5',
        settle_date: '2020-12-24',
        status: 'executed',
        symbol: 'AAPL',
        system_date: '2020-12-24',
        to_account: 'a7a7e666-6f2a-433c-8c33-17b66b8941fa',
      },
    ],
  },
)

export type JNLS = Static<typeof JNLSSchema>

export const BatchJournalResponseJNLSSchema = Type.Intersect(
  [
    JNLSSchema,
    Type.Object({
      error_message: Type.Optional(
        Type.String({
          minLength: 1,
          description:
            'Description of why this journal transaction failed. Omitted for successful results.',
        }),
      ),
    }),
  ],
  {
    ref: 'BatchJournalResponseJNLS',
    description:
      'A securities journal result that preserves discriminator-complete batch response modeling, although current public batch requests support JNLC only.',
    examples: [
      {
        currency: 'USD',
        description: 'this is a test journal',
        entry_type: 'JNLS',
        from_account: '8f4f3d11-4483-4199-840f-6c5fe0b7ca24',
        id: 'f45f67e8-d1fc-4136-aa4f-cf4460aecdfc',
        net_amount: null,
        price: '128.23',
        qty: '0.5',
        settle_date: '2020-12-24',
        status: 'executed',
        symbol: 'AAPL',
        system_date: '2020-12-24',
        to_account: 'a7a7e666-6f2a-433c-8c33-17b66b8941fa',
      },
    ],
  },
)

export type BatchJournalResponseJNLS = Static<typeof BatchJournalResponseJNLSSchema>

export const BatchJournalResponseSchema = Type.Union(
  [
    Type.Intersect([
      BatchJournalResponseJNLCSchema,
      Type.Object({ entry_type: Type.Literal('JNLC') }),
    ]),
    Type.Intersect([
      BatchJournalResponseJNLSSchema,
      Type.Object({ entry_type: Type.Literal('JNLS') }),
    ]),
  ],
  {
    ref: 'BatchJournalResponse',
    description:
      'A forward batch journal result selected by `entry_type`, with an optional non-empty failure message.',
    examples: [
      {
        currency: 'USD',
        description: '',
        entry_type: 'JNLC',
        from_account: '8f8c8cee-2591-4f83-be12-82c659b5e748',
        id: '56f106e5-25a4-4eee-96fa-25bb05dc86bc',
        net_amount: '1000',
        price: null,
        qty: null,
        settle_date: null,
        status: 'pending',
        symbol: null,
        system_date: null,
        to_account: '399f85f1-cbbd-4eaa-a934-70027fb5c1de',
      },
      {
        currency: 'USD',
        description: 'this is a test journal',
        entry_type: 'JNLS',
        from_account: '8f4f3d11-4483-4199-840f-6c5fe0b7ca24',
        id: 'f45f67e8-d1fc-4136-aa4f-cf4460aecdfc',
        net_amount: null,
        price: '128.23',
        qty: '0.5',
        settle_date: '2020-12-24',
        status: 'executed',
        symbol: 'AAPL',
        system_date: '2020-12-24',
        to_account: 'a7a7e666-6f2a-433c-8c33-17b66b8941fa',
      },
      {
        currency: 'USD',
        description: '',
        entry_type: 'JNLC',
        error_message: 'The destination account is not eligible to receive this journal.',
        from_account: '8f8c8cee-2591-4f83-be12-82c659b5e748',
        id: 'c79bcd51-4bea-4d1d-9b3c-f37f5035b8f7',
        net_amount: '250',
        price: null,
        qty: null,
        settle_date: null,
        status: 'refused',
        symbol: null,
        system_date: null,
        to_account: 'd5f7dbea-cb40-4ea6-a56d-e30d572ee84f',
      },
    ],
  },
)

export type BatchJournalResponse = Static<typeof BatchJournalResponseSchema>

export const CIPResultSchema = Type.Union([Type.Literal('clear'), Type.Literal('consider')], {
  ref: 'CIPResult',
  description: 'The result of the check. Either `clear` or `consider`.',
})

export type CIPResult = Static<typeof CIPResultSchema>

export const CIPStatusSchema = Type.Union([Type.Literal('complete'), Type.Literal('withdrawn')], {
  ref: 'CIPStatus',
  description: 'An enum representing the status of the CIPInfo\n\n"complete"\n\n"withdrawn"',
})

export type CIPStatus = Static<typeof CIPStatusSchema>

export const CIPDocumentSchema = Type.Object(
  {
    age_validation: Type.Optional(CIPResultSchema),
    comprised_document: Type.Optional(CIPResultSchema),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Datetime for when this check was done' }),
    ),
    data_comparison: Type.Optional(CIPResultSchema),
    data_comparison_breakdown: Type.Optional(
      Type.String({
        description:
          'json object representing the results of the various sub-checks\n          done when calculating the result on `data_comparison`. Example: {"date_of_birth": "clear",\n          "date_of_expiry": "clear" "document_numbers": "clear", "document_type": "clear", "first_name": "clear",\n          "gender": "clear", "issuing_country": "clear", "last_name": "clear"}',
      }),
    ),
    date_of_birth: Type.Optional(
      Type.String({ format: 'date', description: 'Datetime for when this check was done' }),
    ),
    date_of_expiry: Type.Optional(
      Type.String({ format: 'date', description: 'Datetime for when this check was done' }),
    ),
    document_numbers: Type.Optional(
      Type.Array(Type.String(), { description: 'Number of the document that was checked' }),
    ),
    document_type: Type.Optional(
      Type.String({ description: 'Type of the document that was checked' }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'First name extracted from the document' }),
    ),
    gender: Type.Optional(Type.String({ description: 'Gender info extracted from the document' })),
    id: Type.String({ description: 'Your internal ID of check' }),
    image_integrity: Type.Optional(CIPResultSchema),
    image_integrity_breakdown: Type.Optional(
      Type.String({
        description:
          'json object representing the results of the various sub-checks done\n          when calculating the result on `image_integrity`. Example: example: {"colour_picture": "clear",\n          "conclusive_document_quality": "clear", "image_quality": "clear", "supported_document": "clear"}',
      }),
    ),
    issuing_country: Type.Optional(
      Type.String({ description: 'Country for which issued the document' }),
    ),
    last_name: Type.Optional(Type.String({ description: 'Last name extracted from the document' })),
    nationality: Type.Optional(
      Type.String({ description: 'Nationality extracted from the document' }),
    ),
    police_record: Type.Optional(CIPStatusSchema),
    result: Type.Optional(CIPResultSchema),
    status: Type.Optional(CIPStatusSchema),
    visual_authenticity: Type.Optional(
      Type.String({
        description:
          'json object representing the various sub-checks done when determining\n          whether visual (non-textual) elements are correct given the document type. Example: {\n          "digital_tampering": "clear", "face_detection": "clear", "fonts": "clear", "original_document_present":\n          "clear", "picture_face_integrity": "clear", "security_features": "clear", "template": "clear"}',
      }),
    ),
  },
  {
    ref: 'CIPDocument',
    description: 'Represents results of checking a document for CIPInfo\n',
    examples: [
      {
        created_at: '2021-06-10T15:37:03Z',
        id: '55B9931A-3BE6-4BC0-9BDD-0B954E4A4632',
        image_integrity: 'clear',
        result: 'clear',
        status: 'complete',
      },
    ],
  },
)

export type CIPDocument = Static<typeof CIPDocumentSchema>

export const CIPIdentitySchema = Type.Object(
  {
    address: Type.Optional(CIPResultSchema),
    address_breakdown: Type.Optional(
      Type.String({
        description:
          'a json object representing the breakdown of the `address` field. For example:\n          {"credit_agencies": {"result": "clear","properties":{"number_of_matches":"1"}}',
      }),
    ),
    created_at: Type.Optional(
      Type.String({ description: 'datetime when identity check happened' }),
    ),
    date_of_birth: Type.Optional(CIPResultSchema),
    date_of_birth_breakdown: Type.Optional(
      Type.String({
        description:
          'a json object representing the breakdown of the `date_of_birth` field.\n          For example: example: {"credit_agencies":{"result": "clear","properties": {"number_of_matches": "1"}}',
      }),
    ),
    id: Type.String({ description: 'Your internal ID of check' }),
    matched_address: Type.Optional(CIPResultSchema),
    matched_addresses: Type.Optional(
      Type.String({ description: 'datetime when identity check happened' }),
    ),
    result: Type.Optional(CIPResultSchema),
    sources: Type.Optional(CIPResultSchema),
    sources_breakdown: Type.Optional(
      Type.String({
        description:
          'a json object representing the breakdown of `sources` field. For example:\n          {"total_sources": {"result": "clear","properties": {"total_number_of_sources": "3"}}}',
      }),
    ),
    status: Type.Optional(CIPStatusSchema),
    tax_id: Type.Optional(CIPResultSchema),
    tax_id_breakdown: Type.Optional(
      Type.String({
        description: 'a json object representing the breakdown of the `tax_id` field',
      }),
    ),
  },
  {
    ref: 'CIPIdentity',
    examples: [
      {
        address: 'clear',
        created_at: '2021-06-10T15:37:03Z',
        date_of_birth: 'clear',
        id: '28E1CCE8-1B1A-4472-9AD4-C6C5B7C3A6AF',
        result: 'clear',
        sources: 'clear',
        status: 'complete',
      },
    ],
  },
)

export type CIPIdentity = Static<typeof CIPIdentitySchema>

export const CIPKYCSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description: 'Concatenated street address, city, state and country of applicant',
      }),
    ),
    applicant_name: Type.Optional(
      Type.String({ description: 'Given and family name of applicant' }),
    ),
    approval_status: Type.Optional(
      Type.Union([Type.Literal('approved'), Type.Literal('rejected')], {
        description: 'Approval status of KYC check',
        examples: ['approved'],
      }),
    ),
    approved_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Reason for approving this KYC check' }),
    ),
    approved_by: Type.Optional(
      Type.String({ description: 'Identifier of who approved KYC check' }),
    ),
    approved_reason: Type.Optional(
      Type.String({ description: 'Datetime that this KYC check was approved' }),
    ),
    check_completed_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'completion datetime of KYC check' }),
    ),
    check_initiated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'start datetime of KYC check' }),
    ),
    country_of_residency: Type.Optional(
      Type.String({ description: 'country for `address` field' }),
    ),
    date_of_birth: Type.Optional(Type.String({ format: 'date', description: 'DOB of applicant' })),
    email_address: Type.Optional(Type.String({ description: 'email address of applicant' })),
    id: Type.String({ format: 'uuid', description: 'Your internal ID of check' }),
    ip_address: Type.Optional(
      Type.String({ description: 'IP address of applicant at time of KYC check' }),
    ),
    kyc_completed_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Datetime that KYC check was completed at' }),
    ),
    nationality: Type.Optional(Type.String({ description: 'nationality of applicant' })),
    postal_code: Type.Optional(Type.String({ description: 'postal code for `address` field' })),
    risk_categories: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of risk categories returned by the KYC provider or assessed',
      }),
    ),
    risk_level: Type.Optional(
      Type.String({ description: 'Overall risk level returned by KYC provider or assessed' }),
    ),
    risk_score: Type.Optional(
      Type.Integer({ description: 'Overall risk score returned by KYC provider or assessed' }),
    ),
  },
  {
    ref: 'CIPKYC',
    description: 'Represents Know Your Customer (KYC) info for a CIPInfo',
    examples: [
      {
        address: '42 Faux St',
        applicant_name: 'John Doe',
        approval_status: 'approved',
        approved_at: '2021-06-10T15:38:03Z',
        approved_by: 'Jane Doe',
        check_completed_at: '2021-06-10T15:37:03Z',
        check_initiated_at: '2021-06-10T15:37:03Z',
        country_of_residency: 'USA',
        date_of_birth: '1970-12-01',
        email_address: 'johndoe@example.com',
        id: 'CBDAD1C4-1047-450E-BAE5-B6C406F509B4',
        id_number: 'jd0000123456789',
        ip_address: '127.0.0.1',
        kyc_completed_at: '2021-06-10T15:37:03Z',
        nationality: 'American',
        postal_code: '94401',
        risk_level: 'LOW',
      },
    ],
  },
)

export type CIPKYC = Static<typeof CIPKYCSchema>

export const CIPPhotoSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'datetime of when the check happened' })),
    face_comparison: Type.Optional(CIPResultSchema),
    face_comparison_breakdown: Type.Optional(
      Type.String({
        description:
          'a json object representing the breakdown of sub-checks done in\n          `face_comparison`. Example: {"face_match":{"result": "clear","properties":{"score": "80"}}}',
      }),
    ),
    id: Type.String({ description: 'Your internal ID of the check' }),
    image_integrity: Type.Optional(CIPResultSchema),
    image_integrity_breakdown: Type.Optional(
      Type.String({
        description:
          'a json object representing the breakdown of sub-checks done in\n          `image_integrity`. Example  {"face_detected":{"result": "clear"},"source_integrity": {"result": "clear"}}',
      }),
    ),
    result: Type.Optional(CIPResultSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('complete'), Type.Literal('withdrawn')], {
        description: 'Overall status of the check. Either `complete` or `withdrawn`.',
      }),
    ),
    visual_authenticity: Type.Optional(CIPResultSchema),
    visual_authenticity_breakdown: Type.Optional(
      Type.String({
        description:
          'a json object representing the breakdown of sub-checks don in\n          `visual_authenticity`. Example {"spoofing_detection": {"result": "clear","properties": {"score": "26"}}}}',
      }),
    ),
  },
  {
    ref: 'CIPPhoto',
    description: 'Represents the results of checking a Photo for CIPInfo',
    examples: [
      {
        created_at: '2021-06-10T15:37:03Z',
        face_comparison: 'clear',
        id: '0DD13020-F0FD-4B5A-B58F-BC1885E90A6D',
        result: 'clear',
        status: 'complete',
      },
    ],
  },
)

export type CIPPhoto = Static<typeof CIPPhotoSchema>

export const CIPProviderSchema = Type.String({
  ref: 'CIPProvider',
  description:
    'KYC provider name. Examples:\n\n"alloy"   - ALLOY\n"trulioo" - TRULIOO\n"onfido"  - ONFIDO\n"veriff"  - VERIFF\n"jumio"   - JUMIO\n"getmati" - GETMATI',
})

export type CIPProvider = Static<typeof CIPProviderSchema>

export const CIPWatchlistSchema = Type.Object(
  {
    adverse_media: Type.Optional(CIPResultSchema),
    created_at: Type.Optional(Type.String({ description: 'datetime when check happened' })),
    id: Type.String({ description: 'Your internal ID of check' }),
    monitored_lists: Type.Optional(CIPResultSchema),
    politically_exposed_person: Type.Optional(CIPResultSchema),
    records: Type.Optional(
      Type.String({ description: 'a json object. Example [{"text": "Record info"}]' }),
    ),
    result: Type.Optional(CIPResultSchema),
    sanction: Type.Optional(CIPResultSchema),
    status: Type.Optional(CIPStatusSchema),
  },
  {
    ref: 'CIPWatchlist',
    description:
      'Represents the result of checking to see if the applicant is in any watchlists for a CIPInfo',
    examples: [
      {
        adverse_media: 'clear',
        created_at: '2021-06-10T15:37:03Z',
        id: '7572B870-EB4C-46A2-8B88-509194CCEE7E',
        monitored_lists: 'clear',
        politically_exposed_person: 'clear',
        result: 'clear',
        sanction: 'clear',
        status: 'complete',
      },
    ],
  },
)

export type CIPWatchlist = Static<typeof CIPWatchlistSchema>

export const CIPInfoSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'UUID of the Account instance this CIPInfo is for',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    document: Type.Optional(CIPDocumentSchema),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'ID of this CIPInfo' })),
    identity: Type.Optional(CIPIdentitySchema),
    kyc: Type.Optional(CIPKYCSchema),
    photo: Type.Optional(CIPPhotoSchema),
    provider_name: Type.Optional(
      Type.Array(CIPProviderSchema, {
        description: 'List of KYC providers this information came from',
      }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    watchlist: Type.Optional(CIPWatchlistSchema),
  },
  {
    ref: 'CIPInfo',
    description: 'Customer Identification Program (CIP) information for an account applicant.',
  },
)

export type CIPInfo = Static<typeof CIPInfoSchema>

export const ClosePositionErrorSchema = Type.Object(
  {
    available: Type.Optional(
      Type.String({
        description:
          'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
      }),
    ),
    code: Type.String({
      description:
        'Alpaca error code, such as `"40310000"`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
    }),
    existing_qty: Type.Optional(
      Type.String({
        description:
          'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
      }),
    ),
    held_for_options: Type.Optional(
      Type.String({
        description:
          'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
      }),
    ),
    held_for_orders: Type.Optional(
      Type.String({
        description:
          'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
      }),
    ),
    message: Type.String({ description: 'Human-readable reason for the rejection.' }),
    symbol: Type.Optional(
      Type.String({
        description:
          'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
      }),
    ),
  },
  {
    ref: 'ClosePositionError',
    additionalProperties: Type.String(),
    description:
      "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  },
)

export type ClosePositionError = Static<typeof ClosePositionErrorSchema>

export const CommissionTypeSchema = Type.Optional(
  Type.Union([Type.Literal('notional'), Type.Literal('qty'), Type.Literal('bps')], {
    ref: 'CommissionType',
    description:
      'An enum to select how to interpret the value provided in the commission field.\n\n- notional:\nCharge commission on a per order basis. (When the `commission_type` field is omitted from the order request, this is used as the default, except for `mleg` orders.)\nNot supported for `mleg` orders.\n\n- qty:\nCharge commission on a per qty/contract basis, pro rated.\nFor `mleg` orders, this is the only supported type and is required whenever `commission` is non-zero. Omitting `commission`, or sending `0`, is accepted as no commission. The rate is charged per option contract in the strategy.\n\n- bps:\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nCommission value in bps can have up to two decimal places.\nNot supported for `mleg` orders.',
    examples: ['qty'],
    default: 'notional',
  }),
)

export type CommissionType = Static<typeof CommissionTypeSchema>

export const CorrespondentLimitSchema = Type.Object(
  {
    amount_available: Type.Optional(Type.String()),
    amount_in_use: Type.Optional(Type.String()),
    amount_limit: Type.Optional(Type.String()),
  },
  { ref: 'CorrespondentLimit' },
)

export type CorrespondentLimit = Static<typeof CorrespondentLimitSchema>

export const CountryInfoSchema = Type.Object(
  {
    crypto_risk_rating: Type.Union(
      [
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('restricted'),
        Type.Literal('prohibited'),
      ],
      { description: 'crypto risk rating of the country' },
    ),
    crypto_supported_states: Type.Optional(
      Type.Array(Type.String({ description: 'the state code defined by ISO 3166-2' }), {
        description: 'states where Alpaca supports crypto trading',
      }),
    ),
    full_name: Type.String({
      minLength: 1,
      description: 'The full name of the country defined by ISO 3166-1',
      examples: ['Åland Islands'],
    }),
    securities_risk_rating: Type.Union(
      [
        Type.Literal('low'),
        Type.Literal('medium'),
        Type.Literal('high'),
        Type.Literal('restricted'),
        Type.Literal('prohibited'),
      ],
      { description: 'the securities risk rating of the country' },
    ),
  },
  { ref: 'CountryInfo', description: 'Represents the info for a country.' },
)

export type CountryInfo = Static<typeof CountryInfoSchema>

export const CountryInfosSchema = Type.Record(Type.String(), CountryInfoSchema, {
  ref: 'CountryInfos',
  description:
    'Represents the info for countries as a map where the keys are the ISO 3166 country codes.',
})

export type CountryInfos = Static<typeof CountryInfosSchema>

export const CreateACHRelationshipRequestSchema = Type.Object(
  {
    account_owner_name: Type.String({ minLength: 1 }),
    bank_account_number: Type.String({
      minLength: 1,
      description: 'In sandbox, this still must be a valid format',
    }),
    bank_account_type: Type.Union([Type.Literal('CHECKING'), Type.Literal('SAVINGS')], {
      description: 'Must be `CHECKING` or `SAVINGS`',
    }),
    bank_routing_number: Type.String({
      minLength: 1,
      description: 'In sandbox, this still must be a valid format',
    }),
    instant: Type.Optional(Type.Boolean()),
    nickname: Type.Optional(Type.String({ minLength: 1 })),
    processor_token: Type.Optional(
      Type.String({ description: 'If using Plaid, you can specify a Plaid processor token here ' }),
    ),
  },
  {
    ref: 'CreateACHRelationshipRequest',
    description:
      'Represents the fields used in creation of a new ACHRelationship.\n\nYou can create an ACHRelationship by passing the required fields here or if you have an account with Plaid you can use our integration with Plaid to create a relationship.\n\nPlease see the documentation [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#plaid-integration-for-bank-transfers) for more info on using Plaid with Alpaca',
  },
)

export type CreateACHRelationshipRequest = Static<typeof CreateACHRelationshipRequestSchema>

export const PerAccountAgreementTypeSchema = Type.Union(
  [
    Type.Literal('account_agreement'),
    Type.Literal('customer_agreement'),
    Type.Literal('options_agreement'),
    Type.Literal('master_securities_lending_agreement'),
    Type.Literal('crypto_agreement'),
    Type.Literal('dvp_customer_agreement'),
    Type.Literal('etc_agreement'),
    Type.Literal('joint_account_agreement'),
  ],
  {
    ref: 'PerAccountAgreementType',
    description:
      'Per-account agreement types. These agreements are tied to a specific trading\naccount and require an `account_id`.\n',
    examples: ['customer_agreement'],
  },
)

export type PerAccountAgreementType = Static<typeof PerAccountAgreementTypeSchema>

export const CreateAccountAgreementRequestSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description:
        'The account associated with this agreement. Required for per-account agreements.',
      examples: ['d7e8f9a0-b1c2-3d4e-5f67-890123456789'],
    }),
    agreement: PerAccountAgreementTypeSchema,
    ip_address: Type.String({
      description: 'The IP address from which the agreement was signed',
      examples: ['192.168.1.100'],
    }),
    party_id: Type.String({
      format: 'uuid',
      description: 'The party signing the agreement',
      examples: ['f47ac10b-58cc-4372-a567-0e02b2c3d479'],
    }),
    revision: Type.Optional(
      Type.String({
        description:
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\n',
        examples: ['19.2024.01'],
      }),
    ),
    signed_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the agreement was signed',
      examples: ['2024-01-15T11:00:00Z'],
    }),
    signer_party_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
        examples: ['550e8400-e29b-41d4-a716-446655440003'],
      }),
    ),
  },
  {
    ref: 'CreateAccountAgreementRequest',
    additionalProperties: false,
    description:
      'Request to create a per-account agreement. Per-account agreements are tied to a\nspecific trading account and require an `account_id`.\n',
  },
)

export type CreateAccountAgreementRequest = Static<typeof CreateAccountAgreementRequestSchema>

export const PartyAgreementTypeSchema = Type.Union(
  [
    Type.Literal('margin_agreement'),
    Type.Literal('certifications_and_resolutions_statement'),
    Type.Literal('nasdaq_agreement'),
    Type.Literal('nyse_agreement'),
    Type.Literal('oauth_api_agreement'),
    Type.Literal('opra_agreement'),
    Type.Literal('trusted_contact_consent'),
    Type.Literal('custodian_customer_agreement'),
  ],
  {
    ref: 'PartyAgreementType',
    description:
      'Per-party agreement types. These agreements are signed at the party level\nand do not require an `account_id`.\n',
    examples: ['certifications_and_resolutions_statement'],
  },
)

export type PartyAgreementType = Static<typeof PartyAgreementTypeSchema>

export const CreatePartyAgreementRequestSchema = Type.Object(
  {
    agreement: PartyAgreementTypeSchema,
    ip_address: Type.String({
      description: 'The IP address from which the agreement was signed',
      examples: ['10.0.0.50'],
    }),
    party_id: Type.String({
      format: 'uuid',
      description: 'The party signing the agreement',
      examples: ['e4d3c2b1-a098-7654-3210-fedcba987654'],
    }),
    revision: Type.Optional(
      Type.String({
        description:
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\nNot supported for `nasdaq_agreement`, `nyse_agreement`, or `oauth_api_agreement`;\nsending `revision` for these types returns `400`, and the response omits it.\n',
        examples: ['01.2024.02'],
      }),
    ),
    signed_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the agreement was signed',
      examples: ['2024-08-18T14:00:00Z'],
    }),
    signer_party_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
        examples: ['b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c'],
      }),
    ),
  },
  {
    ref: 'CreatePartyAgreementRequest',
    additionalProperties: false,
    description:
      'Request to create a per-party agreement. Per-party agreements are signed at the\nparty level and do not require an `account_id`. The `account_id` field is not allowed.\n',
  },
)

export type CreatePartyAgreementRequest = Static<typeof CreatePartyAgreementRequestSchema>

export const CreateAgreementRequestSchema = Type.Union(
  [CreatePartyAgreementRequestSchema, CreateAccountAgreementRequestSchema],
  {
    ref: 'CreateAgreementRequest',
    description:
      'Request to create a signed agreement for a party.\n\nThis is a sum type with two variants:\n- `CreatePartyAgreementRequest`: for per-party agreements (no `account_id`)\n- `CreateAccountAgreementRequest`: for per-account agreements (`account_id` required)\n\nThe correct variant is determined by the agreement type and presence of `account_id`.\n',
  },
)

export type CreateAgreementRequest = Static<typeof CreateAgreementRequestSchema>

export const CreateBankRequestSchema = Type.Object(
  {
    account_number: Type.String(),
    bank_code: Type.String({ description: '9-Digit ABA RTN (Routing Number) or BIC' }),
    bank_code_type: Type.Union([Type.Literal('ABA'), Type.Literal('BIC')], {
      description: 'ABA (Domestic) or BIC (International)',
    }),
    city: Type.Optional(
      Type.String({ description: 'Only for international banks, ie if bank_code_type = BIC' }),
    ),
    country: Type.Optional(
      Type.String({ description: 'Only for international banks, ie if bank_code_type = BIC' }),
    ),
    extra_fields: Type.Optional(BankAdditionalFieldsSchema),
    name: Type.String({ description: 'Name of recipient bank' }),
    postal_code: Type.Optional(
      Type.String({
        description:
          'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
      }),
    ),
    state_province: Type.Optional(
      Type.String({ description: 'Only for international banks, ie if bank_code_type = BIC' }),
    ),
    street_address: Type.Optional(
      Type.String({ description: 'Only for international banks, ie if bank_code_type = BIC' }),
    ),
  },
  {
    ref: 'CreateBankRequest',
    description:
      'Represents the possible fields to send when creating a new associated Bank resource for an account',
  },
)

export type CreateBankRequest = Static<typeof CreateBankRequestSchema>

export const CreateCryptoTransferRequestSchema = Type.Object(
  {
    address: Type.String({ description: 'The destination wallet address' }),
    amount: Type.String({
      description:
        "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
    }),
    asset: Type.String(),
    chain: Type.Optional(
      Type.Union(
        [
          Type.Literal('SOL'),
          Type.Literal('ETH'),
          Type.Literal('BTC'),
          Type.Literal('XRP'),
          Type.Literal('ARB'),
        ],
        {
          description: 'Optional chain identifier. The blockchain network used for the withdrawal.',
        },
      ),
    ),
  },
  { ref: 'CreateCryptoTransferRequest' },
)

export type CreateCryptoTransferRequest = Static<typeof CreateCryptoTransferRequestSchema>

export const FundingDetailPaymentTypeSchema = Type.Union(
  [Type.Literal('swift_wire'), Type.Literal('local_rails')],
  {
    ref: 'FundingDetailPaymentType',
    description: 'Status:\n * `swift_wire`: SWIFT wire\n * `local_rails`: Local scheme\n',
  },
)

export type FundingDetailPaymentType = Static<typeof FundingDetailPaymentTypeSchema>

export const CreateFundingWalletWithdrawalRequestSchema = Type.Object(
  {
    desired_currency: Type.Optional(Type.String()),
    fee_inclusive: Type.Optional(
      Type.Boolean({
        description:
          "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
        default: false,
      }),
    ),
    payment_type: Type.Optional(FundingDetailPaymentTypeSchema),
    usd_amount: Type.Optional(Type.String()),
  },
  { ref: 'CreateFundingWalletWithdrawalRequest' },
)

export type CreateFundingWalletWithdrawalRequest = Static<
  typeof CreateFundingWalletWithdrawalRequestSchema
>

export const CreateIFTransferRequestSchema = Type.Object(
  { account_no: Type.String(), amount: Type.String(), source_account_no: Type.String() },
  {
    ref: 'CreateIFTransferRequest',
    description: 'Request to create a new instant funding transfer\n',
  },
)

export type CreateIFTransferRequest = Static<typeof CreateIFTransferRequestSchema>

export const SettlementAccountSchema = Type.Object(
  {
    account_number: Type.String({
      description: 'The account number of the client account to settle\n',
    }),
    amount: Type.String(),
    transmitter_info: TransmitterInfoSchema,
  },
  { ref: 'SettlementAccount' },
)

export type SettlementAccount = Static<typeof SettlementAccountSchema>

export const JITAssetClassSchema = Type.Union([Type.Literal('crypto'), Type.Literal('us_equity')], {
  ref: 'JITAssetClass',
  description:
    'Values:\n * `crypto`: Used to identify a crypto only account\n * `us_equity`: Used to identify an account that trades US equities, or both crypto and\n  US equities.\n',
})

export type JITAssetClass = Static<typeof JITAssetClassSchema>

export const CreateJITSettlementRequestSchema = Type.Object(
  {
    accounts: Type.Array(SettlementAccountSchema),
    additional_info: Type.Optional(
      Type.String({
        description:
          'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
      }),
    ),
    asset_class: JITAssetClassSchema,
    currency: Type.String({
      description:
        'The currency of the settlement. All accounts identified should have this base currency.\n',
    }),
  },
  {
    ref: 'CreateJITSettlementRequest',
    description:
      'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account.\n',
  },
)

export type CreateJITSettlementRequest = Static<typeof CreateJITSettlementRequestSchema>

export const JournalEntryTypeSchema = Type.Union([Type.Literal('JNLC'), Type.Literal('JNLS')], {
  ref: 'JournalEntryType',
  description:
    'This enum represents the various kinds of Journal alpaca supports.\n\nCurrent values are:\n\n- **JNLC**\n\n  Journal Cash between accounts\n\n- **JNLS**\n\n  Journal Securities between accounts',
})

export type JournalEntryType = Static<typeof JournalEntryTypeSchema>

export const CreateJournalRequestSchema = Type.Object(
  {
    amount: Type.Optional(Type.String({ description: 'Required if `entry_type` = `JNLC`' })),
    currency: Type.Optional(
      Type.String({
        description:
          "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          'Max 1024 characters. Can include fixtures for amounts that are above the transaction limit',
      }),
    ),
    entry_type: JournalEntryTypeSchema,
    from_account: Type.String({
      format: 'uuid',
      minLength: 1,
      description: 'The account_id you wish to journal from',
    }),
    qty: Type.Optional(Type.String({ description: 'Required if `entry_type` = `JNLS`' })),
    symbol: Type.Optional(Type.String({ description: 'Required if `entry_type` = `JNLS`' })),
    to_account: Type.String({
      format: 'uuid',
      minLength: 1,
      description: 'The account_id you wish to journal to',
    }),
    transmitter_account_number: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_address: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_financial_institution: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_name: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
  },
  {
    ref: 'CreateJournalRequest',
    description:
      'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a Journal\n\nFixture Rules\n\n- No Fixtures\n  - anything below limit is executed immediately\n  - anything above limit is pending until executed at EOD,\n- With Fixtures\n  - any status = rejected will be rejected EOD\n  - any status = pending will be pending forever',
    examples: [
      {
        amount: '51',
        description: 'Move cash to a customer account',
        entry_type: 'JNLC',
        from_account: '7c891489-574f-4f9a-82f0-4082a07f4736',
        to_account: '2d47a229-0c25-40a2-8cc7-b2c8821ff93a',
      },
    ],
  },
)

export type CreateJournalRequest = Static<typeof CreateJournalRequestSchema>

export const PositionIntentSchema = Type.Union(
  [
    Type.Literal('buy_to_open'),
    Type.Literal('buy_to_close'),
    Type.Literal('sell_to_open'),
    Type.Literal('sell_to_close'),
  ],
  {
    ref: 'PositionIntent',
    description: 'Represents the desired position strategy.',
    examples: ['buy_to_open'],
  },
)

export type PositionIntent = Static<typeof PositionIntentSchema>

export const OrderSideSchema = Type.Union([Type.Literal('buy'), Type.Literal('sell')], {
  ref: 'OrderSide',
  description:
    'Represents what side of the transaction an order was on. Required for all order classes except for `mleg`.',
  examples: ['buy'],
})

export type OrderSide = Static<typeof OrderSideSchema>

export const MLegOrderLegSchema = Type.Object(
  {
    position_intent: Type.Optional(PositionIntentSchema),
    ratio_qty: Type.String({
      description:
        'proportional quantity of this leg in relation to the overall multileg order qty',
      examples: ['1'],
    }),
    side: Type.Optional(OrderSideSchema),
    symbol: Type.String({ description: 'symbol or asset ID to identify the asset to trade' }),
  },
  {
    ref: 'MLegOrderLeg',
    description:
      'Represents an individual leg of a multileg options order.\n\n`commission`, `commission_type`, and `commission_bps` are ignored on a leg and have no effect. Set `commission` and `commission_type` on the parent order.',
  },
)

export type MLegOrderLeg = Static<typeof MLegOrderLegSchema>

export const OrderClassSchema = Type.Union(
  [
    Type.Literal('simple'),
    Type.Literal('bracket'),
    Type.Literal('oco'),
    Type.Literal('oto'),
    Type.Literal('mleg'),
    Type.Literal(''),
  ],
  {
    ref: 'OrderClass',
    description:
      'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
    examples: [''],
  },
)

export type OrderClass = Static<typeof OrderClassSchema>

export const TimeInForceSchema = Type.Union(
  [
    Type.Literal('day'),
    Type.Literal('gtc'),
    Type.Literal('opg'),
    Type.Literal('cls'),
    Type.Literal('ioc'),
    Type.Literal('fok'),
  ],
  {
    ref: 'TimeInForce',
    description:
      'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled.',
    examples: ['gtc'],
  },
)

export type TimeInForce = Static<typeof TimeInForceSchema>

export const OrderTypeSchema = Type.Union(
  [
    Type.Literal('market'),
    Type.Literal('limit'),
    Type.Literal('stop'),
    Type.Literal('stop_limit'),
    Type.Literal('trailing_stop'),
  ],
  {
    ref: 'OrderType',
    description:
      "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Options Multileg trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
    examples: ['market'],
  },
)

export type OrderType = Static<typeof OrderTypeSchema>

export const CreateOrderRequestSchema = Type.Object(
  {
    advanced_instructions: Type.Optional(AdvancedInstructionsSchema),
    client_order_id: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
        examples: ['eb9e2aaa-f71a-4f51-b5b4-52a6c565dad4'],
      }),
    ),
    commission: Type.Optional(
      Type.String({
        description: 'The commission you want to collect from the user.',
        examples: ['1.0'],
      }),
    ),
    commission_bps: Type.Optional(
      Type.String({
        description:
          '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
        examples: ['10'],
        deprecated: true,
      }),
    ),
    commission_type: Type.Optional(CommissionTypeSchema),
    extended_hours: Type.Optional(
      Type.Boolean({
        description:
          'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
        examples: [false],
      }),
    ),
    instructions: Type.Optional(Type.String()),
    legs: Type.Optional(
      Type.Array(MLegOrderLegSchema, { maxItems: 4, description: 'list of order legs (<= 4)' }),
    ),
    limit_price: Type.Optional(
      Type.String({
        description:
          'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
        examples: ['3.14'],
      }),
    ),
    notional: Type.Optional(
      Type.String({
        description:
          'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
        examples: ['3'],
      }),
    ),
    order_class: Type.Optional(OrderClassSchema),
    position_intent: Type.Optional(PositionIntentSchema),
    qty: Type.Optional(
      Type.String({
        description:
          '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
        examples: ['4.124'],
      }),
    ),
    side: Type.Optional(OrderSideSchema),
    source: Type.Optional(Type.String()),
    stop_loss: Type.Optional(
      Type.Object(
        {
          limit_price: Type.Optional(Type.String({ examples: ['3.14'] })),
          stop_price: Type.Optional(Type.String({ examples: ['3.14'] })),
        },
        { description: 'Takes in a string/number values for stop_price and limit_price' },
      ),
    ),
    stop_price: Type.Optional(
      Type.String({ description: 'Required if type is stop or stop_limit', examples: ['3.14'] }),
    ),
    subtag: Type.Optional(Type.String()),
    swap_fee_bps: Type.Optional(Type.String()),
    symbol: Type.Optional(
      Type.String({
        description:
          'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
        examples: ['AAPL'],
      }),
    ),
    take_profit: Type.Optional(
      Type.Object(
        { limit_price: Type.Optional(Type.String({ examples: ['3.14'] })) },
        { description: 'Takes in a string/number value for limit_price' },
      ),
    ),
    time_in_force: TimeInForceSchema,
    trail_percent: Type.Optional(
      Type.String({
        description:
          'If type is trailing_stop, then one of trail_price or trail_percent is required',
        examples: ['5.0'],
      }),
    ),
    trail_price: Type.Optional(
      Type.String({
        description:
          'If type is trailing_stop, then one of trail_price or trail_percent is required',
        examples: ['3.14'],
      }),
    ),
    type: OrderTypeSchema,
  },
  { ref: 'CreateOrderRequest' },
)

export type CreateOrderRequest = Static<typeof CreateOrderRequestSchema>

export const SettlementTransferSchema = Type.Object(
  { instant_transfer_id: Type.String({ format: 'uuid' }), transmitter_info: TransmitterInfoSchema },
  { ref: 'SettlementTransfer' },
)

export type SettlementTransfer = Static<typeof SettlementTransferSchema>

export const CreateSettlementRequestSchema = Type.Object(
  {
    additional_info: Type.Optional(
      Type.String({
        description:
          'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
      }),
    ),
    transfers: Type.Array(SettlementTransferSchema),
  },
  {
    ref: 'CreateSettlementRequest',
    description:
      'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account as well as the transmitter information.\n',
  },
)

export type CreateSettlementRequest = Static<typeof CreateSettlementRequestSchema>

export const CreateSimulatedIncomingWireRequestSchema = Type.Object(
  {
    amount: Type.String({
      description: 'Amount of the incoming wire. Must be greater than 0.',
      examples: ['1000.00'],
    }),
    currency: Type.Optional(CurrencySchema),
    delay_until: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Accepted and returned in the response, but not currently used. The wire is processed on the next worker run regardless of this value.',
          examples: ['2026-11-10T14:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    wire_instructions: Type.String({
      pattern: 'FFC [0-9A-Za-z]{4}[-\\s]?[0-9A-Za-z]{9}',
      description:
        'Must contain an FFC (For Further Credit) string identifying the destination account, in the form `FFC <correspondent>-<account_number>`. The hyphen can also be a space or omitted. Text before or after the FFC string is ignored.\n\n`<correspondent>` must be your 4-character correspondent code, and `<account_number>` must be the 9-character account number of one of your accounts. Only the first 9 characters after the correspondent code are read as the account number.',
      examples: ['FFC TEST-123456789'],
    }),
  },
  {
    ref: 'CreateSimulatedIncomingWireRequest',
    description:
      'Request body for simulating an incoming wire transfer in the sandbox environment.\n\n`currency` defaults to `USD` when omitted and must match the base currency of the destination account. Supported currencies are `AUD`, `CAD`, `CHF`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `TRY`, and `USD`. Other currencies are rejected with `422`.',
  },
)

export type CreateSimulatedIncomingWireRequest = Static<
  typeof CreateSimulatedIncomingWireRequestSchema
>

export const TransferDirectionSchema = Type.Union(
  [Type.Literal('INCOMING'), Type.Literal('OUTGOING')],
  {
    ref: 'TransferDirection',
    description:
      "- **INCOMING**\nFunds incoming to user's account (deposit).\n- **OUTGOING**\nFunds outgoing from user's account (withdrawal).\n",
    examples: ['INCOMING'],
  },
)

export type TransferDirection = Static<typeof TransferDirectionSchema>

export const FeePaymentMethodSchema = Type.Union([Type.Literal('user'), Type.Literal('invoice')], {
  ref: 'FeePaymentMethod',
  description:
    'Only outgoing wire fees are currently supported for automated processing.\n\n\n**user**\tThe end user will pay any applicable fees\n**invoice**\tAny applicable fees will be billed to the client in the following monthly invoice',
})

export type FeePaymentMethod = Static<typeof FeePaymentMethodSchema>

export const TransferIRATaxWithholdingSchema = Type.Object(
  {
    fed_pct: Type.Optional(Type.String({ examples: ['10.25'] })),
    state_pct: Type.Optional(Type.String({ examples: ['8.25'] })),
  },
  { ref: 'TransferIRATaxWithholding' },
)

export type TransferIRATaxWithholding = Static<typeof TransferIRATaxWithholdingSchema>

export const TransferIRASchema = Type.Object(
  {
    distribution_reason: Type.Optional(Type.String({ examples: ['normal'] })),
    tax_withholding: Type.Optional(TransferIRATaxWithholdingSchema),
    tax_year: Type.Optional(Type.String({ examples: ['2024'] })),
  },
  { ref: 'TransferIRA', description: 'This field is used for IRA Account only' },
)

export type TransferIRA = Static<typeof TransferIRASchema>

export const TransferTypeSchema = Type.Union([Type.Literal('ach'), Type.Literal('wire')], {
  ref: 'TransferType',
  description:
    '- **ach**\nTransfer via ACH (US Only). Supports both `INCOMING` (deposit) and `OUTGOING` (withdrawal) directions.\n- **wire**\nTransfer via wire. `OUTGOING` (withdrawal) only.\n',
  examples: ['ach'],
})

export type TransferType = Static<typeof TransferTypeSchema>

export const CreateTransferRequestSchema = Type.Object(
  {
    additional_information: Type.Optional(
      Type.Union([
        Type.String({ description: 'Additional details for when type = `wire`' }),
        Type.Null(),
      ]),
    ),
    amount: Type.String({ description: 'Must be > 0.00' }),
    bank_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
      }),
    ),
    direction: TransferDirectionSchema,
    fee_payment_method: Type.Optional(FeePaymentMethodSchema),
    ira: Type.Optional(TransferIRASchema),
    relationship_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
      }),
    ),
    transfer_type: TransferTypeSchema,
  },
  {
    ref: 'CreateTransferRequest',
    description:
      '[See main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#creating-a-transfer-entity)',
  },
)

export type CreateTransferRequest = Static<typeof CreateTransferRequestSchema>

export const CreateWatchlistRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The watchlist name' }),
    symbols: Type.Array(Type.String({ examples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'] }), {
      description:
        'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
    }),
  },
  {
    ref: 'CreateWatchlistRequest',
    description:
      'This model represents the fields you can specify when Creating or Updating/Replacing a Watchlist',
  },
)

export type CreateWatchlistRequest = Static<typeof CreateWatchlistRequestSchema>

export const CryptoTransferStatusSchema = Type.Union(
  [Type.Literal('PROCESSING'), Type.Literal('FAILED'), Type.Literal('COMPLETE')],
  { ref: 'CryptoTransferStatus', examples: ['PROCESSING'] },
)

export type CryptoTransferStatus = Static<typeof CryptoTransferStatusSchema>

export const CryptoTransferSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({ description: 'Amount of transfer denominated in the underlying crypto asset' }),
    ),
    asset: Type.Optional(
      Type.String({ description: 'Symbol of crypto asset for given transfer (e.g. BTC)' }),
    ),
    chain: Type.Optional(Type.String({ description: 'Underlying network for given transfer' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp when transfer was created' }),
    ),
    direction: Type.Optional(TransferDirectionSchema),
    fees: Type.Optional(Type.String()),
    from_address: Type.Optional(
      Type.String({ description: 'Originating address of the transfer' }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The crypto transfer ID' })),
    network_fee: Type.Optional(Type.String()),
    status: Type.Optional(CryptoTransferStatusSchema),
    to_address: Type.Optional(Type.String({ description: 'Destination address of the transfer' })),
    tx_hash: Type.Optional(
      Type.String({ description: 'On-chain transaction hash (e.g. 0xabc...xyz)' }),
    ),
    usd_value: Type.Optional(
      Type.String({ description: 'Equivalent USD value at time of transfer' }),
    ),
  },
  {
    ref: 'CryptoTransfer',
    description:
      "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
  },
)

export type CryptoTransfer = Static<typeof CryptoTransferSchema>

export const CryptoWalletSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    chain: Type.Optional(Type.String()),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp (RFC3339) of account creation.' }),
    ),
  },
  { ref: 'CryptoWallet' },
)

export type CryptoWallet = Static<typeof CryptoWalletSchema>

export const DailyCashInterestSchema = Type.Object(
  {
    account_accrued_interest: Type.Optional(Type.String({ examples: ['1.2152'] })),
    account_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['02e5c5ba-36d2-467a-8699-81dc24271291'] }),
    ),
    account_rate_bps: Type.Optional(Type.Integer({ examples: [423] })),
    apr_tier_id: Type.Optional(
      Type.String({ format: 'uuid', examples: ['13d149c8-d620-43e0-978b-88af8abb2ef1'] }),
    ),
    apr_tier_name: Type.Optional(Type.String({ examples: ['gold'] })),
    cash_balance: Type.Optional(Type.String({ examples: ['10485.76'] })),
    correspondent_fee: Type.Optional(Type.String({ examples: ['0.0718'] })),
    correspondent_rate_bps: Type.Optional(Type.Integer({ examples: [25] })),
    currency: Type.Optional(Type.String({ examples: ['USD'] })),
    date: Type.Optional(Type.String({ format: 'date', examples: ['2024-09-27'] })),
  },
  { ref: 'DailyCashInterest' },
)

export type DailyCashInterest = Static<typeof DailyCashInterestSchema>

export const DailyTradingLimitSchema = Type.Object(
  {
    cash_held: Type.Optional(
      Type.String({
        description:
          'Cash reserved for open cash-secured put positions. Only present in the response when the correspondent has at least one open cash-secured put; the field is omitted from the response otherwise (including for options-enabled correspondents with no open cash-secured puts).',
        examples: ['20000'],
      }),
    ),
    correspondent: Type.Optional(
      Type.String({
        description: 'The correspondent code the limits apply to.',
        examples: ['EXMP'],
      }),
    ),
    daily_net_limit: Type.Optional(
      Type.String({
        description:
          'The daily net buying limit for the correspondent; further buying is halted once the in_use_limit limit reaches this value.',
        examples: ['1000000'],
      }),
    ),
    executed_buys: Type.Optional(
      Type.String({
        description:
          'Cumulative cash value of executed buy activity contributing to the in-use limit since the last reset.',
        examples: ['55'],
      }),
    ),
    executed_sells: Type.Optional(
      Type.String({
        description:
          'Cumulative cash value of executed sell activity offsetting the in-use limit since the last reset.',
        examples: ['0'],
      }),
    ),
    in_use_limit: Type.Optional(
      Type.String({
        description:
          'Real-time net amount currently consuming the daily limit. Equal to `executed_buys` − `executed_sells` + `open_buys` − `open_sells` (+ `cash_held` when a cash-secured put is open). Resets at the start of the next trading day at 8.00 PM ET.',
        examples: ['55'],
      }),
    ),
    open_buys: Type.Optional(
      Type.String({
        description:
          'Reserved cash value of currently open buy orders (limit price for limit orders, notional or estimated mid for market orders) contributing to the in-use limit.',
        examples: ['0'],
      }),
    ),
    open_sells: Type.Optional(
      Type.String({
        description:
          'Reserved cash value of currently open sell orders offsetting the in-use limit.',
        examples: ['0'],
      }),
    ),
  },
  {
    ref: 'DailyTradingLimit',
    description:
      'Correspondent-level daily net buying limit and the real-time amount currently consuming it.',
  },
)

export type DailyTradingLimit = Static<typeof DailyTradingLimitSchema>

export const DemoFundingTransferSchema = Type.Object(
  {
    amount: Type.Optional(Type.String()),
    currency: Type.Optional(Type.String()),
    receiver_account_number: Type.Optional(Type.String()),
    receiver_routing_code: Type.Optional(Type.String()),
  },
  { ref: 'DemoFundingTransfer' },
)

export type DemoFundingTransfer = Static<typeof DemoFundingTransferSchema>

export const DoNotExerciseRequestSchema = Type.Object(
  {},
  {
    ref: 'DoNotExerciseRequest',
    description:
      'Request to submit a do-not-exercise (DNE) instruction for an option contract for an account.\nThe request body is empty. A successful request will mark the entire position as do not exercise.',
  },
)

export type DoNotExerciseRequest = Static<typeof DoNotExerciseRequestSchema>

export const DoNotExerciseResponseSchema = Type.Object(
  {},
  {
    ref: 'DoNotExerciseResponse',
    description:
      'Response to a do-not-exercise request.\nA 200 response indicates that the entire position is set as do not exercise.\nThe response body is empty.',
  },
)

export type DoNotExerciseResponse = Static<typeof DoNotExerciseResponseSchema>

export const EoDCashInterestReportResponseSchema = Type.Object(
  {
    interest: Type.Optional(Type.Array(DailyCashInterestSchema)),
    next_page_token: Type.Optional(
      Type.Union([
        Type.String({ examples: ['293639be-8807-423f-b00d-68c781e8bb56'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EoDCashInterestReportResponse' },
)

export type EoDCashInterestReportResponse = Static<typeof EoDCashInterestReportResponseSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Number({
      description:
        'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
    }),
    message: Type.String({ description: 'Human-readable reason for the rejection.' }),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ExerciseRequestSchema = Type.Object(
  {
    commission: Type.Optional(
      Type.String({
        description: 'The commission you want to collect from the user. (notional amount)',
        examples: ['0.25'],
      }),
    ),
    qty: Type.Optional(
      Type.String({
        description:
          'The number of contracts to exercise. If not provided, all contracts will be exercised.',
        examples: ['1'],
      }),
    ),
  },
  {
    ref: 'ExerciseRequest',
    description:
      'Request to exercise an option contract for an account.\nThis can be omitted or left empty, but it also allows for optionally charging a commission for exercising or\nspecifying a specific quantity of contracts to exercise (rather than the full quantity of contracts held).',
  },
)

export type ExerciseRequest = Static<typeof ExerciseRequestSchema>

export const ExerciseResponseSchema = Type.Object(
  {
    qty_exercised: Type.Optional(
      Type.String({ description: 'The total quantity of contracts exercised.' }),
    ),
    qty_remaining: Type.Optional(
      Type.String({ description: 'The total quantity of contracts remaining after the exercise.' }),
    ),
  },
  {
    ref: 'ExerciseResponse',
    description:
      'Response to an exercise request.\nThis will return the total quantity of contracts exercised as well as the quantity of remaining contracts.',
  },
)

export type ExerciseResponse = Static<typeof ExerciseResponseSchema>

export const FPSLInterestSchema = Type.Object(
  {
    customer: Type.String({
      description: 'The interest accrued by the customer.',
      examples: ['1.23'],
    }),
    partner: Type.String({
      description: 'The interest accrued by the partner.',
      examples: ['1.65'],
    }),
  },
  {
    ref: 'FPSLInterest',
    description:
      'FPSL interest split between the customer and the partner.\nInterest may be adjusted retroactively at any time until interests are finalized for the month.\n',
  },
)

export type FPSLInterest = Static<typeof FPSLInterestSchema>

export const FPSLAnalyticsLoansResponseSchema = Type.Object(
  {
    account_number: Type.String({
      description: "Account's number at Alpaca",
      examples: ['286873545'],
    }),
    in_progress_lending_activities: Type.Integer({
      description: 'The number of FPSL lending activities currently in progress for the account.',
      examples: [2],
    }),
    interest: FPSLInterestSchema,
    total_lending_activities: Type.Integer({
      description:
        'The total number of FPSL lending activities for the account within the specified date range.',
      examples: [7],
    }),
  },
  {
    ref: 'FPSLAnalyticsLoansResponse',
    description:
      'Aggregated FPSL interest and loan-activity counts for one account over a date range.\n',
  },
)

export type FPSLAnalyticsLoansResponse = Static<typeof FPSLAnalyticsLoansResponseSchema>

export const FPSLErrorSchema = Type.Object(
  { message: Type.Optional(Type.String({ examples: ['Internal Server Error'] })) },
  { ref: 'FPSLError', description: 'FPSL API error response' },
)

export type FPSLError = Static<typeof FPSLErrorSchema>

export const FPSLLoanSchema = Type.Object(
  {
    account_id: Type.String({
      description: "Account's ID at Alpaca",
      examples: ['06d83e79-5bea-4ce9-a362-a25251a700ec'],
    }),
    account_number: Type.String({
      description: "Account's number at Alpaca",
      examples: ['286873545'],
    }),
    collateral: Type.String({
      description: 'The collateral posted for the loan.',
      examples: ['1161.015'],
    }),
    correspondent: Type.String({ description: "Account's correspondent", examples: ['LPCA'] }),
    date: Type.String({ format: 'date', examples: ['2025-03-21'] }),
    interest: Type.Optional(FPSLInterestSchema),
    market_value: Type.String({
      description: 'The total market value of the shares on loan.',
      examples: ['1138.25'],
    }),
    quantity: Type.Integer({
      description:
        'The number of shares in the loan. This may be less than the total number of eligible shares held by the account.',
      examples: [5],
    }),
    symbol: Type.String({
      description: 'Stock/Ticker symbol of a stock or security',
      examples: ['AAPL'],
    }),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp of the last update to this loan in RFC-3339 format with microsecond precision with timezone.\nAn updated value may indicate adjusted interest values.\n',
        examples: ['2025-03-21T15:54:19.857034+01:00'],
      }),
    ),
  },
  { ref: 'FPSLLoan', description: 'A loan of a security by an account on a date.' },
)

export type FPSLLoan = Static<typeof FPSLLoanSchema>

export const FPSLTierSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp the FPSL tier was created, in RFC 3339 format.',
        examples: ['2024-09-16T20:06:32.207729Z'],
      }),
    ),
    customer_split: Type.Optional(
      Type.Number({
        description:
          'Percentage of the customer split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
        examples: [0.25],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The unique identifier of the FPSL tier',
        examples: ['150df7eb-31e7-46b3-8848-a54ca21ff3bc'],
      }),
    ),
    market: Type.Optional(
      Type.String({ description: 'The market of the FPSL tier', examples: ['US'] }),
    ),
    partner_split: Type.Optional(
      Type.Number({
        description:
          'Percentage of the partner split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
        examples: [0.3],
      }),
    ),
    tier_name: Type.Optional(
      Type.String({ description: 'The name of the FPSL tier', examples: ['gold'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the last update to the FPSL tier, in RFC 3339 format.',
        examples: ['2024-09-16T20:06:32.207729Z'],
      }),
    ),
  },
  { ref: 'FPSLTier' },
)

export type FPSLTier = Static<typeof FPSLTierSchema>

export const FeePaymentTypeSchema = Type.Literal('invoice', {
  ref: 'FeePaymentType',
  description: 'Status:\n * `invoice`\n',
})

export type FeePaymentType = Static<typeof FeePaymentTypeSchema>

export const FeeTypeSchema = Type.Union(
  [
    Type.Literal('withdrawal_fee'),
    Type.Literal('fx_fee'),
    Type.Literal('network_fee'),
    Type.Literal('deposit_fee'),
    Type.Literal('ach_return_fee'),
    Type.Literal('parnter_fee'),
    Type.Literal('alpaca_fee'),
  ],
  {
    ref: 'FeeType',
    description:
      'Status:\n  * `withdrawal_fee`: Withdrawal fee\n  * `fx_fee`: FX Fee\n  * `network_fee`\n  * `deposit_fee`\n  * `ach_return_fee`\n  * `parnter_fee`\n  * `alpaca_fee`\n',
  },
)

export type FeeType = Static<typeof FeeTypeSchema>

export const FundingDetailRoutingCodeTypeSchema = Type.Union(
  [
    Type.Literal('BIC'),
    Type.Literal('ACH_ROUTING'),
    Type.Literal('ABA'),
    Type.Literal('ROUTING'),
    Type.Literal('SORT_CODE'),
  ],
  {
    ref: 'FundingDetailRoutingCodeType',
    description:
      'Status:\n * `BIC`: bic_swift\n * `ACH`: ach_routing_code\n * `ABA`: aba\n * `ROUTING`: routing_code\n * `SORT_CODE`: sort_code\n',
  },
)

export type FundingDetailRoutingCodeType = Static<typeof FundingDetailRoutingCodeTypeSchema>

export const FundingDetailSchema = Type.Object(
  {
    account_holder_name: Type.Optional(Type.String()),
    account_number: Type.Optional(Type.String()),
    account_number_type: Type.Optional(Type.String()),
    bank_address: Type.Optional(Type.String()),
    bank_country: Type.Optional(Type.String()),
    bank_name: Type.Optional(Type.String()),
    currency: Type.Optional(Type.String()),
    payment_type: Type.Optional(FundingDetailPaymentTypeSchema),
    routing_code: Type.Optional(Type.String()),
    routing_code_type: Type.Optional(FundingDetailRoutingCodeTypeSchema),
  },
  {
    ref: 'FundingDetail',
    description:
      'Gets funding details that can be used to settle and collect funds in each available currency.\n',
  },
)

export type FundingDetail = Static<typeof FundingDetailSchema>

export const FundingWalletRecipientBankSchema = Type.Object(
  {
    account_number: Type.Optional(Type.String({ description: 'Bank account number.' })),
    bic_swift: Type.Optional(Type.String({ description: 'BIC/SWIFT code' })),
    city: Type.Optional(Type.String({ description: 'City' })),
    company_name: Type.Optional(Type.String()),
    country: Type.Optional(Type.String({ description: 'Two-letter ISO country code.' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date the beneficiary record was created.' }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          "Currency in which money is held in the beneficiary's bank account. Three-digit currency code.",
      }),
    ),
    first_name: Type.Optional(Type.String()),
    iban: Type.Optional(Type.String({ description: 'IBAN code' })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    last_name: Type.Optional(Type.String()),
    payment_types: Type.Optional(Type.Array(FundingDetailPaymentTypeSchema)),
    postal_code: Type.Optional(Type.String({ description: 'Postal code' })),
    routing_code: Type.Optional(Type.String({ description: 'Value for "routing_code_type".' })),
    routing_code_type: Type.Optional(Type.String({ description: 'Local payment routing system.' })),
    state_or_province: Type.Optional(Type.String({ description: 'State or province.' })),
    street_address: Type.Optional(Type.String()),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date the beneficiary record was last updated.',
      }),
    ),
  },
  { ref: 'FundingWalletRecipientBank' },
)

export type FundingWalletRecipientBank = Static<typeof FundingWalletRecipientBankSchema>

export const FundingWalletTransferDirectionSchema = Type.Union(
  [Type.Literal('incoming'), Type.Literal('outgoing')],
  {
    ref: 'FundingWalletTransferDirection',
    description: 'Status:\n * `incoming`: incoming amount\n * `outgoing`: outgoing amount\n',
  },
)

export type FundingWalletTransferDirection = Static<typeof FundingWalletTransferDirectionSchema>

export const TransferFeeSchema = Type.Object(
  {
    amount: Type.String(),
    currency: CurrencySchema,
    payment_type: FeePaymentTypeSchema,
    type: FeeTypeSchema,
  },
  { ref: 'TransferFee' },
)

export type TransferFee = Static<typeof TransferFeeSchema>

export const FundingWalletTransferStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('CANCELED'),
    Type.Literal('EXECUTED'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETE'),
  ],
  {
    ref: 'FundingWalletTransferStatus',
    description:
      'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETE`: Transfer has settled\n',
  },
)

export type FundingWalletTransferStatus = Static<typeof FundingWalletTransferStatusSchema>

export const UsdSchema = Type.Object({ amount: Type.String() }, { ref: 'Usd' })

export type Usd = Static<typeof UsdSchema>

export const FundingWalletTransferSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ format: 'uuid' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    direction: Type.Optional(FundingWalletTransferDirectionSchema),
    fees: Type.Optional(Type.Array(TransferFeeSchema)),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    original_amount: Type.Optional(
      Type.String({
        description:
          '**Deprecation notice:**\nUse `total_amount` for the actual amount debited from the account.\n\nSince: 2026-09-22\nSunset: 2026-12-21\n\n---\n\nThe amount you should expect to receive, calculated as requested amount - fees.',
        deprecated: true,
      }),
    ),
    original_currency: Type.Optional(
      Type.String({ description: 'The currency of the withdrawn amount, 3-letter ISO code' }),
    ),
    payment_type: Type.Optional(FundingDetailPaymentTypeSchema),
    requested_amount: Type.Optional(
      Type.String({ description: 'The amount requested when the transfer was created.' }),
    ),
    status: Type.Optional(FundingWalletTransferStatusSchema),
    total_amount: Type.Optional(
      Type.String({
        description:
          'The total amount moved for the transfer. For outgoing transfers with fees added on top, this is the requested amount plus fees (the total debited from the account). For fee-inclusive outgoing withdrawals, fees are taken out of the requested amount, so this equals requested_amount. For incoming transfers, this is the requested amount credited to the account.',
      }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    usd: Type.Optional(UsdSchema),
  },
  { ref: 'FundingWalletTransfer' },
)

export type FundingWalletTransfer = Static<typeof FundingWalletTransferSchema>

export const IFFeeTypeSchema = Type.Union([Type.Literal('partner'), Type.Literal('alpaca')], {
  ref: 'IFFeeType',
  description:
    'Status:\n * `partner`: The fee on a transfer that was allocated to the partner\n * `alpaca`: The fee on a transfer that was allocated to Alpaca\n',
})

export type IFFeeType = Static<typeof IFFeeTypeSchema>

export const IFFeeSchema = Type.Object(
  { amount: Type.String(), id: Type.String({ format: 'uuid' }), type: IFFeeTypeSchema },
  { ref: 'IFFee' },
)

export type IFFee = Static<typeof IFFeeSchema>

export const IPOEventSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The account this event applies to. Only populated for `Allocation` events; omitted for system-wide verbs (`Offering`, `OfferingUpdate`, `Prospectus`, `SixtyMinMail`, `OfferingCancellation`).\n',
      }),
    ),
    at: Type.String({
      format: 'date-time',
      description: 'Timestamp the event was emitted by the streaming service.',
    }),
    correspondent: Type.Optional(
      Type.String({
        description:
          'The correspondent that owns the account. Only populated for `Allocation` events.\n',
        examples: ['COR1'],
      }),
    ),
    event_id: Type.String({
      description:
        'Lexically sortable, monotonically increasing identifier for this event. Use this value with `since_id`/`until_id` to resume the stream from a known point.',
    }),
    offering_reference: Type.String({
      description:
        'The IPO offering this event refers to. Use this value with `GET /v1/ipos/{offering_reference}` to fetch the full offering metadata.\n',
      examples: ['FI111225'],
    }),
    payload: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Verb-specific payload. The shape varies by `verb` - see schema description and `components/examples` for the structure of each. **Omitted entirely for `OfferingCancellation`.**\n',
        },
      ),
    ),
    received_at: Type.String({
      format: 'date-time',
      description:
        "Timestamp the upstream event was first received by Alpaca's IPO ingestion pipeline (before fanout).",
    }),
    verb: Type.Union(
      [
        Type.Literal('Allocation'),
        Type.Literal('Offering'),
        Type.Literal('OfferingUpdate'),
        Type.Literal('Prospectus'),
        Type.Literal('SixtyMinMail'),
        Type.Literal('OfferingCancellation'),
      ],
      { description: 'The IPO event type. Determines the shape of `payload`.' },
    ),
  },
  {
    ref: 'IPOEvent',
    description:
      'Represents an IPO offering lifecycle event delivered over the IPO events streaming API (`/v2/events/ipos`).\n\nIPO events come in six `verb` types:\n- **`Offering`** - initial publication of an offering. The `payload` carries `name`, `available_to_order`, `ticker_symbol`, `min_price`, `max_price` (and optional `source`).\n- **`OfferingUpdate`** - update to a previously published offering. The `payload` shape is identical to `Offering`.\n- **`Prospectus`** - prospectus document is now available. The `payload` carries `prospectus_url` and `subject`.\n- **`SixtyMinMail`** - 60-minute pricing window has opened, no new orders accepted. The `payload` carries `sixty_minute_expiration_time` and `subject`.\n- **`Allocation`** - final allocation result for a specific account. The `payload` carries `cusip_id`, `final_price`, `allocated_shares`, `allocated_amount`, `subject`. **This is the only verb that is account-scoped**: `account_id` and `correspondent` are populated.\n- **`OfferingCancellation`** - offering was cancelled. **No `payload` is present.**\n\nSee the example payloads below for a concrete example per verb.\n',
    examples: [
      {
        at: '2026-03-20T12:24:58.807230Z',
        event_id: '01J9RPMV5TKB8WX3M4F1KZ7QH2',
        offering_reference: 'FI111225',
        payload: {
          available_to_order: 'Available',
          max_price: '42',
          min_price: '42',
          name: 'Example Corp',
          source: 'example source',
          ticker_symbol: 'EXMP',
        },
        received_at: '2026-03-20T12:24:58.500000Z',
        verb: 'Offering',
      },
      {
        at: '2026-03-20T15:42:11.118274Z',
        event_id: '01J9RQ5HNZQK7M3RDVJ8XBPCT1',
        offering_reference: 'FI111225',
        payload: {
          available_to_order: 'Available',
          max_price: '44',
          min_price: '40',
          name: 'Example Corp',
          source: 'example source',
          ticker_symbol: 'EXMP',
        },
        received_at: '2026-03-20T15:42:10.892140Z',
        verb: 'OfferingUpdate',
      },
      {
        at: '2026-03-19T23:26:46.853262Z',
        event_id: '01J9RSGD8JR2A4K7MZNTPVQ5XW',
        offering_reference: 'FI111225',
        payload: {
          prospectus_url: 'https://example.com/prospectus/example-corp.pdf',
          subject: 'IPO Prospectus: Example Corp',
        },
        received_at: '2026-03-19T23:26:46.612880Z',
        verb: 'Prospectus',
      },
      {
        at: '2026-03-19T22:50:11.729329Z',
        event_id: '01J9RT9P3WYH8KCJM2LFQX5ZRD',
        offering_reference: 'FI111225',
        payload: {
          sixty_minute_expiration_time: '2026-03-19T23:50:11.729329Z',
          subject: 'IPO 60 Minute Mail: Example Corp',
        },
        received_at: '2026-03-19T22:50:11.512640Z',
        verb: 'SixtyMinMail',
      },
      {
        account_id: '6221407b-32b2-3e6b-a7fe-cd79e1b68ba3',
        at: '2026-03-20T00:15:42.318901Z',
        correspondent: 'COR1',
        event_id: '01J9RTPZGHKVB8M3X4F5J7LCQ9',
        offering_reference: 'FI111225',
        payload: {
          allocated_amount: '1764',
          allocated_shares: '42',
          cusip_id: '123456789',
          final_price: '42',
          subject: 'IPO Allocation: Example Corp',
        },
        received_at: '2026-03-20T00:15:42.103572Z',
        verb: 'Allocation',
      },
      {
        at: '2026-03-20T12:24:52.325158Z',
        event_id: '01J9RVB6Y4ZK8M3N7QD2WX1RFP',
        offering_reference: 'FI111225',
        received_at: '2026-03-20T12:24:52.110430Z',
        verb: 'OfferingCancellation',
      },
    ],
  },
)

export type IPOEvent = Static<typeof IPOEventSchema>

export const IPOOfferingSchema = Type.Object(
  {
    anticipated_shares: Type.Optional(
      Type.Integer({ description: 'Anticipated total share count for the offering, when known.' }),
    ),
    availability: Type.Union(
      [Type.Literal('available'), Type.Literal('not_available'), Type.Literal('closed')],
      {
        description:
          'Whether the offering is currently accepting orders.\n- `available` - accepting new orders.\n- `not_available` - not yet open for orders.\n- `closed` - no longer accepting orders.\n\nNote: the IPO Events Stream uses a different casing for the analogous `payload.available_to_order` field on `Offering`/`OfferingUpdate` events (`Available`, `NotAvailable`, `Closed`).\n',
        examples: ['available'],
      },
    ),
    cusip_id: Type.Optional(
      Type.String({ description: 'CUSIP identifier of the offering.', examples: ['123456789'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A longer human-readable description of the offering, when available.',
      }),
    ),
    ipo_reference: Type.String({
      description:
        'The unique offering identifier used across the IPO Events Stream and `/v1/ipos/{offering_reference}`. Note that this value is also used as the path parameter, where it is named `offering_reference`.\n',
      examples: ['FI111225'],
    }),
    logo_small: Type.Optional(
      Type.String({ description: 'URL to a small logo asset for the issuer.' }),
    ),
    max_price: Type.String({
      description: 'Upper bound of the indicated price range.',
      examples: ['42'],
    }),
    max_ticket_size: Type.Optional(Type.String({ description: 'Maximum allowed order amount.' })),
    min_price: Type.String({
      description: 'Lower bound of the indicated price range.',
      examples: ['42'],
    }),
    min_ticket_size: Type.Optional(Type.String({ description: 'Minimum allowed order amount.' })),
    name: Type.String({
      description: 'The official name of the offering.',
      examples: ['Example Corp'],
    }),
    no_new_orders: Type.Boolean({
      description:
        'When `true`, the offering is in its 60-minute pricing window and is not accepting new orders. This mirrors the `SixtyMinMail` event on the IPO Events Stream.\n',
      examples: [false],
    }),
    offering_type: Type.String({
      description: 'The type of offering. Currently always `IPO`.',
      examples: ['IPO'],
    }),
    prospectus_url: Type.Optional(
      Type.String({
        description:
          'URL to the prospectus document. Mirrors the `prospectus_url` payload of the corresponding `Prospectus` event on the IPO Events Stream.\n',
      }),
    ),
    settlement_date: Type.Optional(
      Type.String({ format: 'date', description: 'Anticipated settlement date.' }),
    ),
    ticker_symbol: Type.Optional(
      Type.String({
        description:
          'The ticker symbol that will be used once the security begins trading on the secondary market.',
        examples: ['EXMP'],
      }),
    ),
    trade_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Anticipated first trading date on the secondary market.',
      }),
    ),
    underwriters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of underwriter names participating in the offering.',
      }),
    ),
    unit_step_size: Type.Optional(
      Type.String({
        description: 'The minimum increment in which order quantities can be specified.',
      }),
    ),
  },
  {
    ref: 'IPOOffering',
    description:
      'An IPO (Initial Public Offering) offering exposed via the IPO discovery REST API. Returned by `GET /v1/ipos` and `GET /v1/ipos/{offering_reference}`.\n\nMost IPO lifecycle changes (new offerings, prospectus availability, 60-minute mail, allocations, cancellations) are pushed in real time over the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
  },
)

export type IPOOffering = Static<typeof IPOOfferingSchema>

export const IPOOfferingListResponseSchema = Type.Object(
  {
    data: Type.Array(IPOOfferingSchema, {
      description: 'The page of IPO offerings matching the query.',
    }),
    next_page_token: Type.Union([
      Type.String({
        description:
          'Opaque cursor for the next page of results. When `null`, there are no further pages. Pass this value back as the `page_token` query parameter to fetch the next page.\n',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'IPOOfferingListResponse', description: 'Wrapper response returned by `GET /v1/ipos`.' },
)

export type IPOOfferingListResponse = Static<typeof IPOOfferingListResponseSchema>

export const IPOOfferingResponseSchema = Type.Object(
  { data: IPOOfferingSchema },
  {
    ref: 'IPOOfferingResponse',
    description: 'Wrapper response returned by `GET /v1/ipos/{offering_reference}`.',
  },
)

export type IPOOfferingResponse = Static<typeof IPOOfferingResponseSchema>

export const InstantFundingStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('CANCELED'),
    Type.Literal('EXECUTED'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED'),
  ],
  {
    ref: 'InstantFundingStatus',
    description:
      'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `EXECUTED`: All fees (including Partner fee) are transacted\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETED`: All transactions are settled\n',
  },
)

export type InstantFundingStatus = Static<typeof InstantFundingStatusSchema>

export const InterestSchema = Type.Object(
  {
    amount: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    date: Type.String({ format: 'date' }),
    id: Type.String({ format: 'uuid' }),
    reconciled_at: Type.String({ format: 'date-time' }),
    status: InstantFundingStatusSchema,
  },
  { ref: 'Interest' },
)

export type Interest = Static<typeof InterestSchema>

export const InstantFundingSchema = Type.Object(
  {
    account_no: Type.String(),
    amount: Type.String(),
    created_at: Type.String({ format: 'date-time' }),
    deadline: Type.String({ format: 'date' }),
    fees: Type.Array(IFFeeSchema),
    id: Type.String({ format: 'uuid' }),
    interests: Type.Array(InterestSchema),
    remaining_payable: Type.String(),
    source_account_no: Type.String(),
    status: InstantFundingStatusSchema,
    system_date: Type.String({ format: 'date' }),
    total_interest: Type.String(),
  },
  { ref: 'InstantFunding' },
)

export type InstantFunding = Static<typeof InstantFundingSchema>

export const IssueOAuthTokenResponseSchema = Type.Object(
  {
    access_token: Type.String({ description: 'OAuth token' }),
    scope: Type.String({ description: "Token's scope" }),
    token_type: Type.Literal('Bearer', { description: 'Always `Bearer`', examples: ['Bearer'] }),
  },
  {
    ref: 'IssueOAuthTokenResponse',
    description: '',
    examples: [
      {
        access_token: '87586f14-c3f4-4912-b107-f75bc17ff87a',
        scope: 'general',
        token_type: 'Bearer',
      },
    ],
  },
)

export type IssueOAuthTokenResponse = Static<typeof IssueOAuthTokenResponseSchema>

export const JITLedgerAccountSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ description: 'Creation time in UNIX format' })),
    id: Type.Optional(Type.String({ description: 'The ledger ID' })),
    ledger_name: Type.Optional(Type.String({ description: 'The ledger name' })),
    status: Type.Optional(Type.String()),
  },
  {
    ref: 'JITLedgerAccount',
    examples: [
      {
        created_at: '1653532627',
        id: '2896b9e2-3198-44cd-a08e-4cc4079aee33',
        ledger_name: 'Securities JIT IN',
        status: 'active',
      },
    ],
  },
)

export type JITLedgerAccount = Static<typeof JITLedgerAccountSchema>

export const JITReportDownloadURLSchema = Type.Object(
  {
    expires_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the signed URL expires.',
      examples: ['2026-04-14T23:55:00Z'],
    }),
    filename: Type.String({
      description: 'Name of the generated report file.',
      examples: ['ALPC-2026-04-14-common_stock-detail.csv'],
    }),
    url: Type.String({
      format: 'uri',
      description: 'Temporary signed URL used to download the report.',
    }),
  },
  { ref: 'JITReportDownloadURL' },
)

export type JITReportDownloadURL = Static<typeof JITReportDownloadURLSchema>

export const JITReportTypeSchema = Type.Union(
  [
    Type.Literal('detail'),
    Type.Literal('detail_v2'),
    Type.Literal('net_summary'),
    Type.Literal('net_summary_v2'),
    Type.Literal('net_payment'),
    Type.Literal('net_payment_final'),
    Type.Literal('gross_summary'),
    Type.Literal('gross_summary_v2'),
    Type.Literal('gross_payment'),
    Type.Literal('gross_payment_final'),
    Type.Literal('obligation'),
    Type.Literal('obligation_v2'),
    Type.Literal('settlement'),
    Type.Literal('balance'),
    Type.Literal('summary'),
    Type.Literal('payment'),
  ],
  {
    ref: 'JITReportType',
    description:
      "Report file to retrieve. Availability depends on the correspondent's JIT configuration. The `_v2` suffix identifies a file format, not JIT generation v2.",
    examples: ['gross_summary_v2'],
  },
)

export type JITReportType = Static<typeof JITReportTypeSchema>

export const JournalSchema = Type.Union(
  [
    Type.Intersect([JNLCSchema, Type.Object({ entry_type: Type.Literal('JNLC') })]),
    Type.Intersect([JNLSSchema, Type.Object({ entry_type: Type.Literal('JNLS') })]),
  ],
  {
    ref: 'Journal',
    description:
      'Represents a cash or securities transfer between accounts, selected by `entry_type`.',
    examples: [
      {
        currency: 'USD',
        description: '',
        entry_type: 'JNLC',
        from_account: '8f8c8cee-2591-4f83-be12-82c659b5e748',
        id: '56f106e5-25a4-4eee-96fa-25bb05dc86bc',
        net_amount: '1000',
        price: null,
        qty: null,
        settle_date: null,
        status: 'pending',
        symbol: null,
        system_date: null,
        to_account: '399f85f1-cbbd-4eaa-a934-70027fb5c1de',
      },
      {
        currency: 'USD',
        description: 'this is a test journal',
        entry_type: 'JNLS',
        from_account: '8f4f3d11-4483-4199-840f-6c5fe0b7ca24',
        id: 'f45f67e8-d1fc-4136-aa4f-cf4460aecdfc',
        net_amount: null,
        price: '128.23',
        qty: '0.5',
        settle_date: '2020-12-24',
        status: 'executed',
        symbol: 'AAPL',
        system_date: '2020-12-24',
        to_account: 'a7a7e666-6f2a-433c-8c33-17b66b8941fa',
      },
    ],
  },
)

export type Journal = Static<typeof JournalSchema>

export const JournalStatusFromSchema = Type.Union([JournalStatusSchema, Type.Literal('')], {
  ref: 'JournalStatusFrom',
  description:
    'Previous journal status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
})

export type JournalStatusFrom = Static<typeof JournalStatusFromSchema>

export const JournalStatusEventSchema = Type.Object(
  {
    at: Type.String({ format: 'date-time', minLength: 1, description: 'Timestamp of event' }),
    entry_type: JournalEntryTypeSchema,
    event_id: Type.Optional(
      Type.Integer({
        description:
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
      }),
    ),
    event_ulid: Type.String({
      description: 'lexically sortable, monotonically increasing character array',
    }),
    journal_id: Type.String({ format: 'uuid', description: 'The UUID of the related Journal' }),
    status_from: JournalStatusFromSchema,
    status_to: JournalStatusSchema,
  },
  {
    ref: 'JournalStatusEvent',
    description: "Represents a change in a Journal's status, sent over the events streaming api.\n",
    examples: [
      {
        at: '2021-05-07T10:28:23.163857Z',
        entry_type: 'JNLC',
        event_id: 1406,
        event_ulid: '01F535Y1FVY8WZHE763HCNS8SZ',
        journal_id: '2f144d2a-91e6-46ff-8e37-959a701cc58d',
        status_from: '',
        status_to: 'queued',
      },
    ],
  },
)

export type JournalStatusEvent = Static<typeof JournalStatusEventSchema>

export const JournalStatusEventV2Schema = Type.Object(
  {
    at: Type.String({ format: 'date-time', minLength: 1, description: 'Timestamp of event' }),
    batch_error_message: Type.Optional(
      Type.String({
        description:
          'If journal submitted in batch (that is, idempotency_key_type is batch), this is the error message of the batch journal execution.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the journal event when submitted',
        examples: ['Journal of cash between accounts'],
      }),
    ),
    entry_type: JournalEntryTypeSchema,
    event_id: Type.String({
      description: 'lexically sortable, monotonically increasing character array',
    }),
    idempotency_key: Type.Optional(
      Type.String({ format: 'uuid', description: 'The idempotency key of the journal event' }),
    ),
    idempotency_key_type: Type.Optional(
      Type.Union([Type.Literal('single'), Type.Literal('batch')], {
        description: 'The type of idempotency key',
      }),
    ),
    journal_id: Type.String({ format: 'uuid', description: 'The UUID of the related Journal' }),
    status_from: JournalStatusFromSchema,
    status_to: JournalStatusSchema,
  },
  {
    ref: 'JournalStatusEventV2',
    description: "Represents a change in a Journal's status, sent over the events streaming api.\n",
    examples: [
      {
        at: '2021-05-07T10:28:23.163857Z',
        description: 'Journal of cash between accounts',
        entry_type: 'JNLC',
        event_id: '01F535Y1FVY8WZHE763HCNS8SZ',
        journal_id: '2f144d2a-91e6-46ff-8e37-959a701cc58d',
        status_from: '',
        status_to: 'queued',
      },
      {
        at: '2021-05-07T10:28:23.163857Z',
        description: 'Journal of cash between accounts',
        entry_type: 'JNLC',
        event_id: '01F535Y1FVY8WZHE763HCNS8SZ',
        idempotency_key: '72bdf18f-7410-43ec-b4e8-b6e41c5c0160',
        idempotency_key_type: 'single',
        journal_id: '2f144d2a-91e6-46ff-8e37-959a701cc58d',
        status_from: 'queued',
        status_to: 'executed',
      },
    ],
  },
)

export type JournalStatusEventV2 = Static<typeof JournalStatusEventV2Schema>

export const ListAPRTiersResponseSchema = Type.Object(
  {
    apr_tiers: Type.Optional(
      Type.Array(APRTierSchema, {
        description: 'All configured APR tiers available for assignment to accounts',
      }),
    ),
  },
  {
    ref: 'ListAPRTiersResponse',
    description: 'Response to a successful request for a list of APR tiers.\n',
  },
)

export type ListAPRTiersResponse = Static<typeof ListAPRTiersResponseSchema>

export const ListFPSLLoansResponseSchema = Type.Object(
  {
    loans: Type.Array(FPSLLoanSchema, {
      description: 'All FPSL loans matching the filter criteria',
    }),
    next_page_token: Type.Union([
      Type.String({
        description:
          'The token to use to retrieve the next page of results. If `null`, there are no more pages.\n',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ListFPSLLoansResponse',
    description: 'Response to a successful request for a list of FPSL loans.\n',
    examples: [
      {
        loans: [
          {
            account_id: '06d83e79-5bea-4ce9-a362-a25251a700ec',
            account_number: '286873545',
            collateral: '1161.015',
            correspondent: 'LPCA',
            date: '2025-03-21',
            interest: { customer: '1.23', partner: '1.65' },
            market_value: '1138.25',
            quantity: 5,
            symbol: 'AAPL',
            updated_at: '2025-03-21T15:54:19.857034+01:00',
          },
        ],
        next_page_token: null,
      },
    ],
  },
)

export type ListFPSLLoansResponse = Static<typeof ListFPSLLoansResponseSchema>

export const ListFundingDetailsSchema = Type.Object(
  { funding_details: Type.Optional(Type.Array(FundingDetailSchema)) },
  { ref: 'ListFundingDetails' },
)

export type ListFundingDetails = Static<typeof ListFundingDetailsSchema>

export const ListSortBySchema = Type.Union(
  [Type.Literal('created_at'), Type.Literal('amount'), Type.Literal('deadline')],
  { ref: 'ListSortBy' },
)

export type ListSortBy = Static<typeof ListSortBySchema>

export const ListTransfersResponseSchema = Type.Object(
  { transfers: Type.Optional(Type.Array(FundingWalletTransferSchema)) },
  { ref: 'ListTransfersResponse' },
)

export type ListTransfersResponse = Static<typeof ListTransfersResponseSchema>

export const NextPageTokenSchema = Type.Union([
  Type.String({
    ref: 'NextPageToken',
    description:
      'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
    examples: ['MTAwMA=='],
  }),
  Type.Null(),
])

export type NextPageToken = Static<typeof NextPageTokenSchema>

export const NonTradeActivityEventSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid', description: 'Account UUID' }),
    at: Type.String({
      format: 'date-time',
      description: 'Timestamp of when the event was emitted',
    }),
    cusip: Type.Optional(
      Type.String({
        description: 'CUSIP the event is associated with, not present when no CUSIP is applicable',
        examples: ['037833100'],
      }),
    ),
    description: Type.String({
      description: 'Additional information about the event, empty string if not applicable',
      examples: ['Example description'],
    }),
    entry_type: Type.String({
      description: 'Type of entry for e.g JNLC, FEE, INT, DIVNRA etc',
      examples: ['JNLC'],
    }),
    event_id: Type.Optional(
      Type.Integer({ description: 'Monotonically increasing 64bit integer' }),
    ),
    event_ulid: Type.String({
      description: 'lexically sortable, monotonically increasing character array',
    }),
    id: Type.String({ format: 'uuid', description: 'Record UUID' }),
    net_amount: Type.Number({
      description: 'Net amount if applicable, 0 otherwise',
      examples: [1],
    }),
    per_share_amount: Type.Optional(
      Type.Number({ description: 'Per share amount if applicable', examples: [0.3] }),
    ),
    price: Type.Optional(
      Type.String({ description: 'Price if applicable.', examples: ['0.38921'] }),
    ),
    qty: Type.Optional(
      Type.Number({ description: 'Quantity of the stock affected. 0 for cash events' }),
    ),
    settle_date: Type.String({ format: 'date', description: 'Date of settlement if applicable' }),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('executed'),
          Type.Literal('correct'),
          Type.Literal('canceled'),
          Type.Literal('pending'),
        ],
        {
          description:
            'Status of the event. `pending` is an internal/preprocessing status for journal-type NTAs and is only emitted when the subscriber opts in with `include_preprocessing=true`.\n',
          examples: ['executed'],
        },
      ),
    ),
    symbol: Type.Optional(
      Type.String({
        description:
          'Symbol the event is associated with, empty string when no symbol is applicable',
        examples: ['AAPL'],
      }),
    ),
    system_date: Type.String({
      format: 'date',
      description: 'Date of the event recorded in the system',
    }),
  },
  {
    ref: 'NonTradeActivityEvent',
    description: 'Represents a non-trade activity SSE event',
    examples: [
      {
        account_id: '8e00606a-c9ac-409a-ba45-f55e8f77984a',
        at: '2024-11-26T15:25:17.803914Z',
        description: '',
        entry_type: 'JNLC',
        event_ulid: '01JDMH7BKCCB4XY5F11HN63NZX',
        id: 'afb78fa2-7e4c-4e0a-bca2-2e0d26a87f88',
        net_amount: 10,
        qty: 0,
        settle_date: '2024-11-26',
        status: 'executed',
        symbol: '',
        system_date: '2024-11-26',
      },
      {
        account_id: '11629972-5fd6-4e14-ad9e-0f0cabd2777f',
        at: '2024-11-12T01:15:53.132425Z',
        description:
          'TAF fee for proceed of 0.010052895 shares (1 trades) on 2024-11-11 by 613651765',
        entry_sub_type: 'TAF',
        entry_type: 'FEE',
        event_ulid: '01JCEZ1ZDCE44GFX6WZ75N4199',
        id: 'd96cea8a-6a77-46cd-bb7b-df6d74442653',
        net_amount: -0.01,
        qty: 0,
        settle_date: '2024-11-12',
        status: 'executed',
        symbol: '',
        system_date: '2024-11-11',
      },
    ],
  },
)

export type NonTradeActivityEvent = Static<typeof NonTradeActivityEventSchema>

export const OAuthTokenRequestSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid', description: 'end-user account ID' }),
    client_id: Type.String({ description: 'OAuth client ID' }),
    client_secret: Type.String({ description: 'OAuth client secret' }),
    redirect_uri: Type.String({ description: 'redirect URI for the OAuth flow' }),
    scope: Type.String({ description: 'scopes requested by the OAuth flow' }),
  },
  {
    ref: 'OAuthTokenRequest',
    description: 'This model is used for both the Issue and Authorize OAuth token routes',
    examples: [
      {
        account_id: '0d18ae51-3c94-4511-b209-101e1666416b',
        client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
        client_secret: 'bbb14da2b6b8e7117a3c52a910e1dc2a',
        redirect_uri: 'http://localhost',
        scope: 'general',
      },
    ],
  },
)

export type OAuthTokenRequest = Static<typeof OAuthTokenRequestSchema>

export const OathClientResponseSchema = Type.Object(
  {
    client_id: Type.Optional(Type.String({ description: 'OAuth client id' })),
    description: Type.Optional(Type.String()),
    live_trading_approved: Type.Optional(Type.Boolean({ examples: [true] })),
    name: Type.Optional(Type.String({ description: 'Broker name (your name)' })),
    privacy_policy: Type.Optional(Type.String({ description: 'URL of Privacy Policy' })),
    redirect_uri: Type.Optional(Type.Array(Type.String())),
    status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('DISABLED')], {
        description: 'ACTIVE or DISABLED',
        examples: ['ACTIVE'],
      }),
    ),
    terms_of_use: Type.Optional(Type.String({ description: 'URL of Terms of Use' })),
    url: Type.Optional(Type.String()),
  },
  {
    ref: 'OathClientResponse',
    examples: [
      {
        client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
        description: 'Sample description',
        live_trading_approved: true,
        name: 'TradingApp',
        privacy_policy: '',
        redirect_uri: ['http://localhost'],
        status: 'ACTIVE',
        terms_of_use: '',
        url: 'http://test.com',
      },
    ],
  },
)

export type OathClientResponse = Static<typeof OathClientResponseSchema>

export const OnfidoSDKOutcomeSchema = Type.Union(
  [
    Type.Literal('NOT_STARTED'),
    Type.Literal('USER_EXITED'),
    Type.Literal('SDK_ERROR'),
    Type.Literal('USER_COMPLETED'),
  ],
  {
    ref: 'OnfidoSDKOutcome',
    description:
      '"NOT_STARTED"\tThe user has not started the SDK flow yet. outcome is set to this default value upon token generation\n"USER_EXITED"\tThe user exited the SDK flow\n"SDK_ERROR"\tAn error occurred in the SDK flow\n"USER_COMPLETED"\tThe user completed the SDK flow',
  },
)

export type OnfidoSDKOutcome = Static<typeof OnfidoSDKOutcomeSchema>

export const OptionDeliverableSchema = Type.Object(
  {
    allocation_percentage: Type.String({
      description:
        'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
      examples: ['100'],
    }),
    amount: Type.String({
      description:
        'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
      examples: ['100'],
    }),
    asset_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
        examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
      }),
    ),
    delayed_settlement: Type.Boolean({
      description:
        'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
      examples: [false],
    }),
    settlement_method: Type.Union(
      [Type.Literal('BTOB'), Type.Literal('CADF'), Type.Literal('CAFX'), Type.Literal('CCC')],
      {
        description:
          'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
        examples: ['CCC'],
      },
    ),
    settlement_type: Type.Union(
      [
        Type.Literal('T+0'),
        Type.Literal('T+1'),
        Type.Literal('T+2'),
        Type.Literal('T+3'),
        Type.Literal('T+4'),
        Type.Literal('T+5'),
      ],
      {
        description:
          'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
        examples: ['T+2'],
      },
    ),
    symbol: Type.String({
      description:
        'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
      examples: ['AAPL'],
    }),
    type: Type.Union([Type.Literal('cash'), Type.Literal('equity')], {
      description:
        'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
      examples: ['equity'],
    }),
  },
  { ref: 'OptionDeliverable' },
)

export type OptionDeliverable = Static<typeof OptionDeliverableSchema>

export const OptionContractSchema = Type.Object(
  {
    close_price: Type.Optional(
      Type.String({ description: 'The close price of the option contract.', examples: ['148.38'] }),
    ),
    close_price_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date of the close price data.',
        examples: ['2023-12-11'],
      }),
    ),
    deliverables: Type.Optional(
      Type.Array(OptionDeliverableSchema, {
        description:
          'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
      }),
    ),
    expiration_date: Type.String({
      format: 'date',
      description: 'The expiration date of the option contract.',
      examples: ['2025-06-20'],
    }),
    id: Type.String({
      description: 'The unique identifier of the option contract.',
      examples: ['98359ef7-5124-49f3-85ea-5cf02df6defa'],
    }),
    multiplier: Type.String({
      description:
        'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
      examples: ['100'],
    }),
    name: Type.String({
      description: 'The name of the option contract.',
      examples: ['AAPL Jun 20 2025 100 Call'],
    }),
    open_interest: Type.Optional(
      Type.String({ description: 'The open interest of the option contract.', examples: ['237'] }),
    ),
    open_interest_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date of the open interest data.',
        examples: ['2023-12-11'],
      }),
    ),
    ppind: Type.Boolean({
      description:
        'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
      examples: [true],
    }),
    root_symbol: Type.Optional(
      Type.String({ description: 'The root symbol of the option contract.', examples: ['AAPL'] }),
    ),
    size: Type.String({
      description:
        'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
      examples: ['100'],
    }),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'The status of the option contract.',
      examples: ['active'],
    }),
    strike_price: Type.String({
      description: 'The strike price of the option contract.',
      examples: ['100'],
    }),
    style: Type.Union([Type.Literal('american'), Type.Literal('european')], {
      description: 'The style of the option contract.',
      examples: ['american'],
    }),
    symbol: Type.String({
      description: 'The symbol representing the option contract.',
      examples: ['AAPL250620C00100000'],
    }),
    tradable: Type.Boolean({
      description: 'Indicates whether the option contract is tradable.',
      examples: [true],
    }),
    type: Type.Union([Type.Literal('call'), Type.Literal('put')], {
      description: 'The type of the option contract.',
      examples: ['call'],
    }),
    underlying_asset_id: Type.String({
      description: 'The unique identifier of the underlying asset.',
      examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
    }),
    underlying_symbol: Type.String({
      description: 'The underlying symbol of the option contract.',
      examples: ['AAPL'],
    }),
  },
  { ref: 'OptionContract' },
)

export type OptionContract = Static<typeof OptionContractSchema>

export const OptionsApprovalRequestSchema = Type.Object(
  {
    level: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        examples: [3],
      }),
    ),
  },
  { ref: 'OptionsApprovalRequest' },
)

export type OptionsApprovalRequest = Static<typeof OptionsApprovalRequestSchema>

export const OptionsApprovalStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('APPROVED'),
    Type.Literal('LOWER_LEVEL_APPROVED'),
    Type.Literal('REJECTED'),
  ],
  {
    ref: 'OptionsApprovalStatus',
    description:
      'The request status.\n- PENDING: The request is under review.\n- APPROVED: The request has been successfully approved, the account is now able to trade options.\n- LOWER_LEVEL_APPROVED: The request has been approved for a level lower than the requested one.\n- REJECTED: The request has been rejected.\n',
    examples: ['PENDING'],
  },
)

export type OptionsApprovalStatus = Static<typeof OptionsApprovalStatusSchema>

export const OptionsApprovalResponseSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The account ID.',
        examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'],
      }),
    ),
    approved_level: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The option trading level approved for this request. Only present once the request has completed processing.\nNote that a subsequent request may be approved for a different level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles."\n',
        examples: [3],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the request was submitted.',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The request ID.',
        examples: ['88b5f678-fef5-447b-af15-f21e367e6d8c'],
      }),
    ),
    requested_level: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The request option trading level. 0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        examples: [3],
      }),
    ),
    requester: Type.Optional(
      Type.Union([Type.Literal('CORRESPONDENT'), Type.Literal('ALPACA_ADMIN')], {
        description: 'The requester of the options approval request.',
        examples: ['CORRESPONDENT'],
      }),
    ),
    status: Type.Optional(OptionsApprovalStatusSchema),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the request was last updated.',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
    ),
  },
  { ref: 'OptionsApprovalResponse' },
)

export type OptionsApprovalResponse = Static<typeof OptionsApprovalResponseSchema>

export const OptionsApprovalsListSchema = Type.Object(
  {
    next_page_token: Type.Optional(NextPageTokenSchema),
    options_approvals: Type.Optional(
      Type.Array(OptionsApprovalResponseSchema, {
        description: 'An array of options approval requests.',
      }),
    ),
  },
  { ref: 'OptionsApprovalsList', description: 'A list of options approval requests.' },
)

export type OptionsApprovalsList = Static<typeof OptionsApprovalsListSchema>

export const OrderGroupRoleSchema = Type.Union(
  [Type.Literal('entry'), Type.Literal('take_profit'), Type.Literal('stop_loss')],
  {
    ref: 'OrderGroupRole',
    description:
      'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
    examples: ['take_profit'],
  },
)

export type OrderGroupRole = Static<typeof OrderGroupRoleSchema>

export const OrderLegSchema = Type.Object(
  {
    asset_class: Type.Optional(AssetClassSchema),
    asset_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The asset ID (For options this represents the option contract ID)',
        examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
      }),
    ),
    canceled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Can be null',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    client_order_id: Type.Optional(
      Type.String({
        maxLength: 128,
        description: 'Client unique order ID',
        examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
      }),
    ),
    commission: Type.Optional(
      Type.String({
        description: 'The dollar value commission you want to charge the end user.',
        examples: ['3.14'],
      }),
    ),
    commission_bps: Type.Optional(
      Type.String({
        description:
          '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
        examples: ['10'],
        deprecated: true,
      }),
    ),
    commission_type: Type.Optional(CommissionTypeSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when order was entered',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
    ),
    expired_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Can be null',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    extended_hours: Type.Optional(Type.Boolean({ examples: [true] })),
    failed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Can be null',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    filled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Time the order was filled. Can be null if not filled',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    filled_avg_price: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
          examples: ['4.2'],
        }),
        Type.Null(),
      ]),
    ),
    filled_qty: Type.Optional(Type.String({ description: 'Filled quantity', examples: ['4.2'] })),
    group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
        examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
      }),
    ),
    group_role: Type.Optional(OrderGroupRoleSchema),
    hwm: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The highest (lowest) market price seen since the trailing stop order was submitted.',
          examples: ['3.14'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      format: 'uuid',
      description: 'Order ID generated by Alpaca',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
    legs: Type.Optional(
      Type.Union([
        Type.Array(Type.Object({}), {
          maxItems: 0,
          description:
            'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    limit_price: Type.Optional(
      Type.Union([Type.String({ description: 'Limit price', examples: ['3.14'] }), Type.Null()]),
    ),
    notional: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
          examples: ['4.2'],
        }),
        Type.Null(),
      ]),
    ),
    order_class: Type.Optional(OrderClassSchema),
    order_type: Type.Optional(OrderTypeSchema),
    position_intent: Type.Optional(PositionIntentSchema),
    qty: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
          examples: ['4.2'],
        }),
        Type.Null(),
      ]),
    ),
    replaced_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Can be null',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    replaced_by: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The order ID that this order was replaced by. (Can be null)',
          examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
        }),
        Type.Null(),
      ]),
    ),
    replaces: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The order ID that this order replaces. (Can be null)',
          examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
        }),
        Type.Null(),
      ]),
    ),
    settlement_currency: Type.Optional(
      Type.String({
        description: 'Settlement currency of the order. Omitted when the order has none.',
      }),
    ),
    side: Type.Optional(OrderSideSchema),
    status: Type.Optional(OrderStatusSchema),
    stop_price: Type.Optional(
      Type.Union([Type.String({ description: 'Stop price', examples: ['3.14'] }), Type.Null()]),
    ),
    submitted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
    ),
    swap_fee_bps: Type.Optional(
      Type.String({
        description:
          'Fee in basis points on top swap rate charged by the correspondent on every order',
      }),
    ),
    swap_rate: Type.Optional(
      Type.String({
        description:
          'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
      }),
    ),
    symbol: Type.String({ description: 'The asset symbol', examples: ['AALP'] }),
    time_in_force: Type.Optional(TimeInForceSchema),
    trail_percent: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The percent value away from the high water mark for trailing stop orders.',
          examples: ['5.0'],
        }),
        Type.Null(),
      ]),
    ),
    trail_price: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The dollar value away from the high water mark for trailing stop orders.',
          examples: ['3.14'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(OrderTypeSchema),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time of most recent change to the order',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
    ),
    usd: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Nested object to encompass the USD equivalent fields for the local currency fields',
        },
      ),
    ),
  },
  { ref: 'OrderLeg' },
)

export type OrderLeg = Static<typeof OrderLegSchema>

export const OrderSchema = Type.Object(
  {
    asset_class: Type.Optional(AssetClassSchema),
    asset_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The asset ID (For options this represents the option contract ID)',
        examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
      }),
    ),
    cancel_requested_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Time when cancellation or bust was requested (if applicable)',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    canceled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Can be null',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    client_order_id: Type.Optional(
      Type.String({
        maxLength: 128,
        description: 'Client unique order ID',
        examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
      }),
    ),
    commission: Type.Optional(
      Type.String({
        description: 'The dollar value commission for this order.',
        examples: ['3.14'],
      }),
    ),
    commission_bps: Type.Optional(
      Type.String({
        description:
          '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
        examples: ['10'],
        deprecated: true,
      }),
    ),
    commission_type: Type.Optional(CommissionTypeSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time when order was entered',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
    ),
    expired_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Can be null',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    extended_hours: Type.Optional(Type.Boolean({ examples: [true] })),
    failed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Can be null',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    filled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Time the order was filled. Can be null if not filled',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    filled_avg_price: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
          examples: ['4.2'],
        }),
        Type.Null(),
      ]),
    ),
    filled_qty: Type.Optional(Type.String({ description: 'Filled quantity', examples: ['4.2'] })),
    group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
        examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
      }),
    ),
    group_role: Type.Optional(OrderGroupRoleSchema),
    hwm: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The highest (lowest) market price seen since the trailing stop order was submitted.',
          examples: ['3.14'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      format: 'uuid',
      description: 'Order ID generated by Alpaca',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
    legs: Type.Optional(
      Type.Union([
        Type.Array(OrderLegSchema, {
          description:
            'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null.',
        }),
        Type.Null(),
      ]),
    ),
    limit_price: Type.Optional(
      Type.Union([Type.String({ description: 'Limit price', examples: ['3.14'] }), Type.Null()]),
    ),
    notional: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
          examples: ['4.2'],
        }),
        Type.Null(),
      ]),
    ),
    order_class: Type.Optional(OrderClassSchema),
    order_type: Type.Optional(OrderTypeSchema),
    position_intent: Type.Optional(PositionIntentSchema),
    qty: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
          examples: ['4.2'],
        }),
        Type.Null(),
      ]),
    ),
    replaced_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Can be null',
          examples: ['2021-03-16T18:38:01.942282Z'],
        }),
        Type.Null(),
      ]),
    ),
    replaced_by: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The order ID that this order was replaced by. (Can be null)',
          examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
        }),
        Type.Null(),
      ]),
    ),
    replaces: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The order ID that this order replaces. (Can be null)',
          examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
        }),
        Type.Null(),
      ]),
    ),
    settlement_currency: Type.Optional(
      Type.String({
        description: 'Settlement currency of the order. Omitted when the order has none.',
      }),
    ),
    side: Type.Optional(OrderSideSchema),
    status: Type.Optional(OrderStatusSchema),
    stop_price: Type.Optional(
      Type.Union([Type.String({ description: 'Stop price', examples: ['3.14'] }), Type.Null()]),
    ),
    submitted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
    ),
    swap_fee_bps: Type.Optional(
      Type.String({
        description:
          'Fee in basis points on top swap rate charged by the correspondent on every order',
      }),
    ),
    swap_rate: Type.Optional(
      Type.String({
        description:
          'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
      }),
    ),
    symbol: Type.String({ description: 'The asset symbol', examples: ['AALP'] }),
    time_in_force: Type.Optional(TimeInForceSchema),
    trail_percent: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The percent value away from the high water mark for trailing stop orders.',
          examples: ['5.0'],
        }),
        Type.Null(),
      ]),
    ),
    trail_price: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The dollar value away from the high water mark for trailing stop orders.',
          examples: ['3.14'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(OrderTypeSchema),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time of most recent change to the order',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
    ),
    usd: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Nested object to encompass the USD equivalent fields for the local currency fields',
        },
      ),
    ),
  },
  { ref: 'Order' },
)

export type Order = Static<typeof OrderSchema>

export const OrderClosedResponseSchema = Type.Object(
  {
    body: Type.Optional(OrderSchema),
    id: Type.String({ format: 'uuid', description: 'UUID of the order that was canceled' }),
    status: Type.Integer({ description: 'Http status code for the attempt to close this Order' }),
  },
  {
    ref: 'OrderClosedResponse',
    description: 'Represents the result of asking the api to cancel an Order.\n',
  },
)

export type OrderClosedResponse = Static<typeof OrderClosedResponseSchema>

export const OvercontributedIRAAccountSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ description: 'The account id' })),
    tax_year: Type.Optional(Type.Number({ description: 'The tax year' })),
    total_contribution_amount: Type.Optional(
      Type.Number({ description: 'The total contribution amount' }),
    ),
  },
  { ref: 'OvercontributedIRAAccount' },
)

export type OvercontributedIRAAccount = Static<typeof OvercontributedIRAAccountSchema>

export const PartyErrorResponseSchema = Type.Object(
  {
    error: Type.Union(
      [
        Type.Literal('invalid_request'),
        Type.Literal('not_found'),
        Type.Literal('unauthorized'),
        Type.Literal('forbidden'),
        Type.Literal('internal_error'),
        Type.Literal('party_not_found'),
        Type.Literal('invalid_party_id'),
        Type.Literal('email_in_use'),
        Type.Literal('rate_limited'),
      ],
      { description: 'Machine-readable error code', examples: ['invalid_request'] },
    ),
    error_description: Type.Optional(
      Type.String({
        description: 'Human-readable error description',
        examples: ['Validation failed'],
      }),
    ),
    fields: Type.Optional(
      Type.Array(
        Type.Object({
          error: Type.Optional(
            Type.String({
              description: 'Error message associated with the field',
              examples: ['must be an authorized signer of the party'],
            }),
          ),
          name: Type.String({
            description: 'Name of the invalid request field',
            examples: ['signer_party_id'],
          }),
        }),
        {
          description: 'List of invalid request fields, if any',
          examples: [
            [{ error: 'must be an authorized signer of the party', name: 'signer_party_id' }],
          ],
        },
      ),
    ),
  },
  {
    ref: 'PartyErrorResponse',
    additionalProperties: false,
    description:
      'Error response returned by party, agreement, document, and verification endpoints.',
  },
)

export type PartyErrorResponse = Static<typeof PartyErrorResponseSchema>

export const RebalancingConditionsResponseSchema = Type.Object(
  {
    day: Type.Union([
      Type.String({
        description:
          'Calendar day. For weekly: monday-friday. For monthly and quarterly: a day of the month from 1 to 31. For annually: MM-DD. null when the condition is not a calendar. Always present.',
        examples: ['1'],
      }),
      Type.Null(),
    ]),
    percent: Type.Union([
      Type.String({
        description:
          'Drift band threshold as a decimal string, up to two decimal places. null when the condition is not a drift band. Always present.',
        examples: ['5'],
      }),
      Type.Null(),
    ]),
    sub_type: Type.String({
      description:
        'For drift_band: absolute or relative. For calendar: weekly, monthly, quarterly, or annually. Empty string for on_portfolio_update, which has no sub-type. Always present.',
      examples: ['absolute'],
    }),
    type: Type.Union(
      [Type.Literal('drift_band'), Type.Literal('calendar'), Type.Literal('on_portfolio_update')],
      { description: 'Condition that triggers automatic rebalancing.', examples: ['drift_band'] },
    ),
  },
  {
    ref: 'RebalancingConditionsResponse',
    description:
      'A rebalancing condition as returned on a portfolio. type, sub_type, percent, and day are always present. percent and day are null when they do not apply.',
    examples: [{ day: null, percent: '5', sub_type: 'absolute', type: 'drift_band' }],
  },
)

export type RebalancingConditionsResponse = Static<typeof RebalancingConditionsResponseSchema>

export const PortfolioWeightsSchema = Type.Object(
  {
    percent: Type.String({
      description: 'Percentage allocated to this weight as a decimal string.',
    }),
    symbol: Type.Union([
      Type.String({ description: 'Asset symbol. `null` for cash weights. Always present.' }),
      Type.Null(),
    ]),
    type: Type.Union([Type.Literal('cash'), Type.Literal('asset')], {
      description: 'Type of weight entry in a portfolio.',
    }),
  },
  { ref: 'PortfolioWeights' },
)

export type PortfolioWeights = Static<typeof PortfolioWeightsSchema>

export const PortfolioSchema = Type.Object(
  {
    cooldown_days: Type.Integer({
      description:
        'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
    }),
    created_at: Type.Optional(Type.String({ description: 'Portfolio creation timestamp' })),
    description: Type.Optional(Type.String({ description: 'Text to describe portfolio' })),
    id: Type.Optional(Type.String({ description: 'Portfolio ID' })),
    name: Type.Optional(Type.String({ description: 'Name of portfolio' })),
    rebalance_conditions: Type.Array(RebalancingConditionsResponseSchema, {
      description:
        'Conditions that trigger automatic rebalancing. Always returned as an array; an empty array means the portfolio has no conditions.',
      examples: [[]],
    }),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('active'), Type.Literal('inactive'), Type.Literal('needs_adjustment')],
        { description: 'Current status of portfolio' },
      ),
    ),
    updated_at: Type.Optional(Type.String({ description: 'Portfolio updated timestamp' })),
    weights: Type.Optional(
      Type.Array(PortfolioWeightsSchema, {
        description:
          'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
      }),
    ),
  },
  { ref: 'Portfolio' },
)

export type Portfolio = Static<typeof PortfolioSchema>

export const PortfolioHistoryTimeframeSchema = Type.Union(
  [
    Type.Literal('1D'),
    Type.Literal('1H'),
    Type.Literal('15Min'),
    Type.Literal('5Min'),
    Type.Literal('1Min'),
  ],
  {
    ref: 'PortfolioHistoryTimeframe',
    description: 'An interval, duration, or window of time.',
    examples: ['15Min'],
  },
)

export type PortfolioHistoryTimeframe = Static<typeof PortfolioHistoryTimeframeSchema>

export const PortfolioHistorySchema = Type.Object(
  {
    base_value: Type.Union([
      Type.Number({ description: 'Basis in dollar of the profit loss calculation.' }),
      Type.Null(),
    ]),
    base_value_asof: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
        examples: ['2023-10-20'],
      }),
    ),
    cashflow: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.Number()), {
        description: 'Accumulated value in dollar amount as of the end of each time window.',
      }),
    ),
    equity: Type.Array(Type.Union([Type.Number(), Type.Null()]), {
      description:
        'Equity value of the account in dollar amount as of the end of each time window.',
    }),
    profit_loss: Type.Array(Type.Union([Type.Number(), Type.Null()]), {
      description: 'Profit/loss in dollar from the base value.',
    }),
    profit_loss_pct: Type.Array(Type.Union([Type.Number(), Type.Null()]), {
      description: 'Profit/loss in percentage from the base value.',
      examples: [[0.001, 0.002]],
    }),
    timeframe: PortfolioHistoryTimeframeSchema,
    timestamp: Type.Array(Type.Integer(), {
      description:
        'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
    }),
  },
  {
    ref: 'PortfolioHistory',
    description: 'Timeseries data for equity and profit loss information of the account.',
  },
)

export type PortfolioHistory = Static<typeof PortfolioHistorySchema>

export const PortfolioHistoryErrorSchema = Type.Object(
  {
    code: Type.Integer({ examples: [40010001] }),
    message: Type.String({ examples: ['query: "timeframe": invalid value: "2Min"'] }),
  },
  {
    ref: 'PortfolioHistoryError',
    description: 'Error returned by the portfolio history endpoint.',
  },
)

export type PortfolioHistoryError = Static<typeof PortfolioHistoryErrorSchema>

export const PortfolioRunInitiatorSchema = Type.Union(
  [Type.Literal('system'), Type.Literal('api'), Type.Literal('dashboard')],
  {
    ref: 'PortfolioRunInitiator',
    description:
      'Who created the run: `system` for runs Alpaca creates (scheduled rebalancing and subscription creation), `api` for runs created with `POST /v1/rebalancing/runs`, or `dashboard` for runs created by a user in the Broker API dashboard.',
  },
)

export type PortfolioRunInitiator = Static<typeof PortfolioRunInitiatorSchema>

export const SkippedOrderSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: 'Currency of the order' })),
    notional: Type.Optional(Type.String({ description: 'Notional value of the order' })),
    reason: Type.String({ description: 'Reason for the order being skipped' }),
    reason_details: Type.String({
      description: 'Formatted error message with the cause of the skip',
    }),
    side: Type.Optional(
      Type.Union([Type.Literal('buy'), Type.Literal('sell'), Type.Literal('sell_short')], {
        description: 'Side of the order (buy, sell, sell_short)',
      }),
    ),
    symbol: Type.String({ description: 'Symbol for which the adjustment was skipped' }),
  },
  {
    ref: 'SkippedOrder',
    description:
      "Skipped orders model contains information for such orders that the rebalancing engine didn't send to our order system due to some validation issues.",
  },
)

export type SkippedOrder = Static<typeof SkippedOrderSchema>

export const PortfolioRunStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('CANCELED'),
    Type.Literal('CANCELED_MID_RUN'),
    Type.Literal('ERROR'),
    Type.Literal('TIMEOUT'),
    Type.Literal('COMPLETED_ADJUSTED'),
    Type.Literal('COMPLETED_SUCCESS'),
  ],
  {
    ref: 'PortfolioRunStatus',
    description:
      "|       Status       | Final |                                 Represented State                                |                                                         Notes                                                        |\n|:------------------:|:-----:|:--------------------------------------------------------------------------------:|:--------------------------------------------------------------------------------------------------------------------:|\n| QUEUED             | No    | The run has been queued, waiting for our system to process it.                   | Runs only executed when the US market is open and there's at least 15 minutes before the market closes.              |\n| IN_PROGRESS        | No    | Portfolio adjustment is in progress.                                             |                                                                                                                      |\n| CANCELED           | Yes, unless the run was already placing orders | Portfolio run canceled before it started, or while waiting to be retried | If the run was already placing orders, those orders are not canceled and the run's final status can replace CANCELED. |\n| CANCELED_MID_RUN   | Yes   | Portfolio run canceled while executing.                                          | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| ERROR              | Yes   | There was an error while rebalancing the portfolio.                              | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| TIMEOUT            | Yes   | A timeout occurred while rebalancing the portfolio.                               | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| COMPLETED_ADJUSTED | Yes   | The portfolio has been adjusted                                                  | The adjustments have been prepared, but the run details haven't yet updated with the list of resulting orders        |\n| COMPLETED_SUCCESS  | Yes   | The portfolio has been adjusted, run status updated                              |                                                                                                                      |",
  },
)

export type PortfolioRunStatus = Static<typeof PortfolioRunStatusSchema>

export const PortfolioRunTypeSchema = Type.Union(
  [
    Type.Literal('full_rebalance'),
    Type.Literal('partial_liquidation'),
    Type.Literal('invest_cash'),
  ],
  {
    ref: 'PortfolioRunType',
    description:
      'full_rebalance, partial_liquidation, or invest_cash. partial_liquidation is emitted when a run has that type. Creating one through the REST API is rejected today.',
  },
)

export type PortfolioRunType = Static<typeof PortfolioRunTypeSchema>

export const PortfolioRunSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ description: 'Account ID for given run' })),
    canceled_at: Type.Optional(Type.String({ description: 'RFC3339 format' })),
    completed_at: Type.Optional(Type.String({ description: 'RFC3339 format' })),
    failed_orders: Type.Optional(
      Type.Array(OrderSchema, { description: 'Array of failed orders for this run' }),
    ),
    id: Type.Optional(Type.String({ description: 'Run ID' })),
    initiated_from: Type.Optional(PortfolioRunInitiatorSchema),
    orders: Type.Optional(
      Type.Array(OrderSchema, { description: 'Array of executed orders for this run' }),
    ),
    portfolio_id: Type.Optional(Type.String({ description: 'Portfolio ID for given run' })),
    reason: Type.Optional(Type.String({ description: 'Explainer text in case of failed runs' })),
    skipped_orders: Type.Optional(
      Type.Array(SkippedOrderSchema, { description: 'Array of skipped order for this run' }),
    ),
    status: Type.Optional(PortfolioRunStatusSchema),
    type: Type.Optional(PortfolioRunTypeSchema),
    updated_at: Type.Optional(Type.String({ description: 'RFC3339 format' })),
    weights: Type.Optional(
      Type.Array(PortfolioWeightsSchema, { description: 'Considered weighting for this run' }),
    ),
  },
  { ref: 'PortfolioRun' },
)

export type PortfolioRun = Static<typeof PortfolioRunSchema>

export const TradeMarkerSchema = Type.Union(
  [Type.Literal('discretionary'), Type.Literal('unsolicited')],
  {
    ref: 'TradeMarker',
    description:
      'How trades for a rebalancing subscription are marked. `discretionary` sends those orders as discretion exercised. `unsolicited` leaves them unmarked.',
  },
)

export type TradeMarker = Static<typeof TradeMarkerSchema>

export const PortfolioSubscriptionSchema = Type.Object(
  {
    account_id: Type.String({ description: 'Account ID subscribing to portfolio' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Subscription creation timestamp',
    }),
    id: Type.String({ description: 'Subscription ID' }),
    last_rebalanced_at: Type.Optional(
      Type.String({ description: 'Last rebalancing event for this subscription. Can be null.' }),
    ),
    portfolio_id: Type.String({ description: 'Portfolio ID for subscription' }),
    trade_marker: Type.Union([TradeMarkerSchema, Type.Null()], {
      description:
        'How trades for this subscription are marked. `null` on subscriptions created before trade markers.',
    }),
  },
  { ref: 'PortfolioSubscription' },
)

export type PortfolioSubscription = Static<typeof PortfolioSubscriptionSchema>

export const PortfolioWeightRequestBaseSchema = Type.Object(
  {
    percent: Type.String({
      description:
        'Percentage allocated to this weight. Values must be greater than zero, and all supplied weights must total exactly 100.',
      examples: ['50'],
    }),
    symbol: Type.Optional(
      Type.Union([
        Type.String({ description: 'Asset symbol. Required and non-null when `type` is `asset`.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Union([Type.Literal('cash'), Type.Literal('asset')], {
      description: 'Type of weight entry in a portfolio.',
    }),
  },
  {
    ref: 'PortfolioWeightRequestBase',
    description: 'Shared fields for a portfolio weight in a create or update request.',
  },
)

export type PortfolioWeightRequestBase = Static<typeof PortfolioWeightRequestBaseSchema>

export const PortfolioWeightAssetEntrySchema = Type.Intersect(
  [
    PortfolioWeightRequestBaseSchema,
    Type.Object({ symbol: Type.String(), type: Type.Literal('asset') }),
  ],
  { ref: 'PortfolioWeightAssetEntry', description: 'An asset weight. `symbol` is required.' },
)

export type PortfolioWeightAssetEntry = Static<typeof PortfolioWeightAssetEntrySchema>

export const PortfolioWeightCashEntrySchema = Type.Intersect(
  [PortfolioWeightRequestBaseSchema, Type.Object({ type: Type.Literal('cash') })],
  {
    ref: 'PortfolioWeightCashEntry',
    description: 'A cash weight. `symbol` is optional and may be null.',
  },
)

export type PortfolioWeightCashEntry = Static<typeof PortfolioWeightCashEntrySchema>

export const PortfolioWeightRequestSchema = Type.Union(
  [
    Type.Intersect([PortfolioWeightCashEntrySchema, Type.Object({ type: Type.Literal('cash') })]),
    Type.Intersect([PortfolioWeightAssetEntrySchema, Type.Object({ type: Type.Literal('asset') })]),
  ],
  {
    ref: 'PortfolioWeightRequest',
    description: 'Weight entry in a portfolio create or update request, selected by `type`.',
  },
)

export type PortfolioWeightRequest = Static<typeof PortfolioWeightRequestSchema>

export const USDPositionSchema = Type.Object(
  {
    avg_entry_price: Type.Optional(
      Type.String({
        description: 'Average entry price of the position in USD',
        examples: ['71.43'],
      }),
    ),
    change_today: Type.Optional(
      Type.String({
        description: 'Percent change from last day price (by a factor of 1)',
        examples: ['0.67'],
      }),
    ),
    cost_basis: Type.Optional(
      Type.String({ description: 'Total cost basis in USD', examples: ['333.33'] }),
    ),
    current_price: Type.Optional(
      Type.String({ description: 'Current asset price per share in USD', examples: ['80.0'] }),
    ),
    lastday_price: Type.Optional(
      Type.String({
        description:
          "Last day's asset price per share based on the closing value of the last trading day in USD",
        examples: ['79.33'],
      }),
    ),
    market_value: Type.Optional(
      Type.String({
        description: 'Total market value of the position in USD',
        examples: ['400.00'],
      }),
    ),
    unrealized_intraday_pl: Type.Optional(
      Type.String({ description: 'Unrealized profit/loss in USD for the day', examples: ['6.67'] }),
    ),
    unrealized_intraday_plpc: Type.Optional(
      Type.String({
        description: 'Unrealized interday profit/loss percent (by a factor of 1)',
        examples: ['0.0084'],
      }),
    ),
    unrealized_pl: Type.Optional(
      Type.String({ description: 'Unrealized profit/loss in USD', examples: ['66.67'] }),
    ),
    unrealized_plpc: Type.Optional(
      Type.String({
        description: 'Unrealized profit/loss percent (by a factor of 1)',
        examples: ['0.2'],
      }),
    ),
  },
  {
    ref: 'USDPosition',
    description: 'Position values in USD. This is returned for LCT (non-USD) accounts only.',
  },
)

export type USDPosition = Static<typeof USDPositionSchema>

export const PositionSchema = Type.Object(
  {
    asset_class: AssetClassSchema,
    asset_id: Type.String({
      format: 'uuid',
      description: 'Asset ID (For options this represents the option contract ID)',
      examples: ['904837e3-3b76-47ec-b432-046db621571b'],
    }),
    asset_marginable: Type.Optional(
      Type.Boolean({ description: 'Indicates if this asset is marginable' }),
    ),
    avg_entry_price: Type.String({
      description: 'Average entry price of the position',
      examples: ['100.0'],
    }),
    avg_entry_swap_rate: Type.Optional(
      Type.String({
        description:
          'The average swap rate of the position. This is only returned for LCT accounts.',
        examples: ['1.40'],
      }),
    ),
    change_today: Type.String({
      description: 'Percent change from last day price (by a factor of 1)',
      examples: ['0.0084'],
    }),
    cost_basis: Type.String({ description: 'Total cost basis', examples: ['500.0'] }),
    current_price: Type.String({
      description: 'Current asset price per share',
      examples: ['120.0'],
    }),
    exchange: Type.String({ description: 'Exchange name of the asset', examples: ['NASDAQ'] }),
    lastday_price: Type.String({
      description:
        "Last day's asset price per share based on the closing value of the last trading day",
      examples: ['119.0'],
    }),
    market_value: Type.String({
      description: 'Total market value of the position',
      examples: ['600.0'],
    }),
    qty: Type.String({ description: 'The number of shares', examples: ['5'] }),
    qty_available: Type.String({
      description:
        'Total number of shares available minus open orders / locked for options covered call',
      examples: ['5'],
    }),
    side: Type.Union([Type.Literal('long'), Type.Literal('short')], { examples: ['long'] }),
    swap_rate: Type.Optional(
      Type.String({
        description: 'The latest swap rate. This is only returned for LCT accounts.',
        examples: ['1.50'],
      }),
    ),
    symbol: Type.String({ description: 'Asset symbol', examples: ['AAPL'] }),
    unrealized_intraday_pl: Type.String({
      description: 'Unrealized profit/loss for the day',
      examples: ['10.0'],
    }),
    unrealized_intraday_plpc: Type.String({
      description: 'Unrealized interday profit/loss percent (by a factor of 1)',
      examples: ['0.0084'],
    }),
    unrealized_pl: Type.String({ description: 'Unrealized profit/loss', examples: ['100.0'] }),
    unrealized_plpc: Type.String({
      description: 'Unrealized profit/loss percent (by a factor of 1)',
      examples: ['0.20'],
    }),
    usd: Type.Optional(USDPositionSchema),
  },
  {
    ref: 'Position',
    examples: [
      {
        asset_class: 'us_equity',
        asset_id: '93f58d0b-6c53-432d-b8ce-2bad264dbd94',
        asset_marginable: false,
        avg_entry_price: '172.08',
        change_today: '0.0189483657034581',
        cost_basis: '688.32',
        current_price: '172.08',
        exchange: 'NASDAQ',
        lastday_price: '168.88',
        market_value: '688.32',
        qty: '4',
        qty_available: '4',
        side: 'long',
        symbol: 'AAPL',
        unrealized_intraday_pl: '0',
        unrealized_intraday_plpc: '0',
        unrealized_pl: '0',
        unrealized_plpc: '0',
      },
    ],
  },
)

export type Position = Static<typeof PositionSchema>

export const PositionClosedResponseSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Union([OrderSchema, ClosePositionErrorSchema], {
        description:
          'The Order used to close out the position when `status` is 200; otherwise the error object.',
      }),
    ),
    status: Type.Integer({
      description: 'Http status code for the attempt to close this position',
    }),
    symbol: Type.String({ description: 'Symbol name of the asset' }),
  },
  {
    ref: 'PositionClosedResponse',
    description:
      'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
    examples: [
      {
        body: {
          asset_class: 'us_equity',
          asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
          canceled_at: null,
          client_order_id: '52f8574c-96d5-49b6-94c1-2570a268434e',
          commission: '1.0',
          created_at: '2022-02-04T16:53:29.53427917Z',
          expired_at: null,
          extended_hours: false,
          failed_at: null,
          filled_at: null,
          filled_avg_price: null,
          filled_qty: '0',
          hwm: null,
          id: 'f7f25e89-939a-4587-aaf6-414a6b3c341d',
          legs: null,
          limit_price: null,
          notional: null,
          order_class: '',
          order_type: 'market',
          qty: '2',
          replaced_at: null,
          replaced_by: null,
          replaces: null,
          side: 'sell',
          status: 'accepted',
          stop_price: null,
          submitted_at: '2022-02-04T16:53:29.533738219Z',
          symbol: 'AAPL',
          time_in_force: 'day',
          trail_percent: null,
          trail_price: null,
          type: 'market',
          updated_at: '2022-02-04T16:53:29.53427917Z',
        },
        status: 200,
        symbol: 'AAPL',
      },
    ],
  },
)

export type PositionClosedResponse = Static<typeof PositionClosedResponseSchema>

export const RebalancerEventRebalanceConditionSchema = Type.Object(
  {
    day: Type.Optional(
      Type.String({
        description:
          'Calendar day. A lowercase weekday name (`monday` through `friday`) for `weekly`, a day of the month (`1` to `31`) for `monthly` and `quarterly`, and `MM-DD` for `annually`. Omitted when empty.',
      }),
    ),
    percent: Type.Optional(
      Type.String({
        description: 'Decimal string. Present for drift_band conditions. Omitted when empty.',
      }),
    ),
    sub_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('absolute'),
          Type.Literal('relative'),
          Type.Literal('weekly'),
          Type.Literal('monthly'),
          Type.Literal('quarterly'),
          Type.Literal('annually'),
        ],
        { description: 'Omitted when the producer sends no subtype.' },
      ),
    ),
    type: Type.Union([
      Type.Literal('drift_band'),
      Type.Literal('calendar'),
      Type.Literal('on_portfolio_update'),
    ]),
  },
  {
    ref: 'RebalancerEventRebalanceCondition',
    description:
      'Rebalance condition on a `portfolio.status_changed` event. Empty `sub_type`, `percent`, and `day` are omitted.',
  },
)

export type RebalancerEventRebalanceCondition = Static<
  typeof RebalancerEventRebalanceConditionSchema
>

export const RebalancerEventPortfolioSchema = Type.Object(
  {
    cooldown_days: Type.Integer(),
    created_at: Type.String({ format: 'date-time' }),
    description: Type.String(),
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    rebalance_conditions: Type.Array(RebalancerEventRebalanceConditionSchema),
    status: Type.Union([
      Type.Literal('active'),
      Type.Literal('inactive'),
      Type.Literal('needs_adjustment'),
    ]),
    updated_at: Type.String({ format: 'date-time' }),
    weights: Type.Array(PortfolioWeightsSchema),
  },
  {
    ref: 'RebalancerEventPortfolio',
    description:
      'Portfolio snapshot carried on `portfolio.status_changed`, including weights and rebalance conditions.',
  },
)

export type RebalancerEventPortfolio = Static<typeof RebalancerEventPortfolioSchema>

export const RebalancerPortfolioStatusChangedEventSchema = Type.Object(
  {
    at: Type.String({
      format: 'date-time',
      description: 'Business time of the portfolio status transition.',
    }),
    event_id: Type.String(),
    event_type: Type.Literal('portfolio.status_changed'),
    portfolio: RebalancerEventPortfolioSchema,
  },
  {
    ref: 'RebalancerPortfolioStatusChangedEvent',
    description:
      'Emitted when a portfolio status changes. `at` is the business time of the transition.',
  },
)

export type RebalancerPortfolioStatusChangedEvent = Static<
  typeof RebalancerPortfolioStatusChangedEventSchema
>

export const RebalancerEventRunSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid' }),
    canceled_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    completed_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    created_at: Type.String({ format: 'date-time' }),
    id: Type.String({ format: 'uuid' }),
    initiated_from: PortfolioRunInitiatorSchema,
    portfolio_id: Type.String({ format: 'uuid' }),
    reason: Type.Union([Type.String(), Type.Null()]),
    status: Type.Union(
      [
        Type.Literal('QUEUED'),
        Type.Literal('IN_PROGRESS'),
        Type.Literal('CANCELED'),
        Type.Literal('ERROR'),
        Type.Literal('TIMEOUT'),
        Type.Literal('COMPLETED_ADJUSTED'),
        Type.Literal('COMPLETED_SUCCESS'),
      ],
      {
        description:
          'Run status delivered on the rebalancer stream. `CANCELED_MID_RUN` is a REST portfolio-run status and is not sent on this stream.',
      },
    ),
    type: PortfolioRunTypeSchema,
    updated_at: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'RebalancerEventRun',
    description:
      'Full run snapshot sent on `run.created` and `run.status_changed`. Order lists are omitted; read them from `GET /v1/rebalancing/runs/{run_id}`.',
  },
)

export type RebalancerEventRun = Static<typeof RebalancerEventRunSchema>

export const RebalancerRunCreatedEventSchema = Type.Object(
  {
    at: Type.String({ format: 'date-time', description: 'Business time of the run creation.' }),
    event_id: Type.String(),
    event_type: Type.Literal('run.created'),
    run: RebalancerEventRunSchema,
  },
  {
    ref: 'RebalancerRunCreatedEvent',
    description:
      'Emitted when a portfolio run is created. `run` is the full run snapshot, without order lists.',
  },
)

export type RebalancerRunCreatedEvent = Static<typeof RebalancerRunCreatedEventSchema>

export const RebalancerRunStatusChangedEventSchema = Type.Object(
  {
    at: Type.String({
      format: 'date-time',
      description: 'Business time of the run status transition.',
    }),
    event_id: Type.String(),
    event_type: Type.Literal('run.status_changed'),
    run: RebalancerEventRunSchema,
  },
  {
    ref: 'RebalancerRunStatusChangedEvent',
    description:
      'Emitted when a portfolio run status changes. `run` is the same full snapshot sent on `run.created`.',
  },
)

export type RebalancerRunStatusChangedEvent = Static<typeof RebalancerRunStatusChangedEventSchema>

export const RebalancerEventSchema = Type.Union(
  [
    Type.Intersect([
      RebalancerPortfolioStatusChangedEventSchema,
      Type.Object({ event_type: Type.Literal('portfolio.status_changed') }),
    ]),
    Type.Intersect([
      RebalancerRunCreatedEventSchema,
      Type.Object({ event_type: Type.Literal('run.created') }),
    ]),
    Type.Intersect([
      RebalancerRunStatusChangedEventSchema,
      Type.Object({ event_type: Type.Literal('run.status_changed') }),
    ]),
  ],
  {
    ref: 'RebalancerEvent',
    description:
      'A correspondent-scoped rebalancer event delivered on `GET /v2/events/rebalancer`.\n\n`event_type` is one of `portfolio.status_changed`, `run.created`, or `run.status_changed`.\n',
  },
)

export type RebalancerEvent = Static<typeof RebalancerEventSchema>

export const RebalancingConditionsSchema = Type.Object(
  {
    day: Type.Optional(
      Type.String({
        description:
          'Used to specify the rebalancing day for conditions of type = calendar. Only permitted and required for type = calendar. In scenarios when the specified day aligns to a non-trading day, the rebalance will be triggered on the preceding trading day. For type= annually, the value must be passed in MM-DD format. If 02-29 is specified and the current year is not a leap year, the rebalance will occur on the trading day preceding 2/29. For type= quarterly and monthly the value must be an integer between 1 and 31 inclusive. This represents the day of month. For quarterly, rebalancing will trigger on this day in January, March, June, and December. If the specified day is non-existent for the month then the rebalancing will trigger on the preceding trading day. For type = weekly, permitted values are Monday, Tuesday, Wednesday, Thursday, Friday.',
      }),
    ),
    percent: Type.Optional(
      Type.String({
        description:
          'Must be a positive value, up to two decimal places. Only permitted and required for type = drift_band. This is the max allowable drift percent from any target weight (+/-)',
      }),
    ),
    sub_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('absolute'),
          Type.Literal('relative'),
          Type.Literal('weekly'),
          Type.Literal('monthly'),
          Type.Literal('quarterly'),
          Type.Literal('annually'),
        ],
        {
          description:
            'For type = drift_band: absolute or relative. For type = calendar: weekly,monthly, quarterly or annually. For type = on_portfolio_update: there is no subtype',
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('drift_band'), Type.Literal('calendar'), Type.Literal('on_portfolio_update')],
        { description: 'Possible values of drift_band, calendar or on_portfolio_update' },
      ),
    ),
  },
  { ref: 'RebalancingConditions' },
)

export type RebalancingConditions = Static<typeof RebalancingConditionsSchema>

export const ReportsResponseSchema = Type.Object(
  {
    account_no: Type.String(),
    deadline: Type.String({ format: 'date' }),
    instant_funding_transfers: Type.Optional(Type.Array(InstantFundingSchema)),
    system_date: Type.String({ format: 'date' }),
    total_amount_owed: Type.String(),
    total_interest_penalty: Type.String(),
  },
  { ref: 'ReportsResponse' },
)

export type ReportsResponse = Static<typeof ReportsResponseSchema>

export const ReverseBatchJournalRequestSchema = Type.Object(
  {
    entries: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(
            Type.String({ description: "Journal amount in the entry's `currency`" }),
          ),
          currency: Type.Optional(
            Type.String({
              description:
                "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
            }),
          ),
          description: Type.Optional(
            Type.String({ description: 'Journal description, gets returned in the response' }),
          ),
          from_account: Type.Optional(
            Type.String({
              description: 'The ID of the from_account that you want to journal from',
            }),
          ),
        }),
      ),
    ),
    entry_type: Type.Optional(
      Type.Literal('JNLC', { description: 'Only supports `JNLC` for now' }),
    ),
    to_account: Type.Optional(
      Type.String({
        description: 'The destination of funds. Most likely is your Sweep Firm Account',
      }),
    ),
  },
  {
    ref: 'ReverseBatchJournalRequest',
    examples: [
      {
        entries: [
          { amount: '10', from_account: '8e00606a-c9ac-409a-ba45-f55e8f77984a' },
          { amount: '100', from_account: 'b9b19618-22dd-4e80-8432-fc9e1ba0b27d' },
          { amount: '100', from_account: 'c96a5e16-7fca-425a-b67b-0814d064bfc0' },
        ],
        entry_type: 'JNLC',
        to_account: '8f8c8cee-2591-4f83-be12-82c659b5e748',
      },
    ],
  },
)

export type ReverseBatchJournalRequest = Static<typeof ReverseBatchJournalRequestSchema>

export const VASPSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    country: Type.Optional(
      Type.String({
        description: 'ISO 3166-1 alpha-2 country code for the VASP.',
        examples: ['US'],
      }),
    ),
    did: Type.Optional(
      Type.String({
        pattern: '^did:[a-zA-Z0-9]*:.*$',
        description: 'The W3C Decentralized Identifier (DID) representing the VASP.',
        examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
      }),
    ),
    emailDomain: Type.Optional(Type.String()),
    id: Type.String({
      description: 'Opaque identifier for the VASP directory record.',
      examples: ['vasp-1'],
    }),
    name: Type.String(),
    postalCode: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    website: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'VASP', description: 'Virtual Asset Service Provider returned by the directory search.' },
)

export type VASP = Static<typeof VASPSchema>

export const SearchVASPsResponseSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pages: Type.Optional(Type.Integer({ examples: [1] })),
    total: Type.Optional(
      Type.Integer({ description: 'Total count of matching records.', examples: [1] }),
    ),
    vasps: Type.Array(VASPSchema, { examples: [[{ id: 'vasp-1', name: 'Example Exchange' }]] }),
  },
  { ref: 'SearchVASPsResponse', description: 'Paginated VASP directory search results.' },
)

export type SearchVASPsResponse = Static<typeof SearchVASPsResponseSchema>

export const SettlementStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('AWAITING_ADDITIONAL_FUNDS'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
  ],
  {
    ref: 'SettlementStatus',
    description:
      'Values:\n * `PENDING`: Created and waiting to be processed\n * `AWAITING_ADDITIONAL_FUNDS`: Waiting for additional funds to be deposited\n * `COMPLETED`: All transactions are reconciled\n * `FAILED`: Attempt to process this settlement has failed. If this is observed\n  additional remittance information may be required, or one of the transfers being settled\n  accrued additional interest since the settlement was created.\n',
  },
)

export type SettlementStatus = Static<typeof SettlementStatusSchema>

export const SettlementResponseSchema = Type.Object(
  {
    additional_info: Type.Optional(Type.String()),
    asset_class: Type.Optional(JITAssetClassSchema),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_at: Type.String({ format: 'date-time' }),
    currency: Type.Optional(
      Type.String({
        description: 'The currency of the settlement. Only applicable to JIT settlements.\n',
      }),
    ),
    id: Type.String({ format: 'uuid' }),
    interest_amount: Type.Optional(
      Type.String({
        description:
          'The total interest amount accrued on the transfers included in this settlement. Only applicable for instant funding settlements.\n',
      }),
    ),
    reason: Type.Optional(Type.String({ description: 'The reason for failure, if applicable\n' })),
    source_account_number: Type.Optional(Type.String()),
    status: SettlementStatusSchema,
    total_amount: Type.String(),
    updated_at: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'SettlementResponse',
    description: 'A settlement response, either from creation or retrieval\n',
  },
)

export type SettlementResponse = Static<typeof SettlementResponseSchema>

export const SettlementsResponseSchema = Type.Object(
  { settlements: Type.Array(SettlementResponseSchema) },
  { ref: 'SettlementsResponse', description: 'Response to a successful settlements request\n' },
)

export type SettlementsResponse = Static<typeof SettlementsResponseSchema>

export const SignedAgreementTypeSchema = Type.Union(
  [
    Type.Literal('margin_agreement'),
    Type.Literal('certifications_and_resolutions_statement'),
    Type.Literal('nasdaq_agreement'),
    Type.Literal('nyse_agreement'),
    Type.Literal('oauth_api_agreement'),
    Type.Literal('opra_agreement'),
    Type.Literal('trusted_contact_consent'),
    Type.Literal('custodian_customer_agreement'),
    Type.Literal('account_agreement'),
    Type.Literal('customer_agreement'),
    Type.Literal('options_agreement'),
    Type.Literal('master_securities_lending_agreement'),
    Type.Literal('crypto_agreement'),
    Type.Literal('dvp_customer_agreement'),
    Type.Literal('etc_agreement'),
    Type.Literal('joint_account_agreement'),
  ],
  {
    ref: 'SignedAgreementType',
    description:
      'The type of agreement that was signed. Union of per-party and per-account\nagreement types returned by `POST /v1/agreements`.\n\nPer-party agreements (no `account_id`):\n- margin_agreement\n- certifications_and_resolutions_statement (legal entities only)\n- nasdaq_agreement\n- nyse_agreement\n- oauth_api_agreement\n- opra_agreement\n- trusted_contact_consent\n- custodian_customer_agreement\n\nPer-account agreements (`account_id` present):\n- account_agreement\n- customer_agreement\n- options_agreement\n- master_securities_lending_agreement\n- crypto_agreement\n- dvp_customer_agreement\n- etc_agreement\n- joint_account_agreement\n',
    examples: ['certifications_and_resolutions_statement'],
  },
)

export type SignedAgreementType = Static<typeof SignedAgreementTypeSchema>

export const SignedAgreementSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The account associated with this agreement. Present for per-account agreements\nsuch as `customer_agreement`, `account_agreement`, `options_agreement`,\n`master_securities_lending_agreement`, `crypto_agreement`,\n`dvp_customer_agreement`, `etc_agreement`, and `joint_account_agreement`.\n',
        examples: ['d7e8f9a0-b1c2-3d4e-5f67-890123456789'],
      }),
    ),
    agreement: SignedAgreementTypeSchema,
    ip_address: Type.String({
      description: 'The IP address from which the agreement was signed',
      examples: ['10.0.0.50'],
    }),
    party_id: Type.String({
      format: 'uuid',
      description: 'The party that signed the agreement',
      examples: ['e4d3c2b1-a098-7654-3210-fedcba987654'],
    }),
    revision: Type.Optional(
      Type.String({
        description:
          'The agreement revision. The format is `XX.YYYY.MM` where XX is an incrementing\nrevision number, YYYY is the year and MM is the month. If the revision is not\nspecified in the request, the active revision will be used, which will align\nwith the [Alpaca Documents Library](https://alpaca.markets/disclosures).\nOmitted for agreement types that do not support revisions\n(`nasdaq_agreement`, `nyse_agreement`, `oauth_api_agreement`).\n',
        examples: ['01.2024.02'],
      }),
    ),
    signed_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the agreement was signed',
      examples: ['2024-08-18T14:00:00Z'],
    }),
    signer_party_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The party ID of the authorized signer who signed on behalf of a legal entity.\nRequired for legal entity parties.\n',
        examples: ['b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c'],
      }),
    ),
  },
  {
    ref: 'SignedAgreement',
    additionalProperties: false,
    description:
      'A signed agreement between a party and Alpaca, as returned by\n`POST /v1/agreements`. Includes both per-party and per-account agreements.\n',
  },
)

export type SignedAgreement = Static<typeof SignedAgreementSchema>

export const TransferStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('APPROVAL_PENDING'),
    Type.Literal('PENDING'),
    Type.Literal('SENT_TO_CLEARING'),
    Type.Literal('REJECTED'),
    Type.Literal('CANCELED'),
    Type.Literal('APPROVED'),
    Type.Literal('COMPLETE'),
    Type.Literal('RETURNED'),
  ],
  {
    ref: 'TransferStatus',
    description:
      '- **QUEUED**\nTransfer is in queue to be processed.\n- **APPROVAL_PENDING**\nTransfer is pending approval.\n- **PENDING**\nTransfer is pending processing.\n- **SENT_TO_CLEARING**\nTransfer is being processed by the clearing firm.\n- **REJECTED**\nTransfer is rejected.\n- **CANCELED**\nClient initiated transfer cancellation.\n- **APPROVED**\nTransfer is approved.\n- **COMPLETE**\nTransfer is completed.\n- **RETURNED**\nThe bank issued an ACH return for the transfer.\n',
    examples: ['QUEUED'],
  },
)

export type TransferStatus = Static<typeof TransferStatusSchema>

export const SimulatedIncomingWireSchema = Type.Object(
  {
    account_number: Type.String({
      description: 'Account number of the destination account.',
      examples: ['123456789'],
    }),
    amount: Type.String({ description: 'Amount of the incoming wire.', examples: ['1000'] }),
    batch_processed_at: Type.String({
      format: 'date-time',
      description: 'Not currently populated. Always returns the zero time `0001-01-01T00:00:00Z`.',
      examples: ['0001-01-01T00:00:00Z'],
    }),
    correspondent: Type.String({
      description: 'Your 4-character correspondent code.',
      examples: ['TEST'],
    }),
    create_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the incoming wire was created.',
      examples: ['2026-11-09T17:45:12.123456Z'],
    }),
    currency: CurrencySchema,
    delay_until: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The `delay_until` value from the request, or `null` if none was sent. Not used to delay processing.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    id: Type.String({
      format: 'uuid',
      description: 'The incoming wire ID.',
      examples: ['0b6c4a9e-2f4d-4b8a-9c1e-7f3d2a1b5c6d'],
    }),
    status: TransferStatusSchema,
    wire_instructions: Type.String({
      description: 'The `wire_instructions` value from the request.',
      examples: ['FFC TEST-123456789'],
    }),
  },
  {
    ref: 'SimulatedIncomingWire',
    description:
      'A simulated incoming wire transfer created with `POST /v1/testing/incoming_wires`.\n\nAvailable in the sandbox environment only.',
  },
)

export type SimulatedIncomingWire = Static<typeof SimulatedIncomingWireSchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const StatusFundingEventSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid', minLength: 1, description: 'Account UUID' }),
    at: Type.String({ minLength: 1, description: 'Timestamp of when the transfer status changed' }),
    correspondent: Type.String({ minLength: 1, maxLength: 4, description: "Correspondent's code" }),
    entity_id: Type.String({ format: 'uuid', minLength: 1, description: "Entity's UUID" }),
    entity_type: Type.Union(
      [
        Type.Literal('BankRelationship'),
        Type.Literal('WireBank'),
        Type.Literal('Transfer'),
        Type.Literal('FundingWallet'),
      ],
      { description: 'Type of funding entity that `entity_id` identifies.' },
    ),
    event_id: Type.String({
      minLength: 1,
      description: 'lexically sortable, monotonically increasing character array',
    }),
    reason: Type.Optional(
      Type.String({
        description: 'Used when an a bank relationship is rejected, a wire bank is canceled, etc.',
      }),
    ),
    status_from: Type.Optional(
      Type.String({
        description:
          'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
      }),
    ),
    status_to: Type.String({
      minLength: 1,
      description:
        'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
    }),
  },
  {
    ref: 'StatusFundingEvent',
    description:
      "Represents a change in a Funding entity's status, sent over the events streaming api. Currently, the supported entities are: bank relationships, bank wires, transfers and funding wallets.",
    examples: [
      {
        account_id: '8e00606a-c9ac-409a-ba45-f55e8f77984a',
        at: '2025-04-11T19:52:24.066998Z',
        correspondent: 'LPCA',
        entity_id: 'c4ed4206-697b-4859-ab71-b9de6649859d',
        entity_type: 'BankRelationship',
        event_id: '01F7VQQ782DM57SJNWAYMD14J9',
        status_to: 'QUEUED',
      },
      {
        account_id: '8e00606a-c9ac-409a-ba45-f55e8f77984a',
        at: '2025-04-11T19:52:24.066998Z',
        correspondent: 'LPCA',
        entity_id: 'c4ed4206-697b-4859-ab71-b9de6649859d',
        entity_type: 'BankRelationship',
        event_id: '01F7VQQ782DM57SJNWAYMD14J9',
        reason: 'bank account owner name does not match brokerage account name',
        status_from: 'QUEUED',
        status_to: 'REJECTED',
      },
    ],
  },
)

export type StatusFundingEvent = Static<typeof StatusFundingEventSchema>

export const SystemEventV2Schema = Type.Object(
  {
    at: Type.String({ format: 'date-time', description: 'Timestamp of the event' }),
    description: Type.String({ description: 'The human readable description of the system event' }),
    event_id: Type.String({
      description: 'lexically sortable, monotonically increasing character array',
    }),
    system_date: Type.String({
      format: 'date',
      description: 'the system date to which this system event belongs to',
    }),
    type: Type.Union([Type.Literal('eod_balances_ready'), Type.Literal('eod_positions_ready')], {
      description: 'the machine readable type of the system event',
    }),
  },
  {
    ref: 'SystemEventV2',
    description:
      'Represents that system event had occurred and sent over the events streaming api.\n',
    examples: [
      {
        at: '2026-01-05T10:28:23.163857Z',
        description: 'End-of-day balances are now available.',
        event_id: '01F535Y1FVY8WZHE763HCNS8SZ',
        system_date: '2026-01-05',
        type: 'eod_balances_ready',
      },
    ],
  },
)

export type SystemEventV2 = Static<typeof SystemEventV2Schema>

export const TokenizationIssuerSchema = Type.Union(
  [
    Type.Literal('binance'),
    Type.Literal('bitget'),
    Type.Literal('coinbase'),
    Type.Literal('ondo'),
    Type.Literal('robinhood'),
    Type.Literal('st0x'),
    Type.Literal('xstocks'),
  ],
  { ref: 'TokenizationIssuer', description: "The tokenized asset's issuer", examples: ['xstocks'] },
)

export type TokenizationIssuer = Static<typeof TokenizationIssuerSchema>

export const TokenizationNetworkSchema = Type.Union(
  [
    Type.Literal('arbitrum'),
    Type.Literal('base'),
    Type.Literal('binance'),
    Type.Literal('cronos'),
    Type.Literal('ethereum'),
    Type.Literal('hypercore'),
    Type.Literal('hyperevm'),
    Type.Literal('mantle'),
    Type.Literal('robinhood'),
    Type.Literal('solana'),
    Type.Literal('ton'),
    Type.Literal('tron'),
  ],
  {
    ref: 'TokenizationNetwork',
    description: "The token's blockchain network",
    examples: ['solana'],
  },
)

export type TokenizationNetwork = Static<typeof TokenizationNetworkSchema>

export const TokenizationMintCallbackSchema = Type.Object(
  {
    client_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
      }),
    ),
    client_external_account_id: Type.Optional(
      Type.String({
        description:
          "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
        deprecated: true,
      }),
    ),
    network: Type.Optional(TokenizationNetworkSchema),
    tokenization_request_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the tokenization request',
    }),
    tx_hash: Type.String({
      description: 'Transaction hash of the completed request on the blockchain',
    }),
    wallet_address: Type.Optional(
      Type.String({ description: 'The wallet address to receive the tokenized asset' }),
    ),
  },
  { ref: 'TokenizationMintCallback' },
)

export type TokenizationMintCallback = Static<typeof TokenizationMintCallbackSchema>

export const TokenizationMintRequestSchema = Type.Object(
  {
    client_request_id: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
      }),
    ),
    issuer: TokenizationIssuerSchema,
    network: TokenizationNetworkSchema,
    qty: Type.String({
      description:
        'The underlying quantity to convert into the tokenized asset. It can be fractional.',
    }),
    underlying_symbol: Type.String({ description: 'The underlying asset symbol' }),
    wallet_address: Type.String({
      description: 'The wallet address to receive the tokenized asset',
    }),
  },
  { ref: 'TokenizationMintRequest' },
)

export type TokenizationMintRequest = Static<typeof TokenizationMintRequestSchema>

export const TokenizationRequestStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('rejected'), Type.Literal('completed')],
  {
    ref: 'TokenizationRequestStatus',
    description: 'Status of the tokenization request',
    examples: ['completed'],
  },
)

export type TokenizationRequestStatus = Static<typeof TokenizationRequestStatusSchema>

export const TokenizationMintResponseSchema = Type.Object(
  {
    client_request_id: Type.Optional(
      Type.String({
        description:
          'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
      }),
    ),
    created_at: Type.String({ format: 'date-time' }),
    issuer: TokenizationIssuerSchema,
    network: TokenizationNetworkSchema,
    qty: Type.String({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: Type.String({ description: 'The tokenized asset symbol' }),
    tokenization_request_id: Type.String({
      description: 'Unique identifier of the tokenization request set by Alpaca',
    }),
    underlying_symbol: Type.String({ description: 'The underlying asset symbol' }),
  },
  { ref: 'TokenizationMintResponse' },
)

export type TokenizationMintResponse = Static<typeof TokenizationMintResponseSchema>

export const TokenizationRedeemRequestSchema = Type.Object(
  {
    client_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
      }),
    ),
    client_external_account_id: Type.Optional(
      Type.String({
        description:
          "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
        deprecated: true,
      }),
    ),
    issuer_request_id: Type.String({
      description: 'Unique identifier of the redemption request set by the issuer',
    }),
    network: TokenizationNetworkSchema,
    qty: Type.String({
      description: 'The quantity to convert into the underlying asset. It can be fractional.',
    }),
    token_symbol: Type.String({ description: 'The tokenized asset symbol' }),
    tx_hash: Type.String({
      description: 'Transaction hash of the completed request on the blockchain',
    }),
    underlying_symbol: Type.String({ description: 'The underlying asset symbol' }),
    wallet_address: Type.String({
      description: 'The address where the redeemed tokens were originally held',
    }),
  },
  { ref: 'TokenizationRedeemRequest' },
)

export type TokenizationRedeemRequest = Static<typeof TokenizationRedeemRequestSchema>

export const TokenizationRequestTypeSchema = Type.Union(
  [Type.Literal('mint'), Type.Literal('redeem')],
  { ref: 'TokenizationRequestType', description: 'Tokenization request type', examples: ['mint'] },
)

export type TokenizationRequestType = Static<typeof TokenizationRequestTypeSchema>

export const TokenizationRedeemResponseSchema = Type.Object(
  {
    created_at: Type.String({ format: 'date-time' }),
    issuer: TokenizationIssuerSchema,
    issuer_request_id: Type.String({
      description: 'Unique identifier of the redemption request set by the issuer',
    }),
    network: TokenizationNetworkSchema,
    qty: Type.String({
      description: 'The quantity to convert into the underlying asset. It can be fractional.',
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: Type.String({ description: 'The tokenized asset symbol' }),
    tokenization_request_id: Type.String({
      description: 'Unique identifier of the tokenization request set by Alpaca',
    }),
    tx_hash: Type.String({
      description: 'Transaction hash of the completed request on the blockchain',
    }),
    type: TokenizationRequestTypeSchema,
    underlying_symbol: Type.String({ description: 'The underlying asset symbol' }),
    wallet_address: Type.String({
      description: 'The address where the redeemed tokens were originally held',
    }),
  },
  { ref: 'TokenizationRedeemResponse' },
)

export type TokenizationRedeemResponse = Static<typeof TokenizationRedeemResponseSchema>

export const TokenizationTransferStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('completed'), Type.Literal('rejected')],
  {
    ref: 'TokenizationTransferStatus',
    description:
      'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
    examples: ['completed'],
  },
)

export type TokenizationTransferStatus = Static<typeof TokenizationTransferStatusSchema>

export const TokenizationRequestSchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({
        description:
          '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
        deprecated: true,
      }),
    ),
    client_account_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
      }),
    ),
    client_external_account_id: Type.Optional(
      Type.String({
        description:
          'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
      }),
    ),
    client_request_id: Type.Optional(
      Type.String({
        description:
          'Authorized Participant-supplied label associated with this tokenization request',
      }),
    ),
    created_at: Type.String({ format: 'date-time' }),
    fees: Type.Optional(
      Type.Union([
        Type.String({ description: 'Fees charged for this tokenization request' }),
        Type.Null(),
      ]),
    ),
    issuer: TokenizationIssuerSchema,
    issuer_account: Type.Optional(
      Type.String({
        description:
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
        deprecated: true,
      }),
    ),
    issuer_request_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier of the tokenization request set by the issuer',
        }),
        Type.Null(),
      ]),
    ),
    network: TokenizationNetworkSchema,
    qty: Type.String({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: Type.String({ description: 'The tokenized asset symbol' }),
    tokenization_request_id: Type.String({
      description: 'Unique identifier of the tokenization request set by Alpaca',
    }),
    transfer_status: Type.Optional(TokenizationTransferStatusSchema),
    tx_hash: Type.Optional(
      Type.Union([
        Type.String({ description: 'Transaction hash of the completed request on the blockchain' }),
        Type.Null(),
      ]),
    ),
    type: TokenizationRequestTypeSchema,
    underlying_symbol: Type.String({ description: 'The underlying asset symbol' }),
    updated_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    wallet_address: Type.String({
      description: 'The wallet address associated with this tokenization request',
    }),
  },
  { ref: 'TokenizationRequest' },
)

export type TokenizationRequest = Static<typeof TokenizationRequestSchema>

export const TradeAccountSchema = Type.Object(
  {
    account_blocked: Type.Boolean({
      description: 'If true, the account activity by user is prohibited.',
      examples: [false],
    }),
    account_number: Type.Union([
      Type.String({ description: 'The account number', examples: ['927584925'] }),
      Type.Null(),
    ]),
    accrued_fees: Type.String({ description: 'Accrued fees', examples: ['12345.6789'] }),
    admin_configurations: AdminConfigurationsSchema,
    balance_asof: Type.String({
      description: 'The date of the snapshot for `last_*` fields',
      examples: ['2021-04-01'],
    }),
    buying_power: Type.String({
      description:
        'Current available cash buying power. If multiplier = 2 then buying_power = max(equity-initial_margin(0) * 2). If multiplier = 1 then buying_power = cash.',
      examples: ['12345.6789'],
    }),
    cash: Type.String({ description: 'Cash balance', examples: ['12345.6789'] }),
    cash_transferable: Type.Optional(
      Type.String({ description: 'Cash available for transfer (JNLC)', examples: ['12345.6789'] }),
    ),
    cash_withdrawable: Type.Optional(
      Type.String({ description: 'Cash available for withdrawal', examples: ['12345.6789'] }),
    ),
    clearing_broker: Type.Optional(
      Type.String({ description: 'Clearing broker', examples: ['Velox'] }),
    ),
    created_at: Type.String({
      description: 'Timestamp this account was created at',
      examples: ['2021-03-01T13:28:49.270232Z'],
    }),
    crypto_status: AccountStatusSchema,
    currency: Type.String({ description: 'Always USD', examples: ['USD'] }),
    effective_buying_power: Type.String({
      description: 'Effective buying power (duplicate of buying power)',
      examples: ['12345.6789'],
    }),
    equity: Type.String({
      description: 'cash + long_market_value + short_market_value',
      examples: ['12345.6789'],
    }),
    id: Type.String({
      format: 'uuid',
      description: 'The account ID',
      examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'],
    }),
    initial_margin: Type.String({
      description: 'Reg T initial margin requirement (continuously updated value)',
      examples: ['12345.6789'],
    }),
    intraday_adjustments: Type.Optional(
      Type.String({
        description:
          'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
        examples: ['0'],
      }),
    ),
    last_buying_power: Type.Optional(
      Type.String({
        description: 'Value of buying_power as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      }),
    ),
    last_cash: Type.Optional(
      Type.String({
        description: 'Value of all cash as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      }),
    ),
    last_equity: Type.String({
      description: 'Equity as of previous trading day at 16:00:00 ET',
      examples: ['12345.6789'],
    }),
    last_initial_margin: Type.Optional(
      Type.String({
        description: 'Value of Reg T margin as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      }),
    ),
    last_long_market_value: Type.Optional(
      Type.String({
        description: 'Value of all long positions as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      }),
    ),
    last_maintenance_margin: Type.String({
      description: 'Maintenance margin requirement on the previous trading day',
      examples: ['12345.6789'],
    }),
    last_options_buying_power: Type.Optional(
      Type.String({
        description: 'Value of option buying power as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      }),
    ),
    last_regt_buying_power: Type.Optional(
      Type.String({
        description: 'Value of Reg T buying power as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      }),
    ),
    last_short_market_value: Type.Optional(
      Type.String({
        description: 'Value of all short positions as of previous trading day at 16:00:00 ET',
        examples: ['0'],
      }),
    ),
    long_market_value: Type.String({
      description: 'Real-time MtM value of all long positions held in the account',
      examples: ['12345.6789'],
    }),
    maintenance_margin: Type.String({
      description: 'Maintenance margin requirement (continuously updated value)',
      examples: ['12345.6789'],
    }),
    memoposts: Type.Optional(
      Type.String({ description: 'Outstanding memopost value', examples: ['100'] }),
    ),
    multiplier: Type.String({
      description:
        'Effective buying power multiplier for the account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
      examples: ['2'],
    }),
    non_marginable_buying_power: Type.String({
      description: 'Non-marginable buying power (currently used for only crypto trading)',
      examples: ['12345.6789'],
    }),
    options_approved_level: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      }),
    ),
    options_buying_power: Type.Optional(
      Type.String({
        description: 'Your buying power for options trading',
        examples: ['12345.6789'],
      }),
    ),
    options_trading_level: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      }),
    ),
    pending_reg_taf_fees: Type.Optional(
      Type.String({ description: 'Pending regulatory fees for the account.', examples: ['0.01'] }),
    ),
    pending_transfer_out: Type.Optional(
      Type.String({ description: 'Cash pending transfer out', examples: ['12345.6789'] }),
    ),
    portfolio_value: Type.String({
      description:
        'Total value of cash + holding positions. (This field is deprecated. It is equivalent to the equity field.)',
      examples: ['12345.6789'],
    }),
    position_market_value: Type.String({
      description: 'Real-time MtM value of all the positions held in the account',
      examples: ['0'],
    }),
    previous_close: Type.Optional(
      Type.String({
        description: 'Previous sessions close time',
        examples: ['2021-04-01T19:00:00-04:00'],
      }),
    ),
    regt_buying_power: Type.String({
      description:
        "User's buying power under Regulation T (excess equity - (equity - margin value) - * margin multiplier)",
      examples: ['12345.6789'],
    }),
    short_market_value: Type.String({
      description: 'Real-time MtM value of all short positions held in the account',
      examples: ['0'],
    }),
    shorting_enabled: Type.Boolean({
      description: 'Flag to denote whether or not the account is permitted to short',
      examples: [false],
    }),
    sma: Type.String({
      description:
        'Value of Special Memorandum Account (will be used at a later date to provide additional buying_power)',
      examples: ['12345.6789'],
    }),
    status: AccountStatusSchema,
    trade_suspended_by_user: Type.Boolean({
      description: 'If true, the account is not allowed to place orders.',
      examples: [false],
    }),
    trading_blocked: Type.Boolean({
      description: 'If true, the account is not allowed to place orders.',
      examples: [false],
    }),
    transfers_blocked: Type.Boolean({
      description: 'If true, the account is not allowed to request money transfers.',
      examples: [false],
    }),
    user_configurations: Type.Optional(
      Type.Union([AccountConfigurationsSchema, Type.Null()], {
        description:
          'Custom user-level configuration overrides for this account.\n\nThis field is always present in the response, but its value will be `null` until user-level configurations have been explicitly set for the account.',
      }),
    ),
  },
  {
    ref: 'TradeAccount',
    description:
      'This is an extended version of the Account model found [in the trading api](https://alpaca.markets/docs/api-references/trading-api/account/#account-entity).\n\nExtra data has been added that would be useful for brokers.',
    examples: [
      {
        account_blocked: false,
        account_number: '927584925',
        accrued_fees: '0',
        admin_configurations: {},
        balance_asof: '2021-04-01',
        buying_power: '103556.8572572922',
        cash: '24861.91',
        cash_transferable: '24861.91',
        cash_withdrawable: '17861.91',
        clearing_broker: 'VELOX',
        created_at: '2021-03-01T13:28:49.270232Z',
        crypto_status: 'ACTIVE',
        currency: 'USD',
        effective_buying_power: '103556.8572572922',
        equity: '28059.3882330664',
        id: 'c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4',
        initial_margin: '1598.7391165332',
        intraday_adjustments: '0',
        last_buying_power: '104433.9158860662',
        last_cash: '23861.91',
        last_equity: '26977.323677655',
        last_initial_margin: '1557.7068388275',
        last_long_market_value: '3115.413677655',
        last_maintenance_margin: '934.6241032965',
        last_options_buying_power: '25419.62',
        last_regt_buying_power: '50839.233677655',
        last_short_market_value: '0',
        long_market_value: '3197.4782330664',
        maintenance_margin: '959.24346991992',
        multiplier: '2',
        non_marginable_buying_power: '24861.91',
        options_approved_level: 0,
        options_buying_power: '26460.65',
        options_trading_level: 0,
        pending_reg_taf_fees: '0',
        pending_transfer_out: '0',
        portfolio_value: '28059.3882330664',
        position_market_value: '3197.4782330664',
        previous_close: '2021-04-01T19:00:00-04:00',
        regt_buying_power: '52921.2982330664',
        short_market_value: '0',
        shorting_enabled: true,
        sma: '26758.0590204615',
        status: 'ACTIVE',
        trade_suspended_by_user: false,
        trading_blocked: false,
        transfers_blocked: false,
      },
      {
        account_blocked: false,
        account_number: '601612064',
        accrued_fees: '0',
        admin_configurations: {},
        balance_asof: '2022-02-08',
        buying_power: '83567.42',
        cash: '83567.42',
        cash_transferable: '41783.71',
        cash_withdrawable: '0',
        clearing_broker: 'VELOX',
        created_at: '2022-01-21T21:25:26.713802Z',
        crypto_status: 'PAPER_ONLY',
        currency: 'USD',
        effective_buying_power: '83567.42',
        equity: '83567.42',
        id: '56712986-9ff7-4d8f-8e52-077e099e533e',
        initial_margin: '0',
        intraday_adjustments: '0',
        last_buying_power: '41783.71',
        last_cash: '41783.71',
        last_equity: '41783.71',
        last_initial_margin: '0',
        last_long_market_value: '0',
        last_maintenance_margin: '0',
        last_options_buying_power: '41783.71',
        last_regt_buying_power: '41783.71',
        last_short_market_value: '0',
        long_market_value: '0',
        maintenance_margin: '0',
        multiplier: '1',
        non_marginable_buying_power: '41783.71',
        options_approved_level: 2,
        options_buying_power: '83567.42',
        options_trading_level: 1,
        pending_reg_taf_fees: '0.01',
        pending_transfer_in: '0',
        pending_transfer_out: '0',
        portfolio_value: '83567.42',
        position_market_value: '0',
        previous_close: '2022-02-08T19:00:00-05:00',
        regt_buying_power: '83567.42',
        short_market_value: '0',
        shorting_enabled: false,
        sma: '0',
        status: 'ACTIVE',
        trade_suspended_by_user: false,
        trading_blocked: false,
        transfers_blocked: false,
      },
    ],
  },
)

export type TradeAccount = Static<typeof TradeAccountSchema>

export const TradeUpdateEventTypeSchema = Type.Union(
  [
    Type.Literal('new'),
    Type.Literal('fill'),
    Type.Literal('partial_fill'),
    Type.Literal('canceled'),
    Type.Literal('expired'),
    Type.Literal('done_for_day'),
    Type.Literal('replaced'),
    Type.Literal('rejected'),
    Type.Literal('pending_new'),
    Type.Literal('accepted'),
    Type.Literal('stopped'),
    Type.Literal('pending_cancel'),
    Type.Literal('pending_replace'),
    Type.Literal('calculated'),
    Type.Literal('suspended'),
    Type.Literal('order_replace_rejected'),
    Type.Literal('order_cancel_rejected'),
    Type.Literal('trade_bust'),
    Type.Literal('trade_correct'),
  ],
  {
    ref: 'TradeUpdateEventType',
    description:
      '**Common events**\n\nThese are the events that are the expected results of actions you may have taken by sending API requests.\n\nThe meaning of the `timestamp` field changes for each type; the meanings have been specified here for which types the\ntimestamp field will be present.\n\n- `accepted`: Sent when an order is received and accepted by Alpaca.\n- `new`: Sent when an order has been routed to exchanges for execution.\n- `fill`: Sent when your order has been completely filled.\n  - `timestamp`: The time at which the order was filled.\n- `partial_fill`: Sent when a number of shares less than the total remaining quantity on your order has been filled.\n  - `timestamp`: The time at which the shares were filled.\n- `canceled`: Sent when the order transitions to the `canceled` state. This can be triggered by a user-submitted cancel request, by Alpaca as part of automated processing (e.g. corporate-action sweeps, aged-GTC expiration, overnight-session lifecycle), or by an upstream execution venue. When Alpaca populates a machine-readable cause, it is exposed on the top-level `reason` field — see the `reason` property on `TradeUpdateEventV2` for known values (e.g. `CORPORATE_ACTION`).\n  - `timestamp`: The time at which the order was canceled.\n- `expired`: Sent when an order has reached the end of its lifespan, as determined by the order\'s time in force value.\n  - `timestamp`: The time at which the order expired.\n- `done_for_day`: Sent when the order is done executing for the day, and will not receive further updates until the next trading day.\n- `replaced`: Sent when your requested replacement of an order is processed.\n  - `timestamp`: The time at which the order was replaced.\n\n**Rarer events**\n\nThese are events that may rarely be sent due to unexpected circumstances on the exchanges. It is unlikely you will need to design your code around them, but you may still wish to account for the possibility that they will occur.\n\n- `rejected`: Sent when your order has been rejected.\n  - `timestamp`: The time at which the rejection occurred.\n- `pending_new`: Sent when the order has been received by Alpaca and routed to the exchanges, but has not yet been accepted for execution.\n- `stopped`: Sent when your order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred.\n- `pending_cancel`: Sent when the order is awaiting cancellation. Most cancellations will occur without the order entering this state.\n- `pending_replace`: Sent when the order is awaiting replacement.\n- `calculated`: Sent when the order has been completed for the day - it is either `filled` or `done_for_day` - but remaining settlement calculations are still pending.\n- `suspended`: Sent when the order has been suspended and is not eligible for trading.\n- `order_replace_rejected`: Sent when the order replace has been rejected.\n- `order_cancel_rejected`: Sent when the order cancel has been rejected.\n- `trade_bust`: Sent when a previously reported execution has been canceled ("busted") by the upstream exchange.\n- `trade_correct`: Sent when a previously reported trade has been corrected. For example, the exchange may have updated the price, quantity, or another execution parameter after the trade was initially reported.\n- `restated`: Sent when the order is manually modified.\n',
  },
)

export type TradeUpdateEventType = Static<typeof TradeUpdateEventTypeSchema>

export const TradeUpdateEventV2LegSchema = Type.Object(
  {
    commission: Type.Optional(
      Type.String({
        description:
          'The commission charged on this leg\'s execution. On a `trade_bust` event it is negative, refunding the busted execution\'s commission.\n\nOmitted when the execution carries no commission, such as on an equity leg. A zero commission is sent as `"0"`.\n\nA later event can list the same execution again, so key commissions by `execution_id` instead of adding up every event.',
        examples: ['0.65'],
      }),
    ),
    execution_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.',
      }),
    ),
    order_id: Type.Optional(
      Type.String({ format: 'uuid', minLength: 1, description: 'Order UUID' }),
    ),
    price: Type.Optional(
      Type.String({ description: 'The average price per share for this event.' }),
    ),
    qty: Type.Optional(Type.String({ description: 'The amount of shares filled for this event' })),
    symbol: Type.Optional(Type.String({ description: 'Symbol of an asset' })),
    timestamp: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp of this event leg\n' }),
    ),
  },
  {
    ref: 'TradeUpdateEventV2Leg',
    description: 'Represents filled qty/price and commission of legs.',
  },
)

export type TradeUpdateEventV2Leg = Static<typeof TradeUpdateEventV2LegSchema>

export const TradeUpdateEventV2Schema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({ format: 'uuid', minLength: 1, description: 'Account UUID' }),
    ),
    at: Type.Optional(
      Type.String({ format: 'date-time', minLength: 1, description: 'Timestamp of event' }),
    ),
    event: Type.Optional(TradeUpdateEventTypeSchema),
    event_id: Type.Optional(
      Type.String({ description: 'lexically sortable, monotonically increasing character array' }),
    ),
    execution_id: Type.Optional(
      Type.String({
        description:
          'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.\nNot present for `MultilegOptions`\n',
      }),
    ),
    legs: Type.Optional(
      Type.Array(TradeUpdateEventV2LegSchema, {
        description:
          'Only present when event is for `MultilegOptions`. Represents filled qty/price and commission of legs.\n',
      }),
    ),
    order: Type.Optional(OrderSchema),
    position_qty: Type.Optional(
      Type.String({
        description:
          'Only present when event is either `fill` or `partial_fill` other than `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
      }),
    ),
    position_qtys: Type.Optional(
      Type.String({
        description:
          'Only present when event is either `fill` or `partial_fill` for `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
      }),
    ),
    previous_execution_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'ID of the original execution that was busted or corrected (present only in trade_bust and trade_correct events).',
      }),
    ),
    price: Type.Optional(
      Type.String({
        description:
          'Only present when event is either `fill` or `partial_fill`. The average price per share at which the order was filled.',
      }),
    ),
    qty: Type.Optional(
      Type.String({
        description:
          'Only present when event is either `fill`, `partial_fill`, `trade_bust` and `trade_correct`. The amount of shares this Trade order was for. <br /> For `trade_bust` events, the qty field may be negative, representing a reversal of the original quantity.',
      }),
    ),
    reason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Machine-readable code that explains **why** the event occurred. Only present when a reason applies; omitted from routine lifecycle events such as `new`, `fill`, and `partial_fill`.\n\nKnown values:\n\n| Value | Event(s) | Meaning |\n| --- | --- | --- |\n| `CORPORATE_ACTION` | `canceled` | Alpaca canceled the order internally because the underlying is scheduled for a mandatory corporate action other than a cash dividend (e.g. reverse split, symbol/CUSIP change, merger, liquidation). Emitted by the overnight-session lifecycle and, where enabled by Alpaca, the daytime GTC corporate-action sweep. Not emitted when the cancel is routed to the upstream venue instead (e.g. day-session, `extended_hours=false`, agency- or mixed-capacity orders); those `canceled` events carry the venue's own text in `reason` if any. |\n| `TOO_LATE_TO_CANCEL` | `order_cancel_rejected`, `order_replace_rejected` | The cancel or replace request arrived after the order had already reached a terminal state (typically `filled`). |\n| `TRADE_BUST` | `trade_bust` | Alpaca operations replayed or synthesized a bust of a previously reported execution. Busts that originate from the upstream venue surface the venue's own text in `reason` (or omit it entirely), so consumers should not rely on `TRADE_BUST` alone to identify all busts — key on the `event` field (`trade_bust`) for that. |\n\nFree-form strings may also appear in `reason`. In particular, `canceled`, `trade_bust`, and `trade_correct` events originating from the upstream venue carry the venue's own text field (when the venue provides one) rather than an Alpaca-defined code. Consumers should tolerate unknown values and, where they need to distinguish cases, key on `event` first and use `reason` as a secondary hint.\n",
          examples: ['CORPORATE_ACTION'],
        }),
        Type.Null(),
      ]),
    ),
    settle_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'Settlement date of the trade in format `YYYY-MM-DD` for `fill` and `partial_fill` events',
        examples: ['2026-03-03'],
      }),
    ),
    swap_rate: Type.Optional(
      Type.String({
        description:
          'Only present for `local currency trading account` or `crypto asset trade` when event is either `fill` or `partial_fill`. The swap rate at which the current trade was filled.',
      }),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Has various different meanings depending on the value of `event`, please see the [Trading Events](https://alpaca.markets/docs/api-references/broker-api/events/#trade-events)\nEnum in the documentation or the TradeUpdateEventType model for more details on when it means different things.\n',
      }),
    ),
  },
  {
    ref: 'TradeUpdateEventV2',
    description: 'Represents an update to an order/trade, sent over the events streaming api.',
  },
)

export type TradeUpdateEventV2 = Static<typeof TradeUpdateEventV2Schema>

export const TransactionSchema = Type.Object(
  {
    account_id: Type.Optional(Type.String({ description: 'The ledger ID' })),
    account_name: Type.Optional(Type.String({ description: 'The ledger name' })),
    account_no: Type.Optional(Type.String({ description: 'The ledger account number' })),
    amount: Type.Optional(Type.String({ description: 'Total amount of the transaction' })),
    balance: Type.Optional(
      Type.String({ description: 'Ending balance after the transaction has been applied' }),
    ),
    contra_account_name: Type.Optional(
      Type.String({ description: 'Contra account of transaction' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Plain text overview of the transaction' }),
    ),
    entry_type: Type.Optional(Type.String({ description: 'Type of transaction' })),
    system_date: Type.Optional(Type.String({ description: 'Date of transaction' })),
  },
  {
    ref: 'Transaction',
    examples: [
      {
        account_id: '06b9d76e-1733-460c-844e-48d1ae0f10c3',
        account_name: 'Just In Time Receivable - JITS',
        account_no: 'JTRJITS00',
        amount: '1',
        balance: '4186.36',
        contra_account_name: 'Just In Time Interest Income',
        description: 'debit balance = 4185.36, base_rate = 0.0375, spread = 0.05',
        entry_type: 'JNLC',
        system_date: '2022-06-10',
      },
    ],
  },
)

export type Transaction = Static<typeof TransactionSchema>

export const TransferIRADetailsSchema = Type.Object(
  {
    distribution_reason: Type.Optional(Type.String({ examples: ['normal'] })),
    fed_withholding_amount: Type.Optional(Type.String({ examples: ['102.5'] })),
    fed_withholding_pct: Type.Optional(Type.String({ examples: ['10.25'] })),
    state_withholding_amount: Type.Optional(Type.String({ examples: ['97.5'] })),
    state_withholding_pct: Type.Optional(Type.String({ examples: ['9.75'] })),
    tax_year: Type.Optional(Type.String({ examples: ['2024'] })),
  },
  { ref: 'TransferIRADetails' },
)

export type TransferIRADetails = Static<typeof TransferIRADetailsSchema>

export const TransferSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid', description: 'The account ID' }),
    additional_information: Type.Optional(
      Type.Union([
        Type.String({ description: 'Additional information. Only applies when type = "wire".' }),
        Type.Null(),
      ]),
    ),
    amount: Type.String({ description: 'Must be > 0.00' }),
    bank_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the Bank, only present if type = "wire"',
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when transfer was created',
    }),
    direction: TransferDirectionSchema,
    expires_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp when transfer expires' }),
    ),
    fee: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Fee amount to be collected. Only applies when type = "wire".',
        }),
        Type.Null(),
      ]),
    ),
    fee_payment_method: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Either "user" or "invoice". Only applies when type = "wire".',
        }),
        Type.Null(),
      ]),
    ),
    hold_until: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.String({ format: 'uuid', description: 'The transfer ID' }),
    instant_amount: Type.Optional(Type.String()),
    ira: Type.Optional(TransferIRADetailsSchema),
    reason: Type.Optional(
      Type.Union([Type.String({ description: 'Cause of the status' }), Type.Null()]),
    ),
    relationship_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ACH relationship ID only present if type = "ach"',
      }),
    ),
    requested_amount: Type.Optional(
      Type.Union([
        Type.String({ description: 'Must be > 0.00. Only applies when type = "wire".' }),
        Type.Null(),
      ]),
    ),
    status: TransferStatusSchema,
    type: TransferTypeSchema,
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp when transfer was updated' }),
    ),
  },
  {
    ref: 'Transfer',
    description:
      "Transfers allow you to transfer money/balance into your end customers' account (deposits) or out (withdrawal).\n\n[Main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#the-transfer-object)",
    examples: [
      {
        account_id: '449e7a5c-69d3-4b8a-aaaf-5c9b713ebc65',
        additional_information: 'string',
        amount: 'string',
        bank_id: 'f1ae96de-94c1-468e-93a3-6b7213930ca8',
        created_at: '2019-08-24T14:15:22Z',
        direction: 'INCOMING',
        expires_at: '2019-08-24T14:15:22Z',
        id: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
        ira: {
          distribution_reason: 'normal',
          fed_withholding_amount: '102.5',
          fed_withholding_pct: '10.25',
          state_withholding_amount: '97.5',
          state_withholding_pct: '9.75',
          tax_year: '2024',
        },
        reason: 'string',
        relationship_id: '81412018-ffa2-43f9-a3eb-d39f1c5e0f87',
        status: 'QUEUED',
        type: 'ach',
        updated_at: '2019-08-24T14:15:22Z',
      },
    ],
  },
)

export type Transfer = Static<typeof TransferSchema>

export const TransferStatusFromSchema = Type.Union([TransferStatusSchema, Type.Literal('')], {
  ref: 'TransferStatusFrom',
  description:
    'Previous transfer status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
})

export type TransferStatusFrom = Static<typeof TransferStatusFromSchema>

export const TransferStatusEventSchema = Type.Object(
  {
    account_id: Type.String({ format: 'uuid', minLength: 1, description: 'Account UUID' }),
    at: Type.String({
      format: 'date-time',
      minLength: 1,
      description: 'Timestamp of when the transfer status changed',
    }),
    event_id: Type.Optional(
      Type.Integer({
        description:
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
      }),
    ),
    event_ulid: Type.String({
      description: 'lexically sortable, monotonically increasing character array',
    }),
    status_from: TransferStatusFromSchema,
    status_to: TransferStatusSchema,
    transfer_id: Type.String({ format: 'uuid', minLength: 1, description: 'Transfer UUID' }),
  },
  {
    ref: 'TransferStatusEvent',
    description: "Represents a change in a Transfer's status, sent over the events streaming api.",
    examples: [
      {
        account_id: '8e00606a-c9ac-409a-ba45-f55e8f77984a',
        at: '2021-06-10T19:52:24.066998Z',
        event_id: 15961,
        event_ulid: '01F7VQQ782DM57SJNWAYMD14J9',
        status_from: 'QUEUED',
        status_to: 'SENT_TO_CLEARING',
        transfer_id: 'c4ed4206-697b-4859-ab71-b9de6649859d',
      },
      {
        account_id: '8e00606a-c9ac-409a-ba45-f55e8f77984a',
        at: '2021-06-10T20:02:24.280178Z',
        event_id: 15962,
        event_ulid: '01F7VQQ782DM57SJNWAYMD14JA',
        status_from: 'SENT_TO_CLEARING',
        status_to: 'COMPLETE',
        transfer_id: 'c4ed4206-697b-4859-ab71-b9de6649859d',
      },
    ],
  },
)

export type TransferStatusEvent = Static<typeof TransferStatusEventSchema>

export const TravelRuleValidationErrorCodeSchema = Type.Union(
  [
    Type.Literal('INVALID_DATA'),
    Type.Literal('UNKNOWN_VASP'),
    Type.Literal('ADDRESS_BELONGS_TO_VASP'),
    Type.Literal('TRAVEL_RULE_ACTION_REQUIRED'),
    Type.Literal('BENEFICIARY_NAME_REQUIRED'),
  ],
  {
    ref: 'TravelRuleValidationErrorCode',
    description: 'Machine-readable code identifying the travel rule validation failure.',
    examples: ['BENEFICIARY_NAME_REQUIRED'],
  },
)

export type TravelRuleValidationErrorCode = Static<typeof TravelRuleValidationErrorCodeSchema>

export const TravelRuleFieldOptionSchema = Type.Object(
  { description: Type.String(), value: Type.String() },
  {
    ref: 'TravelRuleFieldOption',
    description: 'Allowed value for a travel rule field that accepts a fixed set of choices.',
  },
)

export type TravelRuleFieldOption = Static<typeof TravelRuleFieldOptionSchema>

export const TravelRuleRequiredFieldSchema = Type.Object(
  {
    description: Type.String(),
    field: Type.String(),
    options: Type.Optional(
      Type.Union([
        Type.Array(TravelRuleFieldOptionSchema, {
          description:
            "List of valid choices for 'enum' types. Null for simple strings or booleans.",
        }),
        Type.Null(),
      ]),
    ),
    value_type: Type.Union([Type.Literal('string'), Type.Literal('bool')]),
  },
  {
    ref: 'TravelRuleRequiredField',
    description: 'Request field required to complete a travel rule action.',
  },
)

export type TravelRuleRequiredField = Static<typeof TravelRuleRequiredFieldSchema>

export const TravelRuleNextActionSchema = Type.Object(
  {
    description: Type.String(),
    name: Type.String(),
    required_fields: Type.Optional(Type.Array(TravelRuleRequiredFieldSchema)),
    type: Type.Union([Type.Literal('REQUIRED'), Type.Literal('ONE_OF')]),
  },
  {
    ref: 'TravelRuleNextAction',
    description: 'Action the client must take to satisfy travel rule requirements.',
  },
)

export type TravelRuleNextAction = Static<typeof TravelRuleNextActionSchema>

export const TravelRuleValidationErrorSchema = Type.Object(
  {
    error_code: TravelRuleValidationErrorCodeSchema,
    message: Type.String({
      examples: ["Please provide the beneficiary's name. Select one of the following options."],
    }),
    next_actions: Type.Array(TravelRuleNextActionSchema, {
      description: 'A list of actions to be taken to fulfill information requirements.',
      examples: [
        [
          {
            description: "Provide the recipient's first and last name.",
            name: 'supply_beneficiaryName_naturalPerson',
            required_fields: [
              {
                description: "The recipient's first name.",
                field: 'beneficiary_given_name',
                value_type: 'string',
              },
              {
                description: "The recipient's last name.",
                field: 'beneficiary_family_name',
                value_type: 'string',
              },
            ],
            type: 'ONE_OF',
          },
          {
            description: "Provide the entity's legal name.",
            name: 'supply_beneficiaryName_legalEntity',
            required_fields: [
              {
                description: 'The legal name of the receiving entity.',
                field: 'beneficiary_entity_name',
                value_type: 'string',
              },
            ],
            type: 'ONE_OF',
          },
        ],
      ],
    }),
  },
  {
    ref: 'TravelRuleValidationError',
    description: 'Travel rule validation failure and the actions required to correct it.',
  },
)

export type TravelRuleValidationError = Static<typeof TravelRuleValidationErrorSchema>

export const WalletErrorSchema = Type.Object(
  { message: Type.String({ examples: ['travel_rule_info is missing'] }) },
  { ref: 'WalletError', additionalProperties: false, description: 'A wallet error response.' },
)

export type WalletError = Static<typeof WalletErrorSchema>

export const TravelRuleErrorResponseSchema = Type.Union(
  [TravelRuleValidationErrorSchema, WalletErrorSchema],
  { ref: 'TravelRuleErrorResponse', description: 'A wallet or travel rule validation error.' },
)

export type TravelRuleErrorResponse = Static<typeof TravelRuleErrorResponseSchema>

export const TravelRuleManualEntrySchema = Type.Object(
  {
    vasp_name: Type.String({
      description: 'The name of the receiving exchange.',
      examples: ['Alpaca'],
    }),
    vasp_website: Type.String({
      format: 'uri',
      description: "The receiving exchange's website.",
      examples: ['https://alpaca.markets'],
    }),
  },
  {
    ref: 'TravelRuleManualEntry',
    description:
      'Information about a beneficiary VASP that is not available in the VASP directory.',
  },
)

export type TravelRuleManualEntry = Static<typeof TravelRuleManualEntrySchema>

export const TravelRuleInfoSchema = Type.Object(
  {
    beneficiary_country_of_residence: Type.Optional(
      Type.String({
        description: "ISO 3166-1 country code for the beneficiary's country of residence.",
        examples: ['US'],
      }),
    ),
    beneficiary_entity_name: Type.Optional(
      Type.String({
        minLength: 1,
        description: "The beneficiary's legal entity name (required for legal entities)",
        examples: ['Alpaca Crypto LLC'],
      }),
    ),
    beneficiary_family_name: Type.Optional(
      Type.String({
        minLength: 1,
        description: "The beneficiary's last name (required for natural persons)",
        examples: ['Doe'],
      }),
    ),
    beneficiary_geographic_address_building_number: Type.Optional(
      Type.String({
        description: "Building number in the beneficiary's geographic address.",
        examples: ['1'],
      }),
    ),
    beneficiary_geographic_address_country: Type.Optional(
      Type.String({
        description:
          "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
        examples: ['US'],
      }),
    ),
    beneficiary_geographic_address_post_code: Type.Optional(
      Type.String({
        description: "Postal code in the beneficiary's geographic address.",
        examples: ['10001'],
      }),
    ),
    beneficiary_geographic_address_street_name: Type.Optional(
      Type.String({
        description: "Street name in the beneficiary's geographic address.",
        examples: ['Main Street'],
      }),
    ),
    beneficiary_geographic_address_town_name: Type.Optional(
      Type.String({
        description: "Town or city in the beneficiary's geographic address.",
        examples: ['New York'],
      }),
    ),
    beneficiary_given_name: Type.Optional(
      Type.String({
        minLength: 1,
        description: "The beneficiary's first name (required for natural persons)",
        examples: ['John'],
      }),
    ),
    beneficiary_is_self_hosted: Type.Optional(
      Type.Boolean({
        description: 'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
        examples: [true],
      }),
    ),
    beneficiary_manual_entry: Type.Optional(TravelRuleManualEntrySchema),
    beneficiary_vasp_id: Type.Optional(
      Type.String({
        pattern: '^did:[a-zA-Z0-9]*:.*$',
        description: "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
        examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
      }),
    ),
  },
  {
    ref: 'TravelRuleInfo',
    description:
      'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
  },
)

export type TravelRuleInfo = Static<typeof TravelRuleInfoSchema>

export const UnexpectedErrorSchema = Type.Object(
  { error: Type.String(), message: Type.String() },
  {
    ref: 'UnexpectedError',
    description:
      'Returned when request handling stops unexpectedly. This body has no numeric code.',
  },
)

export type UnexpectedError = Static<typeof UnexpectedErrorSchema>

export const UpdateOrderRequestSchema = Type.Object(
  {
    advanced_instructions: Type.Optional(AdvancedInstructionsSchema),
    client_order_id: Type.Optional(
      Type.String({
        maxLength: 128,
        description:
          'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
        examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
      }),
    ),
    limit_price: Type.Optional(
      Type.String({
        description:
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
        examples: ['3.14'],
      }),
    ),
    notional: Type.Optional(
      Type.String({
        description:
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
        examples: ['750'],
      }),
    ),
    qty: Type.Optional(
      Type.String({
        description:
          'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
        examples: ['4'],
      }),
    ),
    stop_price: Type.Optional(
      Type.String({
        description: "Required if original order's `type` field was stop or stop_limit",
        examples: ['3.14'],
      }),
    ),
    time_in_force: Type.Optional(TimeInForceSchema),
    trail: Type.Optional(
      Type.String({
        description: 'The new value of the trail_price or trail_percent',
        examples: ['3.14'],
      }),
    ),
  },
  {
    ref: 'UpdateOrderRequest',
    description:
      'Represents the fields that are editable in an order replace/update call.\n\nNote: client_order_id is currently not editable on its own, one of the other fields must be changed at the same time to effectively replace the order.\n\nNote: `commission`, `commission_type`, and `commission_bps` are not editable. They are ignored on a replace request and have no effect.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
  },
)

export type UpdateOrderRequest = Static<typeof UpdateOrderRequestSchema>

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = Type.Object(
  { travel_rule_info: TravelRuleInfoSchema },
  {
    ref: 'UpdateWhitelistedAddressTravelRuleInfoRequest',
    description: 'Travel rule information to associate with a whitelisted address.',
  },
)

export type UpdateWhitelistedAddressTravelRuleInfoRequest = Static<
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema
>

export const WatchlistSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the account that owns this watchlist.\n',
    }),
    assets: Type.Optional(
      Type.Array(AssetSchema, {
        description: 'The contents of the watchlist, in the order as registered',
      }),
    ),
    created_at: Type.String({ format: 'date-time', description: 'When watchlist was created' }),
    id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the watchlist itself.\n',
    }),
    name: Type.String({
      pattern: '^[a-zA-Z0-9]+$',
      description: 'User friendly Name of watchlist',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'When watchlist was last updated',
    }),
  },
  {
    ref: 'Watchlist',
    description:
      'Represents a set of securities observed by a user.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
  },
)

export type Watchlist = Static<typeof WatchlistSchema>

export const WatchlistWithoutAssetSchema = Type.Object(
  {
    account_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the account that owns this watchlist.\n',
    }),
    created_at: Type.String({ format: 'date-time', description: 'When watchlist was created' }),
    id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the watchlist itself.\n',
    }),
    name: Type.String({
      pattern: '^[a-zA-Z0-9]+$',
      description: 'User friendly Name of watchlist',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'When watchlist was last updated',
    }),
  },
  {
    ref: 'WatchlistWithoutAsset',
    description: 'Represents a set of securities observed by a user.',
  },
)

export type WatchlistWithoutAsset = Static<typeof WatchlistWithoutAssetSchema>

export const WhitelistedAddressSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'The whitelisted address' })),
    asset: Type.Optional(
      Type.String({ description: 'Symbol of underlying asset for the whitelisted address' }),
    ),
    chain: Type.Optional(
      Type.String({ description: 'Underlying network this address represents' }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp (RFC3339) of account creation.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique ID for whitelisted address' })),
    status: Type.Optional(
      Type.Union([Type.Literal('APPROVED'), Type.Literal('PENDING')], {
        description:
          'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
      }),
    ),
    travel_rule_info: Type.Optional(TravelRuleInfoSchema),
  },
  { ref: 'WhitelistedAddress' },
)

export type WhitelistedAddress = Static<typeof WhitelistedAddressSchema>

export const BicSchema = Type.String({
  ref: 'bic',
  pattern: '^[A-Z0-9]{11}$',
  minLength: 11,
  maxLength: 11,
  description: 'Business Identifier Code (BIC/SWIFT).',
  examples: ['IRVTUS3NXXX'],
})

export type Bic = Static<typeof BicSchema>

export const BondStatusSchema = Type.Union(
  [Type.Literal('outstanding'), Type.Literal('matured'), Type.Literal('pre_issuance')],
  { ref: 'bond_status', description: 'Status of the bond.' },
)

export type BondStatus = Static<typeof BondStatusSchema>

export const CalendarDaySchema = Type.Object(
  {
    core_end: Type.String({
      format: 'date-time',
      description: 'The end time of the core market session.',
      examples: ['2025-01-02T16:00:00-05:00'],
    }),
    core_start: Type.String({
      format: 'date-time',
      description: 'The start time of the core market session.',
      examples: ['2025-01-02T09:30:00-05:00'],
    }),
    date: Type.String({
      format: 'date',
      description: 'The date of the calendar day.',
      examples: ['2025-01-02'],
    }),
    lunch_end: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end time of the lunch session.' }),
    ),
    lunch_start: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start time of the lunch session.' }),
    ),
    post_end: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end time of the after-hours session.',
        examples: ['2025-01-02T20:00:00-05:00'],
      }),
    ),
    post_start: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start time of the after-hours session.',
        examples: ['2025-01-02T16:00:00-05:00'],
      }),
    ),
    pre_end: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end time of the pre-market session.',
        examples: ['2025-01-02T09:30:00-05:00'],
      }),
    ),
    pre_start: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start time of the pre-market session.',
        examples: ['2025-01-02T04:00:00-05:00'],
      }),
    ),
    settlement_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The settlement date.',
        examples: ['2025-01-03'],
      }),
    ),
  },
  { ref: 'calendar_day', description: 'A calendar day.' },
)

export type CalendarDay = Static<typeof CalendarDaySchema>

export const CallTypeSchema = Type.Union(
  [
    Type.Literal('ordinary'),
    Type.Literal('make_whole'),
    Type.Literal('regulatory'),
    Type.Literal('special'),
  ],
  {
    ref: 'call_type',
    description:
      'The type of call on the bond refers to one of a variety of circumstances under which a callable bond may be called.',
  },
)

export type CallType = Static<typeof CallTypeSchema>

export const MarketAcronymSchema = Type.String({
  ref: 'market_acronym',
  description: 'The acronym of the market.',
  examples: ['NYSE'],
})

export type MarketAcronym = Static<typeof MarketAcronymSchema>

export const MicSchema = Type.String({
  ref: 'mic',
  pattern: '^[A-Z0-9]{4}$',
  minLength: 4,
  maxLength: 4,
  description: 'Market identifier code (ISO 10383).',
  examples: ['XNYS'],
})

export type Mic = Static<typeof MicSchema>

export const MarketNameSchema = Type.String({
  ref: 'market_name',
  description: 'The full name of the market.',
  examples: ['New York Stock Exchange'],
})

export type MarketName = Static<typeof MarketNameSchema>

export const MarketTimezoneSchema = Type.String({
  ref: 'market_timezone',
  description: 'The timezone of the market.',
  examples: ['America/New_York'],
})

export type MarketTimezone = Static<typeof MarketTimezoneSchema>

export const PublicMarketSchema = Type.Object(
  {
    acronym: MarketAcronymSchema,
    bic: Type.Optional(BicSchema),
    mic: Type.Optional(MicSchema),
    name: MarketNameSchema,
    timezone: MarketTimezoneSchema,
  },
  { ref: 'public_market', description: 'A market.' },
)

export type PublicMarket = Static<typeof PublicMarketSchema>

export const PhaseSchema = Type.Union(
  [
    Type.Literal('closed'),
    Type.Literal('pre'),
    Type.Literal('core'),
    Type.Literal('lunch'),
    Type.Literal('post'),
  ],
  { ref: 'phase' },
)

export type Phase = Static<typeof PhaseSchema>

export const ClockSchema = Type.Object(
  {
    is_market_day: Type.Boolean({ description: 'Whether the clock is on a market day.' }),
    market: PublicMarketSchema,
    next_market_close: Type.String({
      format: 'date-time',
      description: 'Next market close timestamp',
    }),
    next_market_open: Type.String({
      format: 'date-time',
      description: 'Next market open timestamp',
    }),
    phase: PhaseSchema,
    phase_until: Type.String({ format: 'date-time', description: 'The end of the current phase.' }),
    timestamp: Type.String({ format: 'date-time', description: 'The time on the clock.' }),
  },
  { ref: 'clock' },
)

export type Clock = Static<typeof ClockSchema>

export const ClockRespSchema = Type.Object(
  { clocks: Type.Array(ClockSchema) },
  { ref: 'clock_resp', description: 'Clock response.' },
)

export type ClockResp = Static<typeof ClockRespSchema>

export const CouponFrequencySchema = Type.Union(
  [
    Type.Literal('annual'),
    Type.Literal('semi_annual'),
    Type.Literal('quarterly'),
    Type.Literal('monthly'),
    Type.Literal('zero'),
  ],
  { ref: 'coupon_frequency', description: 'How often the coupon is paid' },
)

export type CouponFrequency = Static<typeof CouponFrequencySchema>

export const CouponTypeSchema = Type.Union(
  [Type.Literal('fixed'), Type.Literal('floating'), Type.Literal('zero')],
  { ref: 'coupon_type', description: 'The type of the coupon rate' },
)

export type CouponType = Static<typeof CouponTypeSchema>

export const DayCountSchema = Type.Union(
  [
    Type.Literal('A/360'),
    Type.Literal('A/365'),
    Type.Literal('30/360'),
    Type.Literal('30/365'),
    Type.Literal('A/A'),
    Type.Literal('30E/360'),
    Type.Literal('B/252'),
    Type.Literal('A/364'),
  ],
  {
    ref: 'day_count',
    description:
      'The day count convention used to calculate accrued interest.\n\n- `A/360`: calculates the daily interest using a 360-day year and then multiplies that by the actual number of days in each time period.\n- `A/365`: calculates the daily interest using a 365-day year and then multiplies that by the actual number of days in each time period.\n- `30/360`: calculates the daily interest using a 360-day year and then multiplies that by 30 (standardized month).\n- `30/365`: calculates the daily interest using a 365-day year and then multiplies that by 30 (standardized month).\n- `A/A`: calculates the daily interest using the actual number of days in the year and then multiplies that by the actual number of days in each time period.\n- `30E/360`: number of days equals to the actual number of days (for February). If the start date or the end date of the period is the 31st of a month, that date is set to the 30th. The number of days in a year is 360.\n- `B/252`: calculates the daily interest using a 252-business-day year and then multiplies that by the actual number of days in each time period.\n- `A/364`: calculates the daily interest using a 364-day year and then multiplies that by the actual number of days in each time period.\n',
  },
)

export type DayCount = Static<typeof DayCountSchema>

export const LegacyCalendarDaySchema = Type.Object(
  {
    close: Type.String({
      description: 'The time the market closes at on this date in HH:MM format.',
      examples: ['16:00'],
    }),
    date: Type.String({
      format: 'date',
      description: 'Date string in YYYY-MM-DD format.',
      examples: ['2025-01-02'],
    }),
    open: Type.String({
      description: 'The time the market opens at on this date in HH:MM format.',
      examples: ['09:30'],
    }),
    session_close: Type.String({
      description: 'The time the session closes at on this date in HHMM format.',
      examples: ['2000'],
    }),
    session_open: Type.String({
      description: 'The time the session opens at on this date in HHMM format.',
      examples: ['0400'],
    }),
    settlement_date: Type.String({
      format: 'date',
      description:
        'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
      examples: ['2025-01-03'],
    }),
  },
  { ref: 'legacy_calendar_day', description: 'A calendar day.' },
)

export type LegacyCalendarDay = Static<typeof LegacyCalendarDaySchema>

export const LegacyClockSchema = Type.Object(
  {
    is_open: Type.Boolean({ description: 'Whether or not the market is open.' }),
    next_close: Type.String({ format: 'date-time', description: 'Next market close timestamp.' }),
    next_open: Type.String({ format: 'date-time', description: 'Next market open timestamp.' }),
    timestamp: Type.String({ format: 'date-time', description: 'Current timestamp.' }),
  },
  {
    ref: 'legacy_clock',
    examples: [
      {
        is_open: true,
        next_close: '2025-06-24T16:00:00-04:00',
        next_open: '2025-06-25T09:30:00-04:00',
        timestamp: '2025-06-24T14:15:22-04:00',
      },
    ],
  },
)

export type LegacyClock = Static<typeof LegacyClockSchema>

export const LegacyPublicCalendarRespSchema = Type.Array(LegacyCalendarDaySchema, {
  ref: 'legacy_public_calendar_resp',
})

export type LegacyPublicCalendarResp = Static<typeof LegacyPublicCalendarRespSchema>

export const MarketSchema = Type.Union(
  [
    Type.Literal('BMO'),
    Type.Literal('BNYM'),
    Type.Literal('BOATS'),
    Type.Literal('CEUX'),
    Type.Literal('CHIX'),
    Type.Literal('HKEX'),
    Type.Literal('IEX'),
    Type.Literal('IEXG'),
    Type.Literal('ISE'),
    Type.Literal('LSE'),
    Type.Literal('MTA'),
    Type.Literal('MTAA'),
    Type.Literal('NASDAQ'),
    Type.Literal('NYSE'),
    Type.Literal('OCEA'),
    Type.Literal('OPRA'),
    Type.Literal('OTC'),
    Type.Literal('OTCM'),
    Type.Literal('SIFMA'),
    Type.Literal('TADAWUL'),
    Type.Literal('XAMS'),
    Type.Literal('XBRU'),
    Type.Literal('XDUB'),
    Type.Literal('XETR'),
    Type.Literal('XETRA'),
    Type.Literal('XHKG'),
    Type.Literal('XLIS'),
    Type.Literal('XLON'),
    Type.Literal('XNAS'),
    Type.Literal('XNYS'),
    Type.Literal('XPAR'),
    Type.Literal('XSAU'),
  ],
  { ref: 'market', description: 'The market identifier (MIC, BIC, or acronym).' },
)

export type Market = Static<typeof MarketSchema>

export const PublicCalendarRespSchema = Type.Object(
  {
    calendar: Type.Array(CalendarDaySchema, { description: 'The market calendar.' }),
    market: PublicMarketSchema,
  },
  { ref: 'public_calendar_resp', description: 'Calendar response.' },
)

export type PublicCalendarResp = Static<typeof PublicCalendarRespSchema>

export const SpOutlookSchema = Type.Union(
  [
    Type.Literal('positive'),
    Type.Literal('negative'),
    Type.Literal('developing'),
    Type.Literal('stable'),
    Type.Literal('not_rated'),
    Type.Literal('not_meaningful'),
  ],
  {
    ref: 'sp_outlook',
    description:
      "A Standard & Poor's rating outlook indicates S&P's view regarding the potential direction of a long-term credit rating over the intermediate term (2 years for investment grade, 1 year for speculative grade)",
  },
)

export type SpOutlook = Static<typeof SpOutlookSchema>

export const TreasurySubtypeSchema = Type.Union(
  [
    Type.Literal('bond'),
    Type.Literal('bill'),
    Type.Literal('note'),
    Type.Literal('strips'),
    Type.Literal('tips'),
    Type.Literal('floating'),
  ],
  { ref: 'treasury_subtype', description: 'The subtype of the treasury.' },
)

export type TreasurySubtype = Static<typeof TreasurySubtypeSchema>

export const UsCorporateSchema = Type.Object(
  {
    accrued_interest: Type.Optional(
      Type.Number({
        description:
          'The interest that has accumulated on a bond in dollars per bond between the last interest payment and the present date that has not yet been paid to the bondholder',
      }),
    ),
    bond_status: BondStatusSchema,
    call_type: Type.Optional(CallTypeSchema),
    callable: Type.Boolean({
      description:
        'Whether the bond is callable, meaning the issuer has the right, but not the obligation to redeem the bond - in other words, pay out the bondholder - before its maturity date at a set price (the call price)',
    }),
    close_price: Type.Optional(
      Type.Number({
        description:
          'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
      }),
    ),
    close_price_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date of the close price' }),
    ),
    close_yield_to_maturity: Type.Optional(
      Type.Number({ description: 'Yield to maturity of the treasury after the last close' }),
    ),
    close_yield_to_worst: Type.Optional(
      Type.Number({ description: 'Yield to worst of the treasury after the last close' }),
    ),
    convertible: Type.Boolean({ description: 'A flag indicating whether the bond is convertible' }),
    country_domicile: Type.String({
      description:
        'The country where the corporate is domiciled in the 2-alpha country code format (e.g., US, CA)',
    }),
    coupon: Type.Number({
      description: 'The annual interest rate paid on the bond as a percentage of par value',
    }),
    coupon_frequency: CouponFrequencySchema,
    coupon_type: CouponTypeSchema,
    cusip: Type.String({
      pattern: '^[A-Z0-9]{9}$',
      minLength: 9,
      maxLength: 9,
      description:
        'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
    }),
    dated_date: Type.String({
      format: 'date',
      description:
        'The dated date marks the beginning of the period for which interest starts accruing on the bond',
    }),
    day_count: DayCountSchema,
    description: Type.String({ description: 'Description of the corporate bond' }),
    description_short: Type.String({ description: 'Short description of the corporate bond' }),
    first_coupon_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date of the first coupon payment' }),
    ),
    fractionable: Type.Boolean({
      description: 'Whether the corporate can be traded in fractional amounts',
    }),
    isin: Type.String({
      pattern: '^[A-Z]{2}[A-Z0-9]{9}[0-9]$',
      minLength: 12,
      maxLength: 12,
      description: 'International Securities Identification Number',
    }),
    issue_date: Type.String({
      format: 'date',
      description: 'The date on which the bond was issued',
    }),
    issue_minimum_denomination: Type.Number({
      description: 'The smallest unit of the bond that can be purchased at its initial offering',
    }),
    issue_price: Type.Number({
      description: 'The price at which the bond was originally issued as a percentage of par value',
    }),
    issue_size: Type.Number({
      description: 'The total size amount of the bond issue in the issuing currency',
    }),
    issuer: Type.String({ description: 'The name of the issuer of the corporate bond' }),
    last_coupon_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date of the last coupon payment' }),
    ),
    liquidity_institutional_aggregate: Type.Optional(
      Type.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell (no minimum trading sizes)',
      }),
    ),
    liquidity_institutional_buy: Type.Optional(
      Type.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy (no minimum trading sizes)',
      }),
    ),
    liquidity_institutional_sell: Type.Optional(
      Type.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell (no minimum trading sizes)',
      }),
    ),
    liquidity_micro_aggregate: Type.Optional(
      Type.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to $1,000.00',
      }),
    ),
    liquidity_micro_buy: Type.Optional(
      Type.Number({
        description:
          'Score (from 1-5 if the bond is priced, or null if the bond is not tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $1,000.00',
      }),
    ),
    liquidity_micro_sell: Type.Optional(
      Type.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to $1,000.00',
      }),
    ),
    liquidity_retail_aggregate: Type.Optional(
      Type.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to 10,000',
      }),
    ),
    liquidity_retail_buy: Type.Optional(
      Type.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $10,000.00',
      }),
    ),
    liquidity_retail_sell: Type.Optional(
      Type.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to 10,000',
      }),
    ),
    marginable: Type.Boolean({ description: 'Whether the corporate is marginable' }),
    maturity_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date on which the bond matures' }),
    ),
    next_call_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date of the next possible call on the bond.',
      }),
    ),
    next_call_price: Type.Optional(
      Type.Number({
        description:
          'The price at which a callable bond can be redeemed by the issuer on the next call date, as a percentage of par.',
      }),
    ),
    next_coupon_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date of the next coupon payment' }),
    ),
    par_value: Type.Number({
      description:
        'The amount that the issuer of the bond will pay back to the bondholder upon maturity',
    }),
    perpetual: Type.Boolean({ description: 'A flag representing whether a bond is perpetual' }),
    puttable: Type.Boolean({
      description:
        'Whether the bond is puttable, meaning the bondholder has the right, but not the obligation to sell the bond back to the issuer at a set price (the put price) on specified dates before maturity',
    }),
    reg_s: Type.Boolean({
      description:
        'Indicates whether the security falls under Regulation S, a rule that provides an exemption from the registration requirements for securities offerings made outside the United States',
    }),
    reissue_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date on which the corporate was reissued' }),
    ),
    reissue_price: Type.Optional(
      Type.Number({
        description: 'The price at which the corporate was reissued as a percentage of par value',
      }),
    ),
    reissue_size: Type.Optional(
      Type.Number({
        description: 'The total size amount of the corporate reissue in the issuing currency',
      }),
    ),
    sector: Type.String({ description: 'The sector of the corporate bond' }),
    seniority: Type.String({ description: 'The seniority of the corporate bond' }),
    sp_creditwatch: Type.Optional(
      Type.String({
        description:
          "S&P's CreditWatch highlights S&P's opinion regarding the potential direction of a short-term or long-term rating",
      }),
    ),
    sp_creditwatch_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The date of the most recent Standard & Poor's CreditWatch for the bond in YYYY-MM-DD format",
      }),
    ),
    sp_outlook: Type.Optional(SpOutlookSchema),
    sp_outlook_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The date of the most recent Standard & Poor's outlook for the bond in YYYY-MM-DD format",
      }),
    ),
    sp_rating: Type.Optional(
      Type.String({
        description: "Standard & Poor's rating for the bond in the standard AAA - D format",
      }),
    ),
    sp_rating_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The date in the timezone of the issuing country of the most recent Standard & Poor's rating for the bond in YYYY-MM-DD format",
      }),
    ),
    ticker: Type.String({ description: 'The ticker symbol of the corporate' }),
    tradable: Type.Boolean({ description: 'Whether the treasury is tradable' }),
  },
  { ref: 'us_corporate', description: 'A US corporate' },
)

export type UsCorporate = Static<typeof UsCorporateSchema>

export const UsCorporatesRespSchema = Type.Object(
  { us_corporates: Type.Array(UsCorporateSchema) },
  { ref: 'us_corporates_resp' },
)

export type UsCorporatesResp = Static<typeof UsCorporatesRespSchema>

export const UsTreasurySchema = Type.Object(
  {
    bond_status: BondStatusSchema,
    close_price: Type.Optional(
      Type.Number({
        description:
          'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
      }),
    ),
    close_price_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date of the close price' }),
    ),
    close_yield_to_maturity: Type.Optional(
      Type.Number({ description: 'Yield to maturity of the treasury after the last close' }),
    ),
    close_yield_to_worst: Type.Optional(
      Type.Number({ description: 'Yield to worst of the treasury after the last close' }),
    ),
    coupon: Type.Number({
      description: 'The annual interest rate paid on the bond as a percentage of par value',
    }),
    coupon_frequency: CouponFrequencySchema,
    coupon_type: CouponTypeSchema,
    cusip: Type.String({
      pattern: '^[A-Z0-9]{9}$',
      minLength: 9,
      maxLength: 9,
      description:
        'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
    }),
    description: Type.String({ description: 'Description of the treasury' }),
    description_short: Type.String({ description: 'Short description of the treasury' }),
    first_coupon_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date of the first coupon payment' }),
    ),
    fractionable: Type.Boolean({
      description: 'Whether the treasury can be traded in fractional amounts',
    }),
    isin: Type.String({
      pattern: '^[A-Z]{2}[A-Z0-9]{9}[0-9]$',
      minLength: 12,
      maxLength: 12,
      description: 'International Securities Identification Number',
    }),
    issue_date: Type.String({
      format: 'date',
      description: 'The date on which the bond was issued',
    }),
    last_coupon_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date of the last coupon payment' }),
    ),
    maturity_date: Type.String({
      format: 'date',
      description: 'The date on which the bond matures',
    }),
    next_coupon_date: Type.Optional(
      Type.String({ format: 'date', description: 'The date of the next coupon payment' }),
    ),
    subtype: TreasurySubtypeSchema,
    tradable: Type.Boolean({ description: 'Whether the treasury is tradable' }),
  },
  { ref: 'us_treasury', description: 'A US treasury' },
)

export type UsTreasury = Static<typeof UsTreasurySchema>

export const UsTreasuriesRespSchema = Type.Object(
  { us_treasuries: Type.Array(UsTreasurySchema) },
  { ref: 'us_treasuries_resp' },
)

export type UsTreasuriesResp = Static<typeof UsTreasuriesRespSchema>

export const AccountDocumentTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('account_application'),
        Type.Literal('account_statement'),
        Type.Literal('crypto_account_statement'),
        Type.Literal('options_application'),
        Type.Literal('tax_statement'),
        Type.Literal('trade_confirmation_json'),
        Type.Literal('trade_confirmation'),
      ],
      { examples: ['account_statement'] },
    ),
  ),
)
export const AccountIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ActivityTypeParamsSchema = resolver(toStandardSchemaV1(ActivityTypeFilterSchema))
export const AfterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'date-time', examples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
)
export const AssetClassParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('us_equity'),
        Type.Literal('us_option'),
        Type.Literal('crypto'),
        Type.Literal('all'),
      ]),
    ),
  ),
)
export const DirectionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['desc'] }),
  ),
)
export const DocumentIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const IdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 36 })),
)
export const LegacyIdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 128 })),
)
export const OrderIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const PageTokenParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['MA=='] })),
)
export const SortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['desc'] }),
  ),
)
export const SymbolsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['AAPL,TSLA,MSFT'] })),
)
export const UntilParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'date-time', examples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
)
export const EndParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const LegacyDateTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('TRADING'), Type.Literal('SETTLEMENT')])),
)
export const LegacyEndParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const LegacyStartParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const MarketParamsSchema = resolver(toStandardSchemaV1(MarketSchema))
export const MarketsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StartParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const TimeParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const TimezoneParamsSchema = resolver(toStandardSchemaV1(Type.Literal('UTC')))

export const DeprecatedParamsHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['"deprecatedParam", "sort=legacy"'] })),
)
export const IdempotencyReplayedHeaderSchema = resolver(
  toStandardSchemaV1(Type.Boolean({ examples: [true] })),
)
export const RatelimitLimitHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RatelimitRemainingHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RatelimitResetHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const _400Response = {
  description: 'One of the request parameters is invalid. See the returned message for details.\n',
  headers: {
    'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
    'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
    'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
  },
}
export const _401Response = {
  description:
    'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.\n',
}
export const _403Response = { description: 'The requested resource is forbidden.\n' }
export const _429Response = {
  description:
    "Too many requests. You hit the rate limit. Use the X-RateLimit-... response headers to make sure you're under the rate limit.\n",
  headers: {
    'X-RateLimit-Limit': { $ref: '#/components/headers/ratelimit_limit' },
    'X-RateLimit-Remaining': { $ref: '#/components/headers/ratelimit_remaining' },
    'X-RateLimit-Reset': { $ref: '#/components/headers/ratelimit_reset' },
  },
}
export const _500Response = {
  description:
    'Internal server error. We recommend retrying these later. If the issue persists, please contact us on Slack or on the Community Forum.\n',
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Malformed input.',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: 'Request is forbidden',
}
export const IdempotencyKeyConflictResponse = {
  content: {
    'application/json': {
      example: { code: 42210000, message: 'idempotency key reused with a different request body' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'The idempotency key was already used with a different request payload.',
}
export const NotAuthorizedResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Client is not authorized for this operation.',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
  description: 'Resource does not exist.',
}

export const BracketOrderResponseExample = {
  description:
    'A `bracket` order returned with its legs. The entry order and both legs share one `group_id`, and `group_role` identifies each order.',
  value: {
    asset_class: 'us_equity',
    asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
    canceled_at: null,
    client_order_id: '5c2e8f1a-9d4b-4a7e-8c3f-6b1d0e9a2f47',
    created_at: '2026-09-28T14:30:12.418372Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    group_id: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
    group_role: 'entry',
    hwm: null,
    id: 'b7d0e2c1-6a4f-4d3b-9e8a-2c5f1a7b9d30',
    legs: [
      {
        asset_class: 'us_equity',
        asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
        canceled_at: null,
        client_order_id: '2d7e9b41-5f3a-4c8e-a1b6-9e0d3c7f2a58',
        created_at: '2026-09-28T14:30:12.418372Z',
        expired_at: null,
        extended_hours: false,
        failed_at: null,
        filled_at: null,
        filled_avg_price: null,
        filled_qty: '0',
        group_id: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
        group_role: 'take_profit',
        hwm: null,
        id: 'c4a9f3e8-1b2d-4e6f-8a7c-5d3e2f1b0a96',
        legs: null,
        limit_price: '170',
        notional: null,
        order_class: 'bracket',
        order_type: 'limit',
        position_intent: 'sell_to_close',
        qty: '10',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'sell',
        source: null,
        status: 'held',
        stop_price: null,
        submitted_at: '2026-09-28T14:30:12.402119Z',
        subtag: null,
        symbol: 'AAPL',
        time_in_force: 'gtc',
        trail_percent: null,
        trail_price: null,
        type: 'limit',
        updated_at: '2026-09-28T14:30:12.418372Z',
      },
      {
        asset_class: 'us_equity',
        asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
        canceled_at: null,
        client_order_id: '8a4c1f6e-3b9d-4e2a-b7c5-1f0e9d8a6b34',
        created_at: '2026-09-28T14:30:12.418372Z',
        expired_at: null,
        extended_hours: false,
        failed_at: null,
        filled_at: null,
        filled_avg_price: null,
        filled_qty: '0',
        group_id: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
        group_role: 'stop_loss',
        hwm: null,
        id: 'e2f8b1a6-7c3d-4a5e-9b8f-0d1c6a4e3b72',
        legs: null,
        limit_price: null,
        notional: null,
        order_class: 'bracket',
        order_type: 'stop',
        position_intent: 'sell_to_close',
        qty: '10',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'sell',
        source: null,
        status: 'held',
        stop_price: '140',
        submitted_at: '2026-09-28T14:30:12.402119Z',
        subtag: null,
        symbol: 'AAPL',
        time_in_force: 'gtc',
        trail_percent: null,
        trail_price: null,
        type: 'stop',
        updated_at: '2026-09-28T14:30:12.418372Z',
      },
    ],
    limit_price: '150',
    notional: null,
    order_class: 'bracket',
    order_type: 'limit',
    position_intent: 'buy_to_open',
    qty: '10',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'accepted',
    stop_price: null,
    submitted_at: '2026-09-28T14:30:12.402119Z',
    subtag: null,
    symbol: 'AAPL',
    time_in_force: 'gtc',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2026-09-28T14:30:12.418372Z',
  },
}
export const CryptoOrderResponseExample = {
  value: {
    asset_class: 'crypto',
    asset_id: 'a1733398-6acc-4e92-af24-0d0667f78713',
    canceled_at: null,
    client_order_id: '5b5d3d67-06ad-4ffa-af65-a117d0fc5a59',
    created_at: '2023-12-12T22:36:51.337711497Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    hwm: null,
    id: '38e482f3-79a8-4f75-a057-f07a1ec6a397',
    legs: null,
    limit_price: '2100',
    notional: null,
    order_class: '',
    order_type: 'limit',
    qty: '0.02',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'pending_new',
    stop_price: null,
    submitted_at: '2023-12-12T22:36:51.313261061Z',
    subtag: null,
    symbol: 'ETH/USD',
    time_in_force: 'gtc',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2023-12-12T22:36:51.337754768Z',
  },
}
export const EquityOrderResponseExample = {
  value: {
    asset_class: 'us_equity',
    asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
    canceled_at: null,
    client_order_id: '5680c4bc-9ac1-4a12-a44c-df427ba53032',
    created_at: '2023-12-12T22:31:24.668464435Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    hwm: null,
    id: '7b08df51-c1ac-453c-99f9-323a5f075f0d',
    legs: null,
    limit_price: '150',
    notional: null,
    order_class: '',
    order_type: 'limit',
    qty: '2',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'accepted',
    stop_price: null,
    submitted_at: '2023-12-12T22:31:24.577215743Z',
    subtag: null,
    symbol: 'AAPL',
    time_in_force: 'gtc',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2023-12-12T22:31:24.668464435Z',
  },
}
export const IPOEventAllocationExample = {
  summary: 'Final allocation result for an account (account-scoped event)',
  value: {
    account_id: '6221407b-32b2-3e6b-a7fe-cd79e1b68ba3',
    at: '2026-03-20T00:15:42.318901Z',
    correspondent: 'COR1',
    event_id: '01J9RTPZGHKVB8M3X4F5J7LCQ9',
    offering_reference: 'FI111225',
    payload: {
      allocated_amount: '1764',
      allocated_shares: '42',
      cusip_id: '123456789',
      final_price: '42',
      subject: 'IPO Allocation: Example Corp',
    },
    received_at: '2026-03-20T00:15:42.103572Z',
    verb: 'Allocation',
  },
}
export const IPOEventOfferingExample = {
  summary: 'New IPO offering published',
  value: {
    at: '2026-03-20T12:24:58.807230Z',
    event_id: '01J9RPMV5TKB8WX3M4F1KZ7QH2',
    offering_reference: 'FI111225',
    payload: {
      available_to_order: 'Available',
      max_price: '42',
      min_price: '42',
      name: 'Example Corp',
      source: 'example source',
      ticker_symbol: 'EXMP',
    },
    received_at: '2026-03-20T12:24:58.500000Z',
    verb: 'Offering',
  },
}
export const IPOEventOfferingCancellationExample = {
  summary: 'Offering was cancelled (no payload field)',
  value: {
    at: '2026-03-20T12:24:52.325158Z',
    event_id: '01J9RVB6Y4ZK8M3N7QD2WX1RFP',
    offering_reference: 'FI111225',
    received_at: '2026-03-20T12:24:52.110430Z',
    verb: 'OfferingCancellation',
  },
}
export const IPOEventOfferingUpdateExample = {
  summary: 'Existing offering updated (e.g. price range narrowed)',
  value: {
    at: '2026-03-20T15:42:11.118274Z',
    event_id: '01J9RQ5HNZQK7M3RDVJ8XBPCT1',
    offering_reference: 'FI111225',
    payload: {
      available_to_order: 'Available',
      max_price: '44',
      min_price: '40',
      name: 'Example Corp',
      source: 'example source',
      ticker_symbol: 'EXMP',
    },
    received_at: '2026-03-20T15:42:10.892140Z',
    verb: 'OfferingUpdate',
  },
}
export const IPOEventProspectusExample = {
  summary: 'Prospectus document is now available',
  value: {
    at: '2026-03-19T23:26:46.853262Z',
    event_id: '01J9RSGD8JR2A4K7MZNTPVQ5XW',
    offering_reference: 'FI111225',
    payload: {
      prospectus_url: 'https://example.com/prospectus/example-corp.pdf',
      subject: 'IPO Prospectus: Example Corp',
    },
    received_at: '2026-03-19T23:26:46.612880Z',
    verb: 'Prospectus',
  },
}
export const IPOEventSixtyMinMailExample = {
  summary: '60-minute pricing window opened (no new orders accepted)',
  value: {
    at: '2026-03-19T22:50:11.729329Z',
    event_id: '01J9RT9P3WYH8KCJM2LFQX5ZRD',
    offering_reference: 'FI111225',
    payload: {
      sixty_minute_expiration_time: '2026-03-19T23:50:11.729329Z',
      subject: 'IPO 60 Minute Mail: Example Corp',
    },
    received_at: '2026-03-19T22:50:11.512640Z',
    verb: 'SixtyMinMail',
  },
}
export const IPOOfferingGetExampleExample = {
  summary: 'Single IPO offering',
  value: {
    data: {
      anticipated_shares: 5000000,
      availability: 'available',
      cusip_id: '123456789',
      description: 'Example Corp is a leading provider of example services.',
      ipo_reference: 'FI111225',
      logo_small: 'https://example.com/logos/exmp-small.png',
      max_price: '44',
      max_ticket_size: '100000',
      min_price: '40',
      min_ticket_size: '100',
      name: 'Example Corp',
      no_new_orders: false,
      offering_type: 'IPO',
      prospectus_url: 'https://example.com/prospectus/example-corp.pdf',
      settlement_date: '2026-04-04',
      ticker_symbol: 'EXMP',
      trade_date: '2026-04-02',
      underwriters: ['Goldman Sachs', 'Morgan Stanley'],
      unit_step_size: '1',
    },
  },
}
export const IPOOfferingListExampleExample = {
  summary: 'Page of available IPO offerings',
  value: {
    data: [
      {
        anticipated_shares: 5000000,
        availability: 'available',
        cusip_id: '123456789',
        description: 'Example Corp is a leading provider of example services.',
        ipo_reference: 'FI111225',
        logo_small: 'https://example.com/logos/exmp-small.png',
        max_price: '44',
        max_ticket_size: '100000',
        min_price: '40',
        min_ticket_size: '100',
        name: 'Example Corp',
        no_new_orders: false,
        offering_type: 'IPO',
        prospectus_url: 'https://example.com/prospectus/example-corp.pdf',
        settlement_date: '2026-04-04',
        ticker_symbol: 'EXMP',
        trade_date: '2026-04-02',
        underwriters: ['Goldman Sachs', 'Morgan Stanley'],
        unit_step_size: '1',
      },
    ],
    next_page_token: null,
  },
}
export const IPOOrderResponseExample = {
  value: {
    asset_class: 'ipo',
    asset_id: '9b6c7c1a-9eb2-4d4a-8a3a-1bf4c1d5cbaa',
    canceled_at: null,
    client_order_id: '0b3a90b6-6b5c-4d83-8c0e-9b3eaf4a8d11',
    created_at: '2025-09-15T13:30:42.117344821Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    hwm: null,
    id: '5e2a8f1a-9c10-4d3a-8c64-7f59c1d18c11',
    legs: null,
    limit_price: null,
    notional: '500',
    order_class: '',
    order_type: 'market',
    qty: null,
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'accepted',
    stop_price: null,
    submitted_at: '2025-09-15T13:30:42.094518219Z',
    subtag: null,
    symbol: 'FI111225',
    time_in_force: 'gtc',
    trail_percent: null,
    trail_price: null,
    type: 'market',
    updated_at: '2025-09-15T13:30:42.117344821Z',
  },
}
export const MultilegOptionsOrderResponseExample = {
  value: {
    asset_class: '',
    asset_id: '',
    canceled_at: null,
    client_order_id: '646b1fe6-b212-4f54-94c6-429e7bcdee04',
    created_at: '2024-12-10T16:15:53.677230742Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: '2024-12-10T16:15:53.694Z',
    filled_avg_price: '1.28',
    filled_qty: '1',
    hwm: null,
    id: '83f37e9f-6b1f-49ed-8fc6-3e6af716323f',
    legs: [
      {
        asset_class: 'us_option',
        asset_id: 'f0ea14b2-8a49-4e9b-89d1-894c6e518a76',
        canceled_at: null,
        client_order_id: 'cc8cc104-fe43-476c-b25c-f62650fb73f9',
        created_at: '2024-12-10T16:15:53.677230742Z',
        expired_at: null,
        expires_at: '2024-12-10T21:00:00Z',
        extended_hours: false,
        failed_at: null,
        filled_at: '2024-12-10T16:15:53.694Z',
        filled_avg_price: '0.43',
        filled_qty: '3',
        hwm: null,
        id: 'df4ff24a-c58a-4e37-8b9f-ef32b83a11f2',
        legs: null,
        limit_price: null,
        notional: null,
        order_class: 'mleg',
        order_type: '',
        position_intent: 'buy_to_open',
        qty: '3',
        ratio_qty: '3',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'buy',
        source: null,
        status: 'filled',
        stop_price: null,
        submitted_at: '2024-12-10T16:15:53.684952901Z',
        subtag: null,
        symbol: 'AAPL241213C00250000',
        time_in_force: 'day',
        trail_percent: null,
        trail_price: null,
        type: '',
        updated_at: '2024-12-10T16:15:53.725091158Z',
      },
      {
        asset_class: 'us_option',
        asset_id: 'f89940db-eeb1-46e6-8f9b-bb1f27a0b395',
        canceled_at: null,
        client_order_id: '0bd2d36d-4af2-4dfb-8418-333a5d5026fa',
        created_at: '2024-12-10T16:15:53.677230742Z',
        expired_at: null,
        expires_at: '2024-12-10T21:00:00Z',
        extended_hours: false,
        failed_at: null,
        filled_at: '2024-12-10T16:15:53.694Z',
        filled_avg_price: '0.01',
        filled_qty: '1',
        hwm: null,
        id: 'ecd91110-c34d-4e9d-a7bf-a9c27c40f8b5',
        legs: null,
        limit_price: null,
        notional: null,
        order_class: 'mleg',
        order_type: '',
        position_intent: 'sell_to_open',
        qty: '1',
        ratio_qty: '1',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'sell',
        source: null,
        status: 'filled',
        stop_price: null,
        submitted_at: '2024-12-10T16:15:53.684952901Z',
        subtag: null,
        symbol: 'AAPL241213C00260000',
        time_in_force: 'day',
        trail_percent: null,
        trail_price: null,
        type: '',
        updated_at: '2024-12-10T16:15:53.708983759Z',
      },
    ],
    limit_price: '10',
    notional: null,
    order_class: 'mleg',
    order_type: 'limit',
    qty: '1',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: '',
    source: null,
    status: 'filled',
    stop_price: null,
    submitted_at: '2024-12-10T16:15:53.684952901Z',
    subtag: null,
    symbol: '',
    time_in_force: 'day',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2024-12-10T16:15:53.725139688Z',
  },
}
export const MultilegOptionsWithCommissionOrderResponseExample = {
  summary: 'Multi-leg order with a per-contract commission',
  value: {
    asset_class: '',
    asset_id: '',
    canceled_at: null,
    client_order_id: '9e4a7c21-3b5d-4f8a-a6e2-1d0c9b8f7e65',
    commission: '1.5',
    commission_type: 'qty',
    created_at: '2026-11-12T15:02:11.204518Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    hwm: null,
    id: '1b6f2c8e-4d3a-4f7e-9a51-6c2e8d0b7f34',
    legs: [
      {
        asset_class: 'us_option',
        asset_id: 'f0ea14b2-8a49-4e9b-89d1-894c6e518a76',
        canceled_at: null,
        client_order_id: 'c3f8a1d6-7e2b-4a9c-8d5f-2b1e0c6a9d47',
        created_at: '2026-11-12T15:02:11.204518Z',
        expired_at: null,
        extended_hours: false,
        failed_at: null,
        filled_at: null,
        filled_avg_price: null,
        filled_qty: '0',
        hwm: null,
        id: '5a2d9e7c-8f1b-4c6a-b3e4-0d7f2a9c1e58',
        legs: null,
        limit_price: null,
        notional: null,
        order_class: 'mleg',
        order_type: '',
        position_intent: 'buy_to_open',
        qty: '1',
        ratio_qty: '1',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'buy',
        source: null,
        status: 'accepted',
        stop_price: null,
        submitted_at: '2026-11-12T15:02:11.193402Z',
        subtag: null,
        symbol: 'AAPL250620C00100000',
        time_in_force: 'day',
        trail_percent: null,
        trail_price: null,
        type: '',
        updated_at: '2026-11-12T15:02:11.204518Z',
      },
      {
        asset_class: 'us_option',
        asset_id: 'f89940db-eeb1-46e6-8f9b-bb1f27a0b395',
        canceled_at: null,
        client_order_id: '6d2b9f4e-1a8c-4d7b-9e3f-5c0a8b7d2e16',
        created_at: '2026-11-12T15:02:11.204518Z',
        expired_at: null,
        extended_hours: false,
        failed_at: null,
        filled_at: null,
        filled_avg_price: null,
        filled_qty: '0',
        hwm: null,
        id: '8e1c4b7a-2d9f-4e3c-a5b8-7f6d0e2c1a93',
        legs: null,
        limit_price: null,
        notional: null,
        order_class: 'mleg',
        order_type: '',
        position_intent: 'sell_to_open',
        qty: '1',
        ratio_qty: '1',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'sell',
        source: null,
        status: 'accepted',
        stop_price: null,
        submitted_at: '2026-11-12T15:02:11.193402Z',
        subtag: null,
        symbol: 'AAPL250620C00105000',
        time_in_force: 'day',
        trail_percent: null,
        trail_price: null,
        type: '',
        updated_at: '2026-11-12T15:02:11.204518Z',
      },
    ],
    limit_price: '2.5',
    notional: null,
    order_class: 'mleg',
    order_type: 'limit',
    qty: '1',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: '',
    source: null,
    status: 'accepted',
    stop_price: null,
    submitted_at: '2026-11-12T15:02:11.193402Z',
    subtag: null,
    symbol: '',
    time_in_force: 'day',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2026-11-12T15:02:11.204518Z',
  },
}
export const OptionOrderResponseExample = {
  value: {
    asset_class: 'us_option',
    asset_id: '98359ef7-5124-49f3-85ea-5cf02df6defa',
    canceled_at: null,
    client_order_id: '58cd43a7-029e-457e-b77f-cd4f61f00f2a',
    created_at: '2023-12-12T21:35:49.102449524Z',
    expired_at: null,
    extended_hours: false,
    failed_at: null,
    filled_at: null,
    filled_avg_price: null,
    filled_qty: '0',
    hwm: null,
    id: '30a077fa-96f6-4f20-a052-4b921ee2f243',
    legs: null,
    limit_price: '10',
    notional: null,
    order_class: 'simple',
    order_type: 'limit',
    qty: '2',
    replaced_at: null,
    replaced_by: null,
    replaces: null,
    side: 'buy',
    source: null,
    status: 'pending_new',
    stop_price: null,
    submitted_at: '2023-12-12T21:35:49.056332248Z',
    subtag: null,
    symbol: 'AAPL250620C00100000',
    time_in_force: 'day',
    trail_percent: null,
    trail_price: null,
    type: 'limit',
    updated_at: '2023-12-12T21:35:49.102504673Z',
  },
}
export const RebalancerEventPortfolioStatusChangedExample = {
  summary: 'Portfolio status changed',
  value: {
    at: '2026-10-05T14:30:00.123456Z',
    event_id: '01K6Q6ZJ7M2X3T0E4B9N8RCW5D',
    event_type: 'portfolio.status_changed',
    portfolio: {
      cooldown_days: 7,
      created_at: '2026-09-01T12:00:00Z',
      description: '60/40 with a cash sleeve',
      id: '2d49d00e-ab1c-4014-89d8-70c5f64df2fc',
      name: 'Balanced',
      rebalance_conditions: [
        { percent: '5', sub_type: 'absolute', type: 'drift_band' },
        { day: '15', sub_type: 'monthly', type: 'calendar' },
      ],
      status: 'active',
      updated_at: '2026-10-05T14:30:00.123456Z',
      weights: [
        { percent: '60', symbol: 'SPY', type: 'asset' },
        { percent: '40', symbol: null, type: 'cash' },
      ],
    },
  },
}
export const RebalancerEventRunCreatedExample = {
  summary: 'Portfolio run created',
  value: {
    at: '2026-10-05T14:31:00Z',
    event_id: '01K6Q70B3D8H5S2V9F1G6KTMXE',
    event_type: 'run.created',
    run: {
      account_id: '6221407b-32b2-3e6b-a7fe-cd79e1b68ba3',
      canceled_at: null,
      completed_at: null,
      created_at: '2026-10-05T14:31:00Z',
      id: 'bdc8e56f-cd91-448d-bb46-a4593cde2f95',
      initiated_from: 'system',
      portfolio_id: '2d49d00e-ab1c-4014-89d8-70c5f64df2fc',
      reason: null,
      status: 'QUEUED',
      type: 'full_rebalance',
      updated_at: '2026-10-05T14:31:00Z',
    },
  },
}
export const RebalancerEventRunStatusChangedExample = {
  summary: 'Portfolio run status changed',
  value: {
    at: '2026-10-05T14:33:12Z',
    event_id: '01K6Q74R9W2C7N4J0P3Y5HQZAB',
    event_type: 'run.status_changed',
    run: {
      account_id: '6221407b-32b2-3e6b-a7fe-cd79e1b68ba3',
      canceled_at: null,
      completed_at: '2026-10-05T14:33:12Z',
      created_at: '2026-10-05T14:31:00Z',
      id: 'bdc8e56f-cd91-448d-bb46-a4593cde2f95',
      initiated_from: 'system',
      portfolio_id: '2d49d00e-ab1c-4014-89d8-70c5f64df2fc',
      reason: null,
      status: 'COMPLETED_SUCCESS',
      type: 'full_rebalance',
      updated_at: '2026-10-05T14:33:12Z',
    },
  },
}
export const TradeUpdateEventV2BracketLegNewExample = {
  description:
    "A `new` event for the take-profit leg of a bracket order, sent when the leg is routed after the entry order fills. `legs` is null on stream events, so `group_id` and `group_role` identify the order's group and role.",
  value: [
    {
      account_id: '529248ad-c4cc-4a50-bea4-6bfd2953f83a',
      at: '2026-09-28T14:41:05.287316Z',
      event: 'new',
      event_id: '01K66Z3M4X8Q2R7T9V1W3Y5A6B',
      order: {
        asset_class: 'us_equity',
        asset_id: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
        cancel_requested_at: null,
        canceled_at: null,
        client_order_id: '2d7e9b41-5f3a-4c8e-a1b6-9e0d3c7f2a58',
        created_at: '2026-09-28T14:30:12.418372Z',
        expired_at: null,
        extended_hours: false,
        failed_at: null,
        filled_at: null,
        filled_avg_price: null,
        filled_qty: '0',
        group_id: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
        group_role: 'take_profit',
        hwm: null,
        id: 'c4a9f3e8-1b2d-4e6f-8a7c-5d3e2f1b0a96',
        legs: null,
        limit_price: '170',
        notional: null,
        order_class: 'bracket',
        order_type: 'limit',
        position_intent: 'sell_to_close',
        qty: '10',
        replaced_at: null,
        replaced_by: null,
        replaces: null,
        side: 'sell',
        status: 'new',
        stop_price: null,
        submitted_at: '2026-09-28T14:30:12.402119Z',
        symbol: 'AAPL',
        time_in_force: 'gtc',
        trail_percent: null,
        trail_price: null,
        type: 'limit',
        updated_at: '2026-09-28T14:41:05.263904Z',
      },
      timestamp: '2026-09-28T14:41:05.263904Z',
    },
  ],
}
export const TradeUpdateEventV2MultilegOptionsFillExample = {
  value: {
    account_id: '529248ad-c4cc-4a50-bea4-6bfd2953f83a',
    at: '2025-01-14T16:05:51.872012Z',
    event: 'fill',
    event_id: '01G112NTT0XAXKDZK3AABK68TH',
    legs: [
      {
        execution_id: 'ccf7d1dc-78e1-4eb5-92c6-5c86b2bcca8f',
        order_id: '8d58279f-7dc8-415f-8495-32f394935509',
        price: '0.04',
        qty: '1',
        symbol: 'AAPL250117P00200000',
        timestamp: '2025-01-14T16:05:51.867802561Z',
      },
      {
        execution_id: '06f94555-6db7-4059-a4c4-0b993084ccd0',
        order_id: '8b0e2cff-eace-4e6a-8810-cad42c63df59',
        price: '0.03',
        qty: '1',
        symbol: 'AAPL250117C00250000',
        timestamp: '2025-01-14T16:05:51.867813051Z',
      },
    ],
    order: {
      asset_class: '',
      asset_id: '00000000-0000-0000-0000-000000000000',
      cancel_requested_at: null,
      canceled_at: null,
      client_order_id: '9d2f39de-adae-4dae-a67e-838bf21fb5ae',
      created_at: '2025-01-14T16:05:51.79424769Z',
      expired_at: null,
      extended_hours: false,
      failed_at: null,
      filled_at: '2025-01-14T16:05:51.867813051Z',
      filled_avg_price: '0.07',
      filled_qty: '1',
      hwm: null,
      id: '8af45a94-0b35-4053-ad4e-716c6783fcc9',
      legs: [
        {
          asset_class: 'us_option',
          asset_id: '8d1ba989-d98b-4551-889f-4647c2e86e20',
          cancel_requested_at: null,
          canceled_at: null,
          client_order_id: '9c5ce763-bd6f-41eb-b1b1-ed2c0b99d268',
          created_at: '2025-01-14T16:05:51.79424769Z',
          expired_at: null,
          expires_at: '2025-01-14T21:00:00Z',
          extended_hours: false,
          failed_at: null,
          filled_at: '2025-01-14T16:05:51.867802561Z',
          filled_avg_price: '0.04',
          filled_qty: '1',
          hwm: null,
          id: '8d58279f-7dc8-415f-8495-32f394935509',
          legs: null,
          limit_price: null,
          notional: null,
          order_class: 'mleg',
          order_type: '',
          position_intent: 'buy_to_open',
          qty: '1',
          ratio_qty: '1',
          replaced_at: null,
          replaced_by: null,
          replaces: null,
          side: 'buy',
          status: 'filled',
          stop_price: null,
          submitted_at: '2025-01-14T16:05:51.800245966Z',
          symbol: 'AAPL250117P00200000',
          time_in_force: 'day',
          trail_percent: null,
          trail_price: null,
          type: '',
          updated_at: '2025-01-14T16:05:51.869810922Z',
        },
        {
          asset_class: 'us_option',
          asset_id: 'e9f8c9ba-de7c-4e51-9eef-629f4cb79049',
          cancel_requested_at: null,
          canceled_at: null,
          client_order_id: '9cda9826-8fd5-4c01-8ee1-30c5286e2387',
          created_at: '2025-01-14T16:05:51.79424769Z',
          expired_at: null,
          expires_at: '2025-01-14T21:00:00Z',
          extended_hours: false,
          failed_at: null,
          filled_at: '2025-01-14T16:05:51.867813051Z',
          filled_avg_price: '0.03',
          filled_qty: '1',
          hwm: null,
          id: '8b0e2cff-eace-4e6a-8810-cad42c63df59',
          legs: null,
          limit_price: null,
          notional: null,
          order_class: 'mleg',
          order_type: '',
          position_intent: 'buy_to_open',
          qty: '1',
          ratio_qty: '1',
          replaced_at: null,
          replaced_by: null,
          replaces: null,
          side: 'buy',
          status: 'filled',
          stop_price: null,
          submitted_at: '2025-01-14T16:05:51.802310606Z',
          symbol: 'AAPL250117C00250000',
          time_in_force: 'day',
          trail_percent: null,
          trail_price: null,
          type: '',
          updated_at: '2025-01-14T16:05:51.870879612Z',
        },
      ],
      limit_price: '0.6',
      notional: null,
      order_class: 'mleg',
      order_type: 'limit',
      position_intent: '',
      qty: '1',
      replaced_at: null,
      replaced_by: null,
      replaces: null,
      side: 'buy',
      status: 'filled',
      stop_price: null,
      submitted_at: '2025-01-14T16:05:51.802310606Z',
      symbol: '',
      time_in_force: 'day',
      trail_percent: null,
      trail_price: null,
      type: 'limit',
      updated_at: '2025-01-14T16:05:51.870937762Z',
    },
    position_qtys: { AAPL250117C00250000: '1', AAPL250117P00200000: '1' },
    price: '0.07',
    qty: '1',
    timestamp: '2025-01-14T16:05:51.867813051Z',
  },
}
export const TradeUpdateEventV2NewExample = {
  value: {
    account_id: '529248ad-c4cc-4a50-bea4-6bfd2953f83a',
    at: '2022-04-19T14:12:30.656741Z',
    event: 'new',
    event_id: '01G112NTT0XAXKDZK3AABK68TH',
    execution_id: '7e544af3-3104-4e1a-8cbc-dab2624949ff',
    order: {
      asset_class: 'us_equity',
      asset_id: 'a4778bc8-fad1-47b7-87fe-d5cde10d43f4',
      cancel_requested_at: null,
      canceled_at: null,
      client_order_id: '6d873193-dac6-4f72-8e13-c57853a9339d',
      commission: '1',
      created_at: '2022-04-19T10:12:30.57117938-04:00',
      expired_at: null,
      expires_at: '2022-04-19T21:00:00Z',
      extended_hours: false,
      failed_at: null,
      filled_at: null,
      filled_avg_price: null,
      filled_qty: '0',
      hwm: null,
      id: 'edada91a-8b55-4916-a153-8c7a9817e708',
      legs: null,
      limit_price: '700',
      notional: null,
      order_class: '',
      order_type: 'limit',
      position_intent: 'buy_to_open',
      qty: '4',
      replaced_at: null,
      replaced_by: null,
      replaces: null,
      side: 'buy',
      status: 'new',
      stop_price: null,
      submitted_at: '2022-04-19T10:12:30.403135025-04:00',
      symbol: 'TSLA',
      time_in_force: 'day',
      trail_percent: null,
      trail_price: null,
      type: 'limit',
      updated_at: '2022-04-19T10:12:30.609783218-04:00',
    },
    previous_execution_id: 'aeb60660-412f-4537-8d1f-1101b3fc8f64',
    timestamp: '2022-04-19T14:12:30.602193534Z',
  },
}
export const TravelRuleValidationErrorExample = {
  description: "The request requires the beneficiary's name before the transfer can proceed.",
  summary: 'Missing beneficiary name',
  value: {
    error_code: 'BENEFICIARY_NAME_REQUIRED',
    message: "Please provide the beneficiary's name. Select one of the following options.",
    next_actions: [
      {
        description: "Provide the recipient's first and last name.",
        name: 'supply_beneficiaryName_naturalPerson',
        required_fields: [
          {
            description: "The recipient's first name.",
            field: 'beneficiary_given_name',
            value_type: 'string',
          },
          {
            description: "The recipient's last name.",
            field: 'beneficiary_family_name',
            value_type: 'string',
          },
        ],
        type: 'ONE_OF',
      },
      {
        description: "Provide the entity's legal name.",
        name: 'supply_beneficiaryName_legalEntity',
        required_fields: [
          {
            description: 'The legal name of the receiving entity.',
            field: 'beneficiary_entity_name',
            value_type: 'string',
          },
        ],
        type: 'ONE_OF',
      },
    ],
  },
}
export const RebalancingAccountNotFoundExample = {
  description: 'Check the account ID and try again.',
  summary: 'No account with that ID exists for your correspondent',
  value: { code: 40410000, message: 'account not found' },
}
export const RebalancingAccountNotFoundForIdExample = {
  description:
    'Check the account ID and try again. Message template: account not found for {account_id}',
  summary: 'No account with the ID in the message exists for your correspondent',
  value: { code: 40410000, message: 'account not found for bf2b0f93-f296-4276-a9cf-288586cf4fb7' },
}
export const RebalancingAccountNotFundedExample = {
  description: 'Fund the account and try again.',
  summary: 'The account has no equity to rebalance',
  value: { code: 42210000, message: 'account is not funded' },
}
export const RebalancingActiveRunExistsExample = {
  description: 'Cancel that run or wait until it finishes, then try again.',
  summary: 'The account already has a rebalance run in progress',
  value: {
    code: 40010001,
    message:
      'there is already an active run. Please cancel previous run or wait until the run is completed',
  },
}
export const RebalancingAmountNotDecimalExample = {
  description:
    'Send a numeric amount and try again. Message template: amount must be a decimal: {parse_error} (`invalid value` or `value is empty`)',
  summary: 'The amount is not a valid decimal number',
  value: { code: 40010001, message: 'amount must be a decimal: invalid value' },
}
export const RebalancingAssetNotFoundExample = {
  description:
    'Check the symbol in the message and try again. Message template: could not find asset {symbol}',
  summary: 'A symbol in the weights is not a known asset',
  value: { code: 40010001, message: 'could not find asset ZZZZ' },
}
export const RebalancingAssetNotFractionableExample = {
  description:
    'Choose a fractionable asset and try again. Message template: only assets which are fractionable are allowed. {symbol} is not fractionable',
  summary:
    'The asset named in the message cannot be traded in fractional quantity, so it cannot be used in a portfolio',
  value: {
    code: 40010001,
    message: 'only assets which are fractionable are allowed. BRK.A is not fractionable',
  },
}
export const RebalancingAssetSymbolRequiredExample = {
  description: 'Set the symbol and try again.',
  summary: 'A weight of type asset is missing its symbol',
  value: { code: 40010001, message: 'asset symbol must be specified with type asset' },
}
export const RebalancingCalendarDayNotMmddExample = {
  description:
    'Use that format and try again. Message template: calendar conditions day must be in MM-DD format: {parse_error} (`invalid value` or `value is empty`)',
  summary: 'An annual calendar condition has a day that is not in MM-DD format',
  value: {
    code: 40010001,
    message: 'calendar conditions day must be in MM-DD format: invalid value',
  },
}
export const RebalancingCalendarDayNotNumberExample = {
  description:
    'Use a day from 1 to 31 and try again. Message template: calendar conditions day must be a number: {parse_error} (`invalid value` or `value is empty`)',
  summary: 'A monthly or quarterly calendar condition has a day that is not a number',
  value: { code: 40010001, message: 'calendar conditions day must be a number: invalid value' },
}
export const RebalancingCalendarDayOutOfRangeExample = {
  description: 'Use a day in that range and try again.',
  summary: 'A monthly or quarterly calendar condition has a day outside 1 to 31',
  value: {
    code: 40010001,
    message: 'calendar conditions must have a valid day between 1 and 31 inclusive',
  },
}
export const RebalancingCalendarDayRequiredExample = {
  description: 'Set the day and try again.',
  summary: 'A calendar rebalance condition is missing its day',
  value: { code: 40010001, message: 'calendar conditions must have day specified' },
}
export const RebalancingCalendarSubtypeInvalidExample = {
  description: 'Use `weekly`, `monthly`, `quarterly`, or `annually`.',
  summary: 'A calendar rebalance condition has a missing or unsupported subtype',
  value: {
    code: 40010001,
    message: 'calendar conditions must have sub_type: weekly, monthly, annually, quarterly',
  },
}
export const RebalancingCalendarWeekdayInvalidExample = {
  description: 'Use monday, tuesday, wednesday, thursday, or friday.',
  summary: 'A weekly calendar condition has a day that is not a weekday name',
  value: {
    code: 40010001,
    message: 'calendar conditions must have day: [monday tuesday wednesday thursday friday]',
  },
}
export const RebalancingCashWeightPercentEmptyExample = {
  description:
    'Set a numeric percent and try again. Message template: weights[{index}].percent: value is empty',
  summary: 'A cash weight has an empty percent',
  value: { code: 40010001, message: 'weights[0].percent: value is empty' },
}
export const RebalancingConditionPercentNotDecimalExample = {
  description:
    'Send a numeric percent and try again. Message template: rebalance_conditions[{index}].percent: {parse_error} (`invalid value` or `value is empty`)',
  summary: 'The percent on the rebalance condition named in the message is not a valid decimal',
  value: { code: 40010001, message: 'rebalance_conditions[0].percent: invalid value' },
}
export const RebalancingCooldownDaysInvalidExample = {
  description: 'Set `cooldown_days` to 1 or greater and try again.',
  summary: 'The cooldown is missing or less than one day',
  value: { code: 40010001, message: 'cooldown_days must be greater than 0' },
}
export const RebalancingCorrespondentNotFoundExample = {
  description: 'Check the API key and try again.',
  summary: 'The correspondent for these credentials could not be found',
  value: { code: 40410000, message: 'correspondent not found' },
}
export const RebalancingCryptoAssetExample = {
  description:
    'Remove the symbol named in the message and try again. Message template: crypto assets are not allowed: {symbol}',
  summary: 'Cryptocurrency cannot be used in a portfolio',
  value: { code: 40010001, message: 'crypto assets are not allowed: BTC/USD' },
}
export const RebalancingCryptoPositionExample = {
  description: 'Close those positions and try again.',
  summary: 'The account holds cryptocurrency, so it cannot be subscribed to a portfolio',
  value: {
    code: 40010001,
    message: 'cannot create portfolio subscription when you have active position(s) in crypto',
  },
}
export const RebalancingDiscretionNotAuthorizedExample = {
  description:
    "A missing `trade_marker` means `discretionary`. That requires the correspondent's advisor to be marked discretionary. Send `unsolicited` to create the subscription without that flag.",
  summary: 'Discretionary rebalancing is not allowed for this correspondent',
  value: {
    code: 42210000,
    message: 'discretionary rebalancing is not allowed for this correspondent',
  },
}
export const RebalancingDriftPercentNotDecimalExample = {
  description:
    'Send a numeric percent and try again. Message template: drift_band conditions percent must be a decimal: {parse_error} (`invalid value` or `value is empty`)',
  summary: 'A drift band percent is not a valid decimal number',
  value: {
    code: 40010001,
    message: 'drift_band conditions percent must be a decimal: invalid value',
  },
}
export const RebalancingDriftPercentNotPositiveExample = {
  description: 'Use a percent greater than zero and try again.',
  summary: 'A drift band condition has a negative percent',
  value: { code: 40010001, message: 'drift_band conditions must have positive percent' },
}
export const RebalancingDriftPercentPrecisionExample = {
  description: 'Round it to two decimal places and try again.',
  summary: 'A drift band percent has more than two decimal places',
  value: {
    code: 40010001,
    message: 'drift_band conditions only support percent up to two 2 decimal places',
  },
}
export const RebalancingDriftPercentRequiredExample = {
  description: 'Set the percent and try again.',
  summary: 'A drift band condition is missing its percent',
  value: { code: 40010001, message: 'drift_band conditions must have percent specified' },
}
export const RebalancingDriftSubtypeInvalidExample = {
  description: 'Use `absolute` or `relative`.',
  summary: 'A drift band condition has a missing or unsupported subtype',
  value: {
    code: 40010001,
    message: 'drift_band conditions must have sub_type absolute or relative',
  },
}
export const RebalancingDuplicateAbsoluteDriftExample = {
  description: 'Remove the extra one and try again.',
  summary: 'Only one absolute drift band condition is allowed',
  value: {
    code: 40010001,
    message: 'you can only have one absolute drift_band type rebalance condition',
  },
}
export const RebalancingDuplicateAssetExample = {
  description:
    'The message names the symbol. Include each symbol only once and try again. Message template: duplicate assets are not allowed. {symbol} is duplicated',
  summary: 'The same symbol appears more than once in the weights',
  value: { code: 40010001, message: 'duplicate assets are not allowed. AAPL is duplicated' },
}
export const RebalancingDuplicateCalendarConditionExample = {
  description: 'Remove the extra one and try again.',
  summary: 'Only one calendar rebalance condition is allowed',
  value: { code: 40010001, message: 'you can only have one calendar type rebalance condition' },
}
export const RebalancingDuplicateOnUpdateConditionExample = {
  description: 'Remove the extra `on_portfolio_update` condition and try again.',
  summary: 'Only one on portfolio update condition is allowed',
  value: {
    code: 40010001,
    message: 'you can only have one on_portfolio_update type rebalance condition',
  },
}
export const RebalancingDuplicateRelativeDriftExample = {
  description: 'Remove the extra one and try again.',
  summary: 'Only one relative drift band condition is allowed',
  value: {
    code: 40010001,
    message: 'you can only have one relative drift_band type rebalance condition',
  },
}
export const RebalancingEmptyPortfolioUpdateExample = {
  description:
    'Send at least one of `name`, `description`, `cooldown_days`, `weights`, or `rebalance_conditions`.',
  summary: 'The update did not include any fields to change',
  value: {
    code: 40010001,
    message:
      'update request must contain at least one of the following fields: name, description, cooldown_days, weights, rebalance_conditions',
  },
}
export const RebalancingInsufficientPermissionExample = {
  description: 'Use credentials with the required permission and try again.',
  summary:
    'These credentials are not allowed to call this endpoint, or rebalancing is not enabled for the correspondent',
  value: { code: 40310000, message: 'insufficient permission' },
}
export const RebalancingInternalServerErrorExample = {
  description: 'If it keeps happening, contact support.',
  summary: 'Something went wrong on our side',
  value: { code: 50010000, message: 'internal server error occurred' },
}
export const RebalancingInvalidPortfolioIdExample = {
  description: 'Check `portfolio_id` and try again.',
  summary: 'The portfolio ID in the path is not a valid UUID',
  value: { code: 40010001, message: 'invalid portfolio_id' },
}
export const RebalancingInvalidQueryParameterExample = {
  description:
    'The message names the parameter. Correct it and try again. Message template: invalid {name}',
  summary: 'A query parameter is invalid or was sent more than once',
  value: { code: 40010001, message: 'invalid status' },
}
export const RebalancingInvalidRequestExample = {
  description: 'Retry it. If it keeps happening, contact support.',
  summary: 'A valid client IP address could not be read from the request',
  value: { code: 40010001, message: 'invalid request' },
}
export const RebalancingInvalidRunIdExample = {
  description: 'Check `run_id` and try again.',
  summary: 'The run ID in the path is not a valid UUID',
  value: { code: 40010001, message: 'invalid run_id' },
}
export const RebalancingInvalidSubscriptionIdExample = {
  description: 'Check `subscription_id` and try again.',
  summary: 'The subscription ID in the path is not a valid UUID',
  value: { code: 40010001, message: 'invalid subscription_id' },
}
export const RebalancingInvalidTradeMarkerExample = {
  description:
    'The request is rejected by request validation before the handler runs, so the message is the generic invalid-parameters message. Send `discretionary` or `unsolicited`, or omit the field.',
  summary: 'trade_marker is not discretionary or unsolicited',
  value: { code: 40010001, message: 'request parameters are invalid' },
}
export const RebalancingJitCorrespondentExample = {
  description: 'Contact support if this correspondent needs rebalancing.',
  summary: 'This correspondent uses just-in-time buying power, so rebalancing is not permitted',
  value: { code: 40310000, message: 'rebalancing not permitted for JIT correspondents' },
}
export const RebalancingManualRunWithSubscriptionExample = {
  description: 'Unsubscribe first, or omit the weights and run against the subscription.',
  summary:
    'This account already has a subscription, so a manual run with its own weights cannot be created',
  value: { code: 40010001, message: 'cannot create manual rebalance run with active subscription' },
}
export const RebalancingNestedPortfolioWeightsExample = {
  description: 'Contact support.',
  summary:
    'This portfolio includes a nested portfolio weight, which cannot be updated or deleted through this API',
  value: {
    code: 40010001,
    message:
      'portfolio contains nested portfolio weights and cannot be updated or deleted through this API',
  },
}
export const RebalancingNonUsdAccountExample = {
  description: 'This account uses another currency, so the request was rejected.',
  summary: 'Rebalancing is only available for USD accounts',
  value: { code: 40310000, message: 'rebalancing not permitted for Non-USD accounts' },
}
export const RebalancingOnUpdateDayForbiddenExample = {
  description: 'Remove `day` from the `on_portfolio_update` condition and try again.',
  summary: 'An on portfolio update condition cannot include a day',
  value: { code: 40010001, message: 'on_portfolio_update conditions cannot have day specified' },
}
export const RebalancingOnUpdatePercentForbiddenExample = {
  description: 'Remove `percent` from the `on_portfolio_update` condition and try again.',
  summary: 'An on portfolio update condition cannot include a percent',
  value: {
    code: 40010001,
    message: 'on_portfolio_update conditions cannot have percent specified',
  },
}
export const RebalancingOnUpdateSubtypeForbiddenExample = {
  description: 'Remove `sub_type` from the `on_portfolio_update` condition and try again.',
  summary: 'An on portfolio update condition cannot include a subtype',
  value: {
    code: 40010001,
    message: 'on_portfolio_update conditions cannot have sub_type specified',
  },
}
export const RebalancingOpenOrdersExample = {
  description: 'Wait until those orders finish, then try again.',
  summary: 'The account has open orders, so it cannot be subscribed to a portfolio',
  value: {
    code: 40010001,
    message: 'cannot create portfolio subscription when you have open orders',
  },
}
export const RebalancingPartialLiquidationUnsupportedExample = {
  description: 'Use a supported run type and try again.',
  summary: 'Partial liquidation runs are not supported',
  value: { code: 40010001, message: 'partial_liquidation is currently not supported' },
}
export const RebalancingPatternDayTraderExample = {
  description: 'Subscribe an account that is not a pattern day trader.',
  summary: 'Pattern day trader accounts cannot be subscribed to a portfolio',
  value: { code: 40010001, message: 'cannot subscribe to a portfolio as a pattern day trader' },
}
export const RebalancingPortfolioAlreadyInactiveExample = {
  description: 'The portfolio is already inactive, so no further action is needed.',
  summary: 'The portfolio is already inactive, so there is nothing to delete',
  value: { code: 40010001, message: 'nothing to delete' },
}
export const RebalancingPortfolioHasSubscriptionsExample = {
  description: 'Unsubscribe those accounts first.',
  summary: 'Accounts are still subscribed to this portfolio, so it cannot be deleted',
  value: { code: 40010001, message: 'there are active subscriptions to this portfolio' },
}
export const RebalancingPortfolioNotFoundExample = {
  description: 'Check the portfolio ID and try again.',
  summary: 'No portfolio with this ID exists for your correspondent',
  value: { code: 40410000, message: 'portfolio not found' },
}
export const RebalancingPortfolioUnavailableExample = {
  description: 'Check the portfolio ID and try again.',
  summary: 'The portfolio does not exist, is not active, or does not belong to your correspondent',
  value: { code: 40010001, message: 'the given portfolio does not exist' },
}
export const RebalancingRequestBodyInvalidExample = {
  description: 'Send a JSON body that matches the endpoint and try again.',
  summary: 'The request body is missing, is not valid JSON, or has a value of the wrong type',
  value: { code: 40010000, message: 'request body format is invalid' },
}
export const RebalancingRunCannotBeCanceledExample = {
  description: 'Only a run in `QUEUED` or `IN_PROGRESS` can be canceled.',
  summary: 'This run cannot be canceled because it is not queued or in progress',
  value: { code: 42210000, message: 'run cannot be canceled' },
}
export const RebalancingRunNotFoundExample = {
  description: 'Check the run ID and try again.',
  summary: 'No rebalance run with this ID exists for your correspondent',
  value: { code: 40410000, message: 'rebalance run not found' },
}
export const RebalancingSchemaValidationFailedExample = {
  description: 'Check the body against the endpoint and try again.',
  summary: 'The JSON body is missing a required field or uses a value that is not allowed',
  value: { code: 40010001, message: 'request parameters are invalid' },
}
export const RebalancingSubscriptionAlreadyExistsExample = {
  description: 'An account can have only one. Unsubscribe it before creating another.',
  summary: 'The account already has a subscription',
  value: { code: 42210000, message: 'an account can only have one active subscription' },
}
export const RebalancingSubscriptionNotFoundExample = {
  description: 'Check the subscription ID and try again.',
  summary: 'No subscription with this ID exists for your correspondent',
  value: { code: 40410000, message: 'subscription not found' },
}
export const RebalancingSubscriptionNothingToDeleteExample = {
  description: 'Check the subscription ID.',
  summary:
    'No subscription with this ID exists for your correspondent, so there is nothing to delete',
  value: { code: 42210000, message: 'nothing to delete' },
}
export const RebalancingSubscriptionRequiredExample = {
  description: 'Subscribe the account, or send weights for a one-off run.',
  summary: 'This account is not subscribed to a portfolio, and the request did not include weights',
  value: { code: 40410000, message: 'no subscription for account' },
}
export const RebalancingUnauthorizedExample = {
  description: 'Send a valid API key ID and secret, or a Broker Dashboard session, and try again.',
  summary: 'The request is not authenticated',
  value: { code: 40110000, message: 'request is not authorized' },
}
export const RebalancingUnexpectedErrorExample = {
  description: 'If it keeps happening, contact support.',
  summary: 'Something went wrong on our side while handling the request',
  value: { error: 'Internal Server Error', message: 'An unexpected error occurred' },
}
export const RebalancingUnsupportedMediaTypeExample = {
  description: 'Set Content-Type to application/json and send the body again.',
  summary: 'The Content-Type header is not application/json',
  value: { code: 41510000, message: 'unsupported media type' },
}
export const RebalancingWeightPercentNotDecimalExample = {
  description:
    'Send a numeric percent and try again. Message template: percent must be a decimal: {parse_error} (`invalid value` or `value is empty`)',
  summary: 'A weight percent is not a valid decimal number',
  value: { code: 40010001, message: 'percent must be a decimal: invalid value' },
}
export const RebalancingWeightPercentNotPositiveExample = {
  description: 'Increase it and try again.',
  summary: 'A weight percent must be greater than zero',
  value: { code: 40010001, message: 'percent must be greater than zero' },
}
export const RebalancingWeightsMustSumTo100Example = {
  description:
    'The message includes the current total. Adjust the weights and try again. Message template: portfolio weights must add up to 100. Total is currently: {total}',
  summary: 'The weight percents must add up to exactly 100',
  value: {
    code: 40010001,
    message: 'portfolio weights must add up to 100. Total is currently: 90',
  },
}
