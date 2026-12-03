import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ACHRelationshipSchema = z.object({
  account_id: z.uuid(),
  account_owner_name: z.string().min(1).meta({ description: 'Name of the account owner' }),
  bank_account_number: z.string().min(1).exactOptional(),
  bank_account_type: z
    .enum(['CHECKING', 'SAVINGS'])
    .meta({ description: 'Must be CHECKING or SAVINGS' })
    .exactOptional(),
  bank_routing_number: z.string().min(1).exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Format: 2020-01-01T01:01:01Z',
      examples: ['2021-03-16T18:38:01.942282Z'],
    }),
  id: z.uuid().meta({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
  nickname: z.string().min(1).exactOptional(),
  status: z.enum(['QUEUED', 'APPROVED', 'REJECTED', 'PENDING', 'CANCEL_REQUESTED']),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Format: 2020-01-01T01:01:01Z',
      examples: ['2021-03-16T18:38:01.942282Z'],
    }),
})

export type ACHRelationship = z.infer<typeof ACHRelationshipSchema>

export const APRTierDetailsSchema = z
  .object({
    as_of: z.iso
      .date()
      .meta({
        description:
          'The date on which the total balance was recorded, at the end of the day. YYYY-MM-DD format.\n',
        examples: ['2024-09-27'],
      })
      .exactOptional(),
    total_accounts: z
      .int()
      .meta({ description: 'The total number of accounts assigned this APR tier.', examples: [42] })
      .exactOptional(),
    total_balance: z
      .string()
      .meta({ description: 'The total balance of funds in this APR tier.', examples: ['10485.76'] })
      .exactOptional(),
  })
  .meta({ description: 'Additional details of the APR tier\n' })

export type APRTierDetails = z.infer<typeof APRTierDetailsSchema>

export const APRTierSchema = z.object({
  account_rate_bps: z
    .int()
    .meta({
      description: 'The annualized account interest rate, in basis points.',
      examples: [450],
    })
    .exactOptional(),
  correspondent_rate_bps: z
    .int()
    .meta({
      description: 'The annualized correspondent fee rate, in basis points.',
      examples: [25],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The timestamp the APR tier was created, in RFC 3339 format.',
      examples: ['2024-09-16T20:06:32.207729Z'],
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'The currency of the APR tier', examples: ['USD'] })
    .exactOptional(),
  details: APRTierDetailsSchema.exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the APR tier',
      examples: ['150df7eb-31e7-46b3-8848-a54ca21ff3bc'],
    })
    .exactOptional(),
  is_default: z
    .boolean()
    .meta({
      description:
        'Whether this is the default APR tier for its currency. Each currency has at most one default tier. When true, an account that signs the required Alpaca Customer Agreement revision without providing cash_interest may be automatically enrolled in this tier. Do not rely on a default tier for enrollment; always set apr_tier_name explicitly via Create Account or Update Account.\n',
      examples: [false],
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The unique name of the APR tier', examples: ['gold'] })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The timestamp of the last update to the APR tier, in RFC 3339 format.',
      examples: ['2024-09-16T20:06:32.207729Z'],
    })
    .exactOptional(),
})

export type APRTier = z.infer<typeof APRTierSchema>

export const CommonNTAActivityV2Schema = z
  .object({
    group_id: z
      .uuid()
      .meta({
        description: 'Optional group ID which can help grouping together related activities',
      })
      .exactOptional(),
    system_date: z.iso.date().min(1).meta({ description: 'The date when the activity was booked' }),
  })
  .meta({ description: 'Shared fields for non-trade (NTA) activity records.' })

export type CommonNTAActivityV2 = z.infer<typeof CommonNTAActivityV2Schema>

export const CommonAcatActivityV2Schema = z.object({
  external_id: z.string().meta({ description: 'The ID that DTCC assigned to this transfer' }),
  hold_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'Hold date when the transfers settle' })
    .exactOptional(),
  request_id: z.uuid().meta({ description: 'The ID for original ACATS request' }),
})

export type CommonAcatActivityV2 = z.infer<typeof CommonAcatActivityV2Schema>

export const AcatcActivityV2Schema = z
  .intersection(CommonNTAActivityV2Schema, CommonAcatActivityV2Schema)
  .meta({ description: 'Automated customer account transfer service (cash)' })

export type AcatcActivityV2 = z.infer<typeof AcatcActivityV2Schema>

export const AcatsAccountTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Account type, as represented by DTCC' })

export type AcatsAccountType = z.infer<typeof AcatsAccountTypeSchema>

export const AcatsActivityV2Schema = z
  .intersection(
    z.intersection(CommonNTAActivityV2Schema, CommonAcatActivityV2Schema),
    z.object({
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Automated customer account transfer service (stock)' })

export type AcatsActivityV2 = z.infer<typeof AcatsActivityV2Schema>

export const AcatsPositionSchema = z
  .enum(['LONG', 'SHORT', 'CREDIT', 'DEBIT'])
  .meta({
    description:
      'Position type. `LONG` and `SHORT` apply to security positions; `CREDIT` and `DEBIT` apply to cash positions.',
  })

export type AcatsPosition = z.infer<typeof AcatsPositionSchema>

export const AcatsAssetSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description: 'Positive number indicating the market value of the assets being transferred',
      })
      .exactOptional(),
    asset_class: z.enum(['EQUITY', 'CASH', 'OPTION', 'OTHER']).meta({ description: 'Asset type' }),
    asset_description: z
      .string()
      .meta({ description: "Description, usually from DTCC's Security Master File" }),
    currency_code: z
      .string()
      .meta({ description: 'ISO currency code in which amount is denominated' })
      .exactOptional(),
    cusip: z
      .string()
      .meta({
        description:
          'CUSIP security identifier for the asset. Only returned when a CUSIP was provided for this asset at the time the transfer was initiated, in which case it is returned alongside `symbol`.',
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          '**Deprecation notice:**\nUse `symbol` or `cusip` instead. Returned with all assets only for backward compatibility while consumers migrate.\n\nSince: 2026-08-04\nSunset: 2027-02-04\n\n---\n\nISIN for the asset.',
        deprecated: true,
      })
      .exactOptional(),
    position: AcatsPositionSchema,
    qty: z
      .string()
      .meta({
        description: 'Positive number indicating how many shares or units are being transferred',
      })
      .exactOptional(),
    rejection_message: z
      .string()
      .meta({
        description: 'Human readable reason for why an asset is considered ineligible for transfer',
      })
      .exactOptional(),
    status: z
      .enum(['NOT_VALIDATED', 'REQUESTED', 'DELETED', 'SETTLED', 'REVERSED', 'INTERFACE_REJECTED'])
      .meta({ description: 'Status' }),
    symbol: z
      .string()
      .meta({
        description:
          'Symbol identifier for the asset. Always returned when a symbol is known for the asset, including when the transfer was initiated with a CUSIP.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type AcatsAsset = z.infer<typeof AcatsAssetSchema>

export const AcatsCashBalanceSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description:
          'Amount of cash to be transferred. Can be positive or negative. Use `transfer_all` to transfer the entire balance instead of specifying an amount -- `amount` and `transfer_all: true` are mutually exclusive, and sending both is rejected with HTTP 400.',
      })
      .exactOptional(),
    currency: z
      .literal('USD')
      .meta({
        description:
          'Currency of the cash balance. Only `USD` is currently supported; any other value is rejected with HTTP 400. Each currency may appear at most once in the `cash` array.',
      }),
    transfer_all: z
      .boolean()
      .meta({
        description:
          'Set to true to transfer the entire balance of this currency. Must not be combined with `amount`. Setting it to `false` without an `amount` is rejected with HTTP 400.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Cash balance', examples: [{ amount: '10000', currency: 'USD' }] })

export type AcatsCashBalance = z.infer<typeof AcatsCashBalanceSchema>

export const AcatsContraAccountDetailsSchema = z
  .object({
    account_number: z.string().meta({ description: 'Account number at the contra broker' }),
    broker_name: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description:
          'Name of the contra broker (non-functional, used for auditability and display purposes)',
      })
      .exactOptional(),
    broker_number: z.string().meta({ description: 'Clearing number of the contra broker' }),
    customer_name: z.string().meta({ description: 'Name on the account at the contra broker' }),
    customer_tax_id: z.string().meta({ description: 'Tax ID on the account at the contra broker' }),
  })
  .meta({
    description: 'Contra account details',
    examples: [
      {
        account_number: '12345678A',
        broker_number: '1234',
        customer_name: 'John Smith',
        customer_tax_id: '911923333',
      },
    ],
  })

export type AcatsContraAccountDetails = z.infer<typeof AcatsContraAccountDetailsSchema>

export const AcatsContraBrokerTypeSchema = z
  .enum(['BANK', 'BROKER'])
  .meta({ description: 'ACATS participant type' })

export type AcatsContraBrokerType = z.infer<typeof AcatsContraBrokerTypeSchema>

export const AcatsContraBrokerSchema = z
  .object({
    name: z.string().meta({ description: 'Participant name' }),
    number: z.string().meta({ description: 'DTCC account number' }),
    type: AcatsContraBrokerTypeSchema,
  })
  .meta({
    description:
      'A contra broker or bank participating in ACATS, identified by its DTCC account number.',
  })

export type AcatsContraBroker = z.infer<typeof AcatsContraBrokerSchema>

export const AcatsDtccStatusSchema = z
  .enum([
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
  ])
  .meta({ description: 'Transfer status as tracked by DTCC' })

export type AcatsDtccStatus = z.infer<typeof AcatsDtccStatusSchema>

export const AcatsDtccTransferTypeSchema = z
  .enum(['FUL', 'FRV', 'MFC', 'PTD', 'PTR', 'RCL', 'RCR', 'PTF'])
  .meta({ description: 'ACATS transfer type' })

export type AcatsDtccTransferType = z.infer<typeof AcatsDtccTransferTypeSchema>

export const AcatsEquitySchema = z
  .xor([z.any(), z.any()])
  .meta({
    description:
      'Equity asset requested in a partial transfer. Identify the security with either `cusip` or `symbol` -- provide one, not both. Prefer `cusip` when you have it: it is a stable, unambiguous identifier. Use `symbol` only when a CUSIP is not available, as ticker symbols can change or be reused over time.',
    examples: [{ position: 'LONG', qty: '2', symbol: 'AAPL' }],
  })

export type AcatsEquity = z.infer<typeof AcatsEquitySchema>

export const AcatsErrorSchema = z
  .object({ message: z.string() })
  .meta({
    description: 'Body for responses with HTTP status codes indicating an error',
    examples: [{ message: 'contra broker number is required' }],
  })

export type AcatsError = z.infer<typeof AcatsErrorSchema>

export const FullTransferSchema = z
  .intersection(
    z.intersection(
      z.object({ type: z.literal('FULL') }),
      z.object({}).refine((val) => typeof val !== 'object' || val === null || Array.isArray(val)),
    ),
    z.object({}).refine((val) => typeof val !== 'object' || val === null || Array.isArray(val)),
  )
  .meta({
    description:
      'Transfers the entire account. `cash` and `securities.equities`, if sent, must be empty.',
  })

export type FullTransfer = z.infer<typeof FullTransferSchema>

export const AcatsSecuritiesSchema = z
  .object({ equities: z.array(AcatsEquitySchema).exactOptional() })
  .meta({ description: 'List of securities to transfer' })

export type AcatsSecurities = z.infer<typeof AcatsSecuritiesSchema>

export const PartialTransferSchema = z
  .looseObject({
    cash: z
      .array(AcatsCashBalanceSchema)
      .meta({ description: 'Cash amounts to transfer.' })
      .exactOptional(),
    securities: AcatsSecuritiesSchema.exactOptional(),
    type: z.literal('PARTIAL'),
  })
  .refine(
    (val) =>
      !z
        .object({})
        .refine((val) => typeof val !== 'object' || val === null || Array.isArray(val))
        .safeParse(val).success ||
      z.object({ securities: z.object({ equities: z.array(z.any()).min(1) }) }).safeParse(val)
        .success,
  )
  .meta({
    description:
      'Transfers selected assets. Must carry a non-empty `cash` array, a non-empty `securities.equities` array, or both.',
  })

export type PartialTransfer = z.infer<typeof PartialTransferSchema>

export const AcatsInitiateTransferTypeSchema = z
  .enum(['FULL', 'PARTIAL'])
  .meta({ description: 'Transfer type' })

export type AcatsInitiateTransferType = z.infer<typeof AcatsInitiateTransferTypeSchema>

export const AcatsInitiateTransferDetailsSchema = z
  .xor([
    z.intersection(FullTransferSchema, z.object({ type: z.literal('FULL') })),
    z.intersection(PartialTransferSchema, z.object({ type: z.literal('PARTIAL') })),
  ])
  .meta({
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
  })

export type AcatsInitiateTransferDetails = z.infer<typeof AcatsInitiateTransferDetailsSchema>

export const AcatsInitiateTransferRequestSchema = z
  .object({
    contra_account_details: AcatsContraAccountDetailsSchema,
    ip_address: z
      .string()
      .meta({
        description:
          'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
        examples: ['203.0.113.42'],
      }),
    signed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
        examples: ['2026-04-29T13:00:00Z'],
      }),
    transfer_details: AcatsInitiateTransferDetailsSchema,
    validate_account_number: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type AcatsInitiateTransferRequest = z.infer<typeof AcatsInitiateTransferRequestSchema>

export const AcatsInitiateTransferResponseSchema = z
  .object({
    acats_id: z
      .string()
      .meta({
        description: 'The ID of the ACATS transfer that was just initiated',
        examples: ['2c827687-ddd3-4ad9-bee8-0a3cdad35301'],
      }),
  })
  .meta({
    description: 'Response returned when an ACATS transfer has been accepted for processing.',
  })

export type AcatsInitiateTransferResponse = z.infer<typeof AcatsInitiateTransferResponseSchema>

export const AcatsListAssetsResponseSchema = z.array(AcatsAssetSchema).meta({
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

export type AcatsListAssetsResponse = z.infer<typeof AcatsListAssetsResponseSchema>

export const AcatsListContraBrokersResponseSchema = z
  .object({ brokers: z.array(AcatsContraBrokerSchema).exactOptional() })
  .meta({
    description: 'Response containing the list of valid ACATS contra brokers.',
    examples: [
      {
        brokers: [
          { name: 'Example Brokerage Inc.', number: '0001', type: 'BROKER' },
          { name: 'Example Bank, N.A.', number: '0002', type: 'BANK' },
        ],
      },
    ],
  })

export type AcatsListContraBrokersResponse = z.infer<typeof AcatsListContraBrokersResponseSchema>

export const AcatsPageTokenSchema = z
  .string()
  .meta({
    description:
      'Page token, pass it back unchanged in the `page_token` query parameter to fetch the next or previous page.',
    examples: ['eyJjcmVhdGVkX2F0IjoiMjAyNi0wNC0yOFQxNDozMDowMFoiLCJpZCI6IjAxQUJDIn0='],
  })

export type AcatsPageToken = z.infer<typeof AcatsPageTokenSchema>

export const AcatsTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Timestamp in RFC-3339 format with microsecond precision',
    examples: ['2026-01-01T00:00:00Z'],
  })

export type AcatsTimestamp = z.infer<typeof AcatsTimestampSchema>

export const AcatsTransferDirectionSchema = z
  .enum(['INCOMING', 'OUTGOING'])
  .meta({ description: 'Transfer direction' })

export type AcatsTransferDirection = z.infer<typeof AcatsTransferDirectionSchema>

export const AcatsRejectionDetailsSchema = z
  .object({
    rejection_message: z
      .string()
      .meta({ description: 'Human readable message regarding the reason for the rejection' })
      .exactOptional(),
    rejection_reason: z
      .enum([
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
      ])
      .meta({ description: 'Rejection reason, as returned by DTCC' })
      .exactOptional(),
  })
  .meta({
    description: 'Why the transfer was rejected, only present on transfers in rejected status',
  })

export type AcatsRejectionDetails = z.infer<typeof AcatsRejectionDetailsSchema>

export const AcatsTransferStatusSchema = z
  .enum(['PENDING', 'IN_PROGRESS', 'REJECTED', 'SETTLED'])
  .meta({ description: 'Transfer status as tracked by Alpaca' })

export type AcatsTransferStatus = z.infer<typeof AcatsTransferStatusSchema>

export const AcatsStatusDetailsSchema = z
  .object({
    dtcc_status: AcatsDtccStatusSchema.exactOptional(),
    transfer_status: AcatsTransferStatusSchema.exactOptional(),
  })
  .meta({ description: 'Status details' })

export type AcatsStatusDetails = z.infer<typeof AcatsStatusDetailsSchema>

export const AcatsTransferSchema = z
  .object({
    acats_id: z.uuid().meta({ description: 'The ID of the ACATS transfer' }),
    account_id: z.uuid().meta({ description: 'Account ID associated with the ACATS transfer' }),
    account_name: z
      .string()
      .meta({ description: 'Name on the Alpaca account associated with the transfer' })
      .exactOptional(),
    account_number: z.string().meta({ description: 'Account number at Alpaca' }),
    account_type: AcatsAccountTypeSchema.exactOptional(),
    contra_account_number: z.string().meta({ description: 'Account number at the contra broker' }),
    contra_broker_name: z
      .string()
      .meta({ description: 'Name of the contra broker' })
      .exactOptional(),
    contra_broker_number: z
      .string()
      .meta({ description: 'DTCC account number for the contra broker' }),
    contra_broker_type: AcatsContraBrokerTypeSchema.exactOptional(),
    created_at: AcatsTimestampSchema,
    direction: AcatsTransferDirectionSchema,
    ip_address: z
      .string()
      .meta({ description: "User's IP address (IPv4 or IPv6) at time of submission" })
      .exactOptional(),
    original_transfer_identifier: z
      .string()
      .meta({ description: 'DTCC transfer identifier for a previous, related transfer' })
      .exactOptional(),
    rejection_details: AcatsRejectionDetailsSchema.exactOptional(),
    settlement_date: AcatsTimestampSchema.exactOptional(),
    status: AcatsStatusDetailsSchema,
    total_transfer_value: z
      .string()
      .meta({
        description:
          'Total transfer value is the sum of the market value of all assets and securities in an ACAT at the time of settlement, plus any cash balance.',
      })
      .exactOptional(),
    transfer_identifier: z
      .string()
      .meta({ description: 'DTCC transfer identifier, also known as the control number' })
      .exactOptional(),
    transfer_type: AcatsDtccTransferTypeSchema,
  })
  .meta({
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
  })

export type AcatsTransfer = z.infer<typeof AcatsTransferSchema>

export const AcatsListTransfersResponseSchema = z
  .object({
    page_token_next: AcatsPageTokenSchema.meta({
      description:
        'Page token for the next page of transfers. Pass it back in the `page_token` query parameter to fetch that page. Not returned when the caller is on the last page.',
    }).exactOptional(),
    page_token_previous: AcatsPageTokenSchema.meta({
      description:
        'Page token for the previous page of transfers. Pass it back in the `page_token` query parameter to fetch that page. Not returned when the caller is on the first page.',
    }).exactOptional(),
    pending_transfers: z
      .int32()
      .meta({ description: 'The count of ACATS transfers pending review', examples: [37] })
      .exactOptional(),
    transfers: z.array(AcatsTransferSchema),
  })
  .meta({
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
  })

export type AcatsListTransfersResponse = z.infer<typeof AcatsListTransfersResponseSchema>

export const AcatsSortDirectionSchema = z
  .enum(['ASC', 'DESC'])
  .default('DESC')
  .meta({ description: 'Sort direction for list results.' })

export type AcatsSortDirection = z.infer<typeof AcatsSortDirectionSchema>

export const AccountTypeSchema = z
  .enum([
    'trading',
    'custodial',
    'donor_advised',
    'ira',
    'trust',
    'omnibus_non_disclosed',
    'omnibus_sub',
    'hsa',
    'joint',
  ])
  .meta({ description: 'The account type returned for the account.', examples: ['trading'] })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const AgreementTypeSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The type of agreement the customer signed.',
    examples: ['customer_agreement'],
  })

export type AgreementType = z.infer<typeof AgreementTypeSchema>

export const AgreementSchema = z.object({
  agreement: AgreementTypeSchema,
  ip_address: z
    .ipv4()
    .meta({
      description: 'The ip_address the signed agreements were sent from by the user.',
      examples: ['185.13.21.99'],
    }),
  revision: z
    .string()
    .meta({
      description:
        'The agreement revision.\nThe format is XX.YYYY.MM where XX is an incrementing revision number, YYYY is the year and MM is the month.\nIf the revision is not specified in a POST or PATCH request, the active revision will be used, which will align with the [Alpaca Documents Library](https://alpaca.markets/disclosures).\n',
    })
    .exactOptional(),
  signed_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The timestamp the agreement was signed.',
      examples: ['2019-09-11T18:09:33Z'],
    }),
})

export type Agreement = z.infer<typeof AgreementSchema>

export const AccountCashInterestProgramSchema = z.object({
  apr_tier_name: z
    .string()
    .meta({
      description: 'The unique name of the APR tier for a specific program',
      examples: ['gold'],
    })
    .exactOptional(),
  status: z
    .enum(['ACTIVE', 'INACTIVE', 'PENDING_CHANGE'])
    .meta({
      description:
        'The status of the account within a cash interest program. One of:\n- **ACTIVE**\nThe account is enrolled and eligible for idle cash to be swept at the end of day (EOD).\n- **INACTIVE**\nThe account is not enrolled due to it either not being eligible (e.g. the updated Alpaca Customer Agreement has not been signed), an APR tier needs to be assigned, or they have been unenrolled.\n- **PENDING_CHANGE**\nAn enrollment, APR Tier change, or unenrollment is in progress\n',
      examples: ['ACTIVE'],
    })
    .exactOptional(),
})

export type AccountCashInterestProgram = z.infer<typeof AccountCashInterestProgramSchema>

export const AccountCashInterestResponseSchema = z
  .object({ USD: AccountCashInterestProgramSchema.exactOptional() })
  .meta({
    description: "The configuration and status of the account's USD cash interest program\n",
  })

export type AccountCashInterestResponse = z.infer<typeof AccountCashInterestResponseSchema>

export const StreetAddressSchema = z.string().meta({ examples: ['20 N San Mateo Dr'] })

export type StreetAddress = z.infer<typeof StreetAddressSchema>

export const ContactSchema = z
  .object({
    city: z.string().meta({ examples: ['San Mateo'] }),
    country: z
      .string()
      .meta({
        description:
          'country code in ISO 3166-1 alpha-3 format, representing the country the person/entity resides in.',
        examples: ['USA'],
      })
      .exactOptional(),
    email_address: z.email().meta({ examples: ['john.doe@example.com'] }),
    phone_number: z
      .string()
      .nullable()
      .meta({
        description: 'Phone number should include the country code, format: "+15555555555"',
        examples: ['+15556667788'],
      })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({ examples: ['94401'] })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          "Required if the country or country_of_tax_residence (in the identity model below) is 'USA'.",
        examples: ['CA'],
      })
      .exactOptional(),
    street_address: z
      .array(StreetAddressSchema)
      .meta({
        description:
          "The user's street address. If multiple lines in address, pass in as additional array elements. Maximum of 3 objects in array",
      }),
    unit: z
      .string()
      .meta({ description: 'The specific apartment number if applicable' })
      .exactOptional(),
  })
  .meta({ description: 'Contact is the model for the account owner contact information.\n' })

export type Contact = z.infer<typeof ContactSchema>

export const AccountStatusSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Designates the current status of this account\n\nPossible Values:\n- **INACTIVE**\nAccount not set to trade given asset.\n- **PAPER_ONLY**\nThe account is limited to paper trading.\n- **ONBOARDING**\nAn application is expected for this user, but has not been submitted yet.\n- **SUBMITTED**\nThe application has been submitted and is being processed.\n- **SUBMISSION_FAILED**\nUsed to display if failure on submission\n- **ACTION_REQUIRED**\nThe application requires manual action.\n- **ACCOUNT_UPDATED**\nUsed to display when Account has been modified by user\n- **APPROVAL_PENDING**\nInitial value. The application approval process is in progress.\n- **APPROVED**\nThe account application has been approved, and waiting to be ACTIVE\n- **REJECTED**\nThe account application is rejected for some reason\n- **ACTIVE**\nThe account is fully active. Trading and funding are processed under this status.\n- **ACCOUNT_CLOSED**\nThe account is closed.\n',
    examples: ['ACTIVE'],
  })

export type AccountStatus = z.infer<typeof AccountStatusSchema>

export const CurrencySchema = z
  .string()
  .meta({
    description:
      '"USD" // US Dollar\n"JPY" // Japanese Yen\n"EUR" // Euro\n"CAD" // Canadian Dollar\n"GBP" // British Pound Sterling\n"CHF" // Swiss Franc\n"TRY" // Turkish Lira\n"AUD" // Australian Dollar\n"CZK" // Czech Koruna\n"SEK" // Swedish Krona\n"DKK" // Danish Krone\n"SGD" // Singapore Dollar\n"HKD" // Hong Kong Dollar\n"HUF" // Hungarian Forint\n"NZD" // New Zealand Dollar\n"NOK" // Norwegian Krone\n"PLN" // Poland Złoty',
    examples: ['USD'],
  })

export type Currency = z.infer<typeof CurrencySchema>

export const DisclosureContextAnnotationSchema = z.object({
  company_city: z
    .string()
    .meta({ description: 'Required for FINRA affiliations and controlled firms.' })
    .exactOptional(),
  company_compliance_email: z
    .string()
    .meta({ description: 'Required for FINRA affiliations and controlled firms.' })
    .exactOptional(),
  company_country: z
    .string()
    .meta({ description: 'Required for FINRA affiliations and controlled firms.' })
    .exactOptional(),
  company_name: z
    .string()
    .meta({ description: 'Required for FINRA affiliations and controlled firms.' })
    .exactOptional(),
  company_state: z
    .string()
    .meta({ description: 'Required if and only if `company_country` is `USA`.' })
    .exactOptional(),
  company_street_address: z
    .string()
    .meta({ description: 'Required for FINRA affiliations and controlled firms.' })
    .exactOptional(),
  context_type: z
    .enum(['CONTROLLED_FIRM', 'IMMEDIATE_FAMILY_EXPOSED', 'AFFILIATE_FIRM'])
    .meta({
      description:
        'Specifies the type of disclosure annotation. Valid types are FINRA affiliations, for users affiliated with or employed by a FINRA member firm, a Stock Exchange Member, FINRA, Registered Investment Advisor, or a Municipal Securities Broker/Dealer; Company control relationships, for senior executives, and 10% or greater shareholders, of a publicly traded company; and immediate family members of politically exposed individuals.',
    }),
  family_name: z
    .string()
    .meta({ description: 'Required for immediate family members of politically exposed persons.' })
    .exactOptional(),
  given_name: z
    .string()
    .meta({ description: 'Required for immediate family members of politically exposed persons.' })
    .exactOptional(),
})

export type DisclosureContextAnnotation = z.infer<typeof DisclosureContextAnnotationSchema>

export const DisclosuresSchema = z
  .object({
    context: z
      .array(DisclosureContextAnnotationSchema)
      .nullable()
      .meta({
        description:
          'Array of annotations describing the rationale for marking `is_control_person`, `is_affiliated_exchange_or_finra`, and/or `immediate_family_exposed` as true',
      })
      .exactOptional(),
    employer_address: z
      .string()
      .meta({ description: "The employer's address if the user is employed." })
      .exactOptional(),
    employer_name: z
      .string()
      .meta({ description: 'The name of the employer if the user is employed.' })
      .exactOptional(),
    employment_position: z
      .string()
      .meta({ description: "The user's position if they are employed." })
      .exactOptional(),
    employment_sector: z
      .enum([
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
      ])
      .meta({
        description:
          'The industry sector of employment.\nIf the `employment_status` is `unemployed` or `student`, set this property to `not_employed`.\nIf the `employment_status` is `retired`, set this to `self_employed`.\n',
      })
      .exactOptional(),
    employment_status: z
      .enum(['unemployed', 'employed', 'student', 'retired'])
      .meta({
        description: 'One of the following: `employed`, `unemployed`, `retired`, or `student`.',
      })
      .exactOptional(),
    immediate_family_exposed: z
      .boolean()
      .meta({
        description:
          "If your user's immediate family member (sibling, husband/wife, child, parent) is either politically exposed or holds a control position.",
      }),
    is_affiliated_exchange_or_finra: z
      .boolean()
      .meta({ description: 'Whether user is affiliated with any exchanges or FINRA.' }),
    is_control_person: z
      .boolean()
      .meta({
        description:
          'Whether user holds a controlling position in a publicly traded company, member of the board of directors or has policy making abilities in a publicly traded company.',
      }),
    is_politically_exposed: z
      .boolean()
      .meta({ description: 'Whether the user is politically exposed.' }),
  })
  .meta({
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
  })

export type Disclosures = z.infer<typeof DisclosuresSchema>

export const OwnerDocumentTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'The type of the owner document', examples: ['identity_verification'] })

export type OwnerDocumentType = z.infer<typeof OwnerDocumentTypeSchema>

export const OwnerDocumentSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }),
    document_sub_type: z
      .string()
      .meta({ description: 'The sub-type of the document. This is a free-form property.' })
      .exactOptional(),
    document_type: OwnerDocumentTypeSchema,
    id: z.uuid(),
    mime_type: z.string().exactOptional(),
  })
  .meta({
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
  })

export type OwnerDocument = z.infer<typeof OwnerDocumentSchema>

export const AccountDRIPResponseSchema = z
  .object({
    equities_dividend_reinvestments: z
      .boolean()
      .meta({
        description:
          'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
        examples: [true],
      }),
  })
  .meta({
    description:
      "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting.\nThis field is returned only when DRIP was turned on for the account at least once.\n",
    examples: [{ equities_dividend_reinvestments: true }],
  })

export type AccountDRIPResponse = z.infer<typeof AccountDRIPResponseSchema>

export const EnabledAssetClassSchema = z
  .enum(['us_equity', 'us_option', 'crypto'])
  .meta({
    description:
      "An asset class that can be enabled on a brokerage account, i.e. a value that may appear in an account's `enabled_assets`. This differs from `AssetClass` (which also covers order and asset metadata) by excluding `ipo`, which is not an enable-able asset.",
  })

export type EnabledAssetClass = z.infer<typeof EnabledAssetClassSchema>

export const AccountFPSLItemSchema = z.object({
  status: z
    .enum(['ACTIVE', 'INACTIVE'])
    .meta({
      description:
        'The status of the account for this FPSL market. One of:\n- **ACTIVE**\nThe account is successfully enrolled for FPSL for this market.\n- **INACTIVE**\nThe account is not enrolled for FPSL for this market due to it either not being eligible, an FPSL tier has not been assigned, or it has been unenrolled.\n',
      examples: ['ACTIVE'],
    })
    .exactOptional(),
  tier_id: z
    .uuid()
    .meta({
      description: 'The id of the FPSL tier for this market',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
})

export type AccountFPSLItem = z.infer<typeof AccountFPSLItemSchema>

export const AccountFPSLResponseSchema = z
  .object({ US: AccountFPSLItemSchema.exactOptional() })
  .meta({
    description:
      "The account's Fully Paid Securities Lending (FPSL) configuration.\nThis is only returned for accounts that have FPSL enabled.\n",
  })

export type AccountFPSLResponse = z.infer<typeof AccountFPSLResponseSchema>

export const IdentificationSchema = z
  .object({
    expiry_date: z.iso
      .date()
      .meta({
        description:
          'The expiry date in "YYYY-MM-DD" format. It must be later than today (UTC) and no earlier than `issued_date`.',
        examples: ['2030-01-01'],
        writeOnly: true,
      })
      .exactOptional(),
    issued_country: z
      .string()
      .meta({
        description:
          'Required on write. [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) code of the issuing country.\n',
        examples: ['GBR'],
        writeOnly: true,
      })
      .exactOptional(),
    issued_date: z.iso
      .date()
      .meta({
        description: 'The issue date in "YYYY-MM-DD" format. It can\'t be later than today (UTC).',
        examples: ['2020-01-01'],
        writeOnly: true,
      })
      .exactOptional(),
    number: z
      .string()
      .meta({
        description:
          'Required on write. The identification number. An `LEI` number is 20 characters long and must pass the ISO 17442 check digits, or the request fails with 422. Lowercase letters are accepted and stored in uppercase.\n',
        examples: ['5493001KJTIIGC8Y1R12'],
        writeOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The identification type, for example `passport`, `national_id` or `LEI`. `LEI` is uppercase.',
        examples: ['LEI'],
      }),
  })
  .meta({
    description:
      'An identity document or identifier of the account owner. Responses return only `type`.',
    examples: [{ issued_country: 'GBR', number: '5493001KJTIIGC8Y1R12', type: 'LEI' }],
  })

export type Identification = z.infer<typeof IdentificationSchema>

export const TaxIdTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "The type of the tax ID or other government-issued identification number.\n\nEach country-specific type is meant for accounts whose `country_of_tax_residence` is the country it is named after, and some are also meant for that country's associated jurisdictions, such as its territories. For correspondents with strict tax ID validation, the type must match `country_of_tax_residence` and be supported in the account's booking center, so a listed type can still be rejected when the account is validated. The \"for individuals\" and \"for entities\" notes describe who each type is typically issued to, and aren't checked when the account is validated.\n\nPossible values are:\n\n- **USA_SSN**: USA SSN (Social Security Number), for individuals\n- **USA_EIN**: USA EIN (Employer Identification Number), for entities\n- **USA_ITIN**: USA ITIN (Individual Taxpayer Identification Number), for individuals\n- **USA_TIN**: USA TIN (Taxpayer Identification Number), for entities\n- **ABW_PN**: Aruba Persoonsnummer (Aruba TIN), for individuals and entities\n- **AGO_NIF**: Angola NIF (Número de Identificação Fiscal), for individuals and entities\n- **ALB_NIPT**: Albania NIPT (Numri i Identifikimit të Personit të Tatueshëm), for individuals and entities\n- **AND_NRT**: Andorra NRT (Número de Registre Tributari), for individuals and entities\n- **ARE_EID**: UAE Emirates ID, for individuals\n- **ARE_TRN**: UAE TRN (Tax Registration Number), for entities\n- **ARG_AG_CUIT**: Legacy value for an Argentina CUIT. Use `ARG_AR_CUIT` instead.\n- **ARG_AR_CUIT**: Argentina CUIT (Clave Única de Identificación Tributaria), for individuals and entities\n- **ARM_SSN**: Armenia SSN (Social Security Number), for individuals\n- **ARM_TIN**: Armenia TIN (Tax Identification Number), for entities\n- **AUS_ABN**: Australia ABN (Australian business number), for entities\n- **AUS_TFN**: Australia TFN (Tax File Number), for individuals and entities\n- **AUT_UID**: Austria UID-Nummer (VAT Identification Number), for entities\n- **AUT_VNR**: Austria Versicherungsnummer (Social Insurance Number), for individuals\n- **AZE_FIN**: Azerbaijan FIN (Fərdi İdentifikasiya Nömrəsi), for individuals\n- **AZE_VOEN**: Azerbaijan VÖEN (Tax Identification Number), for entities\n- **BEL_BCE**: Belgium BCE/KBO (Enterprise Number), for entities\n- **BEL_NN**: Belgium NN (Numéro National / Rijksregisternummer), for individuals\n- **BEN_IFU**: Benin IFU (Identifiant Fiscal Unique), for individuals and entities\n- **BFA_IFU**: Burkina Faso IFU (Identifiant Financier Unique), for individuals and entities\n- **BGD_TIN**: Bangladesh TIN (Tax Identification Number), for individuals and entities\n- **BGR_EGN**: Bulgaria EGN (Edinen Grazhdanski Nomer), for individuals\n- **BGR_EIK**: Bulgaria EIK/BULSTAT (Entity Identification Code), for entities\n- **BHR_CPR**: Bahrain CPR (Central Population Registry), for individuals\n- **BIH_JMBG**: Bosnia and Herzegovina JMBG (Jedinstveni Matični Broj Građana), for individuals\n- **BLR_ID**: Belarus Personal Identification Number, for individuals\n- **BLR_UNP**: Belarus UNP (Uchyotny Nomer Platelshchika), for entities\n- **BLZ_TIN**: Belize TIN (Tax Identification Number), for individuals and entities\n- **BOL_NIT**: Bolivia NIT (Número de Identificación Tributaria), for individuals and entities\n- **BRA_CNPJ**: Brazil CNPJ (Cadastro Nacional da Pessoa Jurídica), for entities\n- **BRA_CPF**: Brazil CPF (Cadastro de Pessoas Físicas), for individuals\n- **BRB_TIN**: Barbados TIN (Tax Identification Number), for individuals and entities\n- **BTN_TPN**: Bhutan TPN (Taxpayer Number), for individuals and entities\n- **BWA_TIN**: Botswana TIN (Tax Identification Number), for individuals and entities\n- **CAN_BN**: Canada BN (Business Number), for entities\n- **CAN_SIN**: Canada SIN (Social Insurance Number), for individuals\n- **CHE_AHV**: Switzerland AHV/AVS (Social Insurance Number), for individuals\n- **CHE_UID**: Switzerland UID (Unternehmens-Identifikationsnummer), for entities\n- **CHL_RUT**: Chile RUT (Rol Único Tributario), for individuals and entities\n- **CHN_RID**: China Resident Identity Card Number (居民身份证号码), for individuals\n- **CHN_USCC**: China USCC (Unified Social Credit Code / 统一社会信用代码), for entities\n- **CIV_NCC**: Côte d'Ivoire NCC (Numéro de Compte Contribuable), for individuals and entities\n- **CMR_NIU**: Cameroon NIU (Numéro d'Identifiant Unique), for individuals and entities\n- **COK_RMD**: Cook Islands RMD Number (Revenue Management Division), for individuals and entities\n- **COL_CC**: Colombia CC (Cédula de Ciudadanía), for individuals\n- **COL_CE**: Colombia CE (Cédula de Extranjería), for individuals\n- **COL_NIT**: Colombia NIT (Número de Identificación Tributaria), for individuals and entities\n- **COL_NUIP**: Colombia NUIP (Número Único de Identificación Personal), for individuals\n- **COL_PPT**: Colombia PPT (Permiso por Protección Temporal), for individuals\n- **CPV_NIF**: Cabo Verde NIF (Número de Identificação Fiscal), for individuals and entities\n- **CRI_CJ**: Costa Rica Cédula Jurídica (Legal Entity ID), for entities\n- **CRI_DIMEX**: Costa Rica DIMEX (Documento de Identificación Migratorio para Extranjeros), for individuals\n- **CRI_NITE**: Costa Rica NITE (Número de Identificación Tributaria Especial), for individuals and entities\n- **CRI_PIN**: Costa Rica Personal Identification Number (PIN), for individuals\n- **CUW_CRIB**: Curaçao CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **CYP_TIC**: Cyprus TIC (Tax Identification Code), for individuals and entities\n- **CZE_TIN**: Czech Republic TIN (Tax Identification Number), for individuals and entities\n- **DEU_TAX_ID**: Germany Tax ID (Identifikationsnummer), for individuals\n- **DEU_UST_ID**: Germany USt-IdNr (Umsatzsteuer-Identifikationsnummer), for entities\n- **DNK_CPR**: Denmark CPR-nummer (Det Centrale Personregister), for individuals\n- **DNK_CVR**: Denmark CVR-nummer (Det Centrale Virksomhedsregister), for entities\n- **DOM_CED**: Dominican Republic Cédula de Identidad y Electoral, for individuals\n- **DOM_RNC**: Dominican Republic RNC (Registro Nacional del Contribuyente), for entities\n- **DZA_NIF**: Algeria NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **ECU_RUC**: Ecuador RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **EGY_NID**: Egypt National ID Number, for individuals\n- **EGY_TRN**: Egypt Tax Registration Number, for entities\n- **ESP_DNI**: Spain DNI (Documento Nacional de Identidad), for individuals\n- **ESP_NIE**: Spain NIE (Número de Identidad de Extranjero), for individuals\n- **ESP_NIF**: Spain NIF (Número de Identificación Fiscal), for individuals and entities\n- **EST_IK**: Estonia Isikukood (Personal Identification Code), for individuals\n- **EST_RC**: Estonia Registrikood (Registry Code), for entities\n- **ETH_TIN**: Ethiopia TIN (Tax Identification Number), for individuals and entities\n- **FIN_HETU**: Finland HETU (Henkilötunnus), for individuals\n- **FIN_YTU**: Finland Y-tunnus (Business ID), for entities\n- **FJI_TIN**: Fiji TIN (Tax Identification Number), for individuals and entities\n- **FRA_SIREN**: France SIREN (Business tax ID), for entities\n- **FRA_SPI**: France SPI (Reference tax number), for individuals\n- **GAB_NIF**: Gabon NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **GBR_CRN**: UK CRN (Companies House Registration Number), for entities\n- **GBR_NINO**: UK NINO (National Insurance Number), for individuals\n- **GBR_UTR**: UK UTR (Unique Taxpayer Reference), for individuals and entities\n- **GEO_PID**: Georgia Personal Identification Number, for individuals\n- **GEO_TIN**: Georgia TIN (Tax Identification Number), for entities\n- **GHA_TIN**: Ghana TIN (Tax Identification Number), for individuals and entities\n- **GRC_AFM**: Greece AFM (Arithmos Forologikou Mitroou), for individuals and entities\n- **GTM_NIT**: Guatemala NIT (Número de Identificación Tributaria), for individuals and entities\n- **HKG_BRN**: Hong Kong BRN (Business Registration Number), for entities\n- **HKG_HKID**: Hong Kong HKID (Hong Kong Identity Card), for individuals\n- **HND_RTN**: Honduras RTN (Registro Tributario Nacional), for individuals and entities\n- **HRV_OIB**: Croatia OIB (Osobni Identifikacijski Broj), for individuals\n- **HTI_NIF**: Haiti NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **HUN_ENT**: Hungary Adószám (Entity Tax Number), for entities\n- **HUN_TIN**: Hungary TIN (Tax Identification Number), for individuals\n- **IDN_KTP**: Indonesia KTP (Indonesian Identity Card), for individuals\n- **IDN_NWPW**: Indonesia NPWP (Nomor Pokok Wajib Pajak), for individuals and entities. The code is spelled `IDN_NWPW`, not `IDN_NPWP`.\n- **IND_GSTIN**: India GSTIN (Goods and Services Tax Identification Number), for entities\n- **IND_PAN**: India PAN (Permanent Account Number), for individuals\n- **IRL_CRO**: Ireland CRO (Companies Registration Office Number), for entities\n- **IRL_PPS**: Ireland PPS (Personal Public Service Number), for individuals\n- **IRN_NID**: Iran National ID (Kode Melli), for individuals\n- **ISL_KT**: Iceland Kennitala (National Identification Number), for individuals\n- **ISR_CORP**: Israel Company Number (Mispar Chevra), for entities\n- **ISR_TAX_ID**: Israel Tax ID (Teudat Zehut), for individuals\n- **ITA_PIVA**: Italy Partita IVA (VAT Number), for entities\n- **ITA_TAX_ID**: Italy Tax ID (Codice fiscale), for individuals\n- **JAM_TRN**: Jamaica TRN (Taxpayer Registration Number), for individuals and entities\n- **JOR_NID**: Jordan National ID Number, for individuals\n- **JPN_CORP**: Japan Corporate Number (法人番号), for entities\n- **JPN_TAX_ID**: Japan Tax ID (kojin bango), for individuals\n- **KAZ_BIN**: Kazakhstan BIN (Business Identification Number), for entities\n- **KAZ_IIN**: Kazakhstan IIN (Individual Identification Number), for individuals\n- **KEN_KRA_PIN**: Kenya KRA PIN (Kenya Revenue Authority PIN), for individuals and entities\n- **KGZ_INN**: Kyrgyzstan INN (Individual Tax Number), for individuals\n- **KHM_NID**: Cambodia National ID Number, for individuals\n- **KOR_BRN**: South Korea BRN (Business Registration Number), for entities\n- **KOR_RRN**: South Korea RRN (Resident Registration Number), for individuals\n- **KWT_CID**: Kuwait Civil ID Number, for individuals\n- **LBN_TIN**: Lebanon TIN (Tax Identification Number), for individuals and entities\n- **LKA_NIC**: Sri Lanka NIC (National Identity Card), for individuals\n- **LKA_TIN**: Sri Lanka TIN (Tax Identification Number), for entities\n- **LTU_AK**: Lithuania Asmens Kodas (Personal Code), for individuals\n- **LTU_JAK**: Lithuania Juridinio Asmens Kodas (Legal Entity Code), for entities\n- **LUX_NIN**: Luxembourg Matricule (National Identification Number), for individuals\n- **LUX_TVA**: Luxembourg Numéro TVA (VAT Number), for entities\n- **LVA_PK**: Latvia Personas Kods (Personal Code), for individuals\n- **LVA_REG**: Latvia Reģistrācijas Numurs (Registration Number), for entities\n- **MAC_TIN**: Macao Taxpayer Number, for individuals and entities\n- **MAR_CIN**: Morocco CIN (Carte d'Identité Nationale), for individuals\n- **MAR_ICE**: Morocco ICE (Identifiant Commun de l'Entreprise), for entities\n- **MDA_IDNO**: Moldova IDNO (State Identification Number of Entity), for entities\n- **MDA_IDNP**: Moldova IDNP (Personal Identification Number), for individuals\n- **MEX_CURP**: Mexico CURP (Clave Única de Registro de Población), for individuals\n- **MEX_RFC**: Mexico RFC (Registro Federal de Contribuyentes), for individuals and entities\n- **MKD_EDB**: North Macedonia EDB (Unique Tax Number), for entities\n- **MKD_EMBG**: North Macedonia EMBG (Unique Master Citizen Number), for individuals\n- **MLI_NIF**: Mali NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **MLT_ID**: Malta Identity Card Number, for individuals\n- **MLT_VAT**: Malta VAT Number, for entities\n- **MNE_JMBG**: Montenegro Unique Master Citizen Number, for individuals\n- **MNE_PIB**: Montenegro PIB (Tax Identification Number), for entities\n- **MNG_RD**: Mongolia Register Number, for individuals\n- **MOZ_NUIT**: Mozambique NUIT (Tax Identification Number), for individuals and entities\n- **MUS_NID**: Mauritius National Identity Card Number, for individuals\n- **MUS_TAN_ENT**: Mauritius TAN (Entity Tax Account Number), for entities\n- **MUS_TAN_IND**: Mauritius TAN (Individual Tax Account Number), for individuals\n- **MWI_TPIN**: Malawi TPIN (Taxpayer Identification Number), for individuals and entities\n- **MYS_MYKAD**: Malaysia MyKad (National Registration Identity Card), for individuals\n- **MYS_ROC**: Malaysia ROC (Companies Commission Registration Number), for entities\n- **NAM_TIN**: Namibia TIN (Tax Identification Number), for individuals and entities\n- **NGA_NIN**: Nigeria NIN (National Identification Number), for individuals\n- **NGA_TIN**: Nigeria TIN (Tax Identification Number), for entities\n- **NIC_RUC**: Nicaragua RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **NLD_BTW**: Netherlands Btw-identificatienummer (btw-id), for entities\n- **NLD_KVK**: Netherlands KVK (Kamer van Koophandel), for entities\n- **NLD_OBN**: Netherlands Omzetbelastingnummer (ob-nummer), for entities\n- **NLD_TIN**: Netherlands BSN (Burgerservicenummer), for individuals\n- **NOR_FNR**: Norway Fødselsnummer (National Identity Number), for individuals\n- **NOR_ORG**: Norway Organisasjonsnummer (Organisation Number), for entities\n- **NPL_PAN**: Nepal PAN (Permanent Account Number), for individuals and entities\n- **NZL_IRD**: New Zealand IRD Number (Inland Revenue Department), for individuals and entities\n- **NZL_NZBN**: New Zealand NZBN (New Zealand Business Number), for entities\n- **OMN_CID**: Oman Civil ID Number, for individuals\n- **PAK_NIC**: Pakistan NIC (National Identity Card), for individuals\n- **PAK_NTN**: Pakistan NTN (National Tax Number), for individuals and entities\n- **PAN_RUC**: Panama RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PER_RUC**: Peru RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PHL_TIN**: Philippines TIN (Tax Identification Number), for individuals and entities\n- **POL_NIP**: Poland NIP (Numer Identyfikacji Podatkowej), for entities\n- **POL_PESEL**: Poland PESEL (Polish National Identification Number), for individuals\n- **PRT_NIF**: Portugal NIF (Número de Identificação Fiscal), for individuals and entities\n- **PRY_RUC**: Paraguay RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **QAT_QID**: Qatar QID (Qatar Identity Number), for individuals\n- **ROU_CNP**: Romania CNP (Cod Numeric Personal), for individuals\n- **ROU_CUI**: Romania CUI (Cod Unic de Înregistrare), for entities\n- **RUS_INN_ENT**: Russia INN (Entity Tax Number), for entities\n- **RUS_INN_IND**: Russia INN (Individual Tax Number), for individuals\n- **RWA_TIN**: Rwanda TIN (Tax Identification Number), for individuals and entities\n- **SAU_TIN**: Saudi Arabia TIN (Tax Identification Number), for individuals and entities\n- **SAU_VAT**: Saudi Arabia VAT Registration Number, for entities\n- **SEN_NINEA**: Senegal NINEA (Numéro d'Identification Nationale des Entreprises), for entities\n- **SGP_ASGD**: Singapore ASGD, for individuals\n- **SGP_FIN**: Singapore FIN, for individuals\n- **SGP_ITR**: Singapore ITR, for individuals and entities\n- **SGP_NRIC**: Singapore NRIC, for individuals\n- **SGP_UEN**: Singapore UEN (Unique Entity Number), for entities\n- **SLV_NIT**: El Salvador NIT (Número de Identificación Tributaria), for individuals and entities\n- **SRB_JMBG**: Serbia JMBG (Unique Master Citizen Number), for individuals\n- **SRB_PIB**: Serbia PIB (Tax Identification Number), for entities\n- **SVK_ICO**: Slovakia IČO (Identification Number of Organisation), for entities\n- **SVK_TIN**: Slovakia TIN (Tax Identification Number), for individuals\n- **SVN_DAS**: Slovenia Davčna Številka (Tax Number), for individuals and entities\n- **SVN_MS**: Slovenia Matična Številka (Registration Number), for entities\n- **SWE_ORG**: Sweden Organisationsnummer (Organisation Number), for entities\n- **SWE_TAX_ID**: Sweden Tax ID (Personnummer), for individuals\n- **SWZ_TIN**: Eswatini TIN (Tax Identification Number), for individuals and entities\n- **SXM_CRIB**: Sint Maarten CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **SYR_TIN**: Syria TIN (Tax Identification Number), for individuals and entities\n- **THA_NID**: Thailand National ID Card Number (เลขประจำตัวประชาชน), for individuals\n- **THA_TIN**: Thailand Tax ID (เลขประจำตัวผู้เสียภาษี), for entities\n- **TJK_TIN**: Tajikistan TIN (Tax Identification Number), for individuals and entities\n- **TTO_BIR**: Trinidad and Tobago BIR (Board of Inland Revenue File Number), for individuals and entities\n- **TUN_CIN**: Tunisia CIN (Carte d'Identité Nationale), for individuals\n- **TUN_MF**: Tunisia Matricule Fiscal (Tax Identification Number), for entities\n- **TUR_TIN**: Turkey TIN (Tax Identification Number), for individuals and entities\n- **TWN_GUI**: Taiwan GUI (Unified Business Number / 統一編號), for entities\n- **TWN_NID**: Taiwan National ID Number (身分證字號), for individuals\n- **TZA_TIN**: Tanzania TIN (Tax Identification Number), for individuals and entities\n- **UGA_TIN**: Uganda TIN (Tax Identification Number), for individuals and entities\n- **UKR_EDRPOU**: Ukraine EDRPOU (Entity Identification Code), for entities\n- **UKR_RNTRC**: Ukraine RNTRC (Individual Tax Number), for individuals\n- **URY_CI**: Uruguay CI (Cédula de Identidad), for individuals\n- **URY_RUT**: Uruguay RUT (Rol Único Tributario), for entities\n- **UZB_INN**: Uzbekistan INN (Entity Tax Number), for entities\n- **UZB_PINFL**: Uzbekistan PINFL (Personal Identification Number), for individuals\n- **VEN_RIF**: Venezuela RIF (Registro de Información Fiscal), for individuals and entities\n- **VNM_MST_BRN**: Vietnam MST Branch (Mã số thuế đơn vị phụ thuộc), for entities\n- **VNM_MST_CORP**: Vietnam MST Enterprise (Mã số thuế doanh nghiệp), for individuals and entities\n- **VNM_MST_PIN**: Vietnam PIN (Personal identification number / Số định danh cá nhân), for individuals\n- **WSM_TIN**: Samoa TIN (Tax Identification Number), for individuals and entities\n- **XXK_PID**: Kosovo Personal Identification Number, for individuals\n- **ZAF_CRN**: South Africa Company Registration Number, for entities\n- **ZAF_ID**: South African ID Number, for individuals\n- **ZMB_TPIN**: Zambia TPIN (Taxpayer Identification Number), for individuals and entities\n- **ZWE_TIN**: Zimbabwe TIN (Tax Identification Number), for individuals and entities\n- **NATIONAL_ID**: National ID number, if a tax ID number is not available\n- **PASSPORT**: Passport number, if a tax ID number is not available\n- **PERMANENT_RESIDENT**: Permanent resident number, if a tax ID number is not available\n- **DRIVER_LICENSE**: Driver's license number, if a tax ID number is not available\n- **OTHER_GOV_ID**: Other government issued identifier, if a tax ID number is not available\n- **NOT_SPECIFIED**: Other Tax IDs",
    examples: ['USA_SSN'],
  })

export type TaxIdType = z.infer<typeof TaxIdTypeSchema>

export const IdentitySchema = z
  .object({
    annual_income_max: z
      .string()
      .meta({ description: "The upper bound of the user's annual income.", examples: ['100000'] })
      .exactOptional(),
    annual_income_min: z
      .string()
      .meta({ description: "The lower bound of the user's annual income.", examples: ['50000'] })
      .exactOptional(),
    country_of_birth: z
      .string()
      .meta({
        description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
        examples: ['USA'],
      })
      .exactOptional(),
    country_of_citizenship: z
      .string()
      .meta({
        description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
        examples: ['USA'],
      })
      .exactOptional(),
    country_of_tax_residence: z
      .string()
      .meta({
        description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
        examples: ['USA'],
      }),
    date_of_birth: z.iso
      .date()
      .meta({ description: 'The date of birth in "YYYY-MM-DD" format.', examples: ['1990-01-01'] }),
    date_of_departure_from_usa: z.iso
      .date()
      .meta({ description: 'Required if `visa_type` = B1 or B2' })
      .exactOptional(),
    family_name: z
      .string()
      .meta({ description: 'The last name (surname) of the user.', examples: ['Doe'] }),
    funding_source: z
      .array(
        z.enum([
          'employment_income',
          'investments',
          'inheritance',
          'business_income',
          'savings',
          'family',
        ]),
      )
      .meta({
        description:
          'Can be one or more of the following: `employment_income`, `investments`, `inheritance`, `business_income`, `savings`, `family`.',
      }),
    given_name: z
      .string()
      .meta({ description: 'The first/given name of the user.', examples: ['John'] }),
    identifications: z
      .array(IdentificationSchema)
      .meta({
        description:
          'Identity documents and identifiers other than the tax ID, such as a passport or an LEI. On update, the array replaces every stored identification except the tax ID, which only `tax_id` and `tax_id_type` change.\n\nAccount responses include this field only for natural persons, and each entry has only `type`. Responses also list the tax ID as an entry typed with its tax ID type, for example `USA_SSN`, or `NOT_SPECIFIED` when the type is unknown. Omit that entry on update.\n',
      })
      .exactOptional(),
    investment_experience_with_options: z
      .enum(['none', '1_to_5_years', 'over_5_years'])
      .meta({
        description: "The user's level of expertise and familiarity with investing in Options.\n",
      })
      .exactOptional(),
    investment_experience_with_stocks: z
      .enum(['none', '1_to_5_years', 'over_5_years'])
      .meta({
        description:
          "The user's level of expertise and familiarity with investing in US Equities.\n",
      })
      .exactOptional(),
    investment_objective: z
      .enum([
        'generate_income',
        'preserve_wealth',
        'market_speculation',
        'growth',
        'balance_preserve_wealth_with_growth',
      ])
      .meta({
        description:
          "The user's investment objective. This field is deprecated. Please use the top level `investment_objective` field.\n",
        deprecated: true,
      })
      .exactOptional(),
    investment_time_horizon: z
      .enum([
        'less_than_1_year',
        '1_to_2_years',
        '3_to_5_years',
        '6_to_10_years',
        'more_than_10_years',
      ])
      .meta({
        description:
          'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field is deprecated. Please use the top level `investment_time_horizon` field.\n',
        deprecated: true,
      })
      .exactOptional(),
    liquid_net_worth_max: z
      .string()
      .meta({
        description: "The upper bound of the user's liquid net worth.",
        examples: ['500000'],
      })
      .exactOptional(),
    liquid_net_worth_min: z
      .string()
      .meta({
        description: "The lower bound of the user's liquid net worth.",
        examples: ['100000'],
      })
      .exactOptional(),
    liquidity_needs: z
      .enum(['very_important', 'important', 'somewhat_important', 'does_not_matter'])
      .meta({
        description:
          "The user's ability to quickly and easily convert all or part of their investments in this account to cash without significant loss in value. This field is deprecated. Please use the top level `liquidity_needs` field.\n",
        deprecated: true,
      })
      .exactOptional(),
    marital_status: z
      .enum(['SINGLE', 'MARRIED', 'DIVORCED', 'WIDOWED'])
      .meta({ description: 'The marital status of the user.\n' })
      .exactOptional(),
    middle_name: z.string().meta({ description: 'The middle name of the user.' }).exactOptional(),
    number_of_dependents: z
      .int()
      .meta({ description: 'The number of dependents the user has.\n' })
      .exactOptional(),
    permanent_resident: z
      .boolean()
      .meta({ description: 'Only used to collect permanent residence status in the USA.' })
      .exactOptional(),
    risk_tolerance: z
      .enum(['conservative', 'moderate', 'significant_risk'])
      .meta({
        description:
          "The user's investment risk tolerance. This field is deprecated. Please use the top level `risk_tolerance` field.\n",
        deprecated: true,
      })
      .exactOptional(),
    tax_id: z
      .string()
      .meta({
        description: 'If this is provided, `tax_id_type` is required.',
        examples: ['666-55-4321'],
      })
      .exactOptional(),
    tax_id_type: z
      .xor([TaxIdTypeSchema, z.null()])
      .meta({
        description:
          'Required on write when `tax_id` is set. May be `null` on read when unset or for sparse identity on OmniSub / omnibus-non-disclosed accounts.\n\nAn LEI is not a tax ID: a request with `tax_id_type` set to `LEI`, in any case, fails with 422. Send the LEI in `identifications` and the national tax ID in `tax_id`.\n',
      })
      .exactOptional(),
    total_net_worth_max: z
      .string()
      .meta({
        description: "The upper bound of the user's total net worth.",
        examples: ['1000000'],
      })
      .exactOptional(),
    total_net_worth_min: z
      .string()
      .meta({ description: "The lower bound of the user's total net worth.", examples: ['100000'] })
      .exactOptional(),
    visa_expiration_date: z.iso
      .date()
      .meta({ description: 'Required if `visa_type` is set.' })
      .exactOptional(),
    visa_type: z
      .string()
      .meta({ description: 'Only used to collect visa types for users residing in the USA.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Identity = z.infer<typeof IdentitySchema>

export const TrustedContactSchema = z
  .union([z.any(), z.any(), z.any()])
  .meta({
    description:
      'This model input is optional. However, the client should make a reasonable effort to obtain the trusted contact information. See [FINRA Notice 17-11](https://www.finra.org/sites/default/files/Regulatory-Notice-17-11.pdf) for more details.\n\nAt least one of the following is required:\n- `email_address`\n- `phone_number`\n- `street_address`\n',
    examples: [{ email_address: 'jane.doe@example.com', family_name: 'Doe', given_name: 'Jane' }],
  })

export type TrustedContact = z.infer<typeof TrustedContactSchema>

export const AccountSchema = z
  .object({
    account_number: z
      .string()
      .nullable()
      .meta({ description: 'A human-readable account number that can be shown to the end user' }),
    account_type: AccountTypeSchema.exactOptional(),
    agreements: z.array(AgreementSchema).exactOptional(),
    allow_instant_ach: z
      .boolean()
      .meta({
        description: 'Determines whether the account is enabled for Instant ACH by the partner.',
      })
      .exactOptional(),
    cash_interest: AccountCashInterestResponseSchema.exactOptional(),
    contact: ContactSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp (RFC3339) of account creation.' }),
    crypto_status: AccountStatusSchema.exactOptional(),
    currency: CurrencySchema,
    disclosures: DisclosuresSchema.exactOptional(),
    documents: z
      .array(OwnerDocumentSchema)
      .meta({ description: 'The documents associated with the primary owner of the account' })
      .exactOptional(),
    drip: AccountDRIPResponseSchema.exactOptional(),
    enabled_assets: z
      .array(EnabledAssetClassSchema)
      .meta({
        description:
          'Assets the user has enabled and is able to trade once status and/or crypto_status are ACTIVE',
      })
      .exactOptional(),
    fpsl: AccountFPSLResponseSchema.exactOptional(),
    id: z.uuid().meta({ description: 'UUID that identifies the account for later reference' }),
    identity: IdentitySchema.exactOptional(),
    instant_ach_blocked: z
      .boolean()
      .meta({
        description:
          'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
      })
      .exactOptional(),
    last_equity: z
      .string()
      .meta({
        description: 'EOD equity calculation (cash + long market value + short market value)',
      }),
    primary_account_holder_id: z
      .uuid()
      .nullable()
      .meta({
        description: "UUID of the account's primary holder when available; otherwise `null`.",
      })
      .exactOptional(),
    status: AccountStatusSchema,
    trusted_contact: TrustedContactSchema.exactOptional(),
  })
  .meta({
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
  })

export type Account = z.infer<typeof AccountSchema>

export const AccountCashInterestEventSchema = z
  .object({
    apr_tier_name_from: z
      .string()
      .meta({ description: 'The APR tier name before the change' })
      .exactOptional(),
    apr_tier_name_to: z
      .string()
      .meta({ description: 'The APR tier name after the change' })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description: 'The currency of the cash interest program that changed.',
        examples: ['USD'],
      })
      .exactOptional(),
    status_from: z
      .string()
      .meta({ description: 'The cash_interest program status of the account before the change' })
      .exactOptional(),
    status_to: z
      .string()
      .meta({ description: 'The cash_interest program status of the account after the change' })
      .exactOptional(),
  })
  .meta({
    description:
      "This property is included when the account's cash interest program had changed due to an enrollment, APR tier change, or unenrollment.\nThe from and to status or APR tier name will be included in the event, depending on the change.\n",
  })

export type AccountCashInterestEvent = z.infer<typeof AccountCashInterestEventSchema>

export const AccountCashInterestPatchSchema = z
  .object({ USD: AccountCashInterestProgramSchema.exactOptional() })
  .meta({
    description:
      "Use this property to change the account's configuration for the USD cash interest program.\nTo enroll the account, specify the apr_tier_name. The status should not be specified on enrollment.\nTo change the APR tier, specify the new apr_tier_name. The status should not be specified on tier changes.\nThe unenroll, set the status to INACTIVE.\nAfter any change, the response will contain a status of PENDING_CHANGE.\nAn event showing the status change to ACTIVE (for enrollment or tier changes) or INACTIVE (for unenrollment) will be generated when the change is complete.\n",
  })

export type AccountCashInterestPatch = z.infer<typeof AccountCashInterestPatchSchema>

export const AccountCashInterestPostSchema = z
  .object({ USD: AccountCashInterestProgramSchema.exactOptional() })
  .meta({
    description:
      "The configuration of the account's USD cash interest program when creating an account.\nIf cash_interest is not provided and the request signs the required Alpaca Customer Agreement revision, the account may be enrolled in a default APR tier automatically. Do not rely on this; provide the cash_interest object with the desired apr_tier_name. The status should not be specified on enrollment.\nThe response will contain a status of PENDING_CHANGE. An event showing the status change to ACTIVE will be generated when the enrollment is complete.\n",
  })

export type AccountCashInterestPost = z.infer<typeof AccountCashInterestPostSchema>

export const AccountConfigurationsSchema = z
  .object({
    disable_overnight_trading: z
      .boolean()
      .meta({ description: 'If true, overnight trading is disabled.' })
      .exactOptional(),
    fractional_trading: z
      .boolean()
      .meta({ description: 'If true, account is able to participate in fractional trading' })
      .exactOptional(),
    max_margin_multiplier: z
      .string()
      .meta({
        description:
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
      })
      .exactOptional(),
    max_options_trading_level: z
      .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description:
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      })
      .exactOptional(),
    no_shorting: z
      .boolean()
      .meta({ description: 'If true, account becomes long-only mode.' })
      .exactOptional(),
    ptp_no_exception_entry: z
      .boolean()
      .meta({
        description:
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
      })
      .exactOptional(),
    suspend_trade: z
      .boolean()
      .meta({ description: 'If true, new orders are blocked.' })
      .exactOptional(),
    trade_confirm_email: z
      .enum(['all', 'none'])
      .meta({ description: 'all or none. If none, emails for order fills are not sent.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents additional configuration settings for an account' })

export type AccountConfigurations = z.infer<typeof AccountConfigurationsSchema>

export const AccountSubTypeSchema = z
  .enum(['traditional', 'roth'])
  .meta({
    description: 'IRA Account only\n\nPossible values are:\n\n- traditional\n- roth',
    examples: ['traditional'],
  })

export type AccountSubType = z.infer<typeof AccountSubTypeSchema>

export const AccountCreationTypeSchema = z
  .enum(['trading', 'custodial', 'donor_advised', 'ira'])
  .meta({ description: 'The account type to create.', examples: ['trading'] })

export type AccountCreationType = z.infer<typeof AccountCreationTypeSchema>

export const BeneficiarySchema = z
  .object({
    date_of_birth: z.iso
      .date()
      .meta({
        description: 'Date of birth in YYYY-MM-DD format. It cannot be in the future.',
        examples: ['1970-01-01'],
      }),
    family_name: z
      .string()
      .min(1)
      .meta({ description: 'Beneficiary family name.', examples: ['Doe'] }),
    given_name: z
      .string()
      .min(1)
      .meta({ description: 'Beneficiary given name.', examples: ['Jane'] }),
    middle_name: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Beneficiary middle name. Omit this field or send null when the beneficiary has no middle name. An empty string is rejected. Account responses always include the field and use null when it is unset.\n',
        examples: ['P'],
      })
      .exactOptional(),
    relationship: z
      .enum(['spouse', 'other'])
      .meta({
        description: 'Relationship of the beneficiary to the account holder.',
        examples: ['spouse'],
      }),
    share_pct: z
      .string()
      .meta({
        description:
          'Share of the account allocated to this beneficiary, as a decimal string. The value must be greater than 0 and at most 100, with at most two decimal places.\n',
        examples: ['100'],
      }),
    tax_id: z
      .string()
      .min(1)
      .meta({
        description:
          'Beneficiary tax identifier. Create and update requests require a USA SSN. Account responses always return the masked value `xxx-xx-xxxx`.\n',
        examples: ['xxx-xx-xxxx'],
      }),
    tax_id_type: z
      .literal('USA_SSN')
      .meta({ description: 'Tax identifier type.', examples: ['USA_SSN'] }),
    type: z
      .enum(['primary', 'contingent'])
      .meta({
        description:
          'Whether this beneficiary is primary or contingent. An account with beneficiaries needs at least one primary beneficiary. The `share_pct` values of all primary beneficiaries must add up to 100, and the `share_pct` values of all contingent beneficiaries, if any, must also add up to 100.\n',
        examples: ['primary'],
      }),
  })
  .meta({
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
  })

export type Beneficiary = z.infer<typeof BeneficiarySchema>

export const W8benDocumentSchema = z
  .object({
    additional_conditions: z
      .string()
      .meta({ description: 'Any additional conditions to specify' })
      .exactOptional(),
    country_citizen: z
      .string()
      .meta({ description: 'The country that the applicant is a citizen of' }),
    date: z.iso.date().meta({ description: 'date signed' }),
    date_of_birth: z.iso.date().meta({ description: 'date of birth of applicant' }),
    foreign_tax_id: z
      .string()
      .meta({ description: "Applicant's tax id in their home country" })
      .exactOptional(),
    ftin_not_required: z
      .boolean()
      .meta({ description: 'Required if foreign_tax_id and tax_id_ssn are empty.' })
      .exactOptional(),
    full_name: z.string().meta({ description: 'Full name of applicant' }),
    income_type: z.string().meta({ description: 'Income type of applicant' }).exactOptional(),
    ip_address: z.string().meta({ description: 'IP address of applicant when signed' }),
    mailing_address_city_state: z
      .string()
      .meta({ description: 'Mailing city/state of applicant' })
      .exactOptional(),
    mailing_address_country: z
      .string()
      .meta({ description: 'Mailing country for applicant' })
      .exactOptional(),
    mailing_address_street: z
      .string()
      .meta({ description: 'Mailing street address for applicant' })
      .exactOptional(),
    paragraph_number: z.string().exactOptional(),
    percent_rate_withholding: z.int().exactOptional(),
    permanent_address_city_state: z
      .string()
      .meta({ description: 'Permanent city/state of applicant' }),
    permanent_address_country: z
      .string()
      .meta({ description: 'Permanent country of residence of applicant' }),
    permanent_address_street: z
      .string()
      .meta({ description: 'Permanent street address of applicant' }),
    reference_number: z.string().exactOptional(),
    residency: z
      .string()
      .meta({ description: 'Country of residency of applicant' })
      .exactOptional(),
    revision: z.string().meta({ description: 'Revision of the W8BEN form' }),
    signer_full_name: z.string().meta({ description: 'Full name of signing user' }),
    tax_id_ssn: z.string().meta({ description: 'TaxID/SSN of applicant' }).exactOptional(),
    timestamp: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: 'Timestamp when form data was gathered' }),
  })
  .meta({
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
  })

export type W8benDocument = z.infer<typeof W8benDocumentSchema>

export const OwnerDocumentUploadRequestSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'The base64 string encoding of the document contents. This property is required unless content_data is provided.',
        examples: ['/9j/Cg=='],
      }),
    content_data: W8benDocumentSchema.exactOptional(),
    document_sub_type: z
      .string()
      .meta({
        description: 'The specific type of document, e.g. passport. This is a free-form property.',
        examples: ['passport'],
      })
      .exactOptional(),
    document_type: OwnerDocumentTypeSchema,
    mime_type: z
      .enum(['application/pdf', 'image/png', 'image/jpeg', 'application/json'])
      .meta({
        description:
          'This field is required if content is specified. ENUM: application/pdf, image/png, or image/jpeg. If document_type is w8ben then application/json is also accepted',
        examples: ['image/jpeg'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The request to upload a document for an owner of the account',
    examples: [
      {
        content: '/9j/Cg==',
        document_sub_type: 'passport',
        document_type: 'identity_verification',
        mime_type: 'image/jpeg',
      },
    ],
  })

export type OwnerDocumentUploadRequest = z.infer<typeof OwnerDocumentUploadRequestSchema>

export const AccountDRIPRequestSchema = z
  .object({
    equities_dividend_reinvestments: z
      .boolean()
      .meta({
        description:
          'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting. Omit `drip` to keep the current setting.\n\nTo turn DRIP on, the account must have a signed customer agreement at the revision that Alpaca requires. The agreement can already be on the account, or you can send it in `agreements` in the same request. Otherwise the request fails with HTTP 422, and the error message names the required revision.\n\nDRIP enrollment must be available in the environment. While it is not, a request that turns DRIP on is accepted with HTTP 200 and does not enroll the account. The agreement is not checked, and the response has no `drip` object unless the account was enrolled before.\n\nDRIP is not available for `donor_advised`, `trust`, `omnibus_sub`, and `omnibus_non_disclosed` accounts. A request that turns DRIP on for one of these accounts fails with HTTP 422, even while DRIP enrollment is unavailable. A request that turns DRIP off is accepted.\n",
    examples: [{ equities_dividend_reinvestments: true }],
  })

export type AccountDRIPRequest = z.infer<typeof AccountDRIPRequestSchema>

export const AccountFPSLItemPostSchema = z.object({
  tier_id: z
    .uuid()
    .meta({
      description: 'The id of the FPSL tier for this market',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
})

export type AccountFPSLItemPost = z.infer<typeof AccountFPSLItemPostSchema>

export const AccountFPSLPostSchema = z
  .object({ US: AccountFPSLItemPostSchema.exactOptional() })
  .meta({
    description:
      "The account's Fully Paid Securities Lending (FPSL) configuration.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nCurrently only the US market is supported.\n",
  })

export type AccountFPSLPost = z.infer<typeof AccountFPSLPostSchema>

export const CustodialAccountMinorIdentitySchema = z
  .object({
    country_of_birth: z.string().exactOptional(),
    country_of_citizenship: z.string().exactOptional(),
    country_of_tax_residence: z.string(),
    date_of_birth: z.iso.date(),
    email: z.email(),
    family_name: z.string(),
    given_name: z.string(),
    state: z.string(),
    tax_id: z.string().exactOptional(),
    tax_id_type: TaxIdTypeSchema,
  })
  .meta({
    description:
      'Represents Identity information for a minor that an account of type "custodial" is for',
  })

export type CustodialAccountMinorIdentity = z.infer<typeof CustodialAccountMinorIdentitySchema>

export const AccountCreationRequestSchema = z
  .object({
    account_sub_type: AccountSubTypeSchema.meta({
      description: 'The account subtype. Required for IRA accounts.',
      examples: ['traditional'],
    }).exactOptional(),
    account_type: AccountCreationTypeSchema.default('trading')
      .meta({ description: 'The account type. Defaults to `trading` when omitted.' })
      .exactOptional(),
    agreements: z
      .array(AgreementSchema)
      .meta({
        description:
          'Agreements submitted for the account or holder. Required agreement types depend on account type, enabled assets, existing holder agreements, and correspondent configuration. The server validates required coverage.',
      })
      .exactOptional(),
    allow_instant_ach: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Determines whether the account will be enabled for Instant ACH by the partner. Defaults to false if not provided.',
      })
      .exactOptional(),
    beneficiaries: z
      .array(BeneficiarySchema)
      .meta({ description: 'IRA Account only. A user can submit max 6 beneficiaries.' })
      .exactOptional(),
    cash_interest: AccountCashInterestPostSchema.exactOptional(),
    contact: ContactSchema.exactOptional(),
    disclosures: DisclosuresSchema.exactOptional(),
    documents: z.array(OwnerDocumentUploadRequestSchema).exactOptional(),
    drip: AccountDRIPRequestSchema.exactOptional(),
    enabled_assets: z
      .array(EnabledAssetClassSchema)
      .meta({
        description:
          'Will default to `us_equity`. Alpaca has the ability to update the default value upon request.',
      })
      .exactOptional(),
    entity_id: z
      .uuid()
      .meta({
        description:
          'UUID of an existing legal entity used as the holder of a donor-advised account. Required for donor-advised accounts.',
      })
      .exactOptional(),
    fpsl: AccountFPSLPostSchema.exactOptional(),
    identity: IdentitySchema.exactOptional(),
    investment_objective: z
      .enum([
        'generate_income',
        'preserve_wealth',
        'market_speculation',
        'growth',
        'balance_preserve_wealth_with_growth',
      ])
      .meta({
        description:
          "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
      })
      .exactOptional(),
    investment_time_horizon: z
      .enum([
        'less_than_1_year',
        '1_to_2_years',
        '3_to_5_years',
        '6_to_10_years',
        'more_than_10_years',
      ])
      .meta({
        description:
          'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
      })
      .exactOptional(),
    liquidity_needs: z
      .enum(['very_important', 'important', 'somewhat_important', 'does_not_matter'])
      .meta({
        description:
          "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
      })
      .exactOptional(),
    minor_identity: CustodialAccountMinorIdentitySchema.meta({
      description: 'Identity information for the minor. Required for custodial accounts.',
    }).exactOptional(),
    primary_account_holder_id: z
      .uuid()
      .meta({
        description:
          'UUID of an existing party to use as the primary account holder. Among the documented account types, existing holders are supported for trading and IRA accounts.\n\nWhen provided, omit inline holder fields such as `contact`, `identity`, `disclosures`, and `minor_identity`. The server validates the referenced party, account-type compatibility, eligibility, and required agreements.\n',
      })
      .exactOptional(),
    risk_tolerance: z
      .enum(['conservative', 'moderate', 'significant_risk'])
      .meta({
        description:
          "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
      })
      .exactOptional(),
    trading_configurations: AccountConfigurationsSchema.exactOptional(),
    trusted_contact: TrustedContactSchema.exactOptional(),
  })
  .meta({
    description:
      'Fields accepted when creating an account. Requirements vary by account type, enabled assets, existing holder agreements, and correspondent configuration. The server enforces conditional requirements that are not represented statically in this schema.\n\nAccount-specific requirements:\n- Trading accounts require inline `identity` plus `contact`, or an existing holder through `primary_account_holder_id`. Individual US equity accounts created with inline identity also require `disclosures`.\n- Custodial accounts require `identity` and `minor_identity`. US equity accounts also require `disclosures`.\n- IRA accounts require `account_sub_type`, US equity, and either inline `identity` or an existing holder through `primary_account_holder_id`; they do not support crypto. IRA accounts created with inline identity also require `disclosures`.\n- Donor-advised accounts require `entity_id`.\n',
  })

export type AccountCreationRequest = z.infer<typeof AccountCreationRequestSchema>

export const AccountDocumentTypeSchema = z
  .enum([
    'account_application',
    'account_statement',
    'crypto_account_statement',
    'options_application',
    'tax_statement',
    'trade_confirmation_json',
    'trade_confirmation',
  ])
  .meta({ description: 'The type of the account document\n', examples: ['account_application'] })

export type AccountDocumentType = z.infer<typeof AccountDocumentTypeSchema>

export const AccountDocumentSchema = z
  .object({
    date: z.iso.date(),
    id: z.uuid(),
    name: z.string().exactOptional(),
    sub_type: z
      .string()
      .meta({ description: 'The sub-type of the document. This is a free-form property.' })
      .exactOptional(),
    type: AccountDocumentTypeSchema,
  })
  .meta({
    description: 'A document associated with an account',
    examples: [
      {
        date: '2019-09-30',
        id: '0d18ae51-3c94-4511-b209-101e1666416b',
        sub_type: '1099-Comp',
        type: 'account_statement',
      },
    ],
  })

export type AccountDocument = z.infer<typeof AccountDocumentSchema>

export const CustodialAccountTypeSchema = z
  .enum(['UTMA', 'UGMA'])
  .meta({
    description:
      'Represents the type of custodial account based on the state where the beneficiary resides.\nThis value is returned only when the `country_of_tax_residence` is `USA`. For other countries, this property is not included in the response.\n\n**Possible Return Values**\n\n`UTMA` - Indicates that the custodial account is governed by the Uniform Transfers to Minors Act.\n`UGMA` - Indicates that the custodial account is governed by the Uniform Gifts to Minors Act.',
  })

export type CustodialAccountType = z.infer<typeof CustodialAccountTypeSchema>

export const KYCResultTypeSchema = z
  .string()
  .meta({
    description:
      'A KYC reason identifier used as a property name in `KYCResultTypeSet`. The set is extensible, so integrations must tolerate and preserve unrecognized values.',
    examples: ['IDENTITY_VERIFICATION', 'compromised_document'],
  })

export type KYCResultType = z.infer<typeof KYCResultTypeSchema>

export const KYCResultTypeSetSchema = z
  .record(z.string(), z.object({}))
  .nullable()
  .meta({
    description:
      'A nullable set of KYC reason identifiers represented as property names with empty object values. See `KYCResults` for documented identifiers and interpretation guidance.',
    examples: [null, {}, { IDENTITY_VERIFICATION: {}, WATCHLIST_HIT: {} }],
  })

export type KYCResultTypeSet = z.infer<typeof KYCResultTypeSetSchema>

export const KYCResultsSchema = z
  .object({
    accept: KYCResultTypeSetSchema.exactOptional(),
    additional_information: z
      .string()
      .meta({ description: 'Used to display a custom message.' })
      .exactOptional(),
    indeterminate: KYCResultTypeSetSchema.exactOptional(),
    reject: KYCResultTypeSetSchema.exactOptional(),
    summary: z
      .enum(['pass', 'fail'])
      .meta({
        description:
          'Either `pass` or `fail`. Used to indicate if KYC has completed and passed or not. This field is used for internal purposes only.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      "Holds information about the result of KYC.\n\n`accept`, `indeterminate`, and `reject` are nullable sets represented as objects. Each property name is a KYC reason identifier, and every property value is always an empty object (`{}`) carrying no nested data. For example:\n\n```json\n{\n  \"IDENTITY_VERIFICATION\": {},\n  \"WATCHLIST_HIT\": {}\n}\n```\n\nInterpret each reason together with its enclosing result category and `additional_information`.\n\nDocumented reason identifiers:\n- `IDENTITY_VERIFICATION`: A government-issued identity document is required to verify the account owner's identity.\n- `TAX_IDENTIFICATION`: A tax identification document is required to verify the account owner's tax identification number.\n- `ADDRESS_VERIFICATION`: Additional documentation, such as a government-issued ID or statement, may be required to verify the account owner's residential address.\n- `DATE_OF_BIRTH`: A government-issued identity document is required to verify the account owner's date of birth.\n- `SELFIE_VERIFICATION`: A live selfie of the account owner is required to verify identity.\n- `PEP`: The account owner disclosed politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP`: The account owner disclosed that an immediate family member is politically exposed, and additional information may be required.\n- `CONTROL_PERSON`: Additional company information may be required because the account owner disclosed a control position.\n- `AFFILIATED`: Additional firm information may be required because the account owner disclosed an affiliation with FINRA or an exchange.\n- `VISA_TYPE_OTHER`: The account owner's visa type and expiration date may be required because the submitted visa type was \"other.\"\n- `W8BEN_CORRECTION`: A new W-8BEN with corrected identifying information is required.\n- `COUNTRY_NOT_SUPPORTED`: The account owner's country of tax residence or legal residence is not supported for this account.\n- `WATCHLIST_HIT`: Watchlist screening returned a result that requires further review; no action is needed from the account owner unless separately requested.\n- `OTHER`: See `additional_information` for a custom message describing what is required from the account owner.\n- `OTHER_PARTNER`: See `additional_information` for a custom message intended for the Broker API partner.\n- `CITIZENSHIP_COUNTRY_NOT_SUPPORTED`: The account owner's country of citizenship is not supported for this account.\n- `DIFFERING_COUNTRY`: A submitted identity document was issued by a country different from the account owner's country of tax residence.\n- `WL_PEP_SCREENING`: Watchlist screening returned a result related to possible political exposure.\n- `WL_LEGAL_REGULATORY_WARNING`: Watchlist screening returned a legal or regulatory warning result.\n- `UNDER_MINIMUM_AGE`: The account owner does not meet the minimum age requirement for this account.\n- `PEP_FOREIGN`: The account owner disclosed foreign politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP_FOREIGN`: The account owner disclosed that an immediate family member has foreign politically exposed person status, and additional information may be required.\n- `DISCRETIONARY`: The account is designated for discretionary trading by a registered investment adviser and requires review.\n- `HIO`: Additional information and a declaration form may be required because the account owner disclosed being the head of an international organization.\n- `INTERNAL_CHECK`: A non-specific account-opening check contributed to the KYC outcome; no more specific reason is available.\n- `compromised_document`: The identity document check indicated that the document may be compromised.\n- `data_comparison`: Data extracted from the identity document did not pass comparison checks and requires review.\n- `image_integrity`: A document or selfie image did not pass image-integrity checks and requires review.\n\nThe set of reason identifiers is extensible, so integrations must tolerate and preserve unrecognized values.\n",
  })

export type KYCResults = z.infer<typeof KYCResultsSchema>

export const AccountExtendedSchema = z
  .object({
    account_name: z.string().exactOptional(),
    account_number: z.string().nullable(),
    account_sub_type: AccountSubTypeSchema.exactOptional(),
    account_type: AccountTypeSchema,
    agreements: z.array(AgreementSchema).exactOptional(),
    allow_instant_ach: z
      .boolean()
      .meta({
        description: 'Determines whether the account is enabled for Instant ACH by the partner.',
      })
      .exactOptional(),
    beneficiaries: z.array(BeneficiarySchema).exactOptional(),
    cash_interest: AccountCashInterestResponseSchema.exactOptional(),
    contact: ContactSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    crypto_status: AccountStatusSchema.exactOptional(),
    currency: CurrencySchema,
    custodial_account_type: CustodialAccountTypeSchema.exactOptional(),
    disclosures: DisclosuresSchema.exactOptional(),
    documents: z
      .array(OwnerDocumentSchema)
      .meta({ description: 'The documents associated with the primary owner of the account' })
      .exactOptional(),
    drip: AccountDRIPResponseSchema.exactOptional(),
    enabled_assets: z.array(EnabledAssetClassSchema).exactOptional(),
    fpsl: AccountFPSLResponseSchema.exactOptional(),
    id: z.uuid(),
    identity: IdentitySchema.exactOptional(),
    instant_ach_blocked: z
      .boolean()
      .meta({
        description:
          'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
      })
      .exactOptional(),
    investment_objective: z
      .enum([
        'generate_income',
        'preserve_wealth',
        'market_speculation',
        'growth',
        'balance_preserve_wealth_with_growth',
      ])
      .meta({
        description:
          "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
      })
      .exactOptional(),
    investment_time_horizon: z
      .enum([
        'less_than_1_year',
        '1_to_2_years',
        '3_to_5_years',
        '6_to_10_years',
        'more_than_10_years',
      ])
      .meta({
        description:
          'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
      })
      .exactOptional(),
    kyc_results: KYCResultsSchema.exactOptional(),
    last_equity: z.string(),
    liquidity_needs: z
      .enum(['very_important', 'important', 'somewhat_important', 'does_not_matter'])
      .meta({
        description:
          "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
      })
      .exactOptional(),
    minor_identity: CustodialAccountMinorIdentitySchema.exactOptional(),
    primary_account_holder_id: z
      .uuid()
      .nullable()
      .meta({
        description: "UUID of the account's primary holder when available; otherwise `null`.",
      })
      .exactOptional(),
    risk_tolerance: z
      .enum(['conservative', 'moderate', 'significant_risk'])
      .meta({
        description:
          "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
      })
      .exactOptional(),
    status: AccountStatusSchema,
    trading_configurations: AccountConfigurationsSchema.exactOptional(),
    trusted_contact: TrustedContactSchema.exactOptional(),
    usd: z
      .object({
        last_equity: z
          .string()
          .meta({ examples: ['123.45'] })
          .exactOptional(),
      })
      .meta({ description: 'values in USD. This is returned for LCT (non-USD) accounts only.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type AccountExtended = z.infer<typeof AccountExtendedSchema>

export const AccountFPSLEventSchema = z
  .object({
    US: z
      .object({
        status_from: z
          .string()
          .meta({ description: 'The FPSL program status of the account before the change' })
          .exactOptional(),
        status_to: z
          .string()
          .meta({ description: 'The FPSL program status of the account after the change' })
          .exactOptional(),
        tier_from: z
          .string()
          .meta({ description: 'The tier id before the change' })
          .exactOptional(),
        tier_to: z.string().meta({ description: 'The tier id after the change' }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This property is included when the account's FPSL information had changed due to an enrollment, tier change, or unenrollment.\nThe from and to status or tier id will be included in the event, depending on the change.\n",
  })

export type AccountFPSLEvent = z.infer<typeof AccountFPSLEventSchema>

export const AccountFPSLPatchSchema = z
  .object({ US: AccountFPSLItemSchema.exactOptional() })
  .meta({
    description:
      "The account's Fully Paid Securities Lending (FPSL) configuration.\nUse this property to change the account's configuration for the FPSL program.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nTo change the tier, specify the new tier_id. The status should not be specified on tier changes.\nTo unenroll, set the status to INACTIVE.\nTo re-enroll the account, set the status to ACTIVE. You can also specify the tier_id in case you want to change it.\nCurrently only US market is supported.\n",
  })

export type AccountFPSLPatch = z.infer<typeof AccountFPSLPatchSchema>

export const AccountLimitSchema = z.object({
  account_no: z.string(),
  amount_available: z.string(),
  amount_in_use: z.string(),
  amount_limit: z.string(),
})

export type AccountLimit = z.infer<typeof AccountLimitSchema>

export const RestrictToLiquidationReasonsSchema = z
  .object({
    ach_return: z
      .boolean()
      .meta({ description: 'Set when an incoming ACH transfer gets rejected' })
      .exactOptional(),
    position_to_equity_ratio: z
      .boolean()
      .meta({ description: 'Set when the position to equity ration exceeds the maximum limit' })
      .exactOptional(),
    unspecified: z
      .boolean()
      .meta({ description: 'Default value for unknown reason' })
      .exactOptional(),
  })
  .meta({ description: 'Reasons why the liquidation only flag was set' })

export type RestrictToLiquidationReasons = z.infer<typeof RestrictToLiquidationReasonsSchema>

export const AdminConfigurationsEventSchema = z
  .object({
    acct_daily_transfer_limit: z
      .object({
        from: z
          .string()
          .meta({ description: 'Old value of the daily transfer limit' })
          .exactOptional(),
        to: z
          .string()
          .meta({ description: 'New value of the daily transfer limit' })
          .exactOptional(),
      })
      .meta({ description: 'The correspondent level daily transfer limit override was changed' })
      .exactOptional(),
    allow_instant_ach: z
      .boolean()
      .meta({ description: 'If true, the account is allowed to perform instant ACH' })
      .exactOptional(),
    disable_algodash_access: z
      .boolean()
      .meta({ description: 'If true, the account is allowed to access algo dash' })
      .exactOptional(),
    disable_api_key: z
      .boolean()
      .meta({ description: "If true, the account's API key will be disabled" })
      .exactOptional(),
    disable_crypto: z
      .boolean()
      .meta({ description: 'If true, the account is not allowed to trade cryptos' })
      .exactOptional(),
    disable_day_trading: z
      .boolean()
      .meta({
        description:
          'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
      })
      .exactOptional(),
    disable_fractional: z
      .boolean()
      .meta({
        description: 'If true, the account cannot create orders for fractional share positions',
      })
      .exactOptional(),
    disable_shorting: z
      .boolean()
      .meta({ description: 'If true the account is not allowed to create short position orders' })
      .exactOptional(),
    incoming_transfers_blocked: z
      .boolean()
      .meta({ description: 'If true, incoming transfers to this account are rejected' })
      .exactOptional(),
    max_margin_multiplier: z
      .object({
        from: z.string().meta({ description: 'Old value of margin multiplier' }).exactOptional(),
        to: z.string().meta({ description: 'New value of margin multiplier' }).exactOptional(),
      })
      .meta({ description: 'Max margin multiplier was changed by admin to this value' })
      .exactOptional(),
    max_options_trading_level: z
      .object({
        from: z
          .string()
          .meta({ description: 'Old value of max options trading level' })
          .exactOptional(),
        to: z
          .string()
          .meta({ description: 'New value of max options trading level' })
          .exactOptional(),
      })
      .meta({
        description:
          'Max options trading level was changed by admin to this value. It can be 0, 1, 2, or 3.',
      })
      .exactOptional(),
    outgoing_transfers_blocked: z
      .boolean()
      .meta({ description: 'If true, outgoing transfers from this account are rejected' })
      .exactOptional(),
    restrict_to_liquidation_reasons: RestrictToLiquidationReasonsSchema.exactOptional(),
  })
  .meta({
    description:
      'Represents a change to admin configurations, as broadcast over the **events** streaming API. Only fields whose value changed are included; unrelated update events will not include a flag that did not change.\n\nDepending on the type of the Admin Configuration, the sent event will behave differently. For bool flags we are only sending the new value.\n\nFor example, the following payload means that the disable_shorting flag was set to true:\n\n```\n{\n  "disable_shorting": true\n}\n```\n\nFor other data types, we are embedding the old and new values into the payload. For example changing the max_margin_multiplier from 4 to 1 will yield this payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": 4,\n    "to": 1\n  }\n}\n```\n\nIntroducing an override value from the default will yield a null value as `from`. For example restricting the max_margin_multiplier to 1 from default will yield the following payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": null,\n    "to": 1\n  }\n}\n```',
  })

export type AdminConfigurationsEvent = z.infer<typeof AdminConfigurationsEventSchema>

export const OptionsApprovalEventSchema = z
  .object({
    approved_level_from: z
      .int()
      .meta({ description: 'The approved options level before the change' })
      .exactOptional(),
    approved_level_to: z
      .int()
      .meta({ description: 'The approved options level after the change' })
      .exactOptional(),
  })
  .meta({
    description: "This property is included when the account's approved options level changes.\n",
  })

export type OptionsApprovalEvent = z.infer<typeof OptionsApprovalEventSchema>

export const AccountStatusEventSchema = z
  .object({
    account_blocked: z
      .boolean()
      .meta({ description: 'If true the account was blocked, if false, the account got unblocked' })
      .exactOptional(),
    account_id: z
      .string()
      .min(1)
      .meta({ description: 'The unique identifier of the account that was changed' }),
    account_number: z
      .string()
      .min(1)
      .meta({ description: 'The account number of the account that was changed' })
      .exactOptional(),
    admin_configurations: AdminConfigurationsEventSchema.exactOptional(),
    at: z.string().min(1).meta({ description: 'timestamp of event' }),
    cash_interest: AccountCashInterestEventSchema.exactOptional(),
    crypto_status_from: z
      .string()
      .meta({ description: 'account crypto_status changed from' })
      .exactOptional(),
    crypto_status_to: z
      .string()
      .meta({ description: 'account crypto_status changed to' })
      .exactOptional(),
    event_id: z
      .int()
      .meta({
        description:
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
      })
      .exactOptional(),
    event_ulid: z
      .ulid()
      .meta({ description: 'lexically sortable, monotonically increasing character array' }),
    fpsl: AccountFPSLEventSchema.exactOptional(),
    kyc_results: KYCResultsSchema.exactOptional(),
    options: OptionsApprovalEventSchema.exactOptional(),
    reason: z.string().min(1).meta({ deprecated: true }).exactOptional(),
    status_from: z
      .string()
      .meta({ description: 'The account status before the change', examples: ['APPROVED'] })
      .exactOptional(),
    status_to: z
      .string()
      .meta({ description: 'The account status after the change', examples: ['ACTIVE'] })
      .exactOptional(),
    trading_blocked: z
      .boolean()
      .meta({
        description:
          'If true the account cannot trade going forward, if false, the ban has been lifted',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type AccountStatusEvent = z.infer<typeof AccountStatusEventSchema>

export const USDAccountTradingLimitSchema = z.object({
  available: z
    .string()
    .meta({ description: 'The remaining net buying limit that can be used for trading.' })
    .exactOptional(),
  daily_net_limit: z
    .string()
    .meta({
      description:
        'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
    })
    .exactOptional(),
  held: z
    .string()
    .meta({ description: 'The limit that is currently being held for open orders' })
    .exactOptional(),
  used: z
    .string()
    .meta({
      description:
        'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
    })
    .exactOptional(),
})

export type USDAccountTradingLimit = z.infer<typeof USDAccountTradingLimitSchema>

export const AccountTradingLimitSchema = z.object({
  available: z
    .string()
    .meta({ description: 'The remaining net buying limit that can be used for trading.' })
    .exactOptional(),
  daily_net_limit: z
    .string()
    .meta({
      description:
        'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
    })
    .exactOptional(),
  held: z
    .string()
    .meta({ description: 'The limit that is currently being held for open orders' })
    .exactOptional(),
  swap_rate: z
    .string()
    .meta({ description: 'The swap rate is applicable for Local Currency Trading (LCT) accounts' })
    .exactOptional(),
  usd: USDAccountTradingLimitSchema.exactOptional(),
  used: z
    .string()
    .meta({
      description:
        'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
    })
    .exactOptional(),
})

export type AccountTradingLimit = z.infer<typeof AccountTradingLimitSchema>

export const AccountUpdateRequestSchema = z
  .object({
    agreements: z
      .array(AgreementSchema)
      .meta({
        description:
          'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
      })
      .exactOptional(),
    allow_instant_ach: z
      .boolean()
      .meta({
        description:
          'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
      })
      .exactOptional(),
    beneficiaries: z.array(BeneficiarySchema).exactOptional(),
    cash_interest: AccountCashInterestPatchSchema.exactOptional(),
    contact: ContactSchema.exactOptional(),
    disclosures: DisclosuresSchema.exactOptional(),
    drip: AccountDRIPRequestSchema.exactOptional(),
    enabled_assets: z
      .array(EnabledAssetClassSchema)
      .meta({
        description:
          'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
      })
      .exactOptional(),
    fpsl: AccountFPSLPatchSchema.exactOptional(),
    identity: IdentitySchema.exactOptional(),
    primary_account_holder_id: z
      .uuid()
      .meta({
        description:
          'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
      })
      .exactOptional(),
    trusted_contact: TrustedContactSchema.exactOptional(),
  })
  .meta({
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
  })

export type AccountUpdateRequest = z.infer<typeof AccountUpdateRequestSchema>

export const ActivityTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits `ECJL`, crypto-deposit `JNLC`, and `SWP`.\n\n`TRANS` and `MISC` are filter aliases. They are not returned as `activity_type`.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type `FILL`.\n\n- **FILL**\n  Order Fills (Partial/Full)\n- **ACATC**\n  ACATS IN/OUT (Cash)\n- **ACATS**\n  ACATS IN/OUT (Securities)\n- **ALLOC**\n  Allocation\n- **CFEE**\n  Crypto fee\n- **CGD**\n  Capital Gains Distribution\n- **CIL**\n  Cash in Lieu of Stock\n- **CORR**\n  Correction\n- **CSD**\n  Cash deposit (+), including returned withdrawals\n- **CSR**\n  Cash receipt (-)\n- **CSW**\n  Cash withdrawal (-), including returned deposits\n- **DIV**\n  Dividend\n- **DIVCGL**\n  Dividend (Capital Gains Long Term)\n- **DIVCGS**\n  Dividend (Capital Gains Short Term)\n- **DIVFEE**\n  Dividend fee\n- **DIVFT**\n  Dividend adjusted (Foreign Tax Withheld)\n- **DIVNRA**\n  Dividend Adjusted (NRA Withheld)\n- **DIVROC**\n  Dividend Return of Capital\n- **DIVTW**\n  Dividend adjusted (Tefra Withheld)\n- **DIVTXEX**\n  Dividend (Tax Exempt)\n- **DIVWH**\n  Dividend withholding\n- **DTCS**\n  DTC security settlement\n- **DVF**\n  DVP flip\n- **ECEXP**\n  Event contract expiration\n- **EXTRD**\n  External trade\n- **FEE**\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n- **FIMAT**\n  Fixed income maturity\n- **FXCNV**\n  FX conversion\n- **FXTRD**\n  FX trade\n- **INT**\n  Interest (Credit/Margin)\n- **INTNRA**\n  Interest adjusted (NRA Withheld)\n- **INTTW**\n  Interest adjusted (Tefra Withheld)\n- **INVPNL**\n  Inventory profit and loss\n- **JNL**\n  Journal entry\n- **JNLC**\n  Journal Entry (Cash)\n- **JNLS**\n  Journal Entry (Stock)\n- **MA**\n  Merger/Acquisition\n- **MEM**\n  Memopost\n- **NC**\n  Name change\n- **OPASN**\n   Option Assignment\n- **OPCA**\n  Option Corporate Action\n- **OPCSH**\n   Option cash deliverable for non-standard contracts\n- **OPEXC**\n  Option Exercise\n- **OPEXP**\n  Option Expiration\n- **OPTRD**\n  Option Trade\n- **PTC**\n  Pass Thru Change\n- **PTR**\n  Pass Thru Rebate\n- **REO**\n  Reorganization\n- **REORG**\n  Worthless removal CA\n- **SC**\n  Symbol change\n- **SEG**\n  Segregation\n- **SPIN**\n  Stock Spinoff\n- **SPLIT**\n  Stock Split\n- **SSO**\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n- **SSP**\n  Former stock split code. Current splits use `SPLIT`.\n- **SUB**\n  Subscription\n- **VOF**\n  Voluntary Offering (tender, warrant, rights, or exchange offers)\n- **WH**\n  Withholding\n- **FOPT**\n  Free of Payment Transfers\n- **OCT**\n  On Chain Transactions (blockchain deposits/withdrawals)',
  })

export type ActivityType = z.infer<typeof ActivityTypeSchema>

export const OrderStatusSchema = z
  .enum([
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
  ])
  .meta({ examples: ['filled'] })

export type OrderStatus = z.infer<typeof OrderStatusSchema>

export const TradeActivitySideSchema = z
  .enum(['buy', 'sell', 'sell_short'])
  .meta({
    description:
      'Side of the fill on a trade activity. Includes `sell_short` when the fill short-sells. Distinct from `OrderSide`, which is only `buy` / `sell` for order requests and responses.',
    examples: ['buy'],
  })

export type TradeActivitySide = z.infer<typeof TradeActivitySideSchema>

export const TradeActivitySchema = z.object({
  cum_qty: z
    .string()
    .meta({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      examples: ['0.9723'],
    })
    .exactOptional(),
  leaves_qty: z
    .string()
    .meta({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      examples: ['0.5123'],
    })
    .exactOptional(),
  order_id: z
    .uuid()
    .meta({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
    })
    .exactOptional(),
  order_status: OrderStatusSchema.exactOptional(),
  price: z
    .string()
    .meta({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      examples: ['3.1415'],
    })
    .exactOptional(),
  qty: z
    .string()
    .meta({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      examples: ['0.38921'],
    })
    .exactOptional(),
  side: TradeActivitySideSchema.exactOptional(),
  symbol: z
    .string()
    .meta({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      examples: ['AAPL'],
    })
    .exactOptional(),
  transaction_time: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      examples: ['2021-05-10T14:01:04.650275Z'],
    })
    .exactOptional(),
  type: z
    .enum(['fill', 'partial_fill'])
    .meta({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      examples: ['fill'],
    })
    .exactOptional(),
})

export type TradeActivity = z.infer<typeof TradeActivitySchema>

export const ActivitySubTypeSchema = z
  .string()
  .meta({
    description:
      'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types:\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (one cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
  })

export type ActivitySubType = z.infer<typeof ActivitySubTypeSchema>

export const NonTradeActivitySchema = z.object({
  activity_sub_type: ActivitySubTypeSchema.exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      examples: ['2021-05-10T14:01:04.650275Z'],
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'Currency denomination of the activity. USD by default.' })
    .exactOptional(),
  cusip: z
    .string()
    .meta({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      examples: ['037833100'],
    })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      examples: ['2021-05-21'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      examples: ['Example description'],
    })
    .exactOptional(),
  group_id: z
    .uuid()
    .meta({
      description: 'ID used to link activities who share a sibling relationship',
      examples: ['13d96cf3-1cbe-4632-b2f2-86a9df5a3b9d'],
    })
    .exactOptional(),
  net_amount: z
    .string()
    .meta({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      examples: ['1234'],
    })
    .exactOptional(),
  per_share_amount: z
    .string()
    .meta({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      examples: ['0.38921'],
    })
    .exactOptional(),
  qty: z
    .string()
    .meta({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      examples: ['0.38921'],
    })
    .exactOptional(),
  status: z
    .enum(['executed', 'correct', 'canceled'])
    .meta({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      examples: ['executed'],
    })
    .exactOptional(),
  symbol: z
    .string()
    .meta({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      examples: ['AAPL'],
    })
    .exactOptional(),
  transfer_id: z
    .uuid()
    .meta({
      description:
        'The transfer ID of the associated deposit or withdrawal. Populated for `OCT` (On Chain Transactions) activities.',
      examples: ['bacddbc5-1a45-4a54-8f6d-c3f2f9d2e2a1'],
    })
    .exactOptional(),
})

export type NonTradeActivity = z.infer<typeof NonTradeActivitySchema>

export const ActivitySchema = z
  .intersection(
    z.object({
      account_id: z
        .uuid()
        .meta({ examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] })
        .exactOptional(),
      activity_type: ActivityTypeSchema.exactOptional(),
      id: z
        .string()
        .meta({ examples: ['20220208125959696::88b5f678-fef5-447b-af15-f21e367e6d8c'] })
        .exactOptional(),
    }),
    z.xor([TradeActivitySchema, NonTradeActivitySchema]),
  )
  .meta({ description: 'Base for activity types' })

export type Activity = z.infer<typeof ActivitySchema>

export const ActivityEventV2AssetSchema = z
  .object({
    cusip: z
      .string()
      .meta({
        description: 'CUSIP. Only present for US assets when permitted by licensing.',
        examples: ['037833100'],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description:
          'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
        examples: ['790f3f26-4e7c-4f46-93f4-0425a28873da'],
      })
      .exactOptional(),
    isin: z
      .string()
      .meta({
        description:
          'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
        examples: ['US0378331005'],
      })
      .exactOptional(),
    symbol: z
      .string()
      .meta({ description: 'Symbol. For options, the contract symbol.', examples: ['AAPL'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
    examples: [
      { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
      { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
    ],
  })

export type ActivityEventV2Asset = z.infer<typeof ActivityEventV2AssetSchema>

export const ActivityEventV2CommonFieldsSchema = z
  .object({
    account_id: z.uuid().meta({ description: 'Account UUID' }),
    activity_subtype: z
      .string()
      .meta({ description: 'Sub category for activity type, if any' })
      .exactOptional(),
    activity_type: z
      .string()
      .meta({
        description:
          'The type of the activity, which can be trade or any of the non trade activities',
      }),
    asset: ActivityEventV2AssetSchema.exactOptional(),
    at: z.iso.datetime({ offset: true }).min(1).meta({ description: 'Timestamp of event' }),
    currency: z.string().meta({ description: 'Currency code in ISO format' }),
    event_id: z
      .ulid()
      .meta({ description: 'Lexically sortable, monotonically increasing character string' }),
    executed_at: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({ description: 'Execution time for the activity event' }),
    net_amount: z
      .string()
      .meta({
        description: 'The net amount of money (positive or negative) associated with the activity',
      })
      .exactOptional(),
    previous_id: z
      .uuid()
      .meta({
        description:
          'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
      })
      .exactOptional(),
    price: z
      .string()
      .meta({ description: 'The price of the security involved with the activity' })
      .exactOptional(),
    qty: z
      .string()
      .meta({ description: 'The quantity of the security involved with the activity' })
      .exactOptional(),
    ref_id: z
      .uuid()
      .meta({
        description:
          'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
      }),
    settle_date: z.iso.date().min(1).meta({ description: 'Date when the activity settled' }),
    status: z.string().meta({ description: 'Status of the activity' }),
    swap_fee_bps: z
      .string()
      .meta({
        description:
          'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
      })
      .exactOptional(),
    swap_rate: z
      .string()
      .meta({
        description:
          'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the common fields for all Activity V2 Events' })

export type ActivityEventV2CommonFields = z.infer<typeof ActivityEventV2CommonFieldsSchema>

export const ActivityV2DetailTRDSchema = z
  .object({
    asset_id: z
      .uuid()
      .meta({ description: 'Asset ID (For options this represents the option contract ID)' }),
    client_order_id: z
      .string()
      .meta({ description: 'Order ID provided by the customer' })
      .exactOptional(),
    commission: z
      .string()
      .meta({ description: 'Commission to collect from the account holder' })
      .exactOptional(),
    cum_qty: z.string().meta({ description: 'Total filled quantity on the order' }),
    cusip: z
      .string()
      .meta({ description: 'CUSIP of the security involved with the activity' })
      .exactOptional(),
    execution_type: z
      .enum(['fill', 'partial_fill', 'trade_correct', 'trade_bust'])
      .meta({ description: 'The execution type' }),
    leaves_qty: z
      .string()
      .meta({
        description: 'Unfilled quantity on the order, when order is filled value could be 0',
      }),
    order_id: z.uuid().meta({ description: 'Order ID generated by Alpaca' }),
    order_status: z.string().meta({ description: 'Identifies the current status of the order' }),
    settlement_currency: z
      .string()
      .meta({ description: 'Settlement currency of the order. Omitted when the order has none.' })
      .exactOptional(),
    side: z
      .enum(['buy', 'sell'])
      .meta({ description: 'Represents what side of the transaction an order was on' }),
    symbol: z
      .string()
      .meta({ description: 'The symbol of the security involved with the activity' }),
  })
  .meta({ description: 'Activity details for a fill or partial_fill event' })

export type ActivityV2DetailTRD = z.infer<typeof ActivityV2DetailTRDSchema>

export const CommonCaActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  z.object({
    ca_id: z
      .uuid()
      .meta({ description: 'The unique identifier for this corporate action' })
      .exactOptional(),
    position_date: z.iso
      .date()
      .min(1)
      .meta({ description: 'The position_date for this corporate action' }),
    reorg_id: z
      .string()
      .meta({
        description: 'The reorg identifier, if present in the source corporate action definition',
      })
      .exactOptional(),
  }),
)

export type CommonCaActivityV2 = z.infer<typeof CommonCaActivityV2Schema>

export const DIVSPDActivityV2Schema = z
  .intersection(
    CommonCaActivityV2Schema,
    z.object({
      cash_payout: z.string().meta({ description: 'Total cash amount paid' }),
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      due_bill_off_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When due bills stop applying for this event' })
        .exactOptional(),
      due_bill_on_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When due bills begin to apply for this event' })
        .exactOptional(),
      entitled_qty: z
        .string()
        .meta({ description: 'Quantity of shares entitled to receive cash in lieu' }),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      foreign: z
        .enum(['true', 'false'])
        .meta({
          description:
            'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
          examples: ['false'],
        }),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the security involved with the activity' })
        .exactOptional(),
      payable_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The payable_date for this corporate action' })
        .exactOptional(),
      rate: z.string().meta({ description: 'Cash payout per share' }),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      special: z
        .enum(['true', 'false'])
        .meta({
          description:
            'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
          examples: ['false'],
        }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Substitute payment in lieu of dividend' })

export type DIVSPDActivityV2 = z.infer<typeof DIVSPDActivityV2Schema>

export const CommonCDIVActivityV2Schema = z.object({
  cusip: z.string().meta({ description: 'The CUSIP of the security involved with the activity' }),
  due_bill_off_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'When due bills stop applying for this event' })
    .exactOptional(),
  due_bill_on_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'When due bills begin to apply for this event' })
    .exactOptional(),
  ex_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The ex_date for this corporate action' })
    .exactOptional(),
  foreign: z
    .enum(['true', 'false'])
    .meta({
      description:
        'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      examples: ['false'],
    }),
  isin: z
    .string()
    .meta({ description: 'The ISIN of the security involved with the activity' })
    .exactOptional(),
  payable_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The payable_date for this corporate action' })
    .exactOptional(),
  rate: z.string().meta({ description: 'Dividend rate per share' }),
  record_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The record_date for this corporate action' })
    .exactOptional(),
  special: z
    .enum(['true', 'false'])
    .meta({
      description:
        'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      examples: ['false'],
    }),
  symbol: z.string().meta({ description: 'The symbol of the security involved with the activity' }),
})

export type CommonCDIVActivityV2 = z.infer<typeof CommonCDIVActivityV2Schema>

export const CDIVActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonCDIVActivityV2Schema),
    z.object({
      cash_payout: z.string().meta({ description: 'Total cash amount paid' }),
      entitled_qty: z
        .string()
        .meta({
          description: 'Quantity of shares entitled to receive the dividend or return of capital',
        }),
    }),
  )
  .meta({
    description:
      'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
  })

export type CDIVActivityV2 = z.infer<typeof CDIVActivityV2Schema>

export const CommonSDIVActivityV2Schema = z.object({
  cusip: z.string().meta({ description: 'The CUSIP of the security involved with the activity' }),
  ex_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The ex_date for this corporate action' })
    .exactOptional(),
  isin: z
    .string()
    .meta({ description: 'The ISIN of the security involved with the activity' })
    .exactOptional(),
  payable_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The payable_date for this corporate action' })
    .exactOptional(),
  rate: z.string().meta({ description: 'Dividend rate per share' }),
  record_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The record_date for this corporate action' })
    .exactOptional(),
  symbol: z.string().meta({ description: 'The symbol of the security involved with the activity' }),
})

export type CommonSDIVActivityV2 = z.infer<typeof CommonSDIVActivityV2Schema>

export const SDIVActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonSDIVActivityV2Schema),
    z.object({
      entitled_qty: z
        .string()
        .meta({ description: 'Quantity of shares entitled to receive the dividend' }),
      new_qty: z.string().meta({ description: 'The total number of shares after the dividend' }),
      paid_qty: z.string().meta({ description: 'The paid quantity' }),
    }),
  )
  .meta({ description: 'Stock dividend' })

export type SDIVActivityV2 = z.infer<typeof SDIVActivityV2Schema>

export const CGDActivityV2Schema = z
  .intersection(
    CommonCaActivityV2Schema,
    z.object({
      cash_payout: z.string().meta({ description: 'Cash amount paid for this leg' }),
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      entitled_qty: z
        .string()
        .meta({
          description: 'Quantity of shares entitled to receive the capital gains distribution',
        }),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the security involved with the activity' })
        .exactOptional(),
      long_term_rate: z
        .string()
        .meta({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        })
        .exactOptional(),
      payable_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The payable_date for this corporate action' })
        .exactOptional(),
      rate: z
        .string()
        .meta({ description: 'Distribution rate per share for this leg (LTCG or STCG)' }),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      short_term_rate: z
        .string()
        .meta({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({
    description:
      "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  })

export type CGDActivityV2 = z.infer<typeof CGDActivityV2Schema>

export const CommonSplitActivityV2Schema = z.object({
  new_cusip: z.string().meta({ description: 'CUSIP of the new security after the split' }),
  new_isin: z
    .string()
    .meta({ description: 'ISIN of the new security after the split' })
    .exactOptional(),
  new_rate: z.string().meta({ description: 'Ratio of new shares received' }),
  old_cusip: z.string().meta({ description: 'CUSIP of the old security before the split' }),
  old_isin: z
    .string()
    .meta({ description: 'ISIN of the old security before the split' })
    .exactOptional(),
  old_rate: z.string().meta({ description: 'Ratio of old shares exchanged' }),
  payable_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The payable_date for this corporate action' })
    .exactOptional(),
})

export type CommonSplitActivityV2 = z.infer<typeof CommonSplitActivityV2Schema>

export const CommonSplitStockActivityV2Schema = z.intersection(
  z.intersection(CommonCaActivityV2Schema, CommonSplitActivityV2Schema),
  z.object({
    new_qty: z.string().meta({ description: 'The new quantity after the split' }),
    old_qty: z.string().meta({ description: 'The old quantity before the split' }),
  }),
)

export type CommonSplitStockActivityV2 = z.infer<typeof CommonSplitStockActivityV2Schema>

export const ForwardSplitActivityV2Schema = z
  .intersection(
    CommonSplitStockActivityV2Schema,
    z.object({
      due_bill_redemption_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When due bills related to the split are redeemed' })
        .exactOptional(),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      symbol: z.string().meta({ description: 'The symbol of the security being split' }),
    }),
  )
  .meta({ description: 'Forward stock split' })

export type ForwardSplitActivityV2 = z.infer<typeof ForwardSplitActivityV2Schema>

export const ReverseSplitActivityV2Schema = z
  .intersection(
    CommonSplitStockActivityV2Schema,
    z.object({
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      new_symbol: z
        .string()
        .meta({ description: 'Symbol of the new security after the split' })
        .exactOptional(),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Reverse stock split' })

export type ReverseSplitActivityV2 = z.infer<typeof ReverseSplitActivityV2Schema>

export const UnitSplitActivityV2Schema = z
  .intersection(
    CommonSplitStockActivityV2Schema,
    z.object({
      alternate_cusip: z
        .string()
        .meta({ description: 'CUSIP for the alternate security after the split' }),
      alternate_isin: z
        .string()
        .meta({ description: 'ISIN for the alternate security after the split' })
        .exactOptional(),
      alternate_qty: z.string().meta({ description: 'Quantity of alternate shares received' }),
      alternate_rate: z.string().meta({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: z
        .string()
        .meta({ description: 'Symbol for the alternate security after the split' }),
      effective_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When the unit split becomes effective' }),
      new_symbol: z.string().meta({ description: 'Symbol of the new security after the split' }),
      old_symbol: z.string().meta({ description: 'Symbol of the old security before the split' }),
    }),
  )
  .meta({ description: 'Unit split' })

export type UnitSplitActivityV2 = z.infer<typeof UnitSplitActivityV2Schema>

export const CommonSpinoffActivityV2Schema = z.object({
  due_bill_redemption_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'When due bills related to the spinoff are redeemed' })
    .exactOptional(),
  ex_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The ex_date for this corporate action' })
    .exactOptional(),
  new_cusip: z.string().meta({ description: 'CUSIP of the new security' }),
  new_isin: z.string().meta({ description: 'ISIN of the new security' }).exactOptional(),
  new_price: z.string().meta({ description: 'Market price of new shares after the spinoff' }),
  new_rate: z.string().meta({ description: 'Ratio of new shares received' }),
  new_symbol: z.string().meta({ description: 'Symbol of the new security' }),
  payable_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The payable_date for this corporate action' })
    .exactOptional(),
  record_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'The record_date for this corporate action' })
    .exactOptional(),
  source_cusip: z.string().meta({ description: 'CUSIP of the parent security' }),
  source_isin: z.string().meta({ description: 'ISIN of the parent security' }).exactOptional(),
  source_price: z
    .string()
    .meta({ description: 'Market price of parent shares before the spinoff' }),
  source_rate: z.string().meta({ description: 'Ratio of parent shares' }),
  source_symbol: z.string().meta({ description: 'Symbol of the parent security' }),
})

export type CommonSpinoffActivityV2 = z.infer<typeof CommonSpinoffActivityV2Schema>

export const SpinoffActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonSpinoffActivityV2Schema),
    z.object({
      new_qty: z.string().meta({ description: 'The new quantity' }),
      source_qty: z.string().meta({ description: 'The source quantity' }),
    }),
  )
  .meta({ description: 'Spinoff' })

export type SpinoffActivityV2 = z.infer<typeof SpinoffActivityV2Schema>

export const CommonMAActivityV2Schema = z.object({
  acquiree_cusip: z.string().meta({ description: 'CUSIP of the acquiree' }),
  acquiree_isin: z.string().meta({ description: 'ISIN of the acquiree' }).exactOptional(),
  acquiree_rate: z.string().meta({ description: 'Rate of the acquiree' }).exactOptional(),
  acquiree_symbol: z.string().meta({ description: 'Symbol of the acquiree' }),
  acquirer_cusip: z.string().meta({ description: 'CUSIP of the acquirer' }).exactOptional(),
  acquirer_isin: z.string().meta({ description: 'ISIN of the acquirer' }).exactOptional(),
  acquirer_rate: z.string().meta({ description: 'Rate of the acquirer' }).exactOptional(),
  acquirer_symbol: z.string().meta({ description: 'Symbol of the acquirer' }).exactOptional(),
  effective_date: z.iso
    .date()
    .min(1)
    .meta({ description: 'When the merger/acquisition becomes effective' }),
  payable_date: z.iso.date().min(1).meta({ description: 'The payable date' }),
})

export type CommonMAActivityV2 = z.infer<typeof CommonMAActivityV2Schema>

export const MAActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonMAActivityV2Schema),
    z.object({
      acquiree_qty: z.string().meta({ description: 'Quantity of the acquiree' }),
      acquirer_qty: z.string().meta({ description: 'Quantity of the acquirer' }).exactOptional(),
      cash_payout: z.string().meta({ description: 'The cash payout' }).exactOptional(),
      cash_rate: z.string().meta({ description: 'The cash rate' }).exactOptional(),
    }),
  )
  .meta({ description: 'Merger and acquisition' })

export type MAActivityV2 = z.infer<typeof MAActivityV2Schema>

export const CommonNCActivityV2Schema = z.object({
  new_cusip: z.string().meta({ description: 'New CUSIP for the name change' }),
  new_symbol: z.string().meta({ description: 'New symbol for the name change' }),
  old_cusip: z.string().meta({ description: 'Old CUSIP for the name change' }),
  old_symbol: z.string().meta({ description: 'Old symbol for the name change' }),
})

export type CommonNCActivityV2 = z.infer<typeof CommonNCActivityV2Schema>

export const NCActivityV2Schema = z
  .intersection(
    z.intersection(CommonCaActivityV2Schema, CommonNCActivityV2Schema),
    z.object({ position_qty: z.string().meta({ description: 'The position quantity' }) }),
  )
  .meta({ description: 'Name change' })

export type NCActivityV2 = z.infer<typeof NCActivityV2Schema>

export const FixedIncomeRedemptionActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      ca_id: z.string().meta({ description: 'The unique identifier for this corporate action' }),
      cash_payout: z.string().meta({ description: 'The cash payout' }),
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      payment_date: z.iso.date().min(1).meta({ description: 'The payment date' }),
      qty: z.string().meta({ description: 'Quantity for the redemption' }),
    }),
  )
  .meta({ description: 'Redemption' })

export type FixedIncomeRedemptionActivityV2 = z.infer<typeof FixedIncomeRedemptionActivityV2Schema>

export const FixedIncomeInterestTypeSchema = z
  .enum(['coupon', 'accrued'])
  .meta({
    description: 'Distinguishes coupon payments from accrued interest on INT/FI activities.',
    examples: ['accrued'],
  })

export type FixedIncomeInterestType = z.infer<typeof FixedIncomeInterestTypeSchema>

export const CommonFixedIncomeInterestActivityV2Schema = z
  .object({
    accrued_interest_rate: z
      .string()
      .meta({
        description: 'Accrued interest rate (present for accrued-interest-on-call variants)',
      })
      .exactOptional(),
    cash_payout: z.string().meta({ description: 'The cash payout for this interest activity' }),
    cusip: z.string().meta({ description: 'The CUSIP of the security involved with the activity' }),
    entitled_qty: z
      .string()
      .meta({ description: 'The entitled quantity (principal / face amount)', examples: ['1000'] }),
    interest_type: FixedIncomeInterestTypeSchema,
    isin: z
      .string()
      .meta({ description: 'The ISIN of the security involved with the activity' })
      .exactOptional(),
    order_id: z
      .uuid()
      .meta({
        description:
          'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
        examples: ['257bf308-a6b7-4777-8cf6-00dc441dc4d3'],
      })
      .exactOptional(),
    parent_id: z
      .uuid()
      .meta({
        description:
          'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
        examples: ['46aecae1-4629-4bcf-b441-0d8c847a1787'],
      })
      .exactOptional(),
    payment_date: z.iso.date().meta({ description: 'The payment date' }).exactOptional(),
    price: z
      .string()
      .meta({ description: 'Call price used for accrued-interest-on-call variants' })
      .exactOptional(),
    rate: z
      .string()
      .meta({ description: 'Coupon rate amount (present for regular coupon payments)' })
      .exactOptional(),
    record_date: z.iso.date().meta({ description: 'The record date' }).exactOptional(),
  })
  .meta({
    description:
      'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
  })

export type CommonFixedIncomeInterestActivityV2 = z.infer<
  typeof CommonFixedIncomeInterestActivityV2Schema
>

export const FixedIncomeInterestActivityV2Schema = z
  .intersection(CommonCaActivityV2Schema, CommonFixedIncomeInterestActivityV2Schema)
  .meta({ description: 'Fixed income interest (INT/FI)' })

export type FixedIncomeInterestActivityV2 = z.infer<typeof FixedIncomeInterestActivityV2Schema>

export const CommonREOActivityV2Schema = z
  .object({
    cash_payout: z.string().meta({ description: 'Cash payout amount' }).exactOptional(),
    cash_rate: z.string().meta({ description: 'Cash rate per share' }).exactOptional(),
    cusip: z.string().meta({ description: 'CUSIP received on this stock leg' }).exactOptional(),
    effective_date: z.iso
      .date()
      .meta({ description: 'Effective date of the reorganization' })
      .exactOptional(),
    isin: z.string().meta({ description: 'ISIN received on this stock leg' }).exactOptional(),
    new_rate: z.string().meta({ description: 'New ratio for this stock leg' }).exactOptional(),
    payable_date: z.iso.date().meta({ description: 'Payable date of the reorganization' }),
    qty: z.string().meta({ description: 'Quantity received on this stock leg' }).exactOptional(),
    removed_qty: z
      .string()
      .meta({ description: 'Positive quantity removed from the source position' })
      .exactOptional(),
    source_cusip: z.string().meta({ description: 'CUSIP of the source security' }),
    source_isin: z.string().meta({ description: 'ISIN of the source security' }).exactOptional(),
    source_qty: z.string().meta({ description: 'Source position quantity' }).exactOptional(),
    source_rate: z
      .string()
      .meta({ description: 'Source ratio for this stock leg' })
      .exactOptional(),
    source_symbol: z
      .string()
      .meta({ description: 'Symbol of the source security', examples: ['CEPT'] }),
    symbol: z
      .string()
      .meta({ description: 'Symbol received on this stock leg', examples: ['SECZ'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
  })

export type CommonREOActivityV2 = z.infer<typeof CommonREOActivityV2Schema>

export const REOActivityV2Schema = z
  .intersection(CommonCaActivityV2Schema, CommonREOActivityV2Schema)
  .meta({ description: 'Reorganization (REO)' })

export type REOActivityV2 = z.infer<typeof REOActivityV2Schema>

export const RightsDistributionActivityV2Schema = z
  .intersection(
    CommonCaActivityV2Schema,
    z.object({
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      expiration_date: z.iso
        .date()
        .meta({ description: 'The expiration date for the rights distribution' })
        .exactOptional(),
      new_cusip: z.string().meta({ description: 'The new CUSIP' }),
      new_qty: z.string().meta({ description: 'The new quantity' }),
      new_symbol: z.string().meta({ description: 'The new symbol' }),
      payable_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The payable_date for this corporate action' })
        .exactOptional(),
      rate: z.string().meta({ description: 'The rate for the rights distribution' }),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      source_cusip: z.string().meta({ description: 'The source CUSIP' }),
      source_qty: z.string().meta({ description: 'The source quantity' }),
      source_symbol: z.string().meta({ description: 'The source symbol' }),
    }),
  )
  .meta({ description: 'Rights distribution' })

export type RightsDistributionActivityV2 = z.infer<typeof RightsDistributionActivityV2Schema>

export const CommonVOFSubtypeActivityV2Schema = z.object({
  new_cusip: z.string().meta({ description: 'CUSIP of the new security' }).exactOptional(),
  new_symbol: z.string().meta({ description: 'Symbol of the new security' }).exactOptional(),
  source_cusip: z.string().meta({ description: 'CUSIP of the parent security' }),
  source_symbol: z.string().meta({ description: 'Symbol of the parent security' }),
})

export type CommonVOFSubtypeActivityV2 = z.infer<typeof CommonVOFSubtypeActivityV2Schema>

export const RightsSubscriptionElectionActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
)

export type RightsSubscriptionElectionActivityV2 = z.infer<
  typeof RightsSubscriptionElectionActivityV2Schema
>

export const TenderOfferActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
)

export type TenderOfferActivityV2 = z.infer<typeof TenderOfferActivityV2Schema>

export const ExchangeOfferActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
)

export type ExchangeOfferActivityV2 = z.infer<typeof ExchangeOfferActivityV2Schema>

export const WarrantExerciseElectionActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
)

export type WarrantExerciseElectionActivityV2 = z.infer<
  typeof WarrantExerciseElectionActivityV2Schema
>

export const WRMActivityV2Schema = z
  .intersection(
    CommonCaActivityV2Schema,
    z.object({
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the security involved with the activity' })
        .exactOptional(),
      removed_qty: z.string().meta({ description: 'The removed quantity' }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Worthless Removal' })

export type WRMActivityV2 = z.infer<typeof WRMActivityV2Schema>

export const CommonOPCAActivityV2Schema = z.intersection(
  CommonCaActivityV2Schema,
  z.object({
    new_contract_symbol: z.string().meta({ description: 'The new contract symbol' }),
    new_qty: z
      .string()
      .meta({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      })
      .exactOptional(),
    old_contract_symbol: z.string().meta({ description: 'The old contract symbol' }),
    old_qty: z
      .string()
      .meta({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      })
      .exactOptional(),
    qty: z
      .string()
      .meta({
        description:
          "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
      })
      .exactOptional(),
  }),
)

export type CommonOPCAActivityV2 = z.infer<typeof CommonOPCAActivityV2Schema>

export const OpcaCDIVActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonCDIVActivityV2Schema)
  .meta({ description: 'Options corporate action of cash dividend or return of capital' })

export type OpcaCDIVActivityV2 = z.infer<typeof OpcaCDIVActivityV2Schema>

export const OpcaSDIVActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonSDIVActivityV2Schema)
  .meta({ description: 'Options corporate action of stock dividend' })

export type OpcaSDIVActivityV2 = z.infer<typeof OpcaSDIVActivityV2Schema>

export const OpcaMAActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonMAActivityV2Schema)
  .meta({ description: 'Options corporate action of Mergers & Acquisitions' })

export type OpcaMAActivityV2 = z.infer<typeof OpcaMAActivityV2Schema>

export const OpcaNCActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonNCActivityV2Schema)
  .meta({ description: 'Options corporate action of name changes' })

export type OpcaNCActivityV2 = z.infer<typeof OpcaNCActivityV2Schema>

export const OpcaSPINActivityV2Schema = z
  .intersection(CommonOPCAActivityV2Schema, CommonSpinoffActivityV2Schema)
  .meta({ description: 'Options corporate action of spin-offs' })

export type OpcaSPINActivityV2 = z.infer<typeof OpcaSPINActivityV2Schema>

export const OpcaFSPLITActivityV2Schema = z
  .intersection(
    z.intersection(CommonOPCAActivityV2Schema, CommonSplitActivityV2Schema),
    z.object({
      due_bill_redemption_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When due bills related to the split are redeemed' })
        .exactOptional(),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Options corporate action of forward-splits' })

export type OpcaFSPLITActivityV2 = z.infer<typeof OpcaFSPLITActivityV2Schema>

export const OpcaRSPLITActivityV2Schema = z
  .intersection(
    z.intersection(CommonOPCAActivityV2Schema, CommonSplitActivityV2Schema),
    z.object({
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for this corporate action' })
        .exactOptional(),
      new_symbol: z
        .string()
        .meta({ description: 'Symbol of the new security after the split' })
        .exactOptional(),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for this corporate action' })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Options corporate action of reverse-splits' })

export type OpcaRSPLITActivityV2 = z.infer<typeof OpcaRSPLITActivityV2Schema>

export const OpcaUSPLITActivityV2Schema = z
  .intersection(
    z.intersection(CommonOPCAActivityV2Schema, CommonSplitActivityV2Schema),
    z.object({
      alternate_cusip: z
        .string()
        .meta({ description: 'CUSIP for the alternate security after the split' }),
      alternate_rate: z.string().meta({ description: 'Ratio of alternate shares received' }),
      alternate_symbol: z
        .string()
        .meta({ description: 'Symbol for the alternate security after the split' }),
      effective_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'When the unit split becomes effective' }),
      new_symbol: z
        .string()
        .meta({ description: 'Symbol of the new security after the unit split' }),
      old_symbol: z
        .string()
        .meta({ description: 'The old symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Options corporate action of unit-splits' })

export type OpcaUSPLITActivityV2 = z.infer<typeof OpcaUSPLITActivityV2Schema>

export const OpcaCGDActivityV2Schema = z
  .intersection(
    CommonOPCAActivityV2Schema,
    z.object({
      cusip: z.string().meta({ description: 'The CUSIP of the underlying security' }),
      ex_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The ex_date for the underlying capital gains distribution' })
        .exactOptional(),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the underlying security, when applicable' })
        .exactOptional(),
      long_term_rate: z
        .string()
        .meta({
          description: 'Long-term capital gains distribution rate per share, when applicable',
        })
        .exactOptional(),
      payable_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The payable_date for the underlying capital gains distribution' })
        .exactOptional(),
      rate: z
        .string()
        .meta({
          description:
            'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
        }),
      record_date: z.iso
        .date()
        .min(1)
        .meta({ description: 'The record_date for the underlying capital gains distribution' })
        .exactOptional(),
      short_term_rate: z
        .string()
        .meta({
          description: 'Short-term capital gains distribution rate per share, when applicable',
        })
        .exactOptional(),
      symbol: z.string().meta({ description: 'The symbol of the underlying security' }),
    }),
  )
  .meta({
    description:
      'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  })

export type OpcaCGDActivityV2 = z.infer<typeof OpcaCGDActivityV2Schema>

export const CommonOptionsActivityV2Schema = z.intersection(
  CommonNTAActivityV2Schema,
  z
    .looseObject({
      contract_symbol: z
        .string()
        .meta({ description: 'The contract symbol of the security involved with the activity' })
        .exactOptional(),
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' })
        .exactOptional(),
    })
    .refine((val) => ['group_id'].every((key) => key in val))
    .meta({ description: 'Shared fields for option-related non-trade activity records.' }),
)

export type CommonOptionsActivityV2 = z.infer<typeof CommonOptionsActivityV2Schema>

export const OPASNActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Option assignment' })

export type OPASNActivityV2 = z.infer<typeof OPASNActivityV2Schema>

export const OPEXCActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Option exercise' })

export type OPEXCActivityV2 = z.infer<typeof OPEXCActivityV2Schema>

export const OPEXPActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Option expiry' })

export type OPEXPActivityV2 = z.infer<typeof OPEXPActivityV2Schema>

export const OPTRDActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Trading activity that is paired with the assignment/exercise' })

export type OPTRDActivityV2 = z.infer<typeof OPTRDActivityV2Schema>

export const OPCSHActivityV2Schema = z
  .intersection(CommonOptionsActivityV2Schema, z.object({}))
  .meta({ description: 'Option cash deliverable for non-standard contracts' })

export type OPCSHActivityV2 = z.infer<typeof OPCSHActivityV2Schema>

export const FOPTActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      contra: z.string().meta({ description: 'Contra for the transfer' }),
      external_id: z.string().meta({ description: 'External ID of the transfer' }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Free-of-payment (FOP) transfers' })

export type FOPTActivityV2 = z.infer<typeof FOPTActivityV2Schema>

export const DIVNRAActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      parent_id: z.uuid().meta({ description: 'The ref_id of the parent dividend' }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
      tax_country: z
        .string()
        .meta({
          description:
            'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
          examples: ['THA'],
        })
        .exactOptional(),
      tax_rate: z
        .string()
        .meta({
          description:
            'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
          examples: ['0.15'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Dividend withholding for non resident aliens' })

export type DIVNRAActivityV2 = z.infer<typeof DIVNRAActivityV2Schema>

export const DIVWHActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      cusip: z
        .string()
        .meta({ description: 'The CUSIP of the security involved with the activity' }),
      isin: z
        .string()
        .meta({ description: 'The ISIN of the security involved with the activity' })
        .exactOptional(),
      parent_id: z.uuid().meta({ description: 'The ref_id of the parent dividend' }),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Dividend tax withholding (e.g. foreign withholding on global securities)' })

export type DIVWHActivityV2 = z.infer<typeof DIVWHActivityV2Schema>

export const CommonJournalActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({ journal_id: z.uuid().meta({ description: "The journal's ID" }).exactOptional() }),
  )
  .meta({ description: 'Shared fields for journal non-trade activity records.' })

export type CommonJournalActivityV2 = z.infer<typeof CommonJournalActivityV2Schema>

export const JNLSActivityV2Schema = z
  .intersection(
    CommonJournalActivityV2Schema,
    z.object({
      issuer: z
        .string()
        .meta({
          description:
            'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
          examples: ['xstocks'],
        })
        .exactOptional(),
      symbol: z
        .string()
        .meta({ description: 'The symbol of the security involved with the activity' }),
    }),
  )
  .meta({ description: 'Journal entry (stock)' })

export type JNLSActivityV2 = z.infer<typeof JNLSActivityV2Schema>

export const JNLCActivityV2Schema = z
  .intersection(CommonJournalActivityV2Schema, z.object({}))
  .meta({ description: 'Journal entry (cash)' })

export type JNLCActivityV2 = z.infer<typeof JNLCActivityV2Schema>

export const CSWActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      bank_transaction_id: z
        .uuid()
        .meta({ description: "The bank transaction's ID" })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Cash withdrawal' })

export type CSWActivityV2 = z.infer<typeof CSWActivityV2Schema>

export const FEEActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      execution_id: z
        .uuid()
        .meta({
          description:
            'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
        })
        .exactOptional(),
      order_id: z
        .uuid()
        .meta({
          description:
            'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
        })
        .exactOptional(),
      parent_id: z
        .uuid()
        .meta({
          description:
            "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
        })
        .exactOptional(),
      swap_rate: z
        .string()
        .meta({ description: 'Exchange rate on the fee. Sent when the fee has a non-zero rate.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Fee' })

export type FEEActivityV2 = z.infer<typeof FEEActivityV2Schema>

export const MEMActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({ transfer_id: z.uuid().meta({ description: "The transfer's ID" }) }),
  )
  .meta({ description: 'Instant funding memopost' })

export type MEMActivityV2 = z.infer<typeof MEMActivityV2Schema>

export const OCTActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      symbol: z
        .string()
        .meta({ description: 'The symbol of the asset involved with the on chain transaction' }),
      transfer_id: z
        .uuid()
        .meta({ description: 'The transfer ID of the associated deposit or withdrawal' }),
    }),
  )
  .meta({ description: 'On chain transaction (blockchain deposit/withdrawal)' })

export type OCTActivityV2 = z.infer<typeof OCTActivityV2Schema>

export const FXTRDActivityV2Schema = z
  .intersection(
    CommonNTAActivityV2Schema,
    z.object({
      order_id: z
        .uuid()
        .meta({ description: 'Order ID of the conversion, when the activity has one.' })
        .exactOptional(),
      swap_rate: z
        .string()
        .meta({
          description:
            'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Currency conversion.' })

export type FXTRDActivityV2 = z.infer<typeof FXTRDActivityV2Schema>

export const ActivityV2DetailNTASchema = z.xor([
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

export type ActivityV2DetailNTA = z.infer<typeof ActivityV2DetailNTASchema>

export const ActivityEventV2Schema = z
  .intersection(
    ActivityEventV2CommonFieldsSchema,
    z.object({ details: z.xor([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]) }),
  )
  .meta({ description: 'Represents an account activity, sent over the Event Streaming API.' })

export type ActivityEventV2 = z.infer<typeof ActivityEventV2Schema>

export const ActivityTypeFilterSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- **TRANS**\n  Cash transactions (`CSD`, `CSR`, and `CSW`). Filter value only; not returned as an activity type.\n- **MISC**\n  A fixed group of less common activity types, such as `ACATC`, `INT`, and `JNLC`. `FEE`, `CFEE`, `DIV`, `SPLIT`, `SPIN`, `OPCA`, `VOF`, `WH`, `OCT`, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
  })

export type ActivityTypeFilter = z.infer<typeof ActivityTypeFilterSchema>

export const AdminActionBelongsToKindSchema = z.enum(['account', 'owner', 'correspondent'])

export type AdminActionBelongsToKind = z.infer<typeof AdminActionBelongsToKindSchema>

export const AdminActionBelongsToSchema = z
  .object({
    id_reference: z.string().exactOptional(),
    kind: AdminActionBelongsToKindSchema.exactOptional(),
  })
  .meta({ description: 'Represents structure of an Identifier for all AdminAction type' })

export type AdminActionBelongsTo = z.infer<typeof AdminActionBelongsToSchema>

export const AdminActionCategorySchema = z
  .enum(['accounts', 'order', 'other', 'acats'])
  .meta({ description: 'Category of the Admin Action' })

export type AdminActionCategory = z.infer<typeof AdminActionCategorySchema>

export const AdminActionCreatedByKindSchema = z.enum(['admin', 'service'])

export type AdminActionCreatedByKind = z.infer<typeof AdminActionCreatedByKindSchema>

export const AdminActionCreatedBySchema = z
  .object({
    id_reference: z.string().exactOptional(),
    kind: AdminActionCreatedByKindSchema.exactOptional(),
  })
  .meta({
    description: "Represents structure of an Creator's Identifier for all AdminAction type\n",
  })

export type AdminActionCreatedBy = z.infer<typeof AdminActionCreatedBySchema>

export const AdminActionTypeSchema = z
  .enum([
    'liquidation_admin_event',
    'legacy_note_admin_event',
    'note_admin_event',
    'transaction_cancel_admin_event',
    'acats_status_admin_event',
  ])
  .meta({ description: 'Type of the Admin Action' })

export type AdminActionType = z.infer<typeof AdminActionTypeSchema>

export const AdminActionVisibilitySchema = z
  .enum(['internal', 'external', 'correspondent_only'])
  .meta({ description: 'Visibility of the Admin Action' })

export type AdminActionVisibility = z.infer<typeof AdminActionVisibilitySchema>

export const AdminActionEventGeneralSchema = z
  .object({
    at: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of event' }),
    belongs_to: AdminActionBelongsToSchema.meta({
      description:
        '**Deprecation notice:**\nNever sent by the stream. Use belongs_to_kind and belongs_to_id_reference instead.\n\nSince: 2026-09-30\nSunset: 2027-01-13',
      deprecated: true,
    }).exactOptional(),
    belongs_to_id_reference: z
      .string()
      .meta({ description: 'The ID of the entity that this event belongs to' }),
    belongs_to_kind: AdminActionBelongsToKindSchema,
    category: AdminActionCategorySchema,
    correspondent: z.string().meta({ description: 'Related correspondent' }),
    created_by: AdminActionCreatedBySchema.meta({
      description:
        '**Deprecation notice:**\nNever sent by the stream. Use created_by_kind and created_by_id_reference instead.\n\nSince: 2026-09-30\nSunset: 2027-01-13',
      deprecated: true,
    }).exactOptional(),
    created_by_id_reference: z
      .string()
      .meta({ description: 'The ID of the entity that created this event' }),
    created_by_kind: AdminActionCreatedByKindSchema,
    event_id: z
      .ulid()
      .meta({ description: 'Lexically sortable, monotonically increasing character array' }),
    note: z.string().meta({ description: 'Free text form description of the admin action' }),
    replaces_event_id: z
      .ulid()
      .meta({ description: 'Id of the replaced event (optional)' })
      .exactOptional(),
    type: AdminActionTypeSchema,
    visibility: AdminActionVisibilitySchema,
  })
  .meta({ description: 'Represents general fields for all AdminAction type' })

export type AdminActionEventGeneral = z.infer<typeof AdminActionEventGeneralSchema>

export const AdminActionAcatsTransferDirectionSchema = z
  .enum(['INCOMING', 'OUTGOING', 'UNSPECIFIED'])
  .meta({
    description:
      'Direction of the ACATS transfer. `UNSPECIFIED` is sent when the direction is not known; use the ACATS endpoints to get the transfer direction.',
  })

export type AdminActionAcatsTransferDirection = z.infer<
  typeof AdminActionAcatsTransferDirectionSchema
>

export const AdminActionAcatsTransferTypeSchema = z
  .enum(['FULL', 'PARTIAL', 'RCR', 'UNSPECIFIED'])
  .meta({
    description:
      'Type of the ACATS transfer. Note this is a simplified classification and differs from the DTCC transfer type code (`FUL`, `PTR`, ...) returned as `transfer_type` by the ACATS endpoints. `UNSPECIFIED` is sent when the type is not known or does not map to one of the other values; use the ACATS endpoints to get the DTCC transfer type.',
  })

export type AdminActionAcatsTransferType = z.infer<typeof AdminActionAcatsTransferTypeSchema>

export const AdminActionAcatsStatusDetailsSchema = z
  .object({
    broker_name: z
      .string()
      .meta({ description: 'Name of the contra broker. Omitted if not available.' })
      .exactOptional(),
    broker_number: z
      .string()
      .meta({
        description: 'DTCC participant number of the contra broker. Omitted if not available.',
      })
      .exactOptional(),
    dtcc_reject_reason: z
      .string()
      .meta({
        description:
          'Rejection reason, as returned by DTCC. Omitted if the transfer has not been rejected by DTCC. Uses the same values as `rejection_details.rejection_reason` on the ACATS transfer; DTCC system rejections may carry additional DTCC system reject reason codes, so treat unknown values as a generic rejection. May already be present on an `IN_PROGRESS` event, before the transfer is marked `REJECTED`.',
        examples: ['ACCOUNT_TITLE_MISMATCH'],
      })
      .exactOptional(),
    dtcc_status: z
      .string()
      .meta({
        description:
          'Transfer status as tracked by DTCC. Omitted until DTCC reports a status for the transfer. Usually one of the values of `status.dtcc_status` on the ACATS transfer; other values may appear, for example in sandbox, so treat unknown values as an intermediate status.',
        examples: ['REVIEW'],
      })
      .exactOptional(),
    rejection_message: z
      .string()
      .meta({
        description:
          'Human readable message regarding the reason for the rejection. Omitted if not available.',
      })
      .exactOptional(),
    transfer_direction: AdminActionAcatsTransferDirectionSchema,
    transfer_status: z
      .string()
      .meta({
        description:
          'Transfer status as tracked by Alpaca. Usually one of `PENDING`, `IN_PROGRESS`, `REJECTED` or `SETTLED`, matching `status.transfer_status` on the ACATS transfer. Other values may appear in some cases, so treat unknown values as still in progress and use the ACATS endpoints for the current state.',
        examples: ['IN_PROGRESS'],
      }),
    transfer_type: AdminActionAcatsTransferTypeSchema,
  })
  .meta({ description: 'Status details of the ACATS transfer at the time of the event.' })

export type AdminActionAcatsStatusDetails = z.infer<typeof AdminActionAcatsStatusDetailsSchema>

export const AdminActionAcatsStatusSchema = z
  .intersection(
    AdminActionEventGeneralSchema,
    z.object({
      context: z
        .object({
          acats_id: z.uuid().meta({ description: 'The ID of the ACATS transfer' }),
          status_details: AdminActionAcatsStatusDetailsSchema,
          transfer_identifier: z
            .string()
            .meta({
              description:
                'The ACATS control number (identifier) from the DTCC system. Empty until the transfer has been submitted to and acknowledged by DTCC, for example while the transfer is `PENDING`.',
            }),
        })
        .meta({ description: 'Variable schema type which depends on the type' }),
      type: z
        .literal('acats_status_admin_event')
        .meta({ description: 'ACATS status discriminator value.' })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type AdminActionAcatsStatus = z.infer<typeof AdminActionAcatsStatusSchema>

export const AdminActionLegacyNoteSchema = z
  .intersection(
    AdminActionEventGeneralSchema,
    z.object({
      context: z.object({}).meta({ description: 'Variable schema type which depends on the type' }),
      type: z
        .enum(['note_admin_event', 'legacy_note_admin_event'])
        .meta({
          description:
            'Admin note discriminator value. Sent as `note_admin_event`; `legacy_note_admin_event` is accepted for older events.',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type AdminActionLegacyNote = z.infer<typeof AdminActionLegacyNoteSchema>

export const AdminActionLiquidationSchema = z
  .intersection(
    AdminActionEventGeneralSchema,
    z.object({
      context: z
        .object({
          available_qty: z.string().exactOptional(),
          error: z.string().exactOptional(),
          reason: z.string().exactOptional(),
          requested_qty: z.string().exactOptional(),
          symbol: z.string().exactOptional(),
        })
        .meta({ description: 'Variable schema type which depends on the type' }),
      type: z
        .literal('liquidation_admin_event')
        .meta({ description: 'Liquidation discriminator value.' })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type AdminActionLiquidation = z.infer<typeof AdminActionLiquidationSchema>

export const AdminActionTransactionCancelSchema = z
  .intersection(
    AdminActionEventGeneralSchema,
    z.object({
      context: z
        .object({
          entry_type: z.string().exactOptional(),
          external_id: z.string().exactOptional(),
          transaction_id: z.uuid().exactOptional(),
        })
        .meta({ description: 'Variable schema type which depends on the type' }),
      type: z
        .literal('transaction_cancel_admin_event')
        .meta({ description: 'Transaction cancel discriminator value.' })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type AdminActionTransactionCancel = z.infer<typeof AdminActionTransactionCancelSchema>

export const AdminConfigurationsSchema = z
  .object({
    acct_daily_transfer_limit: z
      .string()
      .meta({ description: 'Override the correspondent level daily transfer limits' })
      .exactOptional(),
    allow_instant_ach: z
      .boolean()
      .meta({ description: 'If true, the account is allowed to perform instant ACH' })
      .exactOptional(),
    disable_algodash_access: z
      .boolean()
      .meta({ description: 'If true, the account is allowed to access algo dash' })
      .exactOptional(),
    disable_api_key: z
      .boolean()
      .meta({ description: "If true, the account's API key will be disabled" })
      .exactOptional(),
    disable_crypto: z
      .boolean()
      .meta({ description: 'If true, the account is not allowed to trade cryptos' })
      .exactOptional(),
    disable_day_trading: z
      .boolean()
      .meta({
        description:
          'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
      })
      .exactOptional(),
    disable_fractional: z
      .boolean()
      .meta({
        description: 'If true, the account cannot create orders for fractional share positions',
      })
      .exactOptional(),
    disable_shorting: z
      .boolean()
      .meta({ description: 'If true the account is not allowed to create short position orders' })
      .exactOptional(),
    incoming_transfers_blocked: z
      .boolean()
      .meta({ description: 'If true, incoming transfers to this account are rejected' })
      .exactOptional(),
    max_margin_multiplier: z
      .string()
      .meta({
        description:
          'The max margin multiplier set by admin for this account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
      })
      .exactOptional(),
    max_options_trading_level: z
      .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description:
          'The max options trading level set by admin for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
      })
      .exactOptional(),
    outgoing_transfers_blocked: z
      .boolean()
      .meta({ description: 'If true, outgoing transfers from this account are rejected' })
      .exactOptional(),
    restrict_to_liquidation_reasons: RestrictToLiquidationReasonsSchema.exactOptional(),
  })
  .meta({
    description:
      'These configurations show account properties that are overridden either by Alpaca Broker Operations or an automated process.\n\nThese values cannot be modified by the Broker Partners.\n\nThis schema represents the current, effective value of each configuration (e.g. as returned by the get trading account endpoint). For the shape of the payloads broadcast by the **events** streaming API when these values change, see [AdminConfigurationsEvent](#/components/schemas/AdminConfigurationsEvent).',
  })

export type AdminConfigurations = z.infer<typeof AdminConfigurationsSchema>

export const AdvancedInstructionsSchema = z
  .object({
    algorithm: z
      .literal('DMA')
      .meta({
        description:
          'The advanced routing algorithm to use for the order. Only `DMA` (Direct Market Access) is supported.',
        examples: ['DMA'],
      })
      .exactOptional(),
    destination: z
      .enum(['IEX', 'MEMX'])
      .meta({
        description: 'Target exchange for order execution. Required when `algorithm` is `DMA`.',
        examples: ['IEX'],
      })
      .exactOptional(),
    display_qty: z
      .string()
      .meta({
        description:
          'Maximum shares displayed on the exchange at any time. Must be in round lot increments.',
        examples: ['100'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Advanced instructions for Direct Market Access (DMA) routing. When `algorithm` is `DMA`,\nthe order is routed directly to the exchange specified in `destination`. Note that this feature is only\navailable to partners/correspondents who have been enabled for DMA.',
    examples: [{ algorithm: 'DMA', destination: 'IEX', display_qty: '100' }],
  })

export type AdvancedInstructions = z.infer<typeof AdvancedInstructionsSchema>

export const AssetClassSchema = z
  .enum(['us_equity', 'us_option', 'us_index', 'crypto', 'crypto_perp', 'ipo'])
  .meta({
    description:
      'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
  })

export type AssetClass = z.infer<typeof AssetClassSchema>

export const AggregatePositionResponseSchema = z
  .object({
    asset_type: AssetClassSchema.exactOptional(),
    closing_price: z
      .string()
      .meta({ description: 'EOD asset price per share at session close' })
      .exactOptional(),
    cusip: z.string().meta({ description: "Cusip (9 digits, can start with 0's)" }).exactOptional(),
    long_market_value: z
      .string()
      .meta({ description: "Aggregate notional dollar amount of the partner's long positions" })
      .exactOptional(),
    long_qty: z
      .string()
      .meta({ description: 'Aggregate number of shares that the partner is long' })
      .exactOptional(),
    num_accounts: z
      .int()
      .meta({
        description: 'Number of accounts that have a position in this asset (either long or short)',
      })
      .exactOptional(),
    short_market_value: z
      .string()
      .meta({ description: "Aggregate notional dollar amount of the partner's short positions" })
      .exactOptional(),
    short_qty: z
      .string()
      .meta({ description: 'Aggregate number of shares that the partner is short' })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Symbol of asset' }).exactOptional(),
  })
  .meta({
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
  })

export type AggregatePositionResponse = z.infer<typeof AggregatePositionResponseSchema>

export const AnnouncementCASubTypeSchema = z
  .enum([
    'cash',
    'stock',
    'merger_update',
    'merger_completion',
    'stock_split',
    'unit_split',
    'reverse_split',
    'recapitalization',
    'spinoff',
  ])
  .meta({
    description:
      'Announcements have both a type and a subtype to categorize them. This model represents the lower level abstract "sub types" of Announcement. Please see the AnnouncementCAType model for higher level descriptions of the possible types\n\nPossible values are:\n\n- from the `dividend` type:\n  - **cash**\n\n    A cash payment based on the number of shares the account holds on the record date.\n  - **stock**\n\n    A stock payment based on the number of shares the account holds on the record date.\n\n- from the `merger` type:\n  - **merger_update**\n\n    An update to the terms of an upcoming merger. This can happen any number of times before the merger is completed and can be tracked by using the id parameter.\n\n  - **merger_completion**\n\n    A final update in the terms of the merger in which the initiating_symbol will acquire the target_symbol. Any previous terms updates for this announcement will have the same id value.\n\n- from the `split` type:\n  - **stock_split**\n\n    An increase in the number of shares outstanding with a decrease in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **unit_split**\n\n    A separation of a unit into its component securities. This announcement returns initiating_symbol, target_symbol, old_rate, and new_rate. It does not include the alternate security; that leg is on the corporate-actions and market-data unit-split records.\n  - **reverse_split**\n\n    A decrease in the number of shares outstanding with an increase in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **recapitalization**\n\n    A stock recapitalization, typically used by a company to adjust debt and equity ratios.\n\n- from the `spinoff` type:\n  - **spinoff**\n\n    A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
  })

export type AnnouncementCASubType = z.infer<typeof AnnouncementCASubTypeSchema>

export const AnnouncementCATypeSchema = z
  .enum(['dividend', 'merger', 'split', 'spinoff'])
  .meta({
    description:
      'Announcements have both a type and a subtype to categorize them. This model represents the higher level abstract "types" of Announcement. Please see the AnnouncementCASubType model for finer grain descriptions of the subtypes\n\nPossible values are:\n- dividend\n  can have `cash` and `stock` subtypes\n- merger\n  has `merger_update` and `merger_completion` sub types\n- split\n  has `stock_split`, `unit_split`, `reverse_split`, and `recapitalization` sub types\n- spinoff\n  currently has only the `spinoff` subtype and thus is just this higher level category for now. A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
    examples: ['dividend'],
  })

export type AnnouncementCAType = z.infer<typeof AnnouncementCATypeSchema>

export const AnnouncementSchema = z
  .object({
    ca_sub_type: AnnouncementCASubTypeSchema,
    ca_type: AnnouncementCATypeSchema,
    cash: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'The amount of cash to be paid per share held by an account on the record date.',
      }),
    corporate_action_id: z
      .string()
      .min(1)
      .meta({
        description:
          "ID that remains consistent across all announcements for the same corporate action. Unlike 'id', this can be used to connect multiple announcements to see how the terms have changed throughout the lifecycle of the corporate action event.",
      }),
    declaration_date: z
      .string()
      .min(1)
      .meta({ description: 'Date the corporate action or subsequent terms update was announced.' }),
    ex_date: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'The first date that purchasing a security will not result in a corporate action entitlement.',
      }),
    id: z.string().min(1).meta({ description: 'ID that is specific to a single announcement.' }),
    initiating_original_cusip: z
      .string()
      .min(1)
      .meta({ description: 'CUSIP of the company initiating the announcement.' }),
    initiating_symbol: z
      .string()
      .min(1)
      .meta({ description: 'Symbol of the company initiating the announcement.' }),
    new_rate: z
      .string()
      .min(1)
      .nullable()
      .meta({ description: 'The numerator to determine any quantity change ratios in positions.' }),
    old_rate: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description: 'The denominator to determine any quantity change ratios in positions.',
      }),
    payable_date: z
      .string()
      .min(1)
      .meta({
        description:
          'The date the announcement will take effect. On this date, account stock and cash balances are expected to be processed accordingly.',
      }),
    record_date: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'The date an account must hold a settled position in the security in order to receive the corporate action entitlement.',
      }),
    target_original_cusip: z
      .string()
      .min(1)
      .nullable()
      .meta({ description: 'CUSIP of the child company involved in the announcement.' }),
    target_symbol: z
      .string()
      .min(1)
      .nullable()
      .meta({ description: 'Symbol of the child company involved in the announcement.' }),
  })
  .meta({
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
  })

export type Announcement = z.infer<typeof AnnouncementSchema>

export const ExchangeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Represents the exchange where an asset is traded.\n\nFor Stocks:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nFor Crypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nFor crypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
    examples: ['NASDAQ'],
  })

export type Exchange = z.infer<typeof ExchangeSchema>

export const AssetSchema = z
  .object({
    attributes: z
      .array(
        z.enum([
          'ptp_no_exception',
          'ptp_with_exception',
          'ipo',
          'has_options',
          'options_late_close',
          'fractional_eh_enabled',
          'overnight_tradable',
          'overnight_halted',
        ]),
      )
      .meta({
        description:
          "Unique characteristics of the asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
        examples: [['ptp_no_exception', 'ipo']],
      })
      .exactOptional(),
    borrow_status: z
      .enum(['easy_to_borrow', 'hard_to_borrow'])
      .meta({
        description:
          'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
        examples: ['easy_to_borrow'],
      })
      .exactOptional(),
    class: AssetClassSchema,
    exchange: ExchangeSchema,
    fractionable: z
      .boolean()
      .meta({ description: 'Asset is fractionable or not', examples: [true] }),
    id: z
      .uuid()
      .meta({
        description:
          'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v1/options/contracts/{symbol_or_id}`.\n',
        examples: ['904837e3-3b76-47ec-b432-046db621571b'],
      }),
    maintenance_margin_requirement: z
      .number()
      .meta({
        description:
          '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
        deprecated: true,
      })
      .exactOptional(),
    margin_requirement_long: z
      .string()
      .meta({
        description:
          "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
        examples: ['100'],
      }),
    margin_requirement_short: z
      .string()
      .meta({
        description:
          "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
        examples: ['30'],
      }),
    marginable: z.boolean().meta({ description: 'Asset is marginable or not', examples: [true] }),
    min_order_size: z
      .string()
      .meta({ description: 'Minimum order size.  Field available for crypto only.' })
      .exactOptional(),
    min_trade_increment: z
      .string()
      .meta({
        description:
          'Amount a trade quantity can be incremented by. Field available for crypto only.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The official name of the asset',
        examples: ['Apple Inc. Common Stock'],
      }),
    price_increment: z
      .string()
      .meta({
        description: 'Amount the price can be incremented by. Field available for crypto only.',
      })
      .exactOptional(),
    shortable: z.boolean().meta({ description: 'Asset is shortable or not', examples: [true] }),
    status: z
      .enum(['active', 'inactive'])
      .meta({ description: 'active or inactive', examples: ['active'] }),
    symbol: z.string().meta({ description: 'The symbol of the asset', examples: ['AAPL'] }),
    tradable: z
      .boolean()
      .meta({ description: 'Asset is tradable on Alpaca or not', examples: [true] }),
  })
  .meta({
    description:
      'Assets are sorted by asset class, exchange and symbol. Some assets are not tradable with Alpaca. These assets will be marked with the flag tradable=false',
  })

export type Asset = z.infer<typeof AssetSchema>

export const AssetEntryRequirementsSchema = z
  .object({
    regt_long: z
      .string()
      .meta({
        description:
          "The percentage of the asset's market value required as Reg T (2x) buying power to open a long position",
        examples: ['0.5'],
      })
      .exactOptional(),
    regt_short: z
      .string()
      .meta({
        description:
          "The percentage of the asset's market value required as Reg T (2x) buying power to open a short position",
        examples: ['0.5'],
      })
      .exactOptional(),
    symbol: z
      .string()
      .meta({ description: 'The symbol (or asset id) of the requested asset', examples: ['AAPL'] }),
  })
  .meta({
    description:
      'Defines the necessary conditions that must be met to initiate a position for a specific asset',
  })

export type AssetEntryRequirements = z.infer<typeof AssetEntryRequirementsSchema>

export const AuthorizeOAuthTokenResponseSchema = z
  .object({
    client_id: z.string().min(1).meta({ description: 'OAuth `client_id`' }),
    code: z.string().min(1).meta({ description: 'OAuth code to exchange with token' }),
    redirect_uri: z.string().min(1).meta({ description: 'Redirect URI of OAuth flow' }),
    scope: z.string().meta({ description: 'Granted scopes' }),
  })
  .meta({
    description: '',
    examples: [
      {
        client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
        code: '912b5502-c983-40f7-a01d-6a66f13a754d',
        redirect_uri: 'http://localhost',
        scope: '',
      },
    ],
  })

export type AuthorizeOAuthTokenResponse = z.infer<typeof AuthorizeOAuthTokenResponseSchema>

export const BankAdditionalFieldsSchema = z
  .object({
    intermediary_bank1_bic: z
      .string()
      .meta({
        description:
          'The primary intermediary (correspondent) bank to be used when routing the international wire transfer to the beneficiary bank.',
      })
      .exactOptional(),
    intermediary_bank2_bic: z
      .string()
      .meta({
        description:
          'An additional intermediary bank to be used if the wire transfer requires multiple correspondent banks before reaching the beneficiary bank.',
      })
      .exactOptional(),
    intermediary_bank3_bic: z
      .string()
      .meta({
        description:
          'A tertiary intermediary bank used in complex international wire routes that require three correspondent banks prior to reaching the beneficiary bank.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Additional wire instructions used to explicitly specify intermediary (correspondent) banks for international wire transfers. If omitted, intermediary banks may be automatically selected by downstream institutions, which can result in delays or additional charges.\n',
  })

export type BankAdditionalFields = z.infer<typeof BankAdditionalFieldsSchema>

export const BankSchema = z
  .object({
    account_id: z.uuid().exactOptional(),
    account_number: z.string(),
    bank_code: z.string().meta({ description: '9-Digit ABA RTN (Routing Number) or BIC' }),
    bank_code_type: z
      .enum(['ABA', 'BIC'])
      .meta({ description: 'ABA (Domestic) or BIC (International)' }),
    city: z.string().meta({ description: 'Only for international banks' }).exactOptional(),
    country: z.string().meta({ description: 'Only for international banks' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Format: 2020-01-01T01:01:01Z',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
    extra_fields: BankAdditionalFieldsSchema.exactOptional(),
    id: z.uuid().meta({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    name: z.string().meta({ description: 'Name of recipient bank' }),
    postal_code: z.string().meta({ description: 'Only for international banks' }).exactOptional(),
    state_province: z
      .string()
      .meta({ description: 'Only for international banks' })
      .exactOptional(),
    status: z
      .enum(['QUEUED', 'SENT_TO_CLEARING', 'APPROVED', 'REJECTED', 'CANCELED'])
      .meta({ description: 'QUEUED, SENT_TO_CLEARING, APPROVED, REJECTED, CANCELED' })
      .exactOptional(),
    street_address: z
      .string()
      .meta({ description: 'Only for international banks' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Format: 2020-01-01T01:01:01Z',
        examples: ['2021-03-16T18:38:01.942282Z'],
      }),
  })
  .meta({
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
  })

export type Bank = z.infer<typeof BankSchema>

export const BatchCreateFundingWalletRequestSchema = z.object({
  account_ids: z
    .array(z.string())
    .meta({ description: 'list of UUID account ids which will have funding wallets created' })
    .exactOptional(),
})

export type BatchCreateFundingWalletRequest = z.infer<typeof BatchCreateFundingWalletRequestSchema>

export const FundingWalletStatusSchema = z
  .enum(['active', 'pending', 'disabled'])
  .meta({
    description:
      'Status:\n * `active`: The funding wallet is ready\n * `pending`: The funding wallet is being processed\n * `disabled`: The funding wallet is disabled\n',
  })

export type FundingWalletStatus = z.infer<typeof FundingWalletStatusSchema>

export const FundingWalletSchema = z.object({
  account_id: z.uuid(),
  created_at: z.iso.datetime({ offset: true }),
  status: FundingWalletStatusSchema,
})

export type FundingWallet = z.infer<typeof FundingWalletSchema>

export const BatchCreateFundingWalletResponseSchema = z.object({
  funding_wallets: z.array(FundingWalletSchema).exactOptional(),
})

export type BatchCreateFundingWalletResponse = z.infer<
  typeof BatchCreateFundingWalletResponseSchema
>

export const BatchJournalRequestSchema = z
  .object({
    correspondent: z
      .string()
      .meta({ description: 'The 4-character correspondent code', examples: ['LPCA'] })
      .exactOptional(),
    entries: z
      .array(
        z.object({
          amount: z
            .string()
            .nullable()
            .meta({ description: "Journal amount in the entry's `currency`" }),
          currency: z
            .string()
            .nullable()
            .meta({
              description:
                "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies. All entries in a batch should use the same currency.",
            })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'Journal entry description, gets returned in the response' })
            .exactOptional(),
          qty: z.string().nullable().exactOptional(),
          symbol: z.string().exactOptional(),
          to_account: z
            .uuid()
            .meta({ description: 'The ID of the account that you want to journal funds into' }),
          transmitter_account_number: z
            .string()
            .meta({ description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters' })
            .exactOptional(),
          transmitter_address: z
            .string()
            .meta({ description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters' })
            .exactOptional(),
          transmitter_financial_institution: z
            .string()
            .meta({ description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters' })
            .exactOptional(),
          transmitter_name: z
            .string()
            .meta({
              description: 'Only valid for JNLC journals. Null for JNLS. Max 255 characters.',
            })
            .exactOptional(),
          transmitter_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .min(1)
      .meta({
        description:
          'An array of objects describing which accounts you want to move funds into and how much to move into each account',
      }),
    entry_type: z.literal('JNLC').meta({ description: 'Only supports `JNLC` for now' }),
    from_account: z
      .uuid()
      .meta({
        description:
          'The account id that is the originator of the funds being moved. Most likely is your Sweep Firm Account',
      }),
  })
  .meta({
    description:
      'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a request of many Journals out of one account to many others at once.',
  })

export type BatchJournalRequest = z.infer<typeof BatchJournalRequestSchema>

export const JournalStatusSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "Represents the status that a Journal instance can be in.\n\n**Current Values**\n\nqueued\tJournal in queue to be processed. Journal is not processed yet.\n\nsent_to_clearing\tJournal sent to be processed by Alpaca's booking system. The journal is not processed yet.\n\npending\t    Journal pending to be processed as it requires manual approval from Alpaca operations (for example due to hitting JNLC daily limits).\n\nexecuted\tJournal executed and balances updated for both sides of \nthe journal transaction. This is not a final status, journals can be reversed if there is an error.\n\nactivity_created\tNon-trade activity has been created for journal (JNLC v2-only).\n\nrejected\tJournal rejected. Please try again.\n\ncanceled\tJournal canceled. This is a **FINAL** status.\n\nrefused\tJournal refused. Please try again.\n\ndeleted\tJournal deleted. This is a **FINAL** status.\n\ncorrect\tJournal is corrected. Previously executed journal is cancelled and a new journal is corrected amount is created. This is a **FINAL** status.",
  })

export type JournalStatus = z.infer<typeof JournalStatusSchema>

export const TransmitterInfoSchema = z
  .object({
    originator_bank_account_number: z
      .string()
      .meta({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      })
      .exactOptional(),
    originator_bank_name: z
      .string()
      .meta({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      })
      .exactOptional(),
    originator_city: z.string().exactOptional(),
    originator_country: z
      .string()
      .meta({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      })
      .exactOptional(),
    originator_full_name: z
      .string()
      .meta({
        description:
          'Required if the requesting correspondent qualifies as a financial institution\n',
      })
      .exactOptional(),
    originator_postal_code: z.string().exactOptional(),
    originator_state: z.string().exactOptional(),
    originator_street_address: z.string().exactOptional(),
    other_identifying_information: z
      .string()
      .meta({
        description:
          "Used to facilitate transfer lookup in the event it is required. Recommended to be the originating bank's reference number for the transfer\n",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the transmitter to satisfy travel rule requirements. Required if the requesting correspondent qualifies as a financial institution\n',
  })

export type TransmitterInfo = z.infer<typeof TransmitterInfoSchema>

export const JournalBaseSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The creation time when supplied by the endpoint.' })
      .exactOptional(),
    currency: z.string().meta({ description: 'Currency denomination of the journal.' }),
    description: z.string().meta({ description: 'The journal description.' }),
    from_account: z.uuid().meta({ description: 'The account ID that initiated the journal.' }),
    id: z.uuid().meta({ description: 'The journal ID.' }),
    net_amount: z
      .string()
      .nullable()
      .meta({ description: 'The cash amount, or null when not applicable.' }),
    price: z
      .string()
      .nullable()
      .meta({ description: 'The journaled security price, or null when not applicable.' }),
    qty: z
      .string()
      .nullable()
      .meta({ description: 'The journaled security quantity, or null when not applicable.' }),
    settle_date: z.iso
      .date()
      .nullable()
      .meta({ description: 'The settlement date, or null until one is assigned.' }),
    status: JournalStatusSchema,
    symbol: z
      .string()
      .nullable()
      .meta({ description: 'The journaled security symbol, or null for a cash journal.' }),
    system_date: z.iso
      .date()
      .nullable()
      .meta({ description: 'The booking-system date, or null until one is assigned.' }),
    to_account: z.uuid().meta({ description: 'The account ID that received the journal.' }),
    transmitter_info: TransmitterInfoSchema.exactOptional(),
  })
  .meta({ description: 'Shared response fields returned for cash and securities journals.' })

export type JournalBase = z.infer<typeof JournalBaseSchema>

export const JNLCSchema = z
  .intersection(
    JournalBaseSchema,
    z.object({
      entry_type: z.literal('JNLC').meta({ description: 'Cash journal discriminator value.' }),
      transmitter_account_number: z
        .string()
        .max(255)
        .meta({
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        })
        .exactOptional(),
      transmitter_address: z
        .string()
        .max(255)
        .meta({
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        })
        .exactOptional(),
      transmitter_financial_institution: z
        .string()
        .max(255)
        .meta({
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        })
        .exactOptional(),
      transmitter_name: z
        .string()
        .max(255)
        .meta({
          description:
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        })
        .exactOptional(),
      transmitter_timestamp: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Optional for JNLC journals. RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type JNLC = z.infer<typeof JNLCSchema>

export const BatchJournalResponseJNLCSchema = z
  .intersection(
    JNLCSchema,
    z.object({
      error_message: z
        .string()
        .min(1)
        .meta({
          description:
            'Description of why this journal transaction failed. Omitted for successful results.',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type BatchJournalResponseJNLC = z.infer<typeof BatchJournalResponseJNLCSchema>

export const JNLSSchema = z
  .intersection(
    JournalBaseSchema,
    z.object({
      entry_type: z
        .literal('JNLS')
        .meta({ description: 'Securities journal discriminator value.' }),
    }),
  )
  .meta({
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
  })

export type JNLS = z.infer<typeof JNLSSchema>

export const BatchJournalResponseJNLSSchema = z
  .intersection(
    JNLSSchema,
    z.object({
      error_message: z
        .string()
        .min(1)
        .meta({
          description:
            'Description of why this journal transaction failed. Omitted for successful results.',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type BatchJournalResponseJNLS = z.infer<typeof BatchJournalResponseJNLSSchema>

export const BatchJournalResponseSchema = z
  .xor([
    z.intersection(BatchJournalResponseJNLCSchema, z.object({ entry_type: z.literal('JNLC') })),
    z.intersection(BatchJournalResponseJNLSSchema, z.object({ entry_type: z.literal('JNLS') })),
  ])
  .meta({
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
  })

export type BatchJournalResponse = z.infer<typeof BatchJournalResponseSchema>

export const CIPResultSchema = z
  .enum(['clear', 'consider'])
  .meta({ description: 'The result of the check. Either `clear` or `consider`.' })

export type CIPResult = z.infer<typeof CIPResultSchema>

export const CIPStatusSchema = z
  .enum(['complete', 'withdrawn'])
  .meta({
    description: 'An enum representing the status of the CIPInfo\n\n"complete"\n\n"withdrawn"',
  })

export type CIPStatus = z.infer<typeof CIPStatusSchema>

export const CIPDocumentSchema = z
  .object({
    age_validation: CIPResultSchema.exactOptional(),
    comprised_document: CIPResultSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime for when this check was done' })
      .exactOptional(),
    data_comparison: CIPResultSchema.exactOptional(),
    data_comparison_breakdown: z
      .string()
      .meta({
        description:
          'json object representing the results of the various sub-checks\n          done when calculating the result on `data_comparison`. Example: {"date_of_birth": "clear",\n          "date_of_expiry": "clear" "document_numbers": "clear", "document_type": "clear", "first_name": "clear",\n          "gender": "clear", "issuing_country": "clear", "last_name": "clear"}',
      })
      .exactOptional(),
    date_of_birth: z.iso
      .date()
      .meta({ description: 'Datetime for when this check was done' })
      .exactOptional(),
    date_of_expiry: z.iso
      .date()
      .meta({ description: 'Datetime for when this check was done' })
      .exactOptional(),
    document_numbers: z
      .array(z.string())
      .meta({ description: 'Number of the document that was checked' })
      .exactOptional(),
    document_type: z
      .string()
      .meta({ description: 'Type of the document that was checked' })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'First name extracted from the document' })
      .exactOptional(),
    gender: z
      .string()
      .meta({ description: 'Gender info extracted from the document' })
      .exactOptional(),
    id: z.string().meta({ description: 'Your internal ID of check' }),
    image_integrity: CIPResultSchema.exactOptional(),
    image_integrity_breakdown: z
      .string()
      .meta({
        description:
          'json object representing the results of the various sub-checks done\n          when calculating the result on `image_integrity`. Example: example: {"colour_picture": "clear",\n          "conclusive_document_quality": "clear", "image_quality": "clear", "supported_document": "clear"}',
      })
      .exactOptional(),
    issuing_country: z
      .string()
      .meta({ description: 'Country for which issued the document' })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'Last name extracted from the document' })
      .exactOptional(),
    nationality: z
      .string()
      .meta({ description: 'Nationality extracted from the document' })
      .exactOptional(),
    police_record: CIPStatusSchema.exactOptional(),
    result: CIPResultSchema.exactOptional(),
    status: CIPStatusSchema.exactOptional(),
    visual_authenticity: z
      .string()
      .meta({
        description:
          'json object representing the various sub-checks done when determining\n          whether visual (non-textual) elements are correct given the document type. Example: {\n          "digital_tampering": "clear", "face_detection": "clear", "fonts": "clear", "original_document_present":\n          "clear", "picture_face_integrity": "clear", "security_features": "clear", "template": "clear"}',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CIPDocument = z.infer<typeof CIPDocumentSchema>

export const CIPIdentitySchema = z
  .object({
    address: CIPResultSchema.exactOptional(),
    address_breakdown: z
      .string()
      .meta({
        description:
          'a json object representing the breakdown of the `address` field. For example:\n          {"credit_agencies": {"result": "clear","properties":{"number_of_matches":"1"}}',
      })
      .exactOptional(),
    created_at: z
      .string()
      .meta({ description: 'datetime when identity check happened' })
      .exactOptional(),
    date_of_birth: CIPResultSchema.exactOptional(),
    date_of_birth_breakdown: z
      .string()
      .meta({
        description:
          'a json object representing the breakdown of the `date_of_birth` field.\n          For example: example: {"credit_agencies":{"result": "clear","properties": {"number_of_matches": "1"}}',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Your internal ID of check' }),
    matched_address: CIPResultSchema.exactOptional(),
    matched_addresses: z
      .string()
      .meta({ description: 'datetime when identity check happened' })
      .exactOptional(),
    result: CIPResultSchema.exactOptional(),
    sources: CIPResultSchema.exactOptional(),
    sources_breakdown: z
      .string()
      .meta({
        description:
          'a json object representing the breakdown of `sources` field. For example:\n          {"total_sources": {"result": "clear","properties": {"total_number_of_sources": "3"}}}',
      })
      .exactOptional(),
    status: CIPStatusSchema.exactOptional(),
    tax_id: CIPResultSchema.exactOptional(),
    tax_id_breakdown: z
      .string()
      .meta({ description: 'a json object representing the breakdown of the `tax_id` field' })
      .exactOptional(),
  })
  .meta({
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
  })

export type CIPIdentity = z.infer<typeof CIPIdentitySchema>

export const CIPKYCSchema = z
  .object({
    address: z
      .string()
      .meta({ description: 'Concatenated street address, city, state and country of applicant' })
      .exactOptional(),
    applicant_name: z
      .string()
      .meta({ description: 'Given and family name of applicant' })
      .exactOptional(),
    approval_status: z
      .enum(['approved', 'rejected'])
      .meta({ description: 'Approval status of KYC check', examples: ['approved'] })
      .exactOptional(),
    approved_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Reason for approving this KYC check' })
      .exactOptional(),
    approved_by: z
      .string()
      .meta({ description: 'Identifier of who approved KYC check' })
      .exactOptional(),
    approved_reason: z
      .string()
      .meta({ description: 'Datetime that this KYC check was approved' })
      .exactOptional(),
    check_completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'completion datetime of KYC check' })
      .exactOptional(),
    check_initiated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'start datetime of KYC check' })
      .exactOptional(),
    country_of_residency: z
      .string()
      .meta({ description: 'country for `address` field' })
      .exactOptional(),
    date_of_birth: z.iso.date().meta({ description: 'DOB of applicant' }).exactOptional(),
    email_address: z.string().meta({ description: 'email address of applicant' }).exactOptional(),
    id: z.uuid().meta({ description: 'Your internal ID of check' }),
    ip_address: z
      .string()
      .meta({ description: 'IP address of applicant at time of KYC check' })
      .exactOptional(),
    kyc_completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Datetime that KYC check was completed at' })
      .exactOptional(),
    nationality: z.string().meta({ description: 'nationality of applicant' }).exactOptional(),
    postal_code: z
      .string()
      .meta({ description: 'postal code for `address` field' })
      .exactOptional(),
    risk_categories: z
      .array(z.string())
      .meta({ description: 'The list of risk categories returned by the KYC provider or assessed' })
      .exactOptional(),
    risk_level: z
      .string()
      .meta({ description: 'Overall risk level returned by KYC provider or assessed' })
      .exactOptional(),
    risk_score: z
      .int()
      .meta({ description: 'Overall risk score returned by KYC provider or assessed' })
      .exactOptional(),
  })
  .meta({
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
  })

export type CIPKYC = z.infer<typeof CIPKYCSchema>

export const CIPPhotoSchema = z
  .object({
    created_at: z
      .string()
      .meta({ description: 'datetime of when the check happened' })
      .exactOptional(),
    face_comparison: CIPResultSchema.exactOptional(),
    face_comparison_breakdown: z
      .string()
      .meta({
        description:
          'a json object representing the breakdown of sub-checks done in\n          `face_comparison`. Example: {"face_match":{"result": "clear","properties":{"score": "80"}}}',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Your internal ID of the check' }),
    image_integrity: CIPResultSchema.exactOptional(),
    image_integrity_breakdown: z
      .string()
      .meta({
        description:
          'a json object representing the breakdown of sub-checks done in\n          `image_integrity`. Example  {"face_detected":{"result": "clear"},"source_integrity": {"result": "clear"}}',
      })
      .exactOptional(),
    result: CIPResultSchema.exactOptional(),
    status: z
      .enum(['complete', 'withdrawn'])
      .meta({ description: 'Overall status of the check. Either `complete` or `withdrawn`.' })
      .exactOptional(),
    visual_authenticity: CIPResultSchema.exactOptional(),
    visual_authenticity_breakdown: z
      .string()
      .meta({
        description:
          'a json object representing the breakdown of sub-checks don in\n          `visual_authenticity`. Example {"spoofing_detection": {"result": "clear","properties": {"score": "26"}}}}',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CIPPhoto = z.infer<typeof CIPPhotoSchema>

export const CIPProviderSchema = z
  .string()
  .meta({
    description:
      'KYC provider name. Examples:\n\n"alloy"   - ALLOY\n"trulioo" - TRULIOO\n"onfido"  - ONFIDO\n"veriff"  - VERIFF\n"jumio"   - JUMIO\n"getmati" - GETMATI',
  })

export type CIPProvider = z.infer<typeof CIPProviderSchema>

export const CIPWatchlistSchema = z
  .object({
    adverse_media: CIPResultSchema.exactOptional(),
    created_at: z.string().meta({ description: 'datetime when check happened' }).exactOptional(),
    id: z.string().meta({ description: 'Your internal ID of check' }),
    monitored_lists: CIPResultSchema.exactOptional(),
    politically_exposed_person: CIPResultSchema.exactOptional(),
    records: z
      .string()
      .meta({ description: 'a json object. Example [{"text": "Record info"}]' })
      .exactOptional(),
    result: CIPResultSchema.exactOptional(),
    sanction: CIPResultSchema.exactOptional(),
    status: CIPStatusSchema.exactOptional(),
  })
  .meta({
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
  })

export type CIPWatchlist = z.infer<typeof CIPWatchlistSchema>

export const CIPInfoSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'UUID of the Account instance this CIPInfo is for' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    document: CIPDocumentSchema.exactOptional(),
    id: z.uuid().meta({ description: 'ID of this CIPInfo' }).exactOptional(),
    identity: CIPIdentitySchema.exactOptional(),
    kyc: CIPKYCSchema.exactOptional(),
    photo: CIPPhotoSchema.exactOptional(),
    provider_name: z
      .array(CIPProviderSchema)
      .meta({ description: 'List of KYC providers this information came from' })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    watchlist: CIPWatchlistSchema.exactOptional(),
  })
  .meta({
    description: 'Customer Identification Program (CIP) information for an account applicant.',
  })

export type CIPInfo = z.infer<typeof CIPInfoSchema>

export const ClosePositionErrorSchema = z
  .looseObject({
    available: z
      .string()
      .meta({
        description:
          'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'Alpaca error code, such as `"40310000"`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
      }),
    existing_qty: z
      .string()
      .meta({
        description:
          'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
      })
      .exactOptional(),
    held_for_options: z
      .string()
      .meta({
        description:
          'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
      })
      .exactOptional(),
    held_for_orders: z
      .string()
      .meta({
        description:
          'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
      })
      .exactOptional(),
    message: z.string().meta({ description: 'Human-readable reason for the rejection.' }),
    symbol: z
      .string()
      .meta({
        description:
          'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        [
          'available',
          'code',
          'existing_qty',
          'held_for_options',
          'held_for_orders',
          'message',
          'symbol',
        ].includes(key) || z.string().safeParse(value).success,
    ),
  )
  .meta({
    description:
      "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  })

export type ClosePositionError = z.infer<typeof ClosePositionErrorSchema>

export const CommissionTypeSchema = z
  .enum(['notional', 'qty', 'bps'])
  .default('notional')
  .meta({
    description:
      'An enum to select how to interpret the value provided in the commission field.\n\n- notional:\nCharge commission on a per order basis. (When the `commission_type` field is omitted from the order request, this is used as the default, except for `mleg` orders.)\nNot supported for `mleg` orders.\n\n- qty:\nCharge commission on a per qty/contract basis, pro rated.\nFor `mleg` orders, this is the only supported type and is required whenever `commission` is non-zero. Omitting `commission`, or sending `0`, is accepted as no commission. The rate is charged per option contract in the strategy.\n\n- bps:\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nCommission value in bps can have up to two decimal places.\nNot supported for `mleg` orders.',
    examples: ['qty'],
  })

export type CommissionType = z.infer<typeof CommissionTypeSchema>

export const CorrespondentLimitSchema = z.object({
  amount_available: z.string().exactOptional(),
  amount_in_use: z.string().exactOptional(),
  amount_limit: z.string().exactOptional(),
})

export type CorrespondentLimit = z.infer<typeof CorrespondentLimitSchema>

export const CountryInfoSchema = z
  .object({
    crypto_risk_rating: z
      .enum(['low', 'medium', 'high', 'restricted', 'prohibited'])
      .meta({ description: 'crypto risk rating of the country' }),
    crypto_supported_states: z
      .array(z.string().meta({ description: 'the state code defined by ISO 3166-2' }))
      .meta({ description: 'states where Alpaca supports crypto trading' })
      .exactOptional(),
    full_name: z
      .string()
      .min(1)
      .meta({
        description: 'The full name of the country defined by ISO 3166-1',
        examples: ['Åland Islands'],
      }),
    securities_risk_rating: z
      .enum(['low', 'medium', 'high', 'restricted', 'prohibited'])
      .meta({ description: 'the securities risk rating of the country' }),
  })
  .meta({ description: 'Represents the info for a country.' })

export type CountryInfo = z.infer<typeof CountryInfoSchema>

export const CountryInfosSchema = z
  .record(z.string(), CountryInfoSchema)
  .meta({
    description:
      'Represents the info for countries as a map where the keys are the ISO 3166 country codes.',
  })

export type CountryInfos = z.infer<typeof CountryInfosSchema>

export const CreateACHRelationshipRequestSchema = z
  .object({
    account_owner_name: z.string().min(1),
    bank_account_number: z
      .string()
      .min(1)
      .meta({ description: 'In sandbox, this still must be a valid format' }),
    bank_account_type: z
      .enum(['CHECKING', 'SAVINGS'])
      .meta({ description: 'Must be `CHECKING` or `SAVINGS`' }),
    bank_routing_number: z
      .string()
      .min(1)
      .meta({ description: 'In sandbox, this still must be a valid format' }),
    instant: z.boolean().exactOptional(),
    nickname: z.string().min(1).exactOptional(),
    processor_token: z
      .string()
      .meta({ description: 'If using Plaid, you can specify a Plaid processor token here ' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the fields used in creation of a new ACHRelationship.\n\nYou can create an ACHRelationship by passing the required fields here or if you have an account with Plaid you can use our integration with Plaid to create a relationship.\n\nPlease see the documentation [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#plaid-integration-for-bank-transfers) for more info on using Plaid with Alpaca',
  })

export type CreateACHRelationshipRequest = z.infer<typeof CreateACHRelationshipRequestSchema>

export const PerAccountAgreementTypeSchema = z
  .enum([
    'account_agreement',
    'customer_agreement',
    'options_agreement',
    'master_securities_lending_agreement',
    'crypto_agreement',
    'dvp_customer_agreement',
    'etc_agreement',
    'joint_account_agreement',
  ])
  .meta({
    description:
      'Per-account agreement types. These agreements are tied to a specific trading\naccount and require an `account_id`.\n',
    examples: ['customer_agreement'],
  })

export type PerAccountAgreementType = z.infer<typeof PerAccountAgreementTypeSchema>

export const CreateAccountAgreementRequestSchema = z
  .strictObject({
    account_id: z
      .uuid()
      .meta({
        description:
          'The account associated with this agreement. Required for per-account agreements.',
        examples: ['d7e8f9a0-b1c2-3d4e-5f67-890123456789'],
      }),
    agreement: PerAccountAgreementTypeSchema,
    ip_address: z
      .string()
      .meta({
        description: 'The IP address from which the agreement was signed',
        examples: ['192.168.1.100'],
      }),
    party_id: z
      .uuid()
      .meta({
        description: 'The party signing the agreement',
        examples: ['f47ac10b-58cc-4372-a567-0e02b2c3d479'],
      }),
    revision: z
      .string()
      .meta({
        description:
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\n',
        examples: ['19.2024.01'],
      })
      .exactOptional(),
    signed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the agreement was signed',
        examples: ['2024-01-15T11:00:00Z'],
      }),
    signer_party_id: z
      .uuid()
      .meta({
        description:
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
        examples: ['550e8400-e29b-41d4-a716-446655440003'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to create a per-account agreement. Per-account agreements are tied to a\nspecific trading account and require an `account_id`.\n',
  })

export type CreateAccountAgreementRequest = z.infer<typeof CreateAccountAgreementRequestSchema>

export const PartyAgreementTypeSchema = z
  .enum([
    'margin_agreement',
    'certifications_and_resolutions_statement',
    'nasdaq_agreement',
    'nyse_agreement',
    'oauth_api_agreement',
    'opra_agreement',
    'trusted_contact_consent',
    'custodian_customer_agreement',
  ])
  .meta({
    description:
      'Per-party agreement types. These agreements are signed at the party level\nand do not require an `account_id`.\n',
    examples: ['certifications_and_resolutions_statement'],
  })

export type PartyAgreementType = z.infer<typeof PartyAgreementTypeSchema>

export const CreatePartyAgreementRequestSchema = z
  .strictObject({
    agreement: PartyAgreementTypeSchema,
    ip_address: z
      .string()
      .meta({
        description: 'The IP address from which the agreement was signed',
        examples: ['10.0.0.50'],
      }),
    party_id: z
      .uuid()
      .meta({
        description: 'The party signing the agreement',
        examples: ['e4d3c2b1-a098-7654-3210-fedcba987654'],
      }),
    revision: z
      .string()
      .meta({
        description:
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\nNot supported for `nasdaq_agreement`, `nyse_agreement`, or `oauth_api_agreement`;\nsending `revision` for these types returns `400`, and the response omits it.\n',
        examples: ['01.2024.02'],
      })
      .exactOptional(),
    signed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the agreement was signed',
        examples: ['2024-08-18T14:00:00Z'],
      }),
    signer_party_id: z
      .uuid()
      .meta({
        description:
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
        examples: ['b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to create a per-party agreement. Per-party agreements are signed at the\nparty level and do not require an `account_id`. The `account_id` field is not allowed.\n',
  })

export type CreatePartyAgreementRequest = z.infer<typeof CreatePartyAgreementRequestSchema>

export const CreateAgreementRequestSchema = z
  .xor([CreatePartyAgreementRequestSchema, CreateAccountAgreementRequestSchema])
  .meta({
    description:
      'Request to create a signed agreement for a party.\n\nThis is a sum type with two variants:\n- `CreatePartyAgreementRequest`: for per-party agreements (no `account_id`)\n- `CreateAccountAgreementRequest`: for per-account agreements (`account_id` required)\n\nThe correct variant is determined by the agreement type and presence of `account_id`.\n',
  })

export type CreateAgreementRequest = z.infer<typeof CreateAgreementRequestSchema>

export const CreateBankRequestSchema = z
  .object({
    account_number: z.string(),
    bank_code: z.string().meta({ description: '9-Digit ABA RTN (Routing Number) or BIC' }),
    bank_code_type: z
      .enum(['ABA', 'BIC'])
      .meta({ description: 'ABA (Domestic) or BIC (International)' }),
    city: z
      .string()
      .meta({ description: 'Only for international banks, ie if bank_code_type = BIC' })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'Only for international banks, ie if bank_code_type = BIC' })
      .exactOptional(),
    extra_fields: BankAdditionalFieldsSchema.exactOptional(),
    name: z.string().meta({ description: 'Name of recipient bank' }),
    postal_code: z
      .string()
      .meta({
        description:
          'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
      })
      .exactOptional(),
    state_province: z
      .string()
      .meta({ description: 'Only for international banks, ie if bank_code_type = BIC' })
      .exactOptional(),
    street_address: z
      .string()
      .meta({ description: 'Only for international banks, ie if bank_code_type = BIC' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the possible fields to send when creating a new associated Bank resource for an account',
  })

export type CreateBankRequest = z.infer<typeof CreateBankRequestSchema>

export const CreateCryptoTransferRequestSchema = z.object({
  address: z.string().meta({ description: 'The destination wallet address' }),
  amount: z
    .string()
    .meta({
      description:
        "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
    }),
  asset: z.string(),
  chain: z
    .enum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])
    .meta({
      description: 'Optional chain identifier. The blockchain network used for the withdrawal.',
    })
    .exactOptional(),
})

export type CreateCryptoTransferRequest = z.infer<typeof CreateCryptoTransferRequestSchema>

export const FundingDetailPaymentTypeSchema = z
  .enum(['swift_wire', 'local_rails'])
  .meta({ description: 'Status:\n * `swift_wire`: SWIFT wire\n * `local_rails`: Local scheme\n' })

export type FundingDetailPaymentType = z.infer<typeof FundingDetailPaymentTypeSchema>

export const CreateFundingWalletWithdrawalRequestSchema = z.object({
  desired_currency: z.string().exactOptional(),
  fee_inclusive: z
    .boolean()
    .default(false)
    .meta({
      description:
        "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
    })
    .exactOptional(),
  payment_type: FundingDetailPaymentTypeSchema.exactOptional(),
  usd_amount: z.string().exactOptional(),
})

export type CreateFundingWalletWithdrawalRequest = z.infer<
  typeof CreateFundingWalletWithdrawalRequestSchema
>

export const CreateIFTransferRequestSchema = z
  .object({ account_no: z.string(), amount: z.string(), source_account_no: z.string() })
  .meta({ description: 'Request to create a new instant funding transfer\n' })

export type CreateIFTransferRequest = z.infer<typeof CreateIFTransferRequestSchema>

export const SettlementAccountSchema = z.object({
  account_number: z
    .string()
    .meta({ description: 'The account number of the client account to settle\n' }),
  amount: z.string(),
  transmitter_info: TransmitterInfoSchema,
})

export type SettlementAccount = z.infer<typeof SettlementAccountSchema>

export const JITAssetClassSchema = z
  .enum(['crypto', 'us_equity'])
  .meta({
    description:
      'Values:\n * `crypto`: Used to identify a crypto only account\n * `us_equity`: Used to identify an account that trades US equities, or both crypto and\n  US equities.\n',
  })

export type JITAssetClass = z.infer<typeof JITAssetClassSchema>

export const CreateJITSettlementRequestSchema = z
  .object({
    accounts: z.array(SettlementAccountSchema),
    additional_info: z
      .string()
      .meta({
        description:
          'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
      })
      .exactOptional(),
    asset_class: JITAssetClassSchema,
    currency: z
      .string()
      .meta({
        description:
          'The currency of the settlement. All accounts identified should have this base currency.\n',
      }),
  })
  .meta({
    description:
      'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account.\n',
  })

export type CreateJITSettlementRequest = z.infer<typeof CreateJITSettlementRequestSchema>

export const JournalEntryTypeSchema = z
  .enum(['JNLC', 'JNLS'])
  .meta({
    description:
      'This enum represents the various kinds of Journal alpaca supports.\n\nCurrent values are:\n\n- **JNLC**\n\n  Journal Cash between accounts\n\n- **JNLS**\n\n  Journal Securities between accounts',
  })

export type JournalEntryType = z.infer<typeof JournalEntryTypeSchema>

export const CreateJournalRequestSchema = z
  .object({
    amount: z.string().meta({ description: 'Required if `entry_type` = `JNLC`' }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
      })
      .exactOptional(),
    description: z
      .string()
      .max(1024)
      .meta({
        description:
          'Max 1024 characters. Can include fixtures for amounts that are above the transaction limit',
      })
      .exactOptional(),
    entry_type: JournalEntryTypeSchema,
    from_account: z.uuid().min(1).meta({ description: 'The account_id you wish to journal from' }),
    qty: z.string().meta({ description: 'Required if `entry_type` = `JNLS`' }).exactOptional(),
    symbol: z.string().meta({ description: 'Required if `entry_type` = `JNLS`' }).exactOptional(),
    to_account: z.uuid().min(1).meta({ description: 'The account_id you wish to journal to' }),
    transmitter_account_number: z
      .string()
      .max(255)
      .meta({
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      })
      .exactOptional(),
    transmitter_address: z
      .string()
      .max(255)
      .meta({
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      })
      .exactOptional(),
    transmitter_financial_institution: z
      .string()
      .max(255)
      .meta({
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      })
      .exactOptional(),
    transmitter_name: z
      .string()
      .max(255)
      .meta({
        description:
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      })
      .exactOptional(),
    transmitter_timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateJournalRequest = z.infer<typeof CreateJournalRequestSchema>

export const PositionIntentSchema = z
  .enum(['buy_to_open', 'buy_to_close', 'sell_to_open', 'sell_to_close'])
  .meta({ description: 'Represents the desired position strategy.', examples: ['buy_to_open'] })

export type PositionIntent = z.infer<typeof PositionIntentSchema>

export const OrderSideSchema = z
  .enum(['buy', 'sell'])
  .meta({
    description:
      'Represents what side of the transaction an order was on. Required for all order classes except for `mleg`.',
    examples: ['buy'],
  })

export type OrderSide = z.infer<typeof OrderSideSchema>

export const MLegOrderLegSchema = z
  .object({
    position_intent: PositionIntentSchema.exactOptional(),
    ratio_qty: z
      .string()
      .meta({
        description:
          'proportional quantity of this leg in relation to the overall multileg order qty',
        examples: ['1'],
      }),
    side: OrderSideSchema.exactOptional(),
    symbol: z.string().meta({ description: 'symbol or asset ID to identify the asset to trade' }),
  })
  .meta({
    description:
      'Represents an individual leg of a multileg options order.\n\n`commission`, `commission_type`, and `commission_bps` are ignored on a leg and have no effect. Set `commission` and `commission_type` on the parent order.',
  })

export type MLegOrderLeg = z.infer<typeof MLegOrderLegSchema>

export const OrderClassSchema = z
  .enum(['simple', 'bracket', 'oco', 'oto', 'mleg', ''])
  .meta({
    description:
      'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
    examples: [''],
  })

export type OrderClass = z.infer<typeof OrderClassSchema>

export const TimeInForceSchema = z
  .enum(['day', 'gtc', 'opg', 'cls', 'ioc', 'fok'])
  .meta({
    description:
      'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled.',
    examples: ['gtc'],
  })

export type TimeInForce = z.infer<typeof TimeInForceSchema>

export const OrderTypeSchema = z
  .enum(['market', 'limit', 'stop', 'stop_limit', 'trailing_stop'])
  .meta({
    description:
      "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Options Multileg trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
    examples: ['market'],
  })

export type OrderType = z.infer<typeof OrderTypeSchema>

export const CreateOrderRequestSchema = z.object({
  advanced_instructions: AdvancedInstructionsSchema.exactOptional(),
  client_order_id: z
    .string()
    .max(128)
    .meta({
      description:
        'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
      examples: ['eb9e2aaa-f71a-4f51-b5b4-52a6c565dad4'],
    })
    .exactOptional(),
  commission: z
    .string()
    .meta({ description: 'The commission you want to collect from the user.', examples: ['1.0'] })
    .exactOptional(),
  commission_bps: z
    .string()
    .meta({
      description:
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
      examples: ['10'],
      deprecated: true,
    })
    .exactOptional(),
  commission_type: CommissionTypeSchema.exactOptional(),
  extended_hours: z
    .boolean()
    .meta({
      description:
        'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
      examples: [false],
    })
    .exactOptional(),
  instructions: z.string().exactOptional(),
  legs: z
    .array(MLegOrderLegSchema)
    .max(4)
    .meta({ description: 'list of order legs (<= 4)' })
    .exactOptional(),
  limit_price: z
    .string()
    .meta({
      description:
        'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
      examples: ['3.14'],
    })
    .exactOptional(),
  notional: z
    .string()
    .meta({
      description:
        'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
      examples: ['3'],
    })
    .exactOptional(),
  order_class: OrderClassSchema.exactOptional(),
  position_intent: PositionIntentSchema.exactOptional(),
  qty: z
    .string()
    .meta({
      description:
        '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
      examples: ['4.124'],
    })
    .exactOptional(),
  side: OrderSideSchema.exactOptional(),
  source: z.string().exactOptional(),
  stop_loss: z
    .object({
      limit_price: z
        .string()
        .meta({ examples: ['3.14'] })
        .exactOptional(),
      stop_price: z
        .string()
        .meta({ examples: ['3.14'] })
        .exactOptional(),
    })
    .meta({ description: 'Takes in a string/number values for stop_price and limit_price' })
    .exactOptional(),
  stop_price: z
    .string()
    .meta({ description: 'Required if type is stop or stop_limit', examples: ['3.14'] })
    .exactOptional(),
  subtag: z.string().exactOptional(),
  swap_fee_bps: z.string().exactOptional(),
  symbol: z
    .string()
    .meta({
      description:
        'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
      examples: ['AAPL'],
    })
    .exactOptional(),
  take_profit: z
    .object({
      limit_price: z
        .string()
        .meta({ examples: ['3.14'] })
        .exactOptional(),
    })
    .meta({ description: 'Takes in a string/number value for limit_price' })
    .exactOptional(),
  time_in_force: TimeInForceSchema,
  trail_percent: z
    .string()
    .meta({
      description: 'If type is trailing_stop, then one of trail_price or trail_percent is required',
      examples: ['5.0'],
    })
    .exactOptional(),
  trail_price: z
    .string()
    .meta({
      description: 'If type is trailing_stop, then one of trail_price or trail_percent is required',
      examples: ['3.14'],
    })
    .exactOptional(),
  type: OrderTypeSchema,
})

export type CreateOrderRequest = z.infer<typeof CreateOrderRequestSchema>

export const SettlementTransferSchema = z.object({
  instant_transfer_id: z.uuid(),
  transmitter_info: TransmitterInfoSchema,
})

export type SettlementTransfer = z.infer<typeof SettlementTransferSchema>

export const CreateSettlementRequestSchema = z
  .object({
    additional_info: z
      .string()
      .meta({
        description:
          'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
      })
      .exactOptional(),
    transfers: z.array(SettlementTransferSchema),
  })
  .meta({
    description:
      'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account as well as the transmitter information.\n',
  })

export type CreateSettlementRequest = z.infer<typeof CreateSettlementRequestSchema>

export const CreateSimulatedIncomingWireRequestSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description: 'Amount of the incoming wire. Must be greater than 0.',
        examples: ['1000.00'],
      }),
    currency: CurrencySchema.exactOptional(),
    delay_until: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Accepted and returned in the response, but not currently used. The wire is processed on the next worker run regardless of this value.',
        examples: ['2026-11-10T14:00:00Z'],
      })
      .exactOptional(),
    wire_instructions: z
      .string()
      .regex(/FFC [0-9A-Za-z]{4}[-\s]?[0-9A-Za-z]{9}/)
      .meta({
        description:
          'Must contain an FFC (For Further Credit) string identifying the destination account, in the form `FFC <correspondent>-<account_number>`. The hyphen can also be a space or omitted. Text before or after the FFC string is ignored.\n\n`<correspondent>` must be your 4-character correspondent code, and `<account_number>` must be the 9-character account number of one of your accounts. Only the first 9 characters after the correspondent code are read as the account number.',
        examples: ['FFC TEST-123456789'],
      }),
  })
  .meta({
    description:
      'Request body for simulating an incoming wire transfer in the sandbox environment.\n\n`currency` defaults to `USD` when omitted and must match the base currency of the destination account. Supported currencies are `AUD`, `CAD`, `CHF`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `TRY`, and `USD`. Other currencies are rejected with `422`.',
  })

export type CreateSimulatedIncomingWireRequest = z.infer<
  typeof CreateSimulatedIncomingWireRequestSchema
>

export const TransferDirectionSchema = z
  .enum(['INCOMING', 'OUTGOING'])
  .meta({
    description:
      "- **INCOMING**\nFunds incoming to user's account (deposit).\n- **OUTGOING**\nFunds outgoing from user's account (withdrawal).\n",
    examples: ['INCOMING'],
  })

export type TransferDirection = z.infer<typeof TransferDirectionSchema>

export const FeePaymentMethodSchema = z
  .enum(['user', 'invoice'])
  .meta({
    description:
      'Only outgoing wire fees are currently supported for automated processing.\n\n\n**user**\tThe end user will pay any applicable fees\n**invoice**\tAny applicable fees will be billed to the client in the following monthly invoice',
  })

export type FeePaymentMethod = z.infer<typeof FeePaymentMethodSchema>

export const TransferIRATaxWithholdingSchema = z.object({
  fed_pct: z
    .string()
    .meta({ examples: ['10.25'] })
    .exactOptional(),
  state_pct: z
    .string()
    .meta({ examples: ['8.25'] })
    .exactOptional(),
})

export type TransferIRATaxWithholding = z.infer<typeof TransferIRATaxWithholdingSchema>

export const TransferIRASchema = z
  .object({
    distribution_reason: z
      .string()
      .meta({ examples: ['normal'] })
      .exactOptional(),
    tax_withholding: TransferIRATaxWithholdingSchema.exactOptional(),
    tax_year: z
      .string()
      .meta({ examples: ['2024'] })
      .exactOptional(),
  })
  .meta({ description: 'This field is used for IRA Account only' })

export type TransferIRA = z.infer<typeof TransferIRASchema>

export const TransferTypeSchema = z
  .enum(['ach', 'wire'])
  .meta({
    description:
      '- **ach**\nTransfer via ACH (US Only). Supports both `INCOMING` (deposit) and `OUTGOING` (withdrawal) directions.\n- **wire**\nTransfer via wire. `OUTGOING` (withdrawal) only.\n',
    examples: ['ach'],
  })

export type TransferType = z.infer<typeof TransferTypeSchema>

export const CreateTransferRequestSchema = z
  .object({
    additional_information: z
      .string()
      .nullable()
      .meta({ description: 'Additional details for when type = `wire`' })
      .exactOptional(),
    amount: z.string().meta({ description: 'Must be > 0.00' }),
    bank_id: z
      .uuid()
      .meta({
        description:
          'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
      })
      .exactOptional(),
    direction: TransferDirectionSchema,
    fee_payment_method: FeePaymentMethodSchema.exactOptional(),
    ira: TransferIRASchema.exactOptional(),
    relationship_id: z
      .uuid()
      .meta({
        description:
          'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
      })
      .exactOptional(),
    transfer_type: TransferTypeSchema,
  })
  .meta({
    description:
      '[See main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#creating-a-transfer-entity)',
  })

export type CreateTransferRequest = z.infer<typeof CreateTransferRequestSchema>

export const CreateWatchlistRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The watchlist name' }),
    symbols: z
      .array(z.string().meta({ examples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'] }))
      .meta({
        description:
          'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
      }),
  })
  .meta({
    description:
      'This model represents the fields you can specify when Creating or Updating/Replacing a Watchlist',
  })

export type CreateWatchlistRequest = z.infer<typeof CreateWatchlistRequestSchema>

export const CryptoTransferStatusSchema = z
  .enum(['PROCESSING', 'FAILED', 'COMPLETE'])
  .meta({ examples: ['PROCESSING'] })

export type CryptoTransferStatus = z.infer<typeof CryptoTransferStatusSchema>

export const CryptoTransferSchema = z
  .object({
    amount: z
      .string()
      .meta({ description: 'Amount of transfer denominated in the underlying crypto asset' })
      .exactOptional(),
    asset: z
      .string()
      .meta({ description: 'Symbol of crypto asset for given transfer (e.g. BTC)' })
      .exactOptional(),
    chain: z
      .string()
      .meta({ description: 'Underlying network for given transfer' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when transfer was created' })
      .exactOptional(),
    direction: TransferDirectionSchema.exactOptional(),
    fees: z.string().exactOptional(),
    from_address: z
      .string()
      .meta({ description: 'Originating address of the transfer' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'The crypto transfer ID' }).exactOptional(),
    network_fee: z.string().exactOptional(),
    status: CryptoTransferStatusSchema.exactOptional(),
    to_address: z
      .string()
      .meta({ description: 'Destination address of the transfer' })
      .exactOptional(),
    tx_hash: z
      .string()
      .meta({ description: 'On-chain transaction hash (e.g. 0xabc...xyz)' })
      .exactOptional(),
    usd_value: z
      .string()
      .meta({ description: 'Equivalent USD value at time of transfer' })
      .exactOptional(),
  })
  .meta({
    description:
      "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
  })

export type CryptoTransfer = z.infer<typeof CryptoTransferSchema>

export const CryptoWalletSchema = z.object({
  address: z.string().exactOptional(),
  chain: z.string().exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp (RFC3339) of account creation.' })
    .exactOptional(),
})

export type CryptoWallet = z.infer<typeof CryptoWalletSchema>

export const DailyCashInterestSchema = z.object({
  account_accrued_interest: z
    .string()
    .meta({ examples: ['1.2152'] })
    .exactOptional(),
  account_id: z
    .uuid()
    .meta({ examples: ['02e5c5ba-36d2-467a-8699-81dc24271291'] })
    .exactOptional(),
  account_rate_bps: z
    .int()
    .meta({ examples: [423] })
    .exactOptional(),
  apr_tier_id: z
    .uuid()
    .meta({ examples: ['13d149c8-d620-43e0-978b-88af8abb2ef1'] })
    .exactOptional(),
  apr_tier_name: z
    .string()
    .meta({ examples: ['gold'] })
    .exactOptional(),
  cash_balance: z
    .string()
    .meta({ examples: ['10485.76'] })
    .exactOptional(),
  correspondent_fee: z
    .string()
    .meta({ examples: ['0.0718'] })
    .exactOptional(),
  correspondent_rate_bps: z
    .int()
    .meta({ examples: [25] })
    .exactOptional(),
  currency: z
    .string()
    .meta({ examples: ['USD'] })
    .exactOptional(),
  date: z.iso
    .date()
    .meta({ examples: ['2024-09-27'] })
    .exactOptional(),
})

export type DailyCashInterest = z.infer<typeof DailyCashInterestSchema>

export const DailyTradingLimitSchema = z
  .object({
    cash_held: z
      .string()
      .meta({
        description:
          'Cash reserved for open cash-secured put positions. Only present in the response when the correspondent has at least one open cash-secured put; the field is omitted from the response otherwise (including for options-enabled correspondents with no open cash-secured puts).',
        examples: ['20000'],
      })
      .exactOptional(),
    correspondent: z
      .string()
      .meta({ description: 'The correspondent code the limits apply to.', examples: ['EXMP'] })
      .exactOptional(),
    daily_net_limit: z
      .string()
      .meta({
        description:
          'The daily net buying limit for the correspondent; further buying is halted once the in_use_limit limit reaches this value.',
        examples: ['1000000'],
      })
      .exactOptional(),
    executed_buys: z
      .string()
      .meta({
        description:
          'Cumulative cash value of executed buy activity contributing to the in-use limit since the last reset.',
        examples: ['55'],
      })
      .exactOptional(),
    executed_sells: z
      .string()
      .meta({
        description:
          'Cumulative cash value of executed sell activity offsetting the in-use limit since the last reset.',
        examples: ['0'],
      })
      .exactOptional(),
    in_use_limit: z
      .string()
      .meta({
        description:
          'Real-time net amount currently consuming the daily limit. Equal to `executed_buys` − `executed_sells` + `open_buys` − `open_sells` (+ `cash_held` when a cash-secured put is open). Resets at the start of the next trading day at 8.00 PM ET.',
        examples: ['55'],
      })
      .exactOptional(),
    open_buys: z
      .string()
      .meta({
        description:
          'Reserved cash value of currently open buy orders (limit price for limit orders, notional or estimated mid for market orders) contributing to the in-use limit.',
        examples: ['0'],
      })
      .exactOptional(),
    open_sells: z
      .string()
      .meta({
        description:
          'Reserved cash value of currently open sell orders offsetting the in-use limit.',
        examples: ['0'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Correspondent-level daily net buying limit and the real-time amount currently consuming it.',
  })

export type DailyTradingLimit = z.infer<typeof DailyTradingLimitSchema>

export const DemoFundingTransferSchema = z.object({
  amount: z.string().exactOptional(),
  currency: z.string().exactOptional(),
  receiver_account_number: z.string().exactOptional(),
  receiver_routing_code: z.string().exactOptional(),
})

export type DemoFundingTransfer = z.infer<typeof DemoFundingTransferSchema>

export const DoNotExerciseRequestSchema = z
  .object({})
  .meta({
    description:
      'Request to submit a do-not-exercise (DNE) instruction for an option contract for an account.\nThe request body is empty. A successful request will mark the entire position as do not exercise.',
  })

export type DoNotExerciseRequest = z.infer<typeof DoNotExerciseRequestSchema>

export const DoNotExerciseResponseSchema = z
  .object({})
  .meta({
    description:
      'Response to a do-not-exercise request.\nA 200 response indicates that the entire position is set as do not exercise.\nThe response body is empty.',
  })

export type DoNotExerciseResponse = z.infer<typeof DoNotExerciseResponseSchema>

export const EoDCashInterestReportResponseSchema = z.object({
  interest: z.array(DailyCashInterestSchema).exactOptional(),
  next_page_token: z
    .string()
    .nullable()
    .meta({ examples: ['293639be-8807-423f-b00d-68c781e8bb56'] })
    .exactOptional(),
})

export type EoDCashInterestReportResponse = z.infer<typeof EoDCashInterestReportResponseSchema>

export const ErrorSchema = z.object({
  code: z
    .number()
    .meta({
      description:
        'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
    }),
  message: z.string().meta({ description: 'Human-readable reason for the rejection.' }),
})

export type Error = z.infer<typeof ErrorSchema>

export const ExerciseRequestSchema = z
  .object({
    commission: z
      .string()
      .meta({
        description: 'The commission you want to collect from the user. (notional amount)',
        examples: ['0.25'],
      })
      .exactOptional(),
    qty: z
      .string()
      .meta({
        description:
          'The number of contracts to exercise. If not provided, all contracts will be exercised.',
        examples: ['1'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to exercise an option contract for an account.\nThis can be omitted or left empty, but it also allows for optionally charging a commission for exercising or\nspecifying a specific quantity of contracts to exercise (rather than the full quantity of contracts held).',
  })

export type ExerciseRequest = z.infer<typeof ExerciseRequestSchema>

export const ExerciseResponseSchema = z
  .object({
    qty_exercised: z
      .string()
      .meta({ description: 'The total quantity of contracts exercised.' })
      .exactOptional(),
    qty_remaining: z
      .string()
      .meta({ description: 'The total quantity of contracts remaining after the exercise.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response to an exercise request.\nThis will return the total quantity of contracts exercised as well as the quantity of remaining contracts.',
  })

export type ExerciseResponse = z.infer<typeof ExerciseResponseSchema>

export const FPSLInterestSchema = z
  .object({
    customer: z
      .string()
      .meta({ description: 'The interest accrued by the customer.', examples: ['1.23'] }),
    partner: z
      .string()
      .meta({ description: 'The interest accrued by the partner.', examples: ['1.65'] }),
  })
  .meta({
    description:
      'FPSL interest split between the customer and the partner.\nInterest may be adjusted retroactively at any time until interests are finalized for the month.\n',
  })

export type FPSLInterest = z.infer<typeof FPSLInterestSchema>

export const FPSLAnalyticsLoansResponseSchema = z
  .object({
    account_number: z
      .string()
      .meta({ description: "Account's number at Alpaca", examples: ['286873545'] }),
    in_progress_lending_activities: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The number of FPSL lending activities currently in progress for the account.',
        examples: [2],
      }),
    interest: FPSLInterestSchema.meta({
      description:
        'The accumulated interest totals for all loans in the date range.\nTotals may be adjusted retroactively at any time until interests are finalized for the month.\n',
      examples: [{ customer: '8.61', partner: '11.55' }],
    }),
    total_lending_activities: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The total number of FPSL lending activities for the account within the specified date range.',
        examples: [7],
      }),
  })
  .meta({
    description:
      'Aggregated FPSL interest and loan-activity counts for one account over a date range.\n',
  })

export type FPSLAnalyticsLoansResponse = z.infer<typeof FPSLAnalyticsLoansResponseSchema>

export const FPSLErrorSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Internal Server Error'] })
      .exactOptional(),
  })
  .meta({ description: 'FPSL API error response' })

export type FPSLError = z.infer<typeof FPSLErrorSchema>

export const FPSLLoanSchema = z
  .object({
    account_id: z
      .string()
      .meta({
        description: "Account's ID at Alpaca",
        examples: ['06d83e79-5bea-4ce9-a362-a25251a700ec'],
      }),
    account_number: z
      .string()
      .meta({ description: "Account's number at Alpaca", examples: ['286873545'] }),
    collateral: z
      .string()
      .meta({ description: 'The collateral posted for the loan.', examples: ['1161.015'] }),
    correspondent: z.string().meta({ description: "Account's correspondent", examples: ['LPCA'] }),
    date: z.iso.date().meta({ examples: ['2025-03-21'] }),
    interest: FPSLInterestSchema.meta({
      description:
        "The loan's interest details.\nPlease note that the object might not be set if interest has not yet been calculated for the loan.\nAdditionally, interest details may be adjusted retroactively at any time until interests are finalized for the month.\nThe loan's changed `updated_at` field can indicate such an adjustment.\n",
    }).exactOptional(),
    market_value: z
      .string()
      .meta({
        description: 'The total market value of the shares on loan.',
        examples: ['1138.25'],
      }),
    quantity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of shares in the loan. This may be less than the total number of eligible shares held by the account.',
        examples: [5],
      }),
    symbol: z
      .string()
      .meta({ description: 'Stock/Ticker symbol of a stock or security', examples: ['AAPL'] }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp of the last update to this loan in RFC-3339 format with microsecond precision with timezone.\nAn updated value may indicate adjusted interest values.\n',
        examples: ['2025-03-21T15:54:19.857034+01:00'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A loan of a security by an account on a date.' })

export type FPSLLoan = z.infer<typeof FPSLLoanSchema>

export const FPSLTierSchema = z.object({
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The timestamp the FPSL tier was created, in RFC 3339 format.',
      examples: ['2024-09-16T20:06:32.207729Z'],
    })
    .exactOptional(),
  customer_split: z
    .number()
    .meta({
      description:
        'Percentage of the customer split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
      examples: [0.25],
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the FPSL tier',
      examples: ['150df7eb-31e7-46b3-8848-a54ca21ff3bc'],
    })
    .exactOptional(),
  market: z
    .string()
    .meta({ description: 'The market of the FPSL tier', examples: ['US'] })
    .exactOptional(),
  partner_split: z
    .number()
    .meta({
      description:
        'Percentage of the partner split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
      examples: [0.3],
    })
    .exactOptional(),
  tier_name: z
    .string()
    .meta({ description: 'The name of the FPSL tier', examples: ['gold'] })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The timestamp of the last update to the FPSL tier, in RFC 3339 format.',
      examples: ['2024-09-16T20:06:32.207729Z'],
    })
    .exactOptional(),
})

export type FPSLTier = z.infer<typeof FPSLTierSchema>

export const FeePaymentTypeSchema = z
  .literal('invoice')
  .meta({ description: 'Status:\n * `invoice`\n' })

export type FeePaymentType = z.infer<typeof FeePaymentTypeSchema>

export const FeeTypeSchema = z
  .enum([
    'withdrawal_fee',
    'fx_fee',
    'network_fee',
    'deposit_fee',
    'ach_return_fee',
    'parnter_fee',
    'alpaca_fee',
  ])
  .meta({
    description:
      'Status:\n  * `withdrawal_fee`: Withdrawal fee\n  * `fx_fee`: FX Fee\n  * `network_fee`\n  * `deposit_fee`\n  * `ach_return_fee`\n  * `parnter_fee`\n  * `alpaca_fee`\n',
  })

export type FeeType = z.infer<typeof FeeTypeSchema>

export const FundingDetailRoutingCodeTypeSchema = z
  .enum(['BIC', 'ACH_ROUTING', 'ABA', 'ROUTING', 'SORT_CODE'])
  .meta({
    description:
      'Status:\n * `BIC`: bic_swift\n * `ACH`: ach_routing_code\n * `ABA`: aba\n * `ROUTING`: routing_code\n * `SORT_CODE`: sort_code\n',
  })

export type FundingDetailRoutingCodeType = z.infer<typeof FundingDetailRoutingCodeTypeSchema>

export const FundingDetailSchema = z
  .object({
    account_holder_name: z.string().exactOptional(),
    account_number: z.string().exactOptional(),
    account_number_type: z.string().exactOptional(),
    bank_address: z.string().exactOptional(),
    bank_country: z.string().exactOptional(),
    bank_name: z.string().exactOptional(),
    currency: z.string().exactOptional(),
    payment_type: FundingDetailPaymentTypeSchema.exactOptional(),
    routing_code: z.string().exactOptional(),
    routing_code_type: FundingDetailRoutingCodeTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Gets funding details that can be used to settle and collect funds in each available currency.\n',
  })

export type FundingDetail = z.infer<typeof FundingDetailSchema>

export const FundingWalletRecipientBankSchema = z.object({
  account_number: z.string().meta({ description: 'Bank account number.' }).exactOptional(),
  bic_swift: z.string().meta({ description: 'BIC/SWIFT code' }).exactOptional(),
  city: z.string().meta({ description: 'City' }).exactOptional(),
  company_name: z.string().exactOptional(),
  country: z.string().meta({ description: 'Two-letter ISO country code.' }).exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the beneficiary record was created.' })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        "Currency in which money is held in the beneficiary's bank account. Three-digit currency code.",
    })
    .exactOptional(),
  first_name: z.string().exactOptional(),
  iban: z.string().meta({ description: 'IBAN code' }).exactOptional(),
  id: z.uuid().exactOptional(),
  last_name: z.string().exactOptional(),
  payment_types: z.array(FundingDetailPaymentTypeSchema).exactOptional(),
  postal_code: z.string().meta({ description: 'Postal code' }).exactOptional(),
  routing_code: z.string().meta({ description: 'Value for "routing_code_type".' }).exactOptional(),
  routing_code_type: z
    .string()
    .meta({ description: 'Local payment routing system.' })
    .exactOptional(),
  state_or_province: z.string().meta({ description: 'State or province.' }).exactOptional(),
  street_address: z.string().exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date the beneficiary record was last updated.' })
    .exactOptional(),
})

export type FundingWalletRecipientBank = z.infer<typeof FundingWalletRecipientBankSchema>

export const FundingWalletTransferDirectionSchema = z
  .enum(['incoming', 'outgoing'])
  .meta({
    description: 'Status:\n * `incoming`: incoming amount\n * `outgoing`: outgoing amount\n',
  })

export type FundingWalletTransferDirection = z.infer<typeof FundingWalletTransferDirectionSchema>

export const TransferFeeSchema = z.object({
  amount: z.string(),
  currency: CurrencySchema,
  payment_type: FeePaymentTypeSchema,
  type: FeeTypeSchema,
})

export type TransferFee = z.infer<typeof TransferFeeSchema>

export const FundingWalletTransferStatusSchema = z
  .enum(['PENDING', 'CANCELED', 'EXECUTED', 'FAILED', 'COMPLETE'])
  .meta({
    description:
      'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETE`: Transfer has settled\n',
  })

export type FundingWalletTransferStatus = z.infer<typeof FundingWalletTransferStatusSchema>

export const UsdSchema = z.object({ amount: z.string() })

export type Usd = z.infer<typeof UsdSchema>

export const FundingWalletTransferSchema = z.object({
  account_id: z.uuid().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  direction: FundingWalletTransferDirectionSchema.exactOptional(),
  fees: z.array(TransferFeeSchema).exactOptional(),
  id: z.uuid().exactOptional(),
  original_amount: z
    .string()
    .meta({
      description:
        '**Deprecation notice:**\nUse `total_amount` for the actual amount debited from the account.\n\nSince: 2026-09-22\nSunset: 2026-12-21\n\n---\n\nThe amount you should expect to receive, calculated as requested amount - fees.',
      deprecated: true,
    })
    .exactOptional(),
  original_currency: z
    .string()
    .meta({ description: 'The currency of the withdrawn amount, 3-letter ISO code' })
    .exactOptional(),
  payment_type: FundingDetailPaymentTypeSchema.exactOptional(),
  requested_amount: z
    .string()
    .meta({ description: 'The amount requested when the transfer was created.' })
    .exactOptional(),
  status: FundingWalletTransferStatusSchema.exactOptional(),
  total_amount: z
    .string()
    .meta({
      description:
        'The total amount moved for the transfer. For outgoing transfers with fees added on top, this is the requested amount plus fees (the total debited from the account). For fee-inclusive outgoing withdrawals, fees are taken out of the requested amount, so this equals requested_amount. For incoming transfers, this is the requested amount credited to the account.',
    })
    .exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  usd: UsdSchema.exactOptional(),
})

export type FundingWalletTransfer = z.infer<typeof FundingWalletTransferSchema>

export const IFFeeTypeSchema = z
  .enum(['partner', 'alpaca'])
  .meta({
    description:
      'Status:\n * `partner`: The fee on a transfer that was allocated to the partner\n * `alpaca`: The fee on a transfer that was allocated to Alpaca\n',
  })

export type IFFeeType = z.infer<typeof IFFeeTypeSchema>

export const IFFeeSchema = z.object({ amount: z.string(), id: z.uuid(), type: IFFeeTypeSchema })

export type IFFee = z.infer<typeof IFFeeSchema>

export const IPOEventSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({
        description:
          'The account this event applies to. Only populated for `Allocation` events; omitted for system-wide verbs (`Offering`, `OfferingUpdate`, `Prospectus`, `SixtyMinMail`, `OfferingCancellation`).\n',
      })
      .exactOptional(),
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp the event was emitted by the streaming service.' }),
    correspondent: z
      .string()
      .meta({
        description:
          'The correspondent that owns the account. Only populated for `Allocation` events.\n',
        examples: ['COR1'],
      })
      .exactOptional(),
    event_id: z
      .ulid()
      .meta({
        description:
          'Lexically sortable, monotonically increasing identifier for this event. Use this value with `since_id`/`until_id` to resume the stream from a known point.',
      }),
    offering_reference: z
      .string()
      .meta({
        description:
          'The IPO offering this event refers to. Use this value with `GET /v1/ipos/{offering_reference}` to fetch the full offering metadata.\n',
        examples: ['FI111225'],
      }),
    payload: z
      .object({})
      .meta({
        description:
          'Verb-specific payload. The shape varies by `verb` - see schema description and `components/examples` for the structure of each. **Omitted entirely for `OfferingCancellation`.**\n',
      })
      .exactOptional(),
    received_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Timestamp the upstream event was first received by Alpaca's IPO ingestion pipeline (before fanout).",
      }),
    verb: z
      .enum([
        'Allocation',
        'Offering',
        'OfferingUpdate',
        'Prospectus',
        'SixtyMinMail',
        'OfferingCancellation',
      ])
      .meta({ description: 'The IPO event type. Determines the shape of `payload`.' }),
  })
  .meta({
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
  })

export type IPOEvent = z.infer<typeof IPOEventSchema>

export const IPOOfferingSchema = z
  .object({
    anticipated_shares: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Anticipated total share count for the offering, when known.' })
      .exactOptional(),
    availability: z
      .enum(['available', 'not_available', 'closed'])
      .meta({
        description:
          'Whether the offering is currently accepting orders.\n- `available` - accepting new orders.\n- `not_available` - not yet open for orders.\n- `closed` - no longer accepting orders.\n\nNote: the IPO Events Stream uses a different casing for the analogous `payload.available_to_order` field on `Offering`/`OfferingUpdate` events (`Available`, `NotAvailable`, `Closed`).\n',
        examples: ['available'],
      }),
    cusip_id: z
      .string()
      .meta({ description: 'CUSIP identifier of the offering.', examples: ['123456789'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A longer human-readable description of the offering, when available.' })
      .exactOptional(),
    ipo_reference: z
      .string()
      .meta({
        description:
          'The unique offering identifier used across the IPO Events Stream and `/v1/ipos/{offering_reference}`. Note that this value is also used as the path parameter, where it is named `offering_reference`.\n',
        examples: ['FI111225'],
      }),
    logo_small: z
      .string()
      .meta({ description: 'URL to a small logo asset for the issuer.' })
      .exactOptional(),
    max_price: z
      .string()
      .meta({ description: 'Upper bound of the indicated price range.', examples: ['42'] }),
    max_ticket_size: z
      .string()
      .meta({ description: 'Maximum allowed order amount.' })
      .exactOptional(),
    min_price: z
      .string()
      .meta({ description: 'Lower bound of the indicated price range.', examples: ['42'] }),
    min_ticket_size: z
      .string()
      .meta({ description: 'Minimum allowed order amount.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The official name of the offering.', examples: ['Example Corp'] }),
    no_new_orders: z
      .boolean()
      .meta({
        description:
          'When `true`, the offering is in its 60-minute pricing window and is not accepting new orders. This mirrors the `SixtyMinMail` event on the IPO Events Stream.\n',
        examples: [false],
      }),
    offering_type: z
      .string()
      .meta({ description: 'The type of offering. Currently always `IPO`.', examples: ['IPO'] }),
    prospectus_url: z
      .string()
      .meta({
        description:
          'URL to the prospectus document. Mirrors the `prospectus_url` payload of the corresponding `Prospectus` event on the IPO Events Stream.\n',
      })
      .exactOptional(),
    settlement_date: z.iso
      .date()
      .meta({ description: 'Anticipated settlement date.' })
      .exactOptional(),
    ticker_symbol: z
      .string()
      .meta({
        description:
          'The ticker symbol that will be used once the security begins trading on the secondary market.',
        examples: ['EXMP'],
      })
      .exactOptional(),
    trade_date: z.iso
      .date()
      .meta({ description: 'Anticipated first trading date on the secondary market.' })
      .exactOptional(),
    underwriters: z
      .array(z.string())
      .meta({ description: 'List of underwriter names participating in the offering.' })
      .exactOptional(),
    unit_step_size: z
      .string()
      .meta({ description: 'The minimum increment in which order quantities can be specified.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An IPO (Initial Public Offering) offering exposed via the IPO discovery REST API. Returned by `GET /v1/ipos` and `GET /v1/ipos/{offering_reference}`.\n\nMost IPO lifecycle changes (new offerings, prospectus availability, 60-minute mail, allocations, cancellations) are pushed in real time over the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
  })

export type IPOOffering = z.infer<typeof IPOOfferingSchema>

export const IPOOfferingListResponseSchema = z
  .object({
    data: z
      .array(IPOOfferingSchema)
      .meta({ description: 'The page of IPO offerings matching the query.' }),
    next_page_token: z
      .string()
      .nullable()
      .meta({
        description:
          'Opaque cursor for the next page of results. When `null`, there are no further pages. Pass this value back as the `page_token` query parameter to fetch the next page.\n',
      }),
  })
  .meta({ description: 'Wrapper response returned by `GET /v1/ipos`.' })

export type IPOOfferingListResponse = z.infer<typeof IPOOfferingListResponseSchema>

export const IPOOfferingResponseSchema = z
  .object({ data: IPOOfferingSchema })
  .meta({ description: 'Wrapper response returned by `GET /v1/ipos/{offering_reference}`.' })

export type IPOOfferingResponse = z.infer<typeof IPOOfferingResponseSchema>

export const InstantFundingStatusSchema = z
  .enum(['PENDING', 'CANCELED', 'EXECUTED', 'FAILED', 'COMPLETED'])
  .meta({
    description:
      'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `EXECUTED`: All fees (including Partner fee) are transacted\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETED`: All transactions are settled\n',
  })

export type InstantFundingStatus = z.infer<typeof InstantFundingStatusSchema>

export const InterestSchema = z.object({
  amount: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  date: z.iso.date(),
  id: z.uuid(),
  reconciled_at: z.iso.datetime({ offset: true }),
  status: InstantFundingStatusSchema,
})

export type Interest = z.infer<typeof InterestSchema>

export const InstantFundingSchema = z.object({
  account_no: z.string(),
  amount: z.string(),
  created_at: z.iso.datetime({ offset: true }),
  deadline: z.iso.date(),
  fees: z.array(IFFeeSchema),
  id: z.uuid(),
  interests: z.array(InterestSchema),
  remaining_payable: z.string(),
  source_account_no: z.string(),
  status: InstantFundingStatusSchema,
  system_date: z.iso.date(),
  total_interest: z.string(),
})

export type InstantFunding = z.infer<typeof InstantFundingSchema>

export const IssueOAuthTokenResponseSchema = z
  .object({
    access_token: z.string().meta({ description: 'OAuth token' }),
    scope: z.string().meta({ description: "Token's scope" }),
    token_type: z.literal('Bearer').meta({ description: 'Always `Bearer`', examples: ['Bearer'] }),
  })
  .meta({
    description: '',
    examples: [
      {
        access_token: '87586f14-c3f4-4912-b107-f75bc17ff87a',
        scope: 'general',
        token_type: 'Bearer',
      },
    ],
  })

export type IssueOAuthTokenResponse = z.infer<typeof IssueOAuthTokenResponseSchema>

export const JITLedgerAccountSchema = z
  .object({
    created_at: z.string().meta({ description: 'Creation time in UNIX format' }).exactOptional(),
    id: z.string().meta({ description: 'The ledger ID' }).exactOptional(),
    ledger_name: z.string().meta({ description: 'The ledger name' }).exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        created_at: '1653532627',
        id: '2896b9e2-3198-44cd-a08e-4cc4079aee33',
        ledger_name: 'Securities JIT IN',
        status: 'active',
      },
    ],
  })

export type JITLedgerAccount = z.infer<typeof JITLedgerAccountSchema>

export const JITReportDownloadURLSchema = z.object({
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Timestamp when the signed URL expires.',
      examples: ['2026-04-14T23:55:00Z'],
    }),
  filename: z
    .string()
    .meta({
      description: 'Name of the generated report file.',
      examples: ['ALPC-2026-04-14-common_stock-detail.csv'],
    }),
  url: z.url().meta({ description: 'Temporary signed URL used to download the report.' }),
})

export type JITReportDownloadURL = z.infer<typeof JITReportDownloadURLSchema>

export const JITReportTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "Report file to retrieve. Availability depends on the correspondent's JIT configuration. The `_v2` suffix identifies a file format, not JIT generation v2.",
    examples: ['gross_summary_v2'],
  })

export type JITReportType = z.infer<typeof JITReportTypeSchema>

export const JournalSchema = z
  .xor([
    z.intersection(JNLCSchema, z.object({ entry_type: z.literal('JNLC') })),
    z.intersection(JNLSSchema, z.object({ entry_type: z.literal('JNLS') })),
  ])
  .meta({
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
  })

export type Journal = z.infer<typeof JournalSchema>

export const JournalStatusFromSchema = z
  .xor([JournalStatusSchema, z.literal('')])
  .meta({
    description:
      'Previous journal status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
  })

export type JournalStatusFrom = z.infer<typeof JournalStatusFromSchema>

export const JournalStatusEventSchema = z
  .object({
    at: z.iso.datetime({ offset: true }).min(1).meta({ description: 'Timestamp of event' }),
    entry_type: JournalEntryTypeSchema,
    event_id: z
      .int()
      .meta({
        description:
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
      })
      .exactOptional(),
    event_ulid: z
      .ulid()
      .meta({ description: 'lexically sortable, monotonically increasing character array' }),
    journal_id: z.uuid().meta({ description: 'The UUID of the related Journal' }),
    status_from: JournalStatusFromSchema,
    status_to: JournalStatusSchema,
  })
  .meta({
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
  })

export type JournalStatusEvent = z.infer<typeof JournalStatusEventSchema>

export const JournalStatusEventV2Schema = z
  .object({
    at: z.iso.datetime({ offset: true }).min(1).meta({ description: 'Timestamp of event' }),
    batch_error_message: z
      .string()
      .meta({
        description:
          'If journal submitted in batch (that is, idempotency_key_type is batch), this is the error message of the batch journal execution.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the journal event when submitted',
        examples: ['Journal of cash between accounts'],
      })
      .exactOptional(),
    entry_type: JournalEntryTypeSchema,
    event_id: z
      .ulid()
      .meta({ description: 'lexically sortable, monotonically increasing character array' }),
    idempotency_key: z
      .uuid()
      .meta({ description: 'The idempotency key of the journal event' })
      .exactOptional(),
    idempotency_key_type: z
      .enum(['single', 'batch'])
      .meta({ description: 'The type of idempotency key' })
      .exactOptional(),
    journal_id: z.uuid().meta({ description: 'The UUID of the related Journal' }),
    status_from: JournalStatusFromSchema,
    status_to: JournalStatusSchema,
  })
  .meta({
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
  })

export type JournalStatusEventV2 = z.infer<typeof JournalStatusEventV2Schema>

export const ListAPRTiersResponseSchema = z
  .object({
    apr_tiers: z
      .array(APRTierSchema)
      .meta({ description: 'All configured APR tiers available for assignment to accounts' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a successful request for a list of APR tiers.\n' })

export type ListAPRTiersResponse = z.infer<typeof ListAPRTiersResponseSchema>

export const ListFPSLLoansResponseSchema = z
  .object({
    loans: z
      .array(FPSLLoanSchema)
      .meta({ description: 'All FPSL loans matching the filter criteria' }),
    next_page_token: z
      .string()
      .nullable()
      .meta({
        description:
          'The token to use to retrieve the next page of results. If `null`, there are no more pages.\n',
      }),
  })
  .meta({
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
  })

export type ListFPSLLoansResponse = z.infer<typeof ListFPSLLoansResponseSchema>

export const ListFundingDetailsSchema = z.object({
  funding_details: z.array(FundingDetailSchema).exactOptional(),
})

export type ListFundingDetails = z.infer<typeof ListFundingDetailsSchema>

export const ListSortBySchema = z.enum(['created_at', 'amount', 'deadline'])

export type ListSortBy = z.infer<typeof ListSortBySchema>

export const ListTransfersResponseSchema = z.object({
  transfers: z.array(FundingWalletTransferSchema).exactOptional(),
})

export type ListTransfersResponse = z.infer<typeof ListTransfersResponseSchema>

export const NextPageTokenSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
    examples: ['MTAwMA=='],
  })

export type NextPageToken = z.infer<typeof NextPageTokenSchema>

export const NonTradeActivityEventSchema = z
  .object({
    account_id: z.uuid().meta({ description: 'Account UUID' }),
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of when the event was emitted' }),
    cusip: z
      .string()
      .meta({
        description: 'CUSIP the event is associated with, not present when no CUSIP is applicable',
        examples: ['037833100'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Additional information about the event, empty string if not applicable',
        examples: ['Example description'],
      }),
    entry_type: z
      .string()
      .meta({
        description: 'Type of entry for e.g JNLC, FEE, INT, DIVNRA etc',
        examples: ['JNLC'],
      }),
    event_id: z
      .int()
      .meta({ description: 'Monotonically increasing 64bit integer' })
      .exactOptional(),
    event_ulid: z
      .ulid()
      .meta({ description: 'lexically sortable, monotonically increasing character array' }),
    id: z.uuid().meta({ description: 'Record UUID' }),
    net_amount: z
      .number()
      .meta({ description: 'Net amount if applicable, 0 otherwise', examples: [1] }),
    per_share_amount: z
      .number()
      .meta({ description: 'Per share amount if applicable', examples: [0.3] })
      .exactOptional(),
    price: z
      .string()
      .meta({ description: 'Price if applicable.', examples: ['0.38921'] })
      .exactOptional(),
    qty: z
      .number()
      .meta({ description: 'Quantity of the stock affected. 0 for cash events' })
      .exactOptional(),
    settle_date: z.iso.date().meta({ description: 'Date of settlement if applicable' }),
    status: z
      .enum(['executed', 'correct', 'canceled', 'pending'])
      .meta({
        description:
          'Status of the event. `pending` is an internal/preprocessing status for journal-type NTAs and is only emitted when the subscriber opts in with `include_preprocessing=true`.\n',
        examples: ['executed'],
      })
      .exactOptional(),
    symbol: z
      .string()
      .meta({
        description:
          'Symbol the event is associated with, empty string when no symbol is applicable',
        examples: ['AAPL'],
      })
      .exactOptional(),
    system_date: z.iso.date().meta({ description: 'Date of the event recorded in the system' }),
  })
  .meta({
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
  })

export type NonTradeActivityEvent = z.infer<typeof NonTradeActivityEventSchema>

export const OAuthTokenRequestSchema = z
  .object({
    account_id: z.uuid().meta({ description: 'end-user account ID' }),
    client_id: z.string().meta({ description: 'OAuth client ID' }),
    client_secret: z.string().meta({ description: 'OAuth client secret' }),
    redirect_uri: z.string().meta({ description: 'redirect URI for the OAuth flow' }),
    scope: z.string().meta({ description: 'scopes requested by the OAuth flow' }),
  })
  .meta({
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
  })

export type OAuthTokenRequest = z.infer<typeof OAuthTokenRequestSchema>

export const OathClientResponseSchema = z
  .object({
    client_id: z.string().meta({ description: 'OAuth client id' }).exactOptional(),
    description: z.string().exactOptional(),
    live_trading_approved: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    name: z.string().meta({ description: 'Broker name (your name)' }).exactOptional(),
    privacy_policy: z.string().meta({ description: 'URL of Privacy Policy' }).exactOptional(),
    redirect_uri: z.array(z.string()).exactOptional(),
    status: z
      .enum(['ACTIVE', 'DISABLED'])
      .meta({ description: 'ACTIVE or DISABLED', examples: ['ACTIVE'] })
      .exactOptional(),
    terms_of_use: z.string().meta({ description: 'URL of Terms of Use' }).exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({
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
  })

export type OathClientResponse = z.infer<typeof OathClientResponseSchema>

export const OnfidoSDKOutcomeSchema = z
  .enum(['NOT_STARTED', 'USER_EXITED', 'SDK_ERROR', 'USER_COMPLETED'])
  .meta({
    description:
      '"NOT_STARTED"\tThe user has not started the SDK flow yet. outcome is set to this default value upon token generation\n"USER_EXITED"\tThe user exited the SDK flow\n"SDK_ERROR"\tAn error occurred in the SDK flow\n"USER_COMPLETED"\tThe user completed the SDK flow',
  })

export type OnfidoSDKOutcome = z.infer<typeof OnfidoSDKOutcomeSchema>

export const OptionDeliverableSchema = z.object({
  allocation_percentage: z
    .string()
    .meta({
      description:
        'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
      examples: ['100'],
    }),
  amount: z
    .string()
    .meta({
      description:
        'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
      examples: ['100'],
    }),
  asset_id: z
    .string()
    .meta({
      description:
        'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
      examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
    })
    .exactOptional(),
  delayed_settlement: z
    .boolean()
    .meta({
      description:
        'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
      examples: [false],
    }),
  settlement_method: z
    .enum(['BTOB', 'CADF', 'CAFX', 'CCC'])
    .meta({
      description:
        'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
      examples: ['CCC'],
    }),
  settlement_type: z
    .enum(['T+0', 'T+1', 'T+2', 'T+3', 'T+4', 'T+5'])
    .meta({
      description:
        'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
      examples: ['T+2'],
    }),
  symbol: z
    .string()
    .meta({
      description:
        'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
      examples: ['AAPL'],
    }),
  type: z
    .enum(['cash', 'equity'])
    .meta({
      description:
        'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
      examples: ['equity'],
    }),
})

export type OptionDeliverable = z.infer<typeof OptionDeliverableSchema>

export const OptionContractSchema = z.object({
  close_price: z
    .string()
    .meta({ description: 'The close price of the option contract.', examples: ['148.38'] })
    .exactOptional(),
  close_price_date: z.iso
    .date()
    .meta({ description: 'The date of the close price data.', examples: ['2023-12-11'] })
    .exactOptional(),
  deliverables: z
    .array(OptionDeliverableSchema)
    .meta({
      description:
        'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
    })
    .exactOptional(),
  expiration_date: z.iso
    .date()
    .meta({ description: 'The expiration date of the option contract.', examples: ['2025-06-20'] }),
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the option contract.',
      examples: ['98359ef7-5124-49f3-85ea-5cf02df6defa'],
    }),
  multiplier: z
    .string()
    .meta({
      description:
        'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
      examples: ['100'],
    }),
  name: z
    .string()
    .meta({
      description: 'The name of the option contract.',
      examples: ['AAPL Jun 20 2025 100 Call'],
    }),
  open_interest: z
    .string()
    .meta({ description: 'The open interest of the option contract.', examples: ['237'] })
    .exactOptional(),
  open_interest_date: z.iso
    .date()
    .meta({ description: 'The date of the open interest data.', examples: ['2023-12-11'] })
    .exactOptional(),
  ppind: z
    .boolean()
    .meta({
      description:
        'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
      examples: [true],
    }),
  root_symbol: z
    .string()
    .meta({ description: 'The root symbol of the option contract.', examples: ['AAPL'] })
    .exactOptional(),
  size: z
    .string()
    .meta({
      description:
        'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
      examples: ['100'],
    }),
  status: z
    .enum(['active', 'inactive'])
    .meta({ description: 'The status of the option contract.', examples: ['active'] }),
  strike_price: z
    .string()
    .meta({ description: 'The strike price of the option contract.', examples: ['100'] }),
  style: z
    .enum(['american', 'european'])
    .meta({ description: 'The style of the option contract.', examples: ['american'] }),
  symbol: z
    .string()
    .meta({
      description: 'The symbol representing the option contract.',
      examples: ['AAPL250620C00100000'],
    }),
  tradable: z
    .boolean()
    .meta({ description: 'Indicates whether the option contract is tradable.', examples: [true] }),
  type: z
    .enum(['call', 'put'])
    .meta({ description: 'The type of the option contract.', examples: ['call'] }),
  underlying_asset_id: z
    .string()
    .meta({
      description: 'The unique identifier of the underlying asset.',
      examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
    }),
  underlying_symbol: z
    .string()
    .meta({ description: 'The underlying symbol of the option contract.', examples: ['AAPL'] }),
})

export type OptionContract = z.infer<typeof OptionContractSchema>

export const OptionsApprovalRequestSchema = z.object({
  level: z
    .union([z.literal(1), z.literal(2), z.literal(3)])
    .meta({
      description:
        'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      examples: [3],
    })
    .exactOptional(),
})

export type OptionsApprovalRequest = z.infer<typeof OptionsApprovalRequestSchema>

export const OptionsApprovalStatusSchema = z
  .enum(['PENDING', 'APPROVED', 'LOWER_LEVEL_APPROVED', 'REJECTED'])
  .meta({
    description:
      'The request status.\n- PENDING: The request is under review.\n- APPROVED: The request has been successfully approved, the account is now able to trade options.\n- LOWER_LEVEL_APPROVED: The request has been approved for a level lower than the requested one.\n- REJECTED: The request has been rejected.\n',
    examples: ['PENDING'],
  })

export type OptionsApprovalStatus = z.infer<typeof OptionsApprovalStatusSchema>

export const OptionsApprovalResponseSchema = z.object({
  account_id: z
    .uuid()
    .meta({ description: 'The account ID.', examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] })
    .exactOptional(),
  approved_level: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
    .meta({
      description:
        'The option trading level approved for this request. Only present once the request has completed processing.\nNote that a subsequent request may be approved for a different level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles."\n',
      examples: [3],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The time when the request was submitted.',
      examples: ['2021-03-16T18:38:01.942282Z'],
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ description: 'The request ID.', examples: ['88b5f678-fef5-447b-af15-f21e367e6d8c'] })
    .exactOptional(),
  requested_level: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
    .meta({
      description:
        'The request option trading level. 0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      examples: [3],
    })
    .exactOptional(),
  requester: z
    .enum(['CORRESPONDENT', 'ALPACA_ADMIN'])
    .meta({
      description: 'The requester of the options approval request.',
      examples: ['CORRESPONDENT'],
    })
    .exactOptional(),
  status: OptionsApprovalStatusSchema.exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The time when the request was last updated.',
      examples: ['2021-03-16T18:38:01.942282Z'],
    })
    .exactOptional(),
})

export type OptionsApprovalResponse = z.infer<typeof OptionsApprovalResponseSchema>

export const OptionsApprovalsListSchema = z
  .object({
    next_page_token: NextPageTokenSchema.exactOptional(),
    options_approvals: z
      .array(OptionsApprovalResponseSchema)
      .meta({ description: 'An array of options approval requests.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of options approval requests.' })

export type OptionsApprovalsList = z.infer<typeof OptionsApprovalsListSchema>

export const OrderGroupRoleSchema = z
  .enum(['entry', 'take_profit', 'stop_loss'])
  .meta({
    description:
      'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
    examples: ['take_profit'],
  })

export type OrderGroupRole = z.infer<typeof OrderGroupRoleSchema>

export const OrderLegSchema = z.object({
  asset_class: AssetClassSchema.exactOptional(),
  asset_id: z
    .uuid()
    .meta({
      description: 'The asset ID (For options this represents the option contract ID)',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
  canceled_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Can be null', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  client_order_id: z
    .string()
    .max(128)
    .meta({
      description: 'Client unique order ID',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
  commission: z
    .string()
    .meta({
      description: 'The dollar value commission you want to charge the end user.',
      examples: ['3.14'],
    })
    .exactOptional(),
  commission_bps: z
    .string()
    .meta({
      description:
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
      examples: ['10'],
      deprecated: true,
    })
    .exactOptional(),
  commission_type: CommissionTypeSchema.exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when order was entered', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  expired_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Can be null', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  extended_hours: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  failed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Can be null', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  filled_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'Time the order was filled. Can be null if not filled',
      examples: ['2021-03-16T18:38:01.942282Z'],
    })
    .exactOptional(),
  filled_avg_price: z
    .string()
    .nullable()
    .meta({
      description:
        'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
      examples: ['4.2'],
    })
    .exactOptional(),
  filled_qty: z
    .string()
    .meta({ description: 'Filled quantity', examples: ['4.2'] })
    .exactOptional(),
  group_id: z
    .uuid()
    .meta({
      description:
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
    })
    .exactOptional(),
  group_role: OrderGroupRoleSchema.exactOptional(),
  hwm: z
    .string()
    .nullable()
    .meta({
      description:
        'The highest (lowest) market price seen since the trailing stop order was submitted.',
      examples: ['3.14'],
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'Order ID generated by Alpaca',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  legs: z
    .array(z.object({}))
    .max(0)
    .nullable()
    .meta({
      description:
        'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
      examples: [null],
    })
    .exactOptional(),
  limit_price: z
    .string()
    .nullable()
    .meta({ description: 'Limit price', examples: ['3.14'] })
    .exactOptional(),
  notional: z
    .string()
    .nullable()
    .meta({
      description:
        'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
      examples: ['4.2'],
    })
    .exactOptional(),
  order_class: OrderClassSchema.exactOptional(),
  order_type: OrderTypeSchema.exactOptional(),
  position_intent: PositionIntentSchema.exactOptional(),
  qty: z
    .string()
    .nullable()
    .meta({
      description:
        'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
      examples: ['4.2'],
    })
    .exactOptional(),
  replaced_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Can be null', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  replaced_by: z
    .uuid()
    .nullable()
    .meta({
      description: 'The order ID that this order was replaced by. (Can be null)',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
  replaces: z
    .uuid()
    .nullable()
    .meta({
      description: 'The order ID that this order replaces. (Can be null)',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
  settlement_currency: z
    .string()
    .meta({ description: 'Settlement currency of the order. Omitted when the order has none.' })
    .exactOptional(),
  side: OrderSideSchema.exactOptional(),
  status: OrderStatusSchema.exactOptional(),
  stop_price: z
    .string()
    .nullable()
    .meta({ description: 'Stop price', examples: ['3.14'] })
    .exactOptional(),
  submitted_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
      examples: ['2021-03-16T18:38:01.942282Z'],
    })
    .exactOptional(),
  swap_fee_bps: z
    .string()
    .meta({
      description:
        'Fee in basis points on top swap rate charged by the correspondent on every order',
    })
    .exactOptional(),
  swap_rate: z
    .string()
    .meta({
      description:
        'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
    })
    .exactOptional(),
  symbol: z.string().meta({ description: 'The asset symbol', examples: ['AALP'] }),
  time_in_force: TimeInForceSchema.exactOptional(),
  trail_percent: z
    .string()
    .nullable()
    .meta({
      description: 'The percent value away from the high water mark for trailing stop orders.',
      examples: ['5.0'],
    })
    .exactOptional(),
  trail_price: z
    .string()
    .nullable()
    .meta({
      description: 'The dollar value away from the high water mark for trailing stop orders.',
      examples: ['3.14'],
    })
    .exactOptional(),
  type: OrderTypeSchema.exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Time of most recent change to the order',
      examples: ['2021-03-16T18:38:01.942282Z'],
    })
    .exactOptional(),
  usd: z
    .object({})
    .meta({
      description:
        'Nested object to encompass the USD equivalent fields for the local currency fields',
    })
    .exactOptional(),
})

export type OrderLeg = z.infer<typeof OrderLegSchema>

export const OrderSchema = z.object({
  asset_class: AssetClassSchema.exactOptional(),
  asset_id: z
    .uuid()
    .meta({
      description: 'The asset ID (For options this represents the option contract ID)',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
  cancel_requested_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'Time when cancellation or bust was requested (if applicable)',
      examples: ['2021-03-16T18:38:01.942282Z'],
    })
    .exactOptional(),
  canceled_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Can be null', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  client_order_id: z
    .string()
    .max(128)
    .meta({
      description: 'Client unique order ID',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
  commission: z
    .string()
    .meta({ description: 'The dollar value commission for this order.', examples: ['3.14'] })
    .exactOptional(),
  commission_bps: z
    .string()
    .meta({
      description:
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
      examples: ['10'],
      deprecated: true,
    })
    .exactOptional(),
  commission_type: CommissionTypeSchema.exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time when order was entered', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  expired_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Can be null', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  extended_hours: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  failed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Can be null', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  filled_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'Time the order was filled. Can be null if not filled',
      examples: ['2021-03-16T18:38:01.942282Z'],
    })
    .exactOptional(),
  filled_avg_price: z
    .string()
    .nullable()
    .meta({
      description:
        'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
      examples: ['4.2'],
    })
    .exactOptional(),
  filled_qty: z
    .string()
    .meta({ description: 'Filled quantity', examples: ['4.2'] })
    .exactOptional(),
  group_id: z
    .uuid()
    .meta({
      description:
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
    })
    .exactOptional(),
  group_role: OrderGroupRoleSchema.exactOptional(),
  hwm: z
    .string()
    .nullable()
    .meta({
      description:
        'The highest (lowest) market price seen since the trailing stop order was submitted.',
      examples: ['3.14'],
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'Order ID generated by Alpaca',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  legs: z
    .array(OrderLegSchema)
    .nullable()
    .meta({
      description:
        'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null.',
    })
    .exactOptional(),
  limit_price: z
    .string()
    .nullable()
    .meta({ description: 'Limit price', examples: ['3.14'] })
    .exactOptional(),
  notional: z
    .string()
    .nullable()
    .meta({
      description:
        'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
      examples: ['4.2'],
    })
    .exactOptional(),
  order_class: OrderClassSchema.exactOptional(),
  order_type: OrderTypeSchema.exactOptional(),
  position_intent: PositionIntentSchema.exactOptional(),
  qty: z
    .string()
    .nullable()
    .meta({
      description:
        'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
      examples: ['4.2'],
    })
    .exactOptional(),
  replaced_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Can be null', examples: ['2021-03-16T18:38:01.942282Z'] })
    .exactOptional(),
  replaced_by: z
    .uuid()
    .nullable()
    .meta({
      description: 'The order ID that this order was replaced by. (Can be null)',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
  replaces: z
    .uuid()
    .nullable()
    .meta({
      description: 'The order ID that this order replaces. (Can be null)',
      examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    })
    .exactOptional(),
  settlement_currency: z
    .string()
    .meta({ description: 'Settlement currency of the order. Omitted when the order has none.' })
    .exactOptional(),
  side: OrderSideSchema.exactOptional(),
  status: OrderStatusSchema.exactOptional(),
  stop_price: z
    .string()
    .nullable()
    .meta({ description: 'Stop price', examples: ['3.14'] })
    .exactOptional(),
  submitted_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
      examples: ['2021-03-16T18:38:01.942282Z'],
    })
    .exactOptional(),
  swap_fee_bps: z
    .string()
    .meta({
      description:
        'Fee in basis points on top swap rate charged by the correspondent on every order',
    })
    .exactOptional(),
  swap_rate: z
    .string()
    .meta({
      description:
        'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
    })
    .exactOptional(),
  symbol: z.string().meta({ description: 'The asset symbol', examples: ['AALP'] }),
  time_in_force: TimeInForceSchema.exactOptional(),
  trail_percent: z
    .string()
    .nullable()
    .meta({
      description: 'The percent value away from the high water mark for trailing stop orders.',
      examples: ['5.0'],
    })
    .exactOptional(),
  trail_price: z
    .string()
    .nullable()
    .meta({
      description: 'The dollar value away from the high water mark for trailing stop orders.',
      examples: ['3.14'],
    })
    .exactOptional(),
  type: OrderTypeSchema.exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Time of most recent change to the order',
      examples: ['2021-03-16T18:38:01.942282Z'],
    })
    .exactOptional(),
  usd: z
    .object({})
    .meta({
      description:
        'Nested object to encompass the USD equivalent fields for the local currency fields',
    })
    .exactOptional(),
})

export type Order = z.infer<typeof OrderSchema>

export const OrderClosedResponseSchema = z
  .object({
    body: OrderSchema.exactOptional(),
    id: z.uuid().meta({ description: 'UUID of the order that was canceled' }),
    status: z.int().meta({ description: 'Http status code for the attempt to close this Order' }),
  })
  .meta({ description: 'Represents the result of asking the api to cancel an Order.\n' })

export type OrderClosedResponse = z.infer<typeof OrderClosedResponseSchema>

export const OvercontributedIRAAccountSchema = z.object({
  account_id: z.string().meta({ description: 'The account id' }).exactOptional(),
  tax_year: z.number().meta({ description: 'The tax year' }).exactOptional(),
  total_contribution_amount: z
    .number()
    .meta({ description: 'The total contribution amount' })
    .exactOptional(),
})

export type OvercontributedIRAAccount = z.infer<typeof OvercontributedIRAAccountSchema>

export const PartyErrorResponseSchema = z
  .strictObject({
    error: z
      .enum([
        'invalid_request',
        'not_found',
        'unauthorized',
        'forbidden',
        'internal_error',
        'party_not_found',
        'invalid_party_id',
        'email_in_use',
        'rate_limited',
      ])
      .meta({ description: 'Machine-readable error code', examples: ['invalid_request'] }),
    error_description: z
      .string()
      .meta({ description: 'Human-readable error description', examples: ['Validation failed'] })
      .exactOptional(),
    fields: z
      .array(
        z.object({
          error: z
            .string()
            .meta({
              description: 'Error message associated with the field',
              examples: ['must be an authorized signer of the party'],
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description: 'Name of the invalid request field',
              examples: ['signer_party_id'],
            }),
        }),
      )
      .meta({
        description: 'List of invalid request fields, if any',
        examples: [
          [{ error: 'must be an authorized signer of the party', name: 'signer_party_id' }],
        ],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error response returned by party, agreement, document, and verification endpoints.',
  })

export type PartyErrorResponse = z.infer<typeof PartyErrorResponseSchema>

export const RebalancingConditionsResponseSchema = z
  .object({
    day: z
      .string()
      .nullable()
      .meta({
        description:
          'Calendar day. For weekly: monday-friday. For monthly and quarterly: a day of the month from 1 to 31. For annually: MM-DD. null when the condition is not a calendar. Always present.',
        examples: ['1'],
      }),
    percent: z
      .string()
      .nullable()
      .meta({
        description:
          'Drift band threshold as a decimal string, up to two decimal places. null when the condition is not a drift band. Always present.',
        examples: ['5'],
      }),
    sub_type: z
      .string()
      .meta({
        description:
          'For drift_band: absolute or relative. For calendar: weekly, monthly, quarterly, or annually. Empty string for on_portfolio_update, which has no sub-type. Always present.',
        examples: ['absolute'],
      }),
    type: z
      .enum(['drift_band', 'calendar', 'on_portfolio_update'])
      .meta({
        description: 'Condition that triggers automatic rebalancing.',
        examples: ['drift_band'],
      }),
  })
  .meta({
    description:
      'A rebalancing condition as returned on a portfolio. type, sub_type, percent, and day are always present. percent and day are null when they do not apply.',
    examples: [{ day: null, percent: '5', sub_type: 'absolute', type: 'drift_band' }],
  })

export type RebalancingConditionsResponse = z.infer<typeof RebalancingConditionsResponseSchema>

export const PortfolioWeightsSchema = z.object({
  percent: z
    .string()
    .meta({ description: 'Percentage allocated to this weight as a decimal string.' }),
  symbol: z
    .string()
    .nullable()
    .meta({ description: 'Asset symbol. `null` for cash weights. Always present.' }),
  type: z.enum(['cash', 'asset']).meta({ description: 'Type of weight entry in a portfolio.' }),
})

export type PortfolioWeights = z.infer<typeof PortfolioWeightsSchema>

export const PortfolioSchema = z.object({
  cooldown_days: z
    .int()
    .meta({
      description:
        'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
    }),
  created_at: z.string().meta({ description: 'Portfolio creation timestamp' }).exactOptional(),
  description: z.string().meta({ description: 'Text to describe portfolio' }).exactOptional(),
  id: z.string().meta({ description: 'Portfolio ID' }).exactOptional(),
  name: z.string().meta({ description: 'Name of portfolio' }).exactOptional(),
  rebalance_conditions: z
    .array(RebalancingConditionsResponseSchema)
    .meta({
      description:
        'Conditions that trigger automatic rebalancing. Always returned as an array; an empty array means the portfolio has no conditions.',
      examples: [[]],
    }),
  status: z
    .enum(['active', 'inactive', 'needs_adjustment'])
    .meta({ description: 'Current status of portfolio' })
    .exactOptional(),
  updated_at: z.string().meta({ description: 'Portfolio updated timestamp' }).exactOptional(),
  weights: z
    .array(PortfolioWeightsSchema)
    .meta({
      description:
        'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
    })
    .exactOptional(),
})

export type Portfolio = z.infer<typeof PortfolioSchema>

export const PortfolioHistoryTimeframeSchema = z
  .enum(['1D', '1H', '15Min', '5Min', '1Min'])
  .meta({ description: 'An interval, duration, or window of time.', examples: ['15Min'] })

export type PortfolioHistoryTimeframe = z.infer<typeof PortfolioHistoryTimeframeSchema>

export const PortfolioHistorySchema = z
  .object({
    base_value: z
      .number()
      .nullable()
      .meta({ description: 'Basis in dollar of the profit loss calculation.' }),
    base_value_asof: z.iso
      .date()
      .meta({
        description:
          "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
        examples: ['2023-10-20'],
      })
      .exactOptional(),
    cashflow: z
      .record(z.string(), z.array(z.number()))
      .meta({
        description: 'Accumulated value in dollar amount as of the end of each time window.',
      })
      .exactOptional(),
    equity: z
      .array(z.number().nullable())
      .meta({
        description:
          'Equity value of the account in dollar amount as of the end of each time window.',
      }),
    profit_loss: z
      .array(z.number().nullable())
      .meta({ description: 'Profit/loss in dollar from the base value.' }),
    profit_loss_pct: z
      .array(z.number().nullable())
      .meta({
        description: 'Profit/loss in percentage from the base value.',
        examples: [[0.001, 0.002]],
      }),
    timeframe: PortfolioHistoryTimeframeSchema,
    timestamp: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
      }),
  })
  .meta({ description: 'Timeseries data for equity and profit loss information of the account.' })

export type PortfolioHistory = z.infer<typeof PortfolioHistorySchema>

export const PortfolioHistoryErrorSchema = z
  .object({
    code: z.int().meta({ examples: [40010001] }),
    message: z.string().meta({ examples: ['query: "timeframe": invalid value: "2Min"'] }),
  })
  .meta({ description: 'Error returned by the portfolio history endpoint.' })

export type PortfolioHistoryError = z.infer<typeof PortfolioHistoryErrorSchema>

export const PortfolioRunInitiatorSchema = z
  .enum(['system', 'api', 'dashboard'])
  .meta({
    description:
      'Who created the run: `system` for runs Alpaca creates (scheduled rebalancing and subscription creation), `api` for runs created with `POST /v1/rebalancing/runs`, or `dashboard` for runs created by a user in the Broker API dashboard.',
  })

export type PortfolioRunInitiator = z.infer<typeof PortfolioRunInitiatorSchema>

export const SkippedOrderSchema = z
  .object({
    currency: z.string().meta({ description: 'Currency of the order' }).exactOptional(),
    notional: z.string().meta({ description: 'Notional value of the order' }).exactOptional(),
    reason: z.string().meta({ description: 'Reason for the order being skipped' }),
    reason_details: z
      .string()
      .meta({ description: 'Formatted error message with the cause of the skip' }),
    side: z
      .enum(['buy', 'sell', 'sell_short'])
      .meta({ description: 'Side of the order (buy, sell, sell_short)' })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Symbol for which the adjustment was skipped' }),
  })
  .meta({
    description:
      "Skipped orders model contains information for such orders that the rebalancing engine didn't send to our order system due to some validation issues.",
  })

export type SkippedOrder = z.infer<typeof SkippedOrderSchema>

export const PortfolioRunStatusSchema = z
  .enum([
    'QUEUED',
    'IN_PROGRESS',
    'CANCELED',
    'CANCELED_MID_RUN',
    'ERROR',
    'TIMEOUT',
    'COMPLETED_ADJUSTED',
    'COMPLETED_SUCCESS',
  ])
  .meta({
    description:
      "|       Status       | Final |                                 Represented State                                |                                                         Notes                                                        |\n|:------------------:|:-----:|:--------------------------------------------------------------------------------:|:--------------------------------------------------------------------------------------------------------------------:|\n| QUEUED             | No    | The run has been queued, waiting for our system to process it.                   | Runs only executed when the US market is open and there's at least 15 minutes before the market closes.              |\n| IN_PROGRESS        | No    | Portfolio adjustment is in progress.                                             |                                                                                                                      |\n| CANCELED           | Yes, unless the run was already placing orders | Portfolio run canceled before it started, or while waiting to be retried | If the run was already placing orders, those orders are not canceled and the run's final status can replace CANCELED. |\n| CANCELED_MID_RUN   | Yes   | Portfolio run canceled while executing.                                          | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| ERROR              | Yes   | There was an error while rebalancing the portfolio.                              | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| TIMEOUT            | Yes   | A timeout occurred while rebalancing the portfolio.                               | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| COMPLETED_ADJUSTED | Yes   | The portfolio has been adjusted                                                  | The adjustments have been prepared, but the run details haven't yet updated with the list of resulting orders        |\n| COMPLETED_SUCCESS  | Yes   | The portfolio has been adjusted, run status updated                              |                                                                                                                      |",
  })

export type PortfolioRunStatus = z.infer<typeof PortfolioRunStatusSchema>

export const PortfolioRunTypeSchema = z
  .enum(['full_rebalance', 'partial_liquidation', 'invest_cash'])
  .meta({
    description:
      'full_rebalance, partial_liquidation, or invest_cash. partial_liquidation is emitted when a run has that type. Creating one through the REST API is rejected today.',
  })

export type PortfolioRunType = z.infer<typeof PortfolioRunTypeSchema>

export const PortfolioRunSchema = z.object({
  account_id: z.string().meta({ description: 'Account ID for given run' }).exactOptional(),
  canceled_at: z.string().meta({ description: 'RFC3339 format' }).exactOptional(),
  completed_at: z.string().meta({ description: 'RFC3339 format' }).exactOptional(),
  failed_orders: z
    .array(OrderSchema)
    .meta({ description: 'Array of failed orders for this run' })
    .exactOptional(),
  id: z.string().meta({ description: 'Run ID' }).exactOptional(),
  initiated_from: PortfolioRunInitiatorSchema.exactOptional(),
  orders: z
    .array(OrderSchema)
    .meta({ description: 'Array of executed orders for this run' })
    .exactOptional(),
  portfolio_id: z.string().meta({ description: 'Portfolio ID for given run' }).exactOptional(),
  reason: z.string().meta({ description: 'Explainer text in case of failed runs' }).exactOptional(),
  skipped_orders: z
    .array(SkippedOrderSchema)
    .meta({ description: 'Array of skipped order for this run' })
    .exactOptional(),
  status: PortfolioRunStatusSchema.exactOptional(),
  type: PortfolioRunTypeSchema.exactOptional(),
  updated_at: z.string().meta({ description: 'RFC3339 format' }).exactOptional(),
  weights: z
    .array(PortfolioWeightsSchema)
    .meta({ description: 'Considered weighting for this run' })
    .exactOptional(),
})

export type PortfolioRun = z.infer<typeof PortfolioRunSchema>

export const TradeMarkerSchema = z
  .enum(['discretionary', 'unsolicited'])
  .meta({
    description:
      'How trades for a rebalancing subscription are marked. `discretionary` sends those orders as discretion exercised. `unsolicited` leaves them unmarked.',
  })

export type TradeMarker = z.infer<typeof TradeMarkerSchema>

export const PortfolioSubscriptionSchema = z.object({
  account_id: z.string().meta({ description: 'Account ID subscribing to portfolio' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Subscription creation timestamp' }),
  id: z.string().meta({ description: 'Subscription ID' }),
  last_rebalanced_at: z
    .string()
    .meta({ description: 'Last rebalancing event for this subscription. Can be null.' })
    .exactOptional(),
  portfolio_id: z.string().meta({ description: 'Portfolio ID for subscription' }),
  trade_marker: z
    .xor([TradeMarkerSchema, z.null()])
    .meta({
      description:
        'How trades for this subscription are marked. `null` on subscriptions created before trade markers.',
    }),
})

export type PortfolioSubscription = z.infer<typeof PortfolioSubscriptionSchema>

export const PortfolioWeightRequestBaseSchema = z
  .object({
    percent: z
      .string()
      .meta({
        description:
          'Percentage allocated to this weight. Values must be greater than zero, and all supplied weights must total exactly 100.',
        examples: ['50'],
      }),
    symbol: z
      .string()
      .nullable()
      .meta({ description: 'Asset symbol. Required and non-null when `type` is `asset`.' })
      .exactOptional(),
    type: z.enum(['cash', 'asset']).meta({ description: 'Type of weight entry in a portfolio.' }),
  })
  .meta({ description: 'Shared fields for a portfolio weight in a create or update request.' })

export type PortfolioWeightRequestBase = z.infer<typeof PortfolioWeightRequestBaseSchema>

export const PortfolioWeightAssetEntrySchema = z
  .intersection(
    PortfolioWeightRequestBaseSchema,
    z.object({ symbol: z.string(), type: z.literal('asset') }),
  )
  .meta({ description: 'An asset weight. `symbol` is required.' })

export type PortfolioWeightAssetEntry = z.infer<typeof PortfolioWeightAssetEntrySchema>

export const PortfolioWeightCashEntrySchema = z
  .intersection(PortfolioWeightRequestBaseSchema, z.object({ type: z.literal('cash') }))
  .meta({ description: 'A cash weight. `symbol` is optional and may be null.' })

export type PortfolioWeightCashEntry = z.infer<typeof PortfolioWeightCashEntrySchema>

export const PortfolioWeightRequestSchema = z
  .xor([
    z.intersection(PortfolioWeightCashEntrySchema, z.object({ type: z.literal('cash') })),
    z.intersection(PortfolioWeightAssetEntrySchema, z.object({ type: z.literal('asset') })),
  ])
  .meta({
    description: 'Weight entry in a portfolio create or update request, selected by `type`.',
  })

export type PortfolioWeightRequest = z.infer<typeof PortfolioWeightRequestSchema>

export const USDPositionSchema = z
  .object({
    avg_entry_price: z
      .string()
      .meta({ description: 'Average entry price of the position in USD', examples: ['71.43'] })
      .exactOptional(),
    change_today: z
      .string()
      .meta({
        description: 'Percent change from last day price (by a factor of 1)',
        examples: ['0.67'],
      })
      .exactOptional(),
    cost_basis: z
      .string()
      .meta({ description: 'Total cost basis in USD', examples: ['333.33'] })
      .exactOptional(),
    current_price: z
      .string()
      .meta({ description: 'Current asset price per share in USD', examples: ['80.0'] })
      .exactOptional(),
    lastday_price: z
      .string()
      .meta({
        description:
          "Last day's asset price per share based on the closing value of the last trading day in USD",
        examples: ['79.33'],
      })
      .exactOptional(),
    market_value: z
      .string()
      .meta({ description: 'Total market value of the position in USD', examples: ['400.00'] })
      .exactOptional(),
    unrealized_intraday_pl: z
      .string()
      .meta({ description: 'Unrealized profit/loss in USD for the day', examples: ['6.67'] })
      .exactOptional(),
    unrealized_intraday_plpc: z
      .string()
      .meta({
        description: 'Unrealized interday profit/loss percent (by a factor of 1)',
        examples: ['0.0084'],
      })
      .exactOptional(),
    unrealized_pl: z
      .string()
      .meta({ description: 'Unrealized profit/loss in USD', examples: ['66.67'] })
      .exactOptional(),
    unrealized_plpc: z
      .string()
      .meta({ description: 'Unrealized profit/loss percent (by a factor of 1)', examples: ['0.2'] })
      .exactOptional(),
  })
  .meta({
    description: 'Position values in USD. This is returned for LCT (non-USD) accounts only.',
  })

export type USDPosition = z.infer<typeof USDPositionSchema>

export const PositionSchema = z
  .object({
    asset_class: AssetClassSchema,
    asset_id: z
      .uuid()
      .meta({
        description: 'Asset ID (For options this represents the option contract ID)',
        examples: ['904837e3-3b76-47ec-b432-046db621571b'],
      }),
    asset_marginable: z
      .boolean()
      .meta({ description: 'Indicates if this asset is marginable' })
      .exactOptional(),
    avg_entry_price: z
      .string()
      .meta({ description: 'Average entry price of the position', examples: ['100.0'] }),
    avg_entry_swap_rate: z
      .string()
      .meta({
        description:
          'The average swap rate of the position. This is only returned for LCT accounts.',
        examples: ['1.40'],
      })
      .exactOptional(),
    change_today: z
      .string()
      .meta({
        description: 'Percent change from last day price (by a factor of 1)',
        examples: ['0.0084'],
      }),
    cost_basis: z.string().meta({ description: 'Total cost basis', examples: ['500.0'] }),
    current_price: z
      .string()
      .meta({ description: 'Current asset price per share', examples: ['120.0'] }),
    exchange: z.string().meta({ description: 'Exchange name of the asset', examples: ['NASDAQ'] }),
    lastday_price: z
      .string()
      .meta({
        description:
          "Last day's asset price per share based on the closing value of the last trading day",
        examples: ['119.0'],
      }),
    market_value: z
      .string()
      .meta({ description: 'Total market value of the position', examples: ['600.0'] }),
    qty: z.string().meta({ description: 'The number of shares', examples: ['5'] }),
    qty_available: z
      .string()
      .meta({
        description:
          'Total number of shares available minus open orders / locked for options covered call',
        examples: ['5'],
      }),
    side: z.enum(['long', 'short']).meta({ examples: ['long'] }),
    swap_rate: z
      .string()
      .meta({
        description: 'The latest swap rate. This is only returned for LCT accounts.',
        examples: ['1.50'],
      })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Asset symbol', examples: ['AAPL'] }),
    unrealized_intraday_pl: z
      .string()
      .meta({ description: 'Unrealized profit/loss for the day', examples: ['10.0'] }),
    unrealized_intraday_plpc: z
      .string()
      .meta({
        description: 'Unrealized interday profit/loss percent (by a factor of 1)',
        examples: ['0.0084'],
      }),
    unrealized_pl: z.string().meta({ description: 'Unrealized profit/loss', examples: ['100.0'] }),
    unrealized_plpc: z
      .string()
      .meta({
        description: 'Unrealized profit/loss percent (by a factor of 1)',
        examples: ['0.20'],
      }),
    usd: USDPositionSchema.exactOptional(),
  })
  .meta({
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
  })

export type Position = z.infer<typeof PositionSchema>

export const PositionClosedResponseSchema = z
  .object({
    body: z
      .xor([OrderSchema, ClosePositionErrorSchema])
      .meta({
        description:
          'The Order used to close out the position when `status` is 200; otherwise the error object.',
      })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'Http status code for the attempt to close this position' }),
    symbol: z.string().meta({ description: 'Symbol name of the asset' }),
  })
  .meta({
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
  })

export type PositionClosedResponse = z.infer<typeof PositionClosedResponseSchema>

export const RebalancerEventRebalanceConditionSchema = z
  .object({
    day: z
      .string()
      .meta({
        description:
          'Calendar day. A lowercase weekday name (`monday` through `friday`) for `weekly`, a day of the month (`1` to `31`) for `monthly` and `quarterly`, and `MM-DD` for `annually`. Omitted when empty.',
      })
      .exactOptional(),
    percent: z
      .string()
      .meta({
        description: 'Decimal string. Present for drift_band conditions. Omitted when empty.',
      })
      .exactOptional(),
    sub_type: z
      .enum(['absolute', 'relative', 'weekly', 'monthly', 'quarterly', 'annually'])
      .meta({ description: 'Omitted when the producer sends no subtype.' })
      .exactOptional(),
    type: z.enum(['drift_band', 'calendar', 'on_portfolio_update']),
  })
  .meta({
    description:
      'Rebalance condition on a `portfolio.status_changed` event. Empty `sub_type`, `percent`, and `day` are omitted.',
  })

export type RebalancerEventRebalanceCondition = z.infer<
  typeof RebalancerEventRebalanceConditionSchema
>

export const RebalancerEventPortfolioSchema = z
  .object({
    cooldown_days: z.int(),
    created_at: z.iso.datetime({ offset: true }),
    description: z.string(),
    id: z.uuid(),
    name: z.string(),
    rebalance_conditions: z.array(RebalancerEventRebalanceConditionSchema),
    status: z.enum(['active', 'inactive', 'needs_adjustment']),
    updated_at: z.iso.datetime({ offset: true }),
    weights: z.array(PortfolioWeightsSchema),
  })
  .meta({
    description:
      'Portfolio snapshot carried on `portfolio.status_changed`, including weights and rebalance conditions.',
  })

export type RebalancerEventPortfolio = z.infer<typeof RebalancerEventPortfolioSchema>

export const RebalancerPortfolioStatusChangedEventSchema = z
  .object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Business time of the portfolio status transition.' }),
    event_id: z.ulid(),
    event_type: z.literal('portfolio.status_changed'),
    portfolio: RebalancerEventPortfolioSchema,
  })
  .meta({
    description:
      'Emitted when a portfolio status changes. `at` is the business time of the transition.',
  })

export type RebalancerPortfolioStatusChangedEvent = z.infer<
  typeof RebalancerPortfolioStatusChangedEventSchema
>

export const RebalancerEventRunSchema = z
  .object({
    account_id: z.uuid(),
    canceled_at: z.iso.datetime({ offset: true }).nullable(),
    completed_at: z.iso.datetime({ offset: true }).nullable(),
    created_at: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    initiated_from: PortfolioRunInitiatorSchema,
    portfolio_id: z.uuid(),
    reason: z.string().nullable(),
    status: z
      .enum([
        'QUEUED',
        'IN_PROGRESS',
        'CANCELED',
        'ERROR',
        'TIMEOUT',
        'COMPLETED_ADJUSTED',
        'COMPLETED_SUCCESS',
      ])
      .meta({
        description:
          'Run status delivered on the rebalancer stream. `CANCELED_MID_RUN` is a REST portfolio-run status and is not sent on this stream.',
      }),
    type: PortfolioRunTypeSchema,
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({
    description:
      'Full run snapshot sent on `run.created` and `run.status_changed`. Order lists are omitted; read them from `GET /v1/rebalancing/runs/{run_id}`.',
  })

export type RebalancerEventRun = z.infer<typeof RebalancerEventRunSchema>

export const RebalancerRunCreatedEventSchema = z
  .object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Business time of the run creation.' }),
    event_id: z.ulid(),
    event_type: z.literal('run.created'),
    run: RebalancerEventRunSchema,
  })
  .meta({
    description:
      'Emitted when a portfolio run is created. `run` is the full run snapshot, without order lists.',
  })

export type RebalancerRunCreatedEvent = z.infer<typeof RebalancerRunCreatedEventSchema>

export const RebalancerRunStatusChangedEventSchema = z
  .object({
    at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Business time of the run status transition.' }),
    event_id: z.ulid(),
    event_type: z.literal('run.status_changed'),
    run: RebalancerEventRunSchema,
  })
  .meta({
    description:
      'Emitted when a portfolio run status changes. `run` is the same full snapshot sent on `run.created`.',
  })

export type RebalancerRunStatusChangedEvent = z.infer<typeof RebalancerRunStatusChangedEventSchema>

export const RebalancerEventSchema = z
  .xor([
    z.intersection(
      RebalancerPortfolioStatusChangedEventSchema,
      z.object({ event_type: z.literal('portfolio.status_changed') }),
    ),
    z.intersection(
      RebalancerRunCreatedEventSchema,
      z.object({ event_type: z.literal('run.created') }),
    ),
    z.intersection(
      RebalancerRunStatusChangedEventSchema,
      z.object({ event_type: z.literal('run.status_changed') }),
    ),
  ])
  .meta({
    description:
      'A correspondent-scoped rebalancer event delivered on `GET /v2/events/rebalancer`.\n\n`event_type` is one of `portfolio.status_changed`, `run.created`, or `run.status_changed`.\n',
  })

export type RebalancerEvent = z.infer<typeof RebalancerEventSchema>

export const RebalancingConditionsSchema = z.object({
  day: z
    .string()
    .meta({
      description:
        'Used to specify the rebalancing day for conditions of type = calendar. Only permitted and required for type = calendar. In scenarios when the specified day aligns to a non-trading day, the rebalance will be triggered on the preceding trading day. For type= annually, the value must be passed in MM-DD format. If 02-29 is specified and the current year is not a leap year, the rebalance will occur on the trading day preceding 2/29. For type= quarterly and monthly the value must be an integer between 1 and 31 inclusive. This represents the day of month. For quarterly, rebalancing will trigger on this day in January, March, June, and December. If the specified day is non-existent for the month then the rebalancing will trigger on the preceding trading day. For type = weekly, permitted values are Monday, Tuesday, Wednesday, Thursday, Friday.',
    })
    .exactOptional(),
  percent: z
    .string()
    .meta({
      description:
        'Must be a positive value, up to two decimal places. Only permitted and required for type = drift_band. This is the max allowable drift percent from any target weight (+/-)',
    })
    .exactOptional(),
  sub_type: z
    .enum(['absolute', 'relative', 'weekly', 'monthly', 'quarterly', 'annually'])
    .meta({
      description:
        'For type = drift_band: absolute or relative. For type = calendar: weekly,monthly, quarterly or annually. For type = on_portfolio_update: there is no subtype',
    })
    .exactOptional(),
  type: z
    .enum(['drift_band', 'calendar', 'on_portfolio_update'])
    .meta({ description: 'Possible values of drift_band, calendar or on_portfolio_update' })
    .exactOptional(),
})

export type RebalancingConditions = z.infer<typeof RebalancingConditionsSchema>

export const ReportsResponseSchema = z.object({
  account_no: z.string(),
  deadline: z.iso.date(),
  instant_funding_transfers: z.array(InstantFundingSchema).exactOptional(),
  system_date: z.iso.date(),
  total_amount_owed: z.string(),
  total_interest_penalty: z.string(),
})

export type ReportsResponse = z.infer<typeof ReportsResponseSchema>

export const ReverseBatchJournalRequestSchema = z
  .object({
    entries: z
      .array(
        z.object({
          amount: z
            .string()
            .meta({ description: "Journal amount in the entry's `currency`" })
            .exactOptional(),
          currency: z
            .string()
            .meta({
              description:
                "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
            })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'Journal description, gets returned in the response' })
            .exactOptional(),
          from_account: z
            .string()
            .meta({ description: 'The ID of the from_account that you want to journal from' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    entry_type: z
      .literal('JNLC')
      .meta({ description: 'Only supports `JNLC` for now' })
      .exactOptional(),
    to_account: z
      .string()
      .meta({ description: 'The destination of funds. Most likely is your Sweep Firm Account' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ReverseBatchJournalRequest = z.infer<typeof ReverseBatchJournalRequestSchema>

export const VASPSchema = z
  .object({
    address: z.string().exactOptional(),
    city: z.string().exactOptional(),
    country: z
      .string()
      .meta({ description: 'ISO 3166-1 alpha-2 country code for the VASP.', examples: ['US'] })
      .exactOptional(),
    did: z
      .string()
      .regex(/^did:[a-zA-Z0-9]*:.*$/)
      .meta({
        description: 'The W3C Decentralized Identifier (DID) representing the VASP.',
        examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
      })
      .exactOptional(),
    emailDomain: z.string().exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Opaque identifier for the VASP directory record.',
        examples: ['vasp-1'],
      }),
    name: z.string(),
    postalCode: z.string().exactOptional(),
    state: z.string().exactOptional(),
    website: z.url().exactOptional(),
  })
  .meta({ description: 'Virtual Asset Service Provider returned by the directory search.' })

export type VASP = z.infer<typeof VASPSchema>

export const SearchVASPsResponseSchema = z
  .object({
    page: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    pages: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'Total count of matching records.', examples: [1] })
      .exactOptional(),
    vasps: z.array(VASPSchema).meta({ examples: [[{ id: 'vasp-1', name: 'Example Exchange' }]] }),
  })
  .meta({ description: 'Paginated VASP directory search results.' })

export type SearchVASPsResponse = z.infer<typeof SearchVASPsResponseSchema>

export const SettlementStatusSchema = z
  .enum(['PENDING', 'AWAITING_ADDITIONAL_FUNDS', 'COMPLETED', 'FAILED'])
  .meta({
    description:
      'Values:\n * `PENDING`: Created and waiting to be processed\n * `AWAITING_ADDITIONAL_FUNDS`: Waiting for additional funds to be deposited\n * `COMPLETED`: All transactions are reconciled\n * `FAILED`: Attempt to process this settlement has failed. If this is observed\n  additional remittance information may be required, or one of the transfers being settled\n  accrued additional interest since the settlement was created.\n',
  })

export type SettlementStatus = z.infer<typeof SettlementStatusSchema>

export const SettlementResponseSchema = z
  .object({
    additional_info: z.string().exactOptional(),
    asset_class: JITAssetClassSchema.exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }),
    currency: z
      .string()
      .meta({
        description: 'The currency of the settlement. Only applicable to JIT settlements.\n',
      })
      .exactOptional(),
    id: z.uuid(),
    interest_amount: z
      .string()
      .meta({
        description:
          'The total interest amount accrued on the transfers included in this settlement. Only applicable for instant funding settlements.\n',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'The reason for failure, if applicable\n' })
      .exactOptional(),
    source_account_number: z.string().exactOptional(),
    status: SettlementStatusSchema,
    total_amount: z.string(),
    updated_at: z.iso.datetime({ offset: true }),
  })
  .meta({ description: 'A settlement response, either from creation or retrieval\n' })

export type SettlementResponse = z.infer<typeof SettlementResponseSchema>

export const SettlementsResponseSchema = z
  .object({ settlements: z.array(SettlementResponseSchema) })
  .meta({ description: 'Response to a successful settlements request\n' })

export type SettlementsResponse = z.infer<typeof SettlementsResponseSchema>

export const SignedAgreementTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The type of agreement that was signed. Union of per-party and per-account\nagreement types returned by `POST /v1/agreements`.\n\nPer-party agreements (no `account_id`):\n- margin_agreement\n- certifications_and_resolutions_statement (legal entities only)\n- nasdaq_agreement\n- nyse_agreement\n- oauth_api_agreement\n- opra_agreement\n- trusted_contact_consent\n- custodian_customer_agreement\n\nPer-account agreements (`account_id` present):\n- account_agreement\n- customer_agreement\n- options_agreement\n- master_securities_lending_agreement\n- crypto_agreement\n- dvp_customer_agreement\n- etc_agreement\n- joint_account_agreement\n',
    examples: ['certifications_and_resolutions_statement'],
  })

export type SignedAgreementType = z.infer<typeof SignedAgreementTypeSchema>

export const SignedAgreementSchema = z
  .strictObject({
    account_id: z
      .uuid()
      .meta({
        description:
          'The account associated with this agreement. Present for per-account agreements\nsuch as `customer_agreement`, `account_agreement`, `options_agreement`,\n`master_securities_lending_agreement`, `crypto_agreement`,\n`dvp_customer_agreement`, `etc_agreement`, and `joint_account_agreement`.\n',
        examples: ['d7e8f9a0-b1c2-3d4e-5f67-890123456789'],
      })
      .exactOptional(),
    agreement: SignedAgreementTypeSchema,
    ip_address: z
      .string()
      .meta({
        description: 'The IP address from which the agreement was signed',
        examples: ['10.0.0.50'],
      }),
    party_id: z
      .uuid()
      .meta({
        description: 'The party that signed the agreement',
        examples: ['e4d3c2b1-a098-7654-3210-fedcba987654'],
      }),
    revision: z
      .string()
      .meta({
        description:
          'The agreement revision. The format is `XX.YYYY.MM` where XX is an incrementing\nrevision number, YYYY is the year and MM is the month. If the revision is not\nspecified in the request, the active revision will be used, which will align\nwith the [Alpaca Documents Library](https://alpaca.markets/disclosures).\nOmitted for agreement types that do not support revisions\n(`nasdaq_agreement`, `nyse_agreement`, `oauth_api_agreement`).\n',
        examples: ['01.2024.02'],
      })
      .exactOptional(),
    signed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the agreement was signed',
        examples: ['2024-08-18T14:00:00Z'],
      }),
    signer_party_id: z
      .uuid()
      .meta({
        description:
          'The party ID of the authorized signer who signed on behalf of a legal entity.\nRequired for legal entity parties.\n',
        examples: ['b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A signed agreement between a party and Alpaca, as returned by\n`POST /v1/agreements`. Includes both per-party and per-account agreements.\n',
  })

export type SignedAgreement = z.infer<typeof SignedAgreementSchema>

export const TransferStatusSchema = z
  .enum([
    'QUEUED',
    'APPROVAL_PENDING',
    'PENDING',
    'SENT_TO_CLEARING',
    'REJECTED',
    'CANCELED',
    'APPROVED',
    'COMPLETE',
    'RETURNED',
  ])
  .meta({
    description:
      '- **QUEUED**\nTransfer is in queue to be processed.\n- **APPROVAL_PENDING**\nTransfer is pending approval.\n- **PENDING**\nTransfer is pending processing.\n- **SENT_TO_CLEARING**\nTransfer is being processed by the clearing firm.\n- **REJECTED**\nTransfer is rejected.\n- **CANCELED**\nClient initiated transfer cancellation.\n- **APPROVED**\nTransfer is approved.\n- **COMPLETE**\nTransfer is completed.\n- **RETURNED**\nThe bank issued an ACH return for the transfer.\n',
    examples: ['QUEUED'],
  })

export type TransferStatus = z.infer<typeof TransferStatusSchema>

export const SimulatedIncomingWireSchema = z
  .object({
    account_number: z
      .string()
      .meta({ description: 'Account number of the destination account.', examples: ['123456789'] }),
    amount: z.string().meta({ description: 'Amount of the incoming wire.', examples: ['1000'] }),
    batch_processed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Not currently populated. Always returns the zero time `0001-01-01T00:00:00Z`.',
        examples: ['0001-01-01T00:00:00Z'],
      }),
    correspondent: z
      .string()
      .meta({ description: 'Your 4-character correspondent code.', examples: ['TEST'] }),
    create_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the incoming wire was created.',
        examples: ['2026-11-09T17:45:12.123456Z'],
      }),
    currency: CurrencySchema,
    delay_until: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The `delay_until` value from the request, or `null` if none was sent. Not used to delay processing.',
        examples: [null],
      }),
    id: z
      .uuid()
      .meta({
        description: 'The incoming wire ID.',
        examples: ['0b6c4a9e-2f4d-4b8a-9c1e-7f3d2a1b5c6d'],
      }),
    status: TransferStatusSchema,
    wire_instructions: z
      .string()
      .meta({
        description: 'The `wire_instructions` value from the request.',
        examples: ['FFC TEST-123456789'],
      }),
  })
  .meta({
    description:
      'A simulated incoming wire transfer created with `POST /v1/testing/incoming_wires`.\n\nAvailable in the sandbox environment only.',
  })

export type SimulatedIncomingWire = z.infer<typeof SimulatedIncomingWireSchema>

export const SortOrderSchema = z.enum(['ASC', 'DESC'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const StatusFundingEventSchema = z
  .object({
    account_id: z.uuid().min(1).meta({ description: 'Account UUID' }),
    at: z.string().min(1).meta({ description: 'Timestamp of when the transfer status changed' }),
    correspondent: z.string().min(1).max(4).meta({ description: "Correspondent's code" }),
    entity_id: z.uuid().min(1).meta({ description: "Entity's UUID" }),
    entity_type: z
      .enum(['BankRelationship', 'WireBank', 'Transfer', 'FundingWallet'])
      .meta({ description: 'Type of funding entity that `entity_id` identifies.' }),
    event_id: z
      .ulid()
      .min(1)
      .meta({ description: 'lexically sortable, monotonically increasing character array' }),
    reason: z
      .string()
      .meta({
        description: 'Used when an a bank relationship is rejected, a wire bank is canceled, etc.',
      })
      .exactOptional(),
    status_from: z
      .string()
      .meta({
        description:
          'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
      })
      .exactOptional(),
    status_to: z
      .string()
      .min(1)
      .meta({
        description:
          'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
      }),
  })
  .meta({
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
  })

export type StatusFundingEvent = z.infer<typeof StatusFundingEventSchema>

export const SystemEventV2Schema = z
  .object({
    at: z.iso.datetime({ offset: true }).meta({ description: 'Timestamp of the event' }),
    description: z
      .string()
      .meta({ description: 'The human readable description of the system event' }),
    event_id: z
      .ulid()
      .meta({ description: 'lexically sortable, monotonically increasing character array' }),
    system_date: z.iso
      .date()
      .meta({ description: 'the system date to which this system event belongs to' }),
    type: z
      .enum(['eod_balances_ready', 'eod_positions_ready'])
      .meta({ description: 'the machine readable type of the system event' }),
  })
  .meta({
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
  })

export type SystemEventV2 = z.infer<typeof SystemEventV2Schema>

export const TokenizationIssuerSchema = z
  .enum(['binance', 'bitget', 'coinbase', 'ondo', 'robinhood', 'st0x', 'xstocks'])
  .meta({ description: "The tokenized asset's issuer", examples: ['xstocks'] })

export type TokenizationIssuer = z.infer<typeof TokenizationIssuerSchema>

export const TokenizationNetworkSchema = z
  .enum([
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
  ])
  .meta({ description: "The token's blockchain network", examples: ['solana'] })

export type TokenizationNetwork = z.infer<typeof TokenizationNetworkSchema>

export const TokenizationMintCallbackSchema = z.object({
  client_account_id: z
    .uuid()
    .meta({
      description:
        'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
    })
    .exactOptional(),
  client_external_account_id: z
    .string()
    .meta({
      description:
        "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
      deprecated: true,
    })
    .exactOptional(),
  network: TokenizationNetworkSchema.exactOptional(),
  tokenization_request_id: z
    .uuid()
    .meta({ description: 'Unique identifier of the tokenization request' }),
  tx_hash: z
    .string()
    .meta({ description: 'Transaction hash of the completed request on the blockchain' }),
  wallet_address: z
    .string()
    .meta({ description: 'The wallet address to receive the tokenized asset' })
    .exactOptional(),
})

export type TokenizationMintCallback = z.infer<typeof TokenizationMintCallbackSchema>

export const TokenizationMintRequestSchema = z.object({
  client_request_id: z
    .string()
    .max(128)
    .meta({
      description:
        'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
    })
    .exactOptional(),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: z
    .string()
    .meta({
      description:
        'The underlying quantity to convert into the tokenized asset. It can be fractional.',
    }),
  underlying_symbol: z.string().meta({ description: 'The underlying asset symbol' }),
  wallet_address: z
    .string()
    .meta({ description: 'The wallet address to receive the tokenized asset' }),
})

export type TokenizationMintRequest = z.infer<typeof TokenizationMintRequestSchema>

export const TokenizationRequestStatusSchema = z
  .enum(['pending', 'rejected', 'completed'])
  .meta({ description: 'Status of the tokenization request', examples: ['completed'] })

export type TokenizationRequestStatus = z.infer<typeof TokenizationRequestStatusSchema>

export const TokenizationMintResponseSchema = z.object({
  client_request_id: z
    .string()
    .meta({
      description:
        'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: z
    .string()
    .meta({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
  status: TokenizationRequestStatusSchema,
  token_symbol: z.string().meta({ description: 'The tokenized asset symbol' }),
  tokenization_request_id: z
    .string()
    .meta({ description: 'Unique identifier of the tokenization request set by Alpaca' }),
  underlying_symbol: z.string().meta({ description: 'The underlying asset symbol' }),
})

export type TokenizationMintResponse = z.infer<typeof TokenizationMintResponseSchema>

export const TokenizationRedeemRequestSchema = z.object({
  client_account_id: z
    .uuid()
    .meta({
      description:
        'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
    })
    .exactOptional(),
  client_external_account_id: z
    .string()
    .meta({
      description:
        "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
    })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
      deprecated: true,
    })
    .exactOptional(),
  issuer_request_id: z
    .string()
    .meta({ description: 'Unique identifier of the redemption request set by the issuer' }),
  network: TokenizationNetworkSchema,
  qty: z
    .string()
    .meta({
      description: 'The quantity to convert into the underlying asset. It can be fractional.',
    }),
  token_symbol: z.string().meta({ description: 'The tokenized asset symbol' }),
  tx_hash: z
    .string()
    .meta({ description: 'Transaction hash of the completed request on the blockchain' }),
  underlying_symbol: z.string().meta({ description: 'The underlying asset symbol' }),
  wallet_address: z
    .string()
    .meta({ description: 'The address where the redeemed tokens were originally held' }),
})

export type TokenizationRedeemRequest = z.infer<typeof TokenizationRedeemRequestSchema>

export const TokenizationRequestTypeSchema = z
  .enum(['mint', 'redeem'])
  .meta({ description: 'Tokenization request type', examples: ['mint'] })

export type TokenizationRequestType = z.infer<typeof TokenizationRequestTypeSchema>

export const TokenizationRedeemResponseSchema = z.object({
  created_at: z.iso.datetime({ offset: true }),
  issuer: TokenizationIssuerSchema,
  issuer_request_id: z
    .string()
    .meta({ description: 'Unique identifier of the redemption request set by the issuer' }),
  network: TokenizationNetworkSchema,
  qty: z
    .string()
    .meta({
      description: 'The quantity to convert into the underlying asset. It can be fractional.',
    }),
  status: TokenizationRequestStatusSchema,
  token_symbol: z.string().meta({ description: 'The tokenized asset symbol' }),
  tokenization_request_id: z
    .string()
    .meta({ description: 'Unique identifier of the tokenization request set by Alpaca' }),
  tx_hash: z
    .string()
    .meta({ description: 'Transaction hash of the completed request on the blockchain' }),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: z.string().meta({ description: 'The underlying asset symbol' }),
  wallet_address: z
    .string()
    .meta({ description: 'The address where the redeemed tokens were originally held' }),
})

export type TokenizationRedeemResponse = z.infer<typeof TokenizationRedeemResponseSchema>

export const TokenizationTransferStatusSchema = z
  .enum(['pending', 'completed', 'rejected'])
  .meta({
    description:
      'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
    examples: ['completed'],
  })

export type TokenizationTransferStatus = z.infer<typeof TokenizationTransferStatusSchema>

export const TokenizationRequestSchema = z.object({
  account: z
    .string()
    .meta({
      description:
        '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
      deprecated: true,
    })
    .exactOptional(),
  client_account_id: z
    .uuid()
    .meta({
      description:
        'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
    })
    .exactOptional(),
  client_external_account_id: z
    .string()
    .meta({
      description:
        'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
    })
    .exactOptional(),
  client_request_id: z
    .string()
    .meta({
      description:
        'Authorized Participant-supplied label associated with this tokenization request',
    })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }),
  fees: z
    .string()
    .nullable()
    .meta({ description: 'Fees charged for this tokenization request' })
    .exactOptional(),
  issuer: TokenizationIssuerSchema,
  issuer_account: z
    .string()
    .meta({
      description:
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
      deprecated: true,
    })
    .exactOptional(),
  issuer_request_id: z
    .string()
    .nullable()
    .meta({ description: 'Unique identifier of the tokenization request set by the issuer' })
    .exactOptional(),
  network: TokenizationNetworkSchema,
  qty: z
    .string()
    .meta({
      description: 'The quantity to convert for this tokenization request. It can be fractional.',
    }),
  status: TokenizationRequestStatusSchema,
  token_symbol: z.string().meta({ description: 'The tokenized asset symbol' }),
  tokenization_request_id: z
    .string()
    .meta({ description: 'Unique identifier of the tokenization request set by Alpaca' }),
  transfer_status: TokenizationTransferStatusSchema.exactOptional(),
  tx_hash: z
    .string()
    .nullable()
    .meta({ description: 'Transaction hash of the completed request on the blockchain' })
    .exactOptional(),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: z.string().meta({ description: 'The underlying asset symbol' }),
  updated_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  wallet_address: z
    .string()
    .meta({ description: 'The wallet address associated with this tokenization request' }),
})

export type TokenizationRequest = z.infer<typeof TokenizationRequestSchema>

export const TradeAccountSchema = z
  .object({
    account_blocked: z
      .boolean()
      .meta({
        description: 'If true, the account activity by user is prohibited.',
        examples: [false],
      }),
    account_number: z
      .string()
      .nullable()
      .meta({ description: 'The account number', examples: ['927584925'] }),
    accrued_fees: z.string().meta({ description: 'Accrued fees', examples: ['12345.6789'] }),
    admin_configurations: AdminConfigurationsSchema,
    balance_asof: z
      .string()
      .meta({
        description: 'The date of the snapshot for `last_*` fields',
        examples: ['2021-04-01'],
      }),
    buying_power: z
      .string()
      .meta({
        description:
          'Current available cash buying power. If multiplier = 2 then buying_power = max(equity-initial_margin(0) * 2). If multiplier = 1 then buying_power = cash.',
        examples: ['12345.6789'],
      }),
    cash: z.string().meta({ description: 'Cash balance', examples: ['12345.6789'] }),
    cash_transferable: z
      .string()
      .meta({ description: 'Cash available for transfer (JNLC)', examples: ['12345.6789'] })
      .exactOptional(),
    cash_withdrawable: z
      .string()
      .meta({ description: 'Cash available for withdrawal', examples: ['12345.6789'] })
      .exactOptional(),
    clearing_broker: z
      .string()
      .meta({ description: 'Clearing broker', examples: ['Velox'] })
      .exactOptional(),
    created_at: z
      .string()
      .meta({
        description: 'Timestamp this account was created at',
        examples: ['2021-03-01T13:28:49.270232Z'],
      }),
    crypto_status: AccountStatusSchema,
    currency: z.string().meta({ description: 'Always USD', examples: ['USD'] }),
    effective_buying_power: z
      .string()
      .meta({
        description: 'Effective buying power (duplicate of buying power)',
        examples: ['12345.6789'],
      }),
    equity: z
      .string()
      .meta({
        description: 'cash + long_market_value + short_market_value',
        examples: ['12345.6789'],
      }),
    id: z
      .uuid()
      .meta({ description: 'The account ID', examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] }),
    initial_margin: z
      .string()
      .meta({
        description: 'Reg T initial margin requirement (continuously updated value)',
        examples: ['12345.6789'],
      }),
    intraday_adjustments: z
      .string()
      .meta({
        description:
          'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
        examples: ['0'],
      })
      .exactOptional(),
    last_buying_power: z
      .string()
      .meta({
        description: 'Value of buying_power as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      })
      .exactOptional(),
    last_cash: z
      .string()
      .meta({
        description: 'Value of all cash as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      })
      .exactOptional(),
    last_equity: z
      .string()
      .meta({
        description: 'Equity as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      }),
    last_initial_margin: z
      .string()
      .meta({
        description: 'Value of Reg T margin as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      })
      .exactOptional(),
    last_long_market_value: z
      .string()
      .meta({
        description: 'Value of all long positions as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      })
      .exactOptional(),
    last_maintenance_margin: z
      .string()
      .meta({
        description: 'Maintenance margin requirement on the previous trading day',
        examples: ['12345.6789'],
      }),
    last_options_buying_power: z
      .string()
      .meta({
        description: 'Value of option buying power as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      })
      .exactOptional(),
    last_regt_buying_power: z
      .string()
      .meta({
        description: 'Value of Reg T buying power as of previous trading day at 16:00:00 ET',
        examples: ['12345.6789'],
      })
      .exactOptional(),
    last_short_market_value: z
      .string()
      .meta({
        description: 'Value of all short positions as of previous trading day at 16:00:00 ET',
        examples: ['0'],
      })
      .exactOptional(),
    long_market_value: z
      .string()
      .meta({
        description: 'Real-time MtM value of all long positions held in the account',
        examples: ['12345.6789'],
      }),
    maintenance_margin: z
      .string()
      .meta({
        description: 'Maintenance margin requirement (continuously updated value)',
        examples: ['12345.6789'],
      }),
    memoposts: z
      .string()
      .meta({ description: 'Outstanding memopost value', examples: ['100'] })
      .exactOptional(),
    multiplier: z
      .string()
      .meta({
        description:
          'Effective buying power multiplier for the account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
        examples: ['2'],
      }),
    non_marginable_buying_power: z
      .string()
      .meta({
        description: 'Non-marginable buying power (currently used for only crypto trading)',
        examples: ['12345.6789'],
      }),
    options_approved_level: z
      .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description:
          'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      })
      .exactOptional(),
    options_buying_power: z
      .string()
      .meta({ description: 'Your buying power for options trading', examples: ['12345.6789'] })
      .exactOptional(),
    options_trading_level: z
      .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description:
          'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      })
      .exactOptional(),
    pending_reg_taf_fees: z
      .string()
      .meta({ description: 'Pending regulatory fees for the account.', examples: ['0.01'] })
      .exactOptional(),
    pending_transfer_out: z
      .string()
      .meta({ description: 'Cash pending transfer out', examples: ['12345.6789'] })
      .exactOptional(),
    portfolio_value: z
      .string()
      .meta({
        description:
          'Total value of cash + holding positions. (This field is deprecated. It is equivalent to the equity field.)',
        examples: ['12345.6789'],
      }),
    position_market_value: z
      .string()
      .meta({
        description: 'Real-time MtM value of all the positions held in the account',
        examples: ['0'],
      }),
    previous_close: z
      .string()
      .meta({
        description: 'Previous sessions close time',
        examples: ['2021-04-01T19:00:00-04:00'],
      })
      .exactOptional(),
    regt_buying_power: z
      .string()
      .meta({
        description:
          "User's buying power under Regulation T (excess equity - (equity - margin value) - * margin multiplier)",
        examples: ['12345.6789'],
      }),
    short_market_value: z
      .string()
      .meta({
        description: 'Real-time MtM value of all short positions held in the account',
        examples: ['0'],
      }),
    shorting_enabled: z
      .boolean()
      .meta({
        description: 'Flag to denote whether or not the account is permitted to short',
        examples: [false],
      }),
    sma: z
      .string()
      .meta({
        description:
          'Value of Special Memorandum Account (will be used at a later date to provide additional buying_power)',
        examples: ['12345.6789'],
      }),
    status: AccountStatusSchema,
    trade_suspended_by_user: z
      .boolean()
      .meta({
        description: 'If true, the account is not allowed to place orders.',
        examples: [false],
      }),
    trading_blocked: z
      .boolean()
      .meta({
        description: 'If true, the account is not allowed to place orders.',
        examples: [false],
      }),
    transfers_blocked: z
      .boolean()
      .meta({
        description: 'If true, the account is not allowed to request money transfers.',
        examples: [false],
      }),
    user_configurations: z
      .union([AccountConfigurationsSchema, z.null()])
      .meta({
        description:
          'Custom user-level configuration overrides for this account.\n\nThis field is always present in the response, but its value will be `null` until user-level configurations have been explicitly set for the account.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type TradeAccount = z.infer<typeof TradeAccountSchema>

export const TradeUpdateEventTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      '**Common events**\n\nThese are the events that are the expected results of actions you may have taken by sending API requests.\n\nThe meaning of the `timestamp` field changes for each type; the meanings have been specified here for which types the\ntimestamp field will be present.\n\n- `accepted`: Sent when an order is received and accepted by Alpaca.\n- `new`: Sent when an order has been routed to exchanges for execution.\n- `fill`: Sent when your order has been completely filled.\n  - `timestamp`: The time at which the order was filled.\n- `partial_fill`: Sent when a number of shares less than the total remaining quantity on your order has been filled.\n  - `timestamp`: The time at which the shares were filled.\n- `canceled`: Sent when the order transitions to the `canceled` state. This can be triggered by a user-submitted cancel request, by Alpaca as part of automated processing (e.g. corporate-action sweeps, aged-GTC expiration, overnight-session lifecycle), or by an upstream execution venue. When Alpaca populates a machine-readable cause, it is exposed on the top-level `reason` field — see the `reason` property on `TradeUpdateEventV2` for known values (e.g. `CORPORATE_ACTION`).\n  - `timestamp`: The time at which the order was canceled.\n- `expired`: Sent when an order has reached the end of its lifespan, as determined by the order\'s time in force value.\n  - `timestamp`: The time at which the order expired.\n- `done_for_day`: Sent when the order is done executing for the day, and will not receive further updates until the next trading day.\n- `replaced`: Sent when your requested replacement of an order is processed.\n  - `timestamp`: The time at which the order was replaced.\n\n**Rarer events**\n\nThese are events that may rarely be sent due to unexpected circumstances on the exchanges. It is unlikely you will need to design your code around them, but you may still wish to account for the possibility that they will occur.\n\n- `rejected`: Sent when your order has been rejected.\n  - `timestamp`: The time at which the rejection occurred.\n- `pending_new`: Sent when the order has been received by Alpaca and routed to the exchanges, but has not yet been accepted for execution.\n- `stopped`: Sent when your order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred.\n- `pending_cancel`: Sent when the order is awaiting cancellation. Most cancellations will occur without the order entering this state.\n- `pending_replace`: Sent when the order is awaiting replacement.\n- `calculated`: Sent when the order has been completed for the day - it is either `filled` or `done_for_day` - but remaining settlement calculations are still pending.\n- `suspended`: Sent when the order has been suspended and is not eligible for trading.\n- `order_replace_rejected`: Sent when the order replace has been rejected.\n- `order_cancel_rejected`: Sent when the order cancel has been rejected.\n- `trade_bust`: Sent when a previously reported execution has been canceled ("busted") by the upstream exchange.\n- `trade_correct`: Sent when a previously reported trade has been corrected. For example, the exchange may have updated the price, quantity, or another execution parameter after the trade was initially reported.\n- `restated`: Sent when the order is manually modified.\n',
  })

export type TradeUpdateEventType = z.infer<typeof TradeUpdateEventTypeSchema>

export const TradeUpdateEventV2LegSchema = z
  .object({
    commission: z
      .string()
      .meta({
        description:
          'The commission charged on this leg\'s execution. On a `trade_bust` event it is negative, refunding the busted execution\'s commission.\n\nOmitted when the execution carries no commission, such as on an equity leg. A zero commission is sent as `"0"`.\n\nA later event can list the same execution again, so key commissions by `execution_id` instead of adding up every event.',
        examples: ['0.65'],
      })
      .exactOptional(),
    execution_id: z
      .uuid()
      .meta({
        description:
          'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.',
      })
      .exactOptional(),
    order_id: z.uuid().min(1).meta({ description: 'Order UUID' }).exactOptional(),
    price: z
      .string()
      .meta({ description: 'The average price per share for this event.' })
      .exactOptional(),
    qty: z
      .string()
      .meta({ description: 'The amount of shares filled for this event' })
      .exactOptional(),
    symbol: z.string().meta({ description: 'Symbol of an asset' }).exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp of this event leg\n' })
      .exactOptional(),
  })
  .meta({ description: 'Represents filled qty/price and commission of legs.' })

export type TradeUpdateEventV2Leg = z.infer<typeof TradeUpdateEventV2LegSchema>

export const TradeUpdateEventV2Schema = z
  .object({
    account_id: z.uuid().min(1).meta({ description: 'Account UUID' }).exactOptional(),
    at: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({ description: 'Timestamp of event' })
      .exactOptional(),
    event: TradeUpdateEventTypeSchema.exactOptional(),
    event_id: z
      .ulid()
      .meta({ description: 'lexically sortable, monotonically increasing character array' })
      .exactOptional(),
    execution_id: z
      .string()
      .meta({
        description:
          'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.\nNot present for `MultilegOptions`\n',
      })
      .exactOptional(),
    legs: z
      .array(TradeUpdateEventV2LegSchema)
      .meta({
        description:
          'Only present when event is for `MultilegOptions`. Represents filled qty/price and commission of legs.\n',
      })
      .exactOptional(),
    order: OrderSchema.exactOptional(),
    position_qty: z
      .string()
      .meta({
        description:
          'Only present when event is either `fill` or `partial_fill` other than `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
      })
      .exactOptional(),
    position_qtys: z
      .string()
      .meta({
        description:
          'Only present when event is either `fill` or `partial_fill` for `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
      })
      .exactOptional(),
    previous_execution_id: z
      .uuid()
      .meta({
        description:
          'ID of the original execution that was busted or corrected (present only in trade_bust and trade_correct events).',
      })
      .exactOptional(),
    price: z
      .string()
      .meta({
        description:
          'Only present when event is either `fill` or `partial_fill`. The average price per share at which the order was filled.',
      })
      .exactOptional(),
    qty: z
      .string()
      .meta({
        description:
          'Only present when event is either `fill`, `partial_fill`, `trade_bust` and `trade_correct`. The amount of shares this Trade order was for. <br /> For `trade_bust` events, the qty field may be negative, representing a reversal of the original quantity.',
      })
      .exactOptional(),
    reason: z
      .string()
      .nullable()
      .meta({
        description:
          "Machine-readable code that explains **why** the event occurred. Only present when a reason applies; omitted from routine lifecycle events such as `new`, `fill`, and `partial_fill`.\n\nKnown values:\n\n| Value | Event(s) | Meaning |\n| --- | --- | --- |\n| `CORPORATE_ACTION` | `canceled` | Alpaca canceled the order internally because the underlying is scheduled for a mandatory corporate action other than a cash dividend (e.g. reverse split, symbol/CUSIP change, merger, liquidation). Emitted by the overnight-session lifecycle and, where enabled by Alpaca, the daytime GTC corporate-action sweep. Not emitted when the cancel is routed to the upstream venue instead (e.g. day-session, `extended_hours=false`, agency- or mixed-capacity orders); those `canceled` events carry the venue's own text in `reason` if any. |\n| `TOO_LATE_TO_CANCEL` | `order_cancel_rejected`, `order_replace_rejected` | The cancel or replace request arrived after the order had already reached a terminal state (typically `filled`). |\n| `TRADE_BUST` | `trade_bust` | Alpaca operations replayed or synthesized a bust of a previously reported execution. Busts that originate from the upstream venue surface the venue's own text in `reason` (or omit it entirely), so consumers should not rely on `TRADE_BUST` alone to identify all busts — key on the `event` field (`trade_bust`) for that. |\n\nFree-form strings may also appear in `reason`. In particular, `canceled`, `trade_bust`, and `trade_correct` events originating from the upstream venue carry the venue's own text field (when the venue provides one) rather than an Alpaca-defined code. Consumers should tolerate unknown values and, where they need to distinguish cases, key on `event` first and use `reason` as a secondary hint.\n",
        examples: ['CORPORATE_ACTION'],
      })
      .exactOptional(),
    settle_date: z.iso
      .date()
      .meta({
        description:
          'Settlement date of the trade in format `YYYY-MM-DD` for `fill` and `partial_fill` events',
        examples: ['2026-03-03'],
      })
      .exactOptional(),
    swap_rate: z
      .string()
      .meta({
        description:
          'Only present for `local currency trading account` or `crypto asset trade` when event is either `fill` or `partial_fill`. The swap rate at which the current trade was filled.',
      })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Has various different meanings depending on the value of `event`, please see the [Trading Events](https://alpaca.markets/docs/api-references/broker-api/events/#trade-events)\nEnum in the documentation or the TradeUpdateEventType model for more details on when it means different things.\n',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents an update to an order/trade, sent over the events streaming api.',
  })

export type TradeUpdateEventV2 = z.infer<typeof TradeUpdateEventV2Schema>

export const TransactionSchema = z
  .object({
    account_id: z.string().meta({ description: 'The ledger ID' }).exactOptional(),
    account_name: z.string().meta({ description: 'The ledger name' }).exactOptional(),
    account_no: z.string().meta({ description: 'The ledger account number' }).exactOptional(),
    amount: z.string().meta({ description: 'Total amount of the transaction' }).exactOptional(),
    balance: z
      .string()
      .meta({ description: 'Ending balance after the transaction has been applied' })
      .exactOptional(),
    contra_account_name: z
      .string()
      .meta({ description: 'Contra account of transaction' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Plain text overview of the transaction' })
      .exactOptional(),
    entry_type: z.string().meta({ description: 'Type of transaction' }).exactOptional(),
    system_date: z.string().meta({ description: 'Date of transaction' }).exactOptional(),
  })
  .meta({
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
  })

export type Transaction = z.infer<typeof TransactionSchema>

export const TransferIRADetailsSchema = z.object({
  distribution_reason: z
    .string()
    .meta({ examples: ['normal'] })
    .exactOptional(),
  fed_withholding_amount: z
    .string()
    .meta({ examples: ['102.5'] })
    .exactOptional(),
  fed_withholding_pct: z
    .string()
    .meta({ examples: ['10.25'] })
    .exactOptional(),
  state_withholding_amount: z
    .string()
    .meta({ examples: ['97.5'] })
    .exactOptional(),
  state_withholding_pct: z
    .string()
    .meta({ examples: ['9.75'] })
    .exactOptional(),
  tax_year: z
    .string()
    .meta({ examples: ['2024'] })
    .exactOptional(),
})

export type TransferIRADetails = z.infer<typeof TransferIRADetailsSchema>

export const TransferSchema = z
  .object({
    account_id: z.uuid().meta({ description: 'The account ID' }),
    additional_information: z
      .string()
      .nullable()
      .meta({ description: 'Additional information. Only applies when type = "wire".' })
      .exactOptional(),
    amount: z.string().meta({ description: 'Must be > 0.00' }),
    bank_id: z
      .uuid()
      .meta({ description: 'The ID of the Bank, only present if type = "wire"' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when transfer was created' }),
    direction: TransferDirectionSchema,
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when transfer expires' })
      .exactOptional(),
    fee: z
      .string()
      .nullable()
      .meta({ description: 'Fee amount to be collected. Only applies when type = "wire".' })
      .exactOptional(),
    fee_payment_method: z
      .string()
      .nullable()
      .meta({ description: 'Either "user" or "invoice". Only applies when type = "wire".' })
      .exactOptional(),
    hold_until: z.iso.datetime({ offset: true }).exactOptional(),
    id: z.uuid().meta({ description: 'The transfer ID' }),
    instant_amount: z.string().exactOptional(),
    ira: TransferIRADetailsSchema.exactOptional(),
    reason: z.string().nullable().meta({ description: 'Cause of the status' }).exactOptional(),
    relationship_id: z
      .uuid()
      .meta({ description: 'The ACH relationship ID only present if type = "ach"' })
      .exactOptional(),
    requested_amount: z
      .string()
      .nullable()
      .meta({ description: 'Must be > 0.00. Only applies when type = "wire".' })
      .exactOptional(),
    status: TransferStatusSchema,
    type: TransferTypeSchema,
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when transfer was updated' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Transfer = z.infer<typeof TransferSchema>

export const TransferStatusFromSchema = z
  .xor([TransferStatusSchema, z.literal('')])
  .meta({
    description:
      'Previous transfer status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
  })

export type TransferStatusFrom = z.infer<typeof TransferStatusFromSchema>

export const TransferStatusEventSchema = z
  .object({
    account_id: z.uuid().min(1).meta({ description: 'Account UUID' }),
    at: z.iso
      .datetime({ offset: true })
      .min(1)
      .meta({ description: 'Timestamp of when the transfer status changed' }),
    event_id: z
      .int()
      .meta({
        description:
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
      })
      .exactOptional(),
    event_ulid: z
      .ulid()
      .meta({ description: 'lexically sortable, monotonically increasing character array' }),
    status_from: TransferStatusFromSchema,
    status_to: TransferStatusSchema,
    transfer_id: z.uuid().min(1).meta({ description: 'Transfer UUID' }),
  })
  .meta({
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
  })

export type TransferStatusEvent = z.infer<typeof TransferStatusEventSchema>

export const TravelRuleValidationErrorCodeSchema = z
  .enum([
    'INVALID_DATA',
    'UNKNOWN_VASP',
    'ADDRESS_BELONGS_TO_VASP',
    'TRAVEL_RULE_ACTION_REQUIRED',
    'BENEFICIARY_NAME_REQUIRED',
  ])
  .meta({
    description: 'Machine-readable code identifying the travel rule validation failure.',
    examples: ['BENEFICIARY_NAME_REQUIRED'],
  })

export type TravelRuleValidationErrorCode = z.infer<typeof TravelRuleValidationErrorCodeSchema>

export const TravelRuleFieldOptionSchema = z
  .object({ description: z.string(), value: z.string() })
  .meta({
    description: 'Allowed value for a travel rule field that accepts a fixed set of choices.',
  })

export type TravelRuleFieldOption = z.infer<typeof TravelRuleFieldOptionSchema>

export const TravelRuleRequiredFieldSchema = z
  .object({
    description: z.string(),
    field: z.string(),
    options: z
      .array(TravelRuleFieldOptionSchema)
      .nullable()
      .meta({
        description: "List of valid choices for 'enum' types. Null for simple strings or booleans.",
      })
      .exactOptional(),
    value_type: z.enum(['string', 'bool']),
  })
  .meta({ description: 'Request field required to complete a travel rule action.' })

export type TravelRuleRequiredField = z.infer<typeof TravelRuleRequiredFieldSchema>

export const TravelRuleNextActionSchema = z
  .object({
    description: z.string(),
    name: z.string(),
    required_fields: z.array(TravelRuleRequiredFieldSchema).exactOptional(),
    type: z.enum(['REQUIRED', 'ONE_OF']),
  })
  .meta({ description: 'Action the client must take to satisfy travel rule requirements.' })

export type TravelRuleNextAction = z.infer<typeof TravelRuleNextActionSchema>

export const TravelRuleValidationErrorSchema = z
  .object({
    error_code: TravelRuleValidationErrorCodeSchema,
    message: z
      .string()
      .meta({
        examples: ["Please provide the beneficiary's name. Select one of the following options."],
      }),
    next_actions: z.array(TravelRuleNextActionSchema).meta({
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
  })
  .meta({ description: 'Travel rule validation failure and the actions required to correct it.' })

export type TravelRuleValidationError = z.infer<typeof TravelRuleValidationErrorSchema>

export const WalletErrorSchema = z
  .strictObject({ message: z.string().meta({ examples: ['travel_rule_info is missing'] }) })
  .meta({ description: 'A wallet error response.' })

export type WalletError = z.infer<typeof WalletErrorSchema>

export const TravelRuleErrorResponseSchema = z
  .xor([TravelRuleValidationErrorSchema, WalletErrorSchema])
  .meta({ description: 'A wallet or travel rule validation error.' })

export type TravelRuleErrorResponse = z.infer<typeof TravelRuleErrorResponseSchema>

export const TravelRuleManualEntrySchema = z
  .object({
    vasp_name: z
      .string()
      .meta({ description: 'The name of the receiving exchange.', examples: ['Alpaca'] }),
    vasp_website: z
      .url()
      .meta({
        description: "The receiving exchange's website.",
        examples: ['https://alpaca.markets'],
      }),
  })
  .meta({
    description:
      'Information about a beneficiary VASP that is not available in the VASP directory.',
  })

export type TravelRuleManualEntry = z.infer<typeof TravelRuleManualEntrySchema>

export const TravelRuleInfoSchema = z
  .object({
    beneficiary_country_of_residence: z
      .string()
      .meta({
        description: "ISO 3166-1 country code for the beneficiary's country of residence.",
        examples: ['US'],
      })
      .exactOptional(),
    beneficiary_entity_name: z
      .string()
      .min(1)
      .meta({
        description: "The beneficiary's legal entity name (required for legal entities)",
        examples: ['Alpaca Crypto LLC'],
      })
      .exactOptional(),
    beneficiary_family_name: z
      .string()
      .min(1)
      .meta({
        description: "The beneficiary's last name (required for natural persons)",
        examples: ['Doe'],
      })
      .exactOptional(),
    beneficiary_geographic_address_building_number: z
      .string()
      .meta({
        description: "Building number in the beneficiary's geographic address.",
        examples: ['1'],
      })
      .exactOptional(),
    beneficiary_geographic_address_country: z
      .string()
      .meta({
        description:
          "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
        examples: ['US'],
      })
      .exactOptional(),
    beneficiary_geographic_address_post_code: z
      .string()
      .meta({
        description: "Postal code in the beneficiary's geographic address.",
        examples: ['10001'],
      })
      .exactOptional(),
    beneficiary_geographic_address_street_name: z
      .string()
      .meta({
        description: "Street name in the beneficiary's geographic address.",
        examples: ['Main Street'],
      })
      .exactOptional(),
    beneficiary_geographic_address_town_name: z
      .string()
      .meta({
        description: "Town or city in the beneficiary's geographic address.",
        examples: ['New York'],
      })
      .exactOptional(),
    beneficiary_given_name: z
      .string()
      .min(1)
      .meta({
        description: "The beneficiary's first name (required for natural persons)",
        examples: ['John'],
      })
      .exactOptional(),
    beneficiary_is_self_hosted: z
      .boolean()
      .meta({
        description: 'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
        examples: [true],
      })
      .exactOptional(),
    beneficiary_manual_entry: TravelRuleManualEntrySchema.exactOptional(),
    beneficiary_vasp_id: z
      .string()
      .regex(/^did:[a-zA-Z0-9]*:.*$/)
      .meta({
        description: "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
        examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
  })

export type TravelRuleInfo = z.infer<typeof TravelRuleInfoSchema>

export const UnexpectedErrorSchema = z
  .object({ error: z.string(), message: z.string() })
  .meta({
    description:
      'Returned when request handling stops unexpectedly. This body has no numeric code.',
  })

export type UnexpectedError = z.infer<typeof UnexpectedErrorSchema>

export const UpdateOrderRequestSchema = z
  .object({
    advanced_instructions: AdvancedInstructionsSchema.exactOptional(),
    client_order_id: z
      .string()
      .max(128)
      .meta({
        description:
          'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
        examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
      })
      .exactOptional(),
    limit_price: z
      .string()
      .meta({
        description:
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
        examples: ['3.14'],
      })
      .exactOptional(),
    notional: z
      .string()
      .meta({
        description:
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
        examples: ['750'],
      })
      .exactOptional(),
    qty: z
      .string()
      .meta({
        description:
          'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
        examples: ['4'],
      })
      .exactOptional(),
    stop_price: z
      .string()
      .meta({
        description: "Required if original order's `type` field was stop or stop_limit",
        examples: ['3.14'],
      })
      .exactOptional(),
    time_in_force: TimeInForceSchema.exactOptional(),
    trail: z
      .string()
      .meta({
        description: 'The new value of the trail_price or trail_percent',
        examples: ['3.14'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the fields that are editable in an order replace/update call.\n\nNote: client_order_id is currently not editable on its own, one of the other fields must be changed at the same time to effectively replace the order.\n\nNote: `commission`, `commission_type`, and `commission_bps` are not editable. They are ignored on a replace request and have no effect.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
  })

export type UpdateOrderRequest = z.infer<typeof UpdateOrderRequestSchema>

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = z
  .object({ travel_rule_info: TravelRuleInfoSchema })
  .meta({ description: 'Travel rule information to associate with a whitelisted address.' })

export type UpdateWhitelistedAddressTravelRuleInfoRequest = z.infer<
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema
>

export const WatchlistSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the account that owns this watchlist.\n' }),
    assets: z
      .array(AssetSchema)
      .meta({ description: 'The contents of the watchlist, in the order as registered' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When watchlist was created' }),
    id: z.uuid().meta({ description: 'Unique identifier of the watchlist itself.\n' }),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .meta({ description: 'User friendly Name of watchlist' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When watchlist was last updated' }),
  })
  .meta({
    description:
      'Represents a set of securities observed by a user.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
  })

export type Watchlist = z.infer<typeof WatchlistSchema>

export const WatchlistWithoutAssetSchema = z
  .object({
    account_id: z
      .uuid()
      .meta({ description: 'Unique identifier of the account that owns this watchlist.\n' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When watchlist was created' }),
    id: z.uuid().meta({ description: 'Unique identifier of the watchlist itself.\n' }),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .meta({ description: 'User friendly Name of watchlist' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When watchlist was last updated' }),
  })
  .meta({ description: 'Represents a set of securities observed by a user.' })

export type WatchlistWithoutAsset = z.infer<typeof WatchlistWithoutAssetSchema>

export const WhitelistedAddressSchema = z.object({
  address: z.string().meta({ description: 'The whitelisted address' }).exactOptional(),
  asset: z
    .string()
    .meta({ description: 'Symbol of underlying asset for the whitelisted address' })
    .exactOptional(),
  chain: z
    .string()
    .meta({ description: 'Underlying network this address represents' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp (RFC3339) of account creation.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique ID for whitelisted address' }).exactOptional(),
  status: z
    .enum(['APPROVED', 'PENDING'])
    .meta({
      description:
        'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
    })
    .exactOptional(),
  travel_rule_info: TravelRuleInfoSchema.meta({
    description: 'Travel rule information associated with the whitelisted address.',
  }).exactOptional(),
})

export type WhitelistedAddress = z.infer<typeof WhitelistedAddressSchema>

export const BicSchema = z
  .string()
  .regex(/^[A-Z0-9]{11}$/)
  .length(11)
  .meta({ description: 'Business Identifier Code (BIC/SWIFT).', examples: ['IRVTUS3NXXX'] })

export type Bic = z.infer<typeof BicSchema>

export const BondStatusSchema = z
  .enum(['outstanding', 'matured', 'pre_issuance'])
  .meta({ description: 'Status of the bond.' })

export type BondStatus = z.infer<typeof BondStatusSchema>

export const CalendarDaySchema = z
  .object({
    core_end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end time of the core market session.',
        examples: ['2025-01-02T16:00:00-05:00'],
      }),
    core_start: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start time of the core market session.',
        examples: ['2025-01-02T09:30:00-05:00'],
      }),
    date: z.iso
      .date()
      .meta({ description: 'The date of the calendar day.', examples: ['2025-01-02'] }),
    lunch_end: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end time of the lunch session.' })
      .exactOptional(),
    lunch_start: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start time of the lunch session.' })
      .exactOptional(),
    post_end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end time of the after-hours session.',
        examples: ['2025-01-02T20:00:00-05:00'],
      })
      .exactOptional(),
    post_start: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start time of the after-hours session.',
        examples: ['2025-01-02T16:00:00-05:00'],
      })
      .exactOptional(),
    pre_end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end time of the pre-market session.',
        examples: ['2025-01-02T09:30:00-05:00'],
      })
      .exactOptional(),
    pre_start: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start time of the pre-market session.',
        examples: ['2025-01-02T04:00:00-05:00'],
      })
      .exactOptional(),
    settlement_date: z.iso
      .date()
      .meta({ description: 'The settlement date.', examples: ['2025-01-03'] })
      .exactOptional(),
  })
  .meta({ description: 'A calendar day.' })

export type CalendarDay = z.infer<typeof CalendarDaySchema>

export const CallTypeSchema = z
  .enum(['ordinary', 'make_whole', 'regulatory', 'special'])
  .meta({
    description:
      'The type of call on the bond refers to one of a variety of circumstances under which a callable bond may be called.',
  })

export type CallType = z.infer<typeof CallTypeSchema>

export const MarketAcronymSchema = z
  .string()
  .meta({ description: 'The acronym of the market.', examples: ['NYSE'] })

export type MarketAcronym = z.infer<typeof MarketAcronymSchema>

export const MicSchema = z
  .string()
  .regex(/^[A-Z0-9]{4}$/)
  .length(4)
  .meta({ description: 'Market identifier code (ISO 10383).', examples: ['XNYS'] })

export type Mic = z.infer<typeof MicSchema>

export const MarketNameSchema = z
  .string()
  .meta({ description: 'The full name of the market.', examples: ['New York Stock Exchange'] })

export type MarketName = z.infer<typeof MarketNameSchema>

export const MarketTimezoneSchema = z
  .string()
  .meta({ description: 'The timezone of the market.', examples: ['America/New_York'] })

export type MarketTimezone = z.infer<typeof MarketTimezoneSchema>

export const PublicMarketSchema = z
  .object({
    acronym: MarketAcronymSchema,
    bic: BicSchema.exactOptional(),
    mic: MicSchema.exactOptional(),
    name: MarketNameSchema,
    timezone: MarketTimezoneSchema,
  })
  .meta({ description: 'A market.' })

export type PublicMarket = z.infer<typeof PublicMarketSchema>

export const PhaseSchema = z.enum(['closed', 'pre', 'core', 'lunch', 'post'])

export type Phase = z.infer<typeof PhaseSchema>

export const ClockSchema = z.object({
  is_market_day: z.boolean().meta({ description: 'Whether the clock is on a market day.' }),
  market: PublicMarketSchema,
  next_market_close: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Next market close timestamp' }),
  next_market_open: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Next market open timestamp' }),
  phase: PhaseSchema,
  phase_until: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end of the current phase.' }),
  timestamp: z.iso.datetime({ offset: true }).meta({ description: 'The time on the clock.' }),
})

export type Clock = z.infer<typeof ClockSchema>

export const ClockRespSchema = z
  .object({ clocks: z.array(ClockSchema) })
  .meta({ description: 'Clock response.' })

export type ClockResp = z.infer<typeof ClockRespSchema>

export const CouponFrequencySchema = z
  .enum(['annual', 'semi_annual', 'quarterly', 'monthly', 'zero'])
  .meta({ description: 'How often the coupon is paid' })

export type CouponFrequency = z.infer<typeof CouponFrequencySchema>

export const CouponTypeSchema = z
  .enum(['fixed', 'floating', 'zero'])
  .meta({ description: 'The type of the coupon rate' })

export type CouponType = z.infer<typeof CouponTypeSchema>

export const DayCountSchema = z
  .enum(['A/360', 'A/365', '30/360', '30/365', 'A/A', '30E/360', 'B/252', 'A/364'])
  .meta({
    description:
      'The day count convention used to calculate accrued interest.\n\n- `A/360`: calculates the daily interest using a 360-day year and then multiplies that by the actual number of days in each time period.\n- `A/365`: calculates the daily interest using a 365-day year and then multiplies that by the actual number of days in each time period.\n- `30/360`: calculates the daily interest using a 360-day year and then multiplies that by 30 (standardized month).\n- `30/365`: calculates the daily interest using a 365-day year and then multiplies that by 30 (standardized month).\n- `A/A`: calculates the daily interest using the actual number of days in the year and then multiplies that by the actual number of days in each time period.\n- `30E/360`: number of days equals to the actual number of days (for February). If the start date or the end date of the period is the 31st of a month, that date is set to the 30th. The number of days in a year is 360.\n- `B/252`: calculates the daily interest using a 252-business-day year and then multiplies that by the actual number of days in each time period.\n- `A/364`: calculates the daily interest using a 364-day year and then multiplies that by the actual number of days in each time period.\n',
  })

export type DayCount = z.infer<typeof DayCountSchema>

export const LegacyCalendarDaySchema = z
  .object({
    close: z
      .string()
      .meta({
        description: 'The time the market closes at on this date in HH:MM format.',
        examples: ['16:00'],
      }),
    date: z.iso
      .date()
      .meta({ description: 'Date string in YYYY-MM-DD format.', examples: ['2025-01-02'] }),
    open: z
      .string()
      .meta({
        description: 'The time the market opens at on this date in HH:MM format.',
        examples: ['09:30'],
      }),
    session_close: z
      .string()
      .meta({
        description: 'The time the session closes at on this date in HHMM format.',
        examples: ['2000'],
      }),
    session_open: z
      .string()
      .meta({
        description: 'The time the session opens at on this date in HHMM format.',
        examples: ['0400'],
      }),
    settlement_date: z.iso
      .date()
      .meta({
        description:
          'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
        examples: ['2025-01-03'],
      }),
  })
  .meta({ description: 'A calendar day.' })

export type LegacyCalendarDay = z.infer<typeof LegacyCalendarDaySchema>

export const LegacyClockSchema = z
  .object({
    is_open: z.boolean().meta({ description: 'Whether or not the market is open.' }),
    next_close: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Next market close timestamp.' }),
    next_open: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Next market open timestamp.' }),
    timestamp: z.iso.datetime({ offset: true }).meta({ description: 'Current timestamp.' }),
  })
  .meta({
    examples: [
      {
        is_open: true,
        next_close: '2025-06-24T16:00:00-04:00',
        next_open: '2025-06-25T09:30:00-04:00',
        timestamp: '2025-06-24T14:15:22-04:00',
      },
    ],
  })

export type LegacyClock = z.infer<typeof LegacyClockSchema>

export const LegacyPublicCalendarRespSchema = z.array(LegacyCalendarDaySchema)

export type LegacyPublicCalendarResp = z.infer<typeof LegacyPublicCalendarRespSchema>

export const MarketSchema = z
  .enum([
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
  ])
  .meta({ description: 'The market identifier (MIC, BIC, or acronym).' })

export type Market = z.infer<typeof MarketSchema>

export const PublicCalendarRespSchema = z
  .object({
    calendar: z.array(CalendarDaySchema).meta({ description: 'The market calendar.' }),
    market: PublicMarketSchema,
  })
  .meta({ description: 'Calendar response.' })

export type PublicCalendarResp = z.infer<typeof PublicCalendarRespSchema>

export const SpOutlookSchema = z
  .enum(['positive', 'negative', 'developing', 'stable', 'not_rated', 'not_meaningful'])
  .meta({
    description:
      "A Standard & Poor's rating outlook indicates S&P's view regarding the potential direction of a long-term credit rating over the intermediate term (2 years for investment grade, 1 year for speculative grade)",
  })

export type SpOutlook = z.infer<typeof SpOutlookSchema>

export const TreasurySubtypeSchema = z
  .enum(['bond', 'bill', 'note', 'strips', 'tips', 'floating'])
  .meta({ description: 'The subtype of the treasury.' })

export type TreasurySubtype = z.infer<typeof TreasurySubtypeSchema>

export const UsCorporateSchema = z
  .object({
    accrued_interest: z
      .number()
      .meta({
        description:
          'The interest that has accumulated on a bond in dollars per bond between the last interest payment and the present date that has not yet been paid to the bondholder',
      })
      .exactOptional(),
    bond_status: BondStatusSchema,
    call_type: CallTypeSchema.exactOptional(),
    callable: z
      .boolean()
      .meta({
        description:
          'Whether the bond is callable, meaning the issuer has the right, but not the obligation to redeem the bond - in other words, pay out the bondholder - before its maturity date at a set price (the call price)',
      }),
    close_price: z
      .number()
      .meta({
        description:
          'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
      })
      .exactOptional(),
    close_price_date: z.iso
      .date()
      .meta({ description: 'The date of the close price' })
      .exactOptional(),
    close_yield_to_maturity: z
      .number()
      .meta({ description: 'Yield to maturity of the treasury after the last close' })
      .exactOptional(),
    close_yield_to_worst: z
      .number()
      .meta({ description: 'Yield to worst of the treasury after the last close' })
      .exactOptional(),
    convertible: z
      .boolean()
      .meta({ description: 'A flag indicating whether the bond is convertible' }),
    country_domicile: z
      .string()
      .meta({
        description:
          'The country where the corporate is domiciled in the 2-alpha country code format (e.g., US, CA)',
      }),
    coupon: z
      .number()
      .meta({
        description: 'The annual interest rate paid on the bond as a percentage of par value',
      }),
    coupon_frequency: CouponFrequencySchema,
    coupon_type: CouponTypeSchema,
    cusip: z
      .string()
      .regex(/^[A-Z0-9]{9}$/)
      .length(9)
      .meta({
        description:
          'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
      }),
    dated_date: z.iso
      .date()
      .meta({
        description:
          'The dated date marks the beginning of the period for which interest starts accruing on the bond',
      }),
    day_count: DayCountSchema,
    description: z.string().meta({ description: 'Description of the corporate bond' }),
    description_short: z.string().meta({ description: 'Short description of the corporate bond' }),
    first_coupon_date: z.iso
      .date()
      .meta({ description: 'The date of the first coupon payment' })
      .exactOptional(),
    fractionable: z
      .boolean()
      .meta({ description: 'Whether the corporate can be traded in fractional amounts' }),
    isin: z
      .string()
      .regex(/^[A-Z]{2}[A-Z0-9]{9}[0-9]$/)
      .length(12)
      .meta({ description: 'International Securities Identification Number' }),
    issue_date: z.iso.date().meta({ description: 'The date on which the bond was issued' }),
    issue_minimum_denomination: z
      .number()
      .meta({
        description: 'The smallest unit of the bond that can be purchased at its initial offering',
      }),
    issue_price: z
      .number()
      .meta({
        description:
          'The price at which the bond was originally issued as a percentage of par value',
      }),
    issue_size: z
      .number()
      .meta({ description: 'The total size amount of the bond issue in the issuing currency' }),
    issuer: z.string().meta({ description: 'The name of the issuer of the corporate bond' }),
    last_coupon_date: z.iso
      .date()
      .meta({ description: 'The date of the last coupon payment' })
      .exactOptional(),
    liquidity_institutional_aggregate: z
      .number()
      .meta({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell (no minimum trading sizes)',
      })
      .exactOptional(),
    liquidity_institutional_buy: z
      .number()
      .meta({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy (no minimum trading sizes)',
      })
      .exactOptional(),
    liquidity_institutional_sell: z
      .number()
      .meta({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell (no minimum trading sizes)',
      })
      .exactOptional(),
    liquidity_micro_aggregate: z
      .number()
      .meta({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to $1,000.00',
      })
      .exactOptional(),
    liquidity_micro_buy: z
      .number()
      .meta({
        description:
          'Score (from 1-5 if the bond is priced, or null if the bond is not tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $1,000.00',
      })
      .exactOptional(),
    liquidity_micro_sell: z
      .number()
      .meta({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to $1,000.00',
      })
      .exactOptional(),
    liquidity_retail_aggregate: z
      .number()
      .meta({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to 10,000',
      })
      .exactOptional(),
    liquidity_retail_buy: z
      .number()
      .meta({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $10,000.00',
      })
      .exactOptional(),
    liquidity_retail_sell: z
      .number()
      .meta({
        description:
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to 10,000',
      })
      .exactOptional(),
    marginable: z.boolean().meta({ description: 'Whether the corporate is marginable' }),
    maturity_date: z.iso
      .date()
      .meta({ description: 'The date on which the bond matures' })
      .exactOptional(),
    next_call_date: z.iso
      .date()
      .meta({ description: 'The date of the next possible call on the bond.' })
      .exactOptional(),
    next_call_price: z
      .number()
      .meta({
        description:
          'The price at which a callable bond can be redeemed by the issuer on the next call date, as a percentage of par.',
      })
      .exactOptional(),
    next_coupon_date: z.iso
      .date()
      .meta({ description: 'The date of the next coupon payment' })
      .exactOptional(),
    par_value: z
      .number()
      .meta({
        description:
          'The amount that the issuer of the bond will pay back to the bondholder upon maturity',
      }),
    perpetual: z.boolean().meta({ description: 'A flag representing whether a bond is perpetual' }),
    puttable: z
      .boolean()
      .meta({
        description:
          'Whether the bond is puttable, meaning the bondholder has the right, but not the obligation to sell the bond back to the issuer at a set price (the put price) on specified dates before maturity',
      }),
    reg_s: z
      .boolean()
      .meta({
        description:
          'Indicates whether the security falls under Regulation S, a rule that provides an exemption from the registration requirements for securities offerings made outside the United States',
      }),
    reissue_date: z.iso
      .date()
      .meta({ description: 'The date on which the corporate was reissued' })
      .exactOptional(),
    reissue_price: z
      .number()
      .meta({
        description: 'The price at which the corporate was reissued as a percentage of par value',
      })
      .exactOptional(),
    reissue_size: z
      .number()
      .meta({
        description: 'The total size amount of the corporate reissue in the issuing currency',
      })
      .exactOptional(),
    sector: z.string().meta({ description: 'The sector of the corporate bond' }),
    seniority: z.string().meta({ description: 'The seniority of the corporate bond' }),
    sp_creditwatch: z
      .string()
      .meta({
        description:
          "S&P's CreditWatch highlights S&P's opinion regarding the potential direction of a short-term or long-term rating",
      })
      .exactOptional(),
    sp_creditwatch_date: z.iso
      .date()
      .meta({
        description:
          "The date of the most recent Standard & Poor's CreditWatch for the bond in YYYY-MM-DD format",
      })
      .exactOptional(),
    sp_outlook: SpOutlookSchema.exactOptional(),
    sp_outlook_date: z.iso
      .date()
      .meta({
        description:
          "The date of the most recent Standard & Poor's outlook for the bond in YYYY-MM-DD format",
      })
      .exactOptional(),
    sp_rating: z
      .string()
      .meta({ description: "Standard & Poor's rating for the bond in the standard AAA - D format" })
      .exactOptional(),
    sp_rating_date: z.iso
      .date()
      .meta({
        description:
          "The date in the timezone of the issuing country of the most recent Standard & Poor's rating for the bond in YYYY-MM-DD format",
      })
      .exactOptional(),
    ticker: z.string().meta({ description: 'The ticker symbol of the corporate' }),
    tradable: z.boolean().meta({ description: 'Whether the treasury is tradable' }),
  })
  .meta({ description: 'A US corporate' })

export type UsCorporate = z.infer<typeof UsCorporateSchema>

export const UsCorporatesRespSchema = z.object({ us_corporates: z.array(UsCorporateSchema) })

export type UsCorporatesResp = z.infer<typeof UsCorporatesRespSchema>

export const UsTreasurySchema = z
  .object({
    bond_status: BondStatusSchema,
    close_price: z
      .number()
      .meta({
        description:
          'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
      })
      .exactOptional(),
    close_price_date: z.iso
      .date()
      .meta({ description: 'The date of the close price' })
      .exactOptional(),
    close_yield_to_maturity: z
      .number()
      .meta({ description: 'Yield to maturity of the treasury after the last close' })
      .exactOptional(),
    close_yield_to_worst: z
      .number()
      .meta({ description: 'Yield to worst of the treasury after the last close' })
      .exactOptional(),
    coupon: z
      .number()
      .meta({
        description: 'The annual interest rate paid on the bond as a percentage of par value',
      }),
    coupon_frequency: CouponFrequencySchema,
    coupon_type: CouponTypeSchema,
    cusip: z
      .string()
      .regex(/^[A-Z0-9]{9}$/)
      .length(9)
      .meta({
        description:
          'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
      }),
    description: z.string().meta({ description: 'Description of the treasury' }),
    description_short: z.string().meta({ description: 'Short description of the treasury' }),
    first_coupon_date: z.iso
      .date()
      .meta({ description: 'The date of the first coupon payment' })
      .exactOptional(),
    fractionable: z
      .boolean()
      .meta({ description: 'Whether the treasury can be traded in fractional amounts' }),
    isin: z
      .string()
      .regex(/^[A-Z]{2}[A-Z0-9]{9}[0-9]$/)
      .length(12)
      .meta({ description: 'International Securities Identification Number' }),
    issue_date: z.iso.date().meta({ description: 'The date on which the bond was issued' }),
    last_coupon_date: z.iso
      .date()
      .meta({ description: 'The date of the last coupon payment' })
      .exactOptional(),
    maturity_date: z.iso.date().meta({ description: 'The date on which the bond matures' }),
    next_coupon_date: z.iso
      .date()
      .meta({ description: 'The date of the next coupon payment' })
      .exactOptional(),
    subtype: TreasurySubtypeSchema,
    tradable: z.boolean().meta({ description: 'Whether the treasury is tradable' }),
  })
  .meta({ description: 'A US treasury' })

export type UsTreasury = z.infer<typeof UsTreasurySchema>

export const UsTreasuriesRespSchema = z.object({ us_treasuries: z.array(UsTreasurySchema) })

export type UsTreasuriesResp = z.infer<typeof UsTreasuriesRespSchema>

export const AccountDocumentTypeParamsSchema = z
  .enum([
    'account_application',
    'account_statement',
    'crypto_account_statement',
    'options_application',
    'tax_statement',
    'trade_confirmation_json',
    'trade_confirmation',
  ])
  .meta({ examples: ['account_statement'] })
export const AccountIDParamsSchema = z.uuid()
export const ActivityTypeParamsSchema = ActivityTypeFilterSchema
export const AfterParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2021-03-16T18:38:01.942282Z'] })
export const AssetClassParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.enum(['us_equity', 'us_option', 'crypto', 'all'])),
)
export const DirectionParamsSchema = z.enum(['asc', 'desc']).meta({ examples: ['desc'] })
export const DocumentIDParamsSchema = z.uuid()
export const IdempotencyKeyParamsSchema = z.string().max(36)
export const LegacyIdempotencyKeyParamsSchema = z.string().max(128)
export const OrderIDParamsSchema = z.uuid()
export const PageTokenParamsSchema = z.string().meta({ examples: ['MA=='] })
export const SortParamsSchema = z.enum(['asc', 'desc']).meta({ examples: ['desc'] })
export const SymbolsParamsSchema = z.string().meta({ examples: ['AAPL,TSLA,MSFT'] })
export const UntilParamsSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2021-03-16T18:38:01.942282Z'] })
export const EndParamsSchema = z.iso.date()
export const LegacyDateTypeParamsSchema = z.enum(['TRADING', 'SETTLEMENT'])
export const LegacyEndParamsSchema = z.iso.datetime({ offset: true })
export const LegacyStartParamsSchema = z.iso.datetime({ offset: true })
export const MarketParamsSchema = MarketSchema
export const MarketsParamsSchema = z.string()
export const StartParamsSchema = z.iso.date()
export const TimeParamsSchema = z.iso.datetime({ offset: true })
export const TimezoneParamsSchema = z.literal('UTC')

export const DeprecatedParamsHeaderSchema = z
  .string()
  .meta({ examples: ['"deprecatedParam", "sort=legacy"'] })
export const IdempotencyReplayedHeaderSchema = z.boolean().meta({ examples: [true] })
export const RatelimitLimitHeaderSchema = z.int()
export const RatelimitRemainingHeaderSchema = z.int()
export const RatelimitResetHeaderSchema = z.int()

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
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Malformed input.',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: z.string() } },
  description: 'Request is forbidden',
}
export const IdempotencyKeyConflictResponse = {
  content: {
    'application/json': {
      example: { code: 42210000, message: 'idempotency key reused with a different request body' },
      schema: ErrorSchema,
    },
  },
  description: 'The idempotency key was already used with a different request payload.',
}
export const NotAuthorizedResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
  description: 'Client is not authorized for this operation.',
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: ErrorSchema } },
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

export const getV1betaAccountsAccountIdFundingWalletHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  response: FundingWalletSchema,
})

export const postV1betaAccountsAccountIdFundingWalletHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  response: FundingWalletSchema,
})

export const getV1betaAccountsAccountIdFundingWalletFundingDetailsHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  query: z.object({
    payment_type: FundingDetailPaymentTypeSchema.exactOptional(),
    currency: z.string().exactOptional(),
  }),
  response: z.any(),
})

export const getV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
})

export const postV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  json: z.object({
    account_number: z.string().meta({ description: 'Bank account number.' }),
    account_type: z
      .enum(['checking', 'savings'])
      .meta({ description: 'Bank account type.' })
      .exactOptional(),
    bank_account_holder_name: z
      .string()
      .meta({ description: "Bank account holder's name." })
      .exactOptional(),
    bank_country: z
      .string()
      .meta({
        description:
          "Two-letter code for the country in which the beneficiary's bank account is held.",
      }),
    bank_name: z.string(),
    bic_swift: z.string().meta({ description: 'BIC/SWIFT code' }).exactOptional(),
    city: z.string().meta({ description: 'City' }),
    currency: z
      .string()
      .meta({
        description:
          "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
      }),
    iban: z.string().meta({ description: 'IBAN code' }).exactOptional(),
    postal_code: z.string().meta({ description: 'Postal code' }).exactOptional(),
    routing_code: z
      .string()
      .meta({
        description:
          'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
      })
      .exactOptional(),
    routing_code_type: z
      .enum([
        'sort_code',
        'aba',
        'bsb_code',
        'institution_no',
        'bank_code',
        'branch_code',
        'clabe',
        'cnaps',
        'ifsc',
      ])
      .meta({
        description:
          'Local payment routing system. If supplied, routing_code should also be supplied.',
      })
      .exactOptional(),
    state_or_province: z.string().meta({ description: 'State or province.' }).exactOptional(),
    street_address: z.string().meta({ description: 'First line of address.' }),
  }),
  response: FundingWalletRecipientBankSchema,
})

export const deleteV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
})

export const getV1betaAccountsAccountIdFundingWalletTransfersHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  response: ListTransfersResponseSchema,
})

export const getV1betaAccountsAccountIdFundingWalletTransfersTransferIdHandler = defineHandler({
  param: z.object({ account_id: z.string(), transfer_id: z.string() }),
  response: FundingWalletTransferSchema,
})

export const postV1betaAccountsAccountIdFundingWalletWithdrawalHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  json: CreateFundingWalletWithdrawalRequestSchema,
  response: FundingWalletTransferSchema,
})

export const postV1betaAccountsFundingWalletHandler = defineHandler({
  json: BatchCreateFundingWalletRequestSchema,
  response: BatchCreateFundingWalletResponseSchema,
})

export const postV1betaDemoBankingFundingHandler = defineHandler({
  json: DemoFundingTransferSchema,
  response: DemoFundingTransferSchema,
})

export const getV1beta1AcatsHandler = defineHandler({
  query: z.object({
    account_number: z.string().exactOptional(),
    transfer_type: AcatsDtccTransferTypeSchema.exactOptional(),
    transfer_direction: AcatsTransferDirectionSchema.exactOptional(),
    transfer_status: AcatsTransferStatusSchema.exactOptional(),
    dtcc_status: AcatsDtccStatusSchema.exactOptional(),
    contra_broker_number: z.string().exactOptional(),
    since: AcatsTimestampSchema.exactOptional(),
    until: AcatsTimestampSchema.exactOptional(),
    sort_direction: AcatsSortDirectionSchema.exactOptional(),
    sort_by: z
      .enum([
        'account_number',
        'total_transfer_value',
        'created_at',
        'contra_account_number',
        'contra_broker_number',
        'external_transfer_id',
        'settled_at',
        'status',
        'transfer_type',
        'updated_at',
      ])
      .default('created_at')
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    page_token: AcatsPageTokenSchema.exactOptional(),
  }),
  response: AcatsListTransfersResponseSchema,
})

export const getV1beta1AcatsAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    page_token: AcatsPageTokenSchema.exactOptional(),
  }),
  response: AcatsListTransfersResponseSchema,
})

export const postV1beta1AcatsAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: AcatsInitiateTransferRequestSchema,
  response: AcatsInitiateTransferResponseSchema,
})

export const getV1beta1AcatsAccountIdAcatsIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), acats_id: z.uuid() }),
  response: AcatsTransferSchema,
})

export const getV1beta1AcatsAccountIdAcatsIdAssetsHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), acats_id: z.uuid() }),
  response: AcatsListAssetsResponseSchema,
})

export const getV1beta1AcatsContrabrokersHandler = defineHandler({
  response: AcatsListContraBrokersResponseSchema,
})

export const getV1beta1LogosSymbolHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({ placeholder: z.string().exactOptional() }),
})

export const getV1AccountsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    created_after: z.iso.datetime({ offset: true }).exactOptional(),
    created_before: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.string().exactOptional(),
    sort: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['desc'] })
      .exactOptional(),
    entities: z
      .enum([
        'agreements',
        'contact',
        'disclosures',
        'documents',
        'identity',
        'trading_configurations',
        'trusted_contact',
      ])
      .exactOptional(),
  }),
  response: z.array(AccountExtendedSchema),
})

export const postV1AccountsHandler = defineHandler({
  json: AccountCreationRequestSchema,
  response: AccountSchema,
})

export const getV1AccountsAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  response: AccountExtendedSchema,
})

export const patchV1AccountsAccountIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: AccountUpdateRequestSchema,
  response: AccountExtendedSchema,
})

export const getV1AccountsAccountIdAchRelationshipsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({ statuses: z.string().exactOptional() }),
  response: z.array(ACHRelationshipSchema),
})

export const postV1AccountsAccountIdAchRelationshipsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: CreateACHRelationshipRequestSchema,
  response: ACHRelationshipSchema,
})

export const deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), ach_relationship_id: z.uuid() }),
})

export const postV1AccountsAccountIdActionsCloseHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
})

export const getV1AccountsAccountIdCipHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  response: CIPInfoSchema,
})

export const postV1AccountsAccountIdCipHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  json: CIPInfoSchema,
})

export const getV1AccountsAccountIdDocumentsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({
    start: z.iso.date().exactOptional(),
    end: z.iso.date().exactOptional(),
    type: z
      .enum([
        'account_application',
        'account_statement',
        'crypto_account_statement',
        'options_application',
        'tax_statement',
        'trade_confirmation_json',
        'trade_confirmation',
      ])
      .meta({ examples: ['account_statement'] })
      .exactOptional(),
  }),
  response: z.array(AccountDocumentSchema),
})

export const getV1AccountsAccountIdDocumentsDocumentIdDownloadHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), document_id: z.uuid() }),
})

export const postV1AccountsAccountIdDocumentsUploadHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: z.array(OwnerDocumentUploadRequestSchema),
})

export const getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadHandler = defineHandler({
  param: z.object({ account_id: z.string(), document_id: z.string() }),
})

export const patchV1AccountsAccountIdOnfidoSdkHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  json: z.object({
    outcome: OnfidoSDKOutcomeSchema,
    reason: z
      .string()
      .meta({ description: 'Any additional information related to the outcome' })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'The SDK token associated with the SDK flow you are updating the outcome for',
      }),
  }),
})

export const getV1AccountsAccountIdOnfidoSdkTokensHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({ referrer: z.string().exactOptional(), platform: z.string().exactOptional() }),
  response: z.object({ token: z.string().exactOptional() }),
})

export const postV1AccountsAccountIdOptionsApprovalHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: OptionsApprovalRequestSchema,
  response: OptionsApprovalResponseSchema,
})

export const getV1AccountsAccountIdRecipientBanksHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({
    status: z
      .enum(['ACTIVE', 'INACTIVE'])
      .meta({ examples: ['ACTIVE'] })
      .exactOptional(),
    bank_name: z.string().exactOptional(),
  }),
  response: z.array(BankSchema),
})

export const postV1AccountsAccountIdRecipientBanksHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: CreateBankRequestSchema,
  response: BankSchema,
})

export const deleteV1AccountsAccountIdRecipientBanksBankIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), bank_id: z.uuid() }),
})

export const postV1AccountsAccountIdTokenizationCallbackMintHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: TokenizationMintCallbackSchema,
  response: TokenizationRequestSchema,
})

export const postV1AccountsAccountIdTokenizationCallbackRedeemHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().max(128).exactOptional() }),
  json: TokenizationRedeemRequestSchema,
  response: TokenizationRedeemResponseSchema,
})

export const postV1AccountsAccountIdTokenizationMintHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().max(128).exactOptional() }),
  json: TokenizationMintRequestSchema,
  response: TokenizationMintResponseSchema,
})

export const getV1AccountsAccountIdTokenizationRequestsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({
    type: z.enum(['mint', 'redeem']).exactOptional(),
    status: z.enum(['pending', 'rejected', 'completed']).exactOptional(),
    underlying_symbol: z.string().exactOptional(),
    issuer: TokenizationIssuerSchema.exactOptional(),
    network: TokenizationNetworkSchema.exactOptional(),
    after: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
      .exactOptional(),
    before: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2025-09-30T18:38:01.942282Z'] })
      .exactOptional(),
  }),
  response: z.array(TokenizationRequestSchema),
})

export const getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdHandler = defineHandler(
  {
    param: z.object({ account_id: z.uuid(), tokenization_request_id: z.uuid() }),
    response: TokenizationRequestSchema,
  },
)

export const getV1AccountsAccountIdTokenizationRequestsByClientRequestIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({
    client_request_id: z.string().meta({ examples: ['ap-request-2025-11-04-001'] }),
  }),
  response: TokenizationRequestSchema,
})

export const getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({ issuer_request_id: z.string().meta({ examples: ['ABCDEF123'] }) }),
  response: TokenizationRequestSchema,
})

export const getV1AccountsAccountIdTransfersHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({
    direction: z.enum(['INCOMING', 'OUTGOING']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(TransferSchema),
})

export const postV1AccountsAccountIdTransfersHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  header: z.object({ 'idempotency-key': z.string().max(36).exactOptional() }),
  json: CreateTransferRequestSchema,
  response: TransferSchema,
})

export const deleteV1AccountsAccountIdTransfersTransferIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), transfer_id: z.uuid() }),
})

export const getV1AccountsAccountIdWalletsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({
    asset: z.string().exactOptional(),
    chain: z.enum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']).exactOptional(),
    network: z.enum(['ethereum', 'solana']).exactOptional(),
  }),
  response: CryptoWalletSchema,
})

export const getV1AccountsAccountIdWalletsTransfersHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  response: CryptoTransferSchema,
})

export const postV1AccountsAccountIdWalletsTransfersHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: CreateCryptoTransferRequestSchema,
  response: CryptoTransferSchema,
})

export const getV1AccountsAccountIdWalletsTransfersTransferIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), transfer_id: z.string() }),
  response: CryptoTransferSchema,
})

export const getV1AccountsAccountIdWalletsWhitelistsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  response: WhitelistedAddressSchema,
})

export const postV1AccountsAccountIdWalletsWhitelistsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: z.object({
    address: z.string().meta({ description: 'The address to be whitelisted' }).exactOptional(),
    asset: z
      .string()
      .meta({ description: 'Symbol of underlying asset for the whitelisted address' })
      .exactOptional(),
    chain: z
      .enum(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])
      .meta({
        description:
          'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
      })
      .exactOptional(),
    travel_rule_info: TravelRuleInfoSchema.exactOptional(),
  }),
  response: WhitelistedAddressSchema,
})

export const deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), whitelisted_address_id: z.string() }),
})

export const patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler =
  defineHandler({
    param: z.object({ account_id: z.uuid(), whitelisted_address_id: z.uuid() }),
    json: UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
  })

export const getV1AccountsActivitiesHandler = defineHandler({
  query: z.object({
    account_id: z.uuid().exactOptional(),
    activity_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ActivityTypeFilterSchema),
      )
      .exactOptional(),
    category: z.enum(['trade_activity', 'non_trade_activity']).exactOptional(),
    order_id: z
      .uuid()
      .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
      .exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    after: z.iso.datetime({ offset: true }).exactOptional(),
    direction: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['desc'] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: z.array(ActivitySchema),
})

export const getV1AccountsActivitiesActivityTypeHandler = defineHandler({
  param: z.object({ activity_type: ActivityTypeFilterSchema }),
  query: z.object({
    account_id: z.uuid().exactOptional(),
    order_id: z
      .uuid()
      .meta({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] })
      .exactOptional(),
    date: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    after: z.iso.datetime({ offset: true }).exactOptional(),
    direction: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['desc'] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: z.array(ActivitySchema),
})

export const getV1AccountsIraExcessContributionsHandler = defineHandler({
  response: z.array(OvercontributedIRAAccountSchema),
})

export const getV1AccountsOptionsApprovalsHandler = defineHandler({
  query: z.object({
    account_id: z
      .uuid()
      .meta({ examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] })
      .exactOptional(),
    requested_level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      })
      .exactOptional(),
    approved_level: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        examples: [3],
      })
      .exactOptional(),
    status: OptionsApprovalStatusSchema.exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z
      .string()
      .meta({ examples: ['MA=='] })
      .exactOptional(),
  }),
  response: OptionsApprovalsListSchema,
})

export const getV1AccountsPositionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    as_of: z.iso.datetime({ offset: true }).exactOptional(),
    positions: z.object({}).exactOptional(),
  }),
})

export const postV1AgreementsHandler = defineHandler({
  json: CreateAgreementRequestSchema,
  response: SignedAgreementSchema,
})

export const getV1AssetsHandler = defineHandler({
  query: z.object({
    status: z
      .enum(['active', 'inactive', 'all'])
      .default('all')
      .meta({ examples: ['all'] })
      .exactOptional(),
    asset_class: z
      .enum(['us_equity', 'crypto'])
      .default('us_equity')
      .meta({ examples: ['us_equity'] })
      .exactOptional(),
    attributes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'ptp_no_exception',
            'ptp_with_exception',
            'ipo',
            'has_options',
            'options_late_close',
            'fractional_eh_enabled',
            'overnight_tradable',
            'overnight_halted',
          ]),
        ),
      )
      .default([])
      .meta({ examples: [['ptp_no_exception', 'ipo']] })
      .exactOptional(),
  }),
  response: z.array(AssetSchema),
})

export const getV1AssetsSymbolOrAssetIdHandler = defineHandler({
  param: z.object({ symbol_or_asset_id: z.string() }),
  response: AssetSchema,
})

export const getV1AssetsEntryRequirementsHandler = defineHandler({
  query: z.object({ symbols: z.string() }),
  response: z.array(AssetEntryRequirementsSchema),
})

export const getV1AssetsFixedIncomeUsCorporatesHandler = defineHandler({
  query: z.object({
    bond_status: BondStatusSchema.exactOptional(),
    isins: z.string().exactOptional(),
    cusips: z.string().exactOptional(),
    tickers: z.string().exactOptional(),
  }),
  response: UsCorporatesRespSchema,
})

export const getV1AssetsFixedIncomeUsTreasuriesHandler = defineHandler({
  query: z.object({
    subtype: TreasurySubtypeSchema.exactOptional(),
    bond_status: BondStatusSchema.exactOptional(),
    cusips: z.string().exactOptional(),
    isins: z.string().exactOptional(),
  }),
  response: UsTreasuriesRespSchema,
})

export const getV1CalendarHandler = defineHandler({
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    date_type: z.enum(['TRADING', 'SETTLEMENT']).exactOptional(),
  }),
  response: LegacyPublicCalendarRespSchema,
})

export const getV1CashInterestAprTiersHandler = defineHandler({
  response: ListAPRTiersResponseSchema,
})

export const getV1ClockHandler = defineHandler({ response: LegacyClockSchema })

export const getV1CorporateActionsAnnouncementsHandler = defineHandler({
  query: z.object({
    ca_types: z.string(),
    since: z.iso.date(),
    until: z.iso.date(),
    symbol: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    date_type: z
      .enum(['declaration_date', 'ex_date', 'record_date', 'payable_date'])
      .exactOptional(),
  }),
  response: z.array(AnnouncementSchema),
})

export const getV1CorporateActionsAnnouncementsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV1CountryInfoHandler = defineHandler({ response: CountryInfosSchema })

export const getV1EventsAccountsStatusHandler = defineHandler({
  query: z.object({
    since: z.iso.date().exactOptional(),
    until: z.iso.date().exactOptional(),
    since_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    until_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    since_ulid: z.ulid().exactOptional(),
    until_ulid: z.ulid().exactOptional(),
    id: z.string().exactOptional(),
  }),
})

export const getV1EventsJournalsStatusHandler = defineHandler({
  query: z.object({
    since: z.iso.date().exactOptional(),
    until: z.iso.date().exactOptional(),
    since_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    until_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    since_ulid: z.ulid().exactOptional(),
    until_ulid: z.ulid().exactOptional(),
    id: z.string().exactOptional(),
  }),
})

export const getV1EventsNtaHandler = defineHandler({
  query: z.object({
    id: z.string().exactOptional(),
    since: z.iso.date().exactOptional(),
    until: z.iso.date().exactOptional(),
    since_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    until_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    since_ulid: z.ulid().exactOptional(),
    until_ulid: z.ulid().exactOptional(),
    include_preprocessing: z.stringbool().exactOptional(),
    group_id: z.uuid().exactOptional(),
  }),
})

export const getV1EventsTransfersStatusHandler = defineHandler({
  query: z.object({
    since: z.iso.date().exactOptional(),
    until: z.iso.date().exactOptional(),
    since_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    until_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    since_ulid: z.ulid().exactOptional(),
    until_ulid: z.ulid().exactOptional(),
  }),
})

export const getV1FpslAnalyticsAccountIdLoansHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({ start: z.iso.date().exactOptional(), end: z.iso.date().exactOptional() }),
  response: FPSLAnalyticsLoansResponseSchema,
})

export const getV1FpslLoansHandler = defineHandler({
  query: z.object({
    account_id: z.uuid().exactOptional(),
    start: z.iso.date().exactOptional(),
    end: z.iso.date().exactOptional(),
    page_token: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: ListFPSLLoansResponseSchema,
})

export const getV1FpslTiersHandler = defineHandler({ response: z.array(FPSLTierSchema) })

export const getV1InstantFundingHandler = defineHandler({
  query: z.object({
    sort_by: ListSortBySchema.exactOptional(),
    sort_order: SortOrderSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    system_date: z.iso.date().exactOptional(),
    deadline: z.iso.date().exactOptional(),
    status: InstantFundingStatusSchema.exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(InstantFundingSchema),
})

export const postV1InstantFundingHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().max(128).exactOptional() }),
  json: CreateIFTransferRequestSchema,
  response: InstantFundingSchema,
})

export const getV1InstantFundingInstantFundingIdHandler = defineHandler({
  param: z.object({ instant_funding_id: z.string() }),
  response: InstantFundingSchema,
})

export const deleteV1InstantFundingInstantFundingIdHandler = defineHandler({
  param: z.object({ instant_funding_id: z.string() }),
})

export const getV1InstantFundingLimitsHandler = defineHandler({
  response: CorrespondentLimitSchema,
})

export const getV1InstantFundingLimitsAccountsHandler = defineHandler({
  query: z.object({
    account_numbers: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(AccountLimitSchema),
})

export const getV1InstantFundingReportsHandler = defineHandler({
  query: z.object({
    report_type: z.enum(['summary', 'detail']).exactOptional(),
    system_date: z.iso.date().exactOptional(),
  }),
  response: z.array(ReportsResponseSchema),
})

export const getV1InstantFundingSettlementsHandler = defineHandler({
  query: z.object({ statuses: z.string().exactOptional() }),
  response: SettlementsResponseSchema,
})

export const postV1InstantFundingSettlementsHandler = defineHandler({
  json: CreateSettlementRequestSchema,
  response: SettlementResponseSchema,
})

export const getV1InstantFundingSettlementsSettlementIdHandler = defineHandler({
  param: z.object({ settlement_id: z.uuid() }),
  response: SettlementResponseSchema,
})

export const getV1IposHandler = defineHandler({
  query: z.object({
    availability: z.enum(['available', 'not_available', 'closed']).exactOptional(),
    ticker: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: IPOOfferingListResponseSchema,
})

export const getV1IposOfferingReferenceHandler = defineHandler({
  param: z.object({ offering_reference: z.string() }),
  response: IPOOfferingResponseSchema,
})

export const getV1JitSettlementsHandler = defineHandler({
  query: z.object({ statuses: z.string().exactOptional() }),
  response: SettlementsResponseSchema,
})

export const postV1JitSettlementsHandler = defineHandler({
  json: CreateJITSettlementRequestSchema,
  response: SettlementResponseSchema,
})

export const getV1JitSettlementsSettlementIdHandler = defineHandler({
  param: z.object({ settlement_id: z.uuid() }),
  response: SettlementResponseSchema,
})

export const getV1JournalsHandler = defineHandler({
  query: z.object({
    after: z.iso.date().exactOptional(),
    before: z.iso.date().exactOptional(),
    status: JournalStatusSchema.exactOptional(),
    entry_type: z.enum(['JNLC', 'JNLS']).exactOptional(),
    to_account: z.uuid().exactOptional(),
    from_account: z.uuid().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(JournalSchema),
})

export const postV1JournalsHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().max(128).exactOptional() }),
  json: CreateJournalRequestSchema,
  response: JournalSchema,
})

export const getV1JournalsJournalIdHandler = defineHandler({
  param: z.object({ journal_id: z.uuid() }),
  response: JournalSchema,
})

export const deleteV1JournalsJournalIdHandler = defineHandler({
  param: z.object({ journal_id: z.uuid() }),
})

export const postV1JournalsBatchHandler = defineHandler({
  header: z.object({ 'idempotency-key': z.string().max(128).exactOptional() }),
  json: BatchJournalRequestSchema,
  response: z.array(BatchJournalResponseSchema),
})

export const postV1JournalsReverseBatchHandler = defineHandler({
  json: ReverseBatchJournalRequestSchema,
  response: z.array(JNLCSchema),
})

export const postV1OauthAuthorizeHandler = defineHandler({
  json: OAuthTokenRequestSchema,
  response: AuthorizeOAuthTokenResponseSchema,
})

export const getV1OauthClientsClientIdHandler = defineHandler({
  param: z.object({ client_id: z.uuid() }),
  query: z.object({
    response_type: z
      .enum(['code', 'token'])
      .meta({ examples: ['token'] })
      .exactOptional(),
    redirect_uri: z
      .string()
      .meta({ examples: ['https://example.com/authorize'] })
      .exactOptional(),
    scope: z
      .string()
      .meta({ examples: ['general'] })
      .exactOptional(),
  }),
  response: OathClientResponseSchema,
})

export const postV1OauthTokenHandler = defineHandler({
  json: OAuthTokenRequestSchema,
  response: IssueOAuthTokenResponseSchema,
})

export const getV1OptionsContractsHandler = defineHandler({
  query: z.object({
    underlying_symbols: z.string().exactOptional(),
    show_deliverables: z.stringbool().exactOptional(),
    status: z.enum(['active', 'inactive']).exactOptional(),
    expiration_date: z.iso.date().exactOptional(),
    expiration_date_gte: z.iso.date().exactOptional(),
    expiration_date_lte: z.iso.date().exactOptional(),
    root_symbol: z.string().exactOptional(),
    type: z.enum(['call', 'put']).exactOptional(),
    style: z.enum(['american', 'european']).exactOptional(),
    strike_price_gte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    strike_price_lte: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    page_token: z
      .string()
      .meta({ examples: ['MA=='] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ppind: z.stringbool().exactOptional(),
  }),
  response: z.object({
    next_page_token: NextPageTokenSchema.exactOptional(),
    option_contracts: z.array(OptionContractSchema),
  }),
})

export const getV1OptionsContractsSymbolOrIdHandler = defineHandler({
  param: z.object({ symbol_or_id: z.string() }),
  response: OptionContractSchema,
})

export const getV1RebalancingPortfoliosHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    symbol: z.string().exactOptional(),
    portfolio_id: z.string().exactOptional(),
    status: z.enum(['active', 'inactive', 'needs_adjustment']).exactOptional(),
  }),
  response: z.array(PortfolioSchema),
})

export const postV1RebalancingPortfoliosHandler = defineHandler({
  json: z.object({
    cooldown_days: z
      .int()
      .meta({
        description:
          'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Text to describe portfolio' }).exactOptional(),
    name: z.string().meta({ description: 'Name of portfolio' }).exactOptional(),
    rebalance_conditions: z
      .array(RebalancingConditionsSchema)
      .meta({ description: 'Rebalancing conditions for portfolio' })
      .exactOptional(),
    weights: z
      .array(PortfolioWeightRequestSchema)
      .meta({
        description:
          'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
      })
      .exactOptional(),
  }),
  response: PortfolioSchema,
})

export const getV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: z.object({ portfolio_id: z.string() }),
  response: PortfolioSchema,
})

export const deleteV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: z.object({ portfolio_id: z.string() }),
})

export const patchV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: z.object({ portfolio_id: z.string() }),
  json: z
    .looseObject({
      cooldown_days: z
        .int()
        .meta({ description: 'Used to update portfolio cooldown days.' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'Used to update portfolio description.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Used to update portfolio name.' }).exactOptional(),
      rebalance_conditions: z
        .array(RebalancingConditionsSchema)
        .meta({
          description:
            "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
        })
        .exactOptional(),
      weights: z
        .array(PortfolioWeightRequestSchema)
        .meta({ description: 'Used to update portfolio weights.' })
        .exactOptional(),
    })
    .refine((val) => Object.keys(val).length >= 1),
  response: PortfolioSchema,
})

export const getV1RebalancingRunsHandler = defineHandler({
  query: z.object({
    account_id: z.string().exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
    page_token: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(1000000),
      )
      .default(0)
      .meta({ examples: [100] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(100)
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  response: z.object({
    next_page_token: z
      .int32()
      .nullable()
      .meta({
        description:
          'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
        examples: [100],
      }),
    runs: z
      .array(PortfolioRunSchema)
      .meta({
        examples: [
          [
            {
              account_id: '4db36989-6565-4011-9126-39fe6b3d9bf6',
              id: '0f9e8a7b-1c2d-4e3f-9a0b-1c2d3e4f5a6b',
              initiated_from: 'api',
              portfolio_id: '9b2c1d4e-8f7a-4c3b-9d2e-1f0a8b7c6d5e',
              status: 'COMPLETED_SUCCESS',
              type: 'full_rebalance',
              updated_at: '2025-01-15T16:30:00Z',
            },
          ],
        ],
      }),
  }),
})

export const postV1RebalancingRunsHandler = defineHandler({
  json: z.object({
    account_id: z.uuid().meta({ description: 'The account to create the run for.' }),
    amount: z
      .union([z.string(), z.number()])
      .nullable()
      .meta({
        description:
          'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
      })
      .exactOptional(),
    type: z
      .enum(['full_rebalance', 'invest_cash'])
      .meta({ description: 'The kind of rebalance run to create.' }),
    weights: z
      .array(PortfolioWeightRequestSchema)
      .meta({
        description:
          "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
      })
      .exactOptional(),
  }),
})

export const getV1RebalancingRunsRunIdHandler = defineHandler({
  param: z.object({ run_id: z.string() }),
  response: PortfolioRunSchema,
})

export const deleteV1RebalancingRunsRunIdHandler = defineHandler({
  param: z.object({ run_id: z.string() }),
})

export const getV1RebalancingSubscriptionsHandler = defineHandler({
  query: z.object({
    account_id: z.string().exactOptional(),
    portfolio_id: z.string().exactOptional(),
    page_token: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(1000000),
      )
      .default(0)
      .meta({ examples: [100] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(100)
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  response: z.object({
    next_page_token: z
      .int32()
      .nullable()
      .meta({
        description:
          'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
        examples: [100],
      }),
    subscriptions: z.array(PortfolioSubscriptionSchema),
  }),
})

export const postV1RebalancingSubscriptionsHandler = defineHandler({
  json: z.object({
    account_id: z
      .string()
      .meta({
        description:
          'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
      })
      .exactOptional(),
    portfolio_id: z
      .string()
      .meta({ description: 'Portfolio ID. Portfolio must be active' })
      .exactOptional(),
    trade_marker: TradeMarkerSchema.default('discretionary')
      .meta({
        description:
          "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
      })
      .exactOptional(),
  }),
  response: PortfolioSubscriptionSchema,
})

export const getV1RebalancingSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscription_id: z.string() }),
  response: PortfolioSubscriptionSchema,
})

export const deleteV1RebalancingSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscription_id: z.string() }),
})

export const getV1ReportingEodAggregatePositionsHandler = defineHandler({
  query: z.object({
    date: z.iso.date(),
    symbols: z.string().exactOptional(),
    firm_accounts: z.string().exactOptional(),
  }),
  response: z.array(AggregatePositionResponseSchema),
})

export const getV1ReportingEodCashInterestHandler = defineHandler({
  query: z.object({
    account_id: z.uuid().exactOptional(),
    date: z.iso.date().exactOptional(),
    after: z.iso.date().exactOptional(),
    before: z.iso.date().exactOptional(),
    direction: z.enum(['asc', 'desc']).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: EoDCashInterestReportResponseSchema,
})

export const getV1ReportingEodPositionsHandler = defineHandler({
  query: z.object({
    account_id: z.uuid().exactOptional(),
    asset: z.string().exactOptional(),
    asof: z.iso.date().exactOptional(),
    page_token: z
      .string()
      .meta({ examples: ['MA=='] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    asof: z.iso
      .date()
      .meta({ description: "The date of the snapshot in the 'YYYY-MM-DD' format." })
      .exactOptional(),
    next_page_token: NextPageTokenSchema.exactOptional(),
    positions: z
      .record(z.string(), z.array(PositionSchema))
      .meta({ description: 'A detailed map of account IDs to their respective positions.' })
      .exactOptional(),
  }),
})

export const postV1TestingIncomingWiresHandler = defineHandler({
  json: CreateSimulatedIncomingWireRequestSchema,
  response: SimulatedIncomingWireSchema,
})

export const getV1TradingAccountsAccountIdAccountHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  response: TradeAccountSchema,
})

export const patchV1TradingAccountsAccountIdAccountConfigurationsHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  json: AccountConfigurationsSchema,
  response: AccountConfigurationsSchema,
})

export const getV1TradingAccountsAccountIdAccountPortfolioHistoryHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({
    period: z
      .string()
      .meta({ examples: ['7D', '4W', '1M', '1A'] })
      .exactOptional(),
    timeframe: PortfolioHistoryTimeframeSchema.exactOptional(),
    intraday_reporting: z
      .enum(['market_hours', 'extended_hours', 'continuous'])
      .default('market_hours')
      .exactOptional(),
    start: z
      .string()
      .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
      .exactOptional(),
    pnl_reset: z.enum(['no_reset', 'per_day']).default('per_day').exactOptional(),
    end: z
      .string()
      .meta({ examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'] })
      .exactOptional(),
    extended_hours: z.string().exactOptional(),
    cashflow_types: z.string().exactOptional(),
  }),
  response: PortfolioHistorySchema,
})

export const getV1TradingAccountsAccountIdLimitsHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  response: AccountTradingLimitSchema,
})

export const getV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({
    status: z.enum(['open', 'closed', 'all']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [500] })
      .exactOptional(),
    asset_class: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['us_equity', 'us_option', 'crypto', 'all'])),
      )
      .exactOptional(),
    after: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-03-16T18:38:01.942282Z'] })
      .exactOptional(),
    until: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2021-03-16T18:38:01.942282Z'] })
      .exactOptional(),
    direction: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['desc'] })
      .exactOptional(),
    nested: z.stringbool().exactOptional(),
    symbols: z
      .string()
      .meta({ examples: ['AAPL,TSLA,MSFT'] })
      .exactOptional(),
    qty_above: z.string().exactOptional(),
    qty_below: z.string().exactOptional(),
    subtag: z.string().exactOptional(),
  }),
  response: z.array(OrderSchema),
})

export const postV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: CreateOrderRequestSchema,
  response: OrderSchema,
})

export const deleteV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  response: z.array(OrderClosedResponseSchema),
})

export const getV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), order_id: z.uuid() }),
  response: OrderSchema,
})

export const deleteV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), order_id: z.uuid() }),
})

export const patchV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), order_id: z.uuid() }),
  json: UpdateOrderRequestSchema,
  response: OrderSchema,
})

export const postV1TradingAccountsAccountIdOrdersEstimationHandler = defineHandler({
  param: z.object({ account_id: z.string() }),
  json: z.object({
    notional: z.string().exactOptional(),
    side: OrderSideSchema.exactOptional(),
    swap_fee_bps: z.int().exactOptional(),
    symbol: z.string().exactOptional(),
    time_in_force: TimeInForceSchema.exactOptional(),
    type: OrderTypeSchema.exactOptional(),
  }),
  response: OrderSchema,
})

export const getV1TradingAccountsAccountIdOrdersByClientOrderIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({ client_order_id: z.string() }),
  response: OrderSchema,
})

export const getV1TradingAccountsAccountIdPositionsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  response: z.array(PositionSchema),
})

export const deleteV1TradingAccountsAccountIdPositionsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  query: z.object({ cancel_orders: z.stringbool().exactOptional() }),
  response: z.array(PositionClosedResponseSchema),
})

export const getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), symbol_or_asset_id: z.string() }),
  response: PositionSchema,
})

export const deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), symbol_or_asset_id: z.string() }),
  query: z.object({ qty: z.string().exactOptional(), percentage: z.string().exactOptional() }),
  response: OrderSchema,
})

export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseHandler =
  defineHandler({
    param: z.object({ account_id: z.uuid(), symbol_or_contract_id: z.uuid() }),
    json: DoNotExerciseRequestSchema,
    response: DoNotExerciseResponseSchema,
  })

export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseHandler =
  defineHandler({
    param: z.object({ account_id: z.uuid(), symbol_or_contract_id: z.uuid() }),
    json: ExerciseRequestSchema,
    response: ExerciseResponseSchema,
  })

export const getV1TradingAccountsAccountIdWatchlistsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  response: z.array(WatchlistWithoutAssetSchema),
})

export const postV1TradingAccountsAccountIdWatchlistsHandler = defineHandler({
  param: z.object({ account_id: z.uuid() }),
  json: CreateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const getV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), watchlist_id: z.uuid() }),
  response: WatchlistSchema,
})

export const putV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), watchlist_id: z.uuid() }),
  json: CreateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const postV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), watchlist_id: z.uuid() }),
  json: z.object({
    symbol: z
      .string()
      .meta({
        description:
          'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
      })
      .exactOptional(),
  }),
  response: WatchlistSchema,
})

export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), watchlist_id: z.uuid() }),
})

export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolHandler = defineHandler({
  param: z.object({ account_id: z.string(), watchlist_id: z.string(), symbol: z.string() }),
})

export const getV1TransfersJitLedgerIdBalancesHandler = defineHandler({
  param: z.object({ ledger_id: z.string() }),
  query: z.object({
    start_date: z.iso.date().exactOptional(),
    end_date: z.iso.date().exactOptional(),
  }),
  response: z.object({
    activity_amount: z
      .string()
      .meta({
        description:
          'The number of transactions related to the ledger during the specified date range ',
      })
      .exactOptional(),
    ending_balance: z
      .string()
      .meta({ description: 'Ledger balance at the end of the date range' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ledger ID' }).exactOptional(),
    ledger_name: z.string().meta({ description: 'The ledger name' }).exactOptional(),
    ledger_no: z.string().meta({ description: 'The ledger account number' }).exactOptional(),
    starting_balance: z
      .string()
      .meta({ description: 'Ledger balance at the beginning of the date range' })
      .exactOptional(),
    transactions: z.array(TransactionSchema).exactOptional(),
  }),
})

export const getV1TransfersJitLedgersHandler = defineHandler({
  response: z.array(JITLedgerAccountSchema),
})

export const getV1TransfersJitLimitsHandler = defineHandler({ response: DailyTradingLimitSchema })

export const getV1TransfersJitReportsHandler = defineHandler({
  query: z.object({
    report_type: JITReportTypeSchema,
    system_date: z.iso.date(),
    asset_class: z.enum(['us_equity', 'crypto']).exactOptional(),
    response_type: z.enum(['inline', 'download_url']).default('inline').exactOptional(),
  }),
  response: JITReportDownloadURLSchema,
})

export const getV1WalletsFeesEstimateHandler = defineHandler({
  query: z.object({
    asset: z.string().exactOptional(),
    from_address: z.string().exactOptional(),
    to_address: z.string().exactOptional(),
    amount: z.string().exactOptional(),
  }),
  response: z.object({ fee: z.string().exactOptional() }),
})

export const getV1WalletsTravelRuleVaspsHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    emailDomain: z.string().exactOptional(),
    chainalysisName: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    order: z
      .string()
      .regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/)
      .default('name:ASC')
      .meta({ examples: ['name:ASC'] })
      .exactOptional(),
    includeSubsidiaryVASPs: z.stringbool().default(false).exactOptional(),
  }),
  response: SearchVASPsResponseSchema,
})

export const getV2beta1AccountsAccountIdEventsActivitiesEventIdHandler = defineHandler({
  param: z.object({ account_id: z.uuid(), event_id: z.ulid() }),
})

export const getV2beta1EventsActivitiesHandler = defineHandler({
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z.ulid().exactOptional(),
    until_id: z.ulid().exactOptional(),
  }),
})

export const getV2CalendarMarketHandler = defineHandler({
  param: z.object({ market: MarketSchema }),
  query: z.object({
    start: z.iso.date().exactOptional(),
    end: z.iso.date().exactOptional(),
    timezone: z.literal('UTC').exactOptional(),
  }),
  response: PublicCalendarRespSchema,
})

export const getV2ClockHandler = defineHandler({
  query: z.object({
    markets: z.string().exactOptional(),
    time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ClockRespSchema,
})

export const getV2EventsAdminActionsHandler = defineHandler({
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z.ulid().exactOptional(),
    until_id: z.ulid().exactOptional(),
  }),
})

export const getV2EventsFundingStatusHandler = defineHandler({
  query: z.object({
    since: z.iso.date().exactOptional(),
    until: z.iso.date().exactOptional(),
    since_id: z.ulid().exactOptional(),
    until_id: z.ulid().exactOptional(),
  }),
})

export const getV2EventsIposHandler = defineHandler({
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z.ulid().exactOptional(),
    until_id: z.ulid().exactOptional(),
  }),
})

export const getV2EventsJournalsStatusHandler = defineHandler({
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z.ulid().exactOptional(),
    until_id: z.ulid().exactOptional(),
    id: z.string().exactOptional(),
  }),
})

export const getV2EventsRebalancerHandler = defineHandler({
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z.ulid().exactOptional(),
    until_id: z.ulid().exactOptional(),
  }),
  header: z.object({ 'last-event-id': z.ulid().exactOptional() }),
})

export const getV2EventsSystemHandler = defineHandler({
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: z.ulid().exactOptional(),
    until_id: z.ulid().exactOptional(),
  }),
})

export const getV2EventsTradesHandler = defineHandler({
  query: z.object({
    since: z.iso.date().exactOptional(),
    until: z.iso.date().exactOptional(),
    since_id: z.ulid().exactOptional(),
    until_id: z.ulid().exactOptional(),
  }),
})
