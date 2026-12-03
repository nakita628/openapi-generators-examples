import { t } from 'elysia'

export const ACHRelationshipSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid' }),
    account_owner_name: t.String({ minLength: 1, description: 'Name of the account owner' }),
    bank_account_number: t.Optional(t.String({ minLength: 1 })),
    bank_account_type: t.Optional(
      t.UnionEnum(['CHECKING', 'SAVINGS'], {
        description: 'Must be CHECKING or SAVINGS',
        default: undefined,
      }),
    ),
    bank_routing_number: t.Optional(t.String({ minLength: 1 })),
    created_at: t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description: 'Format: 2020-01-01T01:01:01Z',
    }),
    id: t.String({ format: 'uuid', example: '61e69015-8549-4bfd-b9c3-01e75843f47d' }),
    nickname: t.Optional(t.String({ minLength: 1 })),
    status: t.UnionEnum(['QUEUED', 'APPROVED', 'REJECTED', 'PENDING', 'CANCEL_REQUESTED'], {
      default: undefined,
    }),
    updated_at: t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description: 'Format: 2020-01-01T01:01:01Z',
    }),
  },
  { title: 'ACHRelationship' },
)

export const APRTierDetailsSchema = t.Object(
  {
    as_of: t.Optional(
      t.Date({
        example: '2024-09-27',
        description:
          'The date on which the total balance was recorded, at the end of the day. YYYY-MM-DD format.\n',
      }),
    ),
    total_accounts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 42,
        description: 'The total number of accounts assigned this APR tier.',
      }),
    ),
    total_balance: t.Optional(
      t.String({
        example: '10485.76',
        description: 'The total balance of funds in this APR tier.',
      }),
    ),
  },
  { description: 'Additional details of the APR tier\n' },
)

export const APRTierSchema = t.Object({
  account_rate_bps: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 450,
      description: 'The annualized account interest rate, in basis points.',
    }),
  ),
  correspondent_rate_bps: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 25,
      description: 'The annualized correspondent fee rate, in basis points.',
    }),
  ),
  created_at: t.Optional(
    t.Date({
      example: '2024-09-16T20:06:32.207729Z',
      description: 'The timestamp the APR tier was created, in RFC 3339 format.',
    }),
  ),
  currency: t.Optional(t.String({ example: 'USD', description: 'The currency of the APR tier' })),
  details: t.Optional(APRTierDetailsSchema),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '150df7eb-31e7-46b3-8848-a54ca21ff3bc',
      description: 'The unique identifier of the APR tier',
    }),
  ),
  is_default: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Whether this is the default APR tier for its currency. Each currency has at most one default tier. When true, an account that signs the required Alpaca Customer Agreement revision without providing cash_interest may be automatically enrolled in this tier. Do not rely on a default tier for enrollment; always set apr_tier_name explicitly via Create Account or Update Account.\n',
    }),
  ),
  name: t.Optional(t.String({ example: 'gold', description: 'The unique name of the APR tier' })),
  updated_at: t.Optional(
    t.Date({
      example: '2024-09-16T20:06:32.207729Z',
      description: 'The timestamp of the last update to the APR tier, in RFC 3339 format.',
    }),
  ),
})

export const CommonNTAActivityV2Schema = t.Object(
  {
    group_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Optional group ID which can help grouping together related activities',
      }),
    ),
    system_date: t.Date({ description: 'The date when the activity was booked' }),
  },
  { description: 'Shared fields for non-trade (NTA) activity records.' },
)

export const CommonAcatActivityV2Schema = t.Object({
  external_id: t.String({ description: 'The ID that DTCC assigned to this transfer' }),
  hold_date: t.Optional(t.Date({ description: 'Hold date when the transfers settle' })),
  request_id: t.String({ format: 'uuid', description: 'The ID for original ACATS request' }),
})

export const AcatcActivityV2Schema = t.Intersect(
  [CommonNTAActivityV2Schema, CommonAcatActivityV2Schema],
  { description: 'Automated customer account transfer service (cash)' },
)

export const AcatsAccountTypeSchema = t.UnionEnum(
  [
    'AGENCY',
    'BANK_CUSTODY',
    'BENEFICIARY',
    'BENEFICIARY_ROTH_IRA',
    'CORPORATE',
    'CO_TRUSTEE',
    'COVERDELL_IRA',
    'CUSTODIAN_UGMA',
    'DIRECT_ROLLOVER',
    'ESTATE',
    'HSA',
    'IRA',
    'JOINT',
    'MEDICAL_SAVINGS_ACCOUNT',
    'OTHER',
    'QUALIFIED_OR_PROFIT_SHARING_OR_PENSION',
    'ROTH_401K',
    'ROTH_IRA',
    'ROTH_SEP',
    'ROTH_SIMPLE',
    'ROTH_SOLO_401K',
    'SARSEP',
    'SEP_IRA',
    'SIMPLE_IRA',
    'SINGLE',
    'SOLO_401K',
    'TRUST',
    'TYPE_401K',
    'TYPE_403B',
    'TYPE_457_PLAN',
    'TYPE_529_PLAN',
  ],
  { description: 'Account type, as represented by DTCC', default: undefined },
)

export const AcatsActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    CommonAcatActivityV2Schema,
    t.Object({
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Automated customer account transfer service (stock)' },
)

export const AcatsPositionSchema = t.UnionEnum(['LONG', 'SHORT', 'CREDIT', 'DEBIT'], {
  description:
    'Position type. `LONG` and `SHORT` apply to security positions; `CREDIT` and `DEBIT` apply to cash positions.',
  default: undefined,
})

export const AcatsAssetSchema = t.Object(
  {
    amount: t.Optional(
      t.String({
        description: 'Positive number indicating the market value of the assets being transferred',
      }),
    ),
    asset_class: t.UnionEnum(['EQUITY', 'CASH', 'OPTION', 'OTHER'], {
      description: 'Asset type',
      default: undefined,
    }),
    asset_description: t.String({
      description: "Description, usually from DTCC's Security Master File",
    }),
    currency_code: t.Optional(
      t.String({ description: 'ISO currency code in which amount is denominated' }),
    ),
    cusip: t.Optional(
      t.String({
        description:
          'CUSIP security identifier for the asset. Only returned when a CUSIP was provided for this asset at the time the transfer was initiated, in which case it is returned alongside `symbol`.',
      }),
    ),
    isin: t.Optional(
      t.String({
        description:
          '**Deprecation notice:**\nUse `symbol` or `cusip` instead. Returned with all assets only for backward compatibility while consumers migrate.\n\nSince: 2026-08-04\nSunset: 2027-02-04\n\n---\n\nISIN for the asset.',
        deprecated: true,
      }),
    ),
    position: AcatsPositionSchema,
    qty: t.Optional(
      t.String({
        description: 'Positive number indicating how many shares or units are being transferred',
      }),
    ),
    rejection_message: t.Optional(
      t.String({
        description: 'Human readable reason for why an asset is considered ineligible for transfer',
      }),
    ),
    status: t.UnionEnum(
      ['NOT_VALIDATED', 'REQUESTED', 'DELETED', 'SETTLED', 'REVERSED', 'INTERFACE_REJECTED'],
      { description: 'Status', default: undefined },
    ),
    symbol: t.Optional(
      t.String({
        description:
          'Symbol identifier for the asset. Always returned when a symbol is known for the asset, including when the transfer was initiated with a CUSIP.',
      }),
    ),
  },
  {
    example: {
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
    description: 'An asset included in an ACATS transfer.',
  },
)

export const AcatsCashBalanceSchema = t.Object(
  {
    amount: t.Optional(
      t.String({
        description:
          'Amount of cash to be transferred. Can be positive or negative. Use `transfer_all` to transfer the entire balance instead of specifying an amount -- `amount` and `transfer_all: true` are mutually exclusive, and sending both is rejected with HTTP 400.',
      }),
    ),
    currency: t.Literal('USD', {
      description:
        'Currency of the cash balance. Only `USD` is currently supported; any other value is rejected with HTTP 400. Each currency may appear at most once in the `cash` array.',
    }),
    transfer_all: t.Optional(
      t.Boolean({
        description:
          'Set to true to transfer the entire balance of this currency. Must not be combined with `amount`. Setting it to `false` without an `amount` is rejected with HTTP 400.',
      }),
    ),
  },
  { example: { amount: '10000', currency: 'USD' }, description: 'Cash balance' },
)

export const AcatsContraAccountDetailsSchema = t.Object(
  {
    account_number: t.String({ description: 'Account number at the contra broker' }),
    broker_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description:
          'Name of the contra broker (non-functional, used for auditability and display purposes)',
      }),
    ),
    broker_number: t.String({ description: 'Clearing number of the contra broker' }),
    customer_name: t.String({ description: 'Name on the account at the contra broker' }),
    customer_tax_id: t.String({ description: 'Tax ID on the account at the contra broker' }),
  },
  {
    example: {
      account_number: '12345678A',
      broker_number: '1234',
      customer_name: 'John Smith',
      customer_tax_id: '911923333',
    },
    description: 'Contra account details',
  },
)

export const AcatsContraBrokerTypeSchema = t.UnionEnum(['BANK', 'BROKER'], {
  description: 'ACATS participant type',
  default: undefined,
})

export const AcatsContraBrokerSchema = t.Object(
  {
    name: t.String({ description: 'Participant name' }),
    number: t.String({ description: 'DTCC account number' }),
    type: AcatsContraBrokerTypeSchema,
  },
  {
    description:
      'A contra broker or bank participating in ACATS, identified by its DTCC account number.',
  },
)

export const AcatsDtccStatusSchema = t.UnionEnum(
  [
    'REQUEST',
    'REQUEST_ADJUST',
    'REQUEST_ADJUST_PAST',
    'REQUEST_PAST',
    'REQUEST_REJECT',
    'REVIEW',
    'REVIEW_ADJUST_DELIVERER',
    'REVIEW_ERROR',
    'REVIEW_ACCELERATE',
    'REVIEW_ADJUST_RECEIVER_ACCELERATE',
    'SETTLE_PREP',
    'SETTLE_CLOSE',
    'CLOSE_PURGE',
    'REQUEST_PTR',
    'MEMO_PURGE_PARTIAL_TRANSFER_REQUEST_RECEIVER',
    'REJECT',
    'SYSTEM_REJECTED',
  ],
  { description: 'Transfer status as tracked by DTCC', default: undefined },
)

export const AcatsDtccTransferTypeSchema = t.UnionEnum(
  ['FUL', 'FRV', 'MFC', 'PTD', 'PTR', 'RCL', 'RCR', 'PTF'],
  { description: 'ACATS transfer type', default: undefined },
)

export const AcatsEquitySchema = t.Union([t.Unknown(), t.Unknown()], {
  example: { position: 'LONG', qty: '2', symbol: 'AAPL' },
  description:
    'Equity asset requested in a partial transfer. Identify the security with either `cusip` or `symbol` -- provide one, not both. Prefer `cusip` when you have it: it is a stable, unambiguous identifier. Use `symbol` only when a CUSIP is not available, as ticker symbols can change or be reused over time.',
})

export const AcatsErrorSchema = t.Object(
  { message: t.String() },
  {
    example: { message: 'contra broker number is required' },
    description: 'Body for responses with HTTP status codes indicating an error',
  },
)

export const AcatsSecuritiesSchema = t.Object(
  { equities: t.Optional(t.Array(AcatsEquitySchema)) },
  { description: 'List of securities to transfer' },
)

export const AcatsInitiateTransferTypeSchema = t.UnionEnum(['FULL', 'PARTIAL'], {
  description: 'Transfer type',
  default: undefined,
})

export const FullTransferSchema = t.Intersect(
  [
    t.Object({ type: t.Literal('FULL') }),
    t.Not(t.Object({ cash: t.Array(t.Unknown(), { minItems: 1 }) })),
    t.Not(t.Object({ securities: t.Object({ equities: t.Array(t.Unknown(), { minItems: 1 }) }) })),
  ],
  {
    title: 'Full transfer',
    description:
      'Transfers the entire account. `cash` and `securities.equities`, if sent, must be empty.',
  },
)

export const PartialTransferSchema = t.Object(
  {
    cash: t.Optional(t.Array(AcatsCashBalanceSchema, { description: 'Cash amounts to transfer.' })),
    securities: t.Optional(AcatsSecuritiesSchema),
    type: t.Literal('PARTIAL'),
  },
  {
    title: 'Partial transfer',
    description:
      'Transfers selected assets. Must carry a non-empty `cash` array, a non-empty `securities.equities` array, or both.',
  },
)

export const AcatsInitiateTransferDetailsSchema = t.Union(
  [FullTransferSchema, PartialTransferSchema],
  {
    example: {
      cash: [{ amount: '10000', currency: 'USD' }],
      securities: {
        equities: [
          { cusip: '037833100', position: 'LONG', qty: '2' },
          { cusip: '78462F103', position: 'SHORT' },
        ],
      },
      type: 'PARTIAL',
    },
    description:
      'Transfer details. The two transfer types are mutually exclusive in what they accept:\n- `FULL`: do not include a non-empty `cash` or `securities.equities` array (the entire account will be transferred). Including either non-empty is rejected with HTTP 400.\n- `PARTIAL`: specify which assets to transfer using the `cash` and/or `securities` objects. At least one of the two must be present and non-empty, otherwise the request is rejected with HTTP 400.\n',
  },
)

export const AcatsInitiateTransferRequestSchema = t.Object(
  {
    contra_account_details: AcatsContraAccountDetailsSchema,
    ip_address: t.String({
      example: '203.0.113.42',
      description: 'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
    }),
    signed_at: t.Date({
      example: '2026-04-29T13:00:00Z',
      description:
        'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
    }),
    transfer_details: AcatsInitiateTransferDetailsSchema,
    validate_account_number: t.Optional(
      t.Boolean({
        description:
          "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
        default: false,
      }),
    ),
  },
  {
    example: {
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
    description: 'Request body for initiating an incoming ACATS transfer.',
  },
)

export const AcatsInitiateTransferResponseSchema = t.Object(
  {
    acats_id: t.String({
      example: '2c827687-ddd3-4ad9-bee8-0a3cdad35301',
      description: 'The ID of the ACATS transfer that was just initiated',
    }),
  },
  { description: 'Response returned when an ACATS transfer has been accepted for processing.' },
)

export const AcatsListAssetsResponseSchema = t.Array(AcatsAssetSchema, {
  example: [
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
  description: 'The list of assets associated with an ACATS transfer.',
})

export const AcatsListContraBrokersResponseSchema = t.Object(
  { brokers: t.Optional(t.Array(AcatsContraBrokerSchema)) },
  {
    example: {
      brokers: [
        { name: 'Example Brokerage Inc.', number: '0001', type: 'BROKER' },
        { name: 'Example Bank, N.A.', number: '0002', type: 'BANK' },
      ],
    },
    description: 'Response containing the list of valid ACATS contra brokers.',
  },
)

export const AcatsPageTokenSchema = t.String({
  example: 'eyJjcmVhdGVkX2F0IjoiMjAyNi0wNC0yOFQxNDozMDowMFoiLCJpZCI6IjAxQUJDIn0=',
  description:
    'Page token, pass it back unchanged in the `page_token` query parameter to fetch the next or previous page.',
})

export const AcatsTimestampSchema = t.Date({
  example: '2026-01-01T00:00:00Z',
  description: 'Timestamp in RFC-3339 format with microsecond precision',
})

export const AcatsTransferDirectionSchema = t.UnionEnum(['INCOMING', 'OUTGOING'], {
  description: 'Transfer direction',
  default: undefined,
})

export const AcatsRejectionDetailsSchema = t.Object(
  {
    rejection_message: t.Optional(
      t.String({ description: 'Human readable message regarding the reason for the rejection' }),
    ),
    rejection_reason: t.Optional(
      t.UnionEnum(
        [
          'SS_TAX_ID_MISMATCH',
          'ACCOUNT_TITLE_MISMATCH',
          'DOCUMENTATION_NEEDED',
          'ACCOUNT_FLAT',
          'INVALID_ACCOUNT_NUMBER',
          'DUPLICATE',
          'ACCOUNT_IN_DISTRIBUTION_OR_TRANSFER',
          'CLIENT_RESCINDED',
          'MISSING_AUTHORIZATION_SIGNATURE',
          'ACCOUNT_VIOLATES_CREDIT_POLICY_OF_RECEIVING_FIRM',
          'UNRECOGNIZED_FOR_RESIDUAL_CREDIT_BALANCE',
          'PARTIAL_TRANSFER_DELIVERER_INITIATED_REJECT',
          'FAIL_REVERSAL_REJECT',
          'RECLAIM_REJECT',
          'MUTUAL_FUND_CLEANUP',
          'SYSTEM_REJECTED',
          'INVALID_PARTICIPANT',
          'ASSOCIATED_RECORD_NOT_PRESENT_OR_INVALID',
          'MISSED_CUTOFF',
        ],
        { description: 'Rejection reason, as returned by DTCC', default: undefined },
      ),
    ),
  },
  { description: 'Why the transfer was rejected, only present on transfers in rejected status' },
)

export const AcatsTransferStatusSchema = t.UnionEnum(
  ['PENDING', 'IN_PROGRESS', 'REJECTED', 'SETTLED'],
  { description: 'Transfer status as tracked by Alpaca', default: undefined },
)

export const AcatsStatusDetailsSchema = t.Object(
  {
    dtcc_status: t.Optional(AcatsDtccStatusSchema),
    transfer_status: t.Optional(AcatsTransferStatusSchema),
  },
  { description: 'Status details' },
)

export const AcatsTransferSchema = t.Object(
  {
    acats_id: t.String({ format: 'uuid', description: 'The ID of the ACATS transfer' }),
    account_id: t.String({
      format: 'uuid',
      description: 'Account ID associated with the ACATS transfer',
    }),
    account_name: t.Optional(
      t.String({ description: 'Name on the Alpaca account associated with the transfer' }),
    ),
    account_number: t.String({ description: 'Account number at Alpaca' }),
    account_type: t.Optional(AcatsAccountTypeSchema),
    contra_account_number: t.String({ description: 'Account number at the contra broker' }),
    contra_broker_name: t.Optional(t.String({ description: 'Name of the contra broker' })),
    contra_broker_number: t.String({ description: 'DTCC account number for the contra broker' }),
    contra_broker_type: t.Optional(AcatsContraBrokerTypeSchema),
    created_at: AcatsTimestampSchema,
    direction: AcatsTransferDirectionSchema,
    ip_address: t.Optional(
      t.String({ description: "User's IP address (IPv4 or IPv6) at time of submission" }),
    ),
    original_transfer_identifier: t.Optional(
      t.String({ description: 'DTCC transfer identifier for a previous, related transfer' }),
    ),
    rejection_details: t.Optional(AcatsRejectionDetailsSchema),
    settlement_date: t.Optional(AcatsTimestampSchema),
    status: AcatsStatusDetailsSchema,
    total_transfer_value: t.Optional(
      t.String({
        description:
          'Total transfer value is the sum of the market value of all assets and securities in an ACAT at the time of settlement, plus any cash balance.',
      }),
    ),
    transfer_identifier: t.Optional(
      t.String({ description: 'DTCC transfer identifier, also known as the control number' }),
    ),
    transfer_type: AcatsDtccTransferTypeSchema,
  },
  {
    example: {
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
    description: 'An ACATS transfer and its current status.',
  },
)

export const AcatsListTransfersResponseSchema = t.Object(
  {
    page_token_next: t.Optional(AcatsPageTokenSchema),
    page_token_previous: t.Optional(AcatsPageTokenSchema),
    pending_transfers: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 37,
        description: 'The count of ACATS transfers pending review',
      }),
    ),
    transfers: t.Array(AcatsTransferSchema),
  },
  {
    example: {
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
    description: 'A page of ACATS transfers, with optional pagination tokens.',
  },
)

export const AcatsSortDirectionSchema = t.UnionEnum(['ASC', 'DESC'], {
  description: 'Sort direction for list results.',
  default: 'DESC',
})

export const AccountTypeSchema = t.UnionEnum(
  [
    'trading',
    'custodial',
    'donor_advised',
    'ira',
    'trust',
    'omnibus_non_disclosed',
    'omnibus_sub',
    'hsa',
    'joint',
  ],
  {
    example: 'trading',
    title: 'AccountType',
    description: 'The account type returned for the account.',
    default: undefined,
  },
)

export const AgreementTypeSchema = t.UnionEnum(
  [
    'margin_agreement',
    'account_agreement',
    'customer_agreement',
    'crypto_agreement',
    'options_agreement',
    'custodian_customer_agreement',
    'trusted_contact_consent',
    'master_securities_lending_agreement',
    'certifications_and_resolutions_statement',
    'joint_account_agreement',
    'foreign_markets_addendum',
  ],
  {
    example: 'customer_agreement',
    title: 'AgreementType',
    description: 'The type of agreement the customer signed.',
    default: undefined,
  },
)

export const AgreementSchema = t.Object({
  agreement: AgreementTypeSchema,
  ip_address: t.String({
    format: 'ipv4',
    example: '185.13.21.99',
    description: 'The ip_address the signed agreements were sent from by the user.',
  }),
  revision: t.Optional(
    t.String({
      description:
        'The agreement revision.\nThe format is XX.YYYY.MM where XX is an incrementing revision number, YYYY is the year and MM is the month.\nIf the revision is not specified in a POST or PATCH request, the active revision will be used, which will align with the [Alpaca Documents Library](https://alpaca.markets/disclosures).\n',
    }),
  ),
  signed_at: t.Date({
    example: '2019-09-11T18:09:33Z',
    description: 'The timestamp the agreement was signed.',
  }),
})

export const AccountCashInterestProgramSchema = t.Object({
  apr_tier_name: t.Optional(
    t.String({
      example: 'gold',
      description: 'The unique name of the APR tier for a specific program',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['ACTIVE', 'INACTIVE', 'PENDING_CHANGE'], {
      example: 'ACTIVE',
      description:
        'The status of the account within a cash interest program. One of:\n- **ACTIVE**\nThe account is enrolled and eligible for idle cash to be swept at the end of day (EOD).\n- **INACTIVE**\nThe account is not enrolled due to it either not being eligible (e.g. the updated Alpaca Customer Agreement has not been signed), an APR tier needs to be assigned, or they have been unenrolled.\n- **PENDING_CHANGE**\nAn enrollment, APR Tier change, or unenrollment is in progress\n',
      default: undefined,
    }),
  ),
})

export const AccountCashInterestResponseSchema = t.Object(
  { USD: t.Optional(AccountCashInterestProgramSchema) },
  { description: "The configuration and status of the account's USD cash interest program\n" },
)

export const StreetAddressSchema = t.String({ example: '20 N San Mateo Dr' })

export const ContactSchema = t.Object(
  {
    city: t.String({ example: 'San Mateo' }),
    country: t.Optional(
      t.String({
        example: 'USA',
        description:
          'country code in ISO 3166-1 alpha-3 format, representing the country the person/entity resides in.',
      }),
    ),
    email_address: t.String({ format: 'email', example: 'john.doe@example.com' }),
    phone_number: t.Optional(
      t.Union([
        t.String({
          example: '+15556667788',
          description: 'Phone number should include the country code, format: "+15555555555"',
        }),
        t.Null(),
      ]),
    ),
    postal_code: t.Optional(t.String({ example: '94401' })),
    state: t.Optional(
      t.String({
        example: 'CA',
        description:
          "Required if the country or country_of_tax_residence (in the identity model below) is 'USA'.",
      }),
    ),
    street_address: t.Array(StreetAddressSchema, {
      description:
        "The user's street address. If multiple lines in address, pass in as additional array elements. Maximum of 3 objects in array",
    }),
    unit: t.Optional(t.String({ description: 'The specific apartment number if applicable' })),
  },
  { description: 'Contact is the model for the account owner contact information.\n' },
)

export const AccountStatusSchema = t.UnionEnum(
  [
    'INACTIVE',
    'PAPER_ONLY',
    'ONBOARDING',
    'SUBMITTED',
    'SUBMISSION_FAILED',
    'ACTION_REQUIRED',
    'ACCOUNT_UPDATED',
    'APPROVAL_PENDING',
    'APPROVED',
    'REJECTED',
    'ACTIVE',
    'ACCOUNT_CLOSED',
  ],
  {
    example: 'ACTIVE',
    description:
      'Designates the current status of this account\n\nPossible Values:\n- **INACTIVE**\nAccount not set to trade given asset.\n- **PAPER_ONLY**\nThe account is limited to paper trading.\n- **ONBOARDING**\nAn application is expected for this user, but has not been submitted yet.\n- **SUBMITTED**\nThe application has been submitted and is being processed.\n- **SUBMISSION_FAILED**\nUsed to display if failure on submission\n- **ACTION_REQUIRED**\nThe application requires manual action.\n- **ACCOUNT_UPDATED**\nUsed to display when Account has been modified by user\n- **APPROVAL_PENDING**\nInitial value. The application approval process is in progress.\n- **APPROVED**\nThe account application has been approved, and waiting to be ACTIVE\n- **REJECTED**\nThe account application is rejected for some reason\n- **ACTIVE**\nThe account is fully active. Trading and funding are processed under this status.\n- **ACCOUNT_CLOSED**\nThe account is closed.\n',
    default: undefined,
  },
)

export const CurrencySchema = t.String({
  example: 'USD',
  title: 'Currency',
  description:
    '"USD" // US Dollar\n"JPY" // Japanese Yen\n"EUR" // Euro\n"CAD" // Canadian Dollar\n"GBP" // British Pound Sterling\n"CHF" // Swiss Franc\n"TRY" // Turkish Lira\n"AUD" // Australian Dollar\n"CZK" // Czech Koruna\n"SEK" // Swedish Krona\n"DKK" // Danish Krone\n"SGD" // Singapore Dollar\n"HKD" // Hong Kong Dollar\n"HUF" // Hungarian Forint\n"NZD" // New Zealand Dollar\n"NOK" // Norwegian Krone\n"PLN" // Poland Złoty',
})

export const DisclosureContextAnnotationSchema = t.Object(
  {
    company_city: t.Optional(
      t.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    company_compliance_email: t.Optional(
      t.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    company_country: t.Optional(
      t.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    company_name: t.Optional(
      t.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    company_state: t.Optional(
      t.String({ description: 'Required if and only if `company_country` is `USA`.' }),
    ),
    company_street_address: t.Optional(
      t.String({ description: 'Required for FINRA affiliations and controlled firms.' }),
    ),
    context_type: t.UnionEnum(['CONTROLLED_FIRM', 'IMMEDIATE_FAMILY_EXPOSED', 'AFFILIATE_FIRM'], {
      description:
        'Specifies the type of disclosure annotation. Valid types are FINRA affiliations, for users affiliated with or employed by a FINRA member firm, a Stock Exchange Member, FINRA, Registered Investment Advisor, or a Municipal Securities Broker/Dealer; Company control relationships, for senior executives, and 10% or greater shareholders, of a publicly traded company; and immediate family members of politically exposed individuals.',
      default: undefined,
    }),
    family_name: t.Optional(
      t.String({
        description: 'Required for immediate family members of politically exposed persons.',
      }),
    ),
    given_name: t.Optional(
      t.String({
        description: 'Required for immediate family members of politically exposed persons.',
      }),
    ),
  },
  { title: 'DisclosureContextAnnotation' },
)

export const DisclosuresSchema = t.Object(
  {
    context: t.Optional(
      t.Union([
        t.Array(DisclosureContextAnnotationSchema, {
          description:
            'Array of annotations describing the rationale for marking `is_control_person`, `is_affiliated_exchange_or_finra`, and/or `immediate_family_exposed` as true',
        }),
        t.Null(),
      ]),
    ),
    employer_address: t.Optional(
      t.String({ description: "The employer's address if the user is employed." }),
    ),
    employer_name: t.Optional(
      t.String({ description: 'The name of the employer if the user is employed.' }),
    ),
    employment_position: t.Optional(
      t.String({ description: "The user's position if they are employed." }),
    ),
    employment_sector: t.Optional(
      t.UnionEnum(
        [
          'agriculture',
          'business_management',
          'computers_and_it',
          'construction',
          'education',
          'finance',
          'government',
          'healthcare',
          'hospitality',
          'manufacturing',
          'marketing',
          'media',
          'other',
          'science',
          'self_employed',
          'transportation',
          'not_employed',
        ],
        {
          description:
            'The industry sector of employment.\nIf the `employment_status` is `unemployed` or `student`, set this property to `not_employed`.\nIf the `employment_status` is `retired`, set this to `self_employed`.\n',
          default: undefined,
        },
      ),
    ),
    employment_status: t.Optional(
      t.UnionEnum(['unemployed', 'employed', 'student', 'retired'], {
        description: 'One of the following: `employed`, `unemployed`, `retired`, or `student`.',
        default: undefined,
      }),
    ),
    immediate_family_exposed: t.Boolean({
      description:
        "If your user's immediate family member (sibling, husband/wife, child, parent) is either politically exposed or holds a control position.",
    }),
    is_affiliated_exchange_or_finra: t.Boolean({
      description: 'Whether user is affiliated with any exchanges or FINRA.',
    }),
    is_control_person: t.Boolean({
      description:
        'Whether user holds a controlling position in a publicly traded company, member of the board of directors or has policy making abilities in a publicly traded company.',
    }),
    is_politically_exposed: t.Boolean({ description: 'Whether the user is politically exposed.' }),
  },
  {
    example: {
      immediate_family_exposed: false,
      is_affiliated_exchange_or_finra: false,
      is_control_person: false,
      is_politically_exposed: false,
    },
    description:
      'Disclosures fields denote if the account owner falls under\neach category defined by FINRA rule. The client has to ask\nquestions for the end user and the values should reflect\ntheir answers.\nIf one of the answers is true (yes), the account goes into\nACTION_REQUIRED status.\n',
  },
)

export const OwnerDocumentTypeSchema = t.UnionEnum(
  [
    'account_approval_letter',
    'address_verification',
    'cip_result',
    'company_formation',
    'date_of_birth_verification',
    'entity_operating_document',
    'entity_registration',
    'hio_declaration_form',
    'identity_verification',
    'limited_trading_authorization',
    'pep_declaration_form',
    'tax_id_verification',
    'w8ben',
    'w9',
  ],
  {
    example: 'identity_verification',
    description: 'The type of the owner document',
    default: undefined,
  },
)

export const OwnerDocumentSchema = t.Object(
  {
    created_at: t.Date(),
    document_sub_type: t.Optional(
      t.String({ description: 'The sub-type of the document. This is a free-form property.' }),
    ),
    document_type: OwnerDocumentTypeSchema,
    id: t.String({ format: 'uuid' }),
    mime_type: t.Optional(t.String()),
  },
  {
    example: {
      created_at: '2019-09-30T23:55:31.185998Z',
      document_sub_type: 'passport',
      document_type: 'identity_verification',
      id: '0d18ae51-3c94-4511-b209-101e1666416b',
      mime_type: 'image/jpeg',
    },
    description: 'A document associated with an owner of the account',
  },
)

export const AccountDRIPResponseSchema = t.Object(
  {
    equities_dividend_reinvestments: t.Boolean({
      example: true,
      description:
        'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
    }),
  },
  {
    example: { equities_dividend_reinvestments: true },
    description:
      "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting.\nThis field is returned only when DRIP was turned on for the account at least once.\n",
  },
)

export const EnabledAssetClassSchema = t.UnionEnum(['us_equity', 'us_option', 'crypto'], {
  description:
    "An asset class that can be enabled on a brokerage account, i.e. a value that may appear in an account's `enabled_assets`. This differs from `AssetClass` (which also covers order and asset metadata) by excluding `ipo`, which is not an enable-able asset.",
  default: undefined,
})

export const AccountFPSLItemSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(['ACTIVE', 'INACTIVE'], {
      example: 'ACTIVE',
      description:
        'The status of the account for this FPSL market. One of:\n- **ACTIVE**\nThe account is successfully enrolled for FPSL for this market.\n- **INACTIVE**\nThe account is not enrolled for FPSL for this market due to it either not being eligible, an FPSL tier has not been assigned, or it has been unenrolled.\n',
      default: undefined,
    }),
  ),
  tier_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
      description: 'The id of the FPSL tier for this market',
    }),
  ),
})

export const AccountFPSLResponseSchema = t.Object(
  { US: t.Optional(AccountFPSLItemSchema) },
  {
    description:
      "The account's Fully Paid Securities Lending (FPSL) configuration.\nThis is only returned for accounts that have FPSL enabled.\n",
  },
)

export const IdentificationSchema = t.Object(
  {
    expiry_date: t.Optional(
      t.Date({
        example: '2030-01-01',
        description:
          'The expiry date in "YYYY-MM-DD" format. It must be later than today (UTC) and no earlier than `issued_date`.',
        writeOnly: true,
      }),
    ),
    issued_country: t.Optional(
      t.String({
        example: 'GBR',
        description:
          'Required on write. [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) code of the issuing country.\n',
        writeOnly: true,
      }),
    ),
    issued_date: t.Optional(
      t.Date({
        example: '2020-01-01',
        description: 'The issue date in "YYYY-MM-DD" format. It can\'t be later than today (UTC).',
        writeOnly: true,
      }),
    ),
    number: t.Optional(
      t.String({
        example: '5493001KJTIIGC8Y1R12',
        description:
          'Required on write. The identification number. An `LEI` number is 20 characters long and must pass the ISO 17442 check digits, or the request fails with 422. Lowercase letters are accepted and stored in uppercase.\n',
        writeOnly: true,
      }),
    ),
    type: t.String({
      example: 'LEI',
      description:
        'The identification type, for example `passport`, `national_id` or `LEI`. `LEI` is uppercase.',
    }),
  },
  {
    example: { issued_country: 'GBR', number: '5493001KJTIIGC8Y1R12', type: 'LEI' },
    description:
      'An identity document or identifier of the account owner. Responses return only `type`.',
  },
)

export const TaxIdTypeSchema = t.UnionEnum(
  [
    'USA_SSN',
    'USA_EIN',
    'USA_ITIN',
    'USA_TIN',
    'ABW_PN',
    'AGO_NIF',
    'ALB_NIPT',
    'AND_NRT',
    'ARE_EID',
    'ARE_TRN',
    'ARG_AG_CUIT',
    'ARG_AR_CUIT',
    'ARM_SSN',
    'ARM_TIN',
    'AUS_ABN',
    'AUS_TFN',
    'AUT_UID',
    'AUT_VNR',
    'AZE_FIN',
    'AZE_VOEN',
    'BEL_BCE',
    'BEL_NN',
    'BEN_IFU',
    'BFA_IFU',
    'BGD_TIN',
    'BGR_EGN',
    'BGR_EIK',
    'BHR_CPR',
    'BIH_JMBG',
    'BLR_ID',
    'BLR_UNP',
    'BLZ_TIN',
    'BOL_NIT',
    'BRA_CNPJ',
    'BRA_CPF',
    'BRB_TIN',
    'BTN_TPN',
    'BWA_TIN',
    'CAN_BN',
    'CAN_SIN',
    'CHE_AHV',
    'CHE_UID',
    'CHL_RUT',
    'CHN_RID',
    'CHN_USCC',
    'CIV_NCC',
    'CMR_NIU',
    'COK_RMD',
    'COL_CC',
    'COL_CE',
    'COL_NIT',
    'COL_NUIP',
    'COL_PPT',
    'CPV_NIF',
    'CRI_CJ',
    'CRI_DIMEX',
    'CRI_NITE',
    'CRI_PIN',
    'CUW_CRIB',
    'CYP_TIC',
    'CZE_TIN',
    'DEU_TAX_ID',
    'DEU_UST_ID',
    'DNK_CPR',
    'DNK_CVR',
    'DOM_CED',
    'DOM_RNC',
    'DZA_NIF',
    'ECU_RUC',
    'EGY_NID',
    'EGY_TRN',
    'ESP_DNI',
    'ESP_NIE',
    'ESP_NIF',
    'EST_IK',
    'EST_RC',
    'ETH_TIN',
    'FIN_HETU',
    'FIN_YTU',
    'FJI_TIN',
    'FRA_SIREN',
    'FRA_SPI',
    'GAB_NIF',
    'GBR_CRN',
    'GBR_NINO',
    'GBR_UTR',
    'GEO_PID',
    'GEO_TIN',
    'GHA_TIN',
    'GRC_AFM',
    'GTM_NIT',
    'HKG_BRN',
    'HKG_HKID',
    'HND_RTN',
    'HRV_OIB',
    'HTI_NIF',
    'HUN_ENT',
    'HUN_TIN',
    'IDN_KTP',
    'IDN_NWPW',
    'IND_GSTIN',
    'IND_PAN',
    'IRL_CRO',
    'IRL_PPS',
    'IRN_NID',
    'ISL_KT',
    'ISR_CORP',
    'ISR_TAX_ID',
    'ITA_PIVA',
    'ITA_TAX_ID',
    'JAM_TRN',
    'JOR_NID',
    'JPN_CORP',
    'JPN_TAX_ID',
    'KAZ_BIN',
    'KAZ_IIN',
    'KEN_KRA_PIN',
    'KGZ_INN',
    'KHM_NID',
    'KOR_BRN',
    'KOR_RRN',
    'KWT_CID',
    'LBN_TIN',
    'LKA_NIC',
    'LKA_TIN',
    'LTU_AK',
    'LTU_JAK',
    'LUX_NIN',
    'LUX_TVA',
    'LVA_PK',
    'LVA_REG',
    'MAC_TIN',
    'MAR_CIN',
    'MAR_ICE',
    'MDA_IDNO',
    'MDA_IDNP',
    'MEX_CURP',
    'MEX_RFC',
    'MKD_EDB',
    'MKD_EMBG',
    'MLI_NIF',
    'MLT_ID',
    'MLT_VAT',
    'MNE_JMBG',
    'MNE_PIB',
    'MNG_RD',
    'MOZ_NUIT',
    'MUS_NID',
    'MUS_TAN_ENT',
    'MUS_TAN_IND',
    'MWI_TPIN',
    'MYS_MYKAD',
    'MYS_ROC',
    'NAM_TIN',
    'NGA_NIN',
    'NGA_TIN',
    'NIC_RUC',
    'NLD_BTW',
    'NLD_KVK',
    'NLD_OBN',
    'NLD_TIN',
    'NOR_FNR',
    'NOR_ORG',
    'NPL_PAN',
    'NZL_IRD',
    'NZL_NZBN',
    'OMN_CID',
    'PAK_NIC',
    'PAK_NTN',
    'PAN_RUC',
    'PER_RUC',
    'PHL_TIN',
    'POL_NIP',
    'POL_PESEL',
    'PRT_NIF',
    'PRY_RUC',
    'QAT_QID',
    'ROU_CNP',
    'ROU_CUI',
    'RUS_INN_ENT',
    'RUS_INN_IND',
    'RWA_TIN',
    'SAU_TIN',
    'SAU_VAT',
    'SEN_NINEA',
    'SGP_ASGD',
    'SGP_FIN',
    'SGP_ITR',
    'SGP_NRIC',
    'SGP_UEN',
    'SLV_NIT',
    'SRB_JMBG',
    'SRB_PIB',
    'SVK_ICO',
    'SVK_TIN',
    'SVN_DAS',
    'SVN_MS',
    'SWE_ORG',
    'SWE_TAX_ID',
    'SWZ_TIN',
    'SXM_CRIB',
    'SYR_TIN',
    'THA_NID',
    'THA_TIN',
    'TJK_TIN',
    'TTO_BIR',
    'TUN_CIN',
    'TUN_MF',
    'TUR_TIN',
    'TWN_GUI',
    'TWN_NID',
    'TZA_TIN',
    'UGA_TIN',
    'UKR_EDRPOU',
    'UKR_RNTRC',
    'URY_CI',
    'URY_RUT',
    'UZB_INN',
    'UZB_PINFL',
    'VEN_RIF',
    'VNM_MST_BRN',
    'VNM_MST_CORP',
    'VNM_MST_PIN',
    'WSM_TIN',
    'XXK_PID',
    'ZAF_CRN',
    'ZAF_ID',
    'ZMB_TPIN',
    'ZWE_TIN',
    'NATIONAL_ID',
    'PASSPORT',
    'PERMANENT_RESIDENT',
    'DRIVER_LICENSE',
    'OTHER_GOV_ID',
    'NOT_SPECIFIED',
  ],
  {
    example: 'USA_SSN',
    title: 'TaxIdType',
    description:
      "The type of the tax ID or other government-issued identification number.\n\nEach country-specific type is meant for accounts whose `country_of_tax_residence` is the country it is named after, and some are also meant for that country's associated jurisdictions, such as its territories. For correspondents with strict tax ID validation, the type must match `country_of_tax_residence` and be supported in the account's booking center, so a listed type can still be rejected when the account is validated. The \"for individuals\" and \"for entities\" notes describe who each type is typically issued to, and aren't checked when the account is validated.\n\nPossible values are:\n\n- **USA_SSN**: USA SSN (Social Security Number), for individuals\n- **USA_EIN**: USA EIN (Employer Identification Number), for entities\n- **USA_ITIN**: USA ITIN (Individual Taxpayer Identification Number), for individuals\n- **USA_TIN**: USA TIN (Taxpayer Identification Number), for entities\n- **ABW_PN**: Aruba Persoonsnummer (Aruba TIN), for individuals and entities\n- **AGO_NIF**: Angola NIF (Número de Identificação Fiscal), for individuals and entities\n- **ALB_NIPT**: Albania NIPT (Numri i Identifikimit të Personit të Tatueshëm), for individuals and entities\n- **AND_NRT**: Andorra NRT (Número de Registre Tributari), for individuals and entities\n- **ARE_EID**: UAE Emirates ID, for individuals\n- **ARE_TRN**: UAE TRN (Tax Registration Number), for entities\n- **ARG_AG_CUIT**: Legacy value for an Argentina CUIT. Use `ARG_AR_CUIT` instead.\n- **ARG_AR_CUIT**: Argentina CUIT (Clave Única de Identificación Tributaria), for individuals and entities\n- **ARM_SSN**: Armenia SSN (Social Security Number), for individuals\n- **ARM_TIN**: Armenia TIN (Tax Identification Number), for entities\n- **AUS_ABN**: Australia ABN (Australian business number), for entities\n- **AUS_TFN**: Australia TFN (Tax File Number), for individuals and entities\n- **AUT_UID**: Austria UID-Nummer (VAT Identification Number), for entities\n- **AUT_VNR**: Austria Versicherungsnummer (Social Insurance Number), for individuals\n- **AZE_FIN**: Azerbaijan FIN (Fərdi İdentifikasiya Nömrəsi), for individuals\n- **AZE_VOEN**: Azerbaijan VÖEN (Tax Identification Number), for entities\n- **BEL_BCE**: Belgium BCE/KBO (Enterprise Number), for entities\n- **BEL_NN**: Belgium NN (Numéro National / Rijksregisternummer), for individuals\n- **BEN_IFU**: Benin IFU (Identifiant Fiscal Unique), for individuals and entities\n- **BFA_IFU**: Burkina Faso IFU (Identifiant Financier Unique), for individuals and entities\n- **BGD_TIN**: Bangladesh TIN (Tax Identification Number), for individuals and entities\n- **BGR_EGN**: Bulgaria EGN (Edinen Grazhdanski Nomer), for individuals\n- **BGR_EIK**: Bulgaria EIK/BULSTAT (Entity Identification Code), for entities\n- **BHR_CPR**: Bahrain CPR (Central Population Registry), for individuals\n- **BIH_JMBG**: Bosnia and Herzegovina JMBG (Jedinstveni Matični Broj Građana), for individuals\n- **BLR_ID**: Belarus Personal Identification Number, for individuals\n- **BLR_UNP**: Belarus UNP (Uchyotny Nomer Platelshchika), for entities\n- **BLZ_TIN**: Belize TIN (Tax Identification Number), for individuals and entities\n- **BOL_NIT**: Bolivia NIT (Número de Identificación Tributaria), for individuals and entities\n- **BRA_CNPJ**: Brazil CNPJ (Cadastro Nacional da Pessoa Jurídica), for entities\n- **BRA_CPF**: Brazil CPF (Cadastro de Pessoas Físicas), for individuals\n- **BRB_TIN**: Barbados TIN (Tax Identification Number), for individuals and entities\n- **BTN_TPN**: Bhutan TPN (Taxpayer Number), for individuals and entities\n- **BWA_TIN**: Botswana TIN (Tax Identification Number), for individuals and entities\n- **CAN_BN**: Canada BN (Business Number), for entities\n- **CAN_SIN**: Canada SIN (Social Insurance Number), for individuals\n- **CHE_AHV**: Switzerland AHV/AVS (Social Insurance Number), for individuals\n- **CHE_UID**: Switzerland UID (Unternehmens-Identifikationsnummer), for entities\n- **CHL_RUT**: Chile RUT (Rol Único Tributario), for individuals and entities\n- **CHN_RID**: China Resident Identity Card Number (居民身份证号码), for individuals\n- **CHN_USCC**: China USCC (Unified Social Credit Code / 统一社会信用代码), for entities\n- **CIV_NCC**: Côte d'Ivoire NCC (Numéro de Compte Contribuable), for individuals and entities\n- **CMR_NIU**: Cameroon NIU (Numéro d'Identifiant Unique), for individuals and entities\n- **COK_RMD**: Cook Islands RMD Number (Revenue Management Division), for individuals and entities\n- **COL_CC**: Colombia CC (Cédula de Ciudadanía), for individuals\n- **COL_CE**: Colombia CE (Cédula de Extranjería), for individuals\n- **COL_NIT**: Colombia NIT (Número de Identificación Tributaria), for individuals and entities\n- **COL_NUIP**: Colombia NUIP (Número Único de Identificación Personal), for individuals\n- **COL_PPT**: Colombia PPT (Permiso por Protección Temporal), for individuals\n- **CPV_NIF**: Cabo Verde NIF (Número de Identificação Fiscal), for individuals and entities\n- **CRI_CJ**: Costa Rica Cédula Jurídica (Legal Entity ID), for entities\n- **CRI_DIMEX**: Costa Rica DIMEX (Documento de Identificación Migratorio para Extranjeros), for individuals\n- **CRI_NITE**: Costa Rica NITE (Número de Identificación Tributaria Especial), for individuals and entities\n- **CRI_PIN**: Costa Rica Personal Identification Number (PIN), for individuals\n- **CUW_CRIB**: Curaçao CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **CYP_TIC**: Cyprus TIC (Tax Identification Code), for individuals and entities\n- **CZE_TIN**: Czech Republic TIN (Tax Identification Number), for individuals and entities\n- **DEU_TAX_ID**: Germany Tax ID (Identifikationsnummer), for individuals\n- **DEU_UST_ID**: Germany USt-IdNr (Umsatzsteuer-Identifikationsnummer), for entities\n- **DNK_CPR**: Denmark CPR-nummer (Det Centrale Personregister), for individuals\n- **DNK_CVR**: Denmark CVR-nummer (Det Centrale Virksomhedsregister), for entities\n- **DOM_CED**: Dominican Republic Cédula de Identidad y Electoral, for individuals\n- **DOM_RNC**: Dominican Republic RNC (Registro Nacional del Contribuyente), for entities\n- **DZA_NIF**: Algeria NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **ECU_RUC**: Ecuador RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **EGY_NID**: Egypt National ID Number, for individuals\n- **EGY_TRN**: Egypt Tax Registration Number, for entities\n- **ESP_DNI**: Spain DNI (Documento Nacional de Identidad), for individuals\n- **ESP_NIE**: Spain NIE (Número de Identidad de Extranjero), for individuals\n- **ESP_NIF**: Spain NIF (Número de Identificación Fiscal), for individuals and entities\n- **EST_IK**: Estonia Isikukood (Personal Identification Code), for individuals\n- **EST_RC**: Estonia Registrikood (Registry Code), for entities\n- **ETH_TIN**: Ethiopia TIN (Tax Identification Number), for individuals and entities\n- **FIN_HETU**: Finland HETU (Henkilötunnus), for individuals\n- **FIN_YTU**: Finland Y-tunnus (Business ID), for entities\n- **FJI_TIN**: Fiji TIN (Tax Identification Number), for individuals and entities\n- **FRA_SIREN**: France SIREN (Business tax ID), for entities\n- **FRA_SPI**: France SPI (Reference tax number), for individuals\n- **GAB_NIF**: Gabon NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **GBR_CRN**: UK CRN (Companies House Registration Number), for entities\n- **GBR_NINO**: UK NINO (National Insurance Number), for individuals\n- **GBR_UTR**: UK UTR (Unique Taxpayer Reference), for individuals and entities\n- **GEO_PID**: Georgia Personal Identification Number, for individuals\n- **GEO_TIN**: Georgia TIN (Tax Identification Number), for entities\n- **GHA_TIN**: Ghana TIN (Tax Identification Number), for individuals and entities\n- **GRC_AFM**: Greece AFM (Arithmos Forologikou Mitroou), for individuals and entities\n- **GTM_NIT**: Guatemala NIT (Número de Identificación Tributaria), for individuals and entities\n- **HKG_BRN**: Hong Kong BRN (Business Registration Number), for entities\n- **HKG_HKID**: Hong Kong HKID (Hong Kong Identity Card), for individuals\n- **HND_RTN**: Honduras RTN (Registro Tributario Nacional), for individuals and entities\n- **HRV_OIB**: Croatia OIB (Osobni Identifikacijski Broj), for individuals\n- **HTI_NIF**: Haiti NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **HUN_ENT**: Hungary Adószám (Entity Tax Number), for entities\n- **HUN_TIN**: Hungary TIN (Tax Identification Number), for individuals\n- **IDN_KTP**: Indonesia KTP (Indonesian Identity Card), for individuals\n- **IDN_NWPW**: Indonesia NPWP (Nomor Pokok Wajib Pajak), for individuals and entities. The code is spelled `IDN_NWPW`, not `IDN_NPWP`.\n- **IND_GSTIN**: India GSTIN (Goods and Services Tax Identification Number), for entities\n- **IND_PAN**: India PAN (Permanent Account Number), for individuals\n- **IRL_CRO**: Ireland CRO (Companies Registration Office Number), for entities\n- **IRL_PPS**: Ireland PPS (Personal Public Service Number), for individuals\n- **IRN_NID**: Iran National ID (Kode Melli), for individuals\n- **ISL_KT**: Iceland Kennitala (National Identification Number), for individuals\n- **ISR_CORP**: Israel Company Number (Mispar Chevra), for entities\n- **ISR_TAX_ID**: Israel Tax ID (Teudat Zehut), for individuals\n- **ITA_PIVA**: Italy Partita IVA (VAT Number), for entities\n- **ITA_TAX_ID**: Italy Tax ID (Codice fiscale), for individuals\n- **JAM_TRN**: Jamaica TRN (Taxpayer Registration Number), for individuals and entities\n- **JOR_NID**: Jordan National ID Number, for individuals\n- **JPN_CORP**: Japan Corporate Number (法人番号), for entities\n- **JPN_TAX_ID**: Japan Tax ID (kojin bango), for individuals\n- **KAZ_BIN**: Kazakhstan BIN (Business Identification Number), for entities\n- **KAZ_IIN**: Kazakhstan IIN (Individual Identification Number), for individuals\n- **KEN_KRA_PIN**: Kenya KRA PIN (Kenya Revenue Authority PIN), for individuals and entities\n- **KGZ_INN**: Kyrgyzstan INN (Individual Tax Number), for individuals\n- **KHM_NID**: Cambodia National ID Number, for individuals\n- **KOR_BRN**: South Korea BRN (Business Registration Number), for entities\n- **KOR_RRN**: South Korea RRN (Resident Registration Number), for individuals\n- **KWT_CID**: Kuwait Civil ID Number, for individuals\n- **LBN_TIN**: Lebanon TIN (Tax Identification Number), for individuals and entities\n- **LKA_NIC**: Sri Lanka NIC (National Identity Card), for individuals\n- **LKA_TIN**: Sri Lanka TIN (Tax Identification Number), for entities\n- **LTU_AK**: Lithuania Asmens Kodas (Personal Code), for individuals\n- **LTU_JAK**: Lithuania Juridinio Asmens Kodas (Legal Entity Code), for entities\n- **LUX_NIN**: Luxembourg Matricule (National Identification Number), for individuals\n- **LUX_TVA**: Luxembourg Numéro TVA (VAT Number), for entities\n- **LVA_PK**: Latvia Personas Kods (Personal Code), for individuals\n- **LVA_REG**: Latvia Reģistrācijas Numurs (Registration Number), for entities\n- **MAC_TIN**: Macao Taxpayer Number, for individuals and entities\n- **MAR_CIN**: Morocco CIN (Carte d'Identité Nationale), for individuals\n- **MAR_ICE**: Morocco ICE (Identifiant Commun de l'Entreprise), for entities\n- **MDA_IDNO**: Moldova IDNO (State Identification Number of Entity), for entities\n- **MDA_IDNP**: Moldova IDNP (Personal Identification Number), for individuals\n- **MEX_CURP**: Mexico CURP (Clave Única de Registro de Población), for individuals\n- **MEX_RFC**: Mexico RFC (Registro Federal de Contribuyentes), for individuals and entities\n- **MKD_EDB**: North Macedonia EDB (Unique Tax Number), for entities\n- **MKD_EMBG**: North Macedonia EMBG (Unique Master Citizen Number), for individuals\n- **MLI_NIF**: Mali NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **MLT_ID**: Malta Identity Card Number, for individuals\n- **MLT_VAT**: Malta VAT Number, for entities\n- **MNE_JMBG**: Montenegro Unique Master Citizen Number, for individuals\n- **MNE_PIB**: Montenegro PIB (Tax Identification Number), for entities\n- **MNG_RD**: Mongolia Register Number, for individuals\n- **MOZ_NUIT**: Mozambique NUIT (Tax Identification Number), for individuals and entities\n- **MUS_NID**: Mauritius National Identity Card Number, for individuals\n- **MUS_TAN_ENT**: Mauritius TAN (Entity Tax Account Number), for entities\n- **MUS_TAN_IND**: Mauritius TAN (Individual Tax Account Number), for individuals\n- **MWI_TPIN**: Malawi TPIN (Taxpayer Identification Number), for individuals and entities\n- **MYS_MYKAD**: Malaysia MyKad (National Registration Identity Card), for individuals\n- **MYS_ROC**: Malaysia ROC (Companies Commission Registration Number), for entities\n- **NAM_TIN**: Namibia TIN (Tax Identification Number), for individuals and entities\n- **NGA_NIN**: Nigeria NIN (National Identification Number), for individuals\n- **NGA_TIN**: Nigeria TIN (Tax Identification Number), for entities\n- **NIC_RUC**: Nicaragua RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **NLD_BTW**: Netherlands Btw-identificatienummer (btw-id), for entities\n- **NLD_KVK**: Netherlands KVK (Kamer van Koophandel), for entities\n- **NLD_OBN**: Netherlands Omzetbelastingnummer (ob-nummer), for entities\n- **NLD_TIN**: Netherlands BSN (Burgerservicenummer), for individuals\n- **NOR_FNR**: Norway Fødselsnummer (National Identity Number), for individuals\n- **NOR_ORG**: Norway Organisasjonsnummer (Organisation Number), for entities\n- **NPL_PAN**: Nepal PAN (Permanent Account Number), for individuals and entities\n- **NZL_IRD**: New Zealand IRD Number (Inland Revenue Department), for individuals and entities\n- **NZL_NZBN**: New Zealand NZBN (New Zealand Business Number), for entities\n- **OMN_CID**: Oman Civil ID Number, for individuals\n- **PAK_NIC**: Pakistan NIC (National Identity Card), for individuals\n- **PAK_NTN**: Pakistan NTN (National Tax Number), for individuals and entities\n- **PAN_RUC**: Panama RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PER_RUC**: Peru RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PHL_TIN**: Philippines TIN (Tax Identification Number), for individuals and entities\n- **POL_NIP**: Poland NIP (Numer Identyfikacji Podatkowej), for entities\n- **POL_PESEL**: Poland PESEL (Polish National Identification Number), for individuals\n- **PRT_NIF**: Portugal NIF (Número de Identificação Fiscal), for individuals and entities\n- **PRY_RUC**: Paraguay RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **QAT_QID**: Qatar QID (Qatar Identity Number), for individuals\n- **ROU_CNP**: Romania CNP (Cod Numeric Personal), for individuals\n- **ROU_CUI**: Romania CUI (Cod Unic de Înregistrare), for entities\n- **RUS_INN_ENT**: Russia INN (Entity Tax Number), for entities\n- **RUS_INN_IND**: Russia INN (Individual Tax Number), for individuals\n- **RWA_TIN**: Rwanda TIN (Tax Identification Number), for individuals and entities\n- **SAU_TIN**: Saudi Arabia TIN (Tax Identification Number), for individuals and entities\n- **SAU_VAT**: Saudi Arabia VAT Registration Number, for entities\n- **SEN_NINEA**: Senegal NINEA (Numéro d'Identification Nationale des Entreprises), for entities\n- **SGP_ASGD**: Singapore ASGD, for individuals\n- **SGP_FIN**: Singapore FIN, for individuals\n- **SGP_ITR**: Singapore ITR, for individuals and entities\n- **SGP_NRIC**: Singapore NRIC, for individuals\n- **SGP_UEN**: Singapore UEN (Unique Entity Number), for entities\n- **SLV_NIT**: El Salvador NIT (Número de Identificación Tributaria), for individuals and entities\n- **SRB_JMBG**: Serbia JMBG (Unique Master Citizen Number), for individuals\n- **SRB_PIB**: Serbia PIB (Tax Identification Number), for entities\n- **SVK_ICO**: Slovakia IČO (Identification Number of Organisation), for entities\n- **SVK_TIN**: Slovakia TIN (Tax Identification Number), for individuals\n- **SVN_DAS**: Slovenia Davčna Številka (Tax Number), for individuals and entities\n- **SVN_MS**: Slovenia Matična Številka (Registration Number), for entities\n- **SWE_ORG**: Sweden Organisationsnummer (Organisation Number), for entities\n- **SWE_TAX_ID**: Sweden Tax ID (Personnummer), for individuals\n- **SWZ_TIN**: Eswatini TIN (Tax Identification Number), for individuals and entities\n- **SXM_CRIB**: Sint Maarten CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **SYR_TIN**: Syria TIN (Tax Identification Number), for individuals and entities\n- **THA_NID**: Thailand National ID Card Number (เลขประจำตัวประชาชน), for individuals\n- **THA_TIN**: Thailand Tax ID (เลขประจำตัวผู้เสียภาษี), for entities\n- **TJK_TIN**: Tajikistan TIN (Tax Identification Number), for individuals and entities\n- **TTO_BIR**: Trinidad and Tobago BIR (Board of Inland Revenue File Number), for individuals and entities\n- **TUN_CIN**: Tunisia CIN (Carte d'Identité Nationale), for individuals\n- **TUN_MF**: Tunisia Matricule Fiscal (Tax Identification Number), for entities\n- **TUR_TIN**: Turkey TIN (Tax Identification Number), for individuals and entities\n- **TWN_GUI**: Taiwan GUI (Unified Business Number / 統一編號), for entities\n- **TWN_NID**: Taiwan National ID Number (身分證字號), for individuals\n- **TZA_TIN**: Tanzania TIN (Tax Identification Number), for individuals and entities\n- **UGA_TIN**: Uganda TIN (Tax Identification Number), for individuals and entities\n- **UKR_EDRPOU**: Ukraine EDRPOU (Entity Identification Code), for entities\n- **UKR_RNTRC**: Ukraine RNTRC (Individual Tax Number), for individuals\n- **URY_CI**: Uruguay CI (Cédula de Identidad), for individuals\n- **URY_RUT**: Uruguay RUT (Rol Único Tributario), for entities\n- **UZB_INN**: Uzbekistan INN (Entity Tax Number), for entities\n- **UZB_PINFL**: Uzbekistan PINFL (Personal Identification Number), for individuals\n- **VEN_RIF**: Venezuela RIF (Registro de Información Fiscal), for individuals and entities\n- **VNM_MST_BRN**: Vietnam MST Branch (Mã số thuế đơn vị phụ thuộc), for entities\n- **VNM_MST_CORP**: Vietnam MST Enterprise (Mã số thuế doanh nghiệp), for individuals and entities\n- **VNM_MST_PIN**: Vietnam PIN (Personal identification number / Số định danh cá nhân), for individuals\n- **WSM_TIN**: Samoa TIN (Tax Identification Number), for individuals and entities\n- **XXK_PID**: Kosovo Personal Identification Number, for individuals\n- **ZAF_CRN**: South Africa Company Registration Number, for entities\n- **ZAF_ID**: South African ID Number, for individuals\n- **ZMB_TPIN**: Zambia TPIN (Taxpayer Identification Number), for individuals and entities\n- **ZWE_TIN**: Zimbabwe TIN (Tax Identification Number), for individuals and entities\n- **NATIONAL_ID**: National ID number, if a tax ID number is not available\n- **PASSPORT**: Passport number, if a tax ID number is not available\n- **PERMANENT_RESIDENT**: Permanent resident number, if a tax ID number is not available\n- **DRIVER_LICENSE**: Driver's license number, if a tax ID number is not available\n- **OTHER_GOV_ID**: Other government issued identifier, if a tax ID number is not available\n- **NOT_SPECIFIED**: Other Tax IDs",
    default: undefined,
  },
)

export const IdentitySchema = t.Object(
  {
    annual_income_max: t.Optional(
      t.String({ example: '100000', description: "The upper bound of the user's annual income." }),
    ),
    annual_income_min: t.Optional(
      t.String({ example: '50000', description: "The lower bound of the user's annual income." }),
    ),
    country_of_birth: t.Optional(
      t.String({
        example: 'USA',
        description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
      }),
    ),
    country_of_citizenship: t.Optional(
      t.String({
        example: 'USA',
        description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
      }),
    ),
    country_of_tax_residence: t.String({
      example: 'USA',
      description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
    }),
    date_of_birth: t.Date({
      example: '1990-01-01',
      description: 'The date of birth in "YYYY-MM-DD" format.',
    }),
    date_of_departure_from_usa: t.Optional(
      t.Date({ description: 'Required if `visa_type` = B1 or B2' }),
    ),
    family_name: t.String({ example: 'Doe', description: 'The last name (surname) of the user.' }),
    funding_source: t.Array(
      t.UnionEnum(
        ['employment_income', 'investments', 'inheritance', 'business_income', 'savings', 'family'],
        { default: undefined },
      ),
      {
        description:
          'Can be one or more of the following: `employment_income`, `investments`, `inheritance`, `business_income`, `savings`, `family`.',
      },
    ),
    given_name: t.String({ example: 'John', description: 'The first/given name of the user.' }),
    identifications: t.Optional(
      t.Array(IdentificationSchema, {
        description:
          'Identity documents and identifiers other than the tax ID, such as a passport or an LEI. On update, the array replaces every stored identification except the tax ID, which only `tax_id` and `tax_id_type` change.\n\nAccount responses include this field only for natural persons, and each entry has only `type`. Responses also list the tax ID as an entry typed with its tax ID type, for example `USA_SSN`, or `NOT_SPECIFIED` when the type is unknown. Omit that entry on update.\n',
      }),
    ),
    investment_experience_with_options: t.Optional(
      t.UnionEnum(['none', '1_to_5_years', 'over_5_years'], {
        description: "The user's level of expertise and familiarity with investing in Options.\n",
        default: undefined,
      }),
    ),
    investment_experience_with_stocks: t.Optional(
      t.UnionEnum(['none', '1_to_5_years', 'over_5_years'], {
        description:
          "The user's level of expertise and familiarity with investing in US Equities.\n",
        default: undefined,
      }),
    ),
    investment_objective: t.Optional(
      t.UnionEnum(
        [
          'generate_income',
          'preserve_wealth',
          'market_speculation',
          'growth',
          'balance_preserve_wealth_with_growth',
        ],
        {
          description:
            "The user's investment objective. This field is deprecated. Please use the top level `investment_objective` field.\n",
          deprecated: true,
          default: undefined,
        },
      ),
    ),
    investment_time_horizon: t.Optional(
      t.UnionEnum(
        ['less_than_1_year', '1_to_2_years', '3_to_5_years', '6_to_10_years', 'more_than_10_years'],
        {
          description:
            'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field is deprecated. Please use the top level `investment_time_horizon` field.\n',
          deprecated: true,
          default: undefined,
        },
      ),
    ),
    liquid_net_worth_max: t.Optional(
      t.String({
        example: '500000',
        description: "The upper bound of the user's liquid net worth.",
      }),
    ),
    liquid_net_worth_min: t.Optional(
      t.String({
        example: '100000',
        description: "The lower bound of the user's liquid net worth.",
      }),
    ),
    liquidity_needs: t.Optional(
      t.UnionEnum(['very_important', 'important', 'somewhat_important', 'does_not_matter'], {
        description:
          "The user's ability to quickly and easily convert all or part of their investments in this account to cash without significant loss in value. This field is deprecated. Please use the top level `liquidity_needs` field.\n",
        deprecated: true,
        default: undefined,
      }),
    ),
    marital_status: t.Optional(
      t.UnionEnum(['SINGLE', 'MARRIED', 'DIVORCED', 'WIDOWED'], {
        description: 'The marital status of the user.\n',
        default: undefined,
      }),
    ),
    middle_name: t.Optional(t.String({ description: 'The middle name of the user.' })),
    number_of_dependents: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of dependents the user has.\n',
      }),
    ),
    permanent_resident: t.Optional(
      t.Boolean({ description: 'Only used to collect permanent residence status in the USA.' }),
    ),
    risk_tolerance: t.Optional(
      t.UnionEnum(['conservative', 'moderate', 'significant_risk'], {
        description:
          "The user's investment risk tolerance. This field is deprecated. Please use the top level `risk_tolerance` field.\n",
        deprecated: true,
        default: undefined,
      }),
    ),
    tax_id: t.Optional(
      t.String({
        example: '666-55-4321',
        description: 'If this is provided, `tax_id_type` is required.',
      }),
    ),
    tax_id_type: t.Optional(
      t.Union([TaxIdTypeSchema, t.Null()], {
        description:
          'Required on write when `tax_id` is set. May be `null` on read when unset or for sparse identity on OmniSub / omnibus-non-disclosed accounts.\n\nAn LEI is not a tax ID: a request with `tax_id_type` set to `LEI`, in any case, fails with 422. Send the LEI in `identifications` and the national tax ID in `tax_id`.\n',
      }),
    ),
    total_net_worth_max: t.Optional(
      t.String({
        example: '1000000',
        description: "The upper bound of the user's total net worth.",
      }),
    ),
    total_net_worth_min: t.Optional(
      t.String({
        example: '100000',
        description: "The lower bound of the user's total net worth.",
      }),
    ),
    visa_expiration_date: t.Optional(t.Date({ description: 'Required if `visa_type` is set.' })),
    visa_type: t.Optional(
      t.String({ description: 'Only used to collect visa types for users residing in the USA.' }),
    ),
  },
  {
    example: {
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
    description: "Identity is the model to provide account owner's identity information.\n",
  },
)

export const TrustedContactSchema = t.Union([t.Unknown(), t.Unknown(), t.Unknown()], {
  example: { email_address: 'jane.doe@example.com', family_name: 'Doe', given_name: 'Jane' },
  description:
    'This model input is optional. However, the client should make a reasonable effort to obtain the trusted contact information. See [FINRA Notice 17-11](https://www.finra.org/sites/default/files/Regulatory-Notice-17-11.pdf) for more details.\n\nAt least one of the following is required:\n- `email_address`\n- `phone_number`\n- `street_address`\n',
})

export const AccountSchema = t.Object(
  {
    account_number: t.Union([
      t.String({
        description: 'A human-readable account number that can be shown to the end user',
      }),
      t.Null(),
    ]),
    account_type: t.Optional(AccountTypeSchema),
    agreements: t.Optional(t.Array(AgreementSchema)),
    allow_instant_ach: t.Optional(
      t.Boolean({
        description: 'Determines whether the account is enabled for Instant ACH by the partner.',
      }),
    ),
    cash_interest: t.Optional(AccountCashInterestResponseSchema),
    contact: t.Optional(ContactSchema),
    created_at: t.Date({ description: 'Timestamp (RFC3339) of account creation.' }),
    crypto_status: t.Optional(AccountStatusSchema),
    currency: CurrencySchema,
    disclosures: t.Optional(DisclosuresSchema),
    documents: t.Optional(
      t.Array(OwnerDocumentSchema, {
        description: 'The documents associated with the primary owner of the account',
      }),
    ),
    drip: t.Optional(AccountDRIPResponseSchema),
    enabled_assets: t.Optional(
      t.Array(EnabledAssetClassSchema, {
        description:
          'Assets the user has enabled and is able to trade once status and/or crypto_status are ACTIVE',
      }),
    ),
    fpsl: t.Optional(AccountFPSLResponseSchema),
    id: t.String({
      format: 'uuid',
      description: 'UUID that identifies the account for later reference',
    }),
    identity: t.Optional(IdentitySchema),
    instant_ach_blocked: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
      }),
    ),
    last_equity: t.String({
      description: 'EOD equity calculation (cash + long market value + short market value)',
    }),
    primary_account_holder_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: "UUID of the account's primary holder when available; otherwise `null`.",
        }),
        t.Null(),
      ]),
    ),
    status: AccountStatusSchema,
    trusted_contact: t.Optional(TrustedContactSchema),
  },
  {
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
    description:
      'Represents high level account info. Used when returning entire account information would not be useful like the getAllAccounts operation',
  },
)

export const AccountCashInterestEventSchema = t.Object(
  {
    apr_tier_name_from: t.Optional(
      t.String({ description: 'The APR tier name before the change' }),
    ),
    apr_tier_name_to: t.Optional(t.String({ description: 'The APR tier name after the change' })),
    currency: t.Optional(
      t.String({
        example: 'USD',
        description: 'The currency of the cash interest program that changed.',
      }),
    ),
    status_from: t.Optional(
      t.String({
        description: 'The cash_interest program status of the account before the change',
      }),
    ),
    status_to: t.Optional(
      t.String({ description: 'The cash_interest program status of the account after the change' }),
    ),
  },
  {
    description:
      "This property is included when the account's cash interest program had changed due to an enrollment, APR tier change, or unenrollment.\nThe from and to status or APR tier name will be included in the event, depending on the change.\n",
  },
)

export const AccountCashInterestPatchSchema = t.Object(
  { USD: t.Optional(AccountCashInterestProgramSchema) },
  {
    description:
      "Use this property to change the account's configuration for the USD cash interest program.\nTo enroll the account, specify the apr_tier_name. The status should not be specified on enrollment.\nTo change the APR tier, specify the new apr_tier_name. The status should not be specified on tier changes.\nThe unenroll, set the status to INACTIVE.\nAfter any change, the response will contain a status of PENDING_CHANGE.\nAn event showing the status change to ACTIVE (for enrollment or tier changes) or INACTIVE (for unenrollment) will be generated when the change is complete.\n",
  },
)

export const AccountCashInterestPostSchema = t.Object(
  { USD: t.Optional(AccountCashInterestProgramSchema) },
  {
    description:
      "The configuration of the account's USD cash interest program when creating an account.\nIf cash_interest is not provided and the request signs the required Alpaca Customer Agreement revision, the account may be enrolled in a default APR tier automatically. Do not rely on this; provide the cash_interest object with the desired apr_tier_name. The status should not be specified on enrollment.\nThe response will contain a status of PENDING_CHANGE. An event showing the status change to ACTIVE will be generated when the enrollment is complete.\n",
  },
)

export const AccountConfigurationsSchema = t.Object(
  {
    disable_overnight_trading: t.Optional(
      t.Boolean({ description: 'If true, overnight trading is disabled.' }),
    ),
    fractional_trading: t.Optional(
      t.Boolean({ description: 'If true, account is able to participate in fractional trading' }),
    ),
    max_margin_multiplier: t.Optional(
      t.String({
        description:
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
      }),
    ),
    max_options_trading_level: t.Optional(
      t.UnionEnum([0, 1, 2, 3], {
        description:
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        default: undefined,
      }),
    ),
    no_shorting: t.Optional(t.Boolean({ description: 'If true, account becomes long-only mode.' })),
    ptp_no_exception_entry: t.Optional(
      t.Boolean({
        description:
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
      }),
    ),
    suspend_trade: t.Optional(t.Boolean({ description: 'If true, new orders are blocked.' })),
    trade_confirm_email: t.Optional(
      t.UnionEnum(['all', 'none'], {
        description: 'all or none. If none, emails for order fills are not sent.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'AccountConfigurations',
    description: 'Represents additional configuration settings for an account',
  },
)

export const AccountSubTypeSchema = t.UnionEnum(['traditional', 'roth'], {
  example: 'traditional',
  title: 'AccountSubType',
  description: 'IRA Account only\n\nPossible values are:\n\n- traditional\n- roth',
  default: undefined,
})

export const AccountCreationTypeSchema = t.UnionEnum(
  ['trading', 'custodial', 'donor_advised', 'ira'],
  {
    example: 'trading',
    title: 'AccountCreationType',
    description: 'The account type to create.',
    default: undefined,
  },
)

export const BeneficiarySchema = t.Object(
  {
    date_of_birth: t.Date({
      example: '1970-01-01',
      description: 'Date of birth in YYYY-MM-DD format. It cannot be in the future.',
    }),
    family_name: t.String({
      minLength: 1,
      example: 'Doe',
      description: 'Beneficiary family name.',
    }),
    given_name: t.String({ minLength: 1, example: 'Jane', description: 'Beneficiary given name.' }),
    middle_name: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          example: 'P',
          description:
            'Beneficiary middle name. Omit this field or send null when the beneficiary has no middle name. An empty string is rejected. Account responses always include the field and use null when it is unset.\n',
        }),
        t.Null(),
      ]),
    ),
    relationship: t.UnionEnum(['spouse', 'other'], {
      example: 'spouse',
      description: 'Relationship of the beneficiary to the account holder.',
      default: undefined,
    }),
    share_pct: t.String({
      example: '100',
      description:
        'Share of the account allocated to this beneficiary, as a decimal string. The value must be greater than 0 and at most 100, with at most two decimal places.\n',
    }),
    tax_id: t.String({
      minLength: 1,
      example: 'xxx-xx-xxxx',
      description:
        'Beneficiary tax identifier. Create and update requests require a USA SSN. Account responses always return the masked value `xxx-xx-xxxx`.\n',
    }),
    tax_id_type: t.Literal('USA_SSN', { example: 'USA_SSN', description: 'Tax identifier type.' }),
    type: t.UnionEnum(['primary', 'contingent'], {
      example: 'primary',
      description:
        'Whether this beneficiary is primary or contingent. An account with beneficiaries needs at least one primary beneficiary. The `share_pct` values of all primary beneficiaries must add up to 100, and the `share_pct` values of all contingent beneficiaries, if any, must also add up to 100.\n',
      default: undefined,
    }),
  },
  {
    example: {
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
    description:
      'Beneficiary of an IRA account. The same shape is used on account create, account update, and account responses.\n',
  },
)

export const W8benDocumentSchema = t.Object(
  {
    additional_conditions: t.Optional(
      t.String({ description: 'Any additional conditions to specify' }),
    ),
    country_citizen: t.String({ description: 'The country that the applicant is a citizen of' }),
    date: t.Date({ description: 'date signed' }),
    date_of_birth: t.Date({ description: 'date of birth of applicant' }),
    foreign_tax_id: t.Optional(
      t.String({ description: "Applicant's tax id in their home country" }),
    ),
    ftin_not_required: t.Optional(
      t.Boolean({ description: 'Required if foreign_tax_id and tax_id_ssn are empty.' }),
    ),
    full_name: t.String({ description: 'Full name of applicant' }),
    income_type: t.Optional(t.String({ description: 'Income type of applicant' })),
    ip_address: t.String({ description: 'IP address of applicant when signed' }),
    mailing_address_city_state: t.Optional(
      t.String({ description: 'Mailing city/state of applicant' }),
    ),
    mailing_address_country: t.Optional(t.String({ description: 'Mailing country for applicant' })),
    mailing_address_street: t.Optional(
      t.String({ description: 'Mailing street address for applicant' }),
    ),
    paragraph_number: t.Optional(t.String()),
    percent_rate_withholding: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    permanent_address_city_state: t.String({ description: 'Permanent city/state of applicant' }),
    permanent_address_country: t.String({
      description: 'Permanent country of residence of applicant',
    }),
    permanent_address_street: t.String({ description: 'Permanent street address of applicant' }),
    reference_number: t.Optional(t.String()),
    residency: t.Optional(t.String({ description: 'Country of residency of applicant' })),
    revision: t.String({ description: 'Revision of the W8BEN form' }),
    signer_full_name: t.String({ description: 'Full name of signing user' }),
    tax_id_ssn: t.Optional(t.String({ description: 'TaxID/SSN of applicant' })),
    timestamp: t.String({ format: 'time', description: 'Timestamp when form data was gathered' }),
  },
  {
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
    description:
      'Use this property (instead of the content property) to upload W-8 BEN data in JSON format.',
  },
)

export const OwnerDocumentUploadRequestSchema = t.Object(
  {
    content: t.String({
      example: '/9j/Cg==',
      description:
        'The base64 string encoding of the document contents. This property is required unless content_data is provided.',
    }),
    content_data: t.Optional(W8benDocumentSchema),
    document_sub_type: t.Optional(
      t.String({
        example: 'passport',
        description: 'The specific type of document, e.g. passport. This is a free-form property.',
      }),
    ),
    document_type: OwnerDocumentTypeSchema,
    mime_type: t.Optional(
      t.UnionEnum(['application/pdf', 'image/png', 'image/jpeg', 'application/json'], {
        example: 'image/jpeg',
        description:
          'This field is required if content is specified. ENUM: application/pdf, image/png, or image/jpeg. If document_type is w8ben then application/json is also accepted',
        default: undefined,
      }),
    ),
  },
  {
    example: {
      content: '/9j/Cg==',
      document_sub_type: 'passport',
      document_type: 'identity_verification',
      mime_type: 'image/jpeg',
    },
    examples: [
      {
        content: '/9j/Cg==',
        document_sub_type: 'passport',
        document_type: 'identity_verification',
        mime_type: 'image/jpeg',
      },
    ],
    title: 'OwnerDocumentUploadRequest',
    description: 'The request to upload a document for an owner of the account',
  },
)

export const AccountDRIPRequestSchema = t.Object(
  {
    equities_dividend_reinvestments: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
      }),
    ),
  },
  {
    example: { equities_dividend_reinvestments: true },
    description:
      "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting. Omit `drip` to keep the current setting.\n\nTo turn DRIP on, the account must have a signed customer agreement at the revision that Alpaca requires. The agreement can already be on the account, or you can send it in `agreements` in the same request. Otherwise the request fails with HTTP 422, and the error message names the required revision.\n\nDRIP enrollment must be available in the environment. While it is not, a request that turns DRIP on is accepted with HTTP 200 and does not enroll the account. The agreement is not checked, and the response has no `drip` object unless the account was enrolled before.\n\nDRIP is not available for `donor_advised`, `trust`, `omnibus_sub`, and `omnibus_non_disclosed` accounts. A request that turns DRIP on for one of these accounts fails with HTTP 422, even while DRIP enrollment is unavailable. A request that turns DRIP off is accepted.\n",
  },
)

export const AccountFPSLItemPostSchema = t.Object({
  tier_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
      description: 'The id of the FPSL tier for this market',
    }),
  ),
})

export const AccountFPSLPostSchema = t.Object(
  { US: t.Optional(AccountFPSLItemPostSchema) },
  {
    description:
      "The account's Fully Paid Securities Lending (FPSL) configuration.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nCurrently only the US market is supported.\n",
  },
)

export const CustodialAccountMinorIdentitySchema = t.Object(
  {
    country_of_birth: t.Optional(t.String()),
    country_of_citizenship: t.Optional(t.String()),
    country_of_tax_residence: t.String(),
    date_of_birth: t.Date(),
    email: t.String({ format: 'email' }),
    family_name: t.String(),
    given_name: t.String(),
    state: t.String(),
    tax_id: t.Optional(t.String()),
    tax_id_type: TaxIdTypeSchema,
  },
  {
    description:
      'Represents Identity information for a minor that an account of type "custodial" is for',
  },
)

export const AccountCreationRequestSchema = t.Object(
  {
    account_sub_type: t.Optional(AccountSubTypeSchema),
    account_type: t.Optional(AccountCreationTypeSchema),
    agreements: t.Optional(
      t.Array(AgreementSchema, {
        description:
          'Agreements submitted for the account or holder. Required agreement types depend on account type, enabled assets, existing holder agreements, and correspondent configuration. The server validates required coverage.',
      }),
    ),
    allow_instant_ach: t.Optional(
      t.Boolean({
        description:
          'Determines whether the account will be enabled for Instant ACH by the partner. Defaults to false if not provided.',
        default: false,
      }),
    ),
    beneficiaries: t.Optional(
      t.Array(BeneficiarySchema, {
        description: 'IRA Account only. A user can submit max 6 beneficiaries.',
      }),
    ),
    cash_interest: t.Optional(AccountCashInterestPostSchema),
    contact: t.Optional(ContactSchema),
    disclosures: t.Optional(DisclosuresSchema),
    documents: t.Optional(t.Array(OwnerDocumentUploadRequestSchema)),
    drip: t.Optional(AccountDRIPRequestSchema),
    enabled_assets: t.Optional(
      t.Array(EnabledAssetClassSchema, {
        description:
          'Will default to `us_equity`. Alpaca has the ability to update the default value upon request.',
      }),
    ),
    entity_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'UUID of an existing legal entity used as the holder of a donor-advised account. Required for donor-advised accounts.',
      }),
    ),
    fpsl: t.Optional(AccountFPSLPostSchema),
    identity: t.Optional(IdentitySchema),
    investment_objective: t.Optional(
      t.UnionEnum(
        [
          'generate_income',
          'preserve_wealth',
          'market_speculation',
          'growth',
          'balance_preserve_wealth_with_growth',
        ],
        {
          description:
            "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
          default: undefined,
        },
      ),
    ),
    investment_time_horizon: t.Optional(
      t.UnionEnum(
        ['less_than_1_year', '1_to_2_years', '3_to_5_years', '6_to_10_years', 'more_than_10_years'],
        {
          description:
            'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
          default: undefined,
        },
      ),
    ),
    liquidity_needs: t.Optional(
      t.UnionEnum(['very_important', 'important', 'somewhat_important', 'does_not_matter'], {
        description:
          "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
        default: undefined,
      }),
    ),
    minor_identity: t.Optional(CustodialAccountMinorIdentitySchema),
    primary_account_holder_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'UUID of an existing party to use as the primary account holder. Among the documented account types, existing holders are supported for trading and IRA accounts.\n\nWhen provided, omit inline holder fields such as `contact`, `identity`, `disclosures`, and `minor_identity`. The server validates the referenced party, account-type compatibility, eligibility, and required agreements.\n',
      }),
    ),
    risk_tolerance: t.Optional(
      t.UnionEnum(['conservative', 'moderate', 'significant_risk'], {
        description:
          "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
        default: undefined,
      }),
    ),
    trading_configurations: t.Optional(AccountConfigurationsSchema),
    trusted_contact: t.Optional(TrustedContactSchema),
  },
  {
    title: 'AccountCreationRequest',
    description:
      'Fields accepted when creating an account. Requirements vary by account type, enabled assets, existing holder agreements, and correspondent configuration. The server enforces conditional requirements that are not represented statically in this schema.\n\nAccount-specific requirements:\n- Trading accounts require inline `identity` plus `contact`, or an existing holder through `primary_account_holder_id`. Individual US equity accounts created with inline identity also require `disclosures`.\n- Custodial accounts require `identity` and `minor_identity`. US equity accounts also require `disclosures`.\n- IRA accounts require `account_sub_type`, US equity, and either inline `identity` or an existing holder through `primary_account_holder_id`; they do not support crypto. IRA accounts created with inline identity also require `disclosures`.\n- Donor-advised accounts require `entity_id`.\n',
  },
)

export const AccountDocumentTypeSchema = t.UnionEnum(
  [
    'account_application',
    'account_statement',
    'crypto_account_statement',
    'options_application',
    'tax_statement',
    'trade_confirmation_json',
    'trade_confirmation',
  ],
  {
    example: 'account_application',
    description: 'The type of the account document\n',
    default: undefined,
  },
)

export const AccountDocumentSchema = t.Object(
  {
    date: t.Date(),
    id: t.String({ format: 'uuid' }),
    name: t.Optional(t.String()),
    sub_type: t.Optional(
      t.String({ description: 'The sub-type of the document. This is a free-form property.' }),
    ),
    type: AccountDocumentTypeSchema,
  },
  {
    example: {
      date: '2019-09-30',
      id: '0d18ae51-3c94-4511-b209-101e1666416b',
      sub_type: '1099-Comp',
      type: 'account_statement',
    },
    description: 'A document associated with an account',
  },
)

export const CustodialAccountTypeSchema = t.UnionEnum(['UTMA', 'UGMA'], {
  title: 'CustodialAccountType',
  description:
    'Represents the type of custodial account based on the state where the beneficiary resides.\nThis value is returned only when the `country_of_tax_residence` is `USA`. For other countries, this property is not included in the response.\n\n**Possible Return Values**\n\n`UTMA` - Indicates that the custodial account is governed by the Uniform Transfers to Minors Act.\n`UGMA` - Indicates that the custodial account is governed by the Uniform Gifts to Minors Act.',
  default: undefined,
})

export const KYCResultTypeSchema = t.String({
  examples: ['IDENTITY_VERIFICATION', 'compromised_document'],
  title: 'KYCResultType',
  description:
    'A KYC reason identifier used as a property name in `KYCResultTypeSet`. The set is extensible, so integrations must tolerate and preserve unrecognized values.',
})

export const KYCResultTypeSetSchema = t.Union([
  t.Record(t.String(), t.Object({}, { maxProperties: 0 }), {
    examples: [null, {}, { IDENTITY_VERIFICATION: {}, WATCHLIST_HIT: {} }],
    title: 'KYCResultTypeSet',
    description:
      'A nullable set of KYC reason identifiers represented as property names with empty object values. See `KYCResults` for documented identifiers and interpretation guidance.',
  }),
  t.Null(),
])

export const KYCResultsSchema = t.Union([
  t.Object(
    {
      accept: t.Optional(KYCResultTypeSetSchema),
      additional_information: t.Optional(
        t.String({ description: 'Used to display a custom message.' }),
      ),
      indeterminate: t.Optional(KYCResultTypeSetSchema),
      reject: t.Optional(KYCResultTypeSetSchema),
      summary: t.Optional(
        t.UnionEnum(['pass', 'fail'], {
          description:
            'Either `pass` or `fail`. Used to indicate if KYC has completed and passed or not. This field is used for internal purposes only.',
          default: undefined,
        }),
      ),
    },
    {
      description:
        "Holds information about the result of KYC.\n\n`accept`, `indeterminate`, and `reject` are nullable sets represented as objects. Each property name is a KYC reason identifier, and every property value is always an empty object (`{}`) carrying no nested data. For example:\n\n```json\n{\n  \"IDENTITY_VERIFICATION\": {},\n  \"WATCHLIST_HIT\": {}\n}\n```\n\nInterpret each reason together with its enclosing result category and `additional_information`.\n\nDocumented reason identifiers:\n- `IDENTITY_VERIFICATION`: A government-issued identity document is required to verify the account owner's identity.\n- `TAX_IDENTIFICATION`: A tax identification document is required to verify the account owner's tax identification number.\n- `ADDRESS_VERIFICATION`: Additional documentation, such as a government-issued ID or statement, may be required to verify the account owner's residential address.\n- `DATE_OF_BIRTH`: A government-issued identity document is required to verify the account owner's date of birth.\n- `SELFIE_VERIFICATION`: A live selfie of the account owner is required to verify identity.\n- `PEP`: The account owner disclosed politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP`: The account owner disclosed that an immediate family member is politically exposed, and additional information may be required.\n- `CONTROL_PERSON`: Additional company information may be required because the account owner disclosed a control position.\n- `AFFILIATED`: Additional firm information may be required because the account owner disclosed an affiliation with FINRA or an exchange.\n- `VISA_TYPE_OTHER`: The account owner's visa type and expiration date may be required because the submitted visa type was \"other.\"\n- `W8BEN_CORRECTION`: A new W-8BEN with corrected identifying information is required.\n- `COUNTRY_NOT_SUPPORTED`: The account owner's country of tax residence or legal residence is not supported for this account.\n- `WATCHLIST_HIT`: Watchlist screening returned a result that requires further review; no action is needed from the account owner unless separately requested.\n- `OTHER`: See `additional_information` for a custom message describing what is required from the account owner.\n- `OTHER_PARTNER`: See `additional_information` for a custom message intended for the Broker API partner.\n- `CITIZENSHIP_COUNTRY_NOT_SUPPORTED`: The account owner's country of citizenship is not supported for this account.\n- `DIFFERING_COUNTRY`: A submitted identity document was issued by a country different from the account owner's country of tax residence.\n- `WL_PEP_SCREENING`: Watchlist screening returned a result related to possible political exposure.\n- `WL_LEGAL_REGULATORY_WARNING`: Watchlist screening returned a legal or regulatory warning result.\n- `UNDER_MINIMUM_AGE`: The account owner does not meet the minimum age requirement for this account.\n- `PEP_FOREIGN`: The account owner disclosed foreign politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP_FOREIGN`: The account owner disclosed that an immediate family member has foreign politically exposed person status, and additional information may be required.\n- `DISCRETIONARY`: The account is designated for discretionary trading by a registered investment adviser and requires review.\n- `HIO`: Additional information and a declaration form may be required because the account owner disclosed being the head of an international organization.\n- `INTERNAL_CHECK`: A non-specific account-opening check contributed to the KYC outcome; no more specific reason is available.\n- `compromised_document`: The identity document check indicated that the document may be compromised.\n- `data_comparison`: Data extracted from the identity document did not pass comparison checks and requires review.\n- `image_integrity`: A document or selfie image did not pass image-integrity checks and requires review.\n\nThe set of reason identifiers is extensible, so integrations must tolerate and preserve unrecognized values.\n",
    },
  ),
  t.Null(),
])

export const AccountExtendedSchema = t.Object(
  {
    account_name: t.Optional(t.String()),
    account_number: t.Union([t.String(), t.Null()]),
    account_sub_type: t.Optional(AccountSubTypeSchema),
    account_type: AccountTypeSchema,
    agreements: t.Optional(t.Array(AgreementSchema)),
    allow_instant_ach: t.Optional(
      t.Boolean({
        description: 'Determines whether the account is enabled for Instant ACH by the partner.',
      }),
    ),
    beneficiaries: t.Optional(t.Array(BeneficiarySchema)),
    cash_interest: t.Optional(AccountCashInterestResponseSchema),
    contact: t.Optional(ContactSchema),
    created_at: t.Date(),
    crypto_status: t.Optional(AccountStatusSchema),
    currency: CurrencySchema,
    custodial_account_type: t.Optional(CustodialAccountTypeSchema),
    disclosures: t.Optional(DisclosuresSchema),
    documents: t.Optional(
      t.Array(OwnerDocumentSchema, {
        description: 'The documents associated with the primary owner of the account',
      }),
    ),
    drip: t.Optional(AccountDRIPResponseSchema),
    enabled_assets: t.Optional(t.Array(EnabledAssetClassSchema)),
    fpsl: t.Optional(AccountFPSLResponseSchema),
    id: t.String({ format: 'uuid' }),
    identity: t.Optional(IdentitySchema),
    instant_ach_blocked: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
      }),
    ),
    investment_objective: t.Optional(
      t.UnionEnum(
        [
          'generate_income',
          'preserve_wealth',
          'market_speculation',
          'growth',
          'balance_preserve_wealth_with_growth',
        ],
        {
          description:
            "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
          default: undefined,
        },
      ),
    ),
    investment_time_horizon: t.Optional(
      t.UnionEnum(
        ['less_than_1_year', '1_to_2_years', '3_to_5_years', '6_to_10_years', 'more_than_10_years'],
        {
          description:
            'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
          default: undefined,
        },
      ),
    ),
    kyc_results: t.Optional(KYCResultsSchema),
    last_equity: t.String(),
    liquidity_needs: t.Optional(
      t.UnionEnum(['very_important', 'important', 'somewhat_important', 'does_not_matter'], {
        description:
          "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
        default: undefined,
      }),
    ),
    minor_identity: t.Optional(CustodialAccountMinorIdentitySchema),
    primary_account_holder_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: "UUID of the account's primary holder when available; otherwise `null`.",
        }),
        t.Null(),
      ]),
    ),
    risk_tolerance: t.Optional(
      t.UnionEnum(['conservative', 'moderate', 'significant_risk'], {
        description:
          "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
        default: undefined,
      }),
    ),
    status: AccountStatusSchema,
    trading_configurations: t.Optional(AccountConfigurationsSchema),
    trusted_contact: t.Optional(TrustedContactSchema),
    usd: t.Optional(
      t.Object(
        { last_equity: t.Optional(t.String({ example: '123.45' })) },
        { description: 'values in USD. This is returned for LCT (non-USD) accounts only.' },
      ),
    ),
  },
  {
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
    description:
      'Represents an account with all data available. If your api response is missing some of these fields, there is a good chance you are using a route that returns `Account` instances instead of these.',
  },
)

export const AccountFPSLEventSchema = t.Object(
  {
    US: t.Optional(
      t.Object({
        status_from: t.Optional(
          t.String({ description: 'The FPSL program status of the account before the change' }),
        ),
        status_to: t.Optional(
          t.String({ description: 'The FPSL program status of the account after the change' }),
        ),
        tier_from: t.Optional(t.String({ description: 'The tier id before the change' })),
        tier_to: t.Optional(t.String({ description: 'The tier id after the change' })),
      }),
    ),
  },
  {
    description:
      "This property is included when the account's FPSL information had changed due to an enrollment, tier change, or unenrollment.\nThe from and to status or tier id will be included in the event, depending on the change.\n",
  },
)

export const AccountFPSLPatchSchema = t.Object(
  { US: t.Optional(AccountFPSLItemSchema) },
  {
    description:
      "The account's Fully Paid Securities Lending (FPSL) configuration.\nUse this property to change the account's configuration for the FPSL program.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nTo change the tier, specify the new tier_id. The status should not be specified on tier changes.\nTo unenroll, set the status to INACTIVE.\nTo re-enroll the account, set the status to ACTIVE. You can also specify the tier_id in case you want to change it.\nCurrently only US market is supported.\n",
  },
)

export const AccountLimitSchema = t.Object({
  account_no: t.String(),
  amount_available: t.String(),
  amount_in_use: t.String(),
  amount_limit: t.String(),
})

export const RestrictToLiquidationReasonsSchema = t.Object(
  {
    ach_return: t.Optional(
      t.Boolean({ description: 'Set when an incoming ACH transfer gets rejected' }),
    ),
    position_to_equity_ratio: t.Optional(
      t.Boolean({
        description: 'Set when the position to equity ration exceeds the maximum limit',
      }),
    ),
    unspecified: t.Optional(t.Boolean({ description: 'Default value for unknown reason' })),
  },
  {
    title: 'RestrictToLiquidationReasons',
    description: 'Reasons why the liquidation only flag was set',
  },
)

export const AdminConfigurationsEventSchema = t.Object(
  {
    acct_daily_transfer_limit: t.Optional(
      t.Object(
        {
          from: t.Optional(t.String({ description: 'Old value of the daily transfer limit' })),
          to: t.Optional(t.String({ description: 'New value of the daily transfer limit' })),
        },
        { description: 'The correspondent level daily transfer limit override was changed' },
      ),
    ),
    allow_instant_ach: t.Optional(
      t.Boolean({ description: 'If true, the account is allowed to perform instant ACH' }),
    ),
    disable_algodash_access: t.Optional(
      t.Boolean({ description: 'If true, the account is allowed to access algo dash' }),
    ),
    disable_api_key: t.Optional(
      t.Boolean({ description: "If true, the account's API key will be disabled" }),
    ),
    disable_crypto: t.Optional(
      t.Boolean({ description: 'If true, the account is not allowed to trade cryptos' }),
    ),
    disable_day_trading: t.Optional(
      t.Boolean({
        description:
          'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
      }),
    ),
    disable_fractional: t.Optional(
      t.Boolean({
        description: 'If true, the account cannot create orders for fractional share positions',
      }),
    ),
    disable_shorting: t.Optional(
      t.Boolean({
        description: 'If true the account is not allowed to create short position orders',
      }),
    ),
    incoming_transfers_blocked: t.Optional(
      t.Boolean({ description: 'If true, incoming transfers to this account are rejected' }),
    ),
    max_margin_multiplier: t.Optional(
      t.Object(
        {
          from: t.Optional(t.String({ description: 'Old value of margin multiplier' })),
          to: t.Optional(t.String({ description: 'New value of margin multiplier' })),
        },
        { description: 'Max margin multiplier was changed by admin to this value' },
      ),
    ),
    max_options_trading_level: t.Optional(
      t.Object(
        {
          from: t.Optional(t.String({ description: 'Old value of max options trading level' })),
          to: t.Optional(t.String({ description: 'New value of max options trading level' })),
        },
        {
          description:
            'Max options trading level was changed by admin to this value. It can be 0, 1, 2, or 3.',
        },
      ),
    ),
    outgoing_transfers_blocked: t.Optional(
      t.Boolean({ description: 'If true, outgoing transfers from this account are rejected' }),
    ),
    restrict_to_liquidation_reasons: t.Optional(RestrictToLiquidationReasonsSchema),
  },
  {
    title: 'AdminConfigurationsEvent',
    description:
      'Represents a change to admin configurations, as broadcast over the **events** streaming API. Only fields whose value changed are included; unrelated update events will not include a flag that did not change.\n\nDepending on the type of the Admin Configuration, the sent event will behave differently. For bool flags we are only sending the new value.\n\nFor example, the following payload means that the disable_shorting flag was set to true:\n\n```\n{\n  "disable_shorting": true\n}\n```\n\nFor other data types, we are embedding the old and new values into the payload. For example changing the max_margin_multiplier from 4 to 1 will yield this payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": 4,\n    "to": 1\n  }\n}\n```\n\nIntroducing an override value from the default will yield a null value as `from`. For example restricting the max_margin_multiplier to 1 from default will yield the following payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": null,\n    "to": 1\n  }\n}\n```',
  },
)

export const OptionsApprovalEventSchema = t.Object(
  {
    approved_level_from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The approved options level before the change',
      }),
    ),
    approved_level_to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The approved options level after the change',
      }),
    ),
  },
  { description: "This property is included when the account's approved options level changes.\n" },
)

export const AccountStatusEventSchema = t.Object(
  {
    account_blocked: t.Optional(
      t.Boolean({
        description: 'If true the account was blocked, if false, the account got unblocked',
      }),
    ),
    account_id: t.String({
      minLength: 1,
      description: 'The unique identifier of the account that was changed',
    }),
    account_number: t.Optional(
      t.String({ minLength: 1, description: 'The account number of the account that was changed' }),
    ),
    admin_configurations: t.Optional(AdminConfigurationsEventSchema),
    at: t.String({ minLength: 1, description: 'timestamp of event' }),
    cash_interest: t.Optional(AccountCashInterestEventSchema),
    crypto_status_from: t.Optional(t.String({ description: 'account crypto_status changed from' })),
    crypto_status_to: t.Optional(t.String({ description: 'account crypto_status changed to' })),
    event_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
      }),
    ),
    event_ulid: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description: 'lexically sortable, monotonically increasing character array',
    }),
    fpsl: t.Optional(AccountFPSLEventSchema),
    kyc_results: t.Optional(KYCResultsSchema),
    options: t.Optional(OptionsApprovalEventSchema),
    reason: t.Optional(t.String({ minLength: 1, deprecated: true })),
    status_from: t.Optional(
      t.String({ example: 'APPROVED', description: 'The account status before the change' }),
    ),
    status_to: t.Optional(
      t.String({ example: 'ACTIVE', description: 'The account status after the change' }),
    ),
    trading_blocked: t.Optional(
      t.Boolean({
        description:
          'If true the account cannot trade going forward, if false, the ban has been lifted',
      }),
    ),
  },
  {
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
    title: 'AccountStatusEvent',
    description:
      'Represents a change to certain account properties, sent over the events streaming API.\n',
  },
)

export const USDAccountTradingLimitSchema = t.Object(
  {
    available: t.Optional(
      t.String({ description: 'The remaining net buying limit that can be used for trading.' }),
    ),
    daily_net_limit: t.Optional(
      t.String({
        description:
          'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
      }),
    ),
    held: t.Optional(
      t.String({ description: 'The limit that is currently being held for open orders' }),
    ),
    used: t.Optional(
      t.String({
        description:
          'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
      }),
    ),
  },
  { title: 'USDAccountTradingLimit' },
)

export const AccountTradingLimitSchema = t.Object(
  {
    available: t.Optional(
      t.String({ description: 'The remaining net buying limit that can be used for trading.' }),
    ),
    daily_net_limit: t.Optional(
      t.String({
        description:
          'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
      }),
    ),
    held: t.Optional(
      t.String({ description: 'The limit that is currently being held for open orders' }),
    ),
    swap_rate: t.Optional(
      t.String({
        description: 'The swap rate is applicable for Local Currency Trading (LCT) accounts',
      }),
    ),
    usd: t.Optional(USDAccountTradingLimitSchema),
    used: t.Optional(
      t.String({
        description:
          'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
      }),
    ),
  },
  { title: 'AccountTradingLimit' },
)

export const AccountUpdateRequestSchema = t.Object(
  {
    agreements: t.Optional(
      t.Array(AgreementSchema, {
        description:
          'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
      }),
    ),
    allow_instant_ach: t.Optional(
      t.Boolean({
        description:
          'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
      }),
    ),
    beneficiaries: t.Optional(t.Array(BeneficiarySchema)),
    cash_interest: t.Optional(AccountCashInterestPatchSchema),
    contact: t.Optional(ContactSchema),
    disclosures: t.Optional(DisclosuresSchema),
    drip: t.Optional(AccountDRIPRequestSchema),
    enabled_assets: t.Optional(
      t.Array(EnabledAssetClassSchema, {
        description:
          'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
      }),
    ),
    fpsl: t.Optional(AccountFPSLPatchSchema),
    identity: t.Optional(IdentitySchema),
    primary_account_holder_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
      }),
    ),
    trusted_contact: t.Optional(TrustedContactSchema),
  },
  {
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

export const ActivityTypeSchema = t.UnionEnum(
  [
    'FILL',
    'ACATC',
    'ACATS',
    'ALLOC',
    'CFEE',
    'CGD',
    'CIL',
    'CORR',
    'CSD',
    'CSR',
    'CSW',
    'DIV',
    'DIVCGL',
    'DIVCGS',
    'DIVFEE',
    'DIVFT',
    'DIVNRA',
    'DIVROC',
    'DIVTW',
    'DIVTXEX',
    'DIVWH',
    'DTCS',
    'DVF',
    'ECEXP',
    'EXTRD',
    'FEE',
    'FIMAT',
    'FXCNV',
    'FXTRD',
    'INT',
    'INTNRA',
    'INTTW',
    'INVPNL',
    'JNL',
    'JNLC',
    'JNLS',
    'MA',
    'MEM',
    'NC',
    'OPASN',
    'OPCA',
    'OPCSH',
    'OPEXC',
    'OPEXP',
    'OPTRD',
    'PTC',
    'PTR',
    'REO',
    'REORG',
    'SC',
    'SEG',
    'SPIN',
    'SPLIT',
    'SSO',
    'SSP',
    'SUB',
    'VOF',
    'WH',
    'FOPT',
    'OCT',
  ],
  {
    title: 'ActivityType',
    description:
      'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits `ECJL`, crypto-deposit `JNLC`, and `SWP`.\n\n`TRANS` and `MISC` are filter aliases. They are not returned as `activity_type`.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type `FILL`.\n\n- **FILL**\n  Order Fills (Partial/Full)\n- **ACATC**\n  ACATS IN/OUT (Cash)\n- **ACATS**\n  ACATS IN/OUT (Securities)\n- **ALLOC**\n  Allocation\n- **CFEE**\n  Crypto fee\n- **CGD**\n  Capital Gains Distribution\n- **CIL**\n  Cash in Lieu of Stock\n- **CORR**\n  Correction\n- **CSD**\n  Cash deposit (+), including returned withdrawals\n- **CSR**\n  Cash receipt (-)\n- **CSW**\n  Cash withdrawal (-), including returned deposits\n- **DIV**\n  Dividend\n- **DIVCGL**\n  Dividend (Capital Gains Long Term)\n- **DIVCGS**\n  Dividend (Capital Gains Short Term)\n- **DIVFEE**\n  Dividend fee\n- **DIVFT**\n  Dividend adjusted (Foreign Tax Withheld)\n- **DIVNRA**\n  Dividend Adjusted (NRA Withheld)\n- **DIVROC**\n  Dividend Return of Capital\n- **DIVTW**\n  Dividend adjusted (Tefra Withheld)\n- **DIVTXEX**\n  Dividend (Tax Exempt)\n- **DIVWH**\n  Dividend withholding\n- **DTCS**\n  DTC security settlement\n- **DVF**\n  DVP flip\n- **ECEXP**\n  Event contract expiration\n- **EXTRD**\n  External trade\n- **FEE**\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n- **FIMAT**\n  Fixed income maturity\n- **FXCNV**\n  FX conversion\n- **FXTRD**\n  FX trade\n- **INT**\n  Interest (Credit/Margin)\n- **INTNRA**\n  Interest adjusted (NRA Withheld)\n- **INTTW**\n  Interest adjusted (Tefra Withheld)\n- **INVPNL**\n  Inventory profit and loss\n- **JNL**\n  Journal entry\n- **JNLC**\n  Journal Entry (Cash)\n- **JNLS**\n  Journal Entry (Stock)\n- **MA**\n  Merger/Acquisition\n- **MEM**\n  Memopost\n- **NC**\n  Name change\n- **OPASN**\n   Option Assignment\n- **OPCA**\n  Option Corporate Action\n- **OPCSH**\n   Option cash deliverable for non-standard contracts\n- **OPEXC**\n  Option Exercise\n- **OPEXP**\n  Option Expiration\n- **OPTRD**\n  Option Trade\n- **PTC**\n  Pass Thru Change\n- **PTR**\n  Pass Thru Rebate\n- **REO**\n  Reorganization\n- **REORG**\n  Worthless removal CA\n- **SC**\n  Symbol change\n- **SEG**\n  Segregation\n- **SPIN**\n  Stock Spinoff\n- **SPLIT**\n  Stock Split\n- **SSO**\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n- **SSP**\n  Former stock split code. Current splits use `SPLIT`.\n- **SUB**\n  Subscription\n- **VOF**\n  Voluntary Offering (tender, warrant, rights, or exchange offers)\n- **WH**\n  Withholding\n- **FOPT**\n  Free of Payment Transfers\n- **OCT**\n  On Chain Transactions (blockchain deposits/withdrawals)',
    default: undefined,
  },
)

export const OrderStatusSchema = t.UnionEnum(
  [
    'new',
    'partially_filled',
    'filled',
    'done_for_day',
    'canceled',
    'expired',
    'replaced',
    'pending_cancel',
    'pending_replace',
    'accepted',
    'pending_new',
    'accepted_for_bidding',
    'stopped',
    'rejected',
    'suspended',
    'calculated',
  ],
  { example: 'filled', default: undefined },
)

export const TradeActivitySideSchema = t.UnionEnum(['buy', 'sell', 'sell_short'], {
  example: 'buy',
  title: 'TradeActivitySide',
  description:
    'Side of the fill on a trade activity. Includes `sell_short` when the fill short-sells. Distinct from `OrderSide`, which is only `buy` / `sell` for order requests and responses.',
  default: undefined,
})

export const TradeActivitySchema = t.Object(
  {
    cum_qty: t.Optional(
      t.String({
        example: '0.9723',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
      }),
    ),
    leaves_qty: t.Optional(
      t.String({
        example: '0.5123',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
      }),
    ),
    order_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'fe060a1b-5b45-4eba-ba46-c3a3345d8255',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
      }),
    ),
    order_status: t.Optional(OrderStatusSchema),
    price: t.Optional(
      t.String({
        example: '3.1415',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
      }),
    ),
    qty: t.Optional(
      t.String({
        example: '0.38921',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
      }),
    ),
    side: t.Optional(TradeActivitySideSchema),
    symbol: t.Optional(
      t.String({
        example: 'AAPL',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
      }),
    ),
    transaction_time: t.Optional(
      t.Date({
        example: '2021-05-10T14:01:04.650275Z',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['fill', 'partial_fill'], {
        example: 'fill',
        description: 'Valid only for trading activity types. Null for non-trading activities.',
        default: undefined,
      }),
    ),
  },
  { title: 'TradeActivity' },
)

export const ActivitySubTypeSchema = t.String({
  title: 'ActivitySubType',
  description:
    'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types:\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (one cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
})

export const NonTradeActivitySchema = t.Object(
  {
    activity_sub_type: t.Optional(ActivitySubTypeSchema),
    created_at: t.Optional(
      t.Date({
        example: '2021-05-10T14:01:04.650275Z',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    currency: t.Optional(
      t.String({ description: 'Currency denomination of the activity. USD by default.' }),
    ),
    cusip: t.Optional(
      t.String({
        example: '037833100',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    date: t.Optional(
      t.Date({
        example: '2021-05-21',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Example description',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    group_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '13d96cf3-1cbe-4632-b2f2-86a9df5a3b9d',
        description: 'ID used to link activities who share a sibling relationship',
      }),
    ),
    net_amount: t.Optional(
      t.String({
        example: '1234',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    per_share_amount: t.Optional(
      t.String({
        example: '0.38921',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    qty: t.Optional(
      t.String({
        example: '0.38921',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['executed', 'correct', 'canceled'], {
        example: 'executed',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
        default: undefined,
      }),
    ),
    symbol: t.Optional(
      t.String({
        example: 'AAPL',
        description: 'Valid only for non-trading activity types. Null for trading activities.',
      }),
    ),
    transfer_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'bacddbc5-1a45-4a54-8f6d-c3f2f9d2e2a1',
        description:
          'The transfer ID of the associated deposit or withdrawal. Populated for `OCT` (On Chain Transactions) activities.',
      }),
    ),
  },
  { title: 'NonTradeActivity' },
)

export const ActivitySchema = t.Intersect(
  [
    t.Object({
      account_id: t.Optional(
        t.String({ format: 'uuid', example: 'c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4' }),
      ),
      activity_type: t.Optional(ActivityTypeSchema),
      id: t.Optional(
        t.String({ example: '20220208125959696::88b5f678-fef5-447b-af15-f21e367e6d8c' }),
      ),
    }),
    t.Union([TradeActivitySchema, NonTradeActivitySchema]),
  ],
  { title: 'Activity', description: 'Base for activity types' },
)

export const ActivityEventV2AssetSchema = t.Object(
  {
    cusip: t.Optional(
      t.String({
        example: '037833100',
        description: 'CUSIP. Only present for US assets when permitted by licensing.',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '790f3f26-4e7c-4f46-93f4-0425a28873da',
        description:
          'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
      }),
    ),
    isin: t.Optional(
      t.String({
        example: 'US0378331005',
        description:
          'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
      }),
    ),
    symbol: t.Optional(
      t.String({ example: 'AAPL', description: 'Symbol. For options, the contract symbol.' }),
    ),
  },
  {
    examples: [
      { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
      { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
    ],
    description:
      'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
  },
)

export const ActivityEventV2CommonFieldsSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid', description: 'Account UUID' }),
    activity_subtype: t.Optional(
      t.String({ description: 'Sub category for activity type, if any' }),
    ),
    activity_type: t.String({
      description:
        'The type of the activity, which can be trade or any of the non trade activities',
    }),
    asset: t.Optional(ActivityEventV2AssetSchema),
    at: t.Date({ description: 'Timestamp of event' }),
    currency: t.String({ description: 'Currency code in ISO format' }),
    event_id: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description: 'Lexically sortable, monotonically increasing character string',
    }),
    executed_at: t.Date({ description: 'Execution time for the activity event' }),
    net_amount: t.Optional(
      t.String({
        description: 'The net amount of money (positive or negative) associated with the activity',
      }),
    ),
    previous_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
      }),
    ),
    price: t.Optional(
      t.String({ description: 'The price of the security involved with the activity' }),
    ),
    qty: t.Optional(
      t.String({ description: 'The quantity of the security involved with the activity' }),
    ),
    ref_id: t.String({
      format: 'uuid',
      description:
        'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
    }),
    settle_date: t.Date({ description: 'Date when the activity settled' }),
    status: t.String({ description: 'Status of the activity' }),
    swap_fee_bps: t.Optional(
      t.String({
        description:
          'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
      }),
    ),
    swap_rate: t.Optional(
      t.String({
        description:
          'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
      }),
    ),
  },
  { description: 'Represents the common fields for all Activity V2 Events' },
)

export const ActivityV2DetailTRDSchema = t.Object(
  {
    asset_id: t.String({
      format: 'uuid',
      description: 'Asset ID (For options this represents the option contract ID)',
    }),
    client_order_id: t.Optional(t.String({ description: 'Order ID provided by the customer' })),
    commission: t.Optional(
      t.String({ description: 'Commission to collect from the account holder' }),
    ),
    cum_qty: t.String({ description: 'Total filled quantity on the order' }),
    cusip: t.Optional(
      t.String({ description: 'CUSIP of the security involved with the activity' }),
    ),
    execution_type: t.UnionEnum(['fill', 'partial_fill', 'trade_correct', 'trade_bust'], {
      description: 'The execution type',
      default: undefined,
    }),
    leaves_qty: t.String({
      description: 'Unfilled quantity on the order, when order is filled value could be 0',
    }),
    order_id: t.String({ format: 'uuid', description: 'Order ID generated by Alpaca' }),
    order_status: t.String({ description: 'Identifies the current status of the order' }),
    settlement_currency: t.Optional(
      t.String({
        description: 'Settlement currency of the order. Omitted when the order has none.',
      }),
    ),
    side: t.UnionEnum(['buy', 'sell'], {
      description: 'Represents what side of the transaction an order was on',
      default: undefined,
    }),
    symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
  },
  { description: 'Activity details for a fill or partial_fill event' },
)

export const CommonCaActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  t.Object({
    ca_id: t.Optional(
      t.String({ format: 'uuid', description: 'The unique identifier for this corporate action' }),
    ),
    position_date: t.Date({ description: 'The position_date for this corporate action' }),
    reorg_id: t.Optional(
      t.String({
        description: 'The reorg identifier, if present in the source corporate action definition',
      }),
    ),
  }),
])

export const DIVSPDActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    t.Object({
      cash_payout: t.String({ description: 'Total cash amount paid' }),
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      due_bill_off_date: t.Optional(
        t.Date({ description: 'When due bills stop applying for this event' }),
      ),
      due_bill_on_date: t.Optional(
        t.Date({ description: 'When due bills begin to apply for this event' }),
      ),
      entitled_qty: t.String({
        description: 'Quantity of shares entitled to receive cash in lieu',
      }),
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      foreign: t.UnionEnum(['true', 'false'], {
        example: 'false',
        description:
          'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        default: undefined,
      }),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      payable_date: t.Optional(
        t.Date({ description: 'The payable_date for this corporate action' }),
      ),
      rate: t.String({ description: 'Cash payout per share' }),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      special: t.UnionEnum(['true', 'false'], {
        example: 'false',
        description:
          'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        default: undefined,
      }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Substitute payment in lieu of dividend' },
)

export const CommonCDIVActivityV2Schema = t.Object({
  cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
  due_bill_off_date: t.Optional(
    t.Date({ description: 'When due bills stop applying for this event' }),
  ),
  due_bill_on_date: t.Optional(
    t.Date({ description: 'When due bills begin to apply for this event' }),
  ),
  ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
  foreign: t.UnionEnum(['true', 'false'], {
    example: 'false',
    description:
      'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    default: undefined,
  }),
  isin: t.Optional(
    t.String({ description: 'The ISIN of the security involved with the activity' }),
  ),
  payable_date: t.Optional(t.Date({ description: 'The payable_date for this corporate action' })),
  rate: t.String({ description: 'Dividend rate per share' }),
  record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
  special: t.UnionEnum(['true', 'false'], {
    example: 'false',
    description:
      'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    default: undefined,
  }),
  symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
})

export const CDIVActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonCDIVActivityV2Schema,
    t.Object({
      cash_payout: t.String({ description: 'Total cash amount paid' }),
      entitled_qty: t.String({
        description: 'Quantity of shares entitled to receive the dividend or return of capital',
      }),
    }),
  ],
  {
    description:
      'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
  },
)

export const CommonSDIVActivityV2Schema = t.Object({
  cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
  ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
  isin: t.Optional(
    t.String({ description: 'The ISIN of the security involved with the activity' }),
  ),
  payable_date: t.Optional(t.Date({ description: 'The payable_date for this corporate action' })),
  rate: t.String({ description: 'Dividend rate per share' }),
  record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
  symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
})

export const SDIVActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSDIVActivityV2Schema,
    t.Object({
      entitled_qty: t.String({
        description: 'Quantity of shares entitled to receive the dividend',
      }),
      new_qty: t.String({ description: 'The total number of shares after the dividend' }),
      paid_qty: t.String({ description: 'The paid quantity' }),
    }),
  ],
  { description: 'Stock dividend' },
)

export const CGDActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    t.Object({
      cash_payout: t.String({ description: 'Cash amount paid for this leg' }),
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      entitled_qty: t.String({
        description: 'Quantity of shares entitled to receive the capital gains distribution',
      }),
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      long_term_rate: t.Optional(
        t.String({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        }),
      ),
      payable_date: t.Optional(
        t.Date({ description: 'The payable_date for this corporate action' }),
      ),
      rate: t.String({ description: 'Distribution rate per share for this leg (LTCG or STCG)' }),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      short_term_rate: t.Optional(
        t.String({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        }),
      ),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  {
    description:
      "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  },
)

export const CommonSplitActivityV2Schema = t.Object({
  new_cusip: t.String({ description: 'CUSIP of the new security after the split' }),
  new_isin: t.Optional(t.String({ description: 'ISIN of the new security after the split' })),
  new_rate: t.String({ description: 'Ratio of new shares received' }),
  old_cusip: t.String({ description: 'CUSIP of the old security before the split' }),
  old_isin: t.Optional(t.String({ description: 'ISIN of the old security before the split' })),
  old_rate: t.String({ description: 'Ratio of old shares exchanged' }),
  payable_date: t.Optional(t.Date({ description: 'The payable_date for this corporate action' })),
})

export const CommonSplitStockActivityV2Schema = t.Intersect([
  CommonCaActivityV2Schema,
  CommonSplitActivityV2Schema,
  t.Object({
    new_qty: t.String({ description: 'The new quantity after the split' }),
    old_qty: t.String({ description: 'The old quantity before the split' }),
  }),
])

export const ForwardSplitActivityV2Schema = t.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    t.Object({
      due_bill_redemption_date: t.Optional(
        t.Date({ description: 'When due bills related to the split are redeemed' }),
      ),
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      symbol: t.String({ description: 'The symbol of the security being split' }),
    }),
  ],
  { description: 'Forward stock split' },
)

export const ReverseSplitActivityV2Schema = t.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    t.Object({
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      new_symbol: t.Optional(
        t.String({ description: 'Symbol of the new security after the split' }),
      ),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Reverse stock split' },
)

export const UnitSplitActivityV2Schema = t.Intersect(
  [
    CommonSplitStockActivityV2Schema,
    t.Object({
      alternate_cusip: t.String({
        description: 'CUSIP for the alternate security after the split',
      }),
      alternate_isin: t.Optional(
        t.String({ description: 'ISIN for the alternate security after the split' }),
      ),
      alternate_qty: t.String({ description: 'Quantity of alternate shares received' }),
      alternate_rate: t.String({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: t.String({
        description: 'Symbol for the alternate security after the split',
      }),
      effective_date: t.Date({ description: 'When the unit split becomes effective' }),
      new_symbol: t.String({ description: 'Symbol of the new security after the split' }),
      old_symbol: t.String({ description: 'Symbol of the old security before the split' }),
    }),
  ],
  { description: 'Unit split' },
)

export const CommonSpinoffActivityV2Schema = t.Object({
  due_bill_redemption_date: t.Optional(
    t.Date({ description: 'When due bills related to the spinoff are redeemed' }),
  ),
  ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
  new_cusip: t.String({ description: 'CUSIP of the new security' }),
  new_isin: t.Optional(t.String({ description: 'ISIN of the new security' })),
  new_price: t.String({ description: 'Market price of new shares after the spinoff' }),
  new_rate: t.String({ description: 'Ratio of new shares received' }),
  new_symbol: t.String({ description: 'Symbol of the new security' }),
  payable_date: t.Optional(t.Date({ description: 'The payable_date for this corporate action' })),
  record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
  source_cusip: t.String({ description: 'CUSIP of the parent security' }),
  source_isin: t.Optional(t.String({ description: 'ISIN of the parent security' })),
  source_price: t.String({ description: 'Market price of parent shares before the spinoff' }),
  source_rate: t.String({ description: 'Ratio of parent shares' }),
  source_symbol: t.String({ description: 'Symbol of the parent security' }),
})

export const SpinoffActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonSpinoffActivityV2Schema,
    t.Object({
      new_qty: t.String({ description: 'The new quantity' }),
      source_qty: t.String({ description: 'The source quantity' }),
    }),
  ],
  { description: 'Spinoff' },
)

export const CommonMAActivityV2Schema = t.Object({
  acquiree_cusip: t.String({ description: 'CUSIP of the acquiree' }),
  acquiree_isin: t.Optional(t.String({ description: 'ISIN of the acquiree' })),
  acquiree_rate: t.Optional(t.String({ description: 'Rate of the acquiree' })),
  acquiree_symbol: t.String({ description: 'Symbol of the acquiree' }),
  acquirer_cusip: t.Optional(t.String({ description: 'CUSIP of the acquirer' })),
  acquirer_isin: t.Optional(t.String({ description: 'ISIN of the acquirer' })),
  acquirer_rate: t.Optional(t.String({ description: 'Rate of the acquirer' })),
  acquirer_symbol: t.Optional(t.String({ description: 'Symbol of the acquirer' })),
  effective_date: t.Date({ description: 'When the merger/acquisition becomes effective' }),
  payable_date: t.Date({ description: 'The payable date' }),
})

export const MAActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonMAActivityV2Schema,
    t.Object({
      acquiree_qty: t.String({ description: 'Quantity of the acquiree' }),
      acquirer_qty: t.Optional(t.String({ description: 'Quantity of the acquirer' })),
      cash_payout: t.Optional(t.String({ description: 'The cash payout' })),
      cash_rate: t.Optional(t.String({ description: 'The cash rate' })),
    }),
  ],
  { description: 'Merger and acquisition' },
)

export const CommonNCActivityV2Schema = t.Object({
  new_cusip: t.String({ description: 'New CUSIP for the name change' }),
  new_symbol: t.String({ description: 'New symbol for the name change' }),
  old_cusip: t.String({ description: 'Old CUSIP for the name change' }),
  old_symbol: t.String({ description: 'Old symbol for the name change' }),
})

export const NCActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    CommonNCActivityV2Schema,
    t.Object({ position_qty: t.String({ description: 'The position quantity' }) }),
  ],
  { description: 'Name change' },
)

export const FixedIncomeRedemptionActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      ca_id: t.String({ description: 'The unique identifier for this corporate action' }),
      cash_payout: t.String({ description: 'The cash payout' }),
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      payment_date: t.Date({ description: 'The payment date' }),
      qty: t.String({ description: 'Quantity for the redemption' }),
    }),
  ],
  { description: 'Redemption' },
)

export const FixedIncomeInterestTypeSchema = t.UnionEnum(['coupon', 'accrued'], {
  example: 'accrued',
  title: 'FixedIncomeInterestType',
  description: 'Distinguishes coupon payments from accrued interest on INT/FI activities.',
  default: undefined,
})

export const CommonFixedIncomeInterestActivityV2Schema = t.Object(
  {
    accrued_interest_rate: t.Optional(
      t.String({
        description: 'Accrued interest rate (present for accrued-interest-on-call variants)',
      }),
    ),
    cash_payout: t.String({ description: 'The cash payout for this interest activity' }),
    cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
    entitled_qty: t.String({
      example: '1000',
      description: 'The entitled quantity (principal / face amount)',
    }),
    interest_type: FixedIncomeInterestTypeSchema,
    isin: t.Optional(
      t.String({ description: 'The ISIN of the security involved with the activity' }),
    ),
    order_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '257bf308-a6b7-4777-8cf6-00dc441dc4d3',
        description:
          'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
      }),
    ),
    parent_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '46aecae1-4629-4bcf-b441-0d8c847a1787',
        description:
          'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
      }),
    ),
    payment_date: t.Optional(t.Date({ description: 'The payment date' })),
    price: t.Optional(
      t.String({ description: 'Call price used for accrued-interest-on-call variants' }),
    ),
    rate: t.Optional(
      t.String({ description: 'Coupon rate amount (present for regular coupon payments)' }),
    ),
    record_date: t.Optional(t.Date({ description: 'The record date' })),
  },
  {
    description:
      'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
  },
)

export const FixedIncomeInterestActivityV2Schema = t.Intersect(
  [CommonCaActivityV2Schema, CommonFixedIncomeInterestActivityV2Schema],
  { description: 'Fixed income interest (INT/FI)' },
)

export const CommonREOActivityV2Schema = t.Object(
  {
    cash_payout: t.Optional(t.String({ description: 'Cash payout amount' })),
    cash_rate: t.Optional(t.String({ description: 'Cash rate per share' })),
    cusip: t.Optional(t.String({ description: 'CUSIP received on this stock leg' })),
    effective_date: t.Optional(t.Date({ description: 'Effective date of the reorganization' })),
    isin: t.Optional(t.String({ description: 'ISIN received on this stock leg' })),
    new_rate: t.Optional(t.String({ description: 'New ratio for this stock leg' })),
    payable_date: t.Date({ description: 'Payable date of the reorganization' }),
    qty: t.Optional(t.String({ description: 'Quantity received on this stock leg' })),
    removed_qty: t.Optional(
      t.String({ description: 'Positive quantity removed from the source position' }),
    ),
    source_cusip: t.String({ description: 'CUSIP of the source security' }),
    source_isin: t.Optional(t.String({ description: 'ISIN of the source security' })),
    source_qty: t.Optional(t.String({ description: 'Source position quantity' })),
    source_rate: t.Optional(t.String({ description: 'Source ratio for this stock leg' })),
    source_symbol: t.String({ example: 'CEPT', description: 'Symbol of the source security' }),
    symbol: t.Optional(
      t.String({ example: 'SECZ', description: 'Symbol received on this stock leg' }),
    ),
  },
  {
    description:
      'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
  },
)

export const REOActivityV2Schema = t.Intersect(
  [CommonCaActivityV2Schema, CommonREOActivityV2Schema],
  { description: 'Reorganization (REO)' },
)

export const RightsDistributionActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    t.Object({
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      expiration_date: t.Optional(
        t.Date({ description: 'The expiration date for the rights distribution' }),
      ),
      new_cusip: t.String({ description: 'The new CUSIP' }),
      new_qty: t.String({ description: 'The new quantity' }),
      new_symbol: t.String({ description: 'The new symbol' }),
      payable_date: t.Optional(
        t.Date({ description: 'The payable_date for this corporate action' }),
      ),
      rate: t.String({ description: 'The rate for the rights distribution' }),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      source_cusip: t.String({ description: 'The source CUSIP' }),
      source_qty: t.String({ description: 'The source quantity' }),
      source_symbol: t.String({ description: 'The source symbol' }),
    }),
  ],
  { description: 'Rights distribution' },
)

export const CommonVOFSubtypeActivityV2Schema = t.Object({
  new_cusip: t.Optional(t.String({ description: 'CUSIP of the new security' })),
  new_symbol: t.Optional(t.String({ description: 'Symbol of the new security' })),
  source_cusip: t.String({ description: 'CUSIP of the parent security' }),
  source_symbol: t.String({ description: 'Symbol of the parent security' }),
})

export const RightsSubscriptionElectionActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export const TenderOfferActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export const ExchangeOfferActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export const WarrantExerciseElectionActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export const WRMActivityV2Schema = t.Intersect(
  [
    CommonCaActivityV2Schema,
    t.Object({
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      removed_qty: t.String({ description: 'The removed quantity' }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Worthless Removal' },
)

export const CommonOPCAActivityV2Schema = t.Intersect([
  CommonCaActivityV2Schema,
  t.Object({
    new_contract_symbol: t.String({ description: 'The new contract symbol' }),
    new_qty: t.Optional(
      t.String({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      }),
    ),
    old_contract_symbol: t.String({ description: 'The old contract symbol' }),
    old_qty: t.Optional(
      t.String({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      }),
    ),
    qty: t.Optional(
      t.String({
        description:
          "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
      }),
    ),
  }),
])

export const OpcaCDIVActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonCDIVActivityV2Schema],
  { description: 'Options corporate action of cash dividend or return of capital' },
)

export const OpcaSDIVActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonSDIVActivityV2Schema],
  { description: 'Options corporate action of stock dividend' },
)

export const OpcaMAActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonMAActivityV2Schema],
  { description: 'Options corporate action of Mergers & Acquisitions' },
)

export const OpcaNCActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonNCActivityV2Schema],
  { description: 'Options corporate action of name changes' },
)

export const OpcaSPINActivityV2Schema = t.Intersect(
  [CommonOPCAActivityV2Schema, CommonSpinoffActivityV2Schema],
  { description: 'Options corporate action of spin-offs' },
)

export const OpcaFSPLITActivityV2Schema = t.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    t.Object({
      due_bill_redemption_date: t.Optional(
        t.Date({ description: 'When due bills related to the split are redeemed' }),
      ),
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Options corporate action of forward-splits' },
)

export const OpcaRSPLITActivityV2Schema = t.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    t.Object({
      ex_date: t.Optional(t.Date({ description: 'The ex_date for this corporate action' })),
      new_symbol: t.Optional(
        t.String({ description: 'Symbol of the new security after the split' }),
      ),
      record_date: t.Optional(t.Date({ description: 'The record_date for this corporate action' })),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Options corporate action of reverse-splits' },
)

export const OpcaUSPLITActivityV2Schema = t.Intersect(
  [
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    t.Object({
      alternate_cusip: t.String({
        description: 'CUSIP for the alternate security after the split',
      }),
      alternate_rate: t.String({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: t.String({
        description: 'Symbol for the alternate security after the split',
      }),
      effective_date: t.Date({ description: 'When the unit split becomes effective' }),
      new_symbol: t.String({ description: 'Symbol of the new security after the unit split' }),
      old_symbol: t.String({
        description: 'The old symbol of the security involved with the activity',
      }),
    }),
  ],
  { description: 'Options corporate action of unit-splits' },
)

export const OpcaCGDActivityV2Schema = t.Intersect(
  [
    CommonOPCAActivityV2Schema,
    t.Object({
      cusip: t.String({ description: 'The CUSIP of the underlying security' }),
      ex_date: t.Optional(
        t.Date({ description: 'The ex_date for the underlying capital gains distribution' }),
      ),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the underlying security, when applicable' }),
      ),
      long_term_rate: t.Optional(
        t.String({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        }),
      ),
      payable_date: t.Optional(
        t.Date({ description: 'The payable_date for the underlying capital gains distribution' }),
      ),
      rate: t.String({
        description:
          'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
      }),
      record_date: t.Optional(
        t.Date({ description: 'The record_date for the underlying capital gains distribution' }),
      ),
      short_term_rate: t.Optional(
        t.String({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        }),
      ),
      symbol: t.String({ description: 'The symbol of the underlying security' }),
    }),
  ],
  {
    description:
      'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  },
)

export const CommonOptionsActivityV2Schema = t.Intersect([
  CommonNTAActivityV2Schema,
  t.Object(
    {
      contract_symbol: t.Optional(
        t.String({ description: 'The contract symbol of the security involved with the activity' }),
      ),
      cusip: t.Optional(
        t.String({ description: 'The CUSIP of the security involved with the activity' }),
      ),
      symbol: t.Optional(
        t.String({ description: 'The symbol of the security involved with the activity' }),
      ),
    },
    { description: 'Shared fields for option-related non-trade activity records.' },
  ),
])

export const OPASNActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Option assignment',
})

export const OPEXCActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Option exercise',
})

export const OPEXPActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Option expiry',
})

export const OPTRDActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Trading activity that is paired with the assignment/exercise',
})

export const OPCSHActivityV2Schema = t.Intersect([CommonOptionsActivityV2Schema, t.Object({})], {
  description: 'Option cash deliverable for non-standard contracts',
})

export const FOPTActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      contra: t.String({ description: 'Contra for the transfer' }),
      external_id: t.String({ description: 'External ID of the transfer' }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Free-of-payment (FOP) transfers' },
)

export const DIVNRAActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      parent_id: t.String({ format: 'uuid', description: 'The ref_id of the parent dividend' }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
      tax_country: t.Optional(
        t.String({
          example: 'THA',
          description:
            'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
        }),
      ),
      tax_rate: t.Optional(
        t.String({
          example: '0.15',
          description:
            'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
        }),
      ),
    }),
  ],
  { description: 'Dividend withholding for non resident aliens' },
)

export const DIVWHActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      cusip: t.String({ description: 'The CUSIP of the security involved with the activity' }),
      isin: t.Optional(
        t.String({ description: 'The ISIN of the security involved with the activity' }),
      ),
      parent_id: t.String({ format: 'uuid', description: 'The ref_id of the parent dividend' }),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Dividend tax withholding (e.g. foreign withholding on global securities)' },
)

export const CommonJournalActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      journal_id: t.Optional(t.String({ format: 'uuid', description: "The journal's ID" })),
    }),
  ],
  { description: 'Shared fields for journal non-trade activity records.' },
)

export const JNLSActivityV2Schema = t.Intersect(
  [
    CommonJournalActivityV2Schema,
    t.Object({
      issuer: t.Optional(
        t.String({
          example: 'xstocks',
          description:
            'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
        }),
      ),
      symbol: t.String({ description: 'The symbol of the security involved with the activity' }),
    }),
  ],
  { description: 'Journal entry (stock)' },
)

export const JNLCActivityV2Schema = t.Intersect([CommonJournalActivityV2Schema, t.Object({})], {
  description: 'Journal entry (cash)',
})

export const CSWActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      bank_transaction_id: t.Optional(
        t.String({ format: 'uuid', description: "The bank transaction's ID" }),
      ),
    }),
  ],
  { description: 'Cash withdrawal' },
)

export const FEEActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      execution_id: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
        }),
      ),
      order_id: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
        }),
      ),
      parent_id: t.Optional(
        t.String({
          format: 'uuid',
          description:
            "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
        }),
      ),
      swap_rate: t.Optional(
        t.String({
          description: 'Exchange rate on the fee. Sent when the fee has a non-zero rate.',
        }),
      ),
    }),
  ],
  { description: 'Fee' },
)

export const MEMActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({ transfer_id: t.String({ format: 'uuid', description: "The transfer's ID" }) }),
  ],
  { description: 'Instant funding memopost' },
)

export const OCTActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      symbol: t.String({
        description: 'The symbol of the asset involved with the on chain transaction',
      }),
      transfer_id: t.String({
        format: 'uuid',
        description: 'The transfer ID of the associated deposit or withdrawal',
      }),
    }),
  ],
  { description: 'On chain transaction (blockchain deposit/withdrawal)' },
)

export const FXTRDActivityV2Schema = t.Intersect(
  [
    CommonNTAActivityV2Schema,
    t.Object({
      order_id: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Order ID of the conversion, when the activity has one.',
        }),
      ),
      swap_rate: t.Optional(
        t.String({
          description:
            'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
        }),
      ),
    }),
  ],
  { description: 'Currency conversion.' },
)

export const ActivityV2DetailNTASchema = t.Union([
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
])

export const ActivityEventV2Schema = t.Intersect(
  [
    ActivityEventV2CommonFieldsSchema,
    t.Object({ details: t.Union([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]) }),
  ],
  {
    title: 'ActivityEventV2',
    description: 'Represents an account activity, sent over the Event Streaming API.',
  },
)

export const ActivityTypeFilterSchema = t.UnionEnum(
  [
    'ACATC',
    'ACATS',
    'ALLOC',
    'CFEE',
    'CGD',
    'CIL',
    'CSD',
    'CSR',
    'CSW',
    'DIV',
    'DIVCGL',
    'DIVCGS',
    'DIVFEE',
    'DIVFT',
    'DIVNRA',
    'DIVROC',
    'DIVTW',
    'DIVTXEX',
    'DIVWH',
    'DVF',
    'ECEXP',
    'EXTRD',
    'FEE',
    'FIMAT',
    'FXCNV',
    'FXTRD',
    'INT',
    'INTNRA',
    'INTTW',
    'INVPNL',
    'JNL',
    'JNLC',
    'JNLS',
    'MA',
    'MEM',
    'NC',
    'OCT',
    'OPASN',
    'OPCA',
    'OPCSH',
    'OPEXC',
    'OPEXP',
    'OPTRD',
    'PTC',
    'PTR',
    'REO',
    'REORG',
    'SC',
    'SPIN',
    'SPLIT',
    'SUB',
    'SWP',
    'TRD',
    'VOF',
    'WH',
    'FOPT',
    'FILL',
    'MISC',
    'TRANS',
  ],
  {
    title: 'ActivityTypeFilter',
    description:
      'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- **TRANS**\n  Cash transactions (`CSD`, `CSR`, and `CSW`). Filter value only; not returned as an activity type.\n- **MISC**\n  A fixed group of less common activity types, such as `ACATC`, `INT`, and `JNLC`. `FEE`, `CFEE`, `DIV`, `SPLIT`, `SPIN`, `OPCA`, `VOF`, `WH`, `OCT`, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
    default: undefined,
  },
)

export const AdminActionBelongsToKindSchema = t.UnionEnum(['account', 'owner', 'correspondent'], {
  default: undefined,
})

export const AdminActionBelongsToSchema = t.Object(
  { id_reference: t.Optional(t.String()), kind: t.Optional(AdminActionBelongsToKindSchema) },
  {
    title: 'AdminActionBelongsTo',
    description: 'Represents structure of an Identifier for all AdminAction type',
  },
)

export const AdminActionCategorySchema = t.UnionEnum(['accounts', 'order', 'other', 'acats'], {
  description: 'Category of the Admin Action',
  default: undefined,
})

export const AdminActionCreatedByKindSchema = t.UnionEnum(['admin', 'service'], {
  default: undefined,
})

export const AdminActionCreatedBySchema = t.Object(
  { id_reference: t.Optional(t.String()), kind: t.Optional(AdminActionCreatedByKindSchema) },
  {
    title: 'AdminActionCreatedBy',
    description: "Represents structure of an Creator's Identifier for all AdminAction type\n",
  },
)

export const AdminActionTypeSchema = t.UnionEnum(
  [
    'liquidation_admin_event',
    'legacy_note_admin_event',
    'note_admin_event',
    'transaction_cancel_admin_event',
    'acats_status_admin_event',
  ],
  { description: 'Type of the Admin Action', default: undefined },
)

export const AdminActionVisibilitySchema = t.UnionEnum(
  ['internal', 'external', 'correspondent_only'],
  { description: 'Visibility of the Admin Action', default: undefined },
)

export const AdminActionEventGeneralSchema = t.Object(
  {
    at: t.Date({ description: 'Timestamp of event' }),
    belongs_to: t.Optional(AdminActionBelongsToSchema),
    belongs_to_id_reference: t.String({
      description: 'The ID of the entity that this event belongs to',
    }),
    belongs_to_kind: AdminActionBelongsToKindSchema,
    category: AdminActionCategorySchema,
    correspondent: t.String({ description: 'Related correspondent' }),
    created_by: t.Optional(AdminActionCreatedBySchema),
    created_by_id_reference: t.String({
      description: 'The ID of the entity that created this event',
    }),
    created_by_kind: AdminActionCreatedByKindSchema,
    event_id: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description: 'Lexically sortable, monotonically increasing character array',
    }),
    note: t.String({ description: 'Free text form description of the admin action' }),
    replaces_event_id: t.Optional(
      t.String({
        pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
        description: 'Id of the replaced event (optional)',
      }),
    ),
    type: AdminActionTypeSchema,
    visibility: AdminActionVisibilitySchema,
  },
  { title: 'AdminActionEvent', description: 'Represents general fields for all AdminAction type' },
)

export const AdminActionAcatsTransferDirectionSchema = t.UnionEnum(
  ['INCOMING', 'OUTGOING', 'UNSPECIFIED'],
  {
    description:
      'Direction of the ACATS transfer. `UNSPECIFIED` is sent when the direction is not known; use the ACATS endpoints to get the transfer direction.',
    default: undefined,
  },
)

export const AdminActionAcatsTransferTypeSchema = t.UnionEnum(
  ['FULL', 'PARTIAL', 'RCR', 'UNSPECIFIED'],
  {
    description:
      'Type of the ACATS transfer. Note this is a simplified classification and differs from the DTCC transfer type code (`FUL`, `PTR`, ...) returned as `transfer_type` by the ACATS endpoints. `UNSPECIFIED` is sent when the type is not known or does not map to one of the other values; use the ACATS endpoints to get the DTCC transfer type.',
    default: undefined,
  },
)

export const AdminActionAcatsStatusDetailsSchema = t.Object(
  {
    broker_name: t.Optional(
      t.String({ description: 'Name of the contra broker. Omitted if not available.' }),
    ),
    broker_number: t.Optional(
      t.String({
        description: 'DTCC participant number of the contra broker. Omitted if not available.',
      }),
    ),
    dtcc_reject_reason: t.Optional(
      t.String({
        example: 'ACCOUNT_TITLE_MISMATCH',
        description:
          'Rejection reason, as returned by DTCC. Omitted if the transfer has not been rejected by DTCC. Uses the same values as `rejection_details.rejection_reason` on the ACATS transfer; DTCC system rejections may carry additional DTCC system reject reason codes, so treat unknown values as a generic rejection. May already be present on an `IN_PROGRESS` event, before the transfer is marked `REJECTED`.',
      }),
    ),
    dtcc_status: t.Optional(
      t.String({
        example: 'REVIEW',
        description:
          'Transfer status as tracked by DTCC. Omitted until DTCC reports a status for the transfer. Usually one of the values of `status.dtcc_status` on the ACATS transfer; other values may appear, for example in sandbox, so treat unknown values as an intermediate status.',
      }),
    ),
    rejection_message: t.Optional(
      t.String({
        description:
          'Human readable message regarding the reason for the rejection. Omitted if not available.',
      }),
    ),
    transfer_direction: AdminActionAcatsTransferDirectionSchema,
    transfer_status: t.String({
      example: 'IN_PROGRESS',
      description:
        'Transfer status as tracked by Alpaca. Usually one of `PENDING`, `IN_PROGRESS`, `REJECTED` or `SETTLED`, matching `status.transfer_status` on the ACATS transfer. Other values may appear in some cases, so treat unknown values as still in progress and use the ACATS endpoints for the current state.',
    }),
    transfer_type: AdminActionAcatsTransferTypeSchema,
  },
  { description: 'Status details of the ACATS transfer at the time of the event.' },
)

export const AdminActionAcatsStatusSchema = t.Intersect(
  [
    AdminActionEventGeneralSchema,
    t.Object(
      {
        context: t.Object(
          {
            acats_id: t.String({ format: 'uuid', description: 'The ID of the ACATS transfer' }),
            status_details: AdminActionAcatsStatusDetailsSchema,
            transfer_identifier: t.String({
              description:
                'The ACATS control number (identifier) from the DTCC system. Empty until the transfer has been submitted to and acknowledged by DTCC, for example while the transfer is `PENDING`.',
            }),
          },
          { description: 'Variable schema type which depends on the type' },
        ),
        type: t.Optional(
          t.Literal('acats_status_admin_event', {
            description: 'ACATS status discriminator value.',
          }),
        ),
      },
      { title: 'AdminActionContextAcatsStatus' },
    ),
  ],
  {
    example: {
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
    description:
      'Represents structure of an AcatsStatus type AdminAction.\n\nSent for ACATS transfers on accounts of correspondents with ACATS API access, whenever the transfer changes state: when the transfer is created (`PENDING`), when it is approved and submitted to DTCC (`IN_PROGRESS`), on each subsequent DTCC status change, and when it is `REJECTED` or `SETTLED`. Sent for both incoming and outgoing transfers, including transfers not initiated through the ACATS API.\n\nThe same status may be delivered more than once for a transfer. Use `context.acats_id` to correlate events with the transfer returned by the ACATS endpoints.\n',
  },
)

export const AdminActionLegacyNoteSchema = t.Intersect(
  [
    AdminActionEventGeneralSchema,
    t.Object(
      {
        context: t.Object({}, { description: 'Variable schema type which depends on the type' }),
        type: t.Optional(
          t.UnionEnum(['note_admin_event', 'legacy_note_admin_event'], {
            description:
              'Admin note discriminator value. Sent as `note_admin_event`; `legacy_note_admin_event` is accepted for older events.',
            default: undefined,
          }),
        ),
      },
      { title: 'AdminActionContextLegacyNote' },
    ),
  ],
  {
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
    description: 'Represents structure of a LegacyNote type AdminAction',
  },
)

export const AdminActionLiquidationSchema = t.Intersect(
  [
    AdminActionEventGeneralSchema,
    t.Object(
      {
        context: t.Object(
          {
            available_qty: t.Optional(t.String()),
            error: t.Optional(t.String()),
            reason: t.Optional(t.String()),
            requested_qty: t.Optional(t.String()),
            symbol: t.Optional(t.String()),
          },
          { description: 'Variable schema type which depends on the type' },
        ),
        type: t.Optional(
          t.Literal('liquidation_admin_event', { description: 'Liquidation discriminator value.' }),
        ),
      },
      { title: 'AdminActionContextLiquidation' },
    ),
  ],
  {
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
    description: 'Represents structure of a Liquidation type AdminAction',
  },
)

export const AdminActionTransactionCancelSchema = t.Intersect(
  [
    AdminActionEventGeneralSchema,
    t.Object(
      {
        context: t.Object(
          {
            entry_type: t.Optional(t.String()),
            external_id: t.Optional(t.String()),
            transaction_id: t.Optional(t.String({ format: 'uuid' })),
          },
          { description: 'Variable schema type which depends on the type' },
        ),
        type: t.Optional(
          t.Literal('transaction_cancel_admin_event', {
            description: 'Transaction cancel discriminator value.',
          }),
        ),
      },
      { title: 'AdminActionContextTransactionCancel' },
    ),
  ],
  {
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
    description: 'Represents structure of a TransactionCancel type AdminAction',
  },
)

export const AdminConfigurationsSchema = t.Object(
  {
    acct_daily_transfer_limit: t.Optional(
      t.String({ description: 'Override the correspondent level daily transfer limits' }),
    ),
    allow_instant_ach: t.Optional(
      t.Boolean({ description: 'If true, the account is allowed to perform instant ACH' }),
    ),
    disable_algodash_access: t.Optional(
      t.Boolean({ description: 'If true, the account is allowed to access algo dash' }),
    ),
    disable_api_key: t.Optional(
      t.Boolean({ description: "If true, the account's API key will be disabled" }),
    ),
    disable_crypto: t.Optional(
      t.Boolean({ description: 'If true, the account is not allowed to trade cryptos' }),
    ),
    disable_day_trading: t.Optional(
      t.Boolean({
        description:
          'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
      }),
    ),
    disable_fractional: t.Optional(
      t.Boolean({
        description: 'If true, the account cannot create orders for fractional share positions',
      }),
    ),
    disable_shorting: t.Optional(
      t.Boolean({
        description: 'If true the account is not allowed to create short position orders',
      }),
    ),
    incoming_transfers_blocked: t.Optional(
      t.Boolean({ description: 'If true, incoming transfers to this account are rejected' }),
    ),
    max_margin_multiplier: t.Optional(
      t.String({
        description:
          'The max margin multiplier set by admin for this account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
      }),
    ),
    max_options_trading_level: t.Optional(
      t.UnionEnum([0, 1, 2, 3], {
        description:
          'The max options trading level set by admin for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        default: undefined,
      }),
    ),
    outgoing_transfers_blocked: t.Optional(
      t.Boolean({ description: 'If true, outgoing transfers from this account are rejected' }),
    ),
    restrict_to_liquidation_reasons: t.Optional(RestrictToLiquidationReasonsSchema),
  },
  {
    title: 'AdminConfigurations',
    description:
      'These configurations show account properties that are overridden either by Alpaca Broker Operations or an automated process.\n\nThese values cannot be modified by the Broker Partners.\n\nThis schema represents the current, effective value of each configuration (e.g. as returned by the get trading account endpoint). For the shape of the payloads broadcast by the **events** streaming API when these values change, see [AdminConfigurationsEvent](#/components/schemas/AdminConfigurationsEvent).',
  },
)

export const AdvancedInstructionsSchema = t.Object(
  {
    algorithm: t.Optional(
      t.Literal('DMA', {
        example: 'DMA',
        description:
          'The advanced routing algorithm to use for the order. Only `DMA` (Direct Market Access) is supported.',
      }),
    ),
    destination: t.Optional(
      t.UnionEnum(['IEX', 'MEMX'], {
        example: 'IEX',
        description: 'Target exchange for order execution. Required when `algorithm` is `DMA`.',
        default: undefined,
      }),
    ),
    display_qty: t.Optional(
      t.String({
        example: '100',
        description:
          'Maximum shares displayed on the exchange at any time. Must be in round lot increments.',
      }),
    ),
  },
  {
    examples: [{ algorithm: 'DMA', destination: 'IEX', display_qty: '100' }],
    title: 'AdvancedInstructions',
    description:
      'Advanced instructions for Direct Market Access (DMA) routing. When `algorithm` is `DMA`,\nthe order is routed directly to the exchange specified in `destination`. Note that this feature is only\navailable to partners/correspondents who have been enabled for DMA.',
  },
)

export const AssetClassSchema = t.UnionEnum(
  ['us_equity', 'us_option', 'us_index', 'crypto', 'crypto_perp', 'ipo'],
  {
    description:
      'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
    default: undefined,
  },
)

export const AggregatePositionResponseSchema = t.Object(
  {
    asset_type: t.Optional(AssetClassSchema),
    closing_price: t.Optional(
      t.String({ description: 'EOD asset price per share at session close' }),
    ),
    cusip: t.Optional(t.String({ description: "Cusip (9 digits, can start with 0's)" })),
    long_market_value: t.Optional(
      t.String({ description: "Aggregate notional dollar amount of the partner's long positions" }),
    ),
    long_qty: t.Optional(
      t.String({ description: 'Aggregate number of shares that the partner is long' }),
    ),
    num_accounts: t.Optional(
      t.Integer({
        format: 'decimal',
        maximum: 9007199254740991,
        description: 'Number of accounts that have a position in this asset (either long or short)',
      }),
    ),
    short_market_value: t.Optional(
      t.String({
        description: "Aggregate notional dollar amount of the partner's short positions",
      }),
    ),
    short_qty: t.Optional(
      t.String({ description: 'Aggregate number of shares that the partner is short' }),
    ),
    symbol: t.Optional(t.String({ description: 'Symbol of asset' })),
  },
  {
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
    title: '',
  },
)

export const AnnouncementCASubTypeSchema = t.UnionEnum(
  [
    'cash',
    'stock',
    'merger_update',
    'merger_completion',
    'stock_split',
    'unit_split',
    'reverse_split',
    'recapitalization',
    'spinoff',
  ],
  {
    title: '',
    description:
      'Announcements have both a type and a subtype to categorize them. This model represents the lower level abstract "sub types" of Announcement. Please see the AnnouncementCAType model for higher level descriptions of the possible types\n\nPossible values are:\n\n- from the `dividend` type:\n  - **cash**\n\n    A cash payment based on the number of shares the account holds on the record date.\n  - **stock**\n\n    A stock payment based on the number of shares the account holds on the record date.\n\n- from the `merger` type:\n  - **merger_update**\n\n    An update to the terms of an upcoming merger. This can happen any number of times before the merger is completed and can be tracked by using the id parameter.\n\n  - **merger_completion**\n\n    A final update in the terms of the merger in which the initiating_symbol will acquire the target_symbol. Any previous terms updates for this announcement will have the same id value.\n\n- from the `split` type:\n  - **stock_split**\n\n    An increase in the number of shares outstanding with a decrease in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **unit_split**\n\n    A separation of a unit into its component securities. This announcement returns initiating_symbol, target_symbol, old_rate, and new_rate. It does not include the alternate security; that leg is on the corporate-actions and market-data unit-split records.\n  - **reverse_split**\n\n    A decrease in the number of shares outstanding with an increase in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **recapitalization**\n\n    A stock recapitalization, typically used by a company to adjust debt and equity ratios.\n\n- from the `spinoff` type:\n  - **spinoff**\n\n    A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
    default: undefined,
  },
)

export const AnnouncementCATypeSchema = t.UnionEnum(['dividend', 'merger', 'split', 'spinoff'], {
  example: 'dividend',
  title: '',
  description:
    'Announcements have both a type and a subtype to categorize them. This model represents the higher level abstract "types" of Announcement. Please see the AnnouncementCASubType model for finer grain descriptions of the subtypes\n\nPossible values are:\n- dividend\n  can have `cash` and `stock` subtypes\n- merger\n  has `merger_update` and `merger_completion` sub types\n- split\n  has `stock_split`, `unit_split`, `reverse_split`, and `recapitalization` sub types\n- spinoff\n  currently has only the `spinoff` subtype and thus is just this higher level category for now. A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
  default: undefined,
})

export const AnnouncementSchema = t.Object(
  {
    ca_sub_type: AnnouncementCASubTypeSchema,
    ca_type: AnnouncementCATypeSchema,
    cash: t.Union([
      t.String({
        minLength: 1,
        description:
          'The amount of cash to be paid per share held by an account on the record date.',
      }),
      t.Null(),
    ]),
    corporate_action_id: t.String({
      minLength: 1,
      description:
        "ID that remains consistent across all announcements for the same corporate action. Unlike 'id', this can be used to connect multiple announcements to see how the terms have changed throughout the lifecycle of the corporate action event.",
    }),
    declaration_date: t.String({
      minLength: 1,
      description: 'Date the corporate action or subsequent terms update was announced.',
    }),
    ex_date: t.Union([
      t.String({
        minLength: 1,
        description:
          'The first date that purchasing a security will not result in a corporate action entitlement.',
      }),
      t.Null(),
    ]),
    id: t.String({ minLength: 1, description: 'ID that is specific to a single announcement.' }),
    initiating_original_cusip: t.String({
      minLength: 1,
      description: 'CUSIP of the company initiating the announcement.',
    }),
    initiating_symbol: t.String({
      minLength: 1,
      description: 'Symbol of the company initiating the announcement.',
    }),
    new_rate: t.Union([
      t.String({
        minLength: 1,
        description: 'The numerator to determine any quantity change ratios in positions.',
      }),
      t.Null(),
    ]),
    old_rate: t.Union([
      t.String({
        minLength: 1,
        description: 'The denominator to determine any quantity change ratios in positions.',
      }),
      t.Null(),
    ]),
    payable_date: t.String({
      minLength: 1,
      description:
        'The date the announcement will take effect. On this date, account stock and cash balances are expected to be processed accordingly.',
    }),
    record_date: t.Union([
      t.String({
        minLength: 1,
        description:
          'The date an account must hold a settled position in the security in order to receive the corporate action entitlement.',
      }),
      t.Null(),
    ]),
    target_original_cusip: t.Union([
      t.String({
        minLength: 1,
        description: 'CUSIP of the child company involved in the announcement.',
      }),
      t.Null(),
    ]),
    target_symbol: t.Union([
      t.String({
        minLength: 1,
        description: 'Symbol of the child company involved in the announcement.',
      }),
      t.Null(),
    ]),
  },
  {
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
    title: 'Announcement',
    description:
      "The announcements endpoint contains public information on previous and upcoming dividends, mergers, spinoffs, and stock splits.\n\nAnnouncement data is made available through the API as soon as it is ingested by Alpaca, which is typically the following trading day after the declaration date. This provides insight into future account stock position and cash balance changes that will take effect on an announcement's payable date. Additionally, viewing previous announcement details can improve bookkeeping and reconciling previous account cash and position changes.",
  },
)

export const ExchangeSchema = t.UnionEnum(
  [
    'AMEX',
    'ARCA',
    'BATS',
    'NYSE',
    'NASDAQ',
    'NYSEARCA',
    'OTC',
    'TXSE',
    'CRYPTO',
    'ERSX',
    'CRXL',
    'ASCX',
    'INDEX',
    '',
  ],
  {
    example: 'NASDAQ',
    title: 'Exchange',
    description:
      'Represents the exchange where an asset is traded.\n\nFor Stocks:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nFor Crypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nFor crypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
    default: undefined,
  },
)

export const AssetSchema = t.Object(
  {
    attributes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'ptp_no_exception',
            'ptp_with_exception',
            'ipo',
            'has_options',
            'options_late_close',
            'fractional_eh_enabled',
            'overnight_tradable',
            'overnight_halted',
          ],
          { default: undefined },
        ),
        {
          example: ['ptp_no_exception', 'ipo'],
          description:
            "Unique characteristics of the asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
        },
      ),
    ),
    borrow_status: t.Optional(
      t.UnionEnum(['easy_to_borrow', 'hard_to_borrow'], {
        example: 'easy_to_borrow',
        description:
          'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
        default: undefined,
      }),
    ),
    class: AssetClassSchema,
    exchange: ExchangeSchema,
    fractionable: t.Boolean({ example: true, description: 'Asset is fractionable or not' }),
    id: t.String({
      format: 'uuid',
      example: '904837e3-3b76-47ec-b432-046db621571b',
      description:
        'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v1/options/contracts/{symbol_or_id}`.\n',
    }),
    maintenance_margin_requirement: t.Optional(
      t.Number({
        description:
          '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
        deprecated: true,
      }),
    ),
    margin_requirement_long: t.String({
      example: '100',
      description:
        "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
    }),
    margin_requirement_short: t.String({
      example: '30',
      description:
        "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
    }),
    marginable: t.Boolean({ example: true, description: 'Asset is marginable or not' }),
    min_order_size: t.Optional(
      t.String({ description: 'Minimum order size.  Field available for crypto only.' }),
    ),
    min_trade_increment: t.Optional(
      t.String({
        description:
          'Amount a trade quantity can be incremented by. Field available for crypto only.',
      }),
    ),
    name: t.String({
      example: 'Apple Inc. Common Stock',
      description: 'The official name of the asset',
    }),
    price_increment: t.Optional(
      t.String({
        description: 'Amount the price can be incremented by. Field available for crypto only.',
      }),
    ),
    shortable: t.Boolean({ example: true, description: 'Asset is shortable or not' }),
    status: t.UnionEnum(['active', 'inactive'], {
      example: 'active',
      description: 'active or inactive',
      default: undefined,
    }),
    symbol: t.String({ example: 'AAPL', description: 'The symbol of the asset' }),
    tradable: t.Boolean({ example: true, description: 'Asset is tradable on Alpaca or not' }),
  },
  {
    title: 'Asset',
    description:
      'Assets are sorted by asset class, exchange and symbol. Some assets are not tradable with Alpaca. These assets will be marked with the flag tradable=false',
  },
)

export const AssetEntryRequirementsSchema = t.Object(
  {
    regt_long: t.Optional(
      t.String({
        example: '0.5',
        description:
          "The percentage of the asset's market value required as Reg T (2x) buying power to open a long position",
      }),
    ),
    regt_short: t.Optional(
      t.String({
        example: '0.5',
        description:
          "The percentage of the asset's market value required as Reg T (2x) buying power to open a short position",
      }),
    ),
    symbol: t.String({
      example: 'AAPL',
      description: 'The symbol (or asset id) of the requested asset',
    }),
  },
  {
    title: 'AssetEntryRequirements',
    description:
      'Defines the necessary conditions that must be met to initiate a position for a specific asset',
  },
)

export const AuthorizeOAuthTokenResponseSchema = t.Object(
  {
    client_id: t.String({ minLength: 1, description: 'OAuth `client_id`' }),
    code: t.String({ minLength: 1, description: 'OAuth code to exchange with token' }),
    redirect_uri: t.String({ minLength: 1, description: 'Redirect URI of OAuth flow' }),
    scope: t.String({ description: 'Granted scopes' }),
  },
  {
    examples: [
      {
        client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
        code: '912b5502-c983-40f7-a01d-6a66f13a754d',
        redirect_uri: 'http://localhost',
        scope: '',
      },
    ],
    description: '',
  },
)

export const BankAdditionalFieldsSchema = t.Object(
  {
    intermediary_bank1_bic: t.Optional(
      t.String({
        description:
          'The primary intermediary (correspondent) bank to be used when routing the international wire transfer to the beneficiary bank.',
      }),
    ),
    intermediary_bank2_bic: t.Optional(
      t.String({
        description:
          'An additional intermediary bank to be used if the wire transfer requires multiple correspondent banks before reaching the beneficiary bank.',
      }),
    ),
    intermediary_bank3_bic: t.Optional(
      t.String({
        description:
          'A tertiary intermediary bank used in complex international wire routes that require three correspondent banks prior to reaching the beneficiary bank.',
      }),
    ),
  },
  {
    description:
      'Additional wire instructions used to explicitly specify intermediary (correspondent) banks for international wire transfers. If omitted, intermediary banks may be automatically selected by downstream institutions, which can result in delays or additional charges.\n',
  },
)

export const BankSchema = t.Object(
  {
    account_id: t.Optional(t.String({ format: 'uuid' })),
    account_number: t.String(),
    bank_code: t.String({ description: '9-Digit ABA RTN (Routing Number) or BIC' }),
    bank_code_type: t.UnionEnum(['ABA', 'BIC'], {
      description: 'ABA (Domestic) or BIC (International)',
      default: undefined,
    }),
    city: t.Optional(t.String({ description: 'Only for international banks' })),
    country: t.Optional(t.String({ description: 'Only for international banks' })),
    created_at: t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description: 'Format: 2020-01-01T01:01:01Z',
    }),
    extra_fields: t.Optional(BankAdditionalFieldsSchema),
    id: t.String({ format: 'uuid', example: '61e69015-8549-4bfd-b9c3-01e75843f47d' }),
    name: t.String({ description: 'Name of recipient bank' }),
    postal_code: t.Optional(t.String({ description: 'Only for international banks' })),
    state_province: t.Optional(t.String({ description: 'Only for international banks' })),
    status: t.Optional(
      t.UnionEnum(['QUEUED', 'SENT_TO_CLEARING', 'APPROVED', 'REJECTED', 'CANCELED'], {
        description: 'QUEUED, SENT_TO_CLEARING, APPROVED, REJECTED, CANCELED',
        default: undefined,
      }),
    ),
    street_address: t.Optional(t.String({ description: 'Only for international banks' })),
    updated_at: t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description: 'Format: 2020-01-01T01:01:01Z',
    }),
  },
  {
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

export const BatchCreateFundingWalletRequestSchema = t.Object({
  account_ids: t.Optional(
    t.Array(t.String(), {
      description: 'list of UUID account ids which will have funding wallets created',
    }),
  ),
})

export const FundingWalletStatusSchema = t.UnionEnum(['active', 'pending', 'disabled'], {
  description:
    'Status:\n * `active`: The funding wallet is ready\n * `pending`: The funding wallet is being processed\n * `disabled`: The funding wallet is disabled\n',
  default: undefined,
})

export const FundingWalletSchema = t.Object({
  account_id: t.String({ format: 'uuid' }),
  created_at: t.Date(),
  status: FundingWalletStatusSchema,
})

export const BatchCreateFundingWalletResponseSchema = t.Object({
  funding_wallets: t.Optional(t.Array(FundingWalletSchema)),
})

export const BatchJournalRequestSchema = t.Object(
  {
    correspondent: t.Optional(
      t.String({ example: 'LPCA', description: 'The 4-character correspondent code' }),
    ),
    entries: t.Array(
      t.Object({
        amount: t.Union([
          t.String({ description: "Journal amount in the entry's `currency`" }),
          t.Null(),
        ]),
        currency: t.Optional(
          t.Union([
            t.String({
              description:
                "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies. All entries in a batch should use the same currency.",
            }),
            t.Null(),
          ]),
        ),
        description: t.Optional(
          t.String({ description: 'Journal entry description, gets returned in the response' }),
        ),
        qty: t.Optional(t.Union([t.String(), t.Null()])),
        symbol: t.Optional(t.String()),
        to_account: t.String({
          format: 'uuid',
          description: 'The ID of the account that you want to journal funds into',
        }),
        transmitter_account_number: t.Optional(
          t.String({
            description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters',
          }),
        ),
        transmitter_address: t.Optional(
          t.String({
            description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters',
          }),
        ),
        transmitter_financial_institution: t.Optional(
          t.String({
            description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters',
          }),
        ),
        transmitter_name: t.Optional(
          t.String({
            description: 'Only valid for JNLC journals. Null for JNLS. Max 255 characters.',
          }),
        ),
        transmitter_timestamp: t.Optional(t.Date()),
      }),
      {
        minItems: 1,
        description:
          'An array of objects describing which accounts you want to move funds into and how much to move into each account',
      },
    ),
    entry_type: t.Literal('JNLC', { description: 'Only supports `JNLC` for now' }),
    from_account: t.String({
      format: 'uuid',
      description:
        'The account id that is the originator of the funds being moved. Most likely is your Sweep Firm Account',
    }),
  },
  {
    title: 'BatchJournalRequest',
    description:
      'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a request of many Journals out of one account to many others at once.',
  },
)

export const JournalStatusSchema = t.UnionEnum(
  [
    'pending',
    'canceled',
    'executed',
    'activity_created',
    'queued',
    'rejected',
    'deleted',
    'refused',
    'sent_to_clearing',
    'correct',
  ],
  {
    description:
      "Represents the status that a Journal instance can be in.\n\n**Current Values**\n\nqueued\tJournal in queue to be processed. Journal is not processed yet.\n\nsent_to_clearing\tJournal sent to be processed by Alpaca's booking system. The journal is not processed yet.\n\npending\t    Journal pending to be processed as it requires manual approval from Alpaca operations (for example due to hitting JNLC daily limits).\n\nexecuted\tJournal executed and balances updated for both sides of \nthe journal transaction. This is not a final status, journals can be reversed if there is an error.\n\nactivity_created\tNon-trade activity has been created for journal (JNLC v2-only).\n\nrejected\tJournal rejected. Please try again.\n\ncanceled\tJournal canceled. This is a **FINAL** status.\n\nrefused\tJournal refused. Please try again.\n\ndeleted\tJournal deleted. This is a **FINAL** status.\n\ncorrect\tJournal is corrected. Previously executed journal is cancelled and a new journal is corrected amount is created. This is a **FINAL** status.",
    default: undefined,
  },
)

export const TransmitterInfoSchema = t.Object(
  {
    originator_bank_account_number: t.Optional(
      t.String({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      }),
    ),
    originator_bank_name: t.Optional(
      t.String({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      }),
    ),
    originator_city: t.Optional(t.String()),
    originator_country: t.Optional(
      t.String({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      }),
    ),
    originator_full_name: t.Optional(
      t.String({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      }),
    ),
    originator_postal_code: t.Optional(t.String()),
    originator_state: t.Optional(t.String()),
    originator_street_address: t.Optional(t.String()),
    other_identifying_information: t.Optional(
      t.String({
        description:
          "Used to facilitate transfer lookup in the event it is required. Recommended to be the originating bank's reference number for the transfer\n",
      }),
    ),
  },
  {
    description:
      'Information about the transmitter to satisfy travel rule requirements. Required if the requesting correspondent qualifies as a financial institution\n',
  },
)

export const JournalBaseSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ description: 'The creation time when supplied by the endpoint.' }),
    ),
    currency: t.String({ description: 'Currency denomination of the journal.' }),
    description: t.String({ description: 'The journal description.' }),
    from_account: t.String({
      format: 'uuid',
      description: 'The account ID that initiated the journal.',
    }),
    id: t.String({ format: 'uuid', description: 'The journal ID.' }),
    net_amount: t.Union([
      t.String({ description: 'The cash amount, or null when not applicable.' }),
      t.Null(),
    ]),
    price: t.Union([
      t.String({ description: 'The journaled security price, or null when not applicable.' }),
      t.Null(),
    ]),
    qty: t.Union([
      t.String({ description: 'The journaled security quantity, or null when not applicable.' }),
      t.Null(),
    ]),
    settle_date: t.Union([
      t.Date({ description: 'The settlement date, or null until one is assigned.' }),
      t.Null(),
    ]),
    status: JournalStatusSchema,
    symbol: t.Union([
      t.String({ description: 'The journaled security symbol, or null for a cash journal.' }),
      t.Null(),
    ]),
    system_date: t.Union([
      t.Date({ description: 'The booking-system date, or null until one is assigned.' }),
      t.Null(),
    ]),
    to_account: t.String({
      format: 'uuid',
      description: 'The account ID that received the journal.',
    }),
    transmitter_info: t.Optional(TransmitterInfoSchema),
  },
  {
    title: 'JournalBase',
    description: 'Shared response fields returned for cash and securities journals.',
  },
)

export const JNLCSchema = t.Intersect(
  [
    JournalBaseSchema,
    t.Object({
      entry_type: t.Literal('JNLC', { description: 'Cash journal discriminator value.' }),
      transmitter_account_number: t.Optional(
        t.String({
          maxLength: 255,
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
      transmitter_address: t.Optional(
        t.String({
          maxLength: 255,
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
      transmitter_financial_institution: t.Optional(
        t.String({
          maxLength: 255,
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
      transmitter_name: t.Optional(
        t.String({
          maxLength: 255,
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
      transmitter_timestamp: t.Optional(
        t.Date({
          description:
            'Optional for JNLC journals. RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        }),
      ),
    }),
  ],
  {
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
    title: 'JNLC',
    description: 'A cash journal response with all shared Journal fields.',
  },
)

export const BatchJournalResponseJNLCSchema = t.Intersect(
  [
    JNLCSchema,
    t.Object({
      error_message: t.Optional(
        t.String({
          minLength: 1,
          description:
            'Description of why this journal transaction failed. Omitted for successful results.',
        }),
      ),
    }),
  ],
  {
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
    title: 'BatchJournalResponseJNLC',
    description: 'A cash journal result returned by the forward batch endpoint.',
  },
)

export const JNLSSchema = t.Intersect(
  [
    JournalBaseSchema,
    t.Object({
      entry_type: t.Literal('JNLS', { description: 'Securities journal discriminator value.' }),
    }),
  ],
  {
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
    title: 'JNLS',
    description: 'A securities journal response with all shared Journal fields.',
  },
)

export const BatchJournalResponseJNLSSchema = t.Intersect(
  [
    JNLSSchema,
    t.Object({
      error_message: t.Optional(
        t.String({
          minLength: 1,
          description:
            'Description of why this journal transaction failed. Omitted for successful results.',
        }),
      ),
    }),
  ],
  {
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
    title: 'BatchJournalResponseJNLS',
    description:
      'A securities journal result that preserves discriminator-complete batch response modeling, although current public batch requests support JNLC only.',
  },
)

export const BatchJournalResponseSchema = t.Union(
  [BatchJournalResponseJNLCSchema, BatchJournalResponseJNLSSchema],
  {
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
    title: 'BatchJournalResponse',
    description:
      'A forward batch journal result selected by `entry_type`, with an optional non-empty failure message.',
  },
)

export const CIPResultSchema = t.UnionEnum(['clear', 'consider'], {
  title: 'CIPResult',
  description: 'The result of the check. Either `clear` or `consider`.',
  default: undefined,
})

export const CIPStatusSchema = t.UnionEnum(['complete', 'withdrawn'], {
  title: 'CIPStatus',
  description: 'An enum representing the status of the CIPInfo\n\n"complete"\n\n"withdrawn"',
  default: undefined,
})

export const CIPDocumentSchema = t.Object(
  {
    age_validation: t.Optional(CIPResultSchema),
    comprised_document: t.Optional(CIPResultSchema),
    created_at: t.Optional(t.Date({ description: 'Datetime for when this check was done' })),
    data_comparison: t.Optional(CIPResultSchema),
    data_comparison_breakdown: t.Optional(
      t.String({
        description:
          'json object representing the results of the various sub-checks\n          done when calculating the result on `data_comparison`. Example: {"date_of_birth": "clear",\n          "date_of_expiry": "clear" "document_numbers": "clear", "document_type": "clear", "first_name": "clear",\n          "gender": "clear", "issuing_country": "clear", "last_name": "clear"}',
      }),
    ),
    date_of_birth: t.Optional(t.Date({ description: 'Datetime for when this check was done' })),
    date_of_expiry: t.Optional(t.Date({ description: 'Datetime for when this check was done' })),
    document_numbers: t.Optional(
      t.Array(t.String(), { description: 'Number of the document that was checked' }),
    ),
    document_type: t.Optional(t.String({ description: 'Type of the document that was checked' })),
    first_name: t.Optional(t.String({ description: 'First name extracted from the document' })),
    gender: t.Optional(t.String({ description: 'Gender info extracted from the document' })),
    id: t.String({ description: 'Your internal ID of check' }),
    image_integrity: t.Optional(CIPResultSchema),
    image_integrity_breakdown: t.Optional(
      t.String({
        description:
          'json object representing the results of the various sub-checks done\n          when calculating the result on `image_integrity`. Example: example: {"colour_picture": "clear",\n          "conclusive_document_quality": "clear", "image_quality": "clear", "supported_document": "clear"}',
      }),
    ),
    issuing_country: t.Optional(t.String({ description: 'Country for which issued the document' })),
    last_name: t.Optional(t.String({ description: 'Last name extracted from the document' })),
    nationality: t.Optional(t.String({ description: 'Nationality extracted from the document' })),
    police_record: t.Optional(CIPStatusSchema),
    result: t.Optional(CIPResultSchema),
    status: t.Optional(CIPStatusSchema),
    visual_authenticity: t.Optional(
      t.String({
        description:
          'json object representing the various sub-checks done when determining\n          whether visual (non-textual) elements are correct given the document type. Example: {\n          "digital_tampering": "clear", "face_detection": "clear", "fonts": "clear", "original_document_present":\n          "clear", "picture_face_integrity": "clear", "security_features": "clear", "template": "clear"}',
      }),
    ),
  },
  {
    examples: [
      {
        created_at: '2021-06-10T15:37:03Z',
        id: '55B9931A-3BE6-4BC0-9BDD-0B954E4A4632',
        image_integrity: 'clear',
        result: 'clear',
        status: 'complete',
      },
    ],
    description: 'Represents results of checking a document for CIPInfo\n',
  },
)

export const CIPIdentitySchema = t.Object(
  {
    address: t.Optional(CIPResultSchema),
    address_breakdown: t.Optional(
      t.String({
        description:
          'a json object representing the breakdown of the `address` field. For example:\n          {"credit_agencies": {"result": "clear","properties":{"number_of_matches":"1"}}',
      }),
    ),
    created_at: t.Optional(t.String({ description: 'datetime when identity check happened' })),
    date_of_birth: t.Optional(CIPResultSchema),
    date_of_birth_breakdown: t.Optional(
      t.String({
        description:
          'a json object representing the breakdown of the `date_of_birth` field.\n          For example: example: {"credit_agencies":{"result": "clear","properties": {"number_of_matches": "1"}}',
      }),
    ),
    id: t.String({ description: 'Your internal ID of check' }),
    matched_address: t.Optional(CIPResultSchema),
    matched_addresses: t.Optional(
      t.String({ description: 'datetime when identity check happened' }),
    ),
    result: t.Optional(CIPResultSchema),
    sources: t.Optional(CIPResultSchema),
    sources_breakdown: t.Optional(
      t.String({
        description:
          'a json object representing the breakdown of `sources` field. For example:\n          {"total_sources": {"result": "clear","properties": {"total_number_of_sources": "3"}}}',
      }),
    ),
    status: t.Optional(CIPStatusSchema),
    tax_id: t.Optional(CIPResultSchema),
    tax_id_breakdown: t.Optional(
      t.String({ description: 'a json object representing the breakdown of the `tax_id` field' }),
    ),
  },
  {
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

export const CIPKYCSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        description: 'Concatenated street address, city, state and country of applicant',
      }),
    ),
    applicant_name: t.Optional(t.String({ description: 'Given and family name of applicant' })),
    approval_status: t.Optional(
      t.UnionEnum(['approved', 'rejected'], {
        example: 'approved',
        description: 'Approval status of KYC check',
        default: undefined,
      }),
    ),
    approved_at: t.Optional(t.Date({ description: 'Reason for approving this KYC check' })),
    approved_by: t.Optional(t.String({ description: 'Identifier of who approved KYC check' })),
    approved_reason: t.Optional(
      t.String({ description: 'Datetime that this KYC check was approved' }),
    ),
    check_completed_at: t.Optional(t.Date({ description: 'completion datetime of KYC check' })),
    check_initiated_at: t.Optional(t.Date({ description: 'start datetime of KYC check' })),
    country_of_residency: t.Optional(t.String({ description: 'country for `address` field' })),
    date_of_birth: t.Optional(t.Date({ description: 'DOB of applicant' })),
    email_address: t.Optional(t.String({ description: 'email address of applicant' })),
    id: t.String({ format: 'uuid', description: 'Your internal ID of check' }),
    ip_address: t.Optional(
      t.String({ description: 'IP address of applicant at time of KYC check' }),
    ),
    kyc_completed_at: t.Optional(
      t.Date({ description: 'Datetime that KYC check was completed at' }),
    ),
    nationality: t.Optional(t.String({ description: 'nationality of applicant' })),
    postal_code: t.Optional(t.String({ description: 'postal code for `address` field' })),
    risk_categories: t.Optional(
      t.Array(t.String(), {
        description: 'The list of risk categories returned by the KYC provider or assessed',
      }),
    ),
    risk_level: t.Optional(
      t.String({ description: 'Overall risk level returned by KYC provider or assessed' }),
    ),
    risk_score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Overall risk score returned by KYC provider or assessed',
      }),
    ),
  },
  {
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
    title: 'CIPKYCInfo',
    description: 'Represents Know Your Customer (KYC) info for a CIPInfo',
  },
)

export const CIPPhotoSchema = t.Object(
  {
    created_at: t.Optional(t.String({ description: 'datetime of when the check happened' })),
    face_comparison: t.Optional(CIPResultSchema),
    face_comparison_breakdown: t.Optional(
      t.String({
        description:
          'a json object representing the breakdown of sub-checks done in\n          `face_comparison`. Example: {"face_match":{"result": "clear","properties":{"score": "80"}}}',
      }),
    ),
    id: t.String({ description: 'Your internal ID of the check' }),
    image_integrity: t.Optional(CIPResultSchema),
    image_integrity_breakdown: t.Optional(
      t.String({
        description:
          'a json object representing the breakdown of sub-checks done in\n          `image_integrity`. Example  {"face_detected":{"result": "clear"},"source_integrity": {"result": "clear"}}',
      }),
    ),
    result: t.Optional(CIPResultSchema),
    status: t.Optional(
      t.UnionEnum(['complete', 'withdrawn'], {
        description: 'Overall status of the check. Either `complete` or `withdrawn`.',
        default: undefined,
      }),
    ),
    visual_authenticity: t.Optional(CIPResultSchema),
    visual_authenticity_breakdown: t.Optional(
      t.String({
        description:
          'a json object representing the breakdown of sub-checks don in\n          `visual_authenticity`. Example {"spoofing_detection": {"result": "clear","properties": {"score": "26"}}}}',
      }),
    ),
  },
  {
    examples: [
      {
        created_at: '2021-06-10T15:37:03Z',
        face_comparison: 'clear',
        id: '0DD13020-F0FD-4B5A-B58F-BC1885E90A6D',
        result: 'clear',
        status: 'complete',
      },
    ],
    description: 'Represents the results of checking a Photo for CIPInfo',
  },
)

export const CIPProviderSchema = t.String({
  title: 'CIPProvider',
  description:
    'KYC provider name. Examples:\n\n"alloy"   - ALLOY\n"trulioo" - TRULIOO\n"onfido"  - ONFIDO\n"veriff"  - VERIFF\n"jumio"   - JUMIO\n"getmati" - GETMATI',
})

export const CIPWatchlistSchema = t.Object(
  {
    adverse_media: t.Optional(CIPResultSchema),
    created_at: t.Optional(t.String({ description: 'datetime when check happened' })),
    id: t.String({ description: 'Your internal ID of check' }),
    monitored_lists: t.Optional(CIPResultSchema),
    politically_exposed_person: t.Optional(CIPResultSchema),
    records: t.Optional(
      t.String({ description: 'a json object. Example [{"text": "Record info"}]' }),
    ),
    result: t.Optional(CIPResultSchema),
    sanction: t.Optional(CIPResultSchema),
    status: t.Optional(CIPStatusSchema),
  },
  {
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
    description:
      'Represents the result of checking to see if the applicant is in any watchlists for a CIPInfo',
  },
)

export const CIPInfoSchema = t.Object(
  {
    account_id: t.Optional(
      t.String({ format: 'uuid', description: 'UUID of the Account instance this CIPInfo is for' }),
    ),
    created_at: t.Optional(t.Date()),
    document: t.Optional(CIPDocumentSchema),
    id: t.Optional(t.String({ format: 'uuid', description: 'ID of this CIPInfo' })),
    identity: t.Optional(CIPIdentitySchema),
    kyc: t.Optional(CIPKYCSchema),
    photo: t.Optional(CIPPhotoSchema),
    provider_name: t.Optional(
      t.Array(CIPProviderSchema, {
        description: 'List of KYC providers this information came from',
      }),
    ),
    updated_at: t.Optional(t.Date()),
    watchlist: t.Optional(CIPWatchlistSchema),
  },
  {
    title: 'CIPInfo',
    description: 'Customer Identification Program (CIP) information for an account applicant.',
  },
)

export const ClosePositionErrorSchema = t.Object(
  {
    available: t.Optional(
      t.String({
        description:
          'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
      }),
    ),
    code: t.String({
      description:
        'Alpaca error code, such as `"40310000"`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
    }),
    existing_qty: t.Optional(
      t.String({
        description:
          'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
      }),
    ),
    held_for_options: t.Optional(
      t.String({
        description:
          'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
      }),
    ),
    held_for_orders: t.Optional(
      t.String({
        description:
          'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
      }),
    ),
    message: t.String({ description: 'Human-readable reason for the rejection.' }),
    symbol: t.Optional(
      t.String({
        description:
          'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
      }),
    ),
  },
  {
    additionalProperties: t.String(),
    title: 'Close Position Error',
    description:
      "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  },
)

export const CommissionTypeSchema = t.UnionEnum(['notional', 'qty', 'bps'], {
  example: 'qty',
  title: 'CommissionType',
  description:
    'An enum to select how to interpret the value provided in the commission field.\n\n- notional:\nCharge commission on a per order basis. (When the `commission_type` field is omitted from the order request, this is used as the default, except for `mleg` orders.)\nNot supported for `mleg` orders.\n\n- qty:\nCharge commission on a per qty/contract basis, pro rated.\nFor `mleg` orders, this is the only supported type and is required whenever `commission` is non-zero. Omitting `commission`, or sending `0`, is accepted as no commission. The rate is charged per option contract in the strategy.\n\n- bps:\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nCommission value in bps can have up to two decimal places.\nNot supported for `mleg` orders.',
  default: 'notional',
})

export const CorrespondentLimitSchema = t.Object({
  amount_available: t.Optional(t.String()),
  amount_in_use: t.Optional(t.String()),
  amount_limit: t.Optional(t.String()),
})

export const CountryInfoSchema = t.Object(
  {
    crypto_risk_rating: t.UnionEnum(['low', 'medium', 'high', 'restricted', 'prohibited'], {
      description: 'crypto risk rating of the country',
      default: undefined,
    }),
    crypto_supported_states: t.Optional(
      t.Array(t.String({ description: 'the state code defined by ISO 3166-2' }), {
        description: 'states where Alpaca supports crypto trading',
      }),
    ),
    full_name: t.String({
      minLength: 1,
      example: 'Åland Islands',
      description: 'The full name of the country defined by ISO 3166-1',
    }),
    securities_risk_rating: t.UnionEnum(['low', 'medium', 'high', 'restricted', 'prohibited'], {
      description: 'the securities risk rating of the country',
      default: undefined,
    }),
  },
  { title: 'CountryInfo', description: 'Represents the info for a country.' },
)

export const CountryInfosSchema = t.Record(t.String(), CountryInfoSchema, {
  title: 'CountryInfos',
  description:
    'Represents the info for countries as a map where the keys are the ISO 3166 country codes.',
})

export const CreateACHRelationshipRequestSchema = t.Object(
  {
    account_owner_name: t.String({ minLength: 1 }),
    bank_account_number: t.String({
      minLength: 1,
      description: 'In sandbox, this still must be a valid format',
    }),
    bank_account_type: t.UnionEnum(['CHECKING', 'SAVINGS'], {
      description: 'Must be `CHECKING` or `SAVINGS`',
      default: undefined,
    }),
    bank_routing_number: t.String({
      minLength: 1,
      description: 'In sandbox, this still must be a valid format',
    }),
    instant: t.Optional(t.Boolean()),
    nickname: t.Optional(t.String({ minLength: 1 })),
    processor_token: t.Optional(
      t.String({ description: 'If using Plaid, you can specify a Plaid processor token here ' }),
    ),
  },
  {
    title: 'CreateACHRelationshipRequest',
    description:
      'Represents the fields used in creation of a new ACHRelationship.\n\nYou can create an ACHRelationship by passing the required fields here or if you have an account with Plaid you can use our integration with Plaid to create a relationship.\n\nPlease see the documentation [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#plaid-integration-for-bank-transfers) for more info on using Plaid with Alpaca',
  },
)

export const PerAccountAgreementTypeSchema = t.UnionEnum(
  [
    'account_agreement',
    'customer_agreement',
    'options_agreement',
    'master_securities_lending_agreement',
    'crypto_agreement',
    'dvp_customer_agreement',
    'etc_agreement',
    'joint_account_agreement',
  ],
  {
    example: 'customer_agreement',
    title: 'PerAccountAgreementType',
    description:
      'Per-account agreement types. These agreements are tied to a specific trading\naccount and require an `account_id`.\n',
    default: undefined,
  },
)

export const CreateAccountAgreementRequestSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      example: 'd7e8f9a0-b1c2-3d4e-5f67-890123456789',
      description:
        'The account associated with this agreement. Required for per-account agreements.',
    }),
    agreement: PerAccountAgreementTypeSchema,
    ip_address: t.String({
      example: '192.168.1.100',
      description: 'The IP address from which the agreement was signed',
    }),
    party_id: t.String({
      format: 'uuid',
      example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
      description: 'The party signing the agreement',
    }),
    revision: t.Optional(
      t.String({
        example: '19.2024.01',
        description:
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\n',
      }),
    ),
    signed_at: t.Date({
      example: '2024-01-15T11:00:00Z',
      description: 'The timestamp when the agreement was signed',
    }),
    signer_party_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '550e8400-e29b-41d4-a716-446655440003',
        description:
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'CreateAccountAgreementRequest',
    description:
      'Request to create a per-account agreement. Per-account agreements are tied to a\nspecific trading account and require an `account_id`.\n',
  },
)

export const PartyAgreementTypeSchema = t.UnionEnum(
  [
    'margin_agreement',
    'certifications_and_resolutions_statement',
    'nasdaq_agreement',
    'nyse_agreement',
    'oauth_api_agreement',
    'opra_agreement',
    'trusted_contact_consent',
    'custodian_customer_agreement',
  ],
  {
    example: 'certifications_and_resolutions_statement',
    title: 'PartyAgreementType',
    description:
      'Per-party agreement types. These agreements are signed at the party level\nand do not require an `account_id`.\n',
    default: undefined,
  },
)

export const CreatePartyAgreementRequestSchema = t.Object(
  {
    agreement: PartyAgreementTypeSchema,
    ip_address: t.String({
      example: '10.0.0.50',
      description: 'The IP address from which the agreement was signed',
    }),
    party_id: t.String({
      format: 'uuid',
      example: 'e4d3c2b1-a098-7654-3210-fedcba987654',
      description: 'The party signing the agreement',
    }),
    revision: t.Optional(
      t.String({
        example: '01.2024.02',
        description:
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\nNot supported for `nasdaq_agreement`, `nyse_agreement`, or `oauth_api_agreement`;\nsending `revision` for these types returns `400`, and the response omits it.\n',
      }),
    ),
    signed_at: t.Date({
      example: '2024-08-18T14:00:00Z',
      description: 'The timestamp when the agreement was signed',
    }),
    signer_party_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c',
        description:
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'CreatePartyAgreementRequest',
    description:
      'Request to create a per-party agreement. Per-party agreements are signed at the\nparty level and do not require an `account_id`. The `account_id` field is not allowed.\n',
  },
)

export const CreateAgreementRequestSchema = t.Union(
  [CreatePartyAgreementRequestSchema, CreateAccountAgreementRequestSchema],
  {
    title: 'CreateAgreementRequest',
    description:
      'Request to create a signed agreement for a party.\n\nThis is a sum type with two variants:\n- `CreatePartyAgreementRequest`: for per-party agreements (no `account_id`)\n- `CreateAccountAgreementRequest`: for per-account agreements (`account_id` required)\n\nThe correct variant is determined by the agreement type and presence of `account_id`.\n',
  },
)

export const CreateBankRequestSchema = t.Object(
  {
    account_number: t.String(),
    bank_code: t.String({ description: '9-Digit ABA RTN (Routing Number) or BIC' }),
    bank_code_type: t.UnionEnum(['ABA', 'BIC'], {
      description: 'ABA (Domestic) or BIC (International)',
      default: undefined,
    }),
    city: t.Optional(
      t.String({ description: 'Only for international banks, ie if bank_code_type = BIC' }),
    ),
    country: t.Optional(
      t.String({ description: 'Only for international banks, ie if bank_code_type = BIC' }),
    ),
    extra_fields: t.Optional(BankAdditionalFieldsSchema),
    name: t.String({ description: 'Name of recipient bank' }),
    postal_code: t.Optional(
      t.String({
        description:
          'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
      }),
    ),
    state_province: t.Optional(
      t.String({ description: 'Only for international banks, ie if bank_code_type = BIC' }),
    ),
    street_address: t.Optional(
      t.String({ description: 'Only for international banks, ie if bank_code_type = BIC' }),
    ),
  },
  {
    title: 'CreateBankRequest',
    description:
      'Represents the possible fields to send when creating a new associated Bank resource for an account',
  },
)

export const CreateCryptoTransferRequestSchema = t.Object(
  {
    address: t.String({ description: 'The destination wallet address' }),
    amount: t.String({
      description:
        "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
    }),
    asset: t.String(),
    chain: t.Optional(
      t.UnionEnum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'], {
        description: 'Optional chain identifier. The blockchain network used for the withdrawal.',
        default: undefined,
      }),
    ),
  },
  { title: 'CreateCryptoTransferRequest' },
)

export const FundingDetailPaymentTypeSchema = t.UnionEnum(['swift_wire', 'local_rails'], {
  description: 'Status:\n * `swift_wire`: SWIFT wire\n * `local_rails`: Local scheme\n',
  default: undefined,
})

export const CreateFundingWalletWithdrawalRequestSchema = t.Object({
  desired_currency: t.Optional(t.String()),
  fee_inclusive: t.Optional(
    t.Boolean({
      description:
        "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
      default: false,
    }),
  ),
  payment_type: t.Optional(FundingDetailPaymentTypeSchema),
  usd_amount: t.Optional(t.String()),
})

export const CreateIFTransferRequestSchema = t.Object(
  { account_no: t.String(), amount: t.String(), source_account_no: t.String() },
  { description: 'Request to create a new instant funding transfer\n' },
)

export const SettlementAccountSchema = t.Object({
  account_number: t.String({ description: 'The account number of the client account to settle\n' }),
  amount: t.String(),
  transmitter_info: TransmitterInfoSchema,
})

export const JITAssetClassSchema = t.UnionEnum(['crypto', 'us_equity'], {
  description:
    'Values:\n * `crypto`: Used to identify a crypto only account\n * `us_equity`: Used to identify an account that trades US equities, or both crypto and\n  US equities.\n',
  default: undefined,
})

export const CreateJITSettlementRequestSchema = t.Object(
  {
    accounts: t.Array(SettlementAccountSchema),
    additional_info: t.Optional(
      t.String({
        description:
          'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
      }),
    ),
    asset_class: JITAssetClassSchema,
    currency: t.String({
      description:
        'The currency of the settlement. All accounts identified should have this base currency.\n',
    }),
  },
  {
    description:
      'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account.\n',
  },
)

export const JournalEntryTypeSchema = t.UnionEnum(['JNLC', 'JNLS'], {
  title: '',
  description:
    'This enum represents the various kinds of Journal alpaca supports.\n\nCurrent values are:\n\n- **JNLC**\n\n  Journal Cash between accounts\n\n- **JNLS**\n\n  Journal Securities between accounts',
  default: undefined,
})

export const CreateJournalRequestSchema = t.Object(
  {
    amount: t.Optional(t.String({ description: 'Required if `entry_type` = `JNLC`' })),
    currency: t.Optional(
      t.String({
        description:
          "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 1024,
        description:
          'Max 1024 characters. Can include fixtures for amounts that are above the transaction limit',
      }),
    ),
    entry_type: JournalEntryTypeSchema,
    from_account: t.String({
      format: 'uuid',
      minLength: 1,
      description: 'The account_id you wish to journal from',
    }),
    qty: t.Optional(t.String({ description: 'Required if `entry_type` = `JNLS`' })),
    symbol: t.Optional(t.String({ description: 'Required if `entry_type` = `JNLS`' })),
    to_account: t.String({
      format: 'uuid',
      minLength: 1,
      description: 'The account_id you wish to journal to',
    }),
    transmitter_account_number: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_address: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_financial_institution: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_name: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_timestamp: t.Optional(
      t.Date({
        description:
          'RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
  },
  {
    examples: [
      {
        amount: '51',
        description: 'Move cash to a customer account',
        entry_type: 'JNLC',
        from_account: '7c891489-574f-4f9a-82f0-4082a07f4736',
        to_account: '2d47a229-0c25-40a2-8cc7-b2c8821ff93a',
      },
    ],
    description:
      'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a Journal\n\nFixture Rules\n\n- No Fixtures\n  - anything below limit is executed immediately\n  - anything above limit is pending until executed at EOD,\n- With Fixtures\n  - any status = rejected will be rejected EOD\n  - any status = pending will be pending forever',
  },
)

export const PositionIntentSchema = t.UnionEnum(
  ['buy_to_open', 'buy_to_close', 'sell_to_open', 'sell_to_close'],
  {
    example: 'buy_to_open',
    title: 'PositionIntent',
    description: 'Represents the desired position strategy.',
    default: undefined,
  },
)

export const OrderSideSchema = t.UnionEnum(['buy', 'sell'], {
  example: 'buy',
  description:
    'Represents what side of the transaction an order was on. Required for all order classes except for `mleg`.',
  default: undefined,
})

export const MLegOrderLegSchema = t.Object(
  {
    position_intent: t.Optional(PositionIntentSchema),
    ratio_qty: t.String({
      example: '1',
      description:
        'proportional quantity of this leg in relation to the overall multileg order qty',
    }),
    side: t.Optional(OrderSideSchema),
    symbol: t.String({ description: 'symbol or asset ID to identify the asset to trade' }),
  },
  {
    title: 'MLegOrderLeg',
    description:
      'Represents an individual leg of a multileg options order.\n\n`commission`, `commission_type`, and `commission_bps` are ignored on a leg and have no effect. Set `commission` and `commission_type` on the parent order.',
  },
)

export const OrderClassSchema = t.UnionEnum(['simple', 'bracket', 'oco', 'oto', 'mleg', ''], {
  example: '',
  description:
    'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
  default: undefined,
})

export const TimeInForceSchema = t.UnionEnum(['day', 'gtc', 'opg', 'cls', 'ioc', 'fok'], {
  example: 'gtc',
  title: 'TimeInForce',
  description:
    'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled.',
  default: undefined,
})

export const OrderTypeSchema = t.UnionEnum(
  ['market', 'limit', 'stop', 'stop_limit', 'trailing_stop'],
  {
    example: 'market',
    title: 'OrderType',
    description:
      "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Options Multileg trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
    default: undefined,
  },
)

export const CreateOrderRequestSchema = t.Object({
  advanced_instructions: t.Optional(AdvancedInstructionsSchema),
  client_order_id: t.Optional(
    t.String({
      maxLength: 128,
      example: 'eb9e2aaa-f71a-4f51-b5b4-52a6c565dad4',
      description:
        'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
    }),
  ),
  commission: t.Optional(
    t.String({ example: '1.0', description: 'The commission you want to collect from the user.' }),
  ),
  commission_bps: t.Optional(
    t.String({
      example: '10',
      description:
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
      deprecated: true,
    }),
  ),
  commission_type: t.Optional(CommissionTypeSchema),
  extended_hours: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
    }),
  ),
  instructions: t.Optional(t.String()),
  legs: t.Optional(
    t.Array(MLegOrderLegSchema, { maxItems: 4, description: 'list of order legs (<= 4)' }),
  ),
  limit_price: t.Optional(
    t.String({
      example: '3.14',
      description:
        'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
    }),
  ),
  notional: t.Optional(
    t.String({
      example: '3',
      description:
        'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
    }),
  ),
  order_class: t.Optional(OrderClassSchema),
  position_intent: t.Optional(PositionIntentSchema),
  qty: t.Optional(
    t.String({
      example: '4.124',
      description:
        '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
    }),
  ),
  side: t.Optional(OrderSideSchema),
  source: t.Optional(t.String()),
  stop_loss: t.Optional(
    t.Object(
      {
        limit_price: t.Optional(t.String({ example: '3.14' })),
        stop_price: t.Optional(t.String({ example: '3.14' })),
      },
      { description: 'Takes in a string/number values for stop_price and limit_price' },
    ),
  ),
  stop_price: t.Optional(
    t.String({ example: '3.14', description: 'Required if type is stop or stop_limit' }),
  ),
  subtag: t.Optional(t.String()),
  swap_fee_bps: t.Optional(t.String()),
  symbol: t.Optional(
    t.String({
      example: 'AAPL',
      description:
        'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
    }),
  ),
  take_profit: t.Optional(
    t.Object(
      { limit_price: t.Optional(t.String({ example: '3.14' })) },
      { description: 'Takes in a string/number value for limit_price' },
    ),
  ),
  time_in_force: TimeInForceSchema,
  trail_percent: t.Optional(
    t.String({
      example: '5.0',
      description: 'If type is trailing_stop, then one of trail_price or trail_percent is required',
    }),
  ),
  trail_price: t.Optional(
    t.String({
      example: '3.14',
      description: 'If type is trailing_stop, then one of trail_price or trail_percent is required',
    }),
  ),
  type: OrderTypeSchema,
})

export const SettlementTransferSchema = t.Object({
  instant_transfer_id: t.String({ format: 'uuid' }),
  transmitter_info: TransmitterInfoSchema,
})

export const CreateSettlementRequestSchema = t.Object(
  {
    additional_info: t.Optional(
      t.String({
        description:
          'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
      }),
    ),
    transfers: t.Array(SettlementTransferSchema),
  },
  {
    description:
      'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account as well as the transmitter information.\n',
  },
)

export const CreateSimulatedIncomingWireRequestSchema = t.Object(
  {
    amount: t.String({
      example: '1000.00',
      description: 'Amount of the incoming wire. Must be greater than 0.',
    }),
    currency: t.Optional(CurrencySchema),
    delay_until: t.Optional(
      t.Union([
        t.Date({
          example: '2026-11-10T14:00:00Z',
          description:
            'Accepted and returned in the response, but not currently used. The wire is processed on the next worker run regardless of this value.',
        }),
        t.Null(),
      ]),
    ),
    wire_instructions: t.String({
      pattern: 'FFC [0-9A-Za-z]{4}[-\\s]?[0-9A-Za-z]{9}',
      example: 'FFC TEST-123456789',
      description:
        'Must contain an FFC (For Further Credit) string identifying the destination account, in the form `FFC <correspondent>-<account_number>`. The hyphen can also be a space or omitted. Text before or after the FFC string is ignored.\n\n`<correspondent>` must be your 4-character correspondent code, and `<account_number>` must be the 9-character account number of one of your accounts. Only the first 9 characters after the correspondent code are read as the account number.',
    }),
  },
  {
    title: 'CreateSimulatedIncomingWireRequest',
    description:
      'Request body for simulating an incoming wire transfer in the sandbox environment.\n\n`currency` defaults to `USD` when omitted and must match the base currency of the destination account. Supported currencies are `AUD`, `CAD`, `CHF`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `TRY`, and `USD`. Other currencies are rejected with `422`.',
  },
)

export const TransferDirectionSchema = t.UnionEnum(['INCOMING', 'OUTGOING'], {
  example: 'INCOMING',
  description:
    "- **INCOMING**\nFunds incoming to user's account (deposit).\n- **OUTGOING**\nFunds outgoing from user's account (withdrawal).\n",
  default: undefined,
})

export const FeePaymentMethodSchema = t.UnionEnum(['user', 'invoice'], {
  title: 'FeePaymentMethod',
  description:
    'Only outgoing wire fees are currently supported for automated processing.\n\n\n**user**\tThe end user will pay any applicable fees\n**invoice**\tAny applicable fees will be billed to the client in the following monthly invoice',
  default: undefined,
})

export const TransferIRATaxWithholdingSchema = t.Object({
  fed_pct: t.Optional(t.String({ example: '10.25' })),
  state_pct: t.Optional(t.String({ example: '8.25' })),
})

export const TransferIRASchema = t.Object(
  {
    distribution_reason: t.Optional(t.String({ example: 'normal' })),
    tax_withholding: t.Optional(TransferIRATaxWithholdingSchema),
    tax_year: t.Optional(t.String({ example: '2024' })),
  },
  { description: 'This field is used for IRA Account only' },
)

export const TransferTypeSchema = t.UnionEnum(['ach', 'wire'], {
  example: 'ach',
  title: 'TransferType',
  description:
    '- **ach**\nTransfer via ACH (US Only). Supports both `INCOMING` (deposit) and `OUTGOING` (withdrawal) directions.\n- **wire**\nTransfer via wire. `OUTGOING` (withdrawal) only.\n',
  default: undefined,
})

export const CreateTransferRequestSchema = t.Object(
  {
    additional_information: t.Optional(
      t.Union([t.String({ description: 'Additional details for when type = `wire`' }), t.Null()]),
    ),
    amount: t.String({ description: 'Must be > 0.00' }),
    bank_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
      }),
    ),
    direction: TransferDirectionSchema,
    fee_payment_method: t.Optional(FeePaymentMethodSchema),
    ira: t.Optional(TransferIRASchema),
    relationship_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
      }),
    ),
    transfer_type: TransferTypeSchema,
  },
  {
    title: 'CreateTransferRequest',
    description:
      '[See main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#creating-a-transfer-entity)',
  },
)

export const CreateWatchlistRequestSchema = t.Object(
  {
    name: t.String({ description: 'The watchlist name' }),
    symbols: t.Array(t.String({ example: '["AAPL", "TSLA", "AAPL250620C00100000"]' }), {
      description:
        'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
    }),
  },
  {
    title: 'CreateWatchlistRequest',
    description:
      'This model represents the fields you can specify when Creating or Updating/Replacing a Watchlist',
  },
)

export const CryptoTransferStatusSchema = t.UnionEnum(['PROCESSING', 'FAILED', 'COMPLETE'], {
  example: 'PROCESSING',
  default: undefined,
})

export const CryptoTransferSchema = t.Object(
  {
    amount: t.Optional(
      t.String({ description: 'Amount of transfer denominated in the underlying crypto asset' }),
    ),
    asset: t.Optional(
      t.String({ description: 'Symbol of crypto asset for given transfer (e.g. BTC)' }),
    ),
    chain: t.Optional(t.String({ description: 'Underlying network for given transfer' })),
    created_at: t.Optional(t.Date({ description: 'Timestamp when transfer was created' })),
    direction: t.Optional(TransferDirectionSchema),
    fees: t.Optional(t.String()),
    from_address: t.Optional(t.String({ description: 'Originating address of the transfer' })),
    id: t.Optional(t.String({ format: 'uuid', description: 'The crypto transfer ID' })),
    network_fee: t.Optional(t.String()),
    status: t.Optional(CryptoTransferStatusSchema),
    to_address: t.Optional(t.String({ description: 'Destination address of the transfer' })),
    tx_hash: t.Optional(t.String({ description: 'On-chain transaction hash (e.g. 0xabc...xyz)' })),
    usd_value: t.Optional(t.String({ description: 'Equivalent USD value at time of transfer' })),
  },
  {
    description:
      "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
  },
)

export const CryptoWalletSchema = t.Object({
  address: t.Optional(t.String()),
  chain: t.Optional(t.String()),
  created_at: t.Optional(t.Date({ description: 'Timestamp (RFC3339) of account creation.' })),
})

export const DailyCashInterestSchema = t.Object({
  account_accrued_interest: t.Optional(t.String({ example: '1.2152' })),
  account_id: t.Optional(
    t.String({ format: 'uuid', example: '02e5c5ba-36d2-467a-8699-81dc24271291' }),
  ),
  account_rate_bps: t.Optional(t.Integer({ maximum: 9007199254740991, example: 423 })),
  apr_tier_id: t.Optional(
    t.String({ format: 'uuid', example: '13d149c8-d620-43e0-978b-88af8abb2ef1' }),
  ),
  apr_tier_name: t.Optional(t.String({ example: 'gold' })),
  cash_balance: t.Optional(t.String({ example: '10485.76' })),
  correspondent_fee: t.Optional(t.String({ example: '0.0718' })),
  correspondent_rate_bps: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
  currency: t.Optional(t.String({ example: 'USD' })),
  date: t.Optional(t.Date({ example: '2024-09-27' })),
})

export const DailyTradingLimitSchema = t.Object(
  {
    cash_held: t.Optional(
      t.String({
        example: '20000',
        description:
          'Cash reserved for open cash-secured put positions. Only present in the response when the correspondent has at least one open cash-secured put; the field is omitted from the response otherwise (including for options-enabled correspondents with no open cash-secured puts).',
      }),
    ),
    correspondent: t.Optional(
      t.String({ example: 'EXMP', description: 'The correspondent code the limits apply to.' }),
    ),
    daily_net_limit: t.Optional(
      t.String({
        example: '1000000',
        description:
          'The daily net buying limit for the correspondent; further buying is halted once the in_use_limit limit reaches this value.',
      }),
    ),
    executed_buys: t.Optional(
      t.String({
        example: '55',
        description:
          'Cumulative cash value of executed buy activity contributing to the in-use limit since the last reset.',
      }),
    ),
    executed_sells: t.Optional(
      t.String({
        example: '0',
        description:
          'Cumulative cash value of executed sell activity offsetting the in-use limit since the last reset.',
      }),
    ),
    in_use_limit: t.Optional(
      t.String({
        example: '55',
        description:
          'Real-time net amount currently consuming the daily limit. Equal to `executed_buys` − `executed_sells` + `open_buys` − `open_sells` (+ `cash_held` when a cash-secured put is open). Resets at the start of the next trading day at 8.00 PM ET.',
      }),
    ),
    open_buys: t.Optional(
      t.String({
        example: '0',
        description:
          'Reserved cash value of currently open buy orders (limit price for limit orders, notional or estimated mid for market orders) contributing to the in-use limit.',
      }),
    ),
    open_sells: t.Optional(
      t.String({
        example: '0',
        description:
          'Reserved cash value of currently open sell orders offsetting the in-use limit.',
      }),
    ),
  },
  {
    title: 'DailyTradingLimit',
    description:
      'Correspondent-level daily net buying limit and the real-time amount currently consuming it.',
  },
)

export const DemoFundingTransferSchema = t.Object({
  amount: t.Optional(t.String()),
  currency: t.Optional(t.String()),
  receiver_account_number: t.Optional(t.String()),
  receiver_routing_code: t.Optional(t.String()),
})

export const DoNotExerciseRequestSchema = t.Object(
  {},
  {
    title: 'DoNotExerciseRequest',
    description:
      'Request to submit a do-not-exercise (DNE) instruction for an option contract for an account.\nThe request body is empty. A successful request will mark the entire position as do not exercise.',
  },
)

export const DoNotExerciseResponseSchema = t.Object(
  {},
  {
    title: 'DoNotExerciseResponse',
    description:
      'Response to a do-not-exercise request.\nA 200 response indicates that the entire position is set as do not exercise.\nThe response body is empty.',
  },
)

export const EoDCashInterestReportResponseSchema = t.Object({
  interest: t.Optional(t.Array(DailyCashInterestSchema)),
  next_page_token: t.Optional(
    t.Union([t.String({ example: '293639be-8807-423f-b00d-68c781e8bb56' }), t.Null()]),
  ),
})

export const ErrorSchema = t.Object(
  {
    code: t.Number({
      description:
        'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
    }),
    message: t.String({ description: 'Human-readable reason for the rejection.' }),
  },
  { title: 'Error' },
)

export const ExerciseRequestSchema = t.Object(
  {
    commission: t.Optional(
      t.String({
        example: '0.25',
        description: 'The commission you want to collect from the user. (notional amount)',
      }),
    ),
    qty: t.Optional(
      t.String({
        example: '1',
        description:
          'The number of contracts to exercise. If not provided, all contracts will be exercised.',
      }),
    ),
  },
  {
    title: 'ExerciseRequest',
    description:
      'Request to exercise an option contract for an account.\nThis can be omitted or left empty, but it also allows for optionally charging a commission for exercising or\nspecifying a specific quantity of contracts to exercise (rather than the full quantity of contracts held).',
  },
)

export const ExerciseResponseSchema = t.Object(
  {
    qty_exercised: t.Optional(
      t.String({ description: 'The total quantity of contracts exercised.' }),
    ),
    qty_remaining: t.Optional(
      t.String({ description: 'The total quantity of contracts remaining after the exercise.' }),
    ),
  },
  {
    title: 'ExerciseResponse',
    description:
      'Response to an exercise request.\nThis will return the total quantity of contracts exercised as well as the quantity of remaining contracts.',
  },
)

export const FPSLInterestSchema = t.Object(
  {
    customer: t.String({ example: '1.23', description: 'The interest accrued by the customer.' }),
    partner: t.String({ example: '1.65', description: 'The interest accrued by the partner.' }),
  },
  {
    description:
      'FPSL interest split between the customer and the partner.\nInterest may be adjusted retroactively at any time until interests are finalized for the month.\n',
  },
)

export const FPSLAnalyticsLoansResponseSchema = t.Object(
  {
    account_number: t.String({ example: '286873545', description: "Account's number at Alpaca" }),
    in_progress_lending_activities: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 2,
      description: 'The number of FPSL lending activities currently in progress for the account.',
    }),
    interest: FPSLInterestSchema,
    total_lending_activities: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 7,
      description:
        'The total number of FPSL lending activities for the account within the specified date range.',
    }),
  },
  {
    description:
      'Aggregated FPSL interest and loan-activity counts for one account over a date range.\n',
  },
)

export const FPSLErrorSchema = t.Object(
  { message: t.Optional(t.String({ example: 'Internal Server Error' })) },
  { description: 'FPSL API error response' },
)

export const FPSLLoanSchema = t.Object(
  {
    account_id: t.String({
      example: '06d83e79-5bea-4ce9-a362-a25251a700ec',
      description: "Account's ID at Alpaca",
    }),
    account_number: t.String({ example: '286873545', description: "Account's number at Alpaca" }),
    collateral: t.String({
      example: '1161.015',
      description: 'The collateral posted for the loan.',
    }),
    correspondent: t.String({ example: 'LPCA', description: "Account's correspondent" }),
    date: t.Date({ example: '2025-03-21' }),
    interest: t.Optional(FPSLInterestSchema),
    market_value: t.String({
      example: '1138.25',
      description: 'The total market value of the shares on loan.',
    }),
    quantity: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 5,
      description:
        'The number of shares in the loan. This may be less than the total number of eligible shares held by the account.',
    }),
    symbol: t.String({
      example: 'AAPL',
      description: 'Stock/Ticker symbol of a stock or security',
    }),
    updated_at: t.Optional(
      t.Date({
        example: '2025-03-21T15:54:19.857034+01:00',
        description:
          'Timestamp of the last update to this loan in RFC-3339 format with microsecond precision with timezone.\nAn updated value may indicate adjusted interest values.\n',
      }),
    ),
  },
  { description: 'A loan of a security by an account on a date.' },
)

export const FPSLTierSchema = t.Object({
  created_at: t.Optional(
    t.Date({
      example: '2024-09-16T20:06:32.207729Z',
      description: 'The timestamp the FPSL tier was created, in RFC 3339 format.',
    }),
  ),
  customer_split: t.Optional(
    t.Number({
      example: 0.25,
      description:
        'Percentage of the customer split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
    }),
  ),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '150df7eb-31e7-46b3-8848-a54ca21ff3bc',
      description: 'The unique identifier of the FPSL tier',
    }),
  ),
  market: t.Optional(t.String({ example: 'US', description: 'The market of the FPSL tier' })),
  partner_split: t.Optional(
    t.Number({
      example: 0.3,
      description:
        'Percentage of the partner split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
    }),
  ),
  tier_name: t.Optional(t.String({ example: 'gold', description: 'The name of the FPSL tier' })),
  updated_at: t.Optional(
    t.Date({
      example: '2024-09-16T20:06:32.207729Z',
      description: 'The timestamp of the last update to the FPSL tier, in RFC 3339 format.',
    }),
  ),
})

export const FeePaymentTypeSchema = t.Literal('invoice', { description: 'Status:\n * `invoice`\n' })

export const FeeTypeSchema = t.UnionEnum(
  [
    'withdrawal_fee',
    'fx_fee',
    'network_fee',
    'deposit_fee',
    'ach_return_fee',
    'parnter_fee',
    'alpaca_fee',
  ],
  {
    description:
      'Status:\n  * `withdrawal_fee`: Withdrawal fee\n  * `fx_fee`: FX Fee\n  * `network_fee`\n  * `deposit_fee`\n  * `ach_return_fee`\n  * `parnter_fee`\n  * `alpaca_fee`\n',
    default: undefined,
  },
)

export const FundingDetailRoutingCodeTypeSchema = t.UnionEnum(
  ['BIC', 'ACH_ROUTING', 'ABA', 'ROUTING', 'SORT_CODE'],
  {
    description:
      'Status:\n * `BIC`: bic_swift\n * `ACH`: ach_routing_code\n * `ABA`: aba\n * `ROUTING`: routing_code\n * `SORT_CODE`: sort_code\n',
    default: undefined,
  },
)

export const FundingDetailSchema = t.Object(
  {
    account_holder_name: t.Optional(t.String()),
    account_number: t.Optional(t.String()),
    account_number_type: t.Optional(t.String()),
    bank_address: t.Optional(t.String()),
    bank_country: t.Optional(t.String()),
    bank_name: t.Optional(t.String()),
    currency: t.Optional(t.String()),
    payment_type: t.Optional(FundingDetailPaymentTypeSchema),
    routing_code: t.Optional(t.String()),
    routing_code_type: t.Optional(FundingDetailRoutingCodeTypeSchema),
  },
  {
    description:
      'Gets funding details that can be used to settle and collect funds in each available currency.\n',
  },
)

export const FundingWalletRecipientBankSchema = t.Object({
  account_number: t.Optional(t.String({ description: 'Bank account number.' })),
  bic_swift: t.Optional(t.String({ description: 'BIC/SWIFT code' })),
  city: t.Optional(t.String({ description: 'City' })),
  company_name: t.Optional(t.String()),
  country: t.Optional(t.String({ description: 'Two-letter ISO country code.' })),
  created_at: t.Optional(t.Date({ description: 'Date the beneficiary record was created.' })),
  currency: t.Optional(
    t.String({
      description:
        "Currency in which money is held in the beneficiary's bank account. Three-digit currency code.",
    }),
  ),
  first_name: t.Optional(t.String()),
  iban: t.Optional(t.String({ description: 'IBAN code' })),
  id: t.Optional(t.String({ format: 'uuid' })),
  last_name: t.Optional(t.String()),
  payment_types: t.Optional(t.Array(FundingDetailPaymentTypeSchema)),
  postal_code: t.Optional(t.String({ description: 'Postal code' })),
  routing_code: t.Optional(t.String({ description: 'Value for "routing_code_type".' })),
  routing_code_type: t.Optional(t.String({ description: 'Local payment routing system.' })),
  state_or_province: t.Optional(t.String({ description: 'State or province.' })),
  street_address: t.Optional(t.String()),
  updated_at: t.Optional(t.Date({ description: 'Date the beneficiary record was last updated.' })),
})

export const FundingWalletTransferDirectionSchema = t.UnionEnum(['incoming', 'outgoing'], {
  description: 'Status:\n * `incoming`: incoming amount\n * `outgoing`: outgoing amount\n',
  default: undefined,
})

export const TransferFeeSchema = t.Object({
  amount: t.String(),
  currency: CurrencySchema,
  payment_type: FeePaymentTypeSchema,
  type: FeeTypeSchema,
})

export const FundingWalletTransferStatusSchema = t.UnionEnum(
  ['PENDING', 'CANCELED', 'EXECUTED', 'FAILED', 'COMPLETE'],
  {
    description:
      'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETE`: Transfer has settled\n',
    default: undefined,
  },
)

export const UsdSchema = t.Object({ amount: t.String() })

export const FundingWalletTransferSchema = t.Object({
  account_id: t.Optional(t.String({ format: 'uuid' })),
  created_at: t.Optional(t.Date()),
  direction: t.Optional(FundingWalletTransferDirectionSchema),
  fees: t.Optional(t.Array(TransferFeeSchema)),
  id: t.Optional(t.String({ format: 'uuid' })),
  original_amount: t.Optional(
    t.String({
      description:
        '**Deprecation notice:**\nUse `total_amount` for the actual amount debited from the account.\n\nSince: 2026-09-22\nSunset: 2026-12-21\n\n---\n\nThe amount you should expect to receive, calculated as requested amount - fees.',
      deprecated: true,
    }),
  ),
  original_currency: t.Optional(
    t.String({ description: 'The currency of the withdrawn amount, 3-letter ISO code' }),
  ),
  payment_type: t.Optional(FundingDetailPaymentTypeSchema),
  requested_amount: t.Optional(
    t.String({ description: 'The amount requested when the transfer was created.' }),
  ),
  status: t.Optional(FundingWalletTransferStatusSchema),
  total_amount: t.Optional(
    t.String({
      description:
        'The total amount moved for the transfer. For outgoing transfers with fees added on top, this is the requested amount plus fees (the total debited from the account). For fee-inclusive outgoing withdrawals, fees are taken out of the requested amount, so this equals requested_amount. For incoming transfers, this is the requested amount credited to the account.',
    }),
  ),
  updated_at: t.Optional(t.Date()),
  usd: t.Optional(UsdSchema),
})

export const IFFeeTypeSchema = t.UnionEnum(['partner', 'alpaca'], {
  description:
    'Status:\n * `partner`: The fee on a transfer that was allocated to the partner\n * `alpaca`: The fee on a transfer that was allocated to Alpaca\n',
  default: undefined,
})

export const IFFeeSchema = t.Object({
  amount: t.String(),
  id: t.String({ format: 'uuid' }),
  type: IFFeeTypeSchema,
})

export const IPOEventSchema = t.Object(
  {
    account_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The account this event applies to. Only populated for `Allocation` events; omitted for system-wide verbs (`Offering`, `OfferingUpdate`, `Prospectus`, `SixtyMinMail`, `OfferingCancellation`).\n',
      }),
    ),
    at: t.Date({ description: 'Timestamp the event was emitted by the streaming service.' }),
    correspondent: t.Optional(
      t.String({
        example: 'COR1',
        description:
          'The correspondent that owns the account. Only populated for `Allocation` events.\n',
      }),
    ),
    event_id: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description:
        'Lexically sortable, monotonically increasing identifier for this event. Use this value with `since_id`/`until_id` to resume the stream from a known point.',
    }),
    offering_reference: t.String({
      example: 'FI111225',
      description:
        'The IPO offering this event refers to. Use this value with `GET /v1/ipos/{offering_reference}` to fetch the full offering metadata.\n',
    }),
    payload: t.Optional(
      t.Object(
        {},
        {
          description:
            'Verb-specific payload. The shape varies by `verb` - see schema description and `components/examples` for the structure of each. **Omitted entirely for `OfferingCancellation`.**\n',
        },
      ),
    ),
    received_at: t.Date({
      description:
        "Timestamp the upstream event was first received by Alpaca's IPO ingestion pipeline (before fanout).",
    }),
    verb: t.UnionEnum(
      [
        'Allocation',
        'Offering',
        'OfferingUpdate',
        'Prospectus',
        'SixtyMinMail',
        'OfferingCancellation',
      ],
      { description: 'The IPO event type. Determines the shape of `payload`.', default: undefined },
    ),
  },
  {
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
    title: 'IPOEvent',
    description:
      'Represents an IPO offering lifecycle event delivered over the IPO events streaming API (`/v2/events/ipos`).\n\nIPO events come in six `verb` types:\n- **`Offering`** - initial publication of an offering. The `payload` carries `name`, `available_to_order`, `ticker_symbol`, `min_price`, `max_price` (and optional `source`).\n- **`OfferingUpdate`** - update to a previously published offering. The `payload` shape is identical to `Offering`.\n- **`Prospectus`** - prospectus document is now available. The `payload` carries `prospectus_url` and `subject`.\n- **`SixtyMinMail`** - 60-minute pricing window has opened, no new orders accepted. The `payload` carries `sixty_minute_expiration_time` and `subject`.\n- **`Allocation`** - final allocation result for a specific account. The `payload` carries `cusip_id`, `final_price`, `allocated_shares`, `allocated_amount`, `subject`. **This is the only verb that is account-scoped**: `account_id` and `correspondent` are populated.\n- **`OfferingCancellation`** - offering was cancelled. **No `payload` is present.**\n\nSee the example payloads below for a concrete example per verb.\n',
  },
)

export const IPOOfferingSchema = t.Object(
  {
    anticipated_shares: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Anticipated total share count for the offering, when known.',
      }),
    ),
    availability: t.UnionEnum(['available', 'not_available', 'closed'], {
      example: 'available',
      description:
        'Whether the offering is currently accepting orders.\n- `available` - accepting new orders.\n- `not_available` - not yet open for orders.\n- `closed` - no longer accepting orders.\n\nNote: the IPO Events Stream uses a different casing for the analogous `payload.available_to_order` field on `Offering`/`OfferingUpdate` events (`Available`, `NotAvailable`, `Closed`).\n',
      default: undefined,
    }),
    cusip_id: t.Optional(
      t.String({ example: '123456789', description: 'CUSIP identifier of the offering.' }),
    ),
    description: t.Optional(
      t.String({
        description: 'A longer human-readable description of the offering, when available.',
      }),
    ),
    ipo_reference: t.String({
      example: 'FI111225',
      description:
        'The unique offering identifier used across the IPO Events Stream and `/v1/ipos/{offering_reference}`. Note that this value is also used as the path parameter, where it is named `offering_reference`.\n',
    }),
    logo_small: t.Optional(t.String({ description: 'URL to a small logo asset for the issuer.' })),
    max_price: t.String({
      example: '42',
      description: 'Upper bound of the indicated price range.',
    }),
    max_ticket_size: t.Optional(t.String({ description: 'Maximum allowed order amount.' })),
    min_price: t.String({
      example: '42',
      description: 'Lower bound of the indicated price range.',
    }),
    min_ticket_size: t.Optional(t.String({ description: 'Minimum allowed order amount.' })),
    name: t.String({ example: 'Example Corp', description: 'The official name of the offering.' }),
    no_new_orders: t.Boolean({
      example: false,
      description:
        'When `true`, the offering is in its 60-minute pricing window and is not accepting new orders. This mirrors the `SixtyMinMail` event on the IPO Events Stream.\n',
    }),
    offering_type: t.String({
      example: 'IPO',
      description: 'The type of offering. Currently always `IPO`.',
    }),
    prospectus_url: t.Optional(
      t.String({
        description:
          'URL to the prospectus document. Mirrors the `prospectus_url` payload of the corresponding `Prospectus` event on the IPO Events Stream.\n',
      }),
    ),
    settlement_date: t.Optional(t.Date({ description: 'Anticipated settlement date.' })),
    ticker_symbol: t.Optional(
      t.String({
        example: 'EXMP',
        description:
          'The ticker symbol that will be used once the security begins trading on the secondary market.',
      }),
    ),
    trade_date: t.Optional(
      t.Date({ description: 'Anticipated first trading date on the secondary market.' }),
    ),
    underwriters: t.Optional(
      t.Array(t.String(), {
        description: 'List of underwriter names participating in the offering.',
      }),
    ),
    unit_step_size: t.Optional(
      t.String({
        description: 'The minimum increment in which order quantities can be specified.',
      }),
    ),
  },
  {
    title: 'IPOOffering',
    description:
      'An IPO (Initial Public Offering) offering exposed via the IPO discovery REST API. Returned by `GET /v1/ipos` and `GET /v1/ipos/{offering_reference}`.\n\nMost IPO lifecycle changes (new offerings, prospectus availability, 60-minute mail, allocations, cancellations) are pushed in real time over the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
  },
)

export const IPOOfferingListResponseSchema = t.Object(
  {
    data: t.Array(IPOOfferingSchema, {
      description: 'The page of IPO offerings matching the query.',
    }),
    next_page_token: t.Union([
      t.String({
        description:
          'Opaque cursor for the next page of results. When `null`, there are no further pages. Pass this value back as the `page_token` query parameter to fetch the next page.\n',
      }),
      t.Null(),
    ]),
  },
  { title: 'IPOOfferingListResponse', description: 'Wrapper response returned by `GET /v1/ipos`.' },
)

export const IPOOfferingResponseSchema = t.Object(
  { data: IPOOfferingSchema },
  {
    title: 'IPOOfferingResponse',
    description: 'Wrapper response returned by `GET /v1/ipos/{offering_reference}`.',
  },
)

export const InstantFundingStatusSchema = t.UnionEnum(
  ['PENDING', 'CANCELED', 'EXECUTED', 'FAILED', 'COMPLETED'],
  {
    description:
      'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `EXECUTED`: All fees (including Partner fee) are transacted\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETED`: All transactions are settled\n',
    default: undefined,
  },
)

export const InterestSchema = t.Object({
  amount: t.String(),
  created_at: t.Date(),
  date: t.Date(),
  id: t.String({ format: 'uuid' }),
  reconciled_at: t.Date(),
  status: InstantFundingStatusSchema,
})

export const InstantFundingSchema = t.Object({
  account_no: t.String(),
  amount: t.String(),
  created_at: t.Date(),
  deadline: t.Date(),
  fees: t.Array(IFFeeSchema),
  id: t.String({ format: 'uuid' }),
  interests: t.Array(InterestSchema),
  remaining_payable: t.String(),
  source_account_no: t.String(),
  status: InstantFundingStatusSchema,
  system_date: t.Date(),
  total_interest: t.String(),
})

export const IssueOAuthTokenResponseSchema = t.Object(
  {
    access_token: t.String({ description: 'OAuth token' }),
    scope: t.String({ description: "Token's scope" }),
    token_type: t.Literal('Bearer', { example: 'Bearer', description: 'Always `Bearer`' }),
  },
  {
    examples: [
      {
        access_token: '87586f14-c3f4-4912-b107-f75bc17ff87a',
        scope: 'general',
        token_type: 'Bearer',
      },
    ],
    description: '',
  },
)

export const JITLedgerAccountSchema = t.Object(
  {
    created_at: t.Optional(t.String({ description: 'Creation time in UNIX format' })),
    id: t.Optional(t.String({ description: 'The ledger ID' })),
    ledger_name: t.Optional(t.String({ description: 'The ledger name' })),
    status: t.Optional(t.String()),
  },
  {
    examples: [
      {
        created_at: '1653532627',
        id: '2896b9e2-3198-44cd-a08e-4cc4079aee33',
        ledger_name: 'Securities JIT IN',
        status: 'active',
      },
    ],
    title: 'JITLedgerAccount',
  },
)

export const JITReportDownloadURLSchema = t.Object({
  expires_at: t.Date({
    example: '2026-04-14T23:55:00Z',
    description: 'Timestamp when the signed URL expires.',
  }),
  filename: t.String({
    example: 'ALPC-2026-04-14-common_stock-detail.csv',
    description: 'Name of the generated report file.',
  }),
  url: t.String({
    format: 'uri',
    description: 'Temporary signed URL used to download the report.',
  }),
})

export const JITReportTypeSchema = t.UnionEnum(
  [
    'detail',
    'detail_v2',
    'net_summary',
    'net_summary_v2',
    'net_payment',
    'net_payment_final',
    'gross_summary',
    'gross_summary_v2',
    'gross_payment',
    'gross_payment_final',
    'obligation',
    'obligation_v2',
    'settlement',
    'balance',
    'summary',
    'payment',
  ],
  {
    example: 'gross_summary_v2',
    title: 'JITReportType',
    description:
      "Report file to retrieve. Availability depends on the correspondent's JIT configuration. The `_v2` suffix identifies a file format, not JIT generation v2.",
    default: undefined,
  },
)

export const JournalSchema = t.Union([JNLCSchema, JNLSSchema], {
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
  title: 'Journal',
  description:
    'Represents a cash or securities transfer between accounts, selected by `entry_type`.',
})

export const JournalStatusFromSchema = t.Union([JournalStatusSchema, t.Literal('')], {
  description:
    'Previous journal status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
})

export const JournalStatusEventSchema = t.Object(
  {
    at: t.Date({ description: 'Timestamp of event' }),
    entry_type: JournalEntryTypeSchema,
    event_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
      }),
    ),
    event_ulid: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description: 'lexically sortable, monotonically increasing character array',
    }),
    journal_id: t.String({ format: 'uuid', description: 'The UUID of the related Journal' }),
    status_from: JournalStatusFromSchema,
    status_to: JournalStatusSchema,
  },
  {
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
    title: 'JournalStatusEvent',
    description: "Represents a change in a Journal's status, sent over the events streaming api.\n",
  },
)

export const JournalStatusEventV2Schema = t.Object(
  {
    at: t.Date({ description: 'Timestamp of event' }),
    batch_error_message: t.Optional(
      t.String({
        description:
          'If journal submitted in batch (that is, idempotency_key_type is batch), this is the error message of the batch journal execution.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Journal of cash between accounts',
        description: 'The description of the journal event when submitted',
      }),
    ),
    entry_type: JournalEntryTypeSchema,
    event_id: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description: 'lexically sortable, monotonically increasing character array',
    }),
    idempotency_key: t.Optional(
      t.String({ format: 'uuid', description: 'The idempotency key of the journal event' }),
    ),
    idempotency_key_type: t.Optional(
      t.UnionEnum(['single', 'batch'], {
        description: 'The type of idempotency key',
        default: undefined,
      }),
    ),
    journal_id: t.String({ format: 'uuid', description: 'The UUID of the related Journal' }),
    status_from: JournalStatusFromSchema,
    status_to: JournalStatusSchema,
  },
  {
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
    title: 'JournalStatusEvent',
    description: "Represents a change in a Journal's status, sent over the events streaming api.\n",
  },
)

export const ListAPRTiersResponseSchema = t.Object(
  {
    apr_tiers: t.Optional(
      t.Array(APRTierSchema, {
        description: 'All configured APR tiers available for assignment to accounts',
      }),
    ),
  },
  { description: 'Response to a successful request for a list of APR tiers.\n' },
)

export const ListFPSLLoansResponseSchema = t.Object(
  {
    loans: t.Array(FPSLLoanSchema, { description: 'All FPSL loans matching the filter criteria' }),
    next_page_token: t.Union([
      t.String({
        description:
          'The token to use to retrieve the next page of results. If `null`, there are no more pages.\n',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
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
    description: 'Response to a successful request for a list of FPSL loans.\n',
  },
)

export const ListFundingDetailsSchema = t.Object({
  funding_details: t.Optional(t.Array(FundingDetailSchema)),
})

export const ListSortBySchema = t.UnionEnum(['created_at', 'amount', 'deadline'], {
  default: undefined,
})

export const ListTransfersResponseSchema = t.Object({
  transfers: t.Optional(t.Array(FundingWalletTransferSchema)),
})

export const NextPageTokenSchema = t.Union([
  t.String({
    example: 'MTAwMA==',
    description:
      'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
  }),
  t.Null(),
])

export const NonTradeActivityEventSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid', description: 'Account UUID' }),
    at: t.Date({ description: 'Timestamp of when the event was emitted' }),
    cusip: t.Optional(
      t.String({
        example: '037833100',
        description: 'CUSIP the event is associated with, not present when no CUSIP is applicable',
      }),
    ),
    description: t.String({
      example: 'Example description',
      description: 'Additional information about the event, empty string if not applicable',
    }),
    entry_type: t.String({
      example: 'JNLC',
      description: 'Type of entry for e.g JNLC, FEE, INT, DIVNRA etc',
    }),
    event_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Monotonically increasing 64bit integer',
      }),
    ),
    event_ulid: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description: 'lexically sortable, monotonically increasing character array',
    }),
    id: t.String({ format: 'uuid', description: 'Record UUID' }),
    net_amount: t.Number({
      format: 'decimal',
      example: 1,
      description: 'Net amount if applicable, 0 otherwise',
    }),
    per_share_amount: t.Optional(
      t.Number({ format: 'decimal', example: 0.3, description: 'Per share amount if applicable' }),
    ),
    price: t.Optional(t.String({ example: '0.38921', description: 'Price if applicable.' })),
    qty: t.Optional(
      t.Number({
        format: 'decimal',
        description: 'Quantity of the stock affected. 0 for cash events',
      }),
    ),
    settle_date: t.Date({ description: 'Date of settlement if applicable' }),
    status: t.Optional(
      t.UnionEnum(['executed', 'correct', 'canceled', 'pending'], {
        example: 'executed',
        description:
          'Status of the event. `pending` is an internal/preprocessing status for journal-type NTAs and is only emitted when the subscriber opts in with `include_preprocessing=true`.\n',
        default: undefined,
      }),
    ),
    symbol: t.Optional(
      t.String({
        example: 'AAPL',
        description:
          'Symbol the event is associated with, empty string when no symbol is applicable',
      }),
    ),
    system_date: t.Date({ description: 'Date of the event recorded in the system' }),
  },
  {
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
    title: 'NonTradeActivityEvent',
    description: 'Represents a non-trade activity SSE event',
  },
)

export const OAuthTokenRequestSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid', description: 'end-user account ID' }),
    client_id: t.String({ description: 'OAuth client ID' }),
    client_secret: t.String({ description: 'OAuth client secret' }),
    redirect_uri: t.String({ description: 'redirect URI for the OAuth flow' }),
    scope: t.String({ description: 'scopes requested by the OAuth flow' }),
  },
  {
    example: {
      account_id: '0d18ae51-3c94-4511-b209-101e1666416b',
      client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
      client_secret: 'bbb14da2b6b8e7117a3c52a910e1dc2a',
      redirect_uri: 'http://localhost',
      scope: 'general',
    },
    title: 'OAuthTokenRequest',
    description: 'This model is used for both the Issue and Authorize OAuth token routes',
  },
)

export const OathClientResponseSchema = t.Object(
  {
    client_id: t.Optional(t.String({ description: 'OAuth client id' })),
    description: t.Optional(t.String()),
    live_trading_approved: t.Optional(t.Boolean({ example: true })),
    name: t.Optional(t.String({ description: 'Broker name (your name)' })),
    privacy_policy: t.Optional(t.String({ description: 'URL of Privacy Policy' })),
    redirect_uri: t.Optional(t.Array(t.String())),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'DISABLED'], {
        example: 'ACTIVE',
        description: 'ACTIVE or DISABLED',
        default: undefined,
      }),
    ),
    terms_of_use: t.Optional(t.String({ description: 'URL of Terms of Use' })),
    url: t.Optional(t.String()),
  },
  {
    example: {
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
    title: 'OathClientResponse',
  },
)

export const OnfidoSDKOutcomeSchema = t.UnionEnum(
  ['NOT_STARTED', 'USER_EXITED', 'SDK_ERROR', 'USER_COMPLETED'],
  {
    title: 'OnfidoSDKOutcome',
    description:
      '"NOT_STARTED"\tThe user has not started the SDK flow yet. outcome is set to this default value upon token generation\n"USER_EXITED"\tThe user exited the SDK flow\n"SDK_ERROR"\tAn error occurred in the SDK flow\n"USER_COMPLETED"\tThe user completed the SDK flow',
    default: undefined,
  },
)

export const OptionDeliverableSchema = t.Object({
  allocation_percentage: t.String({
    example: '100',
    description:
      'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
  }),
  amount: t.String({
    example: '100',
    description:
      'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
  }),
  asset_id: t.Optional(
    t.String({
      example: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
      description:
        'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
    }),
  ),
  delayed_settlement: t.Boolean({
    example: false,
    description:
      'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
  }),
  settlement_method: t.UnionEnum(['BTOB', 'CADF', 'CAFX', 'CCC'], {
    example: 'CCC',
    description:
      'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
    default: undefined,
  }),
  settlement_type: t.UnionEnum(['T+0', 'T+1', 'T+2', 'T+3', 'T+4', 'T+5'], {
    example: 'T+2',
    description:
      'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
    default: undefined,
  }),
  symbol: t.String({
    example: 'AAPL',
    description:
      'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
  }),
  type: t.UnionEnum(['cash', 'equity'], {
    example: 'equity',
    description:
      'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
    default: undefined,
  }),
})

export const OptionContractSchema = t.Object({
  close_price: t.Optional(
    t.String({ example: '148.38', description: 'The close price of the option contract.' }),
  ),
  close_price_date: t.Optional(
    t.Date({ example: '2023-12-11', description: 'The date of the close price data.' }),
  ),
  deliverables: t.Optional(
    t.Array(OptionDeliverableSchema, {
      description:
        'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
    }),
  ),
  expiration_date: t.Date({
    example: '2025-06-20',
    description: 'The expiration date of the option contract.',
  }),
  id: t.String({
    example: '98359ef7-5124-49f3-85ea-5cf02df6defa',
    description: 'The unique identifier of the option contract.',
  }),
  multiplier: t.String({
    example: '100',
    description:
      'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
  }),
  name: t.String({
    example: 'AAPL Jun 20 2025 100 Call',
    description: 'The name of the option contract.',
  }),
  open_interest: t.Optional(
    t.String({ example: '237', description: 'The open interest of the option contract.' }),
  ),
  open_interest_date: t.Optional(
    t.Date({ example: '2023-12-11', description: 'The date of the open interest data.' }),
  ),
  ppind: t.Boolean({
    example: true,
    description:
      'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
  }),
  root_symbol: t.Optional(
    t.String({ example: 'AAPL', description: 'The root symbol of the option contract.' }),
  ),
  size: t.String({
    example: '100',
    description:
      'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
  }),
  status: t.UnionEnum(['active', 'inactive'], {
    example: 'active',
    description: 'The status of the option contract.',
    default: undefined,
  }),
  strike_price: t.String({
    example: '100',
    description: 'The strike price of the option contract.',
  }),
  style: t.UnionEnum(['american', 'european'], {
    example: 'american',
    description: 'The style of the option contract.',
    default: undefined,
  }),
  symbol: t.String({
    example: 'AAPL250620C00100000',
    description: 'The symbol representing the option contract.',
  }),
  tradable: t.Boolean({
    example: true,
    description: 'Indicates whether the option contract is tradable.',
  }),
  type: t.UnionEnum(['call', 'put'], {
    example: 'call',
    description: 'The type of the option contract.',
    default: undefined,
  }),
  underlying_asset_id: t.String({
    example: 'b0b6dd9d-8b9b-48a9-ba46-b9d54906e415',
    description: 'The unique identifier of the underlying asset.',
  }),
  underlying_symbol: t.String({
    example: 'AAPL',
    description: 'The underlying symbol of the option contract.',
  }),
})

export const OptionsApprovalRequestSchema = t.Object({
  level: t.Optional(
    t.UnionEnum([1, 2, 3], {
      example: 3,
      description:
        'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      default: undefined,
    }),
  ),
})

export const OptionsApprovalStatusSchema = t.UnionEnum(
  ['PENDING', 'APPROVED', 'LOWER_LEVEL_APPROVED', 'REJECTED'],
  {
    example: 'PENDING',
    description:
      'The request status.\n- PENDING: The request is under review.\n- APPROVED: The request has been successfully approved, the account is now able to trade options.\n- LOWER_LEVEL_APPROVED: The request has been approved for a level lower than the requested one.\n- REJECTED: The request has been rejected.\n',
    default: undefined,
  },
)

export const OptionsApprovalResponseSchema = t.Object({
  account_id: t.Optional(
    t.String({
      format: 'uuid',
      example: 'c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4',
      description: 'The account ID.',
    }),
  ),
  approved_level: t.Optional(
    t.UnionEnum([0, 1, 2, 3], {
      example: 3,
      description:
        'The option trading level approved for this request. Only present once the request has completed processing.\nNote that a subsequent request may be approved for a different level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles."\n',
      default: undefined,
    }),
  ),
  created_at: t.Optional(
    t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description: 'The time when the request was submitted.',
    }),
  ),
  id: t.Optional(
    t.String({
      format: 'uuid',
      example: '88b5f678-fef5-447b-af15-f21e367e6d8c',
      description: 'The request ID.',
    }),
  ),
  requested_level: t.Optional(
    t.UnionEnum([0, 1, 2, 3], {
      example: 3,
      description:
        'The request option trading level. 0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      default: undefined,
    }),
  ),
  requester: t.Optional(
    t.UnionEnum(['CORRESPONDENT', 'ALPACA_ADMIN'], {
      example: 'CORRESPONDENT',
      description: 'The requester of the options approval request.',
      default: undefined,
    }),
  ),
  status: t.Optional(OptionsApprovalStatusSchema),
  updated_at: t.Optional(
    t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description: 'The time when the request was last updated.',
    }),
  ),
})

export const OptionsApprovalsListSchema = t.Object(
  {
    next_page_token: t.Optional(NextPageTokenSchema),
    options_approvals: t.Optional(
      t.Array(OptionsApprovalResponseSchema, {
        description: 'An array of options approval requests.',
      }),
    ),
  },
  { description: 'A list of options approval requests.' },
)

export const OrderGroupRoleSchema = t.UnionEnum(['entry', 'take_profit', 'stop_loss'], {
  example: 'take_profit',
  title: 'OrderGroupRole',
  description:
    'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
  default: undefined,
})

export const OrderLegSchema = t.Object({
  asset_class: t.Optional(AssetClassSchema),
  asset_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
      description: 'The asset ID (For options this represents the option contract ID)',
    }),
  ),
  canceled_at: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Can be null' }),
      t.Null(),
    ]),
  ),
  client_order_id: t.Optional(
    t.String({
      maxLength: 128,
      example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
      description: 'Client unique order ID',
    }),
  ),
  commission: t.Optional(
    t.String({
      example: '3.14',
      description: 'The dollar value commission you want to charge the end user.',
    }),
  ),
  commission_bps: t.Optional(
    t.String({
      example: '10',
      description:
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
      deprecated: true,
    }),
  ),
  commission_type: t.Optional(CommissionTypeSchema),
  created_at: t.Optional(
    t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Time when order was entered' }),
  ),
  expired_at: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Can be null' }),
      t.Null(),
    ]),
  ),
  extended_hours: t.Optional(t.Boolean({ example: true })),
  failed_at: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Can be null' }),
      t.Null(),
    ]),
  ),
  filled_at: t.Optional(
    t.Union([
      t.Date({
        example: '2021-03-16T18:38:01.942282Z',
        description: 'Time the order was filled. Can be null if not filled',
      }),
      t.Null(),
    ]),
  ),
  filled_avg_price: t.Optional(
    t.Union([
      t.String({
        example: '4.2',
        description:
          'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
      }),
      t.Null(),
    ]),
  ),
  filled_qty: t.Optional(t.String({ example: '4.2', description: 'Filled quantity' })),
  group_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
      description:
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
    }),
  ),
  group_role: t.Optional(OrderGroupRoleSchema),
  hwm: t.Optional(
    t.Union([
      t.String({
        example: '3.14',
        description:
          'The highest (lowest) market price seen since the trailing stop order was submitted.',
      }),
      t.Null(),
    ]),
  ),
  id: t.String({
    format: 'uuid',
    example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
    description: 'Order ID generated by Alpaca',
  }),
  legs: t.Optional(
    t.Union([
      t.Array(t.Object({}), {
        maxItems: 0,
        example: null,
        description:
          'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
      }),
      t.Null(),
    ]),
  ),
  limit_price: t.Optional(
    t.Union([t.String({ example: '3.14', description: 'Limit price' }), t.Null()]),
  ),
  notional: t.Optional(
    t.Union([
      t.String({
        example: '4.2',
        description:
          'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
      }),
      t.Null(),
    ]),
  ),
  order_class: t.Optional(OrderClassSchema),
  order_type: t.Optional(OrderTypeSchema),
  position_intent: t.Optional(PositionIntentSchema),
  qty: t.Optional(
    t.Union([
      t.String({
        example: '4.2',
        description:
          'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
      }),
      t.Null(),
    ]),
  ),
  replaced_at: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Can be null' }),
      t.Null(),
    ]),
  ),
  replaced_by: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
        description: 'The order ID that this order was replaced by. (Can be null)',
      }),
      t.Null(),
    ]),
  ),
  replaces: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
        description: 'The order ID that this order replaces. (Can be null)',
      }),
      t.Null(),
    ]),
  ),
  settlement_currency: t.Optional(
    t.String({ description: 'Settlement currency of the order. Omitted when the order has none.' }),
  ),
  side: t.Optional(OrderSideSchema),
  status: t.Optional(OrderStatusSchema),
  stop_price: t.Optional(
    t.Union([t.String({ example: '3.14', description: 'Stop price' }), t.Null()]),
  ),
  submitted_at: t.Optional(
    t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description:
        'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
    }),
  ),
  swap_fee_bps: t.Optional(
    t.String({
      description:
        'Fee in basis points on top swap rate charged by the correspondent on every order',
    }),
  ),
  swap_rate: t.Optional(
    t.String({
      description:
        'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
    }),
  ),
  symbol: t.String({ example: 'AALP', description: 'The asset symbol' }),
  time_in_force: t.Optional(TimeInForceSchema),
  trail_percent: t.Optional(
    t.Union([
      t.String({
        example: '5.0',
        description: 'The percent value away from the high water mark for trailing stop orders.',
      }),
      t.Null(),
    ]),
  ),
  trail_price: t.Optional(
    t.Union([
      t.String({
        example: '3.14',
        description: 'The dollar value away from the high water mark for trailing stop orders.',
      }),
      t.Null(),
    ]),
  ),
  type: t.Optional(OrderTypeSchema),
  updated_at: t.Optional(
    t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description: 'Time of most recent change to the order',
    }),
  ),
  usd: t.Optional(
    t.Object(
      {},
      {
        description:
          'Nested object to encompass the USD equivalent fields for the local currency fields',
      },
    ),
  ),
})

export const OrderSchema = t.Object({
  asset_class: t.Optional(AssetClassSchema),
  asset_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
      description: 'The asset ID (For options this represents the option contract ID)',
    }),
  ),
  cancel_requested_at: t.Optional(
    t.Union([
      t.Date({
        example: '2021-03-16T18:38:01.942282Z',
        description: 'Time when cancellation or bust was requested (if applicable)',
      }),
      t.Null(),
    ]),
  ),
  canceled_at: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Can be null' }),
      t.Null(),
    ]),
  ),
  client_order_id: t.Optional(
    t.String({
      maxLength: 128,
      example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
      description: 'Client unique order ID',
    }),
  ),
  commission: t.Optional(
    t.String({ example: '3.14', description: 'The dollar value commission for this order.' }),
  ),
  commission_bps: t.Optional(
    t.String({
      example: '10',
      description:
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
      deprecated: true,
    }),
  ),
  commission_type: t.Optional(CommissionTypeSchema),
  created_at: t.Optional(
    t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Time when order was entered' }),
  ),
  expired_at: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Can be null' }),
      t.Null(),
    ]),
  ),
  extended_hours: t.Optional(t.Boolean({ example: true })),
  failed_at: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Can be null' }),
      t.Null(),
    ]),
  ),
  filled_at: t.Optional(
    t.Union([
      t.Date({
        example: '2021-03-16T18:38:01.942282Z',
        description: 'Time the order was filled. Can be null if not filled',
      }),
      t.Null(),
    ]),
  ),
  filled_avg_price: t.Optional(
    t.Union([
      t.String({
        example: '4.2',
        description:
          'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
      }),
      t.Null(),
    ]),
  ),
  filled_qty: t.Optional(t.String({ example: '4.2', description: 'Filled quantity' })),
  group_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84',
      description:
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
    }),
  ),
  group_role: t.Optional(OrderGroupRoleSchema),
  hwm: t.Optional(
    t.Union([
      t.String({
        example: '3.14',
        description:
          'The highest (lowest) market price seen since the trailing stop order was submitted.',
      }),
      t.Null(),
    ]),
  ),
  id: t.String({
    format: 'uuid',
    example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
    description: 'Order ID generated by Alpaca',
  }),
  legs: t.Optional(
    t.Union([
      t.Array(OrderLegSchema, {
        description:
          'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null.',
      }),
      t.Null(),
    ]),
  ),
  limit_price: t.Optional(
    t.Union([t.String({ example: '3.14', description: 'Limit price' }), t.Null()]),
  ),
  notional: t.Optional(
    t.Union([
      t.String({
        example: '4.2',
        description:
          'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
      }),
      t.Null(),
    ]),
  ),
  order_class: t.Optional(OrderClassSchema),
  order_type: t.Optional(OrderTypeSchema),
  position_intent: t.Optional(PositionIntentSchema),
  qty: t.Optional(
    t.Union([
      t.String({
        example: '4.2',
        description:
          'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
      }),
      t.Null(),
    ]),
  ),
  replaced_at: t.Optional(
    t.Union([
      t.Date({ example: '2021-03-16T18:38:01.942282Z', description: 'Can be null' }),
      t.Null(),
    ]),
  ),
  replaced_by: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
        description: 'The order ID that this order was replaced by. (Can be null)',
      }),
      t.Null(),
    ]),
  ),
  replaces: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
        description: 'The order ID that this order replaces. (Can be null)',
      }),
      t.Null(),
    ]),
  ),
  settlement_currency: t.Optional(
    t.String({ description: 'Settlement currency of the order. Omitted when the order has none.' }),
  ),
  side: t.Optional(OrderSideSchema),
  status: t.Optional(OrderStatusSchema),
  stop_price: t.Optional(
    t.Union([t.String({ example: '3.14', description: 'Stop price' }), t.Null()]),
  ),
  submitted_at: t.Optional(
    t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description:
        'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
    }),
  ),
  swap_fee_bps: t.Optional(
    t.String({
      description:
        'Fee in basis points on top swap rate charged by the correspondent on every order',
    }),
  ),
  swap_rate: t.Optional(
    t.String({
      description:
        'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
    }),
  ),
  symbol: t.String({ example: 'AALP', description: 'The asset symbol' }),
  time_in_force: t.Optional(TimeInForceSchema),
  trail_percent: t.Optional(
    t.Union([
      t.String({
        example: '5.0',
        description: 'The percent value away from the high water mark for trailing stop orders.',
      }),
      t.Null(),
    ]),
  ),
  trail_price: t.Optional(
    t.Union([
      t.String({
        example: '3.14',
        description: 'The dollar value away from the high water mark for trailing stop orders.',
      }),
      t.Null(),
    ]),
  ),
  type: t.Optional(OrderTypeSchema),
  updated_at: t.Optional(
    t.Date({
      example: '2021-03-16T18:38:01.942282Z',
      description: 'Time of most recent change to the order',
    }),
  ),
  usd: t.Optional(
    t.Object(
      {},
      {
        description:
          'Nested object to encompass the USD equivalent fields for the local currency fields',
      },
    ),
  ),
})

export const OrderClosedResponseSchema = t.Object(
  {
    body: t.Optional(OrderSchema),
    id: t.String({ format: 'uuid', description: 'UUID of the order that was canceled' }),
    status: t.Integer({
      maximum: 9007199254740991,
      description: 'Http status code for the attempt to close this Order',
    }),
  },
  {
    title: 'OrderClosedResponse',
    description: 'Represents the result of asking the api to cancel an Order.\n',
  },
)

export const OvercontributedIRAAccountSchema = t.Object({
  account_id: t.Optional(t.String({ description: 'The account id' })),
  tax_year: t.Optional(t.Number({ description: 'The tax year' })),
  total_contribution_amount: t.Optional(t.Number({ description: 'The total contribution amount' })),
})

export const PartyErrorResponseSchema = t.Object(
  {
    error: t.UnionEnum(
      [
        'invalid_request',
        'not_found',
        'unauthorized',
        'forbidden',
        'internal_error',
        'party_not_found',
        'invalid_party_id',
        'email_in_use',
        'rate_limited',
      ],
      {
        example: 'invalid_request',
        description: 'Machine-readable error code',
        default: undefined,
      },
    ),
    error_description: t.Optional(
      t.String({ example: 'Validation failed', description: 'Human-readable error description' }),
    ),
    fields: t.Optional(
      t.Array(
        t.Object({
          error: t.Optional(
            t.String({
              example: 'must be an authorized signer of the party',
              description: 'Error message associated with the field',
            }),
          ),
          name: t.String({
            example: 'signer_party_id',
            description: 'Name of the invalid request field',
          }),
        }),
        {
          example: [
            { error: 'must be an authorized signer of the party', name: 'signer_party_id' },
          ],
          description: 'List of invalid request fields, if any',
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    title: 'PartyErrorResponse',
    description:
      'Error response returned by party, agreement, document, and verification endpoints.',
  },
)

export const RebalancingConditionsResponseSchema = t.Object(
  {
    day: t.Union([
      t.String({
        example: '1',
        description:
          'Calendar day. For weekly: monday-friday. For monthly and quarterly: a day of the month from 1 to 31. For annually: MM-DD. null when the condition is not a calendar. Always present.',
      }),
      t.Null(),
    ]),
    percent: t.Union([
      t.String({
        example: '5',
        description:
          'Drift band threshold as a decimal string, up to two decimal places. null when the condition is not a drift band. Always present.',
      }),
      t.Null(),
    ]),
    sub_type: t.String({
      example: 'absolute',
      description:
        'For drift_band: absolute or relative. For calendar: weekly, monthly, quarterly, or annually. Empty string for on_portfolio_update, which has no sub-type. Always present.',
    }),
    type: t.UnionEnum(['drift_band', 'calendar', 'on_portfolio_update'], {
      example: 'drift_band',
      description: 'Condition that triggers automatic rebalancing.',
      default: undefined,
    }),
  },
  {
    example: { day: null, percent: '5', sub_type: 'absolute', type: 'drift_band' },
    title: 'RebalancingConditionsResponse',
    description:
      'A rebalancing condition as returned on a portfolio. type, sub_type, percent, and day are always present. percent and day are null when they do not apply.',
  },
)

export const PortfolioWeightsSchema = t.Object(
  {
    percent: t.String({ description: 'Percentage allocated to this weight as a decimal string.' }),
    symbol: t.Union([
      t.String({ description: 'Asset symbol. `null` for cash weights. Always present.' }),
      t.Null(),
    ]),
    type: t.UnionEnum(['cash', 'asset'], {
      description: 'Type of weight entry in a portfolio.',
      default: undefined,
    }),
  },
  { title: 'PortfolioWeights' },
)

export const PortfolioSchema = t.Object(
  {
    cooldown_days: t.Integer({
      maximum: 9007199254740991,
      description:
        'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
    }),
    created_at: t.Optional(t.String({ description: 'Portfolio creation timestamp' })),
    description: t.Optional(t.String({ description: 'Text to describe portfolio' })),
    id: t.Optional(t.String({ description: 'Portfolio ID' })),
    name: t.Optional(t.String({ description: 'Name of portfolio' })),
    rebalance_conditions: t.Array(RebalancingConditionsResponseSchema, {
      example: [],
      description:
        'Conditions that trigger automatic rebalancing. Always returned as an array; an empty array means the portfolio has no conditions.',
    }),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'needs_adjustment'], {
        description: 'Current status of portfolio',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(t.String({ description: 'Portfolio updated timestamp' })),
    weights: t.Optional(
      t.Array(PortfolioWeightsSchema, {
        description:
          'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
      }),
    ),
  },
  { title: 'Portfolio' },
)

export const PortfolioHistoryTimeframeSchema = t.UnionEnum(['1D', '1H', '15Min', '5Min', '1Min'], {
  example: '15Min',
  description: 'An interval, duration, or window of time.',
  default: undefined,
})

export const PortfolioHistorySchema = t.Object(
  {
    base_value: t.Union([
      t.Number({ description: 'Basis in dollar of the profit loss calculation.' }),
      t.Null(),
    ]),
    base_value_asof: t.Optional(
      t.Date({
        example: '2023-10-20',
        description:
          "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
      }),
    ),
    cashflow: t.Optional(
      t.Record(t.String(), t.Array(t.Number()), {
        description: 'Accumulated value in dollar amount as of the end of each time window.',
      }),
    ),
    equity: t.Array(t.Union([t.Number(), t.Null()]), {
      description:
        'Equity value of the account in dollar amount as of the end of each time window.',
    }),
    profit_loss: t.Array(t.Union([t.Number(), t.Null()]), {
      description: 'Profit/loss in dollar from the base value.',
    }),
    profit_loss_pct: t.Array(t.Union([t.Number(), t.Null()]), {
      example: [0.001, 0.002],
      description: 'Profit/loss in percentage from the base value.',
    }),
    timeframe: PortfolioHistoryTimeframeSchema,
    timestamp: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description:
        'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
    }),
  },
  {
    title: 'PortfolioHistory',
    description: 'Timeseries data for equity and profit loss information of the account.',
  },
)

export const PortfolioHistoryErrorSchema = t.Object(
  {
    code: t.Integer({ maximum: 9007199254740991, example: 40010001 }),
    message: t.String({ example: 'query: "timeframe": invalid value: "2Min"' }),
  },
  {
    title: 'Portfolio History Error',
    description: 'Error returned by the portfolio history endpoint.',
  },
)

export const PortfolioRunInitiatorSchema = t.UnionEnum(['system', 'api', 'dashboard'], {
  title: 'PortfolioRunInitiator',
  description:
    'Who created the run: `system` for runs Alpaca creates (scheduled rebalancing and subscription creation), `api` for runs created with `POST /v1/rebalancing/runs`, or `dashboard` for runs created by a user in the Broker API dashboard.',
  default: undefined,
})

export const SkippedOrderSchema = t.Object(
  {
    currency: t.Optional(t.String({ description: 'Currency of the order' })),
    notional: t.Optional(t.String({ description: 'Notional value of the order' })),
    reason: t.String({ description: 'Reason for the order being skipped' }),
    reason_details: t.String({ description: 'Formatted error message with the cause of the skip' }),
    side: t.Optional(
      t.UnionEnum(['buy', 'sell', 'sell_short'], {
        description: 'Side of the order (buy, sell, sell_short)',
        default: undefined,
      }),
    ),
    symbol: t.String({ description: 'Symbol for which the adjustment was skipped' }),
  },
  {
    title: 'SkippedOrder',
    description:
      "Skipped orders model contains information for such orders that the rebalancing engine didn't send to our order system due to some validation issues.",
  },
)

export const PortfolioRunStatusSchema = t.UnionEnum(
  [
    'QUEUED',
    'IN_PROGRESS',
    'CANCELED',
    'CANCELED_MID_RUN',
    'ERROR',
    'TIMEOUT',
    'COMPLETED_ADJUSTED',
    'COMPLETED_SUCCESS',
  ],
  {
    title: 'PortfolioRunStatus',
    description:
      "|       Status       | Final |                                 Represented State                                |                                                         Notes                                                        |\n|:------------------:|:-----:|:--------------------------------------------------------------------------------:|:--------------------------------------------------------------------------------------------------------------------:|\n| QUEUED             | No    | The run has been queued, waiting for our system to process it.                   | Runs only executed when the US market is open and there's at least 15 minutes before the market closes.              |\n| IN_PROGRESS        | No    | Portfolio adjustment is in progress.                                             |                                                                                                                      |\n| CANCELED           | Yes, unless the run was already placing orders | Portfolio run canceled before it started, or while waiting to be retried | If the run was already placing orders, those orders are not canceled and the run's final status can replace CANCELED. |\n| CANCELED_MID_RUN   | Yes   | Portfolio run canceled while executing.                                          | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| ERROR              | Yes   | There was an error while rebalancing the portfolio.                              | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| TIMEOUT            | Yes   | A timeout occurred while rebalancing the portfolio.                               | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| COMPLETED_ADJUSTED | Yes   | The portfolio has been adjusted                                                  | The adjustments have been prepared, but the run details haven't yet updated with the list of resulting orders        |\n| COMPLETED_SUCCESS  | Yes   | The portfolio has been adjusted, run status updated                              |                                                                                                                      |",
    default: undefined,
  },
)

export const PortfolioRunTypeSchema = t.UnionEnum(
  ['full_rebalance', 'partial_liquidation', 'invest_cash'],
  {
    title: 'PortfolioRunType',
    description:
      'full_rebalance, partial_liquidation, or invest_cash. partial_liquidation is emitted when a run has that type. Creating one through the REST API is rejected today.',
    default: undefined,
  },
)

export const PortfolioRunSchema = t.Object(
  {
    account_id: t.Optional(t.String({ description: 'Account ID for given run' })),
    canceled_at: t.Optional(t.String({ description: 'RFC3339 format' })),
    completed_at: t.Optional(t.String({ description: 'RFC3339 format' })),
    failed_orders: t.Optional(
      t.Array(OrderSchema, { description: 'Array of failed orders for this run' }),
    ),
    id: t.Optional(t.String({ description: 'Run ID' })),
    initiated_from: t.Optional(PortfolioRunInitiatorSchema),
    orders: t.Optional(
      t.Array(OrderSchema, { description: 'Array of executed orders for this run' }),
    ),
    portfolio_id: t.Optional(t.String({ description: 'Portfolio ID for given run' })),
    reason: t.Optional(t.String({ description: 'Explainer text in case of failed runs' })),
    skipped_orders: t.Optional(
      t.Array(SkippedOrderSchema, { description: 'Array of skipped order for this run' }),
    ),
    status: t.Optional(PortfolioRunStatusSchema),
    type: t.Optional(PortfolioRunTypeSchema),
    updated_at: t.Optional(t.String({ description: 'RFC3339 format' })),
    weights: t.Optional(
      t.Array(PortfolioWeightsSchema, { description: 'Considered weighting for this run' }),
    ),
  },
  { title: 'PortfolioRun' },
)

export const TradeMarkerSchema = t.UnionEnum(['discretionary', 'unsolicited'], {
  title: 'TradeMarker',
  description:
    'How trades for a rebalancing subscription are marked. `discretionary` sends those orders as discretion exercised. `unsolicited` leaves them unmarked.',
  default: undefined,
})

export const PortfolioSubscriptionSchema = t.Object(
  {
    account_id: t.String({ description: 'Account ID subscribing to portfolio' }),
    created_at: t.Date({ description: 'Subscription creation timestamp' }),
    id: t.String({ description: 'Subscription ID' }),
    last_rebalanced_at: t.Optional(
      t.String({ description: 'Last rebalancing event for this subscription. Can be null.' }),
    ),
    portfolio_id: t.String({ description: 'Portfolio ID for subscription' }),
    trade_marker: t.Union([TradeMarkerSchema, t.Null()], {
      description:
        'How trades for this subscription are marked. `null` on subscriptions created before trade markers.',
    }),
  },
  { title: 'PortfolioSubscription' },
)

export const PortfolioWeightRequestBaseSchema = t.Object(
  {
    percent: t.String({
      example: '50',
      description:
        'Percentage allocated to this weight. Values must be greater than zero, and all supplied weights must total exactly 100.',
    }),
    symbol: t.Optional(
      t.Union([
        t.String({ description: 'Asset symbol. Required and non-null when `type` is `asset`.' }),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(['cash', 'asset'], {
      description: 'Type of weight entry in a portfolio.',
      default: undefined,
    }),
  },
  {
    title: 'PortfolioWeightRequestBase',
    description: 'Shared fields for a portfolio weight in a create or update request.',
  },
)

export const PortfolioWeightAssetEntrySchema = t.Intersect(
  [PortfolioWeightRequestBaseSchema, t.Object({ symbol: t.String(), type: t.Literal('asset') })],
  { title: 'PortfolioWeightAssetEntry', description: 'An asset weight. `symbol` is required.' },
)

export const PortfolioWeightCashEntrySchema = t.Intersect(
  [PortfolioWeightRequestBaseSchema, t.Object({ type: t.Literal('cash') })],
  {
    title: 'PortfolioWeightCashEntry',
    description: 'A cash weight. `symbol` is optional and may be null.',
  },
)

export const PortfolioWeightRequestSchema = t.Union(
  [PortfolioWeightCashEntrySchema, PortfolioWeightAssetEntrySchema],
  {
    title: 'PortfolioWeightRequest',
    description: 'Weight entry in a portfolio create or update request, selected by `type`.',
  },
)

export const USDPositionSchema = t.Object(
  {
    avg_entry_price: t.Optional(
      t.String({ example: '71.43', description: 'Average entry price of the position in USD' }),
    ),
    change_today: t.Optional(
      t.String({
        example: '0.67',
        description: 'Percent change from last day price (by a factor of 1)',
      }),
    ),
    cost_basis: t.Optional(t.String({ example: '333.33', description: 'Total cost basis in USD' })),
    current_price: t.Optional(
      t.String({ example: '80.0', description: 'Current asset price per share in USD' }),
    ),
    lastday_price: t.Optional(
      t.String({
        example: '79.33',
        description:
          "Last day's asset price per share based on the closing value of the last trading day in USD",
      }),
    ),
    market_value: t.Optional(
      t.String({ example: '400.00', description: 'Total market value of the position in USD' }),
    ),
    unrealized_intraday_pl: t.Optional(
      t.String({ example: '6.67', description: 'Unrealized profit/loss in USD for the day' }),
    ),
    unrealized_intraday_plpc: t.Optional(
      t.String({
        example: '0.0084',
        description: 'Unrealized interday profit/loss percent (by a factor of 1)',
      }),
    ),
    unrealized_pl: t.Optional(
      t.String({ example: '66.67', description: 'Unrealized profit/loss in USD' }),
    ),
    unrealized_plpc: t.Optional(
      t.String({
        example: '0.2',
        description: 'Unrealized profit/loss percent (by a factor of 1)',
      }),
    ),
  },
  {
    title: 'USDPosition',
    description: 'Position values in USD. This is returned for LCT (non-USD) accounts only.',
  },
)

export const PositionSchema = t.Object(
  {
    asset_class: AssetClassSchema,
    asset_id: t.String({
      format: 'uuid',
      example: '904837e3-3b76-47ec-b432-046db621571b',
      description: 'Asset ID (For options this represents the option contract ID)',
    }),
    asset_marginable: t.Optional(
      t.Boolean({ description: 'Indicates if this asset is marginable' }),
    ),
    avg_entry_price: t.String({
      example: '100.0',
      description: 'Average entry price of the position',
    }),
    avg_entry_swap_rate: t.Optional(
      t.String({
        example: '1.40',
        description:
          'The average swap rate of the position. This is only returned for LCT accounts.',
      }),
    ),
    change_today: t.String({
      example: '0.0084',
      description: 'Percent change from last day price (by a factor of 1)',
    }),
    cost_basis: t.String({ example: '500.0', description: 'Total cost basis' }),
    current_price: t.String({ example: '120.0', description: 'Current asset price per share' }),
    exchange: t.String({ example: 'NASDAQ', description: 'Exchange name of the asset' }),
    lastday_price: t.String({
      example: '119.0',
      description:
        "Last day's asset price per share based on the closing value of the last trading day",
    }),
    market_value: t.String({ example: '600.0', description: 'Total market value of the position' }),
    qty: t.String({ example: '5', description: 'The number of shares' }),
    qty_available: t.String({
      example: '5',
      description:
        'Total number of shares available minus open orders / locked for options covered call',
    }),
    side: t.UnionEnum(['long', 'short'], { example: 'long', default: undefined }),
    swap_rate: t.Optional(
      t.String({
        example: '1.50',
        description: 'The latest swap rate. This is only returned for LCT accounts.',
      }),
    ),
    symbol: t.String({ example: 'AAPL', description: 'Asset symbol' }),
    unrealized_intraday_pl: t.String({
      example: '10.0',
      description: 'Unrealized profit/loss for the day',
    }),
    unrealized_intraday_plpc: t.String({
      example: '0.0084',
      description: 'Unrealized interday profit/loss percent (by a factor of 1)',
    }),
    unrealized_pl: t.String({ example: '100.0', description: 'Unrealized profit/loss' }),
    unrealized_plpc: t.String({
      example: '0.20',
      description: 'Unrealized profit/loss percent (by a factor of 1)',
    }),
    usd: t.Optional(USDPositionSchema),
  },
  {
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

export const PositionClosedResponseSchema = t.Object(
  {
    body: t.Optional(
      t.Union([OrderSchema, ClosePositionErrorSchema], {
        description:
          'The Order used to close out the position when `status` is 200; otherwise the error object.',
      }),
    ),
    status: t.Integer({
      maximum: 9007199254740991,
      description: 'Http status code for the attempt to close this position',
    }),
    symbol: t.String({ description: 'Symbol name of the asset' }),
  },
  {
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
    title: 'PositionClosedResponse',
    description:
      'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
  },
)

export const RebalancerEventRebalanceConditionSchema = t.Object(
  {
    day: t.Optional(
      t.String({
        description:
          'Calendar day. A lowercase weekday name (`monday` through `friday`) for `weekly`, a day of the month (`1` to `31`) for `monthly` and `quarterly`, and `MM-DD` for `annually`. Omitted when empty.',
      }),
    ),
    percent: t.Optional(
      t.String({
        description: 'Decimal string. Present for drift_band conditions. Omitted when empty.',
      }),
    ),
    sub_type: t.Optional(
      t.UnionEnum(['absolute', 'relative', 'weekly', 'monthly', 'quarterly', 'annually'], {
        description: 'Omitted when the producer sends no subtype.',
        default: undefined,
      }),
    ),
    type: t.UnionEnum(['drift_band', 'calendar', 'on_portfolio_update'], { default: undefined }),
  },
  {
    title: 'RebalancerEventRebalanceCondition',
    description:
      'Rebalance condition on a `portfolio.status_changed` event. Empty `sub_type`, `percent`, and `day` are omitted.',
  },
)

export const RebalancerEventPortfolioSchema = t.Object(
  {
    cooldown_days: t.Integer({ maximum: 9007199254740991 }),
    created_at: t.Date(),
    description: t.String(),
    id: t.String({ format: 'uuid' }),
    name: t.String(),
    rebalance_conditions: t.Array(RebalancerEventRebalanceConditionSchema),
    status: t.UnionEnum(['active', 'inactive', 'needs_adjustment'], { default: undefined }),
    updated_at: t.Date(),
    weights: t.Array(PortfolioWeightsSchema),
  },
  {
    title: 'RebalancerEventPortfolio',
    description:
      'Portfolio snapshot carried on `portfolio.status_changed`, including weights and rebalance conditions.',
  },
)

export const RebalancerPortfolioStatusChangedEventSchema = t.Object(
  {
    at: t.Date({ description: 'Business time of the portfolio status transition.' }),
    event_id: t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' }),
    event_type: t.Literal('portfolio.status_changed'),
    portfolio: RebalancerEventPortfolioSchema,
  },
  {
    title: 'RebalancerPortfolioStatusChangedEvent',
    description:
      'Emitted when a portfolio status changes. `at` is the business time of the transition.',
  },
)

export const RebalancerEventRunSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid' }),
    canceled_at: t.Union([t.Date(), t.Null()]),
    completed_at: t.Union([t.Date(), t.Null()]),
    created_at: t.Date(),
    id: t.String({ format: 'uuid' }),
    initiated_from: PortfolioRunInitiatorSchema,
    portfolio_id: t.String({ format: 'uuid' }),
    reason: t.Union([t.String(), t.Null()]),
    status: t.UnionEnum(
      [
        'QUEUED',
        'IN_PROGRESS',
        'CANCELED',
        'ERROR',
        'TIMEOUT',
        'COMPLETED_ADJUSTED',
        'COMPLETED_SUCCESS',
      ],
      {
        description:
          'Run status delivered on the rebalancer stream. `CANCELED_MID_RUN` is a REST portfolio-run status and is not sent on this stream.',
        default: undefined,
      },
    ),
    type: PortfolioRunTypeSchema,
    updated_at: t.Date(),
  },
  {
    title: 'RebalancerEventRun',
    description:
      'Full run snapshot sent on `run.created` and `run.status_changed`. Order lists are omitted; read them from `GET /v1/rebalancing/runs/{run_id}`.',
  },
)

export const RebalancerRunCreatedEventSchema = t.Object(
  {
    at: t.Date({ description: 'Business time of the run creation.' }),
    event_id: t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' }),
    event_type: t.Literal('run.created'),
    run: RebalancerEventRunSchema,
  },
  {
    title: 'RebalancerRunCreatedEvent',
    description:
      'Emitted when a portfolio run is created. `run` is the full run snapshot, without order lists.',
  },
)

export const RebalancerRunStatusChangedEventSchema = t.Object(
  {
    at: t.Date({ description: 'Business time of the run status transition.' }),
    event_id: t.String({ pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$' }),
    event_type: t.Literal('run.status_changed'),
    run: RebalancerEventRunSchema,
  },
  {
    title: 'RebalancerRunStatusChangedEvent',
    description:
      'Emitted when a portfolio run status changes. `run` is the same full snapshot sent on `run.created`.',
  },
)

export const RebalancerEventSchema = t.Union(
  [
    RebalancerPortfolioStatusChangedEventSchema,
    RebalancerRunCreatedEventSchema,
    RebalancerRunStatusChangedEventSchema,
  ],
  {
    title: 'RebalancerEvent',
    description:
      'A correspondent-scoped rebalancer event delivered on `GET /v2/events/rebalancer`.\n\n`event_type` is one of `portfolio.status_changed`, `run.created`, or `run.status_changed`.\n',
  },
)

export const RebalancingConditionsSchema = t.Object(
  {
    day: t.Optional(
      t.String({
        description:
          'Used to specify the rebalancing day for conditions of type = calendar. Only permitted and required for type = calendar. In scenarios when the specified day aligns to a non-trading day, the rebalance will be triggered on the preceding trading day. For type= annually, the value must be passed in MM-DD format. If 02-29 is specified and the current year is not a leap year, the rebalance will occur on the trading day preceding 2/29. For type= quarterly and monthly the value must be an integer between 1 and 31 inclusive. This represents the day of month. For quarterly, rebalancing will trigger on this day in January, March, June, and December. If the specified day is non-existent for the month then the rebalancing will trigger on the preceding trading day. For type = weekly, permitted values are Monday, Tuesday, Wednesday, Thursday, Friday.',
      }),
    ),
    percent: t.Optional(
      t.String({
        description:
          'Must be a positive value, up to two decimal places. Only permitted and required for type = drift_band. This is the max allowable drift percent from any target weight (+/-)',
      }),
    ),
    sub_type: t.Optional(
      t.UnionEnum(['absolute', 'relative', 'weekly', 'monthly', 'quarterly', 'annually'], {
        description:
          'For type = drift_band: absolute or relative. For type = calendar: weekly,monthly, quarterly or annually. For type = on_portfolio_update: there is no subtype',
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['drift_band', 'calendar', 'on_portfolio_update'], {
        description: 'Possible values of drift_band, calendar or on_portfolio_update',
        default: undefined,
      }),
    ),
  },
  { title: 'RebalancingConditions' },
)

export const ReportsResponseSchema = t.Object({
  account_no: t.String(),
  deadline: t.Date(),
  instant_funding_transfers: t.Optional(t.Array(InstantFundingSchema)),
  system_date: t.Date(),
  total_amount_owed: t.String(),
  total_interest_penalty: t.String(),
})

export const ReverseBatchJournalRequestSchema = t.Object(
  {
    entries: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(t.String({ description: "Journal amount in the entry's `currency`" })),
          currency: t.Optional(
            t.String({
              description:
                "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
            }),
          ),
          description: t.Optional(
            t.String({ description: 'Journal description, gets returned in the response' }),
          ),
          from_account: t.Optional(
            t.String({ description: 'The ID of the from_account that you want to journal from' }),
          ),
        }),
      ),
    ),
    entry_type: t.Optional(t.Literal('JNLC', { description: 'Only supports `JNLC` for now' })),
    to_account: t.Optional(
      t.String({ description: 'The destination of funds. Most likely is your Sweep Firm Account' }),
    ),
  },
  {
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

export const VASPSchema = t.Object(
  {
    address: t.Optional(t.String()),
    city: t.Optional(t.String()),
    country: t.Optional(
      t.String({ example: 'US', description: 'ISO 3166-1 alpha-2 country code for the VASP.' }),
    ),
    did: t.Optional(
      t.String({
        pattern: '^did:[a-zA-Z0-9]*:.*$',
        example: 'did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4',
        description: 'The W3C Decentralized Identifier (DID) representing the VASP.',
      }),
    ),
    emailDomain: t.Optional(t.String()),
    id: t.String({
      example: 'vasp-1',
      description: 'Opaque identifier for the VASP directory record.',
    }),
    name: t.String(),
    postalCode: t.Optional(t.String()),
    state: t.Optional(t.String()),
    website: t.Optional(t.String({ format: 'uri' })),
  },
  { description: 'Virtual Asset Service Provider returned by the directory search.' },
)

export const SearchVASPsResponseSchema = t.Object(
  {
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Total count of matching records.',
      }),
    ),
    vasps: t.Array(VASPSchema, { example: [{ id: 'vasp-1', name: 'Example Exchange' }] }),
  },
  { description: 'Paginated VASP directory search results.' },
)

export const SettlementStatusSchema = t.UnionEnum(
  ['PENDING', 'AWAITING_ADDITIONAL_FUNDS', 'COMPLETED', 'FAILED'],
  {
    description:
      'Values:\n * `PENDING`: Created and waiting to be processed\n * `AWAITING_ADDITIONAL_FUNDS`: Waiting for additional funds to be deposited\n * `COMPLETED`: All transactions are reconciled\n * `FAILED`: Attempt to process this settlement has failed. If this is observed\n  additional remittance information may be required, or one of the transfers being settled\n  accrued additional interest since the settlement was created.\n',
    default: undefined,
  },
)

export const SettlementResponseSchema = t.Object(
  {
    additional_info: t.Optional(t.String()),
    asset_class: t.Optional(JITAssetClassSchema),
    completed_at: t.Optional(t.Date()),
    created_at: t.Date(),
    currency: t.Optional(
      t.String({
        description: 'The currency of the settlement. Only applicable to JIT settlements.\n',
      }),
    ),
    id: t.String({ format: 'uuid' }),
    interest_amount: t.Optional(
      t.String({
        description:
          'The total interest amount accrued on the transfers included in this settlement. Only applicable for instant funding settlements.\n',
      }),
    ),
    reason: t.Optional(t.String({ description: 'The reason for failure, if applicable\n' })),
    source_account_number: t.Optional(t.String()),
    status: SettlementStatusSchema,
    total_amount: t.String(),
    updated_at: t.Date(),
  },
  { description: 'A settlement response, either from creation or retrieval\n' },
)

export const SettlementsResponseSchema = t.Object(
  { settlements: t.Array(SettlementResponseSchema) },
  { description: 'Response to a successful settlements request\n' },
)

export const SignedAgreementTypeSchema = t.UnionEnum(
  [
    'margin_agreement',
    'certifications_and_resolutions_statement',
    'nasdaq_agreement',
    'nyse_agreement',
    'oauth_api_agreement',
    'opra_agreement',
    'trusted_contact_consent',
    'custodian_customer_agreement',
    'account_agreement',
    'customer_agreement',
    'options_agreement',
    'master_securities_lending_agreement',
    'crypto_agreement',
    'dvp_customer_agreement',
    'etc_agreement',
    'joint_account_agreement',
  ],
  {
    example: 'certifications_and_resolutions_statement',
    title: 'SignedAgreementType',
    description:
      'The type of agreement that was signed. Union of per-party and per-account\nagreement types returned by `POST /v1/agreements`.\n\nPer-party agreements (no `account_id`):\n- margin_agreement\n- certifications_and_resolutions_statement (legal entities only)\n- nasdaq_agreement\n- nyse_agreement\n- oauth_api_agreement\n- opra_agreement\n- trusted_contact_consent\n- custodian_customer_agreement\n\nPer-account agreements (`account_id` present):\n- account_agreement\n- customer_agreement\n- options_agreement\n- master_securities_lending_agreement\n- crypto_agreement\n- dvp_customer_agreement\n- etc_agreement\n- joint_account_agreement\n',
    default: undefined,
  },
)

export const SignedAgreementSchema = t.Object(
  {
    account_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'd7e8f9a0-b1c2-3d4e-5f67-890123456789',
        description:
          'The account associated with this agreement. Present for per-account agreements\nsuch as `customer_agreement`, `account_agreement`, `options_agreement`,\n`master_securities_lending_agreement`, `crypto_agreement`,\n`dvp_customer_agreement`, `etc_agreement`, and `joint_account_agreement`.\n',
      }),
    ),
    agreement: SignedAgreementTypeSchema,
    ip_address: t.String({
      example: '10.0.0.50',
      description: 'The IP address from which the agreement was signed',
    }),
    party_id: t.String({
      format: 'uuid',
      example: 'e4d3c2b1-a098-7654-3210-fedcba987654',
      description: 'The party that signed the agreement',
    }),
    revision: t.Optional(
      t.String({
        example: '01.2024.02',
        description:
          'The agreement revision. The format is `XX.YYYY.MM` where XX is an incrementing\nrevision number, YYYY is the year and MM is the month. If the revision is not\nspecified in the request, the active revision will be used, which will align\nwith the [Alpaca Documents Library](https://alpaca.markets/disclosures).\nOmitted for agreement types that do not support revisions\n(`nasdaq_agreement`, `nyse_agreement`, `oauth_api_agreement`).\n',
      }),
    ),
    signed_at: t.Date({
      example: '2024-08-18T14:00:00Z',
      description: 'The timestamp when the agreement was signed',
    }),
    signer_party_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c',
        description:
          'The party ID of the authorized signer who signed on behalf of a legal entity.\nRequired for legal entity parties.\n',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'SignedAgreement',
    description:
      'A signed agreement between a party and Alpaca, as returned by\n`POST /v1/agreements`. Includes both per-party and per-account agreements.\n',
  },
)

export const TransferStatusSchema = t.UnionEnum(
  [
    'QUEUED',
    'APPROVAL_PENDING',
    'PENDING',
    'SENT_TO_CLEARING',
    'REJECTED',
    'CANCELED',
    'APPROVED',
    'COMPLETE',
    'RETURNED',
  ],
  {
    example: 'QUEUED',
    description:
      '- **QUEUED**\nTransfer is in queue to be processed.\n- **APPROVAL_PENDING**\nTransfer is pending approval.\n- **PENDING**\nTransfer is pending processing.\n- **SENT_TO_CLEARING**\nTransfer is being processed by the clearing firm.\n- **REJECTED**\nTransfer is rejected.\n- **CANCELED**\nClient initiated transfer cancellation.\n- **APPROVED**\nTransfer is approved.\n- **COMPLETE**\nTransfer is completed.\n- **RETURNED**\nThe bank issued an ACH return for the transfer.\n',
    default: undefined,
  },
)

export const SimulatedIncomingWireSchema = t.Object(
  {
    account_number: t.String({
      example: '123456789',
      description: 'Account number of the destination account.',
    }),
    amount: t.String({ example: '1000', description: 'Amount of the incoming wire.' }),
    batch_processed_at: t.Date({
      example: '0001-01-01T00:00:00Z',
      description: 'Not currently populated. Always returns the zero time `0001-01-01T00:00:00Z`.',
    }),
    correspondent: t.String({
      example: 'TEST',
      description: 'Your 4-character correspondent code.',
    }),
    create_at: t.Date({
      example: '2026-11-09T17:45:12.123456Z',
      description: 'Timestamp when the incoming wire was created.',
    }),
    currency: CurrencySchema,
    delay_until: t.Union([
      t.Date({
        example: null,
        description:
          'The `delay_until` value from the request, or `null` if none was sent. Not used to delay processing.',
      }),
      t.Null(),
    ]),
    id: t.String({
      format: 'uuid',
      example: '0b6c4a9e-2f4d-4b8a-9c1e-7f3d2a1b5c6d',
      description: 'The incoming wire ID.',
    }),
    status: TransferStatusSchema,
    wire_instructions: t.String({
      example: 'FFC TEST-123456789',
      description: 'The `wire_instructions` value from the request.',
    }),
  },
  {
    title: 'SimulatedIncomingWire',
    description:
      'A simulated incoming wire transfer created with `POST /v1/testing/incoming_wires`.\n\nAvailable in the sandbox environment only.',
  },
)

export const SortOrderSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const StatusFundingEventSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid', minLength: 1, description: 'Account UUID' }),
    at: t.String({ minLength: 1, description: 'Timestamp of when the transfer status changed' }),
    correspondent: t.String({ minLength: 1, maxLength: 4, description: "Correspondent's code" }),
    entity_id: t.String({ format: 'uuid', minLength: 1, description: "Entity's UUID" }),
    entity_type: t.UnionEnum(['BankRelationship', 'WireBank', 'Transfer', 'FundingWallet'], {
      description: 'Type of funding entity that `entity_id` identifies.',
      default: undefined,
    }),
    event_id: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      minLength: 1,
      description: 'lexically sortable, monotonically increasing character array',
    }),
    reason: t.Optional(
      t.String({
        description: 'Used when an a bank relationship is rejected, a wire bank is canceled, etc.',
      }),
    ),
    status_from: t.Optional(
      t.String({
        description:
          'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
      }),
    ),
    status_to: t.String({
      minLength: 1,
      description:
        'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
    }),
  },
  {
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
    title: 'StatusFundingEvent',
    description:
      "Represents a change in a Funding entity's status, sent over the events streaming api. Currently, the supported entities are: bank relationships, bank wires, transfers and funding wallets.",
  },
)

export const SystemEventV2Schema = t.Object(
  {
    at: t.Date({ description: 'Timestamp of the event' }),
    description: t.String({ description: 'The human readable description of the system event' }),
    event_id: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description: 'lexically sortable, monotonically increasing character array',
    }),
    system_date: t.Date({ description: 'the system date to which this system event belongs to' }),
    type: t.UnionEnum(['eod_balances_ready', 'eod_positions_ready'], {
      description: 'the machine readable type of the system event',
      default: undefined,
    }),
  },
  {
    examples: [
      {
        at: '2026-01-05T10:28:23.163857Z',
        description: 'End-of-day balances are now available.',
        event_id: '01F535Y1FVY8WZHE763HCNS8SZ',
        system_date: '2026-01-05',
        type: 'eod_balances_ready',
      },
    ],
    title: 'SystemEvent',
    description:
      'Represents that system event had occurred and sent over the events streaming api.\n',
  },
)

export const TokenizationIssuerSchema = t.UnionEnum(
  ['binance', 'bitget', 'coinbase', 'ondo', 'robinhood', 'st0x', 'xstocks'],
  {
    example: 'xstocks',
    title: 'TokenizationIssuer',
    description: "The tokenized asset's issuer",
    default: undefined,
  },
)

export const TokenizationNetworkSchema = t.UnionEnum(
  [
    'arbitrum',
    'base',
    'binance',
    'cronos',
    'ethereum',
    'hypercore',
    'hyperevm',
    'mantle',
    'robinhood',
    'solana',
    'ton',
    'tron',
  ],
  {
    example: 'solana',
    title: 'TokenizationNetwork',
    description: "The token's blockchain network",
    default: undefined,
  },
)

export const TokenizationMintCallbackSchema = t.Object(
  {
    client_account_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
      }),
    ),
    client_external_account_id: t.Optional(
      t.String({
        description:
          "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
      }),
    ),
    client_id: t.Optional(
      t.String({
        description:
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
        deprecated: true,
      }),
    ),
    network: t.Optional(TokenizationNetworkSchema),
    tokenization_request_id: t.String({
      format: 'uuid',
      description: 'Unique identifier of the tokenization request',
    }),
    tx_hash: t.String({
      description: 'Transaction hash of the completed request on the blockchain',
    }),
    wallet_address: t.Optional(
      t.String({ description: 'The wallet address to receive the tokenized asset' }),
    ),
  },
  { title: 'TokenizationMintCallback' },
)

export const TokenizationMintRequestSchema = t.Object(
  {
    client_request_id: t.Optional(
      t.String({
        maxLength: 128,
        description:
          'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
      }),
    ),
    issuer: TokenizationIssuerSchema,
    network: TokenizationNetworkSchema,
    qty: t.String({
      description:
        'The underlying quantity to convert into the tokenized asset. It can be fractional.',
    }),
    underlying_symbol: t.String({ description: 'The underlying asset symbol' }),
    wallet_address: t.String({ description: 'The wallet address to receive the tokenized asset' }),
  },
  { title: 'TokenizationMintRequest' },
)

export const TokenizationRequestStatusSchema = t.UnionEnum(['pending', 'rejected', 'completed'], {
  example: 'completed',
  title: 'TokenizationRequestStatus',
  description: 'Status of the tokenization request',
  default: undefined,
})

export const TokenizationMintResponseSchema = t.Object(
  {
    client_request_id: t.Optional(
      t.String({
        description:
          'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
      }),
    ),
    created_at: t.Date(),
    issuer: TokenizationIssuerSchema,
    network: TokenizationNetworkSchema,
    qty: t.String({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: t.String({ description: 'The tokenized asset symbol' }),
    tokenization_request_id: t.String({
      description: 'Unique identifier of the tokenization request set by Alpaca',
    }),
    underlying_symbol: t.String({ description: 'The underlying asset symbol' }),
  },
  { title: 'TokenizationMintResponse' },
)

export const TokenizationRedeemRequestSchema = t.Object(
  {
    client_account_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
      }),
    ),
    client_external_account_id: t.Optional(
      t.String({
        description:
          "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
      }),
    ),
    client_id: t.Optional(
      t.String({
        description:
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
        deprecated: true,
      }),
    ),
    issuer_request_id: t.String({
      description: 'Unique identifier of the redemption request set by the issuer',
    }),
    network: TokenizationNetworkSchema,
    qty: t.String({
      description: 'The quantity to convert into the underlying asset. It can be fractional.',
    }),
    token_symbol: t.String({ description: 'The tokenized asset symbol' }),
    tx_hash: t.String({
      description: 'Transaction hash of the completed request on the blockchain',
    }),
    underlying_symbol: t.String({ description: 'The underlying asset symbol' }),
    wallet_address: t.String({
      description: 'The address where the redeemed tokens were originally held',
    }),
  },
  { title: 'TokenizationRedeemRequest' },
)

export const TokenizationRequestTypeSchema = t.UnionEnum(['mint', 'redeem'], {
  example: 'mint',
  title: 'TokenizationRequestType',
  description: 'Tokenization request type',
  default: undefined,
})

export const TokenizationRedeemResponseSchema = t.Object(
  {
    created_at: t.Date(),
    issuer: TokenizationIssuerSchema,
    issuer_request_id: t.String({
      description: 'Unique identifier of the redemption request set by the issuer',
    }),
    network: TokenizationNetworkSchema,
    qty: t.String({
      description: 'The quantity to convert into the underlying asset. It can be fractional.',
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: t.String({ description: 'The tokenized asset symbol' }),
    tokenization_request_id: t.String({
      description: 'Unique identifier of the tokenization request set by Alpaca',
    }),
    tx_hash: t.String({
      description: 'Transaction hash of the completed request on the blockchain',
    }),
    type: TokenizationRequestTypeSchema,
    underlying_symbol: t.String({ description: 'The underlying asset symbol' }),
    wallet_address: t.String({
      description: 'The address where the redeemed tokens were originally held',
    }),
  },
  { title: 'TokenizationRedeemResponse' },
)

export const TokenizationTransferStatusSchema = t.UnionEnum(['pending', 'completed', 'rejected'], {
  example: 'completed',
  title: 'TokenizationTransferStatus',
  description:
    'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
  default: undefined,
})

export const TokenizationRequestSchema = t.Object(
  {
    account: t.Optional(
      t.String({
        description:
          '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
        deprecated: true,
      }),
    ),
    client_account_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
      }),
    ),
    client_external_account_id: t.Optional(
      t.String({
        description:
          'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
      }),
    ),
    client_request_id: t.Optional(
      t.String({
        description:
          'Authorized Participant-supplied label associated with this tokenization request',
      }),
    ),
    created_at: t.Date(),
    fees: t.Optional(
      t.Union([t.String({ description: 'Fees charged for this tokenization request' }), t.Null()]),
    ),
    issuer: TokenizationIssuerSchema,
    issuer_account: t.Optional(
      t.String({
        description:
          "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
        deprecated: true,
      }),
    ),
    issuer_request_id: t.Optional(
      t.Union([
        t.String({
          description: 'Unique identifier of the tokenization request set by the issuer',
        }),
        t.Null(),
      ]),
    ),
    network: TokenizationNetworkSchema,
    qty: t.String({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
    status: TokenizationRequestStatusSchema,
    token_symbol: t.String({ description: 'The tokenized asset symbol' }),
    tokenization_request_id: t.String({
      description: 'Unique identifier of the tokenization request set by Alpaca',
    }),
    transfer_status: t.Optional(TokenizationTransferStatusSchema),
    tx_hash: t.Optional(
      t.Union([
        t.String({ description: 'Transaction hash of the completed request on the blockchain' }),
        t.Null(),
      ]),
    ),
    type: TokenizationRequestTypeSchema,
    underlying_symbol: t.String({ description: 'The underlying asset symbol' }),
    updated_at: t.Optional(t.Union([t.Date(), t.Null()])),
    wallet_address: t.String({
      description: 'The wallet address associated with this tokenization request',
    }),
  },
  { title: 'TokenizationRequest' },
)

export const TradeAccountSchema = t.Object(
  {
    account_blocked: t.Boolean({
      example: false,
      description: 'If true, the account activity by user is prohibited.',
    }),
    account_number: t.Union([
      t.String({ example: '927584925', description: 'The account number' }),
      t.Null(),
    ]),
    accrued_fees: t.String({ example: '12345.6789', description: 'Accrued fees' }),
    admin_configurations: AdminConfigurationsSchema,
    balance_asof: t.String({
      example: '2021-04-01',
      description: 'The date of the snapshot for `last_*` fields',
    }),
    buying_power: t.String({
      example: '12345.6789',
      description:
        'Current available cash buying power. If multiplier = 2 then buying_power = max(equity-initial_margin(0) * 2). If multiplier = 1 then buying_power = cash.',
    }),
    cash: t.String({ example: '12345.6789', description: 'Cash balance' }),
    cash_transferable: t.Optional(
      t.String({ example: '12345.6789', description: 'Cash available for transfer (JNLC)' }),
    ),
    cash_withdrawable: t.Optional(
      t.String({ example: '12345.6789', description: 'Cash available for withdrawal' }),
    ),
    clearing_broker: t.Optional(t.String({ example: 'Velox', description: 'Clearing broker' })),
    created_at: t.String({
      example: '2021-03-01T13:28:49.270232Z',
      description: 'Timestamp this account was created at',
    }),
    crypto_status: AccountStatusSchema,
    currency: t.String({ example: 'USD', description: 'Always USD' }),
    effective_buying_power: t.String({
      example: '12345.6789',
      description: 'Effective buying power (duplicate of buying power)',
    }),
    equity: t.String({
      example: '12345.6789',
      description: 'cash + long_market_value + short_market_value',
    }),
    id: t.String({
      format: 'uuid',
      example: 'c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4',
      description: 'The account ID',
    }),
    initial_margin: t.String({
      example: '12345.6789',
      description: 'Reg T initial margin requirement (continuously updated value)',
    }),
    intraday_adjustments: t.Optional(
      t.String({
        example: '0',
        description:
          'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
      }),
    ),
    last_buying_power: t.Optional(
      t.String({
        example: '12345.6789',
        description: 'Value of buying_power as of previous trading day at 16:00:00 ET',
      }),
    ),
    last_cash: t.Optional(
      t.String({
        example: '12345.6789',
        description: 'Value of all cash as of previous trading day at 16:00:00 ET',
      }),
    ),
    last_equity: t.String({
      example: '12345.6789',
      description: 'Equity as of previous trading day at 16:00:00 ET',
    }),
    last_initial_margin: t.Optional(
      t.String({
        example: '12345.6789',
        description: 'Value of Reg T margin as of previous trading day at 16:00:00 ET',
      }),
    ),
    last_long_market_value: t.Optional(
      t.String({
        example: '12345.6789',
        description: 'Value of all long positions as of previous trading day at 16:00:00 ET',
      }),
    ),
    last_maintenance_margin: t.String({
      example: '12345.6789',
      description: 'Maintenance margin requirement on the previous trading day',
    }),
    last_options_buying_power: t.Optional(
      t.String({
        example: '12345.6789',
        description: 'Value of option buying power as of previous trading day at 16:00:00 ET',
      }),
    ),
    last_regt_buying_power: t.Optional(
      t.String({
        example: '12345.6789',
        description: 'Value of Reg T buying power as of previous trading day at 16:00:00 ET',
      }),
    ),
    last_short_market_value: t.Optional(
      t.String({
        example: '0',
        description: 'Value of all short positions as of previous trading day at 16:00:00 ET',
      }),
    ),
    long_market_value: t.String({
      example: '12345.6789',
      description: 'Real-time MtM value of all long positions held in the account',
    }),
    maintenance_margin: t.String({
      example: '12345.6789',
      description: 'Maintenance margin requirement (continuously updated value)',
    }),
    memoposts: t.Optional(t.String({ example: '100', description: 'Outstanding memopost value' })),
    multiplier: t.String({
      example: '2',
      description:
        'Effective buying power multiplier for the account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
    }),
    non_marginable_buying_power: t.String({
      example: '12345.6789',
      description: 'Non-marginable buying power (currently used for only crypto trading)',
    }),
    options_approved_level: t.Optional(
      t.UnionEnum([0, 1, 2, 3], {
        example: 3,
        description:
          'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        default: undefined,
      }),
    ),
    options_buying_power: t.Optional(
      t.String({ example: '12345.6789', description: 'Your buying power for options trading' }),
    ),
    options_trading_level: t.Optional(
      t.UnionEnum([0, 1, 2, 3], {
        example: 3,
        description:
          'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        default: undefined,
      }),
    ),
    pending_reg_taf_fees: t.Optional(
      t.String({ example: '0.01', description: 'Pending regulatory fees for the account.' }),
    ),
    pending_transfer_out: t.Optional(
      t.String({ example: '12345.6789', description: 'Cash pending transfer out' }),
    ),
    portfolio_value: t.String({
      example: '12345.6789',
      description:
        'Total value of cash + holding positions. (This field is deprecated. It is equivalent to the equity field.)',
    }),
    position_market_value: t.String({
      example: '0',
      description: 'Real-time MtM value of all the positions held in the account',
    }),
    previous_close: t.Optional(
      t.String({
        example: '2021-04-01T19:00:00-04:00',
        description: 'Previous sessions close time',
      }),
    ),
    regt_buying_power: t.String({
      example: '12345.6789',
      description:
        "User's buying power under Regulation T (excess equity - (equity - margin value) - * margin multiplier)",
    }),
    short_market_value: t.String({
      example: '0',
      description: 'Real-time MtM value of all short positions held in the account',
    }),
    shorting_enabled: t.Boolean({
      example: false,
      description: 'Flag to denote whether or not the account is permitted to short',
    }),
    sma: t.String({
      example: '12345.6789',
      description:
        'Value of Special Memorandum Account (will be used at a later date to provide additional buying_power)',
    }),
    status: AccountStatusSchema,
    trade_suspended_by_user: t.Boolean({
      example: false,
      description: 'If true, the account is not allowed to place orders.',
    }),
    trading_blocked: t.Boolean({
      example: false,
      description: 'If true, the account is not allowed to place orders.',
    }),
    transfers_blocked: t.Boolean({
      example: false,
      description: 'If true, the account is not allowed to request money transfers.',
    }),
    user_configurations: t.Optional(
      t.Union([AccountConfigurationsSchema, t.Null()], {
        description:
          'Custom user-level configuration overrides for this account.\n\nThis field is always present in the response, but its value will be `null` until user-level configurations have been explicitly set for the account.',
      }),
    ),
  },
  {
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
    description:
      'This is an extended version of the Account model found [in the trading api](https://alpaca.markets/docs/api-references/trading-api/account/#account-entity).\n\nExtra data has been added that would be useful for brokers.',
  },
)

export const TradeUpdateEventTypeSchema = t.UnionEnum(
  [
    'new',
    'fill',
    'partial_fill',
    'canceled',
    'expired',
    'done_for_day',
    'replaced',
    'rejected',
    'pending_new',
    'accepted',
    'stopped',
    'pending_cancel',
    'pending_replace',
    'calculated',
    'suspended',
    'order_replace_rejected',
    'order_cancel_rejected',
    'trade_bust',
    'trade_correct',
  ],
  {
    description:
      '**Common events**\n\nThese are the events that are the expected results of actions you may have taken by sending API requests.\n\nThe meaning of the `timestamp` field changes for each type; the meanings have been specified here for which types the\ntimestamp field will be present.\n\n- `accepted`: Sent when an order is received and accepted by Alpaca.\n- `new`: Sent when an order has been routed to exchanges for execution.\n- `fill`: Sent when your order has been completely filled.\n  - `timestamp`: The time at which the order was filled.\n- `partial_fill`: Sent when a number of shares less than the total remaining quantity on your order has been filled.\n  - `timestamp`: The time at which the shares were filled.\n- `canceled`: Sent when the order transitions to the `canceled` state. This can be triggered by a user-submitted cancel request, by Alpaca as part of automated processing (e.g. corporate-action sweeps, aged-GTC expiration, overnight-session lifecycle), or by an upstream execution venue. When Alpaca populates a machine-readable cause, it is exposed on the top-level `reason` field — see the `reason` property on `TradeUpdateEventV2` for known values (e.g. `CORPORATE_ACTION`).\n  - `timestamp`: The time at which the order was canceled.\n- `expired`: Sent when an order has reached the end of its lifespan, as determined by the order\'s time in force value.\n  - `timestamp`: The time at which the order expired.\n- `done_for_day`: Sent when the order is done executing for the day, and will not receive further updates until the next trading day.\n- `replaced`: Sent when your requested replacement of an order is processed.\n  - `timestamp`: The time at which the order was replaced.\n\n**Rarer events**\n\nThese are events that may rarely be sent due to unexpected circumstances on the exchanges. It is unlikely you will need to design your code around them, but you may still wish to account for the possibility that they will occur.\n\n- `rejected`: Sent when your order has been rejected.\n  - `timestamp`: The time at which the rejection occurred.\n- `pending_new`: Sent when the order has been received by Alpaca and routed to the exchanges, but has not yet been accepted for execution.\n- `stopped`: Sent when your order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred.\n- `pending_cancel`: Sent when the order is awaiting cancellation. Most cancellations will occur without the order entering this state.\n- `pending_replace`: Sent when the order is awaiting replacement.\n- `calculated`: Sent when the order has been completed for the day - it is either `filled` or `done_for_day` - but remaining settlement calculations are still pending.\n- `suspended`: Sent when the order has been suspended and is not eligible for trading.\n- `order_replace_rejected`: Sent when the order replace has been rejected.\n- `order_cancel_rejected`: Sent when the order cancel has been rejected.\n- `trade_bust`: Sent when a previously reported execution has been canceled ("busted") by the upstream exchange.\n- `trade_correct`: Sent when a previously reported trade has been corrected. For example, the exchange may have updated the price, quantity, or another execution parameter after the trade was initially reported.\n- `restated`: Sent when the order is manually modified.\n',
    default: undefined,
  },
)

export const TradeUpdateEventV2LegSchema = t.Object(
  {
    commission: t.Optional(
      t.String({
        example: '0.65',
        description:
          'The commission charged on this leg\'s execution. On a `trade_bust` event it is negative, refunding the busted execution\'s commission.\n\nOmitted when the execution carries no commission, such as on an equity leg. A zero commission is sent as `"0"`.\n\nA later event can list the same execution again, so key commissions by `execution_id` instead of adding up every event.',
      }),
    ),
    execution_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.',
      }),
    ),
    order_id: t.Optional(t.String({ format: 'uuid', minLength: 1, description: 'Order UUID' })),
    price: t.Optional(t.String({ description: 'The average price per share for this event.' })),
    qty: t.Optional(t.String({ description: 'The amount of shares filled for this event' })),
    symbol: t.Optional(t.String({ description: 'Symbol of an asset' })),
    timestamp: t.Optional(t.Date({ description: 'Timestamp of this event leg\n' })),
  },
  {
    title: 'TradeUpdateEventV2Leg',
    description: 'Represents filled qty/price and commission of legs.',
  },
)

export const TradeUpdateEventV2Schema = t.Object(
  {
    account_id: t.Optional(t.String({ format: 'uuid', minLength: 1, description: 'Account UUID' })),
    at: t.Optional(t.Date({ description: 'Timestamp of event' })),
    event: t.Optional(TradeUpdateEventTypeSchema),
    event_id: t.Optional(
      t.String({
        pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
        description: 'lexically sortable, monotonically increasing character array',
      }),
    ),
    execution_id: t.Optional(
      t.String({
        description:
          'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.\nNot present for `MultilegOptions`\n',
      }),
    ),
    legs: t.Optional(
      t.Array(TradeUpdateEventV2LegSchema, {
        description:
          'Only present when event is for `MultilegOptions`. Represents filled qty/price and commission of legs.\n',
      }),
    ),
    order: t.Optional(OrderSchema),
    position_qty: t.Optional(
      t.String({
        description:
          'Only present when event is either `fill` or `partial_fill` other than `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
      }),
    ),
    position_qtys: t.Optional(
      t.String({
        description:
          'Only present when event is either `fill` or `partial_fill` for `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
      }),
    ),
    previous_execution_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'ID of the original execution that was busted or corrected (present only in trade_bust and trade_correct events).',
      }),
    ),
    price: t.Optional(
      t.String({
        description:
          'Only present when event is either `fill` or `partial_fill`. The average price per share at which the order was filled.',
      }),
    ),
    qty: t.Optional(
      t.String({
        description:
          'Only present when event is either `fill`, `partial_fill`, `trade_bust` and `trade_correct`. The amount of shares this Trade order was for. <br /> For `trade_bust` events, the qty field may be negative, representing a reversal of the original quantity.',
      }),
    ),
    reason: t.Optional(
      t.Union([
        t.String({
          example: 'CORPORATE_ACTION',
          description:
            "Machine-readable code that explains **why** the event occurred. Only present when a reason applies; omitted from routine lifecycle events such as `new`, `fill`, and `partial_fill`.\n\nKnown values:\n\n| Value | Event(s) | Meaning |\n| --- | --- | --- |\n| `CORPORATE_ACTION` | `canceled` | Alpaca canceled the order internally because the underlying is scheduled for a mandatory corporate action other than a cash dividend (e.g. reverse split, symbol/CUSIP change, merger, liquidation). Emitted by the overnight-session lifecycle and, where enabled by Alpaca, the daytime GTC corporate-action sweep. Not emitted when the cancel is routed to the upstream venue instead (e.g. day-session, `extended_hours=false`, agency- or mixed-capacity orders); those `canceled` events carry the venue's own text in `reason` if any. |\n| `TOO_LATE_TO_CANCEL` | `order_cancel_rejected`, `order_replace_rejected` | The cancel or replace request arrived after the order had already reached a terminal state (typically `filled`). |\n| `TRADE_BUST` | `trade_bust` | Alpaca operations replayed or synthesized a bust of a previously reported execution. Busts that originate from the upstream venue surface the venue's own text in `reason` (or omit it entirely), so consumers should not rely on `TRADE_BUST` alone to identify all busts — key on the `event` field (`trade_bust`) for that. |\n\nFree-form strings may also appear in `reason`. In particular, `canceled`, `trade_bust`, and `trade_correct` events originating from the upstream venue carry the venue's own text field (when the venue provides one) rather than an Alpaca-defined code. Consumers should tolerate unknown values and, where they need to distinguish cases, key on `event` first and use `reason` as a secondary hint.\n",
        }),
        t.Null(),
      ]),
    ),
    settle_date: t.Optional(
      t.Date({
        example: '2026-03-03',
        description:
          'Settlement date of the trade in format `YYYY-MM-DD` for `fill` and `partial_fill` events',
      }),
    ),
    swap_rate: t.Optional(
      t.String({
        description:
          'Only present for `local currency trading account` or `crypto asset trade` when event is either `fill` or `partial_fill`. The swap rate at which the current trade was filled.',
      }),
    ),
    timestamp: t.Optional(
      t.Date({
        description:
          'Has various different meanings depending on the value of `event`, please see the [Trading Events](https://alpaca.markets/docs/api-references/broker-api/events/#trade-events)\nEnum in the documentation or the TradeUpdateEventType model for more details on when it means different things.\n',
      }),
    ),
  },
  {
    title: 'TradeUpdateEvent',
    description: 'Represents an update to an order/trade, sent over the events streaming api.',
  },
)

export const TransactionSchema = t.Object(
  {
    account_id: t.Optional(t.String({ description: 'The ledger ID' })),
    account_name: t.Optional(t.String({ description: 'The ledger name' })),
    account_no: t.Optional(t.String({ description: 'The ledger account number' })),
    amount: t.Optional(t.String({ description: 'Total amount of the transaction' })),
    balance: t.Optional(
      t.String({ description: 'Ending balance after the transaction has been applied' }),
    ),
    contra_account_name: t.Optional(t.String({ description: 'Contra account of transaction' })),
    description: t.Optional(t.String({ description: 'Plain text overview of the transaction' })),
    entry_type: t.Optional(t.String({ description: 'Type of transaction' })),
    system_date: t.Optional(t.String({ description: 'Date of transaction' })),
  },
  {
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

export const TransferIRADetailsSchema = t.Object({
  distribution_reason: t.Optional(t.String({ example: 'normal' })),
  fed_withholding_amount: t.Optional(t.String({ example: '102.5' })),
  fed_withholding_pct: t.Optional(t.String({ example: '10.25' })),
  state_withholding_amount: t.Optional(t.String({ example: '97.5' })),
  state_withholding_pct: t.Optional(t.String({ example: '9.75' })),
  tax_year: t.Optional(t.String({ example: '2024' })),
})

export const TransferSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid', description: 'The account ID' }),
    additional_information: t.Optional(
      t.Union([
        t.String({ description: 'Additional information. Only applies when type = "wire".' }),
        t.Null(),
      ]),
    ),
    amount: t.String({ description: 'Must be > 0.00' }),
    bank_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'The ID of the Bank, only present if type = "wire"',
      }),
    ),
    created_at: t.Date({ description: 'Timestamp when transfer was created' }),
    direction: TransferDirectionSchema,
    expires_at: t.Optional(t.Date({ description: 'Timestamp when transfer expires' })),
    fee: t.Optional(
      t.Union([
        t.String({ description: 'Fee amount to be collected. Only applies when type = "wire".' }),
        t.Null(),
      ]),
    ),
    fee_payment_method: t.Optional(
      t.Union([
        t.String({ description: 'Either "user" or "invoice". Only applies when type = "wire".' }),
        t.Null(),
      ]),
    ),
    hold_until: t.Optional(t.Date()),
    id: t.String({ format: 'uuid', description: 'The transfer ID' }),
    instant_amount: t.Optional(t.String()),
    ira: t.Optional(TransferIRADetailsSchema),
    reason: t.Optional(t.Union([t.String({ description: 'Cause of the status' }), t.Null()])),
    relationship_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'The ACH relationship ID only present if type = "ach"',
      }),
    ),
    requested_amount: t.Optional(
      t.Union([
        t.String({ description: 'Must be > 0.00. Only applies when type = "wire".' }),
        t.Null(),
      ]),
    ),
    status: TransferStatusSchema,
    type: TransferTypeSchema,
    updated_at: t.Optional(t.Date({ description: 'Timestamp when transfer was updated' })),
  },
  {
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
    title: 'Transfer',
    description:
      "Transfers allow you to transfer money/balance into your end customers' account (deposits) or out (withdrawal).\n\n[Main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#the-transfer-object)",
  },
)

export const TransferStatusFromSchema = t.Union([TransferStatusSchema, t.Literal('')], {
  description:
    'Previous transfer status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
})

export const TransferStatusEventSchema = t.Object(
  {
    account_id: t.String({ format: 'uuid', minLength: 1, description: 'Account UUID' }),
    at: t.Date({ description: 'Timestamp of when the transfer status changed' }),
    event_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
      }),
    ),
    event_ulid: t.String({
      pattern: '^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$',
      description: 'lexically sortable, monotonically increasing character array',
    }),
    status_from: TransferStatusFromSchema,
    status_to: TransferStatusSchema,
    transfer_id: t.String({ format: 'uuid', minLength: 1, description: 'Transfer UUID' }),
  },
  {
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
    title: 'TransferStatusEvent',
    description: "Represents a change in a Transfer's status, sent over the events streaming api.",
  },
)

export const TravelRuleValidationErrorCodeSchema = t.UnionEnum(
  [
    'INVALID_DATA',
    'UNKNOWN_VASP',
    'ADDRESS_BELONGS_TO_VASP',
    'TRAVEL_RULE_ACTION_REQUIRED',
    'BENEFICIARY_NAME_REQUIRED',
  ],
  {
    example: 'BENEFICIARY_NAME_REQUIRED',
    description: 'Machine-readable code identifying the travel rule validation failure.',
    default: undefined,
  },
)

export const TravelRuleFieldOptionSchema = t.Object(
  { description: t.String(), value: t.String() },
  { description: 'Allowed value for a travel rule field that accepts a fixed set of choices.' },
)

export const TravelRuleRequiredFieldSchema = t.Object(
  {
    description: t.String(),
    field: t.String(),
    options: t.Optional(
      t.Union([
        t.Array(TravelRuleFieldOptionSchema, {
          description:
            "List of valid choices for 'enum' types. Null for simple strings or booleans.",
        }),
        t.Null(),
      ]),
    ),
    value_type: t.UnionEnum(['string', 'bool'], { default: undefined }),
  },
  { description: 'Request field required to complete a travel rule action.' },
)

export const TravelRuleNextActionSchema = t.Object(
  {
    description: t.String(),
    name: t.String(),
    required_fields: t.Optional(t.Array(TravelRuleRequiredFieldSchema)),
    type: t.UnionEnum(['REQUIRED', 'ONE_OF'], { default: undefined }),
  },
  { description: 'Action the client must take to satisfy travel rule requirements.' },
)

export const TravelRuleValidationErrorSchema = t.Object(
  {
    error_code: TravelRuleValidationErrorCodeSchema,
    message: t.String({
      example: "Please provide the beneficiary's name. Select one of the following options.",
    }),
    next_actions: t.Array(TravelRuleNextActionSchema, {
      example: [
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
      description: 'A list of actions to be taken to fulfill information requirements.',
    }),
  },
  { description: 'Travel rule validation failure and the actions required to correct it.' },
)

export const WalletErrorSchema = t.Object(
  { message: t.String({ example: 'travel_rule_info is missing' }) },
  { additionalProperties: false, description: 'A wallet error response.' },
)

export const TravelRuleErrorResponseSchema = t.Union(
  [TravelRuleValidationErrorSchema, WalletErrorSchema],
  { description: 'A wallet or travel rule validation error.' },
)

export const TravelRuleManualEntrySchema = t.Object(
  {
    vasp_name: t.String({ example: 'Alpaca', description: 'The name of the receiving exchange.' }),
    vasp_website: t.String({
      format: 'uri',
      example: 'https://alpaca.markets',
      description: "The receiving exchange's website.",
    }),
  },
  {
    description:
      'Information about a beneficiary VASP that is not available in the VASP directory.',
  },
)

export const TravelRuleInfoSchema = t.Object(
  {
    beneficiary_country_of_residence: t.Optional(
      t.String({
        example: 'US',
        description: "ISO 3166-1 country code for the beneficiary's country of residence.",
      }),
    ),
    beneficiary_entity_name: t.Optional(
      t.String({
        minLength: 1,
        example: 'Alpaca Crypto LLC',
        description: "The beneficiary's legal entity name (required for legal entities)",
      }),
    ),
    beneficiary_family_name: t.Optional(
      t.String({
        minLength: 1,
        example: 'Doe',
        description: "The beneficiary's last name (required for natural persons)",
      }),
    ),
    beneficiary_geographic_address_building_number: t.Optional(
      t.String({
        example: '1',
        description: "Building number in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_geographic_address_country: t.Optional(
      t.String({
        example: 'US',
        description:
          "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_geographic_address_post_code: t.Optional(
      t.String({
        example: '10001',
        description: "Postal code in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_geographic_address_street_name: t.Optional(
      t.String({
        example: 'Main Street',
        description: "Street name in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_geographic_address_town_name: t.Optional(
      t.String({
        example: 'New York',
        description: "Town or city in the beneficiary's geographic address.",
      }),
    ),
    beneficiary_given_name: t.Optional(
      t.String({
        minLength: 1,
        example: 'John',
        description: "The beneficiary's first name (required for natural persons)",
      }),
    ),
    beneficiary_is_self_hosted: t.Optional(
      t.Boolean({
        example: true,
        description: 'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
      }),
    ),
    beneficiary_manual_entry: t.Optional(TravelRuleManualEntrySchema),
    beneficiary_vasp_id: t.Optional(
      t.String({
        pattern: '^did:[a-zA-Z0-9]*:.*$',
        example: 'did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4',
        description: "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
      }),
    ),
  },
  {
    title: 'TravelRuleInfo',
    description:
      'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
  },
)

export const UnexpectedErrorSchema = t.Object(
  { error: t.String(), message: t.String() },
  {
    title: 'UnexpectedError',
    description:
      'Returned when request handling stops unexpectedly. This body has no numeric code.',
  },
)

export const UpdateOrderRequestSchema = t.Object(
  {
    advanced_instructions: t.Optional(AdvancedInstructionsSchema),
    client_order_id: t.Optional(
      t.String({
        maxLength: 128,
        example: '61e69015-8549-4bfd-b9c3-01e75843f47d',
        description:
          'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
      }),
    ),
    limit_price: t.Optional(
      t.String({
        example: '3.14',
        description:
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
      }),
    ),
    notional: t.Optional(
      t.String({
        example: '750',
        description:
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
      }),
    ),
    qty: t.Optional(
      t.String({
        example: '4',
        description:
          'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
      }),
    ),
    stop_price: t.Optional(
      t.String({
        example: '3.14',
        description: "Required if original order's `type` field was stop or stop_limit",
      }),
    ),
    time_in_force: t.Optional(TimeInForceSchema),
    trail: t.Optional(
      t.String({
        example: '3.14',
        description: 'The new value of the trail_price or trail_percent',
      }),
    ),
  },
  {
    title: 'OrderUpdateRequest',
    description:
      'Represents the fields that are editable in an order replace/update call.\n\nNote: client_order_id is currently not editable on its own, one of the other fields must be changed at the same time to effectively replace the order.\n\nNote: `commission`, `commission_type`, and `commission_bps` are not editable. They are ignored on a replace request and have no effect.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
  },
)

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = t.Object(
  { travel_rule_info: TravelRuleInfoSchema },
  { description: 'Travel rule information to associate with a whitelisted address.' },
)

export const WatchlistSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      description: 'Unique identifier of the account that owns this watchlist.\n',
    }),
    assets: t.Optional(
      t.Array(AssetSchema, {
        description: 'The contents of the watchlist, in the order as registered',
      }),
    ),
    created_at: t.Date({ description: 'When watchlist was created' }),
    id: t.String({ format: 'uuid', description: 'Unique identifier of the watchlist itself.\n' }),
    name: t.String({ pattern: '^[a-zA-Z0-9]+$', description: 'User friendly Name of watchlist' }),
    updated_at: t.Date({ description: 'When watchlist was last updated' }),
  },
  {
    title: 'Watchlist',
    description:
      'Represents a set of securities observed by a user.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
  },
)

export const WatchlistWithoutAssetSchema = t.Object(
  {
    account_id: t.String({
      format: 'uuid',
      description: 'Unique identifier of the account that owns this watchlist.\n',
    }),
    created_at: t.Date({ description: 'When watchlist was created' }),
    id: t.String({ format: 'uuid', description: 'Unique identifier of the watchlist itself.\n' }),
    name: t.String({ pattern: '^[a-zA-Z0-9]+$', description: 'User friendly Name of watchlist' }),
    updated_at: t.Date({ description: 'When watchlist was last updated' }),
  },
  { title: 'Watchlist', description: 'Represents a set of securities observed by a user.' },
)

export const WhitelistedAddressSchema = t.Object({
  address: t.Optional(t.String({ description: 'The whitelisted address' })),
  asset: t.Optional(
    t.String({ description: 'Symbol of underlying asset for the whitelisted address' }),
  ),
  chain: t.Optional(t.String({ description: 'Underlying network this address represents' })),
  created_at: t.Optional(t.Date({ description: 'Timestamp (RFC3339) of account creation.' })),
  id: t.Optional(t.String({ description: 'Unique ID for whitelisted address' })),
  status: t.Optional(
    t.UnionEnum(['APPROVED', 'PENDING'], {
      description:
        'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
      default: undefined,
    }),
  ),
  travel_rule_info: t.Optional(TravelRuleInfoSchema),
})

export const BicSchema = t.String({
  pattern: '^[A-Z0-9]{11}$',
  minLength: 11,
  maxLength: 11,
  example: 'IRVTUS3NXXX',
  description: 'Business Identifier Code (BIC/SWIFT).',
})

export const BondStatusSchema = t.UnionEnum(['outstanding', 'matured', 'pre_issuance'], {
  description: 'Status of the bond.',
  default: undefined,
})

export const CalendarDaySchema = t.Object(
  {
    core_end: t.Date({
      example: '2025-01-02T16:00:00-05:00',
      description: 'The end time of the core market session.',
    }),
    core_start: t.Date({
      example: '2025-01-02T09:30:00-05:00',
      description: 'The start time of the core market session.',
    }),
    date: t.Date({ example: '2025-01-02', description: 'The date of the calendar day.' }),
    lunch_end: t.Optional(t.Date({ description: 'The end time of the lunch session.' })),
    lunch_start: t.Optional(t.Date({ description: 'The start time of the lunch session.' })),
    post_end: t.Optional(
      t.Date({
        example: '2025-01-02T20:00:00-05:00',
        description: 'The end time of the after-hours session.',
      }),
    ),
    post_start: t.Optional(
      t.Date({
        example: '2025-01-02T16:00:00-05:00',
        description: 'The start time of the after-hours session.',
      }),
    ),
    pre_end: t.Optional(
      t.Date({
        example: '2025-01-02T09:30:00-05:00',
        description: 'The end time of the pre-market session.',
      }),
    ),
    pre_start: t.Optional(
      t.Date({
        example: '2025-01-02T04:00:00-05:00',
        description: 'The start time of the pre-market session.',
      }),
    ),
    settlement_date: t.Optional(
      t.Date({ example: '2025-01-03', description: 'The settlement date.' }),
    ),
  },
  { description: 'A calendar day.' },
)

export const CallTypeSchema = t.UnionEnum(['ordinary', 'make_whole', 'regulatory', 'special'], {
  description:
    'The type of call on the bond refers to one of a variety of circumstances under which a callable bond may be called.',
  default: undefined,
})

export const MarketAcronymSchema = t.String({
  example: 'NYSE',
  description: 'The acronym of the market.',
})

export const MicSchema = t.String({
  pattern: '^[A-Z0-9]{4}$',
  minLength: 4,
  maxLength: 4,
  example: 'XNYS',
  description: 'Market identifier code (ISO 10383).',
})

export const MarketNameSchema = t.String({
  example: 'New York Stock Exchange',
  description: 'The full name of the market.',
})

export const MarketTimezoneSchema = t.String({
  example: 'America/New_York',
  description: 'The timezone of the market.',
})

export const PublicMarketSchema = t.Object(
  {
    acronym: MarketAcronymSchema,
    bic: t.Optional(BicSchema),
    mic: t.Optional(MicSchema),
    name: MarketNameSchema,
    timezone: MarketTimezoneSchema,
  },
  { description: 'A market.' },
)

export const PhaseSchema = t.UnionEnum(['closed', 'pre', 'core', 'lunch', 'post'], {
  default: undefined,
})

export const ClockSchema = t.Object({
  is_market_day: t.Boolean({ description: 'Whether the clock is on a market day.' }),
  market: PublicMarketSchema,
  next_market_close: t.Date({ description: 'Next market close timestamp' }),
  next_market_open: t.Date({ description: 'Next market open timestamp' }),
  phase: PhaseSchema,
  phase_until: t.Date({ description: 'The end of the current phase.' }),
  timestamp: t.Date({ description: 'The time on the clock.' }),
})

export const ClockRespSchema = t.Object(
  { clocks: t.Array(ClockSchema) },
  { description: 'Clock response.' },
)

export const CouponFrequencySchema = t.UnionEnum(
  ['annual', 'semi_annual', 'quarterly', 'monthly', 'zero'],
  { description: 'How often the coupon is paid', default: undefined },
)

export const CouponTypeSchema = t.UnionEnum(['fixed', 'floating', 'zero'], {
  description: 'The type of the coupon rate',
  default: undefined,
})

export const DayCountSchema = t.UnionEnum(
  ['A/360', 'A/365', '30/360', '30/365', 'A/A', '30E/360', 'B/252', 'A/364'],
  {
    description:
      'The day count convention used to calculate accrued interest.\n\n- `A/360`: calculates the daily interest using a 360-day year and then multiplies that by the actual number of days in each time period.\n- `A/365`: calculates the daily interest using a 365-day year and then multiplies that by the actual number of days in each time period.\n- `30/360`: calculates the daily interest using a 360-day year and then multiplies that by 30 (standardized month).\n- `30/365`: calculates the daily interest using a 365-day year and then multiplies that by 30 (standardized month).\n- `A/A`: calculates the daily interest using the actual number of days in the year and then multiplies that by the actual number of days in each time period.\n- `30E/360`: number of days equals to the actual number of days (for February). If the start date or the end date of the period is the 31st of a month, that date is set to the 30th. The number of days in a year is 360.\n- `B/252`: calculates the daily interest using a 252-business-day year and then multiplies that by the actual number of days in each time period.\n- `A/364`: calculates the daily interest using a 364-day year and then multiplies that by the actual number of days in each time period.\n',
    default: undefined,
  },
)

export const LegacyCalendarDaySchema = t.Object(
  {
    close: t.String({
      example: '16:00',
      description: 'The time the market closes at on this date in HH:MM format.',
    }),
    date: t.Date({ example: '2025-01-02', description: 'Date string in YYYY-MM-DD format.' }),
    open: t.String({
      example: '09:30',
      description: 'The time the market opens at on this date in HH:MM format.',
    }),
    session_close: t.String({
      example: '2000',
      description: 'The time the session closes at on this date in HHMM format.',
    }),
    session_open: t.String({
      example: '0400',
      description: 'The time the session opens at on this date in HHMM format.',
    }),
    settlement_date: t.Date({
      example: '2025-01-03',
      description:
        'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
    }),
  },
  { description: 'A calendar day.' },
)

export const LegacyClockSchema = t.Object(
  {
    is_open: t.Boolean({ description: 'Whether or not the market is open.' }),
    next_close: t.Date({ description: 'Next market close timestamp.' }),
    next_open: t.Date({ description: 'Next market open timestamp.' }),
    timestamp: t.Date({ description: 'Current timestamp.' }),
  },
  {
    example: {
      is_open: true,
      next_close: '2025-06-24T16:00:00-04:00',
      next_open: '2025-06-25T09:30:00-04:00',
      timestamp: '2025-06-24T14:15:22-04:00',
    },
    title: 'Clock',
  },
)

export const LegacyPublicCalendarRespSchema = t.Array(LegacyCalendarDaySchema)

export const MarketSchema = t.UnionEnum(
  [
    'BMO',
    'BNYM',
    'BOATS',
    'CEUX',
    'CHIX',
    'HKEX',
    'IEX',
    'IEXG',
    'ISE',
    'LSE',
    'MTA',
    'MTAA',
    'NASDAQ',
    'NYSE',
    'OCEA',
    'OPRA',
    'OTC',
    'OTCM',
    'SIFMA',
    'TADAWUL',
    'XAMS',
    'XBRU',
    'XDUB',
    'XETR',
    'XETRA',
    'XHKG',
    'XLIS',
    'XLON',
    'XNAS',
    'XNYS',
    'XPAR',
    'XSAU',
  ],
  { description: 'The market identifier (MIC, BIC, or acronym).', default: undefined },
)

export const PublicCalendarRespSchema = t.Object(
  {
    calendar: t.Array(CalendarDaySchema, { description: 'The market calendar.' }),
    market: PublicMarketSchema,
  },
  { description: 'Calendar response.' },
)

export const SpOutlookSchema = t.UnionEnum(
  ['positive', 'negative', 'developing', 'stable', 'not_rated', 'not_meaningful'],
  {
    description:
      "A Standard & Poor's rating outlook indicates S&P's view regarding the potential direction of a long-term credit rating over the intermediate term (2 years for investment grade, 1 year for speculative grade)",
    default: undefined,
  },
)

export const TreasurySubtypeSchema = t.UnionEnum(
  ['bond', 'bill', 'note', 'strips', 'tips', 'floating'],
  { description: 'The subtype of the treasury.', default: undefined },
)

export const UsCorporateSchema = t.Object(
  {
    accrued_interest: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The interest that has accumulated on a bond in dollars per bond between the last interest payment and the present date that has not yet been paid to the bondholder',
      }),
    ),
    bond_status: BondStatusSchema,
    call_type: t.Optional(CallTypeSchema),
    callable: t.Boolean({
      description:
        'Whether the bond is callable, meaning the issuer has the right, but not the obligation to redeem the bond - in other words, pay out the bondholder - before its maturity date at a set price (the call price)',
    }),
    close_price: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
      }),
    ),
    close_price_date: t.Optional(t.Date({ description: 'The date of the close price' })),
    close_yield_to_maturity: t.Optional(
      t.Number({
        format: 'double',
        description: 'Yield to maturity of the treasury after the last close',
      }),
    ),
    close_yield_to_worst: t.Optional(
      t.Number({
        format: 'double',
        description: 'Yield to worst of the treasury after the last close',
      }),
    ),
    convertible: t.Boolean({ description: 'A flag indicating whether the bond is convertible' }),
    country_domicile: t.String({
      description:
        'The country where the corporate is domiciled in the 2-alpha country code format (e.g., US, CA)',
    }),
    coupon: t.Number({
      format: 'double',
      description: 'The annual interest rate paid on the bond as a percentage of par value',
    }),
    coupon_frequency: CouponFrequencySchema,
    coupon_type: CouponTypeSchema,
    cusip: t.String({
      pattern: '^[A-Z0-9]{9}$',
      minLength: 9,
      maxLength: 9,
      description:
        'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
    }),
    dated_date: t.Date({
      description:
        'The dated date marks the beginning of the period for which interest starts accruing on the bond',
    }),
    day_count: DayCountSchema,
    description: t.String({ description: 'Description of the corporate bond' }),
    description_short: t.String({ description: 'Short description of the corporate bond' }),
    first_coupon_date: t.Optional(t.Date({ description: 'The date of the first coupon payment' })),
    fractionable: t.Boolean({
      description: 'Whether the corporate can be traded in fractional amounts',
    }),
    isin: t.String({
      pattern: '^[A-Z]{2}[A-Z0-9]{9}[0-9]$',
      minLength: 12,
      maxLength: 12,
      description: 'International Securities Identification Number',
    }),
    issue_date: t.Date({ description: 'The date on which the bond was issued' }),
    issue_minimum_denomination: t.Number({
      description: 'The smallest unit of the bond that can be purchased at its initial offering',
    }),
    issue_price: t.Number({
      format: 'double',
      description: 'The price at which the bond was originally issued as a percentage of par value',
    }),
    issue_size: t.Number({
      description: 'The total size amount of the bond issue in the issuing currency',
    }),
    issuer: t.String({ description: 'The name of the issuer of the corporate bond' }),
    last_coupon_date: t.Optional(t.Date({ description: 'The date of the last coupon payment' })),
    liquidity_institutional_aggregate: t.Optional(
      t.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell (no minimum trading sizes)',
      }),
    ),
    liquidity_institutional_buy: t.Optional(
      t.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy (no minimum trading sizes)',
      }),
    ),
    liquidity_institutional_sell: t.Optional(
      t.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell (no minimum trading sizes)',
      }),
    ),
    liquidity_micro_aggregate: t.Optional(
      t.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to $1,000.00',
      }),
    ),
    liquidity_micro_buy: t.Optional(
      t.Number({
        description:
          'Score (from 1-5 if the bond is priced, or null if the bond is not tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $1,000.00',
      }),
    ),
    liquidity_micro_sell: t.Optional(
      t.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to $1,000.00',
      }),
    ),
    liquidity_retail_aggregate: t.Optional(
      t.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to 10,000',
      }),
    ),
    liquidity_retail_buy: t.Optional(
      t.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $10,000.00',
      }),
    ),
    liquidity_retail_sell: t.Optional(
      t.Number({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to 10,000',
      }),
    ),
    marginable: t.Boolean({ description: 'Whether the corporate is marginable' }),
    maturity_date: t.Optional(t.Date({ description: 'The date on which the bond matures' })),
    next_call_date: t.Optional(
      t.Date({ description: 'The date of the next possible call on the bond.' }),
    ),
    next_call_price: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The price at which a callable bond can be redeemed by the issuer on the next call date, as a percentage of par.',
      }),
    ),
    next_coupon_date: t.Optional(t.Date({ description: 'The date of the next coupon payment' })),
    par_value: t.Number({
      description:
        'The amount that the issuer of the bond will pay back to the bondholder upon maturity',
    }),
    perpetual: t.Boolean({ description: 'A flag representing whether a bond is perpetual' }),
    puttable: t.Boolean({
      description:
        'Whether the bond is puttable, meaning the bondholder has the right, but not the obligation to sell the bond back to the issuer at a set price (the put price) on specified dates before maturity',
    }),
    reg_s: t.Boolean({
      description:
        'Indicates whether the security falls under Regulation S, a rule that provides an exemption from the registration requirements for securities offerings made outside the United States',
    }),
    reissue_date: t.Optional(
      t.Date({ description: 'The date on which the corporate was reissued' }),
    ),
    reissue_price: t.Optional(
      t.Number({
        format: 'double',
        description: 'The price at which the corporate was reissued as a percentage of par value',
      }),
    ),
    reissue_size: t.Optional(
      t.Number({
        description: 'The total size amount of the corporate reissue in the issuing currency',
      }),
    ),
    sector: t.String({ description: 'The sector of the corporate bond' }),
    seniority: t.String({ description: 'The seniority of the corporate bond' }),
    sp_creditwatch: t.Optional(
      t.String({
        description:
          "S&P's CreditWatch highlights S&P's opinion regarding the potential direction of a short-term or long-term rating",
      }),
    ),
    sp_creditwatch_date: t.Optional(
      t.Date({
        description:
          "The date of the most recent Standard & Poor's CreditWatch for the bond in YYYY-MM-DD format",
      }),
    ),
    sp_outlook: t.Optional(SpOutlookSchema),
    sp_outlook_date: t.Optional(
      t.Date({
        description:
          "The date of the most recent Standard & Poor's outlook for the bond in YYYY-MM-DD format",
      }),
    ),
    sp_rating: t.Optional(
      t.String({
        description: "Standard & Poor's rating for the bond in the standard AAA - D format",
      }),
    ),
    sp_rating_date: t.Optional(
      t.Date({
        description:
          "The date in the timezone of the issuing country of the most recent Standard & Poor's rating for the bond in YYYY-MM-DD format",
      }),
    ),
    ticker: t.String({ description: 'The ticker symbol of the corporate' }),
    tradable: t.Boolean({ description: 'Whether the treasury is tradable' }),
  },
  { description: 'A US corporate' },
)

export const UsCorporatesRespSchema = t.Object({ us_corporates: t.Array(UsCorporateSchema) })

export const UsTreasurySchema = t.Object(
  {
    bond_status: BondStatusSchema,
    close_price: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
      }),
    ),
    close_price_date: t.Optional(t.Date({ description: 'The date of the close price' })),
    close_yield_to_maturity: t.Optional(
      t.Number({
        format: 'double',
        description: 'Yield to maturity of the treasury after the last close',
      }),
    ),
    close_yield_to_worst: t.Optional(
      t.Number({
        format: 'double',
        description: 'Yield to worst of the treasury after the last close',
      }),
    ),
    coupon: t.Number({
      format: 'double',
      description: 'The annual interest rate paid on the bond as a percentage of par value',
    }),
    coupon_frequency: CouponFrequencySchema,
    coupon_type: CouponTypeSchema,
    cusip: t.String({
      pattern: '^[A-Z0-9]{9}$',
      minLength: 9,
      maxLength: 9,
      description:
        'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
    }),
    description: t.String({ description: 'Description of the treasury' }),
    description_short: t.String({ description: 'Short description of the treasury' }),
    first_coupon_date: t.Optional(t.Date({ description: 'The date of the first coupon payment' })),
    fractionable: t.Boolean({
      description: 'Whether the treasury can be traded in fractional amounts',
    }),
    isin: t.String({
      pattern: '^[A-Z]{2}[A-Z0-9]{9}[0-9]$',
      minLength: 12,
      maxLength: 12,
      description: 'International Securities Identification Number',
    }),
    issue_date: t.Date({ description: 'The date on which the bond was issued' }),
    last_coupon_date: t.Optional(t.Date({ description: 'The date of the last coupon payment' })),
    maturity_date: t.Date({ description: 'The date on which the bond matures' }),
    next_coupon_date: t.Optional(t.Date({ description: 'The date of the next coupon payment' })),
    subtype: TreasurySubtypeSchema,
    tradable: t.Boolean({ description: 'Whether the treasury is tradable' }),
  },
  { description: 'A US treasury' },
)

export const UsTreasuriesRespSchema = t.Object({ us_treasuries: t.Array(UsTreasurySchema) })
