import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ACHRelationshipSchema = v.object({
  account_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  account_owner_name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Name of the account owner'),
  ),
  bank_account_number: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  bank_account_type: v.optional(
    v.pipe(v.picklist(['CHECKING', 'SAVINGS']), v.description('Must be CHECKING or SAVINGS')),
  ),
  bank_routing_number: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Format: 2020-01-01T01:01:01Z'),
    v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
  ),
  nickname: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  status: v.picklist(['QUEUED', 'APPROVED', 'REJECTED', 'PENDING', 'CANCEL_REQUESTED']),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Format: 2020-01-01T01:01:01Z'),
    v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
})

export type ACHRelationship = v.InferOutput<typeof ACHRelationshipSchema>

export const APRTierDetailsSchema = v.pipe(
  v.partial(
    v.object({
      as_of: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The date on which the total balance was recorded, at the end of the day. YYYY-MM-DD format.\n',
        ),
        v.metadata({ examples: ['2024-09-27'] }),
      ),
      total_accounts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of accounts assigned this APR tier.'),
        v.metadata({ examples: [42] }),
      ),
      total_balance: v.pipe(
        v.string(),
        v.description('The total balance of funds in this APR tier.'),
        v.metadata({ examples: ['10485.76'] }),
      ),
    }),
  ),
  v.description('Additional details of the APR tier\n'),
)

export type APRTierDetails = v.InferOutput<typeof APRTierDetailsSchema>

export const APRTierSchema = v.partial(
  v.object({
    account_rate_bps: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The annualized account interest rate, in basis points.'),
      v.metadata({ examples: [450] }),
    ),
    correspondent_rate_bps: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The annualized correspondent fee rate, in basis points.'),
      v.metadata({ examples: [25] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp the APR tier was created, in RFC 3339 format.'),
      v.metadata({ examples: ['2024-09-16T20:06:32.207729Z'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency of the APR tier'),
      v.metadata({ examples: ['USD'] }),
    ),
    details: APRTierDetailsSchema,
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier of the APR tier'),
      v.metadata({ examples: ['150df7eb-31e7-46b3-8848-a54ca21ff3bc'] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description(
        'Whether this is the default APR tier for its currency. Each currency has at most one default tier. When true, an account that signs the required Alpaca Customer Agreement revision without providing cash_interest may be automatically enrolled in this tier. Do not rely on a default tier for enrollment; always set apr_tier_name explicitly via Create Account or Update Account.\n',
      ),
      v.metadata({ examples: [false] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The unique name of the APR tier'),
      v.metadata({ examples: ['gold'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of the last update to the APR tier, in RFC 3339 format.'),
      v.metadata({ examples: ['2024-09-16T20:06:32.207729Z'] }),
    ),
  }),
)

export type APRTier = v.InferOutput<typeof APRTierSchema>

export const CommonNTAActivityV2Schema = v.pipe(
  v.object({
    group_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Optional group ID which can help grouping together related activities'),
      ),
    ),
    system_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The date when the activity was booked'),
    ),
  }),
  v.description('Shared fields for non-trade (NTA) activity records.'),
)

export type CommonNTAActivityV2 = v.InferOutput<typeof CommonNTAActivityV2Schema>

export const CommonAcatActivityV2Schema = v.object({
  external_id: v.pipe(v.string(), v.description('The ID that DTCC assigned to this transfer')),
  hold_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Hold date when the transfers settle'),
    ),
  ),
  request_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID for original ACATS request'),
  ),
})

export type CommonAcatActivityV2 = v.InferOutput<typeof CommonAcatActivityV2Schema>

export const AcatcActivityV2Schema = v.pipe(
  v.intersect([CommonNTAActivityV2Schema, CommonAcatActivityV2Schema]),
  v.description('Automated customer account transfer service (cash)'),
)

export type AcatcActivityV2 = v.InferOutput<typeof AcatcActivityV2Schema>

export const AcatsAccountTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Account type, as represented by DTCC'),
)

export type AcatsAccountType = v.InferOutput<typeof AcatsAccountTypeSchema>

export const AcatsActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    CommonAcatActivityV2Schema,
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Automated customer account transfer service (stock)'),
)

export type AcatsActivityV2 = v.InferOutput<typeof AcatsActivityV2Schema>

export const AcatsPositionSchema = v.pipe(
  v.picklist(['LONG', 'SHORT', 'CREDIT', 'DEBIT']),
  v.description(
    'Position type. `LONG` and `SHORT` apply to security positions; `CREDIT` and `DEBIT` apply to cash positions.',
  ),
)

export type AcatsPosition = v.InferOutput<typeof AcatsPositionSchema>

export const AcatsAssetSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Positive number indicating the market value of the assets being transferred',
        ),
      ),
    ),
    asset_class: v.pipe(
      v.picklist(['EQUITY', 'CASH', 'OPTION', 'OTHER']),
      v.description('Asset type'),
    ),
    asset_description: v.pipe(
      v.string(),
      v.description("Description, usually from DTCC's Security Master File"),
    ),
    currency_code: v.optional(
      v.pipe(v.string(), v.description('ISO currency code in which amount is denominated')),
    ),
    cusip: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'CUSIP security identifier for the asset. Only returned when a CUSIP was provided for this asset at the time the transfer was initiated, in which case it is returned alongside `symbol`.',
        ),
      ),
    ),
    isin: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Deprecation notice:**\nUse `symbol` or `cusip` instead. Returned with all assets only for backward compatibility while consumers migrate.\n\nSince: 2026-08-04\nSunset: 2027-02-04\n\n---\n\nISIN for the asset.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    position: AcatsPositionSchema,
    qty: v.optional(
      v.pipe(
        v.string(),
        v.description('Positive number indicating how many shares or units are being transferred'),
      ),
    ),
    rejection_message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human readable reason for why an asset is considered ineligible for transfer',
        ),
      ),
    ),
    status: v.pipe(
      v.picklist([
        'NOT_VALIDATED',
        'REQUESTED',
        'DELETED',
        'SETTLED',
        'REVERSED',
        'INTERFACE_REJECTED',
      ]),
      v.description('Status'),
    ),
    symbol: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Symbol identifier for the asset. Always returned when a symbol is known for the asset, including when the transfer was initiated with a CUSIP.',
        ),
      ),
    ),
  }),
  v.description('An asset included in an ACATS transfer.'),
  v.metadata({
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
  }),
)

export type AcatsAsset = v.InferOutput<typeof AcatsAssetSchema>

export const AcatsCashBalanceSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Amount of cash to be transferred. Can be positive or negative. Use `transfer_all` to transfer the entire balance instead of specifying an amount -- `amount` and `transfer_all: true` are mutually exclusive, and sending both is rejected with HTTP 400.',
        ),
      ),
    ),
    currency: v.pipe(
      v.literal('USD'),
      v.description(
        'Currency of the cash balance. Only `USD` is currently supported; any other value is rejected with HTTP 400. Each currency may appear at most once in the `cash` array.',
      ),
    ),
    transfer_all: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to true to transfer the entire balance of this currency. Must not be combined with `amount`. Setting it to `false` without an `amount` is rejected with HTTP 400.',
        ),
      ),
    ),
  }),
  v.description('Cash balance'),
  v.metadata({ examples: [{ amount: '10000', currency: 'USD' }] }),
)

export type AcatsCashBalance = v.InferOutput<typeof AcatsCashBalanceSchema>

export const AcatsContraAccountDetailsSchema = v.pipe(
  v.object({
    account_number: v.pipe(v.string(), v.description('Account number at the contra broker')),
    broker_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(
          'Name of the contra broker (non-functional, used for auditability and display purposes)',
        ),
      ),
    ),
    broker_number: v.pipe(v.string(), v.description('Clearing number of the contra broker')),
    customer_name: v.pipe(v.string(), v.description('Name on the account at the contra broker')),
    customer_tax_id: v.pipe(
      v.string(),
      v.description('Tax ID on the account at the contra broker'),
    ),
  }),
  v.description('Contra account details'),
  v.metadata({
    examples: [
      {
        account_number: '12345678A',
        broker_number: '1234',
        customer_name: 'John Smith',
        customer_tax_id: '911923333',
      },
    ],
  }),
)

export type AcatsContraAccountDetails = v.InferOutput<typeof AcatsContraAccountDetailsSchema>

export const AcatsContraBrokerTypeSchema = v.pipe(
  v.picklist(['BANK', 'BROKER']),
  v.description('ACATS participant type'),
)

export type AcatsContraBrokerType = v.InferOutput<typeof AcatsContraBrokerTypeSchema>

export const AcatsContraBrokerSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Participant name')),
    number: v.pipe(v.string(), v.description('DTCC account number')),
    type: AcatsContraBrokerTypeSchema,
  }),
  v.description(
    'A contra broker or bank participating in ACATS, identified by its DTCC account number.',
  ),
)

export type AcatsContraBroker = v.InferOutput<typeof AcatsContraBrokerSchema>

export const AcatsDtccStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Transfer status as tracked by DTCC'),
)

export type AcatsDtccStatus = v.InferOutput<typeof AcatsDtccStatusSchema>

export const AcatsDtccTransferTypeSchema = v.pipe(
  v.picklist(['FUL', 'FRV', 'MFC', 'PTD', 'PTR', 'RCL', 'RCR', 'PTF']),
  v.description('ACATS transfer type'),
)

export type AcatsDtccTransferType = v.InferOutput<typeof AcatsDtccTransferTypeSchema>

export const AcatsEquitySchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.description(
    'Equity asset requested in a partial transfer. Identify the security with either `cusip` or `symbol` -- provide one, not both. Prefer `cusip` when you have it: it is a stable, unambiguous identifier. Use `symbol` only when a CUSIP is not available, as ticker symbols can change or be reused over time.',
  ),
  v.metadata({ examples: [{ position: 'LONG', qty: '2', symbol: 'AAPL' }] }),
)

export type AcatsEquity = v.InferOutput<typeof AcatsEquitySchema>

export const AcatsErrorSchema = v.pipe(
  v.object({ message: v.string() }),
  v.description('Body for responses with HTTP status codes indicating an error'),
  v.metadata({ examples: [{ message: 'contra broker number is required' }] }),
)

export type AcatsError = v.InferOutput<typeof AcatsErrorSchema>

export const FullTransferSchema = v.pipe(
  v.intersect([
    v.object({ type: v.literal('FULL') }),
    v.pipe(
      v.object({}),
      v.check((input) => typeof input !== 'object' || input === null || Array.isArray(input)),
    ),
    v.pipe(
      v.object({}),
      v.check((input) => typeof input !== 'object' || input === null || Array.isArray(input)),
    ),
  ]),
  v.description(
    'Transfers the entire account. `cash` and `securities.equities`, if sent, must be empty.',
  ),
)

export type FullTransfer = v.InferOutput<typeof FullTransferSchema>

export const AcatsSecuritiesSchema = v.pipe(
  v.partial(v.object({ equities: v.array(AcatsEquitySchema) })),
  v.description('List of securities to transfer'),
)

export type AcatsSecurities = v.InferOutput<typeof AcatsSecuritiesSchema>

export const PartialTransferSchema = v.pipe(
  v.pipe(
    v.looseObject({
      cash: v.optional(
        v.pipe(v.array(AcatsCashBalanceSchema), v.description('Cash amounts to transfer.')),
      ),
      securities: v.optional(AcatsSecuritiesSchema),
      type: v.literal('PARTIAL'),
    }),
    v.check(
      (input) =>
        !v.safeParse(
          v.pipe(
            v.object({}),
            v.check((input) => typeof input !== 'object' || input === null || Array.isArray(input)),
          ),
          input,
        ).success ||
        v.safeParse(
          v.object({
            securities: v.object({ equities: v.pipe(v.array(v.any()), v.minLength(1)) }),
          }),
          input,
        ).success,
    ),
  ),
  v.description(
    'Transfers selected assets. Must carry a non-empty `cash` array, a non-empty `securities.equities` array, or both.',
  ),
)

export type PartialTransfer = v.InferOutput<typeof PartialTransferSchema>

export const AcatsInitiateTransferTypeSchema = v.pipe(
  v.picklist(['FULL', 'PARTIAL']),
  v.description('Transfer type'),
)

export type AcatsInitiateTransferType = v.InferOutput<typeof AcatsInitiateTransferTypeSchema>

export const AcatsInitiateTransferDetailsSchema = v.pipe(
  v.union([
    v.intersect([FullTransferSchema, v.object({ type: v.literal('FULL') })]),
    v.intersect([PartialTransferSchema, v.object({ type: v.literal('PARTIAL') })]),
  ]),
  v.description(
    'Transfer details. The two transfer types are mutually exclusive in what they accept:\n- `FULL`: do not include a non-empty `cash` or `securities.equities` array (the entire account will be transferred). Including either non-empty is rejected with HTTP 400.\n- `PARTIAL`: specify which assets to transfer using the `cash` and/or `securities` objects. At least one of the two must be present and non-empty, otherwise the request is rejected with HTTP 400.\n',
  ),
  v.metadata({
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
  }),
)

export type AcatsInitiateTransferDetails = v.InferOutput<typeof AcatsInitiateTransferDetailsSchema>

export const AcatsInitiateTransferRequestSchema = v.pipe(
  v.object({
    contra_account_details: AcatsContraAccountDetailsSchema,
    ip_address: v.pipe(
      v.string(),
      v.description(
        'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
      ),
      v.metadata({ examples: ['203.0.113.42'] }),
    ),
    signed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
      ),
      v.metadata({ examples: ['2026-04-29T13:00:00Z'] }),
    ),
    transfer_details: AcatsInitiateTransferDetailsSchema,
    validate_account_number: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
      ),
    ),
  }),
  v.description('Request body for initiating an incoming ACATS transfer.'),
  v.metadata({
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
  }),
)

export type AcatsInitiateTransferRequest = v.InferOutput<typeof AcatsInitiateTransferRequestSchema>

export const AcatsInitiateTransferResponseSchema = v.pipe(
  v.object({
    acats_id: v.pipe(
      v.string(),
      v.description('The ID of the ACATS transfer that was just initiated'),
      v.metadata({ examples: ['2c827687-ddd3-4ad9-bee8-0a3cdad35301'] }),
    ),
  }),
  v.description('Response returned when an ACATS transfer has been accepted for processing.'),
)

export type AcatsInitiateTransferResponse = v.InferOutput<
  typeof AcatsInitiateTransferResponseSchema
>

export const AcatsListAssetsResponseSchema = v.pipe(
  v.array(AcatsAssetSchema),
  v.description('The list of assets associated with an ACATS transfer.'),
  v.metadata({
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
  }),
)

export type AcatsListAssetsResponse = v.InferOutput<typeof AcatsListAssetsResponseSchema>

export const AcatsListContraBrokersResponseSchema = v.pipe(
  v.partial(v.object({ brokers: v.array(AcatsContraBrokerSchema) })),
  v.description('Response containing the list of valid ACATS contra brokers.'),
  v.metadata({
    examples: [
      {
        brokers: [
          { name: 'Example Brokerage Inc.', number: '0001', type: 'BROKER' },
          { name: 'Example Bank, N.A.', number: '0002', type: 'BANK' },
        ],
      },
    ],
  }),
)

export type AcatsListContraBrokersResponse = v.InferOutput<
  typeof AcatsListContraBrokersResponseSchema
>

export const AcatsPageTokenSchema = v.pipe(
  v.string(),
  v.description(
    'Page token, pass it back unchanged in the `page_token` query parameter to fetch the next or previous page.',
  ),
  v.metadata({
    examples: ['eyJjcmVhdGVkX2F0IjoiMjAyNi0wNC0yOFQxNDozMDowMFoiLCJpZCI6IjAxQUJDIn0='],
  }),
)

export type AcatsPageToken = v.InferOutput<typeof AcatsPageTokenSchema>

export const AcatsTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Timestamp in RFC-3339 format with microsecond precision'),
  v.metadata({ examples: ['2026-01-01T00:00:00Z'] }),
)

export type AcatsTimestamp = v.InferOutput<typeof AcatsTimestampSchema>

export const AcatsTransferDirectionSchema = v.pipe(
  v.picklist(['INCOMING', 'OUTGOING']),
  v.description('Transfer direction'),
)

export type AcatsTransferDirection = v.InferOutput<typeof AcatsTransferDirectionSchema>

export const AcatsRejectionDetailsSchema = v.pipe(
  v.partial(
    v.object({
      rejection_message: v.pipe(
        v.string(),
        v.description('Human readable message regarding the reason for the rejection'),
      ),
      rejection_reason: v.pipe(
        v.picklist([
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
        ]),
        v.description('Rejection reason, as returned by DTCC'),
      ),
    }),
  ),
  v.description('Why the transfer was rejected, only present on transfers in rejected status'),
)

export type AcatsRejectionDetails = v.InferOutput<typeof AcatsRejectionDetailsSchema>

export const AcatsTransferStatusSchema = v.pipe(
  v.picklist(['PENDING', 'IN_PROGRESS', 'REJECTED', 'SETTLED']),
  v.description('Transfer status as tracked by Alpaca'),
)

export type AcatsTransferStatus = v.InferOutput<typeof AcatsTransferStatusSchema>

export const AcatsStatusDetailsSchema = v.pipe(
  v.partial(
    v.object({ dtcc_status: AcatsDtccStatusSchema, transfer_status: AcatsTransferStatusSchema }),
  ),
  v.description('Status details'),
)

export type AcatsStatusDetails = v.InferOutput<typeof AcatsStatusDetailsSchema>

export const AcatsTransferSchema = v.pipe(
  v.object({
    acats_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the ACATS transfer'),
    ),
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account ID associated with the ACATS transfer'),
    ),
    account_name: v.optional(
      v.pipe(v.string(), v.description('Name on the Alpaca account associated with the transfer')),
    ),
    account_number: v.pipe(v.string(), v.description('Account number at Alpaca')),
    account_type: v.optional(AcatsAccountTypeSchema),
    contra_account_number: v.pipe(v.string(), v.description('Account number at the contra broker')),
    contra_broker_name: v.optional(v.pipe(v.string(), v.description('Name of the contra broker'))),
    contra_broker_number: v.pipe(
      v.string(),
      v.description('DTCC account number for the contra broker'),
    ),
    contra_broker_type: v.optional(AcatsContraBrokerTypeSchema),
    created_at: AcatsTimestampSchema,
    direction: AcatsTransferDirectionSchema,
    ip_address: v.optional(
      v.pipe(v.string(), v.description("User's IP address (IPv4 or IPv6) at time of submission")),
    ),
    original_transfer_identifier: v.optional(
      v.pipe(
        v.string(),
        v.description('DTCC transfer identifier for a previous, related transfer'),
      ),
    ),
    rejection_details: v.optional(AcatsRejectionDetailsSchema),
    settlement_date: v.optional(AcatsTimestampSchema),
    status: AcatsStatusDetailsSchema,
    total_transfer_value: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Total transfer value is the sum of the market value of all assets and securities in an ACAT at the time of settlement, plus any cash balance.',
        ),
      ),
    ),
    transfer_identifier: v.optional(
      v.pipe(
        v.string(),
        v.description('DTCC transfer identifier, also known as the control number'),
      ),
    ),
    transfer_type: AcatsDtccTransferTypeSchema,
  }),
  v.description('An ACATS transfer and its current status.'),
  v.metadata({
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
  }),
)

export type AcatsTransfer = v.InferOutput<typeof AcatsTransferSchema>

export const AcatsListTransfersResponseSchema = v.pipe(
  v.object({
    page_token_next: v.optional(
      v.pipe(
        AcatsPageTokenSchema,
        v.description(
          'Page token for the next page of transfers. Pass it back in the `page_token` query parameter to fetch that page. Not returned when the caller is on the last page.',
        ),
      ),
    ),
    page_token_previous: v.optional(
      v.pipe(
        AcatsPageTokenSchema,
        v.description(
          'Page token for the previous page of transfers. Pass it back in the `page_token` query parameter to fetch that page. Not returned when the caller is on the first page.',
        ),
      ),
    ),
    pending_transfers: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The count of ACATS transfers pending review'),
        v.metadata({ examples: [37] }),
      ),
    ),
    transfers: v.array(AcatsTransferSchema),
  }),
  v.description('A page of ACATS transfers, with optional pagination tokens.'),
  v.metadata({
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
  }),
)

export type AcatsListTransfersResponse = v.InferOutput<typeof AcatsListTransfersResponseSchema>

export const AcatsSortDirectionSchema = v.pipe(
  v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
  v.description('Sort direction for list results.'),
)

export type AcatsSortDirection = v.InferOutput<typeof AcatsSortDirectionSchema>

export const AccountTypeSchema = v.pipe(
  v.picklist([
    'trading',
    'custodial',
    'donor_advised',
    'ira',
    'trust',
    'omnibus_non_disclosed',
    'omnibus_sub',
    'hsa',
    'joint',
  ]),
  v.description('The account type returned for the account.'),
  v.metadata({ examples: ['trading'] }),
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const AgreementTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The type of agreement the customer signed.'),
  v.metadata({ examples: ['customer_agreement'] }),
)

export type AgreementType = v.InferOutput<typeof AgreementTypeSchema>

export const AgreementSchema = v.object({
  agreement: AgreementTypeSchema,
  ip_address: v.pipe(
    v.pipe(v.string(), v.ipv4()),
    v.description('The ip_address the signed agreements were sent from by the user.'),
    v.metadata({ examples: ['185.13.21.99'] }),
  ),
  revision: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The agreement revision.\nThe format is XX.YYYY.MM where XX is an incrementing revision number, YYYY is the year and MM is the month.\nIf the revision is not specified in a POST or PATCH request, the active revision will be used, which will align with the [Alpaca Documents Library](https://alpaca.markets/disclosures).\n',
      ),
    ),
  ),
  signed_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The timestamp the agreement was signed.'),
    v.metadata({ examples: ['2019-09-11T18:09:33Z'] }),
  ),
})

export type Agreement = v.InferOutput<typeof AgreementSchema>

export const AccountCashInterestProgramSchema = v.partial(
  v.object({
    apr_tier_name: v.pipe(
      v.string(),
      v.description('The unique name of the APR tier for a specific program'),
      v.metadata({ examples: ['gold'] }),
    ),
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE', 'PENDING_CHANGE']),
      v.description(
        'The status of the account within a cash interest program. One of:\n- **ACTIVE**\nThe account is enrolled and eligible for idle cash to be swept at the end of day (EOD).\n- **INACTIVE**\nThe account is not enrolled due to it either not being eligible (e.g. the updated Alpaca Customer Agreement has not been signed), an APR tier needs to be assigned, or they have been unenrolled.\n- **PENDING_CHANGE**\nAn enrollment, APR Tier change, or unenrollment is in progress\n',
      ),
      v.metadata({ examples: ['ACTIVE'] }),
    ),
  }),
)

export type AccountCashInterestProgram = v.InferOutput<typeof AccountCashInterestProgramSchema>

export const AccountCashInterestResponseSchema = v.pipe(
  v.partial(v.object({ USD: AccountCashInterestProgramSchema })),
  v.description("The configuration and status of the account's USD cash interest program\n"),
)

export type AccountCashInterestResponse = v.InferOutput<typeof AccountCashInterestResponseSchema>

export const StreetAddressSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['20 N San Mateo Dr'] }),
)

export type StreetAddress = v.InferOutput<typeof StreetAddressSchema>

export const ContactSchema = v.pipe(
  v.object({
    city: v.pipe(v.string(), v.metadata({ examples: ['San Mateo'] })),
    country: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'country code in ISO 3166-1 alpha-3 format, representing the country the person/entity resides in.',
        ),
        v.metadata({ examples: ['USA'] }),
      ),
    ),
    email_address: v.pipe(
      v.pipe(v.string(), v.email()),
      v.metadata({ examples: ['john.doe@example.com'] }),
    ),
    phone_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Phone number should include the country code, format: "+15555555555"'),
        v.metadata({ examples: ['+15556667788'] }),
      ),
    ),
    postal_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['94401'] }))),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Required if the country or country_of_tax_residence (in the identity model below) is 'USA'.",
        ),
        v.metadata({ examples: ['CA'] }),
      ),
    ),
    street_address: v.pipe(
      v.array(StreetAddressSchema),
      v.description(
        "The user's street address. If multiple lines in address, pass in as additional array elements. Maximum of 3 objects in array",
      ),
    ),
    unit: v.optional(
      v.pipe(v.string(), v.description('The specific apartment number if applicable')),
    ),
  }),
  v.description('Contact is the model for the account owner contact information.\n'),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const AccountStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Designates the current status of this account\n\nPossible Values:\n- **INACTIVE**\nAccount not set to trade given asset.\n- **PAPER_ONLY**\nThe account is limited to paper trading.\n- **ONBOARDING**\nAn application is expected for this user, but has not been submitted yet.\n- **SUBMITTED**\nThe application has been submitted and is being processed.\n- **SUBMISSION_FAILED**\nUsed to display if failure on submission\n- **ACTION_REQUIRED**\nThe application requires manual action.\n- **ACCOUNT_UPDATED**\nUsed to display when Account has been modified by user\n- **APPROVAL_PENDING**\nInitial value. The application approval process is in progress.\n- **APPROVED**\nThe account application has been approved, and waiting to be ACTIVE\n- **REJECTED**\nThe account application is rejected for some reason\n- **ACTIVE**\nThe account is fully active. Trading and funding are processed under this status.\n- **ACCOUNT_CLOSED**\nThe account is closed.\n',
  ),
  v.metadata({ examples: ['ACTIVE'] }),
)

export type AccountStatus = v.InferOutput<typeof AccountStatusSchema>

export const CurrencySchema = v.pipe(
  v.string(),
  v.description(
    '"USD" // US Dollar\n"JPY" // Japanese Yen\n"EUR" // Euro\n"CAD" // Canadian Dollar\n"GBP" // British Pound Sterling\n"CHF" // Swiss Franc\n"TRY" // Turkish Lira\n"AUD" // Australian Dollar\n"CZK" // Czech Koruna\n"SEK" // Swedish Krona\n"DKK" // Danish Krone\n"SGD" // Singapore Dollar\n"HKD" // Hong Kong Dollar\n"HUF" // Hungarian Forint\n"NZD" // New Zealand Dollar\n"NOK" // Norwegian Krone\n"PLN" // Poland Złoty',
  ),
  v.metadata({ examples: ['USD'] }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const DisclosureContextAnnotationSchema = v.object({
  company_city: v.optional(
    v.pipe(v.string(), v.description('Required for FINRA affiliations and controlled firms.')),
  ),
  company_compliance_email: v.optional(
    v.pipe(v.string(), v.description('Required for FINRA affiliations and controlled firms.')),
  ),
  company_country: v.optional(
    v.pipe(v.string(), v.description('Required for FINRA affiliations and controlled firms.')),
  ),
  company_name: v.optional(
    v.pipe(v.string(), v.description('Required for FINRA affiliations and controlled firms.')),
  ),
  company_state: v.optional(
    v.pipe(v.string(), v.description('Required if and only if `company_country` is `USA`.')),
  ),
  company_street_address: v.optional(
    v.pipe(v.string(), v.description('Required for FINRA affiliations and controlled firms.')),
  ),
  context_type: v.pipe(
    v.picklist(['CONTROLLED_FIRM', 'IMMEDIATE_FAMILY_EXPOSED', 'AFFILIATE_FIRM']),
    v.description(
      'Specifies the type of disclosure annotation. Valid types are FINRA affiliations, for users affiliated with or employed by a FINRA member firm, a Stock Exchange Member, FINRA, Registered Investment Advisor, or a Municipal Securities Broker/Dealer; Company control relationships, for senior executives, and 10% or greater shareholders, of a publicly traded company; and immediate family members of politically exposed individuals.',
    ),
  ),
  family_name: v.optional(
    v.pipe(
      v.string(),
      v.description('Required for immediate family members of politically exposed persons.'),
    ),
  ),
  given_name: v.optional(
    v.pipe(
      v.string(),
      v.description('Required for immediate family members of politically exposed persons.'),
    ),
  ),
})

export type DisclosureContextAnnotation = v.InferOutput<typeof DisclosureContextAnnotationSchema>

export const DisclosuresSchema = v.pipe(
  v.object({
    context: v.optional(
      v.pipe(
        v.nullable(v.array(DisclosureContextAnnotationSchema)),
        v.description(
          'Array of annotations describing the rationale for marking `is_control_person`, `is_affiliated_exchange_or_finra`, and/or `immediate_family_exposed` as true',
        ),
      ),
    ),
    employer_address: v.optional(
      v.pipe(v.string(), v.description("The employer's address if the user is employed.")),
    ),
    employer_name: v.optional(
      v.pipe(v.string(), v.description('The name of the employer if the user is employed.')),
    ),
    employment_position: v.optional(
      v.pipe(v.string(), v.description("The user's position if they are employed.")),
    ),
    employment_sector: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The industry sector of employment.\nIf the `employment_status` is `unemployed` or `student`, set this property to `not_employed`.\nIf the `employment_status` is `retired`, set this to `self_employed`.\n',
        ),
      ),
    ),
    employment_status: v.optional(
      v.pipe(
        v.picklist(['unemployed', 'employed', 'student', 'retired']),
        v.description('One of the following: `employed`, `unemployed`, `retired`, or `student`.'),
      ),
    ),
    immediate_family_exposed: v.pipe(
      v.boolean(),
      v.description(
        "If your user's immediate family member (sibling, husband/wife, child, parent) is either politically exposed or holds a control position.",
      ),
    ),
    is_affiliated_exchange_or_finra: v.pipe(
      v.boolean(),
      v.description('Whether user is affiliated with any exchanges or FINRA.'),
    ),
    is_control_person: v.pipe(
      v.boolean(),
      v.description(
        'Whether user holds a controlling position in a publicly traded company, member of the board of directors or has policy making abilities in a publicly traded company.',
      ),
    ),
    is_politically_exposed: v.pipe(
      v.boolean(),
      v.description('Whether the user is politically exposed.'),
    ),
  }),
  v.description(
    'Disclosures fields denote if the account owner falls under\neach category defined by FINRA rule. The client has to ask\nquestions for the end user and the values should reflect\ntheir answers.\nIf one of the answers is true (yes), the account goes into\nACTION_REQUIRED status.\n',
  ),
  v.metadata({
    examples: [
      {
        immediate_family_exposed: false,
        is_affiliated_exchange_or_finra: false,
        is_control_person: false,
        is_politically_exposed: false,
      },
    ],
  }),
)

export type Disclosures = v.InferOutput<typeof DisclosuresSchema>

export const OwnerDocumentTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The type of the owner document'),
  v.metadata({ examples: ['identity_verification'] }),
)

export type OwnerDocumentType = v.InferOutput<typeof OwnerDocumentTypeSchema>

export const OwnerDocumentSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    document_sub_type: v.optional(
      v.pipe(
        v.string(),
        v.description('The sub-type of the document. This is a free-form property.'),
      ),
    ),
    document_type: OwnerDocumentTypeSchema,
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    mime_type: v.optional(v.string()),
  }),
  v.description('A document associated with an owner of the account'),
  v.metadata({
    examples: [
      {
        created_at: '2019-09-30T23:55:31.185998Z',
        document_sub_type: 'passport',
        document_type: 'identity_verification',
        id: '0d18ae51-3c94-4511-b209-101e1666416b',
        mime_type: 'image/jpeg',
      },
    ],
  }),
)

export type OwnerDocument = v.InferOutput<typeof OwnerDocumentSchema>

export const AccountDRIPResponseSchema = v.pipe(
  v.object({
    equities_dividend_reinvestments: v.pipe(
      v.boolean(),
      v.description(
        'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description(
    "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting.\nThis field is returned only when DRIP was turned on for the account at least once.\n",
  ),
  v.metadata({ examples: [{ equities_dividend_reinvestments: true }] }),
)

export type AccountDRIPResponse = v.InferOutput<typeof AccountDRIPResponseSchema>

export const EnabledAssetClassSchema = v.pipe(
  v.picklist(['us_equity', 'us_option', 'crypto']),
  v.description(
    "An asset class that can be enabled on a brokerage account, i.e. a value that may appear in an account's `enabled_assets`. This differs from `AssetClass` (which also covers order and asset metadata) by excluding `ipo`, which is not an enable-able asset.",
  ),
)

export type EnabledAssetClass = v.InferOutput<typeof EnabledAssetClassSchema>

export const AccountFPSLItemSchema = v.partial(
  v.object({
    status: v.pipe(
      v.picklist(['ACTIVE', 'INACTIVE']),
      v.description(
        'The status of the account for this FPSL market. One of:\n- **ACTIVE**\nThe account is successfully enrolled for FPSL for this market.\n- **INACTIVE**\nThe account is not enrolled for FPSL for this market due to it either not being eligible, an FPSL tier has not been assigned, or it has been unenrolled.\n',
      ),
      v.metadata({ examples: ['ACTIVE'] }),
    ),
    tier_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the FPSL tier for this market'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  }),
)

export type AccountFPSLItem = v.InferOutput<typeof AccountFPSLItemSchema>

export const AccountFPSLResponseSchema = v.pipe(
  v.partial(v.object({ US: AccountFPSLItemSchema })),
  v.description(
    "The account's Fully Paid Securities Lending (FPSL) configuration.\nThis is only returned for accounts that have FPSL enabled.\n",
  ),
)

export type AccountFPSLResponse = v.InferOutput<typeof AccountFPSLResponseSchema>

export const IdentificationSchema = v.pipe(
  v.object({
    expiry_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The expiry date in "YYYY-MM-DD" format. It must be later than today (UTC) and no earlier than `issued_date`.',
        ),
        v.metadata({ examples: ['2030-01-01'], writeOnly: true }),
      ),
    ),
    issued_country: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required on write. [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) code of the issuing country.\n',
        ),
        v.metadata({ examples: ['GBR'], writeOnly: true }),
      ),
    ),
    issued_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'The issue date in "YYYY-MM-DD" format. It can\'t be later than today (UTC).',
        ),
        v.metadata({ examples: ['2020-01-01'], writeOnly: true }),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required on write. The identification number. An `LEI` number is 20 characters long and must pass the ISO 17442 check digits, or the request fails with 422. Lowercase letters are accepted and stored in uppercase.\n',
        ),
        v.metadata({ examples: ['5493001KJTIIGC8Y1R12'], writeOnly: true }),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The identification type, for example `passport`, `national_id` or `LEI`. `LEI` is uppercase.',
      ),
      v.metadata({ examples: ['LEI'] }),
    ),
  }),
  v.description(
    'An identity document or identifier of the account owner. Responses return only `type`.',
  ),
  v.metadata({
    examples: [{ issued_country: 'GBR', number: '5493001KJTIIGC8Y1R12', type: 'LEI' }],
  }),
)

export type Identification = v.InferOutput<typeof IdentificationSchema>

export const TaxIdTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "The type of the tax ID or other government-issued identification number.\n\nEach country-specific type is meant for accounts whose `country_of_tax_residence` is the country it is named after, and some are also meant for that country's associated jurisdictions, such as its territories. For correspondents with strict tax ID validation, the type must match `country_of_tax_residence` and be supported in the account's booking center, so a listed type can still be rejected when the account is validated. The \"for individuals\" and \"for entities\" notes describe who each type is typically issued to, and aren't checked when the account is validated.\n\nPossible values are:\n\n- **USA_SSN**: USA SSN (Social Security Number), for individuals\n- **USA_EIN**: USA EIN (Employer Identification Number), for entities\n- **USA_ITIN**: USA ITIN (Individual Taxpayer Identification Number), for individuals\n- **USA_TIN**: USA TIN (Taxpayer Identification Number), for entities\n- **ABW_PN**: Aruba Persoonsnummer (Aruba TIN), for individuals and entities\n- **AGO_NIF**: Angola NIF (Número de Identificação Fiscal), for individuals and entities\n- **ALB_NIPT**: Albania NIPT (Numri i Identifikimit të Personit të Tatueshëm), for individuals and entities\n- **AND_NRT**: Andorra NRT (Número de Registre Tributari), for individuals and entities\n- **ARE_EID**: UAE Emirates ID, for individuals\n- **ARE_TRN**: UAE TRN (Tax Registration Number), for entities\n- **ARG_AG_CUIT**: Legacy value for an Argentina CUIT. Use `ARG_AR_CUIT` instead.\n- **ARG_AR_CUIT**: Argentina CUIT (Clave Única de Identificación Tributaria), for individuals and entities\n- **ARM_SSN**: Armenia SSN (Social Security Number), for individuals\n- **ARM_TIN**: Armenia TIN (Tax Identification Number), for entities\n- **AUS_ABN**: Australia ABN (Australian business number), for entities\n- **AUS_TFN**: Australia TFN (Tax File Number), for individuals and entities\n- **AUT_UID**: Austria UID-Nummer (VAT Identification Number), for entities\n- **AUT_VNR**: Austria Versicherungsnummer (Social Insurance Number), for individuals\n- **AZE_FIN**: Azerbaijan FIN (Fərdi İdentifikasiya Nömrəsi), for individuals\n- **AZE_VOEN**: Azerbaijan VÖEN (Tax Identification Number), for entities\n- **BEL_BCE**: Belgium BCE/KBO (Enterprise Number), for entities\n- **BEL_NN**: Belgium NN (Numéro National / Rijksregisternummer), for individuals\n- **BEN_IFU**: Benin IFU (Identifiant Fiscal Unique), for individuals and entities\n- **BFA_IFU**: Burkina Faso IFU (Identifiant Financier Unique), for individuals and entities\n- **BGD_TIN**: Bangladesh TIN (Tax Identification Number), for individuals and entities\n- **BGR_EGN**: Bulgaria EGN (Edinen Grazhdanski Nomer), for individuals\n- **BGR_EIK**: Bulgaria EIK/BULSTAT (Entity Identification Code), for entities\n- **BHR_CPR**: Bahrain CPR (Central Population Registry), for individuals\n- **BIH_JMBG**: Bosnia and Herzegovina JMBG (Jedinstveni Matični Broj Građana), for individuals\n- **BLR_ID**: Belarus Personal Identification Number, for individuals\n- **BLR_UNP**: Belarus UNP (Uchyotny Nomer Platelshchika), for entities\n- **BLZ_TIN**: Belize TIN (Tax Identification Number), for individuals and entities\n- **BOL_NIT**: Bolivia NIT (Número de Identificación Tributaria), for individuals and entities\n- **BRA_CNPJ**: Brazil CNPJ (Cadastro Nacional da Pessoa Jurídica), for entities\n- **BRA_CPF**: Brazil CPF (Cadastro de Pessoas Físicas), for individuals\n- **BRB_TIN**: Barbados TIN (Tax Identification Number), for individuals and entities\n- **BTN_TPN**: Bhutan TPN (Taxpayer Number), for individuals and entities\n- **BWA_TIN**: Botswana TIN (Tax Identification Number), for individuals and entities\n- **CAN_BN**: Canada BN (Business Number), for entities\n- **CAN_SIN**: Canada SIN (Social Insurance Number), for individuals\n- **CHE_AHV**: Switzerland AHV/AVS (Social Insurance Number), for individuals\n- **CHE_UID**: Switzerland UID (Unternehmens-Identifikationsnummer), for entities\n- **CHL_RUT**: Chile RUT (Rol Único Tributario), for individuals and entities\n- **CHN_RID**: China Resident Identity Card Number (居民身份证号码), for individuals\n- **CHN_USCC**: China USCC (Unified Social Credit Code / 统一社会信用代码), for entities\n- **CIV_NCC**: Côte d'Ivoire NCC (Numéro de Compte Contribuable), for individuals and entities\n- **CMR_NIU**: Cameroon NIU (Numéro d'Identifiant Unique), for individuals and entities\n- **COK_RMD**: Cook Islands RMD Number (Revenue Management Division), for individuals and entities\n- **COL_CC**: Colombia CC (Cédula de Ciudadanía), for individuals\n- **COL_CE**: Colombia CE (Cédula de Extranjería), for individuals\n- **COL_NIT**: Colombia NIT (Número de Identificación Tributaria), for individuals and entities\n- **COL_NUIP**: Colombia NUIP (Número Único de Identificación Personal), for individuals\n- **COL_PPT**: Colombia PPT (Permiso por Protección Temporal), for individuals\n- **CPV_NIF**: Cabo Verde NIF (Número de Identificação Fiscal), for individuals and entities\n- **CRI_CJ**: Costa Rica Cédula Jurídica (Legal Entity ID), for entities\n- **CRI_DIMEX**: Costa Rica DIMEX (Documento de Identificación Migratorio para Extranjeros), for individuals\n- **CRI_NITE**: Costa Rica NITE (Número de Identificación Tributaria Especial), for individuals and entities\n- **CRI_PIN**: Costa Rica Personal Identification Number (PIN), for individuals\n- **CUW_CRIB**: Curaçao CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **CYP_TIC**: Cyprus TIC (Tax Identification Code), for individuals and entities\n- **CZE_TIN**: Czech Republic TIN (Tax Identification Number), for individuals and entities\n- **DEU_TAX_ID**: Germany Tax ID (Identifikationsnummer), for individuals\n- **DEU_UST_ID**: Germany USt-IdNr (Umsatzsteuer-Identifikationsnummer), for entities\n- **DNK_CPR**: Denmark CPR-nummer (Det Centrale Personregister), for individuals\n- **DNK_CVR**: Denmark CVR-nummer (Det Centrale Virksomhedsregister), for entities\n- **DOM_CED**: Dominican Republic Cédula de Identidad y Electoral, for individuals\n- **DOM_RNC**: Dominican Republic RNC (Registro Nacional del Contribuyente), for entities\n- **DZA_NIF**: Algeria NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **ECU_RUC**: Ecuador RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **EGY_NID**: Egypt National ID Number, for individuals\n- **EGY_TRN**: Egypt Tax Registration Number, for entities\n- **ESP_DNI**: Spain DNI (Documento Nacional de Identidad), for individuals\n- **ESP_NIE**: Spain NIE (Número de Identidad de Extranjero), for individuals\n- **ESP_NIF**: Spain NIF (Número de Identificación Fiscal), for individuals and entities\n- **EST_IK**: Estonia Isikukood (Personal Identification Code), for individuals\n- **EST_RC**: Estonia Registrikood (Registry Code), for entities\n- **ETH_TIN**: Ethiopia TIN (Tax Identification Number), for individuals and entities\n- **FIN_HETU**: Finland HETU (Henkilötunnus), for individuals\n- **FIN_YTU**: Finland Y-tunnus (Business ID), for entities\n- **FJI_TIN**: Fiji TIN (Tax Identification Number), for individuals and entities\n- **FRA_SIREN**: France SIREN (Business tax ID), for entities\n- **FRA_SPI**: France SPI (Reference tax number), for individuals\n- **GAB_NIF**: Gabon NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **GBR_CRN**: UK CRN (Companies House Registration Number), for entities\n- **GBR_NINO**: UK NINO (National Insurance Number), for individuals\n- **GBR_UTR**: UK UTR (Unique Taxpayer Reference), for individuals and entities\n- **GEO_PID**: Georgia Personal Identification Number, for individuals\n- **GEO_TIN**: Georgia TIN (Tax Identification Number), for entities\n- **GHA_TIN**: Ghana TIN (Tax Identification Number), for individuals and entities\n- **GRC_AFM**: Greece AFM (Arithmos Forologikou Mitroou), for individuals and entities\n- **GTM_NIT**: Guatemala NIT (Número de Identificación Tributaria), for individuals and entities\n- **HKG_BRN**: Hong Kong BRN (Business Registration Number), for entities\n- **HKG_HKID**: Hong Kong HKID (Hong Kong Identity Card), for individuals\n- **HND_RTN**: Honduras RTN (Registro Tributario Nacional), for individuals and entities\n- **HRV_OIB**: Croatia OIB (Osobni Identifikacijski Broj), for individuals\n- **HTI_NIF**: Haiti NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **HUN_ENT**: Hungary Adószám (Entity Tax Number), for entities\n- **HUN_TIN**: Hungary TIN (Tax Identification Number), for individuals\n- **IDN_KTP**: Indonesia KTP (Indonesian Identity Card), for individuals\n- **IDN_NWPW**: Indonesia NPWP (Nomor Pokok Wajib Pajak), for individuals and entities. The code is spelled `IDN_NWPW`, not `IDN_NPWP`.\n- **IND_GSTIN**: India GSTIN (Goods and Services Tax Identification Number), for entities\n- **IND_PAN**: India PAN (Permanent Account Number), for individuals\n- **IRL_CRO**: Ireland CRO (Companies Registration Office Number), for entities\n- **IRL_PPS**: Ireland PPS (Personal Public Service Number), for individuals\n- **IRN_NID**: Iran National ID (Kode Melli), for individuals\n- **ISL_KT**: Iceland Kennitala (National Identification Number), for individuals\n- **ISR_CORP**: Israel Company Number (Mispar Chevra), for entities\n- **ISR_TAX_ID**: Israel Tax ID (Teudat Zehut), for individuals\n- **ITA_PIVA**: Italy Partita IVA (VAT Number), for entities\n- **ITA_TAX_ID**: Italy Tax ID (Codice fiscale), for individuals\n- **JAM_TRN**: Jamaica TRN (Taxpayer Registration Number), for individuals and entities\n- **JOR_NID**: Jordan National ID Number, for individuals\n- **JPN_CORP**: Japan Corporate Number (法人番号), for entities\n- **JPN_TAX_ID**: Japan Tax ID (kojin bango), for individuals\n- **KAZ_BIN**: Kazakhstan BIN (Business Identification Number), for entities\n- **KAZ_IIN**: Kazakhstan IIN (Individual Identification Number), for individuals\n- **KEN_KRA_PIN**: Kenya KRA PIN (Kenya Revenue Authority PIN), for individuals and entities\n- **KGZ_INN**: Kyrgyzstan INN (Individual Tax Number), for individuals\n- **KHM_NID**: Cambodia National ID Number, for individuals\n- **KOR_BRN**: South Korea BRN (Business Registration Number), for entities\n- **KOR_RRN**: South Korea RRN (Resident Registration Number), for individuals\n- **KWT_CID**: Kuwait Civil ID Number, for individuals\n- **LBN_TIN**: Lebanon TIN (Tax Identification Number), for individuals and entities\n- **LKA_NIC**: Sri Lanka NIC (National Identity Card), for individuals\n- **LKA_TIN**: Sri Lanka TIN (Tax Identification Number), for entities\n- **LTU_AK**: Lithuania Asmens Kodas (Personal Code), for individuals\n- **LTU_JAK**: Lithuania Juridinio Asmens Kodas (Legal Entity Code), for entities\n- **LUX_NIN**: Luxembourg Matricule (National Identification Number), for individuals\n- **LUX_TVA**: Luxembourg Numéro TVA (VAT Number), for entities\n- **LVA_PK**: Latvia Personas Kods (Personal Code), for individuals\n- **LVA_REG**: Latvia Reģistrācijas Numurs (Registration Number), for entities\n- **MAC_TIN**: Macao Taxpayer Number, for individuals and entities\n- **MAR_CIN**: Morocco CIN (Carte d'Identité Nationale), for individuals\n- **MAR_ICE**: Morocco ICE (Identifiant Commun de l'Entreprise), for entities\n- **MDA_IDNO**: Moldova IDNO (State Identification Number of Entity), for entities\n- **MDA_IDNP**: Moldova IDNP (Personal Identification Number), for individuals\n- **MEX_CURP**: Mexico CURP (Clave Única de Registro de Población), for individuals\n- **MEX_RFC**: Mexico RFC (Registro Federal de Contribuyentes), for individuals and entities\n- **MKD_EDB**: North Macedonia EDB (Unique Tax Number), for entities\n- **MKD_EMBG**: North Macedonia EMBG (Unique Master Citizen Number), for individuals\n- **MLI_NIF**: Mali NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **MLT_ID**: Malta Identity Card Number, for individuals\n- **MLT_VAT**: Malta VAT Number, for entities\n- **MNE_JMBG**: Montenegro Unique Master Citizen Number, for individuals\n- **MNE_PIB**: Montenegro PIB (Tax Identification Number), for entities\n- **MNG_RD**: Mongolia Register Number, for individuals\n- **MOZ_NUIT**: Mozambique NUIT (Tax Identification Number), for individuals and entities\n- **MUS_NID**: Mauritius National Identity Card Number, for individuals\n- **MUS_TAN_ENT**: Mauritius TAN (Entity Tax Account Number), for entities\n- **MUS_TAN_IND**: Mauritius TAN (Individual Tax Account Number), for individuals\n- **MWI_TPIN**: Malawi TPIN (Taxpayer Identification Number), for individuals and entities\n- **MYS_MYKAD**: Malaysia MyKad (National Registration Identity Card), for individuals\n- **MYS_ROC**: Malaysia ROC (Companies Commission Registration Number), for entities\n- **NAM_TIN**: Namibia TIN (Tax Identification Number), for individuals and entities\n- **NGA_NIN**: Nigeria NIN (National Identification Number), for individuals\n- **NGA_TIN**: Nigeria TIN (Tax Identification Number), for entities\n- **NIC_RUC**: Nicaragua RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **NLD_BTW**: Netherlands Btw-identificatienummer (btw-id), for entities\n- **NLD_KVK**: Netherlands KVK (Kamer van Koophandel), for entities\n- **NLD_OBN**: Netherlands Omzetbelastingnummer (ob-nummer), for entities\n- **NLD_TIN**: Netherlands BSN (Burgerservicenummer), for individuals\n- **NOR_FNR**: Norway Fødselsnummer (National Identity Number), for individuals\n- **NOR_ORG**: Norway Organisasjonsnummer (Organisation Number), for entities\n- **NPL_PAN**: Nepal PAN (Permanent Account Number), for individuals and entities\n- **NZL_IRD**: New Zealand IRD Number (Inland Revenue Department), for individuals and entities\n- **NZL_NZBN**: New Zealand NZBN (New Zealand Business Number), for entities\n- **OMN_CID**: Oman Civil ID Number, for individuals\n- **PAK_NIC**: Pakistan NIC (National Identity Card), for individuals\n- **PAK_NTN**: Pakistan NTN (National Tax Number), for individuals and entities\n- **PAN_RUC**: Panama RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PER_RUC**: Peru RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PHL_TIN**: Philippines TIN (Tax Identification Number), for individuals and entities\n- **POL_NIP**: Poland NIP (Numer Identyfikacji Podatkowej), for entities\n- **POL_PESEL**: Poland PESEL (Polish National Identification Number), for individuals\n- **PRT_NIF**: Portugal NIF (Número de Identificação Fiscal), for individuals and entities\n- **PRY_RUC**: Paraguay RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **QAT_QID**: Qatar QID (Qatar Identity Number), for individuals\n- **ROU_CNP**: Romania CNP (Cod Numeric Personal), for individuals\n- **ROU_CUI**: Romania CUI (Cod Unic de Înregistrare), for entities\n- **RUS_INN_ENT**: Russia INN (Entity Tax Number), for entities\n- **RUS_INN_IND**: Russia INN (Individual Tax Number), for individuals\n- **RWA_TIN**: Rwanda TIN (Tax Identification Number), for individuals and entities\n- **SAU_TIN**: Saudi Arabia TIN (Tax Identification Number), for individuals and entities\n- **SAU_VAT**: Saudi Arabia VAT Registration Number, for entities\n- **SEN_NINEA**: Senegal NINEA (Numéro d'Identification Nationale des Entreprises), for entities\n- **SGP_ASGD**: Singapore ASGD, for individuals\n- **SGP_FIN**: Singapore FIN, for individuals\n- **SGP_ITR**: Singapore ITR, for individuals and entities\n- **SGP_NRIC**: Singapore NRIC, for individuals\n- **SGP_UEN**: Singapore UEN (Unique Entity Number), for entities\n- **SLV_NIT**: El Salvador NIT (Número de Identificación Tributaria), for individuals and entities\n- **SRB_JMBG**: Serbia JMBG (Unique Master Citizen Number), for individuals\n- **SRB_PIB**: Serbia PIB (Tax Identification Number), for entities\n- **SVK_ICO**: Slovakia IČO (Identification Number of Organisation), for entities\n- **SVK_TIN**: Slovakia TIN (Tax Identification Number), for individuals\n- **SVN_DAS**: Slovenia Davčna Številka (Tax Number), for individuals and entities\n- **SVN_MS**: Slovenia Matična Številka (Registration Number), for entities\n- **SWE_ORG**: Sweden Organisationsnummer (Organisation Number), for entities\n- **SWE_TAX_ID**: Sweden Tax ID (Personnummer), for individuals\n- **SWZ_TIN**: Eswatini TIN (Tax Identification Number), for individuals and entities\n- **SXM_CRIB**: Sint Maarten CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **SYR_TIN**: Syria TIN (Tax Identification Number), for individuals and entities\n- **THA_NID**: Thailand National ID Card Number (เลขประจำตัวประชาชน), for individuals\n- **THA_TIN**: Thailand Tax ID (เลขประจำตัวผู้เสียภาษี), for entities\n- **TJK_TIN**: Tajikistan TIN (Tax Identification Number), for individuals and entities\n- **TTO_BIR**: Trinidad and Tobago BIR (Board of Inland Revenue File Number), for individuals and entities\n- **TUN_CIN**: Tunisia CIN (Carte d'Identité Nationale), for individuals\n- **TUN_MF**: Tunisia Matricule Fiscal (Tax Identification Number), for entities\n- **TUR_TIN**: Turkey TIN (Tax Identification Number), for individuals and entities\n- **TWN_GUI**: Taiwan GUI (Unified Business Number / 統一編號), for entities\n- **TWN_NID**: Taiwan National ID Number (身分證字號), for individuals\n- **TZA_TIN**: Tanzania TIN (Tax Identification Number), for individuals and entities\n- **UGA_TIN**: Uganda TIN (Tax Identification Number), for individuals and entities\n- **UKR_EDRPOU**: Ukraine EDRPOU (Entity Identification Code), for entities\n- **UKR_RNTRC**: Ukraine RNTRC (Individual Tax Number), for individuals\n- **URY_CI**: Uruguay CI (Cédula de Identidad), for individuals\n- **URY_RUT**: Uruguay RUT (Rol Único Tributario), for entities\n- **UZB_INN**: Uzbekistan INN (Entity Tax Number), for entities\n- **UZB_PINFL**: Uzbekistan PINFL (Personal Identification Number), for individuals\n- **VEN_RIF**: Venezuela RIF (Registro de Información Fiscal), for individuals and entities\n- **VNM_MST_BRN**: Vietnam MST Branch (Mã số thuế đơn vị phụ thuộc), for entities\n- **VNM_MST_CORP**: Vietnam MST Enterprise (Mã số thuế doanh nghiệp), for individuals and entities\n- **VNM_MST_PIN**: Vietnam PIN (Personal identification number / Số định danh cá nhân), for individuals\n- **WSM_TIN**: Samoa TIN (Tax Identification Number), for individuals and entities\n- **XXK_PID**: Kosovo Personal Identification Number, for individuals\n- **ZAF_CRN**: South Africa Company Registration Number, for entities\n- **ZAF_ID**: South African ID Number, for individuals\n- **ZMB_TPIN**: Zambia TPIN (Taxpayer Identification Number), for individuals and entities\n- **ZWE_TIN**: Zimbabwe TIN (Tax Identification Number), for individuals and entities\n- **NATIONAL_ID**: National ID number, if a tax ID number is not available\n- **PASSPORT**: Passport number, if a tax ID number is not available\n- **PERMANENT_RESIDENT**: Permanent resident number, if a tax ID number is not available\n- **DRIVER_LICENSE**: Driver's license number, if a tax ID number is not available\n- **OTHER_GOV_ID**: Other government issued identifier, if a tax ID number is not available\n- **NOT_SPECIFIED**: Other Tax IDs",
  ),
  v.metadata({ examples: ['USA_SSN'] }),
)

export type TaxIdType = v.InferOutput<typeof TaxIdTypeSchema>

export const IdentitySchema = v.pipe(
  v.object({
    annual_income_max: v.optional(
      v.pipe(
        v.string(),
        v.description("The upper bound of the user's annual income."),
        v.metadata({ examples: ['100000'] }),
      ),
    ),
    annual_income_min: v.optional(
      v.pipe(
        v.string(),
        v.description("The lower bound of the user's annual income."),
        v.metadata({ examples: ['50000'] }),
      ),
    ),
    country_of_birth: v.optional(
      v.pipe(
        v.string(),
        v.description('[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n'),
        v.metadata({ examples: ['USA'] }),
      ),
    ),
    country_of_citizenship: v.optional(
      v.pipe(
        v.string(),
        v.description('[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n'),
        v.metadata({ examples: ['USA'] }),
      ),
    ),
    country_of_tax_residence: v.pipe(
      v.string(),
      v.description('[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n'),
      v.metadata({ examples: ['USA'] }),
    ),
    date_of_birth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date of birth in "YYYY-MM-DD" format.'),
      v.metadata({ examples: ['1990-01-01'] }),
    ),
    date_of_departure_from_usa: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Required if `visa_type` = B1 or B2'),
      ),
    ),
    family_name: v.pipe(
      v.string(),
      v.description('The last name (surname) of the user.'),
      v.metadata({ examples: ['Doe'] }),
    ),
    funding_source: v.pipe(
      v.array(
        v.picklist([
          'employment_income',
          'investments',
          'inheritance',
          'business_income',
          'savings',
          'family',
        ]),
      ),
      v.description(
        'Can be one or more of the following: `employment_income`, `investments`, `inheritance`, `business_income`, `savings`, `family`.',
      ),
    ),
    given_name: v.pipe(
      v.string(),
      v.description('The first/given name of the user.'),
      v.metadata({ examples: ['John'] }),
    ),
    identifications: v.optional(
      v.pipe(
        v.array(IdentificationSchema),
        v.description(
          'Identity documents and identifiers other than the tax ID, such as a passport or an LEI. On update, the array replaces every stored identification except the tax ID, which only `tax_id` and `tax_id_type` change.\n\nAccount responses include this field only for natural persons, and each entry has only `type`. Responses also list the tax ID as an entry typed with its tax ID type, for example `USA_SSN`, or `NOT_SPECIFIED` when the type is unknown. Omit that entry on update.\n',
        ),
      ),
    ),
    investment_experience_with_options: v.optional(
      v.pipe(
        v.picklist(['none', '1_to_5_years', 'over_5_years']),
        v.description("The user's level of expertise and familiarity with investing in Options.\n"),
      ),
    ),
    investment_experience_with_stocks: v.optional(
      v.pipe(
        v.picklist(['none', '1_to_5_years', 'over_5_years']),
        v.description(
          "The user's level of expertise and familiarity with investing in US Equities.\n",
        ),
      ),
    ),
    investment_objective: v.optional(
      v.pipe(
        v.picklist([
          'generate_income',
          'preserve_wealth',
          'market_speculation',
          'growth',
          'balance_preserve_wealth_with_growth',
        ]),
        v.description(
          "The user's investment objective. This field is deprecated. Please use the top level `investment_objective` field.\n",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    investment_time_horizon: v.optional(
      v.pipe(
        v.picklist([
          'less_than_1_year',
          '1_to_2_years',
          '3_to_5_years',
          '6_to_10_years',
          'more_than_10_years',
        ]),
        v.description(
          'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field is deprecated. Please use the top level `investment_time_horizon` field.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    liquid_net_worth_max: v.optional(
      v.pipe(
        v.string(),
        v.description("The upper bound of the user's liquid net worth."),
        v.metadata({ examples: ['500000'] }),
      ),
    ),
    liquid_net_worth_min: v.optional(
      v.pipe(
        v.string(),
        v.description("The lower bound of the user's liquid net worth."),
        v.metadata({ examples: ['100000'] }),
      ),
    ),
    liquidity_needs: v.optional(
      v.pipe(
        v.picklist(['very_important', 'important', 'somewhat_important', 'does_not_matter']),
        v.description(
          "The user's ability to quickly and easily convert all or part of their investments in this account to cash without significant loss in value. This field is deprecated. Please use the top level `liquidity_needs` field.\n",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    marital_status: v.optional(
      v.pipe(
        v.picklist(['SINGLE', 'MARRIED', 'DIVORCED', 'WIDOWED']),
        v.description('The marital status of the user.\n'),
      ),
    ),
    middle_name: v.optional(v.pipe(v.string(), v.description('The middle name of the user.'))),
    number_of_dependents: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of dependents the user has.\n'),
      ),
    ),
    permanent_resident: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Only used to collect permanent residence status in the USA.'),
      ),
    ),
    risk_tolerance: v.optional(
      v.pipe(
        v.picklist(['conservative', 'moderate', 'significant_risk']),
        v.description(
          "The user's investment risk tolerance. This field is deprecated. Please use the top level `risk_tolerance` field.\n",
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    tax_id: v.optional(
      v.pipe(
        v.string(),
        v.description('If this is provided, `tax_id_type` is required.'),
        v.metadata({ examples: ['666-55-4321'] }),
      ),
    ),
    tax_id_type: v.optional(
      v.pipe(
        v.union([TaxIdTypeSchema, v.null()]),
        v.description(
          'Required on write when `tax_id` is set. May be `null` on read when unset or for sparse identity on OmniSub / omnibus-non-disclosed accounts.\n\nAn LEI is not a tax ID: a request with `tax_id_type` set to `LEI`, in any case, fails with 422. Send the LEI in `identifications` and the national tax ID in `tax_id`.\n',
        ),
      ),
    ),
    total_net_worth_max: v.optional(
      v.pipe(
        v.string(),
        v.description("The upper bound of the user's total net worth."),
        v.metadata({ examples: ['1000000'] }),
      ),
    ),
    total_net_worth_min: v.optional(
      v.pipe(
        v.string(),
        v.description("The lower bound of the user's total net worth."),
        v.metadata({ examples: ['100000'] }),
      ),
    ),
    visa_expiration_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Required if `visa_type` is set.'),
      ),
    ),
    visa_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Only used to collect visa types for users residing in the USA.'),
      ),
    ),
  }),
  v.description("Identity is the model to provide account owner's identity information.\n"),
  v.metadata({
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
  }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const TrustedContactSchema = v.pipe(
  v.union([v.any(), v.any(), v.any()]),
  v.description(
    'This model input is optional. However, the client should make a reasonable effort to obtain the trusted contact information. See [FINRA Notice 17-11](https://www.finra.org/sites/default/files/Regulatory-Notice-17-11.pdf) for more details.\n\nAt least one of the following is required:\n- `email_address`\n- `phone_number`\n- `street_address`\n',
  ),
  v.metadata({
    examples: [{ email_address: 'jane.doe@example.com', family_name: 'Doe', given_name: 'Jane' }],
  }),
)

export type TrustedContact = v.InferOutput<typeof TrustedContactSchema>

export const AccountSchema = v.pipe(
  v.object({
    account_number: v.pipe(
      v.nullable(v.string()),
      v.description('A human-readable account number that can be shown to the end user'),
    ),
    account_type: v.optional(AccountTypeSchema),
    agreements: v.optional(v.array(AgreementSchema)),
    allow_instant_ach: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Determines whether the account is enabled for Instant ACH by the partner.'),
      ),
    ),
    cash_interest: v.optional(AccountCashInterestResponseSchema),
    contact: v.optional(ContactSchema),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp (RFC3339) of account creation.'),
    ),
    crypto_status: v.optional(AccountStatusSchema),
    currency: CurrencySchema,
    disclosures: v.optional(DisclosuresSchema),
    documents: v.optional(
      v.pipe(
        v.array(OwnerDocumentSchema),
        v.description('The documents associated with the primary owner of the account'),
      ),
    ),
    drip: v.optional(AccountDRIPResponseSchema),
    enabled_assets: v.optional(
      v.pipe(
        v.array(EnabledAssetClassSchema),
        v.description(
          'Assets the user has enabled and is able to trade once status and/or crypto_status are ACTIVE',
        ),
      ),
    ),
    fpsl: v.optional(AccountFPSLResponseSchema),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('UUID that identifies the account for later reference'),
    ),
    identity: v.optional(IdentitySchema),
    instant_ach_blocked: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
        ),
      ),
    ),
    last_equity: v.pipe(
      v.string(),
      v.description('EOD equity calculation (cash + long market value + short market value)'),
    ),
    primary_account_holder_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description("UUID of the account's primary holder when available; otherwise `null`."),
      ),
    ),
    status: AccountStatusSchema,
    trusted_contact: v.optional(TrustedContactSchema),
  }),
  v.description(
    'Represents high level account info. Used when returning entire account information would not be useful like the getAllAccounts operation',
  ),
  v.metadata({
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
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountCashInterestEventSchema = v.pipe(
  v.partial(
    v.object({
      apr_tier_name_from: v.pipe(v.string(), v.description('The APR tier name before the change')),
      apr_tier_name_to: v.pipe(v.string(), v.description('The APR tier name after the change')),
      currency: v.pipe(
        v.string(),
        v.description('The currency of the cash interest program that changed.'),
        v.metadata({ examples: ['USD'] }),
      ),
      status_from: v.pipe(
        v.string(),
        v.description('The cash_interest program status of the account before the change'),
      ),
      status_to: v.pipe(
        v.string(),
        v.description('The cash_interest program status of the account after the change'),
      ),
    }),
  ),
  v.description(
    "This property is included when the account's cash interest program had changed due to an enrollment, APR tier change, or unenrollment.\nThe from and to status or APR tier name will be included in the event, depending on the change.\n",
  ),
)

export type AccountCashInterestEvent = v.InferOutput<typeof AccountCashInterestEventSchema>

export const AccountCashInterestPatchSchema = v.pipe(
  v.partial(v.object({ USD: AccountCashInterestProgramSchema })),
  v.description(
    "Use this property to change the account's configuration for the USD cash interest program.\nTo enroll the account, specify the apr_tier_name. The status should not be specified on enrollment.\nTo change the APR tier, specify the new apr_tier_name. The status should not be specified on tier changes.\nThe unenroll, set the status to INACTIVE.\nAfter any change, the response will contain a status of PENDING_CHANGE.\nAn event showing the status change to ACTIVE (for enrollment or tier changes) or INACTIVE (for unenrollment) will be generated when the change is complete.\n",
  ),
)

export type AccountCashInterestPatch = v.InferOutput<typeof AccountCashInterestPatchSchema>

export const AccountCashInterestPostSchema = v.pipe(
  v.partial(v.object({ USD: AccountCashInterestProgramSchema })),
  v.description(
    "The configuration of the account's USD cash interest program when creating an account.\nIf cash_interest is not provided and the request signs the required Alpaca Customer Agreement revision, the account may be enrolled in a default APR tier automatically. Do not rely on this; provide the cash_interest object with the desired apr_tier_name. The status should not be specified on enrollment.\nThe response will contain a status of PENDING_CHANGE. An event showing the status change to ACTIVE will be generated when the enrollment is complete.\n",
  ),
)

export type AccountCashInterestPost = v.InferOutput<typeof AccountCashInterestPostSchema>

export const AccountConfigurationsSchema = v.pipe(
  v.partial(
    v.object({
      disable_overnight_trading: v.pipe(
        v.boolean(),
        v.description('If true, overnight trading is disabled.'),
      ),
      fractional_trading: v.pipe(
        v.boolean(),
        v.description('If true, account is able to participate in fractional trading'),
      ),
      max_margin_multiplier: v.pipe(
        v.string(),
        v.description(
          'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
        ),
      ),
      max_options_trading_level: v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        v.description(
          'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
        ),
      ),
      no_shorting: v.pipe(v.boolean(), v.description('If true, account becomes long-only mode.')),
      ptp_no_exception_entry: v.pipe(
        v.boolean(),
        v.description(
          'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
        ),
      ),
      suspend_trade: v.pipe(v.boolean(), v.description('If true, new orders are blocked.')),
      trade_confirm_email: v.pipe(
        v.picklist(['all', 'none']),
        v.description('all or none. If none, emails for order fills are not sent.'),
      ),
    }),
  ),
  v.description('Represents additional configuration settings for an account'),
)

export type AccountConfigurations = v.InferOutput<typeof AccountConfigurationsSchema>

export const AccountSubTypeSchema = v.pipe(
  v.picklist(['traditional', 'roth']),
  v.description('IRA Account only\n\nPossible values are:\n\n- traditional\n- roth'),
  v.metadata({ examples: ['traditional'] }),
)

export type AccountSubType = v.InferOutput<typeof AccountSubTypeSchema>

export const AccountCreationTypeSchema = v.pipe(
  v.picklist(['trading', 'custodial', 'donor_advised', 'ira']),
  v.description('The account type to create.'),
  v.metadata({ examples: ['trading'] }),
)

export type AccountCreationType = v.InferOutput<typeof AccountCreationTypeSchema>

export const BeneficiarySchema = v.pipe(
  v.object({
    date_of_birth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date of birth in YYYY-MM-DD format. It cannot be in the future.'),
      v.metadata({ examples: ['1970-01-01'] }),
    ),
    family_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Beneficiary family name.'),
      v.metadata({ examples: ['Doe'] }),
    ),
    given_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Beneficiary given name.'),
      v.metadata({ examples: ['Jane'] }),
    ),
    middle_name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description(
          'Beneficiary middle name. Omit this field or send null when the beneficiary has no middle name. An empty string is rejected. Account responses always include the field and use null when it is unset.\n',
        ),
        v.metadata({ examples: ['P'] }),
      ),
    ),
    relationship: v.pipe(
      v.picklist(['spouse', 'other']),
      v.description('Relationship of the beneficiary to the account holder.'),
      v.metadata({ examples: ['spouse'] }),
    ),
    share_pct: v.pipe(
      v.string(),
      v.description(
        'Share of the account allocated to this beneficiary, as a decimal string. The value must be greater than 0 and at most 100, with at most two decimal places.\n',
      ),
      v.metadata({ examples: ['100'] }),
    ),
    tax_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Beneficiary tax identifier. Create and update requests require a USA SSN. Account responses always return the masked value `xxx-xx-xxxx`.\n',
      ),
      v.metadata({ examples: ['xxx-xx-xxxx'] }),
    ),
    tax_id_type: v.pipe(
      v.literal('USA_SSN'),
      v.description('Tax identifier type.'),
      v.metadata({ examples: ['USA_SSN'] }),
    ),
    type: v.pipe(
      v.picklist(['primary', 'contingent']),
      v.description(
        'Whether this beneficiary is primary or contingent. An account with beneficiaries needs at least one primary beneficiary. The `share_pct` values of all primary beneficiaries must add up to 100, and the `share_pct` values of all contingent beneficiaries, if any, must also add up to 100.\n',
      ),
      v.metadata({ examples: ['primary'] }),
    ),
  }),
  v.description(
    'Beneficiary of an IRA account. The same shape is used on account create, account update, and account responses.\n',
  ),
  v.metadata({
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
  }),
)

export type Beneficiary = v.InferOutput<typeof BeneficiarySchema>

export const W8benDocumentSchema = v.pipe(
  v.object({
    additional_conditions: v.optional(
      v.pipe(v.string(), v.description('Any additional conditions to specify')),
    ),
    country_citizen: v.pipe(
      v.string(),
      v.description('The country that the applicant is a citizen of'),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('date signed'),
    ),
    date_of_birth: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('date of birth of applicant'),
    ),
    foreign_tax_id: v.optional(
      v.pipe(v.string(), v.description("Applicant's tax id in their home country")),
    ),
    ftin_not_required: v.optional(
      v.pipe(v.boolean(), v.description('Required if foreign_tax_id and tax_id_ssn are empty.')),
    ),
    full_name: v.pipe(v.string(), v.description('Full name of applicant')),
    income_type: v.optional(v.pipe(v.string(), v.description('Income type of applicant'))),
    ip_address: v.pipe(v.string(), v.description('IP address of applicant when signed')),
    mailing_address_city_state: v.optional(
      v.pipe(v.string(), v.description('Mailing city/state of applicant')),
    ),
    mailing_address_country: v.optional(
      v.pipe(v.string(), v.description('Mailing country for applicant')),
    ),
    mailing_address_street: v.optional(
      v.pipe(v.string(), v.description('Mailing street address for applicant')),
    ),
    paragraph_number: v.optional(v.string()),
    percent_rate_withholding: v.optional(v.pipe(v.number(), v.integer())),
    permanent_address_city_state: v.pipe(
      v.string(),
      v.description('Permanent city/state of applicant'),
    ),
    permanent_address_country: v.pipe(
      v.string(),
      v.description('Permanent country of residence of applicant'),
    ),
    permanent_address_street: v.pipe(
      v.string(),
      v.description('Permanent street address of applicant'),
    ),
    reference_number: v.optional(v.string()),
    residency: v.optional(v.pipe(v.string(), v.description('Country of residency of applicant'))),
    revision: v.pipe(v.string(), v.description('Revision of the W8BEN form')),
    signer_full_name: v.pipe(v.string(), v.description('Full name of signing user')),
    tax_id_ssn: v.optional(v.pipe(v.string(), v.description('TaxID/SSN of applicant'))),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
      v.description('Timestamp when form data was gathered'),
    ),
  }),
  v.description(
    'Use this property (instead of the content property) to upload W-8 BEN data in JSON format.',
  ),
  v.metadata({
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
  }),
)

export type W8benDocument = v.InferOutput<typeof W8benDocumentSchema>

export const OwnerDocumentUploadRequestSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.string(),
      v.description(
        'The base64 string encoding of the document contents. This property is required unless content_data is provided.',
      ),
      v.metadata({ examples: ['/9j/Cg=='] }),
    ),
    content_data: v.optional(W8benDocumentSchema),
    document_sub_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The specific type of document, e.g. passport. This is a free-form property.',
        ),
        v.metadata({ examples: ['passport'] }),
      ),
    ),
    document_type: OwnerDocumentTypeSchema,
    mime_type: v.optional(
      v.pipe(
        v.picklist(['application/pdf', 'image/png', 'image/jpeg', 'application/json']),
        v.description(
          'This field is required if content is specified. ENUM: application/pdf, image/png, or image/jpeg. If document_type is w8ben then application/json is also accepted',
        ),
        v.metadata({ examples: ['image/jpeg'] }),
      ),
    ),
  }),
  v.description('The request to upload a document for an owner of the account'),
  v.metadata({
    examples: [
      {
        content: '/9j/Cg==',
        document_sub_type: 'passport',
        document_type: 'identity_verification',
        mime_type: 'image/jpeg',
      },
    ],
  }),
)

export type OwnerDocumentUploadRequest = v.InferOutput<typeof OwnerDocumentUploadRequestSchema>

export const AccountDRIPRequestSchema = v.pipe(
  v.partial(
    v.object({
      equities_dividend_reinvestments: v.pipe(
        v.boolean(),
        v.description(
          'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description(
    "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting. Omit `drip` to keep the current setting.\n\nTo turn DRIP on, the account must have a signed customer agreement at the revision that Alpaca requires. The agreement can already be on the account, or you can send it in `agreements` in the same request. Otherwise the request fails with HTTP 422, and the error message names the required revision.\n\nDRIP enrollment must be available in the environment. While it is not, a request that turns DRIP on is accepted with HTTP 200 and does not enroll the account. The agreement is not checked, and the response has no `drip` object unless the account was enrolled before.\n\nDRIP is not available for `donor_advised`, `trust`, `omnibus_sub`, and `omnibus_non_disclosed` accounts. A request that turns DRIP on for one of these accounts fails with HTTP 422, even while DRIP enrollment is unavailable. A request that turns DRIP off is accepted.\n",
  ),
  v.metadata({ examples: [{ equities_dividend_reinvestments: true }] }),
)

export type AccountDRIPRequest = v.InferOutput<typeof AccountDRIPRequestSchema>

export const AccountFPSLItemPostSchema = v.partial(
  v.object({
    tier_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The id of the FPSL tier for this market'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  }),
)

export type AccountFPSLItemPost = v.InferOutput<typeof AccountFPSLItemPostSchema>

export const AccountFPSLPostSchema = v.pipe(
  v.partial(v.object({ US: AccountFPSLItemPostSchema })),
  v.description(
    "The account's Fully Paid Securities Lending (FPSL) configuration.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nCurrently only the US market is supported.\n",
  ),
)

export type AccountFPSLPost = v.InferOutput<typeof AccountFPSLPostSchema>

export const CustodialAccountMinorIdentitySchema = v.pipe(
  v.object({
    country_of_birth: v.optional(v.string()),
    country_of_citizenship: v.optional(v.string()),
    country_of_tax_residence: v.string(),
    date_of_birth: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    email: v.pipe(v.string(), v.email()),
    family_name: v.string(),
    given_name: v.string(),
    state: v.string(),
    tax_id: v.optional(v.string()),
    tax_id_type: TaxIdTypeSchema,
  }),
  v.description(
    'Represents Identity information for a minor that an account of type "custodial" is for',
  ),
)

export type CustodialAccountMinorIdentity = v.InferOutput<
  typeof CustodialAccountMinorIdentitySchema
>

export const AccountCreationRequestSchema = v.pipe(
  v.object({
    account_sub_type: v.optional(
      v.pipe(
        AccountSubTypeSchema,
        v.description('The account subtype. Required for IRA accounts.'),
        v.metadata({ examples: ['traditional'] }),
      ),
    ),
    account_type: v.pipe(
      v.optional(AccountCreationTypeSchema, 'trading'),
      v.description('The account type. Defaults to `trading` when omitted.'),
    ),
    agreements: v.optional(
      v.pipe(
        v.array(AgreementSchema),
        v.description(
          'Agreements submitted for the account or holder. Required agreement types depend on account type, enabled assets, existing holder agreements, and correspondent configuration. The server validates required coverage.',
        ),
      ),
    ),
    allow_instant_ach: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Determines whether the account will be enabled for Instant ACH by the partner. Defaults to false if not provided.',
      ),
    ),
    beneficiaries: v.optional(
      v.pipe(
        v.array(BeneficiarySchema),
        v.description('IRA Account only. A user can submit max 6 beneficiaries.'),
      ),
    ),
    cash_interest: v.optional(AccountCashInterestPostSchema),
    contact: v.optional(ContactSchema),
    disclosures: v.optional(DisclosuresSchema),
    documents: v.optional(v.array(OwnerDocumentUploadRequestSchema)),
    drip: v.optional(AccountDRIPRequestSchema),
    enabled_assets: v.optional(
      v.pipe(
        v.array(EnabledAssetClassSchema),
        v.description(
          'Will default to `us_equity`. Alpaca has the ability to update the default value upon request.',
        ),
      ),
    ),
    entity_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'UUID of an existing legal entity used as the holder of a donor-advised account. Required for donor-advised accounts.',
        ),
      ),
    ),
    fpsl: v.optional(AccountFPSLPostSchema),
    identity: v.optional(IdentitySchema),
    investment_objective: v.optional(
      v.pipe(
        v.picklist([
          'generate_income',
          'preserve_wealth',
          'market_speculation',
          'growth',
          'balance_preserve_wealth_with_growth',
        ]),
        v.description(
          "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
        ),
      ),
    ),
    investment_time_horizon: v.optional(
      v.pipe(
        v.picklist([
          'less_than_1_year',
          '1_to_2_years',
          '3_to_5_years',
          '6_to_10_years',
          'more_than_10_years',
        ]),
        v.description(
          'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
        ),
      ),
    ),
    liquidity_needs: v.optional(
      v.pipe(
        v.picklist(['very_important', 'important', 'somewhat_important', 'does_not_matter']),
        v.description(
          "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
        ),
      ),
    ),
    minor_identity: v.optional(
      v.pipe(
        CustodialAccountMinorIdentitySchema,
        v.description('Identity information for the minor. Required for custodial accounts.'),
      ),
    ),
    primary_account_holder_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'UUID of an existing party to use as the primary account holder. Among the documented account types, existing holders are supported for trading and IRA accounts.\n\nWhen provided, omit inline holder fields such as `contact`, `identity`, `disclosures`, and `minor_identity`. The server validates the referenced party, account-type compatibility, eligibility, and required agreements.\n',
        ),
      ),
    ),
    risk_tolerance: v.optional(
      v.pipe(
        v.picklist(['conservative', 'moderate', 'significant_risk']),
        v.description(
          "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
        ),
      ),
    ),
    trading_configurations: v.optional(AccountConfigurationsSchema),
    trusted_contact: v.optional(TrustedContactSchema),
  }),
  v.description(
    'Fields accepted when creating an account. Requirements vary by account type, enabled assets, existing holder agreements, and correspondent configuration. The server enforces conditional requirements that are not represented statically in this schema.\n\nAccount-specific requirements:\n- Trading accounts require inline `identity` plus `contact`, or an existing holder through `primary_account_holder_id`. Individual US equity accounts created with inline identity also require `disclosures`.\n- Custodial accounts require `identity` and `minor_identity`. US equity accounts also require `disclosures`.\n- IRA accounts require `account_sub_type`, US equity, and either inline `identity` or an existing holder through `primary_account_holder_id`; they do not support crypto. IRA accounts created with inline identity also require `disclosures`.\n- Donor-advised accounts require `entity_id`.\n',
  ),
)

export type AccountCreationRequest = v.InferOutput<typeof AccountCreationRequestSchema>

export const AccountDocumentTypeSchema = v.pipe(
  v.picklist([
    'account_application',
    'account_statement',
    'crypto_account_statement',
    'options_application',
    'tax_statement',
    'trade_confirmation_json',
    'trade_confirmation',
  ]),
  v.description('The type of the account document\n'),
  v.metadata({ examples: ['account_application'] }),
)

export type AccountDocumentType = v.InferOutput<typeof AccountDocumentTypeSchema>

export const AccountDocumentSchema = v.pipe(
  v.object({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.optional(v.string()),
    sub_type: v.optional(
      v.pipe(
        v.string(),
        v.description('The sub-type of the document. This is a free-form property.'),
      ),
    ),
    type: AccountDocumentTypeSchema,
  }),
  v.description('A document associated with an account'),
  v.metadata({
    examples: [
      {
        date: '2019-09-30',
        id: '0d18ae51-3c94-4511-b209-101e1666416b',
        sub_type: '1099-Comp',
        type: 'account_statement',
      },
    ],
  }),
)

export type AccountDocument = v.InferOutput<typeof AccountDocumentSchema>

export const CustodialAccountTypeSchema = v.pipe(
  v.picklist(['UTMA', 'UGMA']),
  v.description(
    'Represents the type of custodial account based on the state where the beneficiary resides.\nThis value is returned only when the `country_of_tax_residence` is `USA`. For other countries, this property is not included in the response.\n\n**Possible Return Values**\n\n`UTMA` - Indicates that the custodial account is governed by the Uniform Transfers to Minors Act.\n`UGMA` - Indicates that the custodial account is governed by the Uniform Gifts to Minors Act.',
  ),
)

export type CustodialAccountType = v.InferOutput<typeof CustodialAccountTypeSchema>

export const KYCResultTypeSchema = v.pipe(
  v.string(),
  v.description(
    'A KYC reason identifier used as a property name in `KYCResultTypeSet`. The set is extensible, so integrations must tolerate and preserve unrecognized values.',
  ),
  v.metadata({ examples: ['IDENTITY_VERIFICATION', 'compromised_document'] }),
)

export type KYCResultType = v.InferOutput<typeof KYCResultTypeSchema>

export const KYCResultTypeSetSchema = v.pipe(
  v.nullable(v.record(v.string(), v.object({}))),
  v.description(
    'A nullable set of KYC reason identifiers represented as property names with empty object values. See `KYCResults` for documented identifiers and interpretation guidance.',
  ),
  v.metadata({ examples: [null, {}, { IDENTITY_VERIFICATION: {}, WATCHLIST_HIT: {} }] }),
)

export type KYCResultTypeSet = v.InferOutput<typeof KYCResultTypeSetSchema>

export const KYCResultsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        accept: KYCResultTypeSetSchema,
        additional_information: v.pipe(
          v.string(),
          v.description('Used to display a custom message.'),
        ),
        indeterminate: KYCResultTypeSetSchema,
        reject: KYCResultTypeSetSchema,
        summary: v.pipe(
          v.picklist(['pass', 'fail']),
          v.description(
            'Either `pass` or `fail`. Used to indicate if KYC has completed and passed or not. This field is used for internal purposes only.',
          ),
        ),
      }),
    ),
  ),
  v.description(
    "Holds information about the result of KYC.\n\n`accept`, `indeterminate`, and `reject` are nullable sets represented as objects. Each property name is a KYC reason identifier, and every property value is always an empty object (`{}`) carrying no nested data. For example:\n\n```json\n{\n  \"IDENTITY_VERIFICATION\": {},\n  \"WATCHLIST_HIT\": {}\n}\n```\n\nInterpret each reason together with its enclosing result category and `additional_information`.\n\nDocumented reason identifiers:\n- `IDENTITY_VERIFICATION`: A government-issued identity document is required to verify the account owner's identity.\n- `TAX_IDENTIFICATION`: A tax identification document is required to verify the account owner's tax identification number.\n- `ADDRESS_VERIFICATION`: Additional documentation, such as a government-issued ID or statement, may be required to verify the account owner's residential address.\n- `DATE_OF_BIRTH`: A government-issued identity document is required to verify the account owner's date of birth.\n- `SELFIE_VERIFICATION`: A live selfie of the account owner is required to verify identity.\n- `PEP`: The account owner disclosed politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP`: The account owner disclosed that an immediate family member is politically exposed, and additional information may be required.\n- `CONTROL_PERSON`: Additional company information may be required because the account owner disclosed a control position.\n- `AFFILIATED`: Additional firm information may be required because the account owner disclosed an affiliation with FINRA or an exchange.\n- `VISA_TYPE_OTHER`: The account owner's visa type and expiration date may be required because the submitted visa type was \"other.\"\n- `W8BEN_CORRECTION`: A new W-8BEN with corrected identifying information is required.\n- `COUNTRY_NOT_SUPPORTED`: The account owner's country of tax residence or legal residence is not supported for this account.\n- `WATCHLIST_HIT`: Watchlist screening returned a result that requires further review; no action is needed from the account owner unless separately requested.\n- `OTHER`: See `additional_information` for a custom message describing what is required from the account owner.\n- `OTHER_PARTNER`: See `additional_information` for a custom message intended for the Broker API partner.\n- `CITIZENSHIP_COUNTRY_NOT_SUPPORTED`: The account owner's country of citizenship is not supported for this account.\n- `DIFFERING_COUNTRY`: A submitted identity document was issued by a country different from the account owner's country of tax residence.\n- `WL_PEP_SCREENING`: Watchlist screening returned a result related to possible political exposure.\n- `WL_LEGAL_REGULATORY_WARNING`: Watchlist screening returned a legal or regulatory warning result.\n- `UNDER_MINIMUM_AGE`: The account owner does not meet the minimum age requirement for this account.\n- `PEP_FOREIGN`: The account owner disclosed foreign politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP_FOREIGN`: The account owner disclosed that an immediate family member has foreign politically exposed person status, and additional information may be required.\n- `DISCRETIONARY`: The account is designated for discretionary trading by a registered investment adviser and requires review.\n- `HIO`: Additional information and a declaration form may be required because the account owner disclosed being the head of an international organization.\n- `INTERNAL_CHECK`: A non-specific account-opening check contributed to the KYC outcome; no more specific reason is available.\n- `compromised_document`: The identity document check indicated that the document may be compromised.\n- `data_comparison`: Data extracted from the identity document did not pass comparison checks and requires review.\n- `image_integrity`: A document or selfie image did not pass image-integrity checks and requires review.\n\nThe set of reason identifiers is extensible, so integrations must tolerate and preserve unrecognized values.\n",
  ),
)

export type KYCResults = v.InferOutput<typeof KYCResultsSchema>

export const AccountExtendedSchema = v.pipe(
  v.object({
    account_name: v.optional(v.string()),
    account_number: v.nullable(v.string()),
    account_sub_type: v.optional(AccountSubTypeSchema),
    account_type: AccountTypeSchema,
    agreements: v.optional(v.array(AgreementSchema)),
    allow_instant_ach: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Determines whether the account is enabled for Instant ACH by the partner.'),
      ),
    ),
    beneficiaries: v.optional(v.array(BeneficiarySchema)),
    cash_interest: v.optional(AccountCashInterestResponseSchema),
    contact: v.optional(ContactSchema),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    crypto_status: v.optional(AccountStatusSchema),
    currency: CurrencySchema,
    custodial_account_type: v.optional(CustodialAccountTypeSchema),
    disclosures: v.optional(DisclosuresSchema),
    documents: v.optional(
      v.pipe(
        v.array(OwnerDocumentSchema),
        v.description('The documents associated with the primary owner of the account'),
      ),
    ),
    drip: v.optional(AccountDRIPResponseSchema),
    enabled_assets: v.optional(v.array(EnabledAssetClassSchema)),
    fpsl: v.optional(AccountFPSLResponseSchema),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    identity: v.optional(IdentitySchema),
    instant_ach_blocked: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
        ),
      ),
    ),
    investment_objective: v.optional(
      v.pipe(
        v.picklist([
          'generate_income',
          'preserve_wealth',
          'market_speculation',
          'growth',
          'balance_preserve_wealth_with_growth',
        ]),
        v.description(
          "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
        ),
      ),
    ),
    investment_time_horizon: v.optional(
      v.pipe(
        v.picklist([
          'less_than_1_year',
          '1_to_2_years',
          '3_to_5_years',
          '6_to_10_years',
          'more_than_10_years',
        ]),
        v.description(
          'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
        ),
      ),
    ),
    kyc_results: v.optional(KYCResultsSchema),
    last_equity: v.string(),
    liquidity_needs: v.optional(
      v.pipe(
        v.picklist(['very_important', 'important', 'somewhat_important', 'does_not_matter']),
        v.description(
          "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
        ),
      ),
    ),
    minor_identity: v.optional(CustodialAccountMinorIdentitySchema),
    primary_account_holder_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description("UUID of the account's primary holder when available; otherwise `null`."),
      ),
    ),
    risk_tolerance: v.optional(
      v.pipe(
        v.picklist(['conservative', 'moderate', 'significant_risk']),
        v.description(
          "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
        ),
      ),
    ),
    status: AccountStatusSchema,
    trading_configurations: v.optional(AccountConfigurationsSchema),
    trusted_contact: v.optional(TrustedContactSchema),
    usd: v.optional(
      v.pipe(
        v.partial(
          v.object({ last_equity: v.pipe(v.string(), v.metadata({ examples: ['123.45'] })) }),
        ),
        v.description('values in USD. This is returned for LCT (non-USD) accounts only.'),
      ),
    ),
  }),
  v.description(
    'Represents an account with all data available. If your api response is missing some of these fields, there is a good chance you are using a route that returns `Account` instances instead of these.',
  ),
  v.metadata({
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
  }),
)

export type AccountExtended = v.InferOutput<typeof AccountExtendedSchema>

export const AccountFPSLEventSchema = v.pipe(
  v.partial(
    v.object({
      US: v.partial(
        v.object({
          status_from: v.pipe(
            v.string(),
            v.description('The FPSL program status of the account before the change'),
          ),
          status_to: v.pipe(
            v.string(),
            v.description('The FPSL program status of the account after the change'),
          ),
          tier_from: v.pipe(v.string(), v.description('The tier id before the change')),
          tier_to: v.pipe(v.string(), v.description('The tier id after the change')),
        }),
      ),
    }),
  ),
  v.description(
    "This property is included when the account's FPSL information had changed due to an enrollment, tier change, or unenrollment.\nThe from and to status or tier id will be included in the event, depending on the change.\n",
  ),
)

export type AccountFPSLEvent = v.InferOutput<typeof AccountFPSLEventSchema>

export const AccountFPSLPatchSchema = v.pipe(
  v.partial(v.object({ US: AccountFPSLItemSchema })),
  v.description(
    "The account's Fully Paid Securities Lending (FPSL) configuration.\nUse this property to change the account's configuration for the FPSL program.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nTo change the tier, specify the new tier_id. The status should not be specified on tier changes.\nTo unenroll, set the status to INACTIVE.\nTo re-enroll the account, set the status to ACTIVE. You can also specify the tier_id in case you want to change it.\nCurrently only US market is supported.\n",
  ),
)

export type AccountFPSLPatch = v.InferOutput<typeof AccountFPSLPatchSchema>

export const AccountLimitSchema = v.object({
  account_no: v.string(),
  amount_available: v.string(),
  amount_in_use: v.string(),
  amount_limit: v.string(),
})

export type AccountLimit = v.InferOutput<typeof AccountLimitSchema>

export const RestrictToLiquidationReasonsSchema = v.pipe(
  v.partial(
    v.object({
      ach_return: v.pipe(
        v.boolean(),
        v.description('Set when an incoming ACH transfer gets rejected'),
      ),
      position_to_equity_ratio: v.pipe(
        v.boolean(),
        v.description('Set when the position to equity ration exceeds the maximum limit'),
      ),
      unspecified: v.pipe(v.boolean(), v.description('Default value for unknown reason')),
    }),
  ),
  v.description('Reasons why the liquidation only flag was set'),
)

export type RestrictToLiquidationReasons = v.InferOutput<typeof RestrictToLiquidationReasonsSchema>

export const AdminConfigurationsEventSchema = v.pipe(
  v.partial(
    v.object({
      acct_daily_transfer_limit: v.pipe(
        v.partial(
          v.object({
            from: v.pipe(v.string(), v.description('Old value of the daily transfer limit')),
            to: v.pipe(v.string(), v.description('New value of the daily transfer limit')),
          }),
        ),
        v.description('The correspondent level daily transfer limit override was changed'),
      ),
      allow_instant_ach: v.pipe(
        v.boolean(),
        v.description('If true, the account is allowed to perform instant ACH'),
      ),
      disable_algodash_access: v.pipe(
        v.boolean(),
        v.description('If true, the account is allowed to access algo dash'),
      ),
      disable_api_key: v.pipe(
        v.boolean(),
        v.description("If true, the account's API key will be disabled"),
      ),
      disable_crypto: v.pipe(
        v.boolean(),
        v.description('If true, the account is not allowed to trade cryptos'),
      ),
      disable_day_trading: v.pipe(
        v.boolean(),
        v.description(
          'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
        ),
      ),
      disable_fractional: v.pipe(
        v.boolean(),
        v.description('If true, the account cannot create orders for fractional share positions'),
      ),
      disable_shorting: v.pipe(
        v.boolean(),
        v.description('If true the account is not allowed to create short position orders'),
      ),
      incoming_transfers_blocked: v.pipe(
        v.boolean(),
        v.description('If true, incoming transfers to this account are rejected'),
      ),
      max_margin_multiplier: v.pipe(
        v.partial(
          v.object({
            from: v.pipe(v.string(), v.description('Old value of margin multiplier')),
            to: v.pipe(v.string(), v.description('New value of margin multiplier')),
          }),
        ),
        v.description('Max margin multiplier was changed by admin to this value'),
      ),
      max_options_trading_level: v.pipe(
        v.partial(
          v.object({
            from: v.pipe(v.string(), v.description('Old value of max options trading level')),
            to: v.pipe(v.string(), v.description('New value of max options trading level')),
          }),
        ),
        v.description(
          'Max options trading level was changed by admin to this value. It can be 0, 1, 2, or 3.',
        ),
      ),
      outgoing_transfers_blocked: v.pipe(
        v.boolean(),
        v.description('If true, outgoing transfers from this account are rejected'),
      ),
      restrict_to_liquidation_reasons: RestrictToLiquidationReasonsSchema,
    }),
  ),
  v.description(
    'Represents a change to admin configurations, as broadcast over the **events** streaming API. Only fields whose value changed are included; unrelated update events will not include a flag that did not change.\n\nDepending on the type of the Admin Configuration, the sent event will behave differently. For bool flags we are only sending the new value.\n\nFor example, the following payload means that the disable_shorting flag was set to true:\n\n```\n{\n  "disable_shorting": true\n}\n```\n\nFor other data types, we are embedding the old and new values into the payload. For example changing the max_margin_multiplier from 4 to 1 will yield this payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": 4,\n    "to": 1\n  }\n}\n```\n\nIntroducing an override value from the default will yield a null value as `from`. For example restricting the max_margin_multiplier to 1 from default will yield the following payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": null,\n    "to": 1\n  }\n}\n```',
  ),
)

export type AdminConfigurationsEvent = v.InferOutput<typeof AdminConfigurationsEventSchema>

export const OptionsApprovalEventSchema = v.pipe(
  v.partial(
    v.object({
      approved_level_from: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The approved options level before the change'),
      ),
      approved_level_to: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The approved options level after the change'),
      ),
    }),
  ),
  v.description("This property is included when the account's approved options level changes.\n"),
)

export type OptionsApprovalEvent = v.InferOutput<typeof OptionsApprovalEventSchema>

export const AccountStatusEventSchema = v.pipe(
  v.object({
    account_blocked: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true the account was blocked, if false, the account got unblocked'),
      ),
    ),
    account_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The unique identifier of the account that was changed'),
    ),
    account_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The account number of the account that was changed'),
      ),
    ),
    admin_configurations: v.optional(AdminConfigurationsEventSchema),
    at: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('timestamp of event')),
    cash_interest: v.optional(AccountCashInterestEventSchema),
    crypto_status_from: v.optional(
      v.pipe(v.string(), v.description('account crypto_status changed from')),
    ),
    crypto_status_to: v.optional(
      v.pipe(v.string(), v.description('account crypto_status changed to')),
    ),
    event_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
        ),
      ),
    ),
    event_ulid: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('lexically sortable, monotonically increasing character array'),
    ),
    fpsl: v.optional(AccountFPSLEventSchema),
    kyc_results: v.optional(KYCResultsSchema),
    options: v.optional(OptionsApprovalEventSchema),
    reason: v.optional(
      v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ deprecated: true })),
    ),
    status_from: v.optional(
      v.pipe(
        v.string(),
        v.description('The account status before the change'),
        v.metadata({ examples: ['APPROVED'] }),
      ),
    ),
    status_to: v.optional(
      v.pipe(
        v.string(),
        v.description('The account status after the change'),
        v.metadata({ examples: ['ACTIVE'] }),
      ),
    ),
    trading_blocked: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true the account cannot trade going forward, if false, the ban has been lifted',
        ),
      ),
    ),
  }),
  v.description(
    'Represents a change to certain account properties, sent over the events streaming API.\n',
  ),
  v.metadata({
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
  }),
)

export type AccountStatusEvent = v.InferOutput<typeof AccountStatusEventSchema>

export const USDAccountTradingLimitSchema = v.partial(
  v.object({
    available: v.pipe(
      v.string(),
      v.description('The remaining net buying limit that can be used for trading.'),
    ),
    daily_net_limit: v.pipe(
      v.string(),
      v.description(
        'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
      ),
    ),
    held: v.pipe(
      v.string(),
      v.description('The limit that is currently being held for open orders'),
    ),
    used: v.pipe(
      v.string(),
      v.description(
        'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
      ),
    ),
  }),
)

export type USDAccountTradingLimit = v.InferOutput<typeof USDAccountTradingLimitSchema>

export const AccountTradingLimitSchema = v.partial(
  v.object({
    available: v.pipe(
      v.string(),
      v.description('The remaining net buying limit that can be used for trading.'),
    ),
    daily_net_limit: v.pipe(
      v.string(),
      v.description(
        'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
      ),
    ),
    held: v.pipe(
      v.string(),
      v.description('The limit that is currently being held for open orders'),
    ),
    swap_rate: v.pipe(
      v.string(),
      v.description('The swap rate is applicable for Local Currency Trading (LCT) accounts'),
    ),
    usd: USDAccountTradingLimitSchema,
    used: v.pipe(
      v.string(),
      v.description(
        'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
      ),
    ),
  }),
)

export type AccountTradingLimit = v.InferOutput<typeof AccountTradingLimitSchema>

export const AccountUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      agreements: v.pipe(
        v.array(AgreementSchema),
        v.description(
          'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
        ),
      ),
      allow_instant_ach: v.pipe(
        v.boolean(),
        v.description(
          'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
        ),
      ),
      beneficiaries: v.array(BeneficiarySchema),
      cash_interest: AccountCashInterestPatchSchema,
      contact: ContactSchema,
      disclosures: DisclosuresSchema,
      drip: AccountDRIPRequestSchema,
      enabled_assets: v.pipe(
        v.array(EnabledAssetClassSchema),
        v.description(
          'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
        ),
      ),
      fpsl: AccountFPSLPatchSchema,
      identity: IdentitySchema,
      primary_account_holder_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
        ),
      ),
      trusted_contact: TrustedContactSchema,
    }),
  ),
  v.metadata({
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
  }),
)

export type AccountUpdateRequest = v.InferOutput<typeof AccountUpdateRequestSchema>

export const ActivityTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits `ECJL`, crypto-deposit `JNLC`, and `SWP`.\n\n`TRANS` and `MISC` are filter aliases. They are not returned as `activity_type`.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type `FILL`.\n\n- **FILL**\n  Order Fills (Partial/Full)\n- **ACATC**\n  ACATS IN/OUT (Cash)\n- **ACATS**\n  ACATS IN/OUT (Securities)\n- **ALLOC**\n  Allocation\n- **CFEE**\n  Crypto fee\n- **CGD**\n  Capital Gains Distribution\n- **CIL**\n  Cash in Lieu of Stock\n- **CORR**\n  Correction\n- **CSD**\n  Cash deposit (+), including returned withdrawals\n- **CSR**\n  Cash receipt (-)\n- **CSW**\n  Cash withdrawal (-), including returned deposits\n- **DIV**\n  Dividend\n- **DIVCGL**\n  Dividend (Capital Gains Long Term)\n- **DIVCGS**\n  Dividend (Capital Gains Short Term)\n- **DIVFEE**\n  Dividend fee\n- **DIVFT**\n  Dividend adjusted (Foreign Tax Withheld)\n- **DIVNRA**\n  Dividend Adjusted (NRA Withheld)\n- **DIVROC**\n  Dividend Return of Capital\n- **DIVTW**\n  Dividend adjusted (Tefra Withheld)\n- **DIVTXEX**\n  Dividend (Tax Exempt)\n- **DIVWH**\n  Dividend withholding\n- **DTCS**\n  DTC security settlement\n- **DVF**\n  DVP flip\n- **ECEXP**\n  Event contract expiration\n- **EXTRD**\n  External trade\n- **FEE**\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n- **FIMAT**\n  Fixed income maturity\n- **FXCNV**\n  FX conversion\n- **FXTRD**\n  FX trade\n- **INT**\n  Interest (Credit/Margin)\n- **INTNRA**\n  Interest adjusted (NRA Withheld)\n- **INTTW**\n  Interest adjusted (Tefra Withheld)\n- **INVPNL**\n  Inventory profit and loss\n- **JNL**\n  Journal entry\n- **JNLC**\n  Journal Entry (Cash)\n- **JNLS**\n  Journal Entry (Stock)\n- **MA**\n  Merger/Acquisition\n- **MEM**\n  Memopost\n- **NC**\n  Name change\n- **OPASN**\n   Option Assignment\n- **OPCA**\n  Option Corporate Action\n- **OPCSH**\n   Option cash deliverable for non-standard contracts\n- **OPEXC**\n  Option Exercise\n- **OPEXP**\n  Option Expiration\n- **OPTRD**\n  Option Trade\n- **PTC**\n  Pass Thru Change\n- **PTR**\n  Pass Thru Rebate\n- **REO**\n  Reorganization\n- **REORG**\n  Worthless removal CA\n- **SC**\n  Symbol change\n- **SEG**\n  Segregation\n- **SPIN**\n  Stock Spinoff\n- **SPLIT**\n  Stock Split\n- **SSO**\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n- **SSP**\n  Former stock split code. Current splits use `SPLIT`.\n- **SUB**\n  Subscription\n- **VOF**\n  Voluntary Offering (tender, warrant, rights, or exchange offers)\n- **WH**\n  Withholding\n- **FOPT**\n  Free of Payment Transfers\n- **OCT**\n  On Chain Transactions (blockchain deposits/withdrawals)',
  ),
)

export type ActivityType = v.InferOutput<typeof ActivityTypeSchema>

export const OrderStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['filled'] }),
)

export type OrderStatus = v.InferOutput<typeof OrderStatusSchema>

export const TradeActivitySideSchema = v.pipe(
  v.picklist(['buy', 'sell', 'sell_short']),
  v.description(
    'Side of the fill on a trade activity. Includes `sell_short` when the fill short-sells. Distinct from `OrderSide`, which is only `buy` / `sell` for order requests and responses.',
  ),
  v.metadata({ examples: ['buy'] }),
)

export type TradeActivitySide = v.InferOutput<typeof TradeActivitySideSchema>

export const TradeActivitySchema = v.partial(
  v.object({
    cum_qty: v.pipe(
      v.string(),
      v.description('Valid only for trading activity types. Null for non-trading activities.'),
      v.metadata({ examples: ['0.9723'] }),
    ),
    leaves_qty: v.pipe(
      v.string(),
      v.description('Valid only for trading activity types. Null for non-trading activities.'),
      v.metadata({ examples: ['0.5123'] }),
    ),
    order_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Valid only for trading activity types. Null for non-trading activities.'),
      v.metadata({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
    ),
    order_status: OrderStatusSchema,
    price: v.pipe(
      v.string(),
      v.description('Valid only for trading activity types. Null for non-trading activities.'),
      v.metadata({ examples: ['3.1415'] }),
    ),
    qty: v.pipe(
      v.string(),
      v.description('Valid only for trading activity types. Null for non-trading activities.'),
      v.metadata({ examples: ['0.38921'] }),
    ),
    side: TradeActivitySideSchema,
    symbol: v.pipe(
      v.string(),
      v.description('Valid only for trading activity types. Null for non-trading activities.'),
      v.metadata({ examples: ['AAPL'] }),
    ),
    transaction_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Valid only for trading activity types. Null for non-trading activities.'),
      v.metadata({ examples: ['2021-05-10T14:01:04.650275Z'] }),
    ),
    type: v.pipe(
      v.picklist(['fill', 'partial_fill']),
      v.description('Valid only for trading activity types. Null for non-trading activities.'),
      v.metadata({ examples: ['fill'] }),
    ),
  }),
)

export type TradeActivity = v.InferOutput<typeof TradeActivitySchema>

export const ActivitySubTypeSchema = v.pipe(
  v.string(),
  v.description(
    'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types:\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (one cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
  ),
)

export type ActivitySubType = v.InferOutput<typeof ActivitySubTypeSchema>

export const NonTradeActivitySchema = v.partial(
  v.object({
    activity_sub_type: ActivitySubTypeSchema,
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Valid only for non-trading activity types. Null for trading activities.'),
      v.metadata({ examples: ['2021-05-10T14:01:04.650275Z'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('Currency denomination of the activity. USD by default.'),
    ),
    cusip: v.pipe(
      v.string(),
      v.description('Valid only for non-trading activity types. Null for trading activities.'),
      v.metadata({ examples: ['037833100'] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Valid only for non-trading activity types. Null for trading activities.'),
      v.metadata({ examples: ['2021-05-21'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Valid only for non-trading activity types. Null for trading activities.'),
      v.metadata({ examples: ['Example description'] }),
    ),
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID used to link activities who share a sibling relationship'),
      v.metadata({ examples: ['13d96cf3-1cbe-4632-b2f2-86a9df5a3b9d'] }),
    ),
    net_amount: v.pipe(
      v.string(),
      v.description('Valid only for non-trading activity types. Null for trading activities.'),
      v.metadata({ examples: ['1234'] }),
    ),
    per_share_amount: v.pipe(
      v.string(),
      v.description('Valid only for non-trading activity types. Null for trading activities.'),
      v.metadata({ examples: ['0.38921'] }),
    ),
    qty: v.pipe(
      v.string(),
      v.description('Valid only for non-trading activity types. Null for trading activities.'),
      v.metadata({ examples: ['0.38921'] }),
    ),
    status: v.pipe(
      v.picklist(['executed', 'correct', 'canceled']),
      v.description('Valid only for non-trading activity types. Null for trading activities.'),
      v.metadata({ examples: ['executed'] }),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('Valid only for non-trading activity types. Null for trading activities.'),
      v.metadata({ examples: ['AAPL'] }),
    ),
    transfer_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The transfer ID of the associated deposit or withdrawal. Populated for `OCT` (On Chain Transactions) activities.',
      ),
      v.metadata({ examples: ['bacddbc5-1a45-4a54-8f6d-c3f2f9d2e2a1'] }),
    ),
  }),
)

export type NonTradeActivity = v.InferOutput<typeof NonTradeActivitySchema>

export const ActivitySchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] }),
        ),
        activity_type: ActivityTypeSchema,
        id: v.pipe(
          v.string(),
          v.metadata({ examples: ['20220208125959696::88b5f678-fef5-447b-af15-f21e367e6d8c'] }),
        ),
      }),
    ),
    v.union([TradeActivitySchema, NonTradeActivitySchema]),
  ]),
  v.description('Base for activity types'),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const ActivityEventV2AssetSchema = v.pipe(
  v.partial(
    v.object({
      cusip: v.pipe(
        v.string(),
        v.description('CUSIP. Only present for US assets when permitted by licensing.'),
        v.metadata({ examples: ['037833100'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
        ),
        v.metadata({ examples: ['790f3f26-4e7c-4f46-93f4-0425a28873da'] }),
      ),
      isin: v.pipe(
        v.string(),
        v.description(
          'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
        ),
        v.metadata({ examples: ['US0378331005'] }),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('Symbol. For options, the contract symbol.'),
        v.metadata({ examples: ['AAPL'] }),
      ),
    }),
  ),
  v.description(
    'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
  ),
  v.metadata({
    examples: [
      { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
      { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
    ],
  }),
)

export type ActivityEventV2Asset = v.InferOutput<typeof ActivityEventV2AssetSchema>

export const ActivityEventV2CommonFieldsSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account UUID'),
    ),
    activity_subtype: v.optional(
      v.pipe(v.string(), v.description('Sub category for activity type, if any')),
    ),
    activity_type: v.pipe(
      v.string(),
      v.description(
        'The type of the activity, which can be trade or any of the non trade activities',
      ),
    ),
    asset: v.optional(ActivityEventV2AssetSchema),
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Timestamp of event'),
    ),
    currency: v.pipe(v.string(), v.description('Currency code in ISO format')),
    event_id: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('Lexically sortable, monotonically increasing character string'),
    ),
    executed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Execution time for the activity event'),
    ),
    net_amount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The net amount of money (positive or negative) associated with the activity',
        ),
      ),
    ),
    previous_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
        ),
      ),
    ),
    price: v.optional(
      v.pipe(v.string(), v.description('The price of the security involved with the activity')),
    ),
    qty: v.optional(
      v.pipe(v.string(), v.description('The quantity of the security involved with the activity')),
    ),
    ref_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
      ),
    ),
    settle_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Date when the activity settled'),
    ),
    status: v.pipe(v.string(), v.description('Status of the activity')),
    swap_fee_bps: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
        ),
      ),
    ),
    swap_rate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
        ),
      ),
    ),
  }),
  v.description('Represents the common fields for all Activity V2 Events'),
)

export type ActivityEventV2CommonFields = v.InferOutput<typeof ActivityEventV2CommonFieldsSchema>

export const ActivityV2DetailTRDSchema = v.pipe(
  v.object({
    asset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Asset ID (For options this represents the option contract ID)'),
    ),
    client_order_id: v.optional(
      v.pipe(v.string(), v.description('Order ID provided by the customer')),
    ),
    commission: v.optional(
      v.pipe(v.string(), v.description('Commission to collect from the account holder')),
    ),
    cum_qty: v.pipe(v.string(), v.description('Total filled quantity on the order')),
    cusip: v.optional(
      v.pipe(v.string(), v.description('CUSIP of the security involved with the activity')),
    ),
    execution_type: v.pipe(
      v.picklist(['fill', 'partial_fill', 'trade_correct', 'trade_bust']),
      v.description('The execution type'),
    ),
    leaves_qty: v.pipe(
      v.string(),
      v.description('Unfilled quantity on the order, when order is filled value could be 0'),
    ),
    order_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Order ID generated by Alpaca'),
    ),
    order_status: v.pipe(v.string(), v.description('Identifies the current status of the order')),
    settlement_currency: v.optional(
      v.pipe(
        v.string(),
        v.description('Settlement currency of the order. Omitted when the order has none.'),
      ),
    ),
    side: v.pipe(
      v.picklist(['buy', 'sell']),
      v.description('Represents what side of the transaction an order was on'),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('The symbol of the security involved with the activity'),
    ),
  }),
  v.description('Activity details for a fill or partial_fill event'),
)

export type ActivityV2DetailTRD = v.InferOutput<typeof ActivityV2DetailTRDSchema>

export const CommonCaActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  v.object({
    ca_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique identifier for this corporate action'),
      ),
    ),
    position_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The position_date for this corporate action'),
    ),
    reorg_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The reorg identifier, if present in the source corporate action definition'),
      ),
    ),
  }),
])

export type CommonCaActivityV2 = v.InferOutput<typeof CommonCaActivityV2Schema>

export const DIVSPDActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    v.object({
      cash_payout: v.pipe(v.string(), v.description('Total cash amount paid')),
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      due_bill_off_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('When due bills stop applying for this event'),
        ),
      ),
      due_bill_on_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('When due bills begin to apply for this event'),
        ),
      ),
      entitled_qty: v.pipe(
        v.string(),
        v.description('Quantity of shares entitled to receive cash in lieu'),
      ),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      foreign: v.pipe(
        v.picklist(['true', 'false']),
        v.description(
          'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        ),
        v.metadata({ examples: ['false'] }),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
      ),
      payable_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The payable_date for this corporate action'),
        ),
      ),
      rate: v.pipe(v.string(), v.description('Cash payout per share')),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      special: v.pipe(
        v.picklist(['true', 'false']),
        v.description(
          'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
        ),
        v.metadata({ examples: ['false'] }),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Substitute payment in lieu of dividend'),
)

export type DIVSPDActivityV2 = v.InferOutput<typeof DIVSPDActivityV2Schema>

export const CommonCDIVActivityV2Schema = v.object({
  cusip: v.pipe(v.string(), v.description('The CUSIP of the security involved with the activity')),
  due_bill_off_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('When due bills stop applying for this event'),
    ),
  ),
  due_bill_on_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('When due bills begin to apply for this event'),
    ),
  ),
  ex_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The ex_date for this corporate action'),
    ),
  ),
  foreign: v.pipe(
    v.picklist(['true', 'false']),
    v.description(
      'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    ),
    v.metadata({ examples: ['false'] }),
  ),
  isin: v.optional(
    v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
  ),
  payable_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The payable_date for this corporate action'),
    ),
  ),
  rate: v.pipe(v.string(), v.description('Dividend rate per share')),
  record_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The record_date for this corporate action'),
    ),
  ),
  special: v.pipe(
    v.picklist(['true', 'false']),
    v.description(
      'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    ),
    v.metadata({ examples: ['false'] }),
  ),
  symbol: v.pipe(
    v.string(),
    v.description('The symbol of the security involved with the activity'),
  ),
})

export type CommonCDIVActivityV2 = v.InferOutput<typeof CommonCDIVActivityV2Schema>

export const CDIVActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonCDIVActivityV2Schema,
    v.object({
      cash_payout: v.pipe(v.string(), v.description('Total cash amount paid')),
      entitled_qty: v.pipe(
        v.string(),
        v.description('Quantity of shares entitled to receive the dividend or return of capital'),
      ),
    }),
  ]),
  v.description(
    'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
  ),
)

export type CDIVActivityV2 = v.InferOutput<typeof CDIVActivityV2Schema>

export const CommonSDIVActivityV2Schema = v.object({
  cusip: v.pipe(v.string(), v.description('The CUSIP of the security involved with the activity')),
  ex_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The ex_date for this corporate action'),
    ),
  ),
  isin: v.optional(
    v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
  ),
  payable_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The payable_date for this corporate action'),
    ),
  ),
  rate: v.pipe(v.string(), v.description('Dividend rate per share')),
  record_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The record_date for this corporate action'),
    ),
  ),
  symbol: v.pipe(
    v.string(),
    v.description('The symbol of the security involved with the activity'),
  ),
})

export type CommonSDIVActivityV2 = v.InferOutput<typeof CommonSDIVActivityV2Schema>

export const SDIVActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonSDIVActivityV2Schema,
    v.object({
      entitled_qty: v.pipe(
        v.string(),
        v.description('Quantity of shares entitled to receive the dividend'),
      ),
      new_qty: v.pipe(v.string(), v.description('The total number of shares after the dividend')),
      paid_qty: v.pipe(v.string(), v.description('The paid quantity')),
    }),
  ]),
  v.description('Stock dividend'),
)

export type SDIVActivityV2 = v.InferOutput<typeof SDIVActivityV2Schema>

export const CGDActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    v.object({
      cash_payout: v.pipe(v.string(), v.description('Cash amount paid for this leg')),
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      entitled_qty: v.pipe(
        v.string(),
        v.description('Quantity of shares entitled to receive the capital gains distribution'),
      ),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
      ),
      long_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Long-term capital gains distribution rate per share, when applicable'),
        ),
      ),
      payable_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The payable_date for this corporate action'),
        ),
      ),
      rate: v.pipe(
        v.string(),
        v.description('Distribution rate per share for this leg (LTCG or STCG)'),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      short_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Short-term capital gains distribution rate per share, when applicable'),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description(
    "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  ),
)

export type CGDActivityV2 = v.InferOutput<typeof CGDActivityV2Schema>

export const CommonSplitActivityV2Schema = v.object({
  new_cusip: v.pipe(v.string(), v.description('CUSIP of the new security after the split')),
  new_isin: v.optional(
    v.pipe(v.string(), v.description('ISIN of the new security after the split')),
  ),
  new_rate: v.pipe(v.string(), v.description('Ratio of new shares received')),
  old_cusip: v.pipe(v.string(), v.description('CUSIP of the old security before the split')),
  old_isin: v.optional(
    v.pipe(v.string(), v.description('ISIN of the old security before the split')),
  ),
  old_rate: v.pipe(v.string(), v.description('Ratio of old shares exchanged')),
  payable_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The payable_date for this corporate action'),
    ),
  ),
})

export type CommonSplitActivityV2 = v.InferOutput<typeof CommonSplitActivityV2Schema>

export const CommonSplitStockActivityV2Schema = v.intersect([
  CommonCaActivityV2Schema,
  CommonSplitActivityV2Schema,
  v.object({
    new_qty: v.pipe(v.string(), v.description('The new quantity after the split')),
    old_qty: v.pipe(v.string(), v.description('The old quantity before the split')),
  }),
])

export type CommonSplitStockActivityV2 = v.InferOutput<typeof CommonSplitStockActivityV2Schema>

export const ForwardSplitActivityV2Schema = v.pipe(
  v.intersect([
    CommonSplitStockActivityV2Schema,
    v.object({
      due_bill_redemption_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('When due bills related to the split are redeemed'),
        ),
      ),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      symbol: v.pipe(v.string(), v.description('The symbol of the security being split')),
    }),
  ]),
  v.description('Forward stock split'),
)

export type ForwardSplitActivityV2 = v.InferOutput<typeof ForwardSplitActivityV2Schema>

export const ReverseSplitActivityV2Schema = v.pipe(
  v.intersect([
    CommonSplitStockActivityV2Schema,
    v.object({
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      new_symbol: v.optional(
        v.pipe(v.string(), v.description('Symbol of the new security after the split')),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Reverse stock split'),
)

export type ReverseSplitActivityV2 = v.InferOutput<typeof ReverseSplitActivityV2Schema>

export const UnitSplitActivityV2Schema = v.pipe(
  v.intersect([
    CommonSplitStockActivityV2Schema,
    v.object({
      alternate_cusip: v.pipe(
        v.string(),
        v.description('CUSIP for the alternate security after the split'),
      ),
      alternate_isin: v.optional(
        v.pipe(v.string(), v.description('ISIN for the alternate security after the split')),
      ),
      alternate_qty: v.pipe(v.string(), v.description('Quantity of alternate shares received')),
      alternate_rate: v.pipe(v.string(), v.description('Ratio of alternate shares received')),
      alternate_symbol: v.pipe(
        v.string(),
        v.description('Symbol for the alternate security after the split'),
      ),
      effective_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('When the unit split becomes effective'),
      ),
      new_symbol: v.pipe(v.string(), v.description('Symbol of the new security after the split')),
      old_symbol: v.pipe(v.string(), v.description('Symbol of the old security before the split')),
    }),
  ]),
  v.description('Unit split'),
)

export type UnitSplitActivityV2 = v.InferOutput<typeof UnitSplitActivityV2Schema>

export const CommonSpinoffActivityV2Schema = v.object({
  due_bill_redemption_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('When due bills related to the spinoff are redeemed'),
    ),
  ),
  ex_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The ex_date for this corporate action'),
    ),
  ),
  new_cusip: v.pipe(v.string(), v.description('CUSIP of the new security')),
  new_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the new security'))),
  new_price: v.pipe(v.string(), v.description('Market price of new shares after the spinoff')),
  new_rate: v.pipe(v.string(), v.description('Ratio of new shares received')),
  new_symbol: v.pipe(v.string(), v.description('Symbol of the new security')),
  payable_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The payable_date for this corporate action'),
    ),
  ),
  record_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The record_date for this corporate action'),
    ),
  ),
  source_cusip: v.pipe(v.string(), v.description('CUSIP of the parent security')),
  source_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the parent security'))),
  source_price: v.pipe(
    v.string(),
    v.description('Market price of parent shares before the spinoff'),
  ),
  source_rate: v.pipe(v.string(), v.description('Ratio of parent shares')),
  source_symbol: v.pipe(v.string(), v.description('Symbol of the parent security')),
})

export type CommonSpinoffActivityV2 = v.InferOutput<typeof CommonSpinoffActivityV2Schema>

export const SpinoffActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonSpinoffActivityV2Schema,
    v.object({
      new_qty: v.pipe(v.string(), v.description('The new quantity')),
      source_qty: v.pipe(v.string(), v.description('The source quantity')),
    }),
  ]),
  v.description('Spinoff'),
)

export type SpinoffActivityV2 = v.InferOutput<typeof SpinoffActivityV2Schema>

export const CommonMAActivityV2Schema = v.object({
  acquiree_cusip: v.pipe(v.string(), v.description('CUSIP of the acquiree')),
  acquiree_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the acquiree'))),
  acquiree_rate: v.optional(v.pipe(v.string(), v.description('Rate of the acquiree'))),
  acquiree_symbol: v.pipe(v.string(), v.description('Symbol of the acquiree')),
  acquirer_cusip: v.optional(v.pipe(v.string(), v.description('CUSIP of the acquirer'))),
  acquirer_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the acquirer'))),
  acquirer_rate: v.optional(v.pipe(v.string(), v.description('Rate of the acquirer'))),
  acquirer_symbol: v.optional(v.pipe(v.string(), v.description('Symbol of the acquirer'))),
  effective_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.minCodePoints(1),
    ),
    v.description('When the merger/acquisition becomes effective'),
  ),
  payable_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.minCodePoints(1),
    ),
    v.description('The payable date'),
  ),
})

export type CommonMAActivityV2 = v.InferOutput<typeof CommonMAActivityV2Schema>

export const MAActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonMAActivityV2Schema,
    v.object({
      acquiree_qty: v.pipe(v.string(), v.description('Quantity of the acquiree')),
      acquirer_qty: v.optional(v.pipe(v.string(), v.description('Quantity of the acquirer'))),
      cash_payout: v.optional(v.pipe(v.string(), v.description('The cash payout'))),
      cash_rate: v.optional(v.pipe(v.string(), v.description('The cash rate'))),
    }),
  ]),
  v.description('Merger and acquisition'),
)

export type MAActivityV2 = v.InferOutput<typeof MAActivityV2Schema>

export const CommonNCActivityV2Schema = v.object({
  new_cusip: v.pipe(v.string(), v.description('New CUSIP for the name change')),
  new_symbol: v.pipe(v.string(), v.description('New symbol for the name change')),
  old_cusip: v.pipe(v.string(), v.description('Old CUSIP for the name change')),
  old_symbol: v.pipe(v.string(), v.description('Old symbol for the name change')),
})

export type CommonNCActivityV2 = v.InferOutput<typeof CommonNCActivityV2Schema>

export const NCActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    CommonNCActivityV2Schema,
    v.object({ position_qty: v.pipe(v.string(), v.description('The position quantity')) }),
  ]),
  v.description('Name change'),
)

export type NCActivityV2 = v.InferOutput<typeof NCActivityV2Schema>

export const FixedIncomeRedemptionActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      ca_id: v.pipe(v.string(), v.description('The unique identifier for this corporate action')),
      cash_payout: v.pipe(v.string(), v.description('The cash payout')),
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      payment_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('The payment date'),
      ),
      qty: v.pipe(v.string(), v.description('Quantity for the redemption')),
    }),
  ]),
  v.description('Redemption'),
)

export type FixedIncomeRedemptionActivityV2 = v.InferOutput<
  typeof FixedIncomeRedemptionActivityV2Schema
>

export const FixedIncomeInterestTypeSchema = v.pipe(
  v.picklist(['coupon', 'accrued']),
  v.description('Distinguishes coupon payments from accrued interest on INT/FI activities.'),
  v.metadata({ examples: ['accrued'] }),
)

export type FixedIncomeInterestType = v.InferOutput<typeof FixedIncomeInterestTypeSchema>

export const CommonFixedIncomeInterestActivityV2Schema = v.pipe(
  v.object({
    accrued_interest_rate: v.optional(
      v.pipe(
        v.string(),
        v.description('Accrued interest rate (present for accrued-interest-on-call variants)'),
      ),
    ),
    cash_payout: v.pipe(v.string(), v.description('The cash payout for this interest activity')),
    cusip: v.pipe(
      v.string(),
      v.description('The CUSIP of the security involved with the activity'),
    ),
    entitled_qty: v.pipe(
      v.string(),
      v.description('The entitled quantity (principal / face amount)'),
      v.metadata({ examples: ['1000'] }),
    ),
    interest_type: FixedIncomeInterestTypeSchema,
    isin: v.optional(
      v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
    ),
    order_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
        ),
        v.metadata({ examples: ['257bf308-a6b7-4777-8cf6-00dc441dc4d3'] }),
      ),
    ),
    parent_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
        ),
        v.metadata({ examples: ['46aecae1-4629-4bcf-b441-0d8c847a1787'] }),
      ),
    ),
    payment_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The payment date'),
      ),
    ),
    price: v.optional(
      v.pipe(v.string(), v.description('Call price used for accrued-interest-on-call variants')),
    ),
    rate: v.optional(
      v.pipe(v.string(), v.description('Coupon rate amount (present for regular coupon payments)')),
    ),
    record_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The record date'),
      ),
    ),
  }),
  v.description(
    'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
  ),
)

export type CommonFixedIncomeInterestActivityV2 = v.InferOutput<
  typeof CommonFixedIncomeInterestActivityV2Schema
>

export const FixedIncomeInterestActivityV2Schema = v.pipe(
  v.intersect([CommonCaActivityV2Schema, CommonFixedIncomeInterestActivityV2Schema]),
  v.description('Fixed income interest (INT/FI)'),
)

export type FixedIncomeInterestActivityV2 = v.InferOutput<
  typeof FixedIncomeInterestActivityV2Schema
>

export const CommonREOActivityV2Schema = v.pipe(
  v.object({
    cash_payout: v.optional(v.pipe(v.string(), v.description('Cash payout amount'))),
    cash_rate: v.optional(v.pipe(v.string(), v.description('Cash rate per share'))),
    cusip: v.optional(v.pipe(v.string(), v.description('CUSIP received on this stock leg'))),
    effective_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Effective date of the reorganization'),
      ),
    ),
    isin: v.optional(v.pipe(v.string(), v.description('ISIN received on this stock leg'))),
    new_rate: v.optional(v.pipe(v.string(), v.description('New ratio for this stock leg'))),
    payable_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Payable date of the reorganization'),
    ),
    qty: v.optional(v.pipe(v.string(), v.description('Quantity received on this stock leg'))),
    removed_qty: v.optional(
      v.pipe(v.string(), v.description('Positive quantity removed from the source position')),
    ),
    source_cusip: v.pipe(v.string(), v.description('CUSIP of the source security')),
    source_isin: v.optional(v.pipe(v.string(), v.description('ISIN of the source security'))),
    source_qty: v.optional(v.pipe(v.string(), v.description('Source position quantity'))),
    source_rate: v.optional(v.pipe(v.string(), v.description('Source ratio for this stock leg'))),
    source_symbol: v.pipe(
      v.string(),
      v.description('Symbol of the source security'),
      v.metadata({ examples: ['CEPT'] }),
    ),
    symbol: v.optional(
      v.pipe(
        v.string(),
        v.description('Symbol received on this stock leg'),
        v.metadata({ examples: ['SECZ'] }),
      ),
    ),
  }),
  v.description(
    'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
  ),
)

export type CommonREOActivityV2 = v.InferOutput<typeof CommonREOActivityV2Schema>

export const REOActivityV2Schema = v.pipe(
  v.intersect([CommonCaActivityV2Schema, CommonREOActivityV2Schema]),
  v.description('Reorganization (REO)'),
)

export type REOActivityV2 = v.InferOutput<typeof REOActivityV2Schema>

export const RightsDistributionActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    v.object({
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      expiration_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The expiration date for the rights distribution'),
        ),
      ),
      new_cusip: v.pipe(v.string(), v.description('The new CUSIP')),
      new_qty: v.pipe(v.string(), v.description('The new quantity')),
      new_symbol: v.pipe(v.string(), v.description('The new symbol')),
      payable_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The payable_date for this corporate action'),
        ),
      ),
      rate: v.pipe(v.string(), v.description('The rate for the rights distribution')),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      source_cusip: v.pipe(v.string(), v.description('The source CUSIP')),
      source_qty: v.pipe(v.string(), v.description('The source quantity')),
      source_symbol: v.pipe(v.string(), v.description('The source symbol')),
    }),
  ]),
  v.description('Rights distribution'),
)

export type RightsDistributionActivityV2 = v.InferOutput<typeof RightsDistributionActivityV2Schema>

export const CommonVOFSubtypeActivityV2Schema = v.object({
  new_cusip: v.optional(v.pipe(v.string(), v.description('CUSIP of the new security'))),
  new_symbol: v.optional(v.pipe(v.string(), v.description('Symbol of the new security'))),
  source_cusip: v.pipe(v.string(), v.description('CUSIP of the parent security')),
  source_symbol: v.pipe(v.string(), v.description('Symbol of the parent security')),
})

export type CommonVOFSubtypeActivityV2 = v.InferOutput<typeof CommonVOFSubtypeActivityV2Schema>

export const RightsSubscriptionElectionActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export type RightsSubscriptionElectionActivityV2 = v.InferOutput<
  typeof RightsSubscriptionElectionActivityV2Schema
>

export const TenderOfferActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export type TenderOfferActivityV2 = v.InferOutput<typeof TenderOfferActivityV2Schema>

export const ExchangeOfferActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export type ExchangeOfferActivityV2 = v.InferOutput<typeof ExchangeOfferActivityV2Schema>

export const WarrantExerciseElectionActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  CommonVOFSubtypeActivityV2Schema,
])

export type WarrantExerciseElectionActivityV2 = v.InferOutput<
  typeof WarrantExerciseElectionActivityV2Schema
>

export const WRMActivityV2Schema = v.pipe(
  v.intersect([
    CommonCaActivityV2Schema,
    v.object({
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
      ),
      removed_qty: v.pipe(v.string(), v.description('The removed quantity')),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Worthless Removal'),
)

export type WRMActivityV2 = v.InferOutput<typeof WRMActivityV2Schema>

export const CommonOPCAActivityV2Schema = v.intersect([
  CommonCaActivityV2Schema,
  v.object({
    new_contract_symbol: v.pipe(v.string(), v.description('The new contract symbol')),
    new_qty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
        ),
      ),
    ),
    old_contract_symbol: v.pipe(v.string(), v.description('The old contract symbol')),
    old_qty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
        ),
      ),
    ),
    qty: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
        ),
      ),
    ),
  }),
])

export type CommonOPCAActivityV2 = v.InferOutput<typeof CommonOPCAActivityV2Schema>

export const OpcaCDIVActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonCDIVActivityV2Schema]),
  v.description('Options corporate action of cash dividend or return of capital'),
)

export type OpcaCDIVActivityV2 = v.InferOutput<typeof OpcaCDIVActivityV2Schema>

export const OpcaSDIVActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonSDIVActivityV2Schema]),
  v.description('Options corporate action of stock dividend'),
)

export type OpcaSDIVActivityV2 = v.InferOutput<typeof OpcaSDIVActivityV2Schema>

export const OpcaMAActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonMAActivityV2Schema]),
  v.description('Options corporate action of Mergers & Acquisitions'),
)

export type OpcaMAActivityV2 = v.InferOutput<typeof OpcaMAActivityV2Schema>

export const OpcaNCActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonNCActivityV2Schema]),
  v.description('Options corporate action of name changes'),
)

export type OpcaNCActivityV2 = v.InferOutput<typeof OpcaNCActivityV2Schema>

export const OpcaSPINActivityV2Schema = v.pipe(
  v.intersect([CommonOPCAActivityV2Schema, CommonSpinoffActivityV2Schema]),
  v.description('Options corporate action of spin-offs'),
)

export type OpcaSPINActivityV2 = v.InferOutput<typeof OpcaSPINActivityV2Schema>

export const OpcaFSPLITActivityV2Schema = v.pipe(
  v.intersect([
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    v.object({
      due_bill_redemption_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('When due bills related to the split are redeemed'),
        ),
      ),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Options corporate action of forward-splits'),
)

export type OpcaFSPLITActivityV2 = v.InferOutput<typeof OpcaFSPLITActivityV2Schema>

export const OpcaRSPLITActivityV2Schema = v.pipe(
  v.intersect([
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    v.object({
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for this corporate action'),
        ),
      ),
      new_symbol: v.optional(
        v.pipe(v.string(), v.description('Symbol of the new security after the split')),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for this corporate action'),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Options corporate action of reverse-splits'),
)

export type OpcaRSPLITActivityV2 = v.InferOutput<typeof OpcaRSPLITActivityV2Schema>

export const OpcaUSPLITActivityV2Schema = v.pipe(
  v.intersect([
    CommonOPCAActivityV2Schema,
    CommonSplitActivityV2Schema,
    v.object({
      alternate_cusip: v.pipe(
        v.string(),
        v.description('CUSIP for the alternate security after the split'),
      ),
      alternate_rate: v.pipe(v.string(), v.description('Ratio of alternate shares received')),
      alternate_symbol: v.pipe(
        v.string(),
        v.description('Symbol for the alternate security after the split'),
      ),
      effective_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('When the unit split becomes effective'),
      ),
      new_symbol: v.pipe(
        v.string(),
        v.description('Symbol of the new security after the unit split'),
      ),
      old_symbol: v.pipe(
        v.string(),
        v.description('The old symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Options corporate action of unit-splits'),
)

export type OpcaUSPLITActivityV2 = v.InferOutput<typeof OpcaUSPLITActivityV2Schema>

export const OpcaCGDActivityV2Schema = v.pipe(
  v.intersect([
    CommonOPCAActivityV2Schema,
    v.object({
      cusip: v.pipe(v.string(), v.description('The CUSIP of the underlying security')),
      ex_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The ex_date for the underlying capital gains distribution'),
        ),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the underlying security, when applicable')),
      ),
      long_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Long-term capital gains distribution rate per share, when applicable'),
        ),
      ),
      payable_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The payable_date for the underlying capital gains distribution'),
        ),
      ),
      rate: v.pipe(
        v.string(),
        v.description(
          'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
        ),
      ),
      record_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.minCodePoints(1),
          ),
          v.description('The record_date for the underlying capital gains distribution'),
        ),
      ),
      short_term_rate: v.optional(
        v.pipe(
          v.string(),
          v.description('Short-term capital gains distribution rate per share, when applicable'),
        ),
      ),
      symbol: v.pipe(v.string(), v.description('The symbol of the underlying security')),
    }),
  ]),
  v.description(
    'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  ),
)

export type OpcaCGDActivityV2 = v.InferOutput<typeof OpcaCGDActivityV2Schema>

export const CommonOptionsActivityV2Schema = v.intersect([
  CommonNTAActivityV2Schema,
  v.pipe(
    v.pipe(
      v.looseObject({
        contract_symbol: v.optional(
          v.pipe(
            v.string(),
            v.description('The contract symbol of the security involved with the activity'),
          ),
        ),
        cusip: v.optional(
          v.pipe(v.string(), v.description('The CUSIP of the security involved with the activity')),
        ),
        symbol: v.optional(
          v.pipe(
            v.string(),
            v.description('The symbol of the security involved with the activity'),
          ),
        ),
      }),
      v.check((input) => ['group_id'].every((key) => key in input)),
    ),
    v.description('Shared fields for option-related non-trade activity records.'),
  ),
])

export type CommonOptionsActivityV2 = v.InferOutput<typeof CommonOptionsActivityV2Schema>

export const OPASNActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Option assignment'),
)

export type OPASNActivityV2 = v.InferOutput<typeof OPASNActivityV2Schema>

export const OPEXCActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Option exercise'),
)

export type OPEXCActivityV2 = v.InferOutput<typeof OPEXCActivityV2Schema>

export const OPEXPActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Option expiry'),
)

export type OPEXPActivityV2 = v.InferOutput<typeof OPEXPActivityV2Schema>

export const OPTRDActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Trading activity that is paired with the assignment/exercise'),
)

export type OPTRDActivityV2 = v.InferOutput<typeof OPTRDActivityV2Schema>

export const OPCSHActivityV2Schema = v.pipe(
  v.intersect([CommonOptionsActivityV2Schema, v.object({})]),
  v.description('Option cash deliverable for non-standard contracts'),
)

export type OPCSHActivityV2 = v.InferOutput<typeof OPCSHActivityV2Schema>

export const FOPTActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      contra: v.pipe(v.string(), v.description('Contra for the transfer')),
      external_id: v.pipe(v.string(), v.description('External ID of the transfer')),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Free-of-payment (FOP) transfers'),
)

export type FOPTActivityV2 = v.InferOutput<typeof FOPTActivityV2Schema>

export const DIVNRAActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      parent_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ref_id of the parent dividend'),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
      tax_country: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
          ),
          v.metadata({ examples: ['THA'] }),
        ),
      ),
      tax_rate: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
          ),
          v.metadata({ examples: ['0.15'] }),
        ),
      ),
    }),
  ]),
  v.description('Dividend withholding for non resident aliens'),
)

export type DIVNRAActivityV2 = v.InferOutput<typeof DIVNRAActivityV2Schema>

export const DIVWHActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      cusip: v.pipe(
        v.string(),
        v.description('The CUSIP of the security involved with the activity'),
      ),
      isin: v.optional(
        v.pipe(v.string(), v.description('The ISIN of the security involved with the activity')),
      ),
      parent_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ref_id of the parent dividend'),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Dividend tax withholding (e.g. foreign withholding on global securities)'),
)

export type DIVWHActivityV2 = v.InferOutput<typeof DIVWHActivityV2Schema>

export const CommonJournalActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.partial(
      v.object({
        journal_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("The journal's ID"),
        ),
      }),
    ),
  ]),
  v.description('Shared fields for journal non-trade activity records.'),
)

export type CommonJournalActivityV2 = v.InferOutput<typeof CommonJournalActivityV2Schema>

export const JNLSActivityV2Schema = v.pipe(
  v.intersect([
    CommonJournalActivityV2Schema,
    v.object({
      issuer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
          ),
          v.metadata({ examples: ['xstocks'] }),
        ),
      ),
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the security involved with the activity'),
      ),
    }),
  ]),
  v.description('Journal entry (stock)'),
)

export type JNLSActivityV2 = v.InferOutput<typeof JNLSActivityV2Schema>

export const JNLCActivityV2Schema = v.pipe(
  v.intersect([CommonJournalActivityV2Schema, v.object({})]),
  v.description('Journal entry (cash)'),
)

export type JNLCActivityV2 = v.InferOutput<typeof JNLCActivityV2Schema>

export const CSWActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.partial(
      v.object({
        bank_transaction_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("The bank transaction's ID"),
        ),
      }),
    ),
  ]),
  v.description('Cash withdrawal'),
)

export type CSWActivityV2 = v.InferOutput<typeof CSWActivityV2Schema>

export const FEEActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.partial(
      v.object({
        execution_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
          ),
        ),
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
          ),
        ),
        parent_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
          ),
        ),
        swap_rate: v.pipe(
          v.string(),
          v.description('Exchange rate on the fee. Sent when the fee has a non-zero rate.'),
        ),
      }),
    ),
  ]),
  v.description('Fee'),
)

export type FEEActivityV2 = v.InferOutput<typeof FEEActivityV2Schema>

export const MEMActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      transfer_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description("The transfer's ID"),
      ),
    }),
  ]),
  v.description('Instant funding memopost'),
)

export type MEMActivityV2 = v.InferOutput<typeof MEMActivityV2Schema>

export const OCTActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description('The symbol of the asset involved with the on chain transaction'),
      ),
      transfer_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The transfer ID of the associated deposit or withdrawal'),
      ),
    }),
  ]),
  v.description('On chain transaction (blockchain deposit/withdrawal)'),
)

export type OCTActivityV2 = v.InferOutput<typeof OCTActivityV2Schema>

export const FXTRDActivityV2Schema = v.pipe(
  v.intersect([
    CommonNTAActivityV2Schema,
    v.partial(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Order ID of the conversion, when the activity has one.'),
        ),
        swap_rate: v.pipe(
          v.string(),
          v.description(
            'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
          ),
        ),
      }),
    ),
  ]),
  v.description('Currency conversion.'),
)

export type FXTRDActivityV2 = v.InferOutput<typeof FXTRDActivityV2Schema>

export const ActivityV2DetailNTASchema = v.union([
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

export type ActivityV2DetailNTA = v.InferOutput<typeof ActivityV2DetailNTASchema>

export const ActivityEventV2Schema = v.pipe(
  v.intersect([
    ActivityEventV2CommonFieldsSchema,
    v.object({ details: v.union([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]) }),
  ]),
  v.description('Represents an account activity, sent over the Event Streaming API.'),
)

export type ActivityEventV2 = v.InferOutput<typeof ActivityEventV2Schema>

export const ActivityTypeFilterSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- **TRANS**\n  Cash transactions (`CSD`, `CSR`, and `CSW`). Filter value only; not returned as an activity type.\n- **MISC**\n  A fixed group of less common activity types, such as `ACATC`, `INT`, and `JNLC`. `FEE`, `CFEE`, `DIV`, `SPLIT`, `SPIN`, `OPCA`, `VOF`, `WH`, `OCT`, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
  ),
)

export type ActivityTypeFilter = v.InferOutput<typeof ActivityTypeFilterSchema>

export const AdminActionBelongsToKindSchema = v.picklist(['account', 'owner', 'correspondent'])

export type AdminActionBelongsToKind = v.InferOutput<typeof AdminActionBelongsToKindSchema>

export const AdminActionBelongsToSchema = v.pipe(
  v.partial(v.object({ id_reference: v.string(), kind: AdminActionBelongsToKindSchema })),
  v.description('Represents structure of an Identifier for all AdminAction type'),
)

export type AdminActionBelongsTo = v.InferOutput<typeof AdminActionBelongsToSchema>

export const AdminActionCategorySchema = v.pipe(
  v.picklist(['accounts', 'order', 'other', 'acats']),
  v.description('Category of the Admin Action'),
)

export type AdminActionCategory = v.InferOutput<typeof AdminActionCategorySchema>

export const AdminActionCreatedByKindSchema = v.picklist(['admin', 'service'])

export type AdminActionCreatedByKind = v.InferOutput<typeof AdminActionCreatedByKindSchema>

export const AdminActionCreatedBySchema = v.pipe(
  v.partial(v.object({ id_reference: v.string(), kind: AdminActionCreatedByKindSchema })),
  v.description("Represents structure of an Creator's Identifier for all AdminAction type\n"),
)

export type AdminActionCreatedBy = v.InferOutput<typeof AdminActionCreatedBySchema>

export const AdminActionTypeSchema = v.pipe(
  v.picklist([
    'liquidation_admin_event',
    'legacy_note_admin_event',
    'note_admin_event',
    'transaction_cancel_admin_event',
    'acats_status_admin_event',
  ]),
  v.description('Type of the Admin Action'),
)

export type AdminActionType = v.InferOutput<typeof AdminActionTypeSchema>

export const AdminActionVisibilitySchema = v.pipe(
  v.picklist(['internal', 'external', 'correspondent_only']),
  v.description('Visibility of the Admin Action'),
)

export type AdminActionVisibility = v.InferOutput<typeof AdminActionVisibilitySchema>

export const AdminActionEventGeneralSchema = v.pipe(
  v.object({
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of event'),
    ),
    belongs_to: v.optional(
      v.pipe(
        AdminActionBelongsToSchema,
        v.description(
          '**Deprecation notice:**\nNever sent by the stream. Use belongs_to_kind and belongs_to_id_reference instead.\n\nSince: 2026-09-30\nSunset: 2027-01-13',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    belongs_to_id_reference: v.pipe(
      v.string(),
      v.description('The ID of the entity that this event belongs to'),
    ),
    belongs_to_kind: AdminActionBelongsToKindSchema,
    category: AdminActionCategorySchema,
    correspondent: v.pipe(v.string(), v.description('Related correspondent')),
    created_by: v.optional(
      v.pipe(
        AdminActionCreatedBySchema,
        v.description(
          '**Deprecation notice:**\nNever sent by the stream. Use created_by_kind and created_by_id_reference instead.\n\nSince: 2026-09-30\nSunset: 2027-01-13',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    created_by_id_reference: v.pipe(
      v.string(),
      v.description('The ID of the entity that created this event'),
    ),
    created_by_kind: AdminActionCreatedByKindSchema,
    event_id: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('Lexically sortable, monotonically increasing character array'),
    ),
    note: v.pipe(v.string(), v.description('Free text form description of the admin action')),
    replaces_event_id: v.optional(
      v.pipe(v.pipe(v.string(), v.ulid()), v.description('Id of the replaced event (optional)')),
    ),
    type: AdminActionTypeSchema,
    visibility: AdminActionVisibilitySchema,
  }),
  v.description('Represents general fields for all AdminAction type'),
)

export type AdminActionEventGeneral = v.InferOutput<typeof AdminActionEventGeneralSchema>

export const AdminActionAcatsTransferDirectionSchema = v.pipe(
  v.picklist(['INCOMING', 'OUTGOING', 'UNSPECIFIED']),
  v.description(
    'Direction of the ACATS transfer. `UNSPECIFIED` is sent when the direction is not known; use the ACATS endpoints to get the transfer direction.',
  ),
)

export type AdminActionAcatsTransferDirection = v.InferOutput<
  typeof AdminActionAcatsTransferDirectionSchema
>

export const AdminActionAcatsTransferTypeSchema = v.pipe(
  v.picklist(['FULL', 'PARTIAL', 'RCR', 'UNSPECIFIED']),
  v.description(
    'Type of the ACATS transfer. Note this is a simplified classification and differs from the DTCC transfer type code (`FUL`, `PTR`, ...) returned as `transfer_type` by the ACATS endpoints. `UNSPECIFIED` is sent when the type is not known or does not map to one of the other values; use the ACATS endpoints to get the DTCC transfer type.',
  ),
)

export type AdminActionAcatsTransferType = v.InferOutput<typeof AdminActionAcatsTransferTypeSchema>

export const AdminActionAcatsStatusDetailsSchema = v.pipe(
  v.object({
    broker_name: v.optional(
      v.pipe(v.string(), v.description('Name of the contra broker. Omitted if not available.')),
    ),
    broker_number: v.optional(
      v.pipe(
        v.string(),
        v.description('DTCC participant number of the contra broker. Omitted if not available.'),
      ),
    ),
    dtcc_reject_reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Rejection reason, as returned by DTCC. Omitted if the transfer has not been rejected by DTCC. Uses the same values as `rejection_details.rejection_reason` on the ACATS transfer; DTCC system rejections may carry additional DTCC system reject reason codes, so treat unknown values as a generic rejection. May already be present on an `IN_PROGRESS` event, before the transfer is marked `REJECTED`.',
        ),
        v.metadata({ examples: ['ACCOUNT_TITLE_MISMATCH'] }),
      ),
    ),
    dtcc_status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Transfer status as tracked by DTCC. Omitted until DTCC reports a status for the transfer. Usually one of the values of `status.dtcc_status` on the ACATS transfer; other values may appear, for example in sandbox, so treat unknown values as an intermediate status.',
        ),
        v.metadata({ examples: ['REVIEW'] }),
      ),
    ),
    rejection_message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human readable message regarding the reason for the rejection. Omitted if not available.',
        ),
      ),
    ),
    transfer_direction: AdminActionAcatsTransferDirectionSchema,
    transfer_status: v.pipe(
      v.string(),
      v.description(
        'Transfer status as tracked by Alpaca. Usually one of `PENDING`, `IN_PROGRESS`, `REJECTED` or `SETTLED`, matching `status.transfer_status` on the ACATS transfer. Other values may appear in some cases, so treat unknown values as still in progress and use the ACATS endpoints for the current state.',
      ),
      v.metadata({ examples: ['IN_PROGRESS'] }),
    ),
    transfer_type: AdminActionAcatsTransferTypeSchema,
  }),
  v.description('Status details of the ACATS transfer at the time of the event.'),
)

export type AdminActionAcatsStatusDetails = v.InferOutput<
  typeof AdminActionAcatsStatusDetailsSchema
>

export const AdminActionAcatsStatusSchema = v.pipe(
  v.intersect([
    AdminActionEventGeneralSchema,
    v.object({
      context: v.pipe(
        v.object({
          acats_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The ID of the ACATS transfer'),
          ),
          status_details: AdminActionAcatsStatusDetailsSchema,
          transfer_identifier: v.pipe(
            v.string(),
            v.description(
              'The ACATS control number (identifier) from the DTCC system. Empty until the transfer has been submitted to and acknowledged by DTCC, for example while the transfer is `PENDING`.',
            ),
          ),
        }),
        v.description('Variable schema type which depends on the type'),
      ),
      type: v.optional(
        v.pipe(
          v.literal('acats_status_admin_event'),
          v.description('ACATS status discriminator value.'),
        ),
      ),
    }),
  ]),
  v.description(
    'Represents structure of an AcatsStatus type AdminAction.\n\nSent for ACATS transfers on accounts of correspondents with ACATS API access, whenever the transfer changes state: when the transfer is created (`PENDING`), when it is approved and submitted to DTCC (`IN_PROGRESS`), on each subsequent DTCC status change, and when it is `REJECTED` or `SETTLED`. Sent for both incoming and outgoing transfers, including transfers not initiated through the ACATS API.\n\nThe same status may be delivered more than once for a transfer. Use `context.acats_id` to correlate events with the transfer returned by the ACATS endpoints.\n',
  ),
  v.metadata({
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
  }),
)

export type AdminActionAcatsStatus = v.InferOutput<typeof AdminActionAcatsStatusSchema>

export const AdminActionLegacyNoteSchema = v.pipe(
  v.intersect([
    AdminActionEventGeneralSchema,
    v.object({
      context: v.pipe(
        v.object({}),
        v.description('Variable schema type which depends on the type'),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['note_admin_event', 'legacy_note_admin_event']),
          v.description(
            'Admin note discriminator value. Sent as `note_admin_event`; `legacy_note_admin_event` is accepted for older events.',
          ),
        ),
      ),
    }),
  ]),
  v.description('Represents structure of a LegacyNote type AdminAction'),
  v.metadata({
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
  }),
)

export type AdminActionLegacyNote = v.InferOutput<typeof AdminActionLegacyNoteSchema>

export const AdminActionLiquidationSchema = v.pipe(
  v.intersect([
    AdminActionEventGeneralSchema,
    v.object({
      context: v.pipe(
        v.partial(
          v.object({
            available_qty: v.string(),
            error: v.string(),
            reason: v.string(),
            requested_qty: v.string(),
            symbol: v.string(),
          }),
        ),
        v.description('Variable schema type which depends on the type'),
      ),
      type: v.optional(
        v.pipe(
          v.literal('liquidation_admin_event'),
          v.description('Liquidation discriminator value.'),
        ),
      ),
    }),
  ]),
  v.description('Represents structure of a Liquidation type AdminAction'),
  v.metadata({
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
  }),
)

export type AdminActionLiquidation = v.InferOutput<typeof AdminActionLiquidationSchema>

export const AdminActionTransactionCancelSchema = v.pipe(
  v.intersect([
    AdminActionEventGeneralSchema,
    v.object({
      context: v.pipe(
        v.partial(
          v.object({
            entry_type: v.string(),
            external_id: v.string(),
            transaction_id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          }),
        ),
        v.description('Variable schema type which depends on the type'),
      ),
      type: v.optional(
        v.pipe(
          v.literal('transaction_cancel_admin_event'),
          v.description('Transaction cancel discriminator value.'),
        ),
      ),
    }),
  ]),
  v.description('Represents structure of a TransactionCancel type AdminAction'),
  v.metadata({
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
  }),
)

export type AdminActionTransactionCancel = v.InferOutput<typeof AdminActionTransactionCancelSchema>

export const AdminConfigurationsSchema = v.pipe(
  v.partial(
    v.object({
      acct_daily_transfer_limit: v.pipe(
        v.string(),
        v.description('Override the correspondent level daily transfer limits'),
      ),
      allow_instant_ach: v.pipe(
        v.boolean(),
        v.description('If true, the account is allowed to perform instant ACH'),
      ),
      disable_algodash_access: v.pipe(
        v.boolean(),
        v.description('If true, the account is allowed to access algo dash'),
      ),
      disable_api_key: v.pipe(
        v.boolean(),
        v.description("If true, the account's API key will be disabled"),
      ),
      disable_crypto: v.pipe(
        v.boolean(),
        v.description('If true, the account is not allowed to trade cryptos'),
      ),
      disable_day_trading: v.pipe(
        v.boolean(),
        v.description(
          'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
        ),
      ),
      disable_fractional: v.pipe(
        v.boolean(),
        v.description('If true, the account cannot create orders for fractional share positions'),
      ),
      disable_shorting: v.pipe(
        v.boolean(),
        v.description('If true the account is not allowed to create short position orders'),
      ),
      incoming_transfers_blocked: v.pipe(
        v.boolean(),
        v.description('If true, incoming transfers to this account are rejected'),
      ),
      max_margin_multiplier: v.pipe(
        v.string(),
        v.description(
          'The max margin multiplier set by admin for this account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
        ),
      ),
      max_options_trading_level: v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        v.description(
          'The max options trading level set by admin for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
      ),
      outgoing_transfers_blocked: v.pipe(
        v.boolean(),
        v.description('If true, outgoing transfers from this account are rejected'),
      ),
      restrict_to_liquidation_reasons: RestrictToLiquidationReasonsSchema,
    }),
  ),
  v.description(
    'These configurations show account properties that are overridden either by Alpaca Broker Operations or an automated process.\n\nThese values cannot be modified by the Broker Partners.\n\nThis schema represents the current, effective value of each configuration (e.g. as returned by the get trading account endpoint). For the shape of the payloads broadcast by the **events** streaming API when these values change, see [AdminConfigurationsEvent](#/components/schemas/AdminConfigurationsEvent).',
  ),
)

export type AdminConfigurations = v.InferOutput<typeof AdminConfigurationsSchema>

export const AdvancedInstructionsSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.literal('DMA'),
        v.description(
          'The advanced routing algorithm to use for the order. Only `DMA` (Direct Market Access) is supported.',
        ),
        v.metadata({ examples: ['DMA'] }),
      ),
      destination: v.pipe(
        v.picklist(['IEX', 'MEMX']),
        v.description('Target exchange for order execution. Required when `algorithm` is `DMA`.'),
        v.metadata({ examples: ['IEX'] }),
      ),
      display_qty: v.pipe(
        v.string(),
        v.description(
          'Maximum shares displayed on the exchange at any time. Must be in round lot increments.',
        ),
        v.metadata({ examples: ['100'] }),
      ),
    }),
  ),
  v.description(
    'Advanced instructions for Direct Market Access (DMA) routing. When `algorithm` is `DMA`,\nthe order is routed directly to the exchange specified in `destination`. Note that this feature is only\navailable to partners/correspondents who have been enabled for DMA.',
  ),
  v.metadata({ examples: [{ algorithm: 'DMA', destination: 'IEX', display_qty: '100' }] }),
)

export type AdvancedInstructions = v.InferOutput<typeof AdvancedInstructionsSchema>

export const AssetClassSchema = v.pipe(
  v.picklist(['us_equity', 'us_option', 'us_index', 'crypto', 'crypto_perp', 'ipo']),
  v.description(
    'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
  ),
)

export type AssetClass = v.InferOutput<typeof AssetClassSchema>

export const AggregatePositionResponseSchema = v.pipe(
  v.partial(
    v.object({
      asset_type: AssetClassSchema,
      closing_price: v.pipe(
        v.string(),
        v.description('EOD asset price per share at session close'),
      ),
      cusip: v.pipe(v.string(), v.description("Cusip (9 digits, can start with 0's)")),
      long_market_value: v.pipe(
        v.string(),
        v.description("Aggregate notional dollar amount of the partner's long positions"),
      ),
      long_qty: v.pipe(
        v.string(),
        v.description('Aggregate number of shares that the partner is long'),
      ),
      num_accounts: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of accounts that have a position in this asset (either long or short)',
        ),
      ),
      short_market_value: v.pipe(
        v.string(),
        v.description("Aggregate notional dollar amount of the partner's short positions"),
      ),
      short_qty: v.pipe(
        v.string(),
        v.description('Aggregate number of shares that the partner is short'),
      ),
      symbol: v.pipe(v.string(), v.description('Symbol of asset')),
    }),
  ),
  v.metadata({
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
  }),
)

export type AggregatePositionResponse = v.InferOutput<typeof AggregatePositionResponseSchema>

export const AnnouncementCASubTypeSchema = v.pipe(
  v.picklist([
    'cash',
    'stock',
    'merger_update',
    'merger_completion',
    'stock_split',
    'unit_split',
    'reverse_split',
    'recapitalization',
    'spinoff',
  ]),
  v.description(
    'Announcements have both a type and a subtype to categorize them. This model represents the lower level abstract "sub types" of Announcement. Please see the AnnouncementCAType model for higher level descriptions of the possible types\n\nPossible values are:\n\n- from the `dividend` type:\n  - **cash**\n\n    A cash payment based on the number of shares the account holds on the record date.\n  - **stock**\n\n    A stock payment based on the number of shares the account holds on the record date.\n\n- from the `merger` type:\n  - **merger_update**\n\n    An update to the terms of an upcoming merger. This can happen any number of times before the merger is completed and can be tracked by using the id parameter.\n\n  - **merger_completion**\n\n    A final update in the terms of the merger in which the initiating_symbol will acquire the target_symbol. Any previous terms updates for this announcement will have the same id value.\n\n- from the `split` type:\n  - **stock_split**\n\n    An increase in the number of shares outstanding with a decrease in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **unit_split**\n\n    A separation of a unit into its component securities. This announcement returns initiating_symbol, target_symbol, old_rate, and new_rate. It does not include the alternate security; that leg is on the corporate-actions and market-data unit-split records.\n  - **reverse_split**\n\n    A decrease in the number of shares outstanding with an increase in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **recapitalization**\n\n    A stock recapitalization, typically used by a company to adjust debt and equity ratios.\n\n- from the `spinoff` type:\n  - **spinoff**\n\n    A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
  ),
)

export type AnnouncementCASubType = v.InferOutput<typeof AnnouncementCASubTypeSchema>

export const AnnouncementCATypeSchema = v.pipe(
  v.picklist(['dividend', 'merger', 'split', 'spinoff']),
  v.description(
    'Announcements have both a type and a subtype to categorize them. This model represents the higher level abstract "types" of Announcement. Please see the AnnouncementCASubType model for finer grain descriptions of the subtypes\n\nPossible values are:\n- dividend\n  can have `cash` and `stock` subtypes\n- merger\n  has `merger_update` and `merger_completion` sub types\n- split\n  has `stock_split`, `unit_split`, `reverse_split`, and `recapitalization` sub types\n- spinoff\n  currently has only the `spinoff` subtype and thus is just this higher level category for now. A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
  ),
  v.metadata({ examples: ['dividend'] }),
)

export type AnnouncementCAType = v.InferOutput<typeof AnnouncementCATypeSchema>

export const AnnouncementSchema = v.pipe(
  v.object({
    ca_sub_type: AnnouncementCASubTypeSchema,
    ca_type: AnnouncementCATypeSchema,
    cash: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description(
        'The amount of cash to be paid per share held by an account on the record date.',
      ),
    ),
    corporate_action_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        "ID that remains consistent across all announcements for the same corporate action. Unlike 'id', this can be used to connect multiple announcements to see how the terms have changed throughout the lifecycle of the corporate action event.",
      ),
    ),
    declaration_date: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Date the corporate action or subsequent terms update was announced.'),
    ),
    ex_date: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description(
        'The first date that purchasing a security will not result in a corporate action entitlement.',
      ),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('ID that is specific to a single announcement.'),
    ),
    initiating_original_cusip: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('CUSIP of the company initiating the announcement.'),
    ),
    initiating_symbol: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Symbol of the company initiating the announcement.'),
    ),
    new_rate: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('The numerator to determine any quantity change ratios in positions.'),
    ),
    old_rate: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('The denominator to determine any quantity change ratios in positions.'),
    ),
    payable_date: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'The date the announcement will take effect. On this date, account stock and cash balances are expected to be processed accordingly.',
      ),
    ),
    record_date: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description(
        'The date an account must hold a settled position in the security in order to receive the corporate action entitlement.',
      ),
    ),
    target_original_cusip: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('CUSIP of the child company involved in the announcement.'),
    ),
    target_symbol: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
      v.description('Symbol of the child company involved in the announcement.'),
    ),
  }),
  v.description(
    "The announcements endpoint contains public information on previous and upcoming dividends, mergers, spinoffs, and stock splits.\n\nAnnouncement data is made available through the API as soon as it is ingested by Alpaca, which is typically the following trading day after the declaration date. This provides insight into future account stock position and cash balance changes that will take effect on an announcement's payable date. Additionally, viewing previous announcement details can improve bookkeeping and reconciling previous account cash and position changes.",
  ),
  v.metadata({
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
  }),
)

export type Announcement = v.InferOutput<typeof AnnouncementSchema>

export const ExchangeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Represents the exchange where an asset is traded.\n\nFor Stocks:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nFor Crypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nFor crypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
  ),
  v.metadata({ examples: ['NASDAQ'] }),
)

export type Exchange = v.InferOutput<typeof ExchangeSchema>

export const AssetSchema = v.pipe(
  v.object({
    attributes: v.optional(
      v.pipe(
        v.array(
          v.picklist([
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
        v.description(
          "Unique characteristics of the asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
        ),
        v.metadata({ examples: [['ptp_no_exception', 'ipo']] }),
      ),
    ),
    borrow_status: v.optional(
      v.pipe(
        v.picklist(['easy_to_borrow', 'hard_to_borrow']),
        v.description(
          'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
        ),
        v.metadata({ examples: ['easy_to_borrow'] }),
      ),
    ),
    class: AssetClassSchema,
    exchange: ExchangeSchema,
    fractionable: v.pipe(
      v.boolean(),
      v.description('Asset is fractionable or not'),
      v.metadata({ examples: [true] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v1/options/contracts/{symbol_or_id}`.\n',
      ),
      v.metadata({ examples: ['904837e3-3b76-47ec-b432-046db621571b'] }),
    ),
    maintenance_margin_requirement: v.optional(
      v.pipe(
        v.number(),
        v.description(
          '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    margin_requirement_long: v.pipe(
      v.string(),
      v.description(
        "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
      ),
      v.metadata({ examples: ['100'] }),
    ),
    margin_requirement_short: v.pipe(
      v.string(),
      v.description(
        "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
      ),
      v.metadata({ examples: ['30'] }),
    ),
    marginable: v.pipe(
      v.boolean(),
      v.description('Asset is marginable or not'),
      v.metadata({ examples: [true] }),
    ),
    min_order_size: v.optional(
      v.pipe(v.string(), v.description('Minimum order size.  Field available for crypto only.')),
    ),
    min_trade_increment: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Amount a trade quantity can be incremented by. Field available for crypto only.',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The official name of the asset'),
      v.metadata({ examples: ['Apple Inc. Common Stock'] }),
    ),
    price_increment: v.optional(
      v.pipe(
        v.string(),
        v.description('Amount the price can be incremented by. Field available for crypto only.'),
      ),
    ),
    shortable: v.pipe(
      v.boolean(),
      v.description('Asset is shortable or not'),
      v.metadata({ examples: [true] }),
    ),
    status: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description('active or inactive'),
      v.metadata({ examples: ['active'] }),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('The symbol of the asset'),
      v.metadata({ examples: ['AAPL'] }),
    ),
    tradable: v.pipe(
      v.boolean(),
      v.description('Asset is tradable on Alpaca or not'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description(
    'Assets are sorted by asset class, exchange and symbol. Some assets are not tradable with Alpaca. These assets will be marked with the flag tradable=false',
  ),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetEntryRequirementsSchema = v.pipe(
  v.object({
    regt_long: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The percentage of the asset's market value required as Reg T (2x) buying power to open a long position",
        ),
        v.metadata({ examples: ['0.5'] }),
      ),
    ),
    regt_short: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The percentage of the asset's market value required as Reg T (2x) buying power to open a short position",
        ),
        v.metadata({ examples: ['0.5'] }),
      ),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('The symbol (or asset id) of the requested asset'),
      v.metadata({ examples: ['AAPL'] }),
    ),
  }),
  v.description(
    'Defines the necessary conditions that must be met to initiate a position for a specific asset',
  ),
)

export type AssetEntryRequirements = v.InferOutput<typeof AssetEntryRequirementsSchema>

export const AuthorizeOAuthTokenResponseSchema = v.pipe(
  v.object({
    client_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('OAuth `client_id`')),
    code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('OAuth code to exchange with token'),
    ),
    redirect_uri: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Redirect URI of OAuth flow'),
    ),
    scope: v.pipe(v.string(), v.description('Granted scopes')),
  }),
  v.description(''),
  v.metadata({
    examples: [
      {
        client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
        code: '912b5502-c983-40f7-a01d-6a66f13a754d',
        redirect_uri: 'http://localhost',
        scope: '',
      },
    ],
  }),
)

export type AuthorizeOAuthTokenResponse = v.InferOutput<typeof AuthorizeOAuthTokenResponseSchema>

export const BankAdditionalFieldsSchema = v.pipe(
  v.partial(
    v.object({
      intermediary_bank1_bic: v.pipe(
        v.string(),
        v.description(
          'The primary intermediary (correspondent) bank to be used when routing the international wire transfer to the beneficiary bank.',
        ),
      ),
      intermediary_bank2_bic: v.pipe(
        v.string(),
        v.description(
          'An additional intermediary bank to be used if the wire transfer requires multiple correspondent banks before reaching the beneficiary bank.',
        ),
      ),
      intermediary_bank3_bic: v.pipe(
        v.string(),
        v.description(
          'A tertiary intermediary bank used in complex international wire routes that require three correspondent banks prior to reaching the beneficiary bank.',
        ),
      ),
    }),
  ),
  v.description(
    'Additional wire instructions used to explicitly specify intermediary (correspondent) banks for international wire transfers. If omitted, intermediary banks may be automatically selected by downstream institutions, which can result in delays or additional charges.\n',
  ),
)

export type BankAdditionalFields = v.InferOutput<typeof BankAdditionalFieldsSchema>

export const BankSchema = v.pipe(
  v.object({
    account_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    account_number: v.string(),
    bank_code: v.pipe(v.string(), v.description('9-Digit ABA RTN (Routing Number) or BIC')),
    bank_code_type: v.pipe(
      v.picklist(['ABA', 'BIC']),
      v.description('ABA (Domestic) or BIC (International)'),
    ),
    city: v.optional(v.pipe(v.string(), v.description('Only for international banks'))),
    country: v.optional(v.pipe(v.string(), v.description('Only for international banks'))),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Format: 2020-01-01T01:01:01Z'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
    extra_fields: v.optional(BankAdditionalFieldsSchema),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
    name: v.pipe(v.string(), v.description('Name of recipient bank')),
    postal_code: v.optional(v.pipe(v.string(), v.description('Only for international banks'))),
    state_province: v.optional(v.pipe(v.string(), v.description('Only for international banks'))),
    status: v.optional(
      v.pipe(
        v.picklist(['QUEUED', 'SENT_TO_CLEARING', 'APPROVED', 'REJECTED', 'CANCELED']),
        v.description('QUEUED, SENT_TO_CLEARING, APPROVED, REJECTED, CANCELED'),
      ),
    ),
    street_address: v.optional(v.pipe(v.string(), v.description('Only for international banks'))),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Format: 2020-01-01T01:01:01Z'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type Bank = v.InferOutput<typeof BankSchema>

export const BatchCreateFundingWalletRequestSchema = v.partial(
  v.object({
    account_ids: v.pipe(
      v.array(v.string()),
      v.description('list of UUID account ids which will have funding wallets created'),
    ),
  }),
)

export type BatchCreateFundingWalletRequest = v.InferOutput<
  typeof BatchCreateFundingWalletRequestSchema
>

export const FundingWalletStatusSchema = v.pipe(
  v.picklist(['active', 'pending', 'disabled']),
  v.description(
    'Status:\n * `active`: The funding wallet is ready\n * `pending`: The funding wallet is being processed\n * `disabled`: The funding wallet is disabled\n',
  ),
)

export type FundingWalletStatus = v.InferOutput<typeof FundingWalletStatusSchema>

export const FundingWalletSchema = v.object({
  account_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  status: FundingWalletStatusSchema,
})

export type FundingWallet = v.InferOutput<typeof FundingWalletSchema>

export const BatchCreateFundingWalletResponseSchema = v.partial(
  v.object({ funding_wallets: v.array(FundingWalletSchema) }),
)

export type BatchCreateFundingWalletResponse = v.InferOutput<
  typeof BatchCreateFundingWalletResponseSchema
>

export const BatchJournalRequestSchema = v.pipe(
  v.object({
    correspondent: v.optional(
      v.pipe(
        v.string(),
        v.description('The 4-character correspondent code'),
        v.metadata({ examples: ['LPCA'] }),
      ),
    ),
    entries: v.pipe(
      v.pipe(
        v.array(
          v.object({
            amount: v.pipe(
              v.nullable(v.string()),
              v.description("Journal amount in the entry's `currency`"),
            ),
            currency: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies. All entries in a batch should use the same currency.",
                ),
              ),
            ),
            description: v.optional(
              v.pipe(
                v.string(),
                v.description('Journal entry description, gets returned in the response'),
              ),
            ),
            qty: v.optional(v.nullable(v.string())),
            symbol: v.optional(v.string()),
            to_account: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The ID of the account that you want to journal funds into'),
            ),
            transmitter_account_number: v.optional(
              v.pipe(
                v.string(),
                v.description('Only valid for JNLC journals. Null for JNLS.max 255 characters'),
              ),
            ),
            transmitter_address: v.optional(
              v.pipe(
                v.string(),
                v.description('Only valid for JNLC journals. Null for JNLS.max 255 characters'),
              ),
            ),
            transmitter_financial_institution: v.optional(
              v.pipe(
                v.string(),
                v.description('Only valid for JNLC journals. Null for JNLS.max 255 characters'),
              ),
            ),
            transmitter_name: v.optional(
              v.pipe(
                v.string(),
                v.description('Only valid for JNLC journals. Null for JNLS. Max 255 characters.'),
              ),
            ),
            transmitter_timestamp: v.optional(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
        v.minLength(1),
      ),
      v.description(
        'An array of objects describing which accounts you want to move funds into and how much to move into each account',
      ),
    ),
    entry_type: v.pipe(v.literal('JNLC'), v.description('Only supports `JNLC` for now')),
    from_account: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The account id that is the originator of the funds being moved. Most likely is your Sweep Firm Account',
      ),
    ),
  }),
  v.description(
    'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a request of many Journals out of one account to many others at once.',
  ),
)

export type BatchJournalRequest = v.InferOutput<typeof BatchJournalRequestSchema>

export const JournalStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "Represents the status that a Journal instance can be in.\n\n**Current Values**\n\nqueued\tJournal in queue to be processed. Journal is not processed yet.\n\nsent_to_clearing\tJournal sent to be processed by Alpaca's booking system. The journal is not processed yet.\n\npending\t    Journal pending to be processed as it requires manual approval from Alpaca operations (for example due to hitting JNLC daily limits).\n\nexecuted\tJournal executed and balances updated for both sides of \nthe journal transaction. This is not a final status, journals can be reversed if there is an error.\n\nactivity_created\tNon-trade activity has been created for journal (JNLC v2-only).\n\nrejected\tJournal rejected. Please try again.\n\ncanceled\tJournal canceled. This is a **FINAL** status.\n\nrefused\tJournal refused. Please try again.\n\ndeleted\tJournal deleted. This is a **FINAL** status.\n\ncorrect\tJournal is corrected. Previously executed journal is cancelled and a new journal is corrected amount is created. This is a **FINAL** status.",
  ),
)

export type JournalStatus = v.InferOutput<typeof JournalStatusSchema>

export const TransmitterInfoSchema = v.pipe(
  v.partial(
    v.object({
      originator_bank_account_number: v.pipe(
        v.string(),
        v.description(
          'Required if the requesting correspondent qualifies as a financial institution\n',
        ),
      ),
      originator_bank_name: v.pipe(
        v.string(),
        v.description(
          'Required if the requesting correspondent qualifies as a financial institution\n',
        ),
      ),
      originator_city: v.string(),
      originator_country: v.pipe(
        v.string(),
        v.description(
          'Required if the requesting correspondent qualifies as a financial institution\n',
        ),
      ),
      originator_full_name: v.pipe(
        v.string(),
        v.description(
          'Required if the requesting correspondent qualifies as a financial institution\n',
        ),
      ),
      originator_postal_code: v.string(),
      originator_state: v.string(),
      originator_street_address: v.string(),
      other_identifying_information: v.pipe(
        v.string(),
        v.description(
          "Used to facilitate transfer lookup in the event it is required. Recommended to be the originating bank's reference number for the transfer\n",
        ),
      ),
    }),
  ),
  v.description(
    'Information about the transmitter to satisfy travel rule requirements. Required if the requesting correspondent qualifies as a financial institution\n',
  ),
)

export type TransmitterInfo = v.InferOutput<typeof TransmitterInfoSchema>

export const JournalBaseSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The creation time when supplied by the endpoint.'),
      ),
    ),
    currency: v.pipe(v.string(), v.description('Currency denomination of the journal.')),
    description: v.pipe(v.string(), v.description('The journal description.')),
    from_account: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The account ID that initiated the journal.'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The journal ID.'),
    ),
    net_amount: v.pipe(
      v.nullable(v.string()),
      v.description('The cash amount, or null when not applicable.'),
    ),
    price: v.pipe(
      v.nullable(v.string()),
      v.description('The journaled security price, or null when not applicable.'),
    ),
    qty: v.pipe(
      v.nullable(v.string()),
      v.description('The journaled security quantity, or null when not applicable.'),
    ),
    settle_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The settlement date, or null until one is assigned.'),
    ),
    status: JournalStatusSchema,
    symbol: v.pipe(
      v.nullable(v.string()),
      v.description('The journaled security symbol, or null for a cash journal.'),
    ),
    system_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The booking-system date, or null until one is assigned.'),
    ),
    to_account: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The account ID that received the journal.'),
    ),
    transmitter_info: v.optional(TransmitterInfoSchema),
  }),
  v.description('Shared response fields returned for cash and securities journals.'),
)

export type JournalBase = v.InferOutput<typeof JournalBaseSchema>

export const JNLCSchema = v.pipe(
  v.intersect([
    JournalBaseSchema,
    v.object({
      entry_type: v.pipe(v.literal('JNLC'), v.description('Cash journal discriminator value.')),
      transmitter_account_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
          ),
        ),
      ),
      transmitter_address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
          ),
        ),
      ),
      transmitter_financial_institution: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
          ),
        ),
      ),
      transmitter_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
          ),
        ),
      ),
      transmitter_timestamp: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Optional for JNLC journals. RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
          ),
        ),
      ),
    }),
  ]),
  v.description('A cash journal response with all shared Journal fields.'),
  v.metadata({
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
  }),
)

export type JNLC = v.InferOutput<typeof JNLCSchema>

export const BatchJournalResponseJNLCSchema = v.pipe(
  v.intersect([
    JNLCSchema,
    v.partial(
      v.object({
        error_message: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Description of why this journal transaction failed. Omitted for successful results.',
          ),
        ),
      }),
    ),
  ]),
  v.description('A cash journal result returned by the forward batch endpoint.'),
  v.metadata({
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
  }),
)

export type BatchJournalResponseJNLC = v.InferOutput<typeof BatchJournalResponseJNLCSchema>

export const JNLSSchema = v.pipe(
  v.intersect([
    JournalBaseSchema,
    v.object({
      entry_type: v.pipe(
        v.literal('JNLS'),
        v.description('Securities journal discriminator value.'),
      ),
    }),
  ]),
  v.description('A securities journal response with all shared Journal fields.'),
  v.metadata({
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
  }),
)

export type JNLS = v.InferOutput<typeof JNLSSchema>

export const BatchJournalResponseJNLSSchema = v.pipe(
  v.intersect([
    JNLSSchema,
    v.partial(
      v.object({
        error_message: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Description of why this journal transaction failed. Omitted for successful results.',
          ),
        ),
      }),
    ),
  ]),
  v.description(
    'A securities journal result that preserves discriminator-complete batch response modeling, although current public batch requests support JNLC only.',
  ),
  v.metadata({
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
  }),
)

export type BatchJournalResponseJNLS = v.InferOutput<typeof BatchJournalResponseJNLSSchema>

export const BatchJournalResponseSchema = v.pipe(
  v.union([
    v.intersect([BatchJournalResponseJNLCSchema, v.object({ entry_type: v.literal('JNLC') })]),
    v.intersect([BatchJournalResponseJNLSSchema, v.object({ entry_type: v.literal('JNLS') })]),
  ]),
  v.description(
    'A forward batch journal result selected by `entry_type`, with an optional non-empty failure message.',
  ),
  v.metadata({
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
  }),
)

export type BatchJournalResponse = v.InferOutput<typeof BatchJournalResponseSchema>

export const CIPResultSchema = v.pipe(
  v.picklist(['clear', 'consider']),
  v.description('The result of the check. Either `clear` or `consider`.'),
)

export type CIPResult = v.InferOutput<typeof CIPResultSchema>

export const CIPStatusSchema = v.pipe(
  v.picklist(['complete', 'withdrawn']),
  v.description('An enum representing the status of the CIPInfo\n\n"complete"\n\n"withdrawn"'),
)

export type CIPStatus = v.InferOutput<typeof CIPStatusSchema>

export const CIPDocumentSchema = v.pipe(
  v.object({
    age_validation: v.optional(CIPResultSchema),
    comprised_document: v.optional(CIPResultSchema),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime for when this check was done'),
      ),
    ),
    data_comparison: v.optional(CIPResultSchema),
    data_comparison_breakdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'json object representing the results of the various sub-checks\n          done when calculating the result on `data_comparison`. Example: {"date_of_birth": "clear",\n          "date_of_expiry": "clear" "document_numbers": "clear", "document_type": "clear", "first_name": "clear",\n          "gender": "clear", "issuing_country": "clear", "last_name": "clear"}',
        ),
      ),
    ),
    date_of_birth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Datetime for when this check was done'),
      ),
    ),
    date_of_expiry: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Datetime for when this check was done'),
      ),
    ),
    document_numbers: v.optional(
      v.pipe(v.array(v.string()), v.description('Number of the document that was checked')),
    ),
    document_type: v.optional(
      v.pipe(v.string(), v.description('Type of the document that was checked')),
    ),
    first_name: v.optional(
      v.pipe(v.string(), v.description('First name extracted from the document')),
    ),
    gender: v.optional(
      v.pipe(v.string(), v.description('Gender info extracted from the document')),
    ),
    id: v.pipe(v.string(), v.description('Your internal ID of check')),
    image_integrity: v.optional(CIPResultSchema),
    image_integrity_breakdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'json object representing the results of the various sub-checks done\n          when calculating the result on `image_integrity`. Example: example: {"colour_picture": "clear",\n          "conclusive_document_quality": "clear", "image_quality": "clear", "supported_document": "clear"}',
        ),
      ),
    ),
    issuing_country: v.optional(
      v.pipe(v.string(), v.description('Country for which issued the document')),
    ),
    last_name: v.optional(
      v.pipe(v.string(), v.description('Last name extracted from the document')),
    ),
    nationality: v.optional(
      v.pipe(v.string(), v.description('Nationality extracted from the document')),
    ),
    police_record: v.optional(CIPStatusSchema),
    result: v.optional(CIPResultSchema),
    status: v.optional(CIPStatusSchema),
    visual_authenticity: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'json object representing the various sub-checks done when determining\n          whether visual (non-textual) elements are correct given the document type. Example: {\n          "digital_tampering": "clear", "face_detection": "clear", "fonts": "clear", "original_document_present":\n          "clear", "picture_face_integrity": "clear", "security_features": "clear", "template": "clear"}',
        ),
      ),
    ),
  }),
  v.description('Represents results of checking a document for CIPInfo\n'),
  v.metadata({
    examples: [
      {
        created_at: '2021-06-10T15:37:03Z',
        id: '55B9931A-3BE6-4BC0-9BDD-0B954E4A4632',
        image_integrity: 'clear',
        result: 'clear',
        status: 'complete',
      },
    ],
  }),
)

export type CIPDocument = v.InferOutput<typeof CIPDocumentSchema>

export const CIPIdentitySchema = v.pipe(
  v.object({
    address: v.optional(CIPResultSchema),
    address_breakdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a json object representing the breakdown of the `address` field. For example:\n          {"credit_agencies": {"result": "clear","properties":{"number_of_matches":"1"}}',
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(v.string(), v.description('datetime when identity check happened')),
    ),
    date_of_birth: v.optional(CIPResultSchema),
    date_of_birth_breakdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a json object representing the breakdown of the `date_of_birth` field.\n          For example: example: {"credit_agencies":{"result": "clear","properties": {"number_of_matches": "1"}}',
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('Your internal ID of check')),
    matched_address: v.optional(CIPResultSchema),
    matched_addresses: v.optional(
      v.pipe(v.string(), v.description('datetime when identity check happened')),
    ),
    result: v.optional(CIPResultSchema),
    sources: v.optional(CIPResultSchema),
    sources_breakdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a json object representing the breakdown of `sources` field. For example:\n          {"total_sources": {"result": "clear","properties": {"total_number_of_sources": "3"}}}',
        ),
      ),
    ),
    status: v.optional(CIPStatusSchema),
    tax_id: v.optional(CIPResultSchema),
    tax_id_breakdown: v.optional(
      v.pipe(
        v.string(),
        v.description('a json object representing the breakdown of the `tax_id` field'),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CIPIdentity = v.InferOutput<typeof CIPIdentitySchema>

export const CIPKYCSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        v.string(),
        v.description('Concatenated street address, city, state and country of applicant'),
      ),
    ),
    applicant_name: v.optional(
      v.pipe(v.string(), v.description('Given and family name of applicant')),
    ),
    approval_status: v.optional(
      v.pipe(
        v.picklist(['approved', 'rejected']),
        v.description('Approval status of KYC check'),
        v.metadata({ examples: ['approved'] }),
      ),
    ),
    approved_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Reason for approving this KYC check'),
      ),
    ),
    approved_by: v.optional(
      v.pipe(v.string(), v.description('Identifier of who approved KYC check')),
    ),
    approved_reason: v.optional(
      v.pipe(v.string(), v.description('Datetime that this KYC check was approved')),
    ),
    check_completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('completion datetime of KYC check'),
      ),
    ),
    check_initiated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('start datetime of KYC check'),
      ),
    ),
    country_of_residency: v.optional(
      v.pipe(v.string(), v.description('country for `address` field')),
    ),
    date_of_birth: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('DOB of applicant'),
      ),
    ),
    email_address: v.optional(v.pipe(v.string(), v.description('email address of applicant'))),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Your internal ID of check'),
    ),
    ip_address: v.optional(
      v.pipe(v.string(), v.description('IP address of applicant at time of KYC check')),
    ),
    kyc_completed_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Datetime that KYC check was completed at'),
      ),
    ),
    nationality: v.optional(v.pipe(v.string(), v.description('nationality of applicant'))),
    postal_code: v.optional(v.pipe(v.string(), v.description('postal code for `address` field'))),
    risk_categories: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The list of risk categories returned by the KYC provider or assessed'),
      ),
    ),
    risk_level: v.optional(
      v.pipe(v.string(), v.description('Overall risk level returned by KYC provider or assessed')),
    ),
    risk_score: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Overall risk score returned by KYC provider or assessed'),
      ),
    ),
  }),
  v.description('Represents Know Your Customer (KYC) info for a CIPInfo'),
  v.metadata({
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
  }),
)

export type CIPKYC = v.InferOutput<typeof CIPKYCSchema>

export const CIPPhotoSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(v.string(), v.description('datetime of when the check happened')),
    ),
    face_comparison: v.optional(CIPResultSchema),
    face_comparison_breakdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a json object representing the breakdown of sub-checks done in\n          `face_comparison`. Example: {"face_match":{"result": "clear","properties":{"score": "80"}}}',
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('Your internal ID of the check')),
    image_integrity: v.optional(CIPResultSchema),
    image_integrity_breakdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a json object representing the breakdown of sub-checks done in\n          `image_integrity`. Example  {"face_detected":{"result": "clear"},"source_integrity": {"result": "clear"}}',
        ),
      ),
    ),
    result: v.optional(CIPResultSchema),
    status: v.optional(
      v.pipe(
        v.picklist(['complete', 'withdrawn']),
        v.description('Overall status of the check. Either `complete` or `withdrawn`.'),
      ),
    ),
    visual_authenticity: v.optional(CIPResultSchema),
    visual_authenticity_breakdown: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'a json object representing the breakdown of sub-checks don in\n          `visual_authenticity`. Example {"spoofing_detection": {"result": "clear","properties": {"score": "26"}}}}',
        ),
      ),
    ),
  }),
  v.description('Represents the results of checking a Photo for CIPInfo'),
  v.metadata({
    examples: [
      {
        created_at: '2021-06-10T15:37:03Z',
        face_comparison: 'clear',
        id: '0DD13020-F0FD-4B5A-B58F-BC1885E90A6D',
        result: 'clear',
        status: 'complete',
      },
    ],
  }),
)

export type CIPPhoto = v.InferOutput<typeof CIPPhotoSchema>

export const CIPProviderSchema = v.pipe(
  v.string(),
  v.description(
    'KYC provider name. Examples:\n\n"alloy"   - ALLOY\n"trulioo" - TRULIOO\n"onfido"  - ONFIDO\n"veriff"  - VERIFF\n"jumio"   - JUMIO\n"getmati" - GETMATI',
  ),
)

export type CIPProvider = v.InferOutput<typeof CIPProviderSchema>

export const CIPWatchlistSchema = v.pipe(
  v.object({
    adverse_media: v.optional(CIPResultSchema),
    created_at: v.optional(v.pipe(v.string(), v.description('datetime when check happened'))),
    id: v.pipe(v.string(), v.description('Your internal ID of check')),
    monitored_lists: v.optional(CIPResultSchema),
    politically_exposed_person: v.optional(CIPResultSchema),
    records: v.optional(
      v.pipe(v.string(), v.description('a json object. Example [{"text": "Record info"}]')),
    ),
    result: v.optional(CIPResultSchema),
    sanction: v.optional(CIPResultSchema),
    status: v.optional(CIPStatusSchema),
  }),
  v.description(
    'Represents the result of checking to see if the applicant is in any watchlists for a CIPInfo',
  ),
  v.metadata({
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
  }),
)

export type CIPWatchlist = v.InferOutput<typeof CIPWatchlistSchema>

export const CIPInfoSchema = v.pipe(
  v.partial(
    v.object({
      account_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('UUID of the Account instance this CIPInfo is for'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      document: CIPDocumentSchema,
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('ID of this CIPInfo'),
      ),
      identity: CIPIdentitySchema,
      kyc: CIPKYCSchema,
      photo: CIPPhotoSchema,
      provider_name: v.pipe(
        v.array(CIPProviderSchema),
        v.description('List of KYC providers this information came from'),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      watchlist: CIPWatchlistSchema,
    }),
  ),
  v.description('Customer Identification Program (CIP) information for an account applicant.'),
)

export type CIPInfo = v.InferOutput<typeof CIPInfoSchema>

export const ClosePositionErrorSchema = v.pipe(
  v.pipe(
    v.looseObject({
      available: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
          ),
        ),
      ),
      code: v.pipe(
        v.string(),
        v.description(
          'Alpaca error code, such as `"40310000"`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
        ),
      ),
      existing_qty: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
          ),
        ),
      ),
      held_for_options: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
          ),
        ),
      ),
      held_for_orders: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
          ),
        ),
      ),
      message: v.pipe(v.string(), v.description('Human-readable reason for the rejection.')),
      symbol: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
          ),
        ),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'available',
            'code',
            'existing_qty',
            'held_for_options',
            'held_for_orders',
            'message',
            'symbol',
          ].includes(key) || v.safeParse(v.string(), value).success,
      ),
    ),
  ),
  v.description(
    "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  ),
)

export type ClosePositionError = v.InferOutput<typeof ClosePositionErrorSchema>

export const CommissionTypeSchema = v.pipe(
  v.optional(v.picklist(['notional', 'qty', 'bps']), 'notional'),
  v.description(
    'An enum to select how to interpret the value provided in the commission field.\n\n- notional:\nCharge commission on a per order basis. (When the `commission_type` field is omitted from the order request, this is used as the default, except for `mleg` orders.)\nNot supported for `mleg` orders.\n\n- qty:\nCharge commission on a per qty/contract basis, pro rated.\nFor `mleg` orders, this is the only supported type and is required whenever `commission` is non-zero. Omitting `commission`, or sending `0`, is accepted as no commission. The rate is charged per option contract in the strategy.\n\n- bps:\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nCommission value in bps can have up to two decimal places.\nNot supported for `mleg` orders.',
  ),
  v.metadata({ examples: ['qty'] }),
)

export type CommissionType = v.InferOutput<typeof CommissionTypeSchema>

export const CorrespondentLimitSchema = v.partial(
  v.object({ amount_available: v.string(), amount_in_use: v.string(), amount_limit: v.string() }),
)

export type CorrespondentLimit = v.InferOutput<typeof CorrespondentLimitSchema>

export const CountryInfoSchema = v.pipe(
  v.object({
    crypto_risk_rating: v.pipe(
      v.picklist(['low', 'medium', 'high', 'restricted', 'prohibited']),
      v.description('crypto risk rating of the country'),
    ),
    crypto_supported_states: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('the state code defined by ISO 3166-2'))),
        v.description('states where Alpaca supports crypto trading'),
      ),
    ),
    full_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The full name of the country defined by ISO 3166-1'),
      v.metadata({ examples: ['Åland Islands'] }),
    ),
    securities_risk_rating: v.pipe(
      v.picklist(['low', 'medium', 'high', 'restricted', 'prohibited']),
      v.description('the securities risk rating of the country'),
    ),
  }),
  v.description('Represents the info for a country.'),
)

export type CountryInfo = v.InferOutput<typeof CountryInfoSchema>

export const CountryInfosSchema = v.pipe(
  v.record(v.string(), CountryInfoSchema),
  v.description(
    'Represents the info for countries as a map where the keys are the ISO 3166 country codes.',
  ),
)

export type CountryInfos = v.InferOutput<typeof CountryInfosSchema>

export const CreateACHRelationshipRequestSchema = v.pipe(
  v.object({
    account_owner_name: v.pipe(v.string(), v.minCodePoints(1)),
    bank_account_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('In sandbox, this still must be a valid format'),
    ),
    bank_account_type: v.pipe(
      v.picklist(['CHECKING', 'SAVINGS']),
      v.description('Must be `CHECKING` or `SAVINGS`'),
    ),
    bank_routing_number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('In sandbox, this still must be a valid format'),
    ),
    instant: v.optional(v.boolean()),
    nickname: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    processor_token: v.optional(
      v.pipe(
        v.string(),
        v.description('If using Plaid, you can specify a Plaid processor token here '),
      ),
    ),
  }),
  v.description(
    'Represents the fields used in creation of a new ACHRelationship.\n\nYou can create an ACHRelationship by passing the required fields here or if you have an account with Plaid you can use our integration with Plaid to create a relationship.\n\nPlease see the documentation [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#plaid-integration-for-bank-transfers) for more info on using Plaid with Alpaca',
  ),
)

export type CreateACHRelationshipRequest = v.InferOutput<typeof CreateACHRelationshipRequestSchema>

export const PerAccountAgreementTypeSchema = v.pipe(
  v.picklist([
    'account_agreement',
    'customer_agreement',
    'options_agreement',
    'master_securities_lending_agreement',
    'crypto_agreement',
    'dvp_customer_agreement',
    'etc_agreement',
    'joint_account_agreement',
  ]),
  v.description(
    'Per-account agreement types. These agreements are tied to a specific trading\naccount and require an `account_id`.\n',
  ),
  v.metadata({ examples: ['customer_agreement'] }),
)

export type PerAccountAgreementType = v.InferOutput<typeof PerAccountAgreementTypeSchema>

export const CreateAccountAgreementRequestSchema = v.pipe(
  v.strictObject({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The account associated with this agreement. Required for per-account agreements.',
      ),
      v.metadata({ examples: ['d7e8f9a0-b1c2-3d4e-5f67-890123456789'] }),
    ),
    agreement: PerAccountAgreementTypeSchema,
    ip_address: v.pipe(
      v.string(),
      v.description('The IP address from which the agreement was signed'),
      v.metadata({ examples: ['192.168.1.100'] }),
    ),
    party_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The party signing the agreement'),
      v.metadata({ examples: ['f47ac10b-58cc-4372-a567-0e02b2c3d479'] }),
    ),
    revision: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\n',
        ),
        v.metadata({ examples: ['19.2024.01'] }),
      ),
    ),
    signed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the agreement was signed'),
      v.metadata({ examples: ['2024-01-15T11:00:00Z'] }),
    ),
    signer_party_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
        ),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440003'] }),
      ),
    ),
  }),
  v.description(
    'Request to create a per-account agreement. Per-account agreements are tied to a\nspecific trading account and require an `account_id`.\n',
  ),
)

export type CreateAccountAgreementRequest = v.InferOutput<
  typeof CreateAccountAgreementRequestSchema
>

export const PartyAgreementTypeSchema = v.pipe(
  v.picklist([
    'margin_agreement',
    'certifications_and_resolutions_statement',
    'nasdaq_agreement',
    'nyse_agreement',
    'oauth_api_agreement',
    'opra_agreement',
    'trusted_contact_consent',
    'custodian_customer_agreement',
  ]),
  v.description(
    'Per-party agreement types. These agreements are signed at the party level\nand do not require an `account_id`.\n',
  ),
  v.metadata({ examples: ['certifications_and_resolutions_statement'] }),
)

export type PartyAgreementType = v.InferOutput<typeof PartyAgreementTypeSchema>

export const CreatePartyAgreementRequestSchema = v.pipe(
  v.strictObject({
    agreement: PartyAgreementTypeSchema,
    ip_address: v.pipe(
      v.string(),
      v.description('The IP address from which the agreement was signed'),
      v.metadata({ examples: ['10.0.0.50'] }),
    ),
    party_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The party signing the agreement'),
      v.metadata({ examples: ['e4d3c2b1-a098-7654-3210-fedcba987654'] }),
    ),
    revision: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\nNot supported for `nasdaq_agreement`, `nyse_agreement`, or `oauth_api_agreement`;\nsending `revision` for these types returns `400`, and the response omits it.\n',
        ),
        v.metadata({ examples: ['01.2024.02'] }),
      ),
    ),
    signed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the agreement was signed'),
      v.metadata({ examples: ['2024-08-18T14:00:00Z'] }),
    ),
    signer_party_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
        ),
        v.metadata({ examples: ['b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c'] }),
      ),
    ),
  }),
  v.description(
    'Request to create a per-party agreement. Per-party agreements are signed at the\nparty level and do not require an `account_id`. The `account_id` field is not allowed.\n',
  ),
)

export type CreatePartyAgreementRequest = v.InferOutput<typeof CreatePartyAgreementRequestSchema>

export const CreateAgreementRequestSchema = v.pipe(
  v.union([CreatePartyAgreementRequestSchema, CreateAccountAgreementRequestSchema]),
  v.description(
    'Request to create a signed agreement for a party.\n\nThis is a sum type with two variants:\n- `CreatePartyAgreementRequest`: for per-party agreements (no `account_id`)\n- `CreateAccountAgreementRequest`: for per-account agreements (`account_id` required)\n\nThe correct variant is determined by the agreement type and presence of `account_id`.\n',
  ),
)

export type CreateAgreementRequest = v.InferOutput<typeof CreateAgreementRequestSchema>

export const CreateBankRequestSchema = v.pipe(
  v.object({
    account_number: v.string(),
    bank_code: v.pipe(v.string(), v.description('9-Digit ABA RTN (Routing Number) or BIC')),
    bank_code_type: v.pipe(
      v.picklist(['ABA', 'BIC']),
      v.description('ABA (Domestic) or BIC (International)'),
    ),
    city: v.optional(
      v.pipe(v.string(), v.description('Only for international banks, ie if bank_code_type = BIC')),
    ),
    country: v.optional(
      v.pipe(v.string(), v.description('Only for international banks, ie if bank_code_type = BIC')),
    ),
    extra_fields: v.optional(BankAdditionalFieldsSchema),
    name: v.pipe(v.string(), v.description('Name of recipient bank')),
    postal_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
        ),
      ),
    ),
    state_province: v.optional(
      v.pipe(v.string(), v.description('Only for international banks, ie if bank_code_type = BIC')),
    ),
    street_address: v.optional(
      v.pipe(v.string(), v.description('Only for international banks, ie if bank_code_type = BIC')),
    ),
  }),
  v.description(
    'Represents the possible fields to send when creating a new associated Bank resource for an account',
  ),
)

export type CreateBankRequest = v.InferOutput<typeof CreateBankRequestSchema>

export const CreateCryptoTransferRequestSchema = v.object({
  address: v.pipe(v.string(), v.description('The destination wallet address')),
  amount: v.pipe(
    v.string(),
    v.description(
      "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
    ),
  ),
  asset: v.string(),
  chain: v.optional(
    v.pipe(
      v.picklist(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']),
      v.description('Optional chain identifier. The blockchain network used for the withdrawal.'),
    ),
  ),
})

export type CreateCryptoTransferRequest = v.InferOutput<typeof CreateCryptoTransferRequestSchema>

export const FundingDetailPaymentTypeSchema = v.pipe(
  v.picklist(['swift_wire', 'local_rails']),
  v.description('Status:\n * `swift_wire`: SWIFT wire\n * `local_rails`: Local scheme\n'),
)

export type FundingDetailPaymentType = v.InferOutput<typeof FundingDetailPaymentTypeSchema>

export const CreateFundingWalletWithdrawalRequestSchema = v.object({
  desired_currency: v.optional(v.string()),
  fee_inclusive: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
    ),
  ),
  payment_type: v.optional(FundingDetailPaymentTypeSchema),
  usd_amount: v.optional(v.string()),
})

export type CreateFundingWalletWithdrawalRequest = v.InferOutput<
  typeof CreateFundingWalletWithdrawalRequestSchema
>

export const CreateIFTransferRequestSchema = v.pipe(
  v.object({ account_no: v.string(), amount: v.string(), source_account_no: v.string() }),
  v.description('Request to create a new instant funding transfer\n'),
)

export type CreateIFTransferRequest = v.InferOutput<typeof CreateIFTransferRequestSchema>

export const SettlementAccountSchema = v.object({
  account_number: v.pipe(
    v.string(),
    v.description('The account number of the client account to settle\n'),
  ),
  amount: v.string(),
  transmitter_info: TransmitterInfoSchema,
})

export type SettlementAccount = v.InferOutput<typeof SettlementAccountSchema>

export const JITAssetClassSchema = v.pipe(
  v.picklist(['crypto', 'us_equity']),
  v.description(
    'Values:\n * `crypto`: Used to identify a crypto only account\n * `us_equity`: Used to identify an account that trades US equities, or both crypto and\n  US equities.\n',
  ),
)

export type JITAssetClass = v.InferOutput<typeof JITAssetClassSchema>

export const CreateJITSettlementRequestSchema = v.pipe(
  v.object({
    accounts: v.array(SettlementAccountSchema),
    additional_info: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
        ),
      ),
    ),
    asset_class: JITAssetClassSchema,
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the settlement. All accounts identified should have this base currency.\n',
      ),
    ),
  }),
  v.description(
    'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account.\n',
  ),
)

export type CreateJITSettlementRequest = v.InferOutput<typeof CreateJITSettlementRequestSchema>

export const JournalEntryTypeSchema = v.pipe(
  v.picklist(['JNLC', 'JNLS']),
  v.description(
    'This enum represents the various kinds of Journal alpaca supports.\n\nCurrent values are:\n\n- **JNLC**\n\n  Journal Cash between accounts\n\n- **JNLS**\n\n  Journal Securities between accounts',
  ),
)

export type JournalEntryType = v.InferOutput<typeof JournalEntryTypeSchema>

export const CreateJournalRequestSchema = v.pipe(
  v.object({
    amount: v.optional(v.pipe(v.string(), v.description('Required if `entry_type` = `JNLC`'))),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          'Max 1024 characters. Can include fixtures for amounts that are above the transaction limit',
        ),
      ),
    ),
    entry_type: JournalEntryTypeSchema,
    from_account: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The account_id you wish to journal from'),
    ),
    qty: v.optional(v.pipe(v.string(), v.description('Required if `entry_type` = `JNLS`'))),
    symbol: v.optional(v.pipe(v.string(), v.description('Required if `entry_type` = `JNLS`'))),
    to_account: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('The account_id you wish to journal to'),
    ),
    transmitter_account_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        ),
      ),
    ),
    transmitter_address: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        ),
      ),
    ),
    transmitter_financial_institution: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        ),
      ),
    ),
    transmitter_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        ),
      ),
    ),
    transmitter_timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        ),
      ),
    ),
  }),
  v.description(
    'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a Journal\n\nFixture Rules\n\n- No Fixtures\n  - anything below limit is executed immediately\n  - anything above limit is pending until executed at EOD,\n- With Fixtures\n  - any status = rejected will be rejected EOD\n  - any status = pending will be pending forever',
  ),
  v.metadata({
    examples: [
      {
        amount: '51',
        description: 'Move cash to a customer account',
        entry_type: 'JNLC',
        from_account: '7c891489-574f-4f9a-82f0-4082a07f4736',
        to_account: '2d47a229-0c25-40a2-8cc7-b2c8821ff93a',
      },
    ],
  }),
)

export type CreateJournalRequest = v.InferOutput<typeof CreateJournalRequestSchema>

export const PositionIntentSchema = v.pipe(
  v.picklist(['buy_to_open', 'buy_to_close', 'sell_to_open', 'sell_to_close']),
  v.description('Represents the desired position strategy.'),
  v.metadata({ examples: ['buy_to_open'] }),
)

export type PositionIntent = v.InferOutput<typeof PositionIntentSchema>

export const OrderSideSchema = v.pipe(
  v.picklist(['buy', 'sell']),
  v.description(
    'Represents what side of the transaction an order was on. Required for all order classes except for `mleg`.',
  ),
  v.metadata({ examples: ['buy'] }),
)

export type OrderSide = v.InferOutput<typeof OrderSideSchema>

export const MLegOrderLegSchema = v.pipe(
  v.object({
    position_intent: v.optional(PositionIntentSchema),
    ratio_qty: v.pipe(
      v.string(),
      v.description(
        'proportional quantity of this leg in relation to the overall multileg order qty',
      ),
      v.metadata({ examples: ['1'] }),
    ),
    side: v.optional(OrderSideSchema),
    symbol: v.pipe(v.string(), v.description('symbol or asset ID to identify the asset to trade')),
  }),
  v.description(
    'Represents an individual leg of a multileg options order.\n\n`commission`, `commission_type`, and `commission_bps` are ignored on a leg and have no effect. Set `commission` and `commission_type` on the parent order.',
  ),
)

export type MLegOrderLeg = v.InferOutput<typeof MLegOrderLegSchema>

export const OrderClassSchema = v.pipe(
  v.picklist(['simple', 'bracket', 'oco', 'oto', 'mleg', '']),
  v.description(
    'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
  ),
  v.metadata({ examples: [''] }),
)

export type OrderClass = v.InferOutput<typeof OrderClassSchema>

export const TimeInForceSchema = v.pipe(
  v.picklist(['day', 'gtc', 'opg', 'cls', 'ioc', 'fok']),
  v.description(
    'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled.',
  ),
  v.metadata({ examples: ['gtc'] }),
)

export type TimeInForce = v.InferOutput<typeof TimeInForceSchema>

export const OrderTypeSchema = v.pipe(
  v.picklist(['market', 'limit', 'stop', 'stop_limit', 'trailing_stop']),
  v.description(
    "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Options Multileg trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
  ),
  v.metadata({ examples: ['market'] }),
)

export type OrderType = v.InferOutput<typeof OrderTypeSchema>

export const CreateOrderRequestSchema = v.object({
  advanced_instructions: v.optional(AdvancedInstructionsSchema),
  client_order_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description(
        'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
      ),
      v.metadata({ examples: ['eb9e2aaa-f71a-4f51-b5b4-52a6c565dad4'] }),
    ),
  ),
  commission: v.optional(
    v.pipe(
      v.string(),
      v.description('The commission you want to collect from the user.'),
      v.metadata({ examples: ['1.0'] }),
    ),
  ),
  commission_bps: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
      ),
      v.metadata({ examples: ['10'], deprecated: true }),
    ),
  ),
  commission_type: v.optional(CommissionTypeSchema),
  extended_hours: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  instructions: v.optional(v.string()),
  legs: v.optional(
    v.pipe(
      v.pipe(v.array(MLegOrderLegSchema), v.maxLength(4)),
      v.description('list of order legs (<= 4)'),
    ),
  ),
  limit_price: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
      ),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  notional: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
      ),
      v.metadata({ examples: ['3'] }),
    ),
  ),
  order_class: v.optional(OrderClassSchema),
  position_intent: v.optional(PositionIntentSchema),
  qty: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
      ),
      v.metadata({ examples: ['4.124'] }),
    ),
  ),
  side: v.optional(OrderSideSchema),
  source: v.optional(v.string()),
  stop_loss: v.optional(
    v.pipe(
      v.partial(
        v.object({
          limit_price: v.pipe(v.string(), v.metadata({ examples: ['3.14'] })),
          stop_price: v.pipe(v.string(), v.metadata({ examples: ['3.14'] })),
        }),
      ),
      v.description('Takes in a string/number values for stop_price and limit_price'),
    ),
  ),
  stop_price: v.optional(
    v.pipe(
      v.string(),
      v.description('Required if type is stop or stop_limit'),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  subtag: v.optional(v.string()),
  swap_fee_bps: v.optional(v.string()),
  symbol: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
      ),
      v.metadata({ examples: ['AAPL'] }),
    ),
  ),
  take_profit: v.optional(
    v.pipe(
      v.partial(v.object({ limit_price: v.pipe(v.string(), v.metadata({ examples: ['3.14'] })) })),
      v.description('Takes in a string/number value for limit_price'),
    ),
  ),
  time_in_force: TimeInForceSchema,
  trail_percent: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'If type is trailing_stop, then one of trail_price or trail_percent is required',
      ),
      v.metadata({ examples: ['5.0'] }),
    ),
  ),
  trail_price: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'If type is trailing_stop, then one of trail_price or trail_percent is required',
      ),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  type: OrderTypeSchema,
})

export type CreateOrderRequest = v.InferOutput<typeof CreateOrderRequestSchema>

export const SettlementTransferSchema = v.object({
  instant_transfer_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  transmitter_info: TransmitterInfoSchema,
})

export type SettlementTransfer = v.InferOutput<typeof SettlementTransferSchema>

export const CreateSettlementRequestSchema = v.pipe(
  v.object({
    additional_info: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
        ),
      ),
    ),
    transfers: v.array(SettlementTransferSchema),
  }),
  v.description(
    'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account as well as the transmitter information.\n',
  ),
)

export type CreateSettlementRequest = v.InferOutput<typeof CreateSettlementRequestSchema>

export const CreateSimulatedIncomingWireRequestSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.string(),
      v.description('Amount of the incoming wire. Must be greater than 0.'),
      v.metadata({ examples: ['1000.00'] }),
    ),
    currency: v.optional(CurrencySchema),
    delay_until: v.optional(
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
          'Accepted and returned in the response, but not currently used. The wire is processed on the next worker run regardless of this value.',
        ),
        v.metadata({ examples: ['2026-11-10T14:00:00Z'] }),
      ),
    ),
    wire_instructions: v.pipe(
      v.pipe(v.string(), v.regex(/FFC [0-9A-Za-z]{4}[-\s]?[0-9A-Za-z]{9}/)),
      v.description(
        'Must contain an FFC (For Further Credit) string identifying the destination account, in the form `FFC <correspondent>-<account_number>`. The hyphen can also be a space or omitted. Text before or after the FFC string is ignored.\n\n`<correspondent>` must be your 4-character correspondent code, and `<account_number>` must be the 9-character account number of one of your accounts. Only the first 9 characters after the correspondent code are read as the account number.',
      ),
      v.metadata({ examples: ['FFC TEST-123456789'] }),
    ),
  }),
  v.description(
    'Request body for simulating an incoming wire transfer in the sandbox environment.\n\n`currency` defaults to `USD` when omitted and must match the base currency of the destination account. Supported currencies are `AUD`, `CAD`, `CHF`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `TRY`, and `USD`. Other currencies are rejected with `422`.',
  ),
)

export type CreateSimulatedIncomingWireRequest = v.InferOutput<
  typeof CreateSimulatedIncomingWireRequestSchema
>

export const TransferDirectionSchema = v.pipe(
  v.picklist(['INCOMING', 'OUTGOING']),
  v.description(
    "- **INCOMING**\nFunds incoming to user's account (deposit).\n- **OUTGOING**\nFunds outgoing from user's account (withdrawal).\n",
  ),
  v.metadata({ examples: ['INCOMING'] }),
)

export type TransferDirection = v.InferOutput<typeof TransferDirectionSchema>

export const FeePaymentMethodSchema = v.pipe(
  v.picklist(['user', 'invoice']),
  v.description(
    'Only outgoing wire fees are currently supported for automated processing.\n\n\n**user**\tThe end user will pay any applicable fees\n**invoice**\tAny applicable fees will be billed to the client in the following monthly invoice',
  ),
)

export type FeePaymentMethod = v.InferOutput<typeof FeePaymentMethodSchema>

export const TransferIRATaxWithholdingSchema = v.partial(
  v.object({
    fed_pct: v.pipe(v.string(), v.metadata({ examples: ['10.25'] })),
    state_pct: v.pipe(v.string(), v.metadata({ examples: ['8.25'] })),
  }),
)

export type TransferIRATaxWithholding = v.InferOutput<typeof TransferIRATaxWithholdingSchema>

export const TransferIRASchema = v.pipe(
  v.partial(
    v.object({
      distribution_reason: v.pipe(v.string(), v.metadata({ examples: ['normal'] })),
      tax_withholding: TransferIRATaxWithholdingSchema,
      tax_year: v.pipe(v.string(), v.metadata({ examples: ['2024'] })),
    }),
  ),
  v.description('This field is used for IRA Account only'),
)

export type TransferIRA = v.InferOutput<typeof TransferIRASchema>

export const TransferTypeSchema = v.pipe(
  v.picklist(['ach', 'wire']),
  v.description(
    '- **ach**\nTransfer via ACH (US Only). Supports both `INCOMING` (deposit) and `OUTGOING` (withdrawal) directions.\n- **wire**\nTransfer via wire. `OUTGOING` (withdrawal) only.\n',
  ),
  v.metadata({ examples: ['ach'] }),
)

export type TransferType = v.InferOutput<typeof TransferTypeSchema>

export const CreateTransferRequestSchema = v.pipe(
  v.object({
    additional_information: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Additional details for when type = `wire`')),
    ),
    amount: v.pipe(v.string(), v.description('Must be > 0.00')),
    bank_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
        ),
      ),
    ),
    direction: TransferDirectionSchema,
    fee_payment_method: v.optional(FeePaymentMethodSchema),
    ira: v.optional(TransferIRASchema),
    relationship_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
        ),
      ),
    ),
    transfer_type: TransferTypeSchema,
  }),
  v.description(
    '[See main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#creating-a-transfer-entity)',
  ),
)

export type CreateTransferRequest = v.InferOutput<typeof CreateTransferRequestSchema>

export const CreateWatchlistRequestSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The watchlist name')),
    symbols: v.pipe(
      v.array(
        v.pipe(v.string(), v.metadata({ examples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'] })),
      ),
      v.description(
        'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
      ),
    ),
  }),
  v.description(
    'This model represents the fields you can specify when Creating or Updating/Replacing a Watchlist',
  ),
)

export type CreateWatchlistRequest = v.InferOutput<typeof CreateWatchlistRequestSchema>

export const CryptoTransferStatusSchema = v.pipe(
  v.picklist(['PROCESSING', 'FAILED', 'COMPLETE']),
  v.metadata({ examples: ['PROCESSING'] }),
)

export type CryptoTransferStatus = v.InferOutput<typeof CryptoTransferStatusSchema>

export const CryptoTransferSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description('Amount of transfer denominated in the underlying crypto asset'),
      ),
      asset: v.pipe(
        v.string(),
        v.description('Symbol of crypto asset for given transfer (e.g. BTC)'),
      ),
      chain: v.pipe(v.string(), v.description('Underlying network for given transfer')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when transfer was created'),
      ),
      direction: TransferDirectionSchema,
      fees: v.string(),
      from_address: v.pipe(v.string(), v.description('Originating address of the transfer')),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The crypto transfer ID'),
      ),
      network_fee: v.string(),
      status: CryptoTransferStatusSchema,
      to_address: v.pipe(v.string(), v.description('Destination address of the transfer')),
      tx_hash: v.pipe(v.string(), v.description('On-chain transaction hash (e.g. 0xabc...xyz)')),
      usd_value: v.pipe(v.string(), v.description('Equivalent USD value at time of transfer')),
    }),
  ),
  v.description(
    "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
  ),
)

export type CryptoTransfer = v.InferOutput<typeof CryptoTransferSchema>

export const CryptoWalletSchema = v.partial(
  v.object({
    address: v.string(),
    chain: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp (RFC3339) of account creation.'),
    ),
  }),
)

export type CryptoWallet = v.InferOutput<typeof CryptoWalletSchema>

export const DailyCashInterestSchema = v.partial(
  v.object({
    account_accrued_interest: v.pipe(v.string(), v.metadata({ examples: ['1.2152'] })),
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['02e5c5ba-36d2-467a-8699-81dc24271291'] }),
    ),
    account_rate_bps: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [423] })),
    apr_tier_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['13d149c8-d620-43e0-978b-88af8abb2ef1'] }),
    ),
    apr_tier_name: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
    cash_balance: v.pipe(v.string(), v.metadata({ examples: ['10485.76'] })),
    correspondent_fee: v.pipe(v.string(), v.metadata({ examples: ['0.0718'] })),
    correspondent_rate_bps: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
    currency: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2024-09-27'] }),
    ),
  }),
)

export type DailyCashInterest = v.InferOutput<typeof DailyCashInterestSchema>

export const DailyTradingLimitSchema = v.pipe(
  v.partial(
    v.object({
      cash_held: v.pipe(
        v.string(),
        v.description(
          'Cash reserved for open cash-secured put positions. Only present in the response when the correspondent has at least one open cash-secured put; the field is omitted from the response otherwise (including for options-enabled correspondents with no open cash-secured puts).',
        ),
        v.metadata({ examples: ['20000'] }),
      ),
      correspondent: v.pipe(
        v.string(),
        v.description('The correspondent code the limits apply to.'),
        v.metadata({ examples: ['EXMP'] }),
      ),
      daily_net_limit: v.pipe(
        v.string(),
        v.description(
          'The daily net buying limit for the correspondent; further buying is halted once the in_use_limit limit reaches this value.',
        ),
        v.metadata({ examples: ['1000000'] }),
      ),
      executed_buys: v.pipe(
        v.string(),
        v.description(
          'Cumulative cash value of executed buy activity contributing to the in-use limit since the last reset.',
        ),
        v.metadata({ examples: ['55'] }),
      ),
      executed_sells: v.pipe(
        v.string(),
        v.description(
          'Cumulative cash value of executed sell activity offsetting the in-use limit since the last reset.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      in_use_limit: v.pipe(
        v.string(),
        v.description(
          'Real-time net amount currently consuming the daily limit. Equal to `executed_buys` − `executed_sells` + `open_buys` − `open_sells` (+ `cash_held` when a cash-secured put is open). Resets at the start of the next trading day at 8.00 PM ET.',
        ),
        v.metadata({ examples: ['55'] }),
      ),
      open_buys: v.pipe(
        v.string(),
        v.description(
          'Reserved cash value of currently open buy orders (limit price for limit orders, notional or estimated mid for market orders) contributing to the in-use limit.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      open_sells: v.pipe(
        v.string(),
        v.description(
          'Reserved cash value of currently open sell orders offsetting the in-use limit.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
    }),
  ),
  v.description(
    'Correspondent-level daily net buying limit and the real-time amount currently consuming it.',
  ),
)

export type DailyTradingLimit = v.InferOutput<typeof DailyTradingLimitSchema>

export const DemoFundingTransferSchema = v.partial(
  v.object({
    amount: v.string(),
    currency: v.string(),
    receiver_account_number: v.string(),
    receiver_routing_code: v.string(),
  }),
)

export type DemoFundingTransfer = v.InferOutput<typeof DemoFundingTransferSchema>

export const DoNotExerciseRequestSchema = v.pipe(
  v.object({}),
  v.description(
    'Request to submit a do-not-exercise (DNE) instruction for an option contract for an account.\nThe request body is empty. A successful request will mark the entire position as do not exercise.',
  ),
)

export type DoNotExerciseRequest = v.InferOutput<typeof DoNotExerciseRequestSchema>

export const DoNotExerciseResponseSchema = v.pipe(
  v.object({}),
  v.description(
    'Response to a do-not-exercise request.\nA 200 response indicates that the entire position is set as do not exercise.\nThe response body is empty.',
  ),
)

export type DoNotExerciseResponse = v.InferOutput<typeof DoNotExerciseResponseSchema>

export const EoDCashInterestReportResponseSchema = v.partial(
  v.object({
    interest: v.array(DailyCashInterestSchema),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['293639be-8807-423f-b00d-68c781e8bb56'] }),
    ),
  }),
)

export type EoDCashInterestReportResponse = v.InferOutput<
  typeof EoDCashInterestReportResponseSchema
>

export const ErrorSchema = v.object({
  code: v.pipe(
    v.number(),
    v.description(
      'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
    ),
  ),
  message: v.pipe(v.string(), v.description('Human-readable reason for the rejection.')),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ExerciseRequestSchema = v.pipe(
  v.partial(
    v.object({
      commission: v.pipe(
        v.string(),
        v.description('The commission you want to collect from the user. (notional amount)'),
        v.metadata({ examples: ['0.25'] }),
      ),
      qty: v.pipe(
        v.string(),
        v.description(
          'The number of contracts to exercise. If not provided, all contracts will be exercised.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
    }),
  ),
  v.description(
    'Request to exercise an option contract for an account.\nThis can be omitted or left empty, but it also allows for optionally charging a commission for exercising or\nspecifying a specific quantity of contracts to exercise (rather than the full quantity of contracts held).',
  ),
)

export type ExerciseRequest = v.InferOutput<typeof ExerciseRequestSchema>

export const ExerciseResponseSchema = v.pipe(
  v.partial(
    v.object({
      qty_exercised: v.pipe(
        v.string(),
        v.description('The total quantity of contracts exercised.'),
      ),
      qty_remaining: v.pipe(
        v.string(),
        v.description('The total quantity of contracts remaining after the exercise.'),
      ),
    }),
  ),
  v.description(
    'Response to an exercise request.\nThis will return the total quantity of contracts exercised as well as the quantity of remaining contracts.',
  ),
)

export type ExerciseResponse = v.InferOutput<typeof ExerciseResponseSchema>

export const FPSLInterestSchema = v.pipe(
  v.object({
    customer: v.pipe(
      v.string(),
      v.description('The interest accrued by the customer.'),
      v.metadata({ examples: ['1.23'] }),
    ),
    partner: v.pipe(
      v.string(),
      v.description('The interest accrued by the partner.'),
      v.metadata({ examples: ['1.65'] }),
    ),
  }),
  v.description(
    'FPSL interest split between the customer and the partner.\nInterest may be adjusted retroactively at any time until interests are finalized for the month.\n',
  ),
)

export type FPSLInterest = v.InferOutput<typeof FPSLInterestSchema>

export const FPSLAnalyticsLoansResponseSchema = v.pipe(
  v.object({
    account_number: v.pipe(
      v.string(),
      v.description("Account's number at Alpaca"),
      v.metadata({ examples: ['286873545'] }),
    ),
    in_progress_lending_activities: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of FPSL lending activities currently in progress for the account.'),
      v.metadata({ examples: [2] }),
    ),
    interest: v.pipe(
      FPSLInterestSchema,
      v.description(
        'The accumulated interest totals for all loans in the date range.\nTotals may be adjusted retroactively at any time until interests are finalized for the month.\n',
      ),
      v.metadata({ examples: [{ customer: '8.61', partner: '11.55' }] }),
    ),
    total_lending_activities: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The total number of FPSL lending activities for the account within the specified date range.',
      ),
      v.metadata({ examples: [7] }),
    ),
  }),
  v.description(
    'Aggregated FPSL interest and loan-activity counts for one account over a date range.\n',
  ),
)

export type FPSLAnalyticsLoansResponse = v.InferOutput<typeof FPSLAnalyticsLoansResponseSchema>

export const FPSLErrorSchema = v.pipe(
  v.partial(
    v.object({ message: v.pipe(v.string(), v.metadata({ examples: ['Internal Server Error'] })) }),
  ),
  v.description('FPSL API error response'),
)

export type FPSLError = v.InferOutput<typeof FPSLErrorSchema>

export const FPSLLoanSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description("Account's ID at Alpaca"),
      v.metadata({ examples: ['06d83e79-5bea-4ce9-a362-a25251a700ec'] }),
    ),
    account_number: v.pipe(
      v.string(),
      v.description("Account's number at Alpaca"),
      v.metadata({ examples: ['286873545'] }),
    ),
    collateral: v.pipe(
      v.string(),
      v.description('The collateral posted for the loan.'),
      v.metadata({ examples: ['1161.015'] }),
    ),
    correspondent: v.pipe(
      v.string(),
      v.description("Account's correspondent"),
      v.metadata({ examples: ['LPCA'] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2025-03-21'] }),
    ),
    interest: v.optional(
      v.pipe(
        FPSLInterestSchema,
        v.description(
          "The loan's interest details.\nPlease note that the object might not be set if interest has not yet been calculated for the loan.\nAdditionally, interest details may be adjusted retroactively at any time until interests are finalized for the month.\nThe loan's changed `updated_at` field can indicate such an adjustment.\n",
        ),
      ),
    ),
    market_value: v.pipe(
      v.string(),
      v.description('The total market value of the shares on loan.'),
      v.metadata({ examples: ['1138.25'] }),
    ),
    quantity: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The number of shares in the loan. This may be less than the total number of eligible shares held by the account.',
      ),
      v.metadata({ examples: [5] }),
    ),
    symbol: v.pipe(
      v.string(),
      v.description('Stock/Ticker symbol of a stock or security'),
      v.metadata({ examples: ['AAPL'] }),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Timestamp of the last update to this loan in RFC-3339 format with microsecond precision with timezone.\nAn updated value may indicate adjusted interest values.\n',
        ),
        v.metadata({ examples: ['2025-03-21T15:54:19.857034+01:00'] }),
      ),
    ),
  }),
  v.description('A loan of a security by an account on a date.'),
)

export type FPSLLoan = v.InferOutput<typeof FPSLLoanSchema>

export const FPSLTierSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp the FPSL tier was created, in RFC 3339 format.'),
      v.metadata({ examples: ['2024-09-16T20:06:32.207729Z'] }),
    ),
    customer_split: v.pipe(
      v.number(),
      v.description(
        'Percentage of the customer split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
      ),
      v.metadata({ examples: [0.25] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier of the FPSL tier'),
      v.metadata({ examples: ['150df7eb-31e7-46b3-8848-a54ca21ff3bc'] }),
    ),
    market: v.pipe(
      v.string(),
      v.description('The market of the FPSL tier'),
      v.metadata({ examples: ['US'] }),
    ),
    partner_split: v.pipe(
      v.number(),
      v.description(
        'Percentage of the partner split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
      ),
      v.metadata({ examples: [0.3] }),
    ),
    tier_name: v.pipe(
      v.string(),
      v.description('The name of the FPSL tier'),
      v.metadata({ examples: ['gold'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp of the last update to the FPSL tier, in RFC 3339 format.'),
      v.metadata({ examples: ['2024-09-16T20:06:32.207729Z'] }),
    ),
  }),
)

export type FPSLTier = v.InferOutput<typeof FPSLTierSchema>

export const FeePaymentTypeSchema = v.pipe(
  v.literal('invoice'),
  v.description('Status:\n * `invoice`\n'),
)

export type FeePaymentType = v.InferOutput<typeof FeePaymentTypeSchema>

export const FeeTypeSchema = v.pipe(
  v.picklist([
    'withdrawal_fee',
    'fx_fee',
    'network_fee',
    'deposit_fee',
    'ach_return_fee',
    'parnter_fee',
    'alpaca_fee',
  ]),
  v.description(
    'Status:\n  * `withdrawal_fee`: Withdrawal fee\n  * `fx_fee`: FX Fee\n  * `network_fee`\n  * `deposit_fee`\n  * `ach_return_fee`\n  * `parnter_fee`\n  * `alpaca_fee`\n',
  ),
)

export type FeeType = v.InferOutput<typeof FeeTypeSchema>

export const FundingDetailRoutingCodeTypeSchema = v.pipe(
  v.picklist(['BIC', 'ACH_ROUTING', 'ABA', 'ROUTING', 'SORT_CODE']),
  v.description(
    'Status:\n * `BIC`: bic_swift\n * `ACH`: ach_routing_code\n * `ABA`: aba\n * `ROUTING`: routing_code\n * `SORT_CODE`: sort_code\n',
  ),
)

export type FundingDetailRoutingCodeType = v.InferOutput<typeof FundingDetailRoutingCodeTypeSchema>

export const FundingDetailSchema = v.pipe(
  v.partial(
    v.object({
      account_holder_name: v.string(),
      account_number: v.string(),
      account_number_type: v.string(),
      bank_address: v.string(),
      bank_country: v.string(),
      bank_name: v.string(),
      currency: v.string(),
      payment_type: FundingDetailPaymentTypeSchema,
      routing_code: v.string(),
      routing_code_type: FundingDetailRoutingCodeTypeSchema,
    }),
  ),
  v.description(
    'Gets funding details that can be used to settle and collect funds in each available currency.\n',
  ),
)

export type FundingDetail = v.InferOutput<typeof FundingDetailSchema>

export const FundingWalletRecipientBankSchema = v.partial(
  v.object({
    account_number: v.pipe(v.string(), v.description('Bank account number.')),
    bic_swift: v.pipe(v.string(), v.description('BIC/SWIFT code')),
    city: v.pipe(v.string(), v.description('City')),
    company_name: v.string(),
    country: v.pipe(v.string(), v.description('Two-letter ISO country code.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the beneficiary record was created.'),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        "Currency in which money is held in the beneficiary's bank account. Three-digit currency code.",
      ),
    ),
    first_name: v.string(),
    iban: v.pipe(v.string(), v.description('IBAN code')),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    last_name: v.string(),
    payment_types: v.array(FundingDetailPaymentTypeSchema),
    postal_code: v.pipe(v.string(), v.description('Postal code')),
    routing_code: v.pipe(v.string(), v.description('Value for "routing_code_type".')),
    routing_code_type: v.pipe(v.string(), v.description('Local payment routing system.')),
    state_or_province: v.pipe(v.string(), v.description('State or province.')),
    street_address: v.string(),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the beneficiary record was last updated.'),
    ),
  }),
)

export type FundingWalletRecipientBank = v.InferOutput<typeof FundingWalletRecipientBankSchema>

export const FundingWalletTransferDirectionSchema = v.pipe(
  v.picklist(['incoming', 'outgoing']),
  v.description('Status:\n * `incoming`: incoming amount\n * `outgoing`: outgoing amount\n'),
)

export type FundingWalletTransferDirection = v.InferOutput<
  typeof FundingWalletTransferDirectionSchema
>

export const TransferFeeSchema = v.object({
  amount: v.string(),
  currency: CurrencySchema,
  payment_type: FeePaymentTypeSchema,
  type: FeeTypeSchema,
})

export type TransferFee = v.InferOutput<typeof TransferFeeSchema>

export const FundingWalletTransferStatusSchema = v.pipe(
  v.picklist(['PENDING', 'CANCELED', 'EXECUTED', 'FAILED', 'COMPLETE']),
  v.description(
    'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETE`: Transfer has settled\n',
  ),
)

export type FundingWalletTransferStatus = v.InferOutput<typeof FundingWalletTransferStatusSchema>

export const UsdSchema = v.object({ amount: v.string() })

export type Usd = v.InferOutput<typeof UsdSchema>

export const FundingWalletTransferSchema = v.partial(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    direction: FundingWalletTransferDirectionSchema,
    fees: v.array(TransferFeeSchema),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    original_amount: v.pipe(
      v.string(),
      v.description(
        '**Deprecation notice:**\nUse `total_amount` for the actual amount debited from the account.\n\nSince: 2026-09-22\nSunset: 2026-12-21\n\n---\n\nThe amount you should expect to receive, calculated as requested amount - fees.',
      ),
      v.metadata({ deprecated: true }),
    ),
    original_currency: v.pipe(
      v.string(),
      v.description('The currency of the withdrawn amount, 3-letter ISO code'),
    ),
    payment_type: FundingDetailPaymentTypeSchema,
    requested_amount: v.pipe(
      v.string(),
      v.description('The amount requested when the transfer was created.'),
    ),
    status: FundingWalletTransferStatusSchema,
    total_amount: v.pipe(
      v.string(),
      v.description(
        'The total amount moved for the transfer. For outgoing transfers with fees added on top, this is the requested amount plus fees (the total debited from the account). For fee-inclusive outgoing withdrawals, fees are taken out of the requested amount, so this equals requested_amount. For incoming transfers, this is the requested amount credited to the account.',
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    usd: UsdSchema,
  }),
)

export type FundingWalletTransfer = v.InferOutput<typeof FundingWalletTransferSchema>

export const IFFeeTypeSchema = v.pipe(
  v.picklist(['partner', 'alpaca']),
  v.description(
    'Status:\n * `partner`: The fee on a transfer that was allocated to the partner\n * `alpaca`: The fee on a transfer that was allocated to Alpaca\n',
  ),
)

export type IFFeeType = v.InferOutput<typeof IFFeeTypeSchema>

export const IFFeeSchema = v.object({
  amount: v.string(),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  type: IFFeeTypeSchema,
})

export type IFFee = v.InferOutput<typeof IFFeeSchema>

export const IPOEventSchema = v.pipe(
  v.object({
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The account this event applies to. Only populated for `Allocation` events; omitted for system-wide verbs (`Offering`, `OfferingUpdate`, `Prospectus`, `SixtyMinMail`, `OfferingCancellation`).\n',
        ),
      ),
    ),
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp the event was emitted by the streaming service.'),
    ),
    correspondent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The correspondent that owns the account. Only populated for `Allocation` events.\n',
        ),
        v.metadata({ examples: ['COR1'] }),
      ),
    ),
    event_id: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description(
        'Lexically sortable, monotonically increasing identifier for this event. Use this value with `since_id`/`until_id` to resume the stream from a known point.',
      ),
    ),
    offering_reference: v.pipe(
      v.string(),
      v.description(
        'The IPO offering this event refers to. Use this value with `GET /v1/ipos/{offering_reference}` to fetch the full offering metadata.\n',
      ),
      v.metadata({ examples: ['FI111225'] }),
    ),
    payload: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Verb-specific payload. The shape varies by `verb` - see schema description and `components/examples` for the structure of each. **Omitted entirely for `OfferingCancellation`.**\n',
        ),
      ),
    ),
    received_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "Timestamp the upstream event was first received by Alpaca's IPO ingestion pipeline (before fanout).",
      ),
    ),
    verb: v.pipe(
      v.picklist([
        'Allocation',
        'Offering',
        'OfferingUpdate',
        'Prospectus',
        'SixtyMinMail',
        'OfferingCancellation',
      ]),
      v.description('The IPO event type. Determines the shape of `payload`.'),
    ),
  }),
  v.description(
    'Represents an IPO offering lifecycle event delivered over the IPO events streaming API (`/v2/events/ipos`).\n\nIPO events come in six `verb` types:\n- **`Offering`** - initial publication of an offering. The `payload` carries `name`, `available_to_order`, `ticker_symbol`, `min_price`, `max_price` (and optional `source`).\n- **`OfferingUpdate`** - update to a previously published offering. The `payload` shape is identical to `Offering`.\n- **`Prospectus`** - prospectus document is now available. The `payload` carries `prospectus_url` and `subject`.\n- **`SixtyMinMail`** - 60-minute pricing window has opened, no new orders accepted. The `payload` carries `sixty_minute_expiration_time` and `subject`.\n- **`Allocation`** - final allocation result for a specific account. The `payload` carries `cusip_id`, `final_price`, `allocated_shares`, `allocated_amount`, `subject`. **This is the only verb that is account-scoped**: `account_id` and `correspondent` are populated.\n- **`OfferingCancellation`** - offering was cancelled. **No `payload` is present.**\n\nSee the example payloads below for a concrete example per verb.\n',
  ),
  v.metadata({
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
  }),
)

export type IPOEvent = v.InferOutput<typeof IPOEventSchema>

export const IPOOfferingSchema = v.pipe(
  v.object({
    anticipated_shares: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Anticipated total share count for the offering, when known.'),
      ),
    ),
    availability: v.pipe(
      v.picklist(['available', 'not_available', 'closed']),
      v.description(
        'Whether the offering is currently accepting orders.\n- `available` - accepting new orders.\n- `not_available` - not yet open for orders.\n- `closed` - no longer accepting orders.\n\nNote: the IPO Events Stream uses a different casing for the analogous `payload.available_to_order` field on `Offering`/`OfferingUpdate` events (`Available`, `NotAvailable`, `Closed`).\n',
      ),
      v.metadata({ examples: ['available'] }),
    ),
    cusip_id: v.optional(
      v.pipe(
        v.string(),
        v.description('CUSIP identifier of the offering.'),
        v.metadata({ examples: ['123456789'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A longer human-readable description of the offering, when available.'),
      ),
    ),
    ipo_reference: v.pipe(
      v.string(),
      v.description(
        'The unique offering identifier used across the IPO Events Stream and `/v1/ipos/{offering_reference}`. Note that this value is also used as the path parameter, where it is named `offering_reference`.\n',
      ),
      v.metadata({ examples: ['FI111225'] }),
    ),
    logo_small: v.optional(
      v.pipe(v.string(), v.description('URL to a small logo asset for the issuer.')),
    ),
    max_price: v.pipe(
      v.string(),
      v.description('Upper bound of the indicated price range.'),
      v.metadata({ examples: ['42'] }),
    ),
    max_ticket_size: v.optional(v.pipe(v.string(), v.description('Maximum allowed order amount.'))),
    min_price: v.pipe(
      v.string(),
      v.description('Lower bound of the indicated price range.'),
      v.metadata({ examples: ['42'] }),
    ),
    min_ticket_size: v.optional(v.pipe(v.string(), v.description('Minimum allowed order amount.'))),
    name: v.pipe(
      v.string(),
      v.description('The official name of the offering.'),
      v.metadata({ examples: ['Example Corp'] }),
    ),
    no_new_orders: v.pipe(
      v.boolean(),
      v.description(
        'When `true`, the offering is in its 60-minute pricing window and is not accepting new orders. This mirrors the `SixtyMinMail` event on the IPO Events Stream.\n',
      ),
      v.metadata({ examples: [false] }),
    ),
    offering_type: v.pipe(
      v.string(),
      v.description('The type of offering. Currently always `IPO`.'),
      v.metadata({ examples: ['IPO'] }),
    ),
    prospectus_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to the prospectus document. Mirrors the `prospectus_url` payload of the corresponding `Prospectus` event on the IPO Events Stream.\n',
        ),
      ),
    ),
    settlement_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Anticipated settlement date.'),
      ),
    ),
    ticker_symbol: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ticker symbol that will be used once the security begins trading on the secondary market.',
        ),
        v.metadata({ examples: ['EXMP'] }),
      ),
    ),
    trade_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Anticipated first trading date on the secondary market.'),
      ),
    ),
    underwriters: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of underwriter names participating in the offering.'),
      ),
    ),
    unit_step_size: v.optional(
      v.pipe(
        v.string(),
        v.description('The minimum increment in which order quantities can be specified.'),
      ),
    ),
  }),
  v.description(
    'An IPO (Initial Public Offering) offering exposed via the IPO discovery REST API. Returned by `GET /v1/ipos` and `GET /v1/ipos/{offering_reference}`.\n\nMost IPO lifecycle changes (new offerings, prospectus availability, 60-minute mail, allocations, cancellations) are pushed in real time over the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
  ),
)

export type IPOOffering = v.InferOutput<typeof IPOOfferingSchema>

export const IPOOfferingListResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(IPOOfferingSchema),
      v.description('The page of IPO offerings matching the query.'),
    ),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Opaque cursor for the next page of results. When `null`, there are no further pages. Pass this value back as the `page_token` query parameter to fetch the next page.\n',
      ),
    ),
  }),
  v.description('Wrapper response returned by `GET /v1/ipos`.'),
)

export type IPOOfferingListResponse = v.InferOutput<typeof IPOOfferingListResponseSchema>

export const IPOOfferingResponseSchema = v.pipe(
  v.object({ data: IPOOfferingSchema }),
  v.description('Wrapper response returned by `GET /v1/ipos/{offering_reference}`.'),
)

export type IPOOfferingResponse = v.InferOutput<typeof IPOOfferingResponseSchema>

export const InstantFundingStatusSchema = v.pipe(
  v.picklist(['PENDING', 'CANCELED', 'EXECUTED', 'FAILED', 'COMPLETED']),
  v.description(
    'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `EXECUTED`: All fees (including Partner fee) are transacted\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETED`: All transactions are settled\n',
  ),
)

export type InstantFundingStatus = v.InferOutput<typeof InstantFundingStatusSchema>

export const InterestSchema = v.object({
  amount: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  date: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  reconciled_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  status: InstantFundingStatusSchema,
})

export type Interest = v.InferOutput<typeof InterestSchema>

export const InstantFundingSchema = v.object({
  account_no: v.string(),
  amount: v.string(),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deadline: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  fees: v.array(IFFeeSchema),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  interests: v.array(InterestSchema),
  remaining_payable: v.string(),
  source_account_no: v.string(),
  status: InstantFundingStatusSchema,
  system_date: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  total_interest: v.string(),
})

export type InstantFunding = v.InferOutput<typeof InstantFundingSchema>

export const IssueOAuthTokenResponseSchema = v.pipe(
  v.object({
    access_token: v.pipe(v.string(), v.description('OAuth token')),
    scope: v.pipe(v.string(), v.description("Token's scope")),
    token_type: v.pipe(
      v.literal('Bearer'),
      v.description('Always `Bearer`'),
      v.metadata({ examples: ['Bearer'] }),
    ),
  }),
  v.description(''),
  v.metadata({
    examples: [
      {
        access_token: '87586f14-c3f4-4912-b107-f75bc17ff87a',
        scope: 'general',
        token_type: 'Bearer',
      },
    ],
  }),
)

export type IssueOAuthTokenResponse = v.InferOutput<typeof IssueOAuthTokenResponseSchema>

export const JITLedgerAccountSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(v.string(), v.description('Creation time in UNIX format')),
      id: v.pipe(v.string(), v.description('The ledger ID')),
      ledger_name: v.pipe(v.string(), v.description('The ledger name')),
      status: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        created_at: '1653532627',
        id: '2896b9e2-3198-44cd-a08e-4cc4079aee33',
        ledger_name: 'Securities JIT IN',
        status: 'active',
      },
    ],
  }),
)

export type JITLedgerAccount = v.InferOutput<typeof JITLedgerAccountSchema>

export const JITReportDownloadURLSchema = v.object({
  expires_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the signed URL expires.'),
    v.metadata({ examples: ['2026-04-14T23:55:00Z'] }),
  ),
  filename: v.pipe(
    v.string(),
    v.description('Name of the generated report file.'),
    v.metadata({ examples: ['ALPC-2026-04-14-common_stock-detail.csv'] }),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('Temporary signed URL used to download the report.'),
  ),
})

export type JITReportDownloadURL = v.InferOutput<typeof JITReportDownloadURLSchema>

export const JITReportTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    "Report file to retrieve. Availability depends on the correspondent's JIT configuration. The `_v2` suffix identifies a file format, not JIT generation v2.",
  ),
  v.metadata({ examples: ['gross_summary_v2'] }),
)

export type JITReportType = v.InferOutput<typeof JITReportTypeSchema>

export const JournalSchema = v.pipe(
  v.union([
    v.intersect([JNLCSchema, v.object({ entry_type: v.literal('JNLC') })]),
    v.intersect([JNLSSchema, v.object({ entry_type: v.literal('JNLS') })]),
  ]),
  v.description(
    'Represents a cash or securities transfer between accounts, selected by `entry_type`.',
  ),
  v.metadata({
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
  }),
)

export type Journal = v.InferOutput<typeof JournalSchema>

export const JournalStatusFromSchema = v.pipe(
  v.union([JournalStatusSchema, v.literal('')]),
  v.description(
    'Previous journal status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
  ),
)

export type JournalStatusFrom = v.InferOutput<typeof JournalStatusFromSchema>

export const JournalStatusEventSchema = v.pipe(
  v.object({
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Timestamp of event'),
    ),
    entry_type: JournalEntryTypeSchema,
    event_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
        ),
      ),
    ),
    event_ulid: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('lexically sortable, monotonically increasing character array'),
    ),
    journal_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The UUID of the related Journal'),
    ),
    status_from: JournalStatusFromSchema,
    status_to: JournalStatusSchema,
  }),
  v.description("Represents a change in a Journal's status, sent over the events streaming api.\n"),
  v.metadata({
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
  }),
)

export type JournalStatusEvent = v.InferOutput<typeof JournalStatusEventSchema>

export const JournalStatusEventV2Schema = v.pipe(
  v.object({
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Timestamp of event'),
    ),
    batch_error_message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If journal submitted in batch (that is, idempotency_key_type is batch), this is the error message of the batch journal execution.',
        ),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the journal event when submitted'),
        v.metadata({ examples: ['Journal of cash between accounts'] }),
      ),
    ),
    entry_type: JournalEntryTypeSchema,
    event_id: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('lexically sortable, monotonically increasing character array'),
    ),
    idempotency_key: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The idempotency key of the journal event'),
      ),
    ),
    idempotency_key_type: v.optional(
      v.pipe(v.picklist(['single', 'batch']), v.description('The type of idempotency key')),
    ),
    journal_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The UUID of the related Journal'),
    ),
    status_from: JournalStatusFromSchema,
    status_to: JournalStatusSchema,
  }),
  v.description("Represents a change in a Journal's status, sent over the events streaming api.\n"),
  v.metadata({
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
  }),
)

export type JournalStatusEventV2 = v.InferOutput<typeof JournalStatusEventV2Schema>

export const ListAPRTiersResponseSchema = v.pipe(
  v.partial(
    v.object({
      apr_tiers: v.pipe(
        v.array(APRTierSchema),
        v.description('All configured APR tiers available for assignment to accounts'),
      ),
    }),
  ),
  v.description('Response to a successful request for a list of APR tiers.\n'),
)

export type ListAPRTiersResponse = v.InferOutput<typeof ListAPRTiersResponseSchema>

export const ListFPSLLoansResponseSchema = v.pipe(
  v.object({
    loans: v.pipe(
      v.array(FPSLLoanSchema),
      v.description('All FPSL loans matching the filter criteria'),
    ),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The token to use to retrieve the next page of results. If `null`, there are no more pages.\n',
      ),
    ),
  }),
  v.description('Response to a successful request for a list of FPSL loans.\n'),
  v.metadata({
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
  }),
)

export type ListFPSLLoansResponse = v.InferOutput<typeof ListFPSLLoansResponseSchema>

export const ListFundingDetailsSchema = v.partial(
  v.object({ funding_details: v.array(FundingDetailSchema) }),
)

export type ListFundingDetails = v.InferOutput<typeof ListFundingDetailsSchema>

export const ListSortBySchema = v.picklist(['created_at', 'amount', 'deadline'])

export type ListSortBy = v.InferOutput<typeof ListSortBySchema>

export const ListTransfersResponseSchema = v.partial(
  v.object({ transfers: v.array(FundingWalletTransferSchema) }),
)

export type ListTransfersResponse = v.InferOutput<typeof ListTransfersResponseSchema>

export const NextPageTokenSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
  ),
  v.metadata({ examples: ['MTAwMA=='] }),
)

export type NextPageToken = v.InferOutput<typeof NextPageTokenSchema>

export const NonTradeActivityEventSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Account UUID'),
    ),
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of when the event was emitted'),
    ),
    cusip: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'CUSIP the event is associated with, not present when no CUSIP is applicable',
        ),
        v.metadata({ examples: ['037833100'] }),
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('Additional information about the event, empty string if not applicable'),
      v.metadata({ examples: ['Example description'] }),
    ),
    entry_type: v.pipe(
      v.string(),
      v.description('Type of entry for e.g JNLC, FEE, INT, DIVNRA etc'),
      v.metadata({ examples: ['JNLC'] }),
    ),
    event_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonically increasing 64bit integer'),
      ),
    ),
    event_ulid: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('lexically sortable, monotonically increasing character array'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Record UUID'),
    ),
    net_amount: v.pipe(
      v.number(),
      v.description('Net amount if applicable, 0 otherwise'),
      v.metadata({ examples: [1] }),
    ),
    per_share_amount: v.optional(
      v.pipe(
        v.number(),
        v.description('Per share amount if applicable'),
        v.metadata({ examples: [0.3] }),
      ),
    ),
    price: v.optional(
      v.pipe(
        v.string(),
        v.description('Price if applicable.'),
        v.metadata({ examples: ['0.38921'] }),
      ),
    ),
    qty: v.optional(
      v.pipe(v.number(), v.description('Quantity of the stock affected. 0 for cash events')),
    ),
    settle_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date of settlement if applicable'),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['executed', 'correct', 'canceled', 'pending']),
        v.description(
          'Status of the event. `pending` is an internal/preprocessing status for journal-type NTAs and is only emitted when the subscriber opts in with `include_preprocessing=true`.\n',
        ),
        v.metadata({ examples: ['executed'] }),
      ),
    ),
    symbol: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Symbol the event is associated with, empty string when no symbol is applicable',
        ),
        v.metadata({ examples: ['AAPL'] }),
      ),
    ),
    system_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date of the event recorded in the system'),
    ),
  }),
  v.description('Represents a non-trade activity SSE event'),
  v.metadata({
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
  }),
)

export type NonTradeActivityEvent = v.InferOutput<typeof NonTradeActivityEventSchema>

export const OAuthTokenRequestSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('end-user account ID'),
    ),
    client_id: v.pipe(v.string(), v.description('OAuth client ID')),
    client_secret: v.pipe(v.string(), v.description('OAuth client secret')),
    redirect_uri: v.pipe(v.string(), v.description('redirect URI for the OAuth flow')),
    scope: v.pipe(v.string(), v.description('scopes requested by the OAuth flow')),
  }),
  v.description('This model is used for both the Issue and Authorize OAuth token routes'),
  v.metadata({
    examples: [
      {
        account_id: '0d18ae51-3c94-4511-b209-101e1666416b',
        client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
        client_secret: 'bbb14da2b6b8e7117a3c52a910e1dc2a',
        redirect_uri: 'http://localhost',
        scope: 'general',
      },
    ],
  }),
)

export type OAuthTokenRequest = v.InferOutput<typeof OAuthTokenRequestSchema>

export const OathClientResponseSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.pipe(v.string(), v.description('OAuth client id')),
      description: v.string(),
      live_trading_approved: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      name: v.pipe(v.string(), v.description('Broker name (your name)')),
      privacy_policy: v.pipe(v.string(), v.description('URL of Privacy Policy')),
      redirect_uri: v.array(v.string()),
      status: v.pipe(
        v.picklist(['ACTIVE', 'DISABLED']),
        v.description('ACTIVE or DISABLED'),
        v.metadata({ examples: ['ACTIVE'] }),
      ),
      terms_of_use: v.pipe(v.string(), v.description('URL of Terms of Use')),
      url: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type OathClientResponse = v.InferOutput<typeof OathClientResponseSchema>

export const OnfidoSDKOutcomeSchema = v.pipe(
  v.picklist(['NOT_STARTED', 'USER_EXITED', 'SDK_ERROR', 'USER_COMPLETED']),
  v.description(
    '"NOT_STARTED"\tThe user has not started the SDK flow yet. outcome is set to this default value upon token generation\n"USER_EXITED"\tThe user exited the SDK flow\n"SDK_ERROR"\tAn error occurred in the SDK flow\n"USER_COMPLETED"\tThe user completed the SDK flow',
  ),
)

export type OnfidoSDKOutcome = v.InferOutput<typeof OnfidoSDKOutcomeSchema>

export const OptionDeliverableSchema = v.object({
  allocation_percentage: v.pipe(
    v.string(),
    v.description(
      'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
    ),
    v.metadata({ examples: ['100'] }),
  ),
  amount: v.pipe(
    v.string(),
    v.description(
      'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
    ),
    v.metadata({ examples: ['100'] }),
  ),
  asset_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
      ),
      v.metadata({ examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'] }),
    ),
  ),
  delayed_settlement: v.pipe(
    v.boolean(),
    v.description(
      'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
    ),
    v.metadata({ examples: [false] }),
  ),
  settlement_method: v.pipe(
    v.picklist(['BTOB', 'CADF', 'CAFX', 'CCC']),
    v.description(
      'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
    ),
    v.metadata({ examples: ['CCC'] }),
  ),
  settlement_type: v.pipe(
    v.picklist(['T+0', 'T+1', 'T+2', 'T+3', 'T+4', 'T+5']),
    v.description(
      'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
    ),
    v.metadata({ examples: ['T+2'] }),
  ),
  symbol: v.pipe(
    v.string(),
    v.description(
      'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
    ),
    v.metadata({ examples: ['AAPL'] }),
  ),
  type: v.pipe(
    v.picklist(['cash', 'equity']),
    v.description(
      'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
    ),
    v.metadata({ examples: ['equity'] }),
  ),
})

export type OptionDeliverable = v.InferOutput<typeof OptionDeliverableSchema>

export const OptionContractSchema = v.object({
  close_price: v.optional(
    v.pipe(
      v.string(),
      v.description('The close price of the option contract.'),
      v.metadata({ examples: ['148.38'] }),
    ),
  ),
  close_price_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date of the close price data.'),
      v.metadata({ examples: ['2023-12-11'] }),
    ),
  ),
  deliverables: v.optional(
    v.pipe(
      v.array(OptionDeliverableSchema),
      v.description(
        'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
      ),
    ),
  ),
  expiration_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The expiration date of the option contract.'),
    v.metadata({ examples: ['2025-06-20'] }),
  ),
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the option contract.'),
    v.metadata({ examples: ['98359ef7-5124-49f3-85ea-5cf02df6defa'] }),
  ),
  multiplier: v.pipe(
    v.string(),
    v.description(
      'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
    ),
    v.metadata({ examples: ['100'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the option contract.'),
    v.metadata({ examples: ['AAPL Jun 20 2025 100 Call'] }),
  ),
  open_interest: v.optional(
    v.pipe(
      v.string(),
      v.description('The open interest of the option contract.'),
      v.metadata({ examples: ['237'] }),
    ),
  ),
  open_interest_date: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date of the open interest data.'),
      v.metadata({ examples: ['2023-12-11'] }),
    ),
  ),
  ppind: v.pipe(
    v.boolean(),
    v.description(
      'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
    ),
    v.metadata({ examples: [true] }),
  ),
  root_symbol: v.optional(
    v.pipe(
      v.string(),
      v.description('The root symbol of the option contract.'),
      v.metadata({ examples: ['AAPL'] }),
    ),
  ),
  size: v.pipe(
    v.string(),
    v.description(
      'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
    ),
    v.metadata({ examples: ['100'] }),
  ),
  status: v.pipe(
    v.picklist(['active', 'inactive']),
    v.description('The status of the option contract.'),
    v.metadata({ examples: ['active'] }),
  ),
  strike_price: v.pipe(
    v.string(),
    v.description('The strike price of the option contract.'),
    v.metadata({ examples: ['100'] }),
  ),
  style: v.pipe(
    v.picklist(['american', 'european']),
    v.description('The style of the option contract.'),
    v.metadata({ examples: ['american'] }),
  ),
  symbol: v.pipe(
    v.string(),
    v.description('The symbol representing the option contract.'),
    v.metadata({ examples: ['AAPL250620C00100000'] }),
  ),
  tradable: v.pipe(
    v.boolean(),
    v.description('Indicates whether the option contract is tradable.'),
    v.metadata({ examples: [true] }),
  ),
  type: v.pipe(
    v.picklist(['call', 'put']),
    v.description('The type of the option contract.'),
    v.metadata({ examples: ['call'] }),
  ),
  underlying_asset_id: v.pipe(
    v.string(),
    v.description('The unique identifier of the underlying asset.'),
    v.metadata({ examples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'] }),
  ),
  underlying_symbol: v.pipe(
    v.string(),
    v.description('The underlying symbol of the option contract.'),
    v.metadata({ examples: ['AAPL'] }),
  ),
})

export type OptionContract = v.InferOutput<typeof OptionContractSchema>

export const OptionsApprovalRequestSchema = v.partial(
  v.object({
    level: v.pipe(
      v.union([v.literal(1), v.literal(2), v.literal(3)]),
      v.description(
        'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      ),
      v.metadata({ examples: [3] }),
    ),
  }),
)

export type OptionsApprovalRequest = v.InferOutput<typeof OptionsApprovalRequestSchema>

export const OptionsApprovalStatusSchema = v.pipe(
  v.picklist(['PENDING', 'APPROVED', 'LOWER_LEVEL_APPROVED', 'REJECTED']),
  v.description(
    'The request status.\n- PENDING: The request is under review.\n- APPROVED: The request has been successfully approved, the account is now able to trade options.\n- LOWER_LEVEL_APPROVED: The request has been approved for a level lower than the requested one.\n- REJECTED: The request has been rejected.\n',
  ),
  v.metadata({ examples: ['PENDING'] }),
)

export type OptionsApprovalStatus = v.InferOutput<typeof OptionsApprovalStatusSchema>

export const OptionsApprovalResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The account ID.'),
      v.metadata({ examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] }),
    ),
    approved_level: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
      v.description(
        'The option trading level approved for this request. Only present once the request has completed processing.\nNote that a subsequent request may be approved for a different level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles."\n',
      ),
      v.metadata({ examples: [3] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the request was submitted.'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The request ID.'),
      v.metadata({ examples: ['88b5f678-fef5-447b-af15-f21e367e6d8c'] }),
    ),
    requested_level: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
      v.description(
        'The request option trading level. 0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      ),
      v.metadata({ examples: [3] }),
    ),
    requester: v.pipe(
      v.picklist(['CORRESPONDENT', 'ALPACA_ADMIN']),
      v.description('The requester of the options approval request.'),
      v.metadata({ examples: ['CORRESPONDENT'] }),
    ),
    status: OptionsApprovalStatusSchema,
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the request was last updated.'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  }),
)

export type OptionsApprovalResponse = v.InferOutput<typeof OptionsApprovalResponseSchema>

export const OptionsApprovalsListSchema = v.pipe(
  v.partial(
    v.object({
      next_page_token: NextPageTokenSchema,
      options_approvals: v.pipe(
        v.array(OptionsApprovalResponseSchema),
        v.description('An array of options approval requests.'),
      ),
    }),
  ),
  v.description('A list of options approval requests.'),
)

export type OptionsApprovalsList = v.InferOutput<typeof OptionsApprovalsListSchema>

export const OrderGroupRoleSchema = v.pipe(
  v.picklist(['entry', 'take_profit', 'stop_loss']),
  v.description(
    'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
  ),
  v.metadata({ examples: ['take_profit'] }),
)

export type OrderGroupRole = v.InferOutput<typeof OrderGroupRoleSchema>

export const OrderLegSchema = v.object({
  asset_class: v.optional(AssetClassSchema),
  asset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The asset ID (For options this represents the option contract ID)'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  ),
  canceled_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Can be null'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  client_order_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Client unique order ID'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  ),
  commission: v.optional(
    v.pipe(
      v.string(),
      v.description('The dollar value commission you want to charge the end user.'),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  commission_bps: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
      ),
      v.metadata({ examples: ['10'], deprecated: true }),
    ),
  ),
  commission_type: v.optional(CommissionTypeSchema),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when order was entered'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  expired_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Can be null'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  extended_hours: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  failed_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Can be null'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  filled_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Time the order was filled. Can be null if not filled'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  filled_avg_price: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
      ),
      v.metadata({ examples: ['4.2'] }),
    ),
  ),
  filled_qty: v.optional(
    v.pipe(v.string(), v.description('Filled quantity'), v.metadata({ examples: ['4.2'] })),
  ),
  group_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      ),
      v.metadata({ examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'] }),
    ),
  ),
  group_role: v.optional(OrderGroupRoleSchema),
  hwm: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The highest (lowest) market price seen since the trailing stop order was submitted.',
      ),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Order ID generated by Alpaca'),
    v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
  ),
  legs: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.array(v.object({})), v.maxLength(0))),
      v.description(
        'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
      ),
      v.metadata({ examples: [null] }),
    ),
  ),
  limit_price: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Limit price'),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  notional: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
      ),
      v.metadata({ examples: ['4.2'] }),
    ),
  ),
  order_class: v.optional(OrderClassSchema),
  order_type: v.optional(OrderTypeSchema),
  position_intent: v.optional(PositionIntentSchema),
  qty: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
      ),
      v.metadata({ examples: ['4.2'] }),
    ),
  ),
  replaced_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Can be null'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  replaced_by: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The order ID that this order was replaced by. (Can be null)'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  ),
  replaces: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The order ID that this order replaces. (Can be null)'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  ),
  settlement_currency: v.optional(
    v.pipe(
      v.string(),
      v.description('Settlement currency of the order. Omitted when the order has none.'),
    ),
  ),
  side: v.optional(OrderSideSchema),
  status: v.optional(OrderStatusSchema),
  stop_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Stop price'), v.metadata({ examples: ['3.14'] })),
  ),
  submitted_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
      ),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  swap_fee_bps: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Fee in basis points on top swap rate charged by the correspondent on every order',
      ),
    ),
  ),
  swap_rate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
      ),
    ),
  ),
  symbol: v.pipe(v.string(), v.description('The asset symbol'), v.metadata({ examples: ['AALP'] })),
  time_in_force: v.optional(TimeInForceSchema),
  trail_percent: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The percent value away from the high water mark for trailing stop orders.'),
      v.metadata({ examples: ['5.0'] }),
    ),
  ),
  trail_price: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The dollar value away from the high water mark for trailing stop orders.'),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  type: v.optional(OrderTypeSchema),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time of most recent change to the order'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  usd: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Nested object to encompass the USD equivalent fields for the local currency fields',
      ),
    ),
  ),
})

export type OrderLeg = v.InferOutput<typeof OrderLegSchema>

export const OrderSchema = v.object({
  asset_class: v.optional(AssetClassSchema),
  asset_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The asset ID (For options this represents the option contract ID)'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  ),
  cancel_requested_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Time when cancellation or bust was requested (if applicable)'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  canceled_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Can be null'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  client_order_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Client unique order ID'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  ),
  commission: v.optional(
    v.pipe(
      v.string(),
      v.description('The dollar value commission for this order.'),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  commission_bps: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
      ),
      v.metadata({ examples: ['10'], deprecated: true }),
    ),
  ),
  commission_type: v.optional(CommissionTypeSchema),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time when order was entered'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  expired_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Can be null'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  extended_hours: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  failed_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Can be null'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  filled_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Time the order was filled. Can be null if not filled'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  filled_avg_price: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
      ),
      v.metadata({ examples: ['4.2'] }),
    ),
  ),
  filled_qty: v.optional(
    v.pipe(v.string(), v.description('Filled quantity'), v.metadata({ examples: ['4.2'] })),
  ),
  group_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      ),
      v.metadata({ examples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'] }),
    ),
  ),
  group_role: v.optional(OrderGroupRoleSchema),
  hwm: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The highest (lowest) market price seen since the trailing stop order was submitted.',
      ),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Order ID generated by Alpaca'),
    v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
  ),
  legs: v.optional(
    v.pipe(
      v.nullable(v.array(OrderLegSchema)),
      v.description(
        'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null.',
      ),
    ),
  ),
  limit_price: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Limit price'),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  notional: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
      ),
      v.metadata({ examples: ['4.2'] }),
    ),
  ),
  order_class: v.optional(OrderClassSchema),
  order_type: v.optional(OrderTypeSchema),
  position_intent: v.optional(PositionIntentSchema),
  qty: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
      ),
      v.metadata({ examples: ['4.2'] }),
    ),
  ),
  replaced_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Can be null'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  replaced_by: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The order ID that this order was replaced by. (Can be null)'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  ),
  replaces: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('The order ID that this order replaces. (Can be null)'),
      v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
    ),
  ),
  settlement_currency: v.optional(
    v.pipe(
      v.string(),
      v.description('Settlement currency of the order. Omitted when the order has none.'),
    ),
  ),
  side: v.optional(OrderSideSchema),
  status: v.optional(OrderStatusSchema),
  stop_price: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Stop price'), v.metadata({ examples: ['3.14'] })),
  ),
  submitted_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
      ),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  swap_fee_bps: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Fee in basis points on top swap rate charged by the correspondent on every order',
      ),
    ),
  ),
  swap_rate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
      ),
    ),
  ),
  symbol: v.pipe(v.string(), v.description('The asset symbol'), v.metadata({ examples: ['AALP'] })),
  time_in_force: v.optional(TimeInForceSchema),
  trail_percent: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The percent value away from the high water mark for trailing stop orders.'),
      v.metadata({ examples: ['5.0'] }),
    ),
  ),
  trail_price: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The dollar value away from the high water mark for trailing stop orders.'),
      v.metadata({ examples: ['3.14'] }),
    ),
  ),
  type: v.optional(OrderTypeSchema),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time of most recent change to the order'),
      v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
    ),
  ),
  usd: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Nested object to encompass the USD equivalent fields for the local currency fields',
      ),
    ),
  ),
})

export type Order = v.InferOutput<typeof OrderSchema>

export const OrderClosedResponseSchema = v.pipe(
  v.object({
    body: v.optional(OrderSchema),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('UUID of the order that was canceled'),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Http status code for the attempt to close this Order'),
    ),
  }),
  v.description('Represents the result of asking the api to cancel an Order.\n'),
)

export type OrderClosedResponse = v.InferOutput<typeof OrderClosedResponseSchema>

export const OvercontributedIRAAccountSchema = v.partial(
  v.object({
    account_id: v.pipe(v.string(), v.description('The account id')),
    tax_year: v.pipe(v.number(), v.description('The tax year')),
    total_contribution_amount: v.pipe(v.number(), v.description('The total contribution amount')),
  }),
)

export type OvercontributedIRAAccount = v.InferOutput<typeof OvercontributedIRAAccountSchema>

export const PartyErrorResponseSchema = v.pipe(
  v.strictObject({
    error: v.pipe(
      v.picklist([
        'invalid_request',
        'not_found',
        'unauthorized',
        'forbidden',
        'internal_error',
        'party_not_found',
        'invalid_party_id',
        'email_in_use',
        'rate_limited',
      ]),
      v.description('Machine-readable error code'),
      v.metadata({ examples: ['invalid_request'] }),
    ),
    error_description: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable error description'),
        v.metadata({ examples: ['Validation failed'] }),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(
          v.object({
            error: v.optional(
              v.pipe(
                v.string(),
                v.description('Error message associated with the field'),
                v.metadata({ examples: ['must be an authorized signer of the party'] }),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the invalid request field'),
              v.metadata({ examples: ['signer_party_id'] }),
            ),
          }),
        ),
        v.description('List of invalid request fields, if any'),
        v.metadata({
          examples: [
            [{ error: 'must be an authorized signer of the party', name: 'signer_party_id' }],
          ],
        }),
      ),
    ),
  }),
  v.description(
    'Error response returned by party, agreement, document, and verification endpoints.',
  ),
)

export type PartyErrorResponse = v.InferOutput<typeof PartyErrorResponseSchema>

export const RebalancingConditionsResponseSchema = v.pipe(
  v.object({
    day: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Calendar day. For weekly: monday-friday. For monthly and quarterly: a day of the month from 1 to 31. For annually: MM-DD. null when the condition is not a calendar. Always present.',
      ),
      v.metadata({ examples: ['1'] }),
    ),
    percent: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Drift band threshold as a decimal string, up to two decimal places. null when the condition is not a drift band. Always present.',
      ),
      v.metadata({ examples: ['5'] }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description(
        'For drift_band: absolute or relative. For calendar: weekly, monthly, quarterly, or annually. Empty string for on_portfolio_update, which has no sub-type. Always present.',
      ),
      v.metadata({ examples: ['absolute'] }),
    ),
    type: v.pipe(
      v.picklist(['drift_band', 'calendar', 'on_portfolio_update']),
      v.description('Condition that triggers automatic rebalancing.'),
      v.metadata({ examples: ['drift_band'] }),
    ),
  }),
  v.description(
    'A rebalancing condition as returned on a portfolio. type, sub_type, percent, and day are always present. percent and day are null when they do not apply.',
  ),
  v.metadata({ examples: [{ day: null, percent: '5', sub_type: 'absolute', type: 'drift_band' }] }),
)

export type RebalancingConditionsResponse = v.InferOutput<
  typeof RebalancingConditionsResponseSchema
>

export const PortfolioWeightsSchema = v.object({
  percent: v.pipe(
    v.string(),
    v.description('Percentage allocated to this weight as a decimal string.'),
  ),
  symbol: v.pipe(
    v.nullable(v.string()),
    v.description('Asset symbol. `null` for cash weights. Always present.'),
  ),
  type: v.pipe(
    v.picklist(['cash', 'asset']),
    v.description('Type of weight entry in a portfolio.'),
  ),
})

export type PortfolioWeights = v.InferOutput<typeof PortfolioWeightsSchema>

export const PortfolioSchema = v.object({
  cooldown_days: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
    ),
  ),
  created_at: v.optional(v.pipe(v.string(), v.description('Portfolio creation timestamp'))),
  description: v.optional(v.pipe(v.string(), v.description('Text to describe portfolio'))),
  id: v.optional(v.pipe(v.string(), v.description('Portfolio ID'))),
  name: v.optional(v.pipe(v.string(), v.description('Name of portfolio'))),
  rebalance_conditions: v.pipe(
    v.array(RebalancingConditionsResponseSchema),
    v.description(
      'Conditions that trigger automatic rebalancing. Always returned as an array; an empty array means the portfolio has no conditions.',
    ),
    v.metadata({ examples: [[]] }),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'inactive', 'needs_adjustment']),
      v.description('Current status of portfolio'),
    ),
  ),
  updated_at: v.optional(v.pipe(v.string(), v.description('Portfolio updated timestamp'))),
  weights: v.optional(
    v.pipe(
      v.array(PortfolioWeightsSchema),
      v.description(
        'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
      ),
    ),
  ),
})

export type Portfolio = v.InferOutput<typeof PortfolioSchema>

export const PortfolioHistoryTimeframeSchema = v.pipe(
  v.picklist(['1D', '1H', '15Min', '5Min', '1Min']),
  v.description('An interval, duration, or window of time.'),
  v.metadata({ examples: ['15Min'] }),
)

export type PortfolioHistoryTimeframe = v.InferOutput<typeof PortfolioHistoryTimeframeSchema>

export const PortfolioHistorySchema = v.pipe(
  v.object({
    base_value: v.pipe(
      v.nullable(v.number()),
      v.description('Basis in dollar of the profit loss calculation.'),
    ),
    base_value_asof: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
        ),
        v.metadata({ examples: ['2023-10-20'] }),
      ),
    ),
    cashflow: v.optional(
      v.pipe(
        v.record(v.string(), v.array(v.number())),
        v.description('Accumulated value in dollar amount as of the end of each time window.'),
      ),
    ),
    equity: v.pipe(
      v.array(v.nullable(v.number())),
      v.description(
        'Equity value of the account in dollar amount as of the end of each time window.',
      ),
    ),
    profit_loss: v.pipe(
      v.array(v.nullable(v.number())),
      v.description('Profit/loss in dollar from the base value.'),
    ),
    profit_loss_pct: v.pipe(
      v.array(v.nullable(v.number())),
      v.description('Profit/loss in percentage from the base value.'),
      v.metadata({ examples: [[0.001, 0.002]] }),
    ),
    timeframe: PortfolioHistoryTimeframeSchema,
    timestamp: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description(
        'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
      ),
    ),
  }),
  v.description('Timeseries data for equity and profit loss information of the account.'),
)

export type PortfolioHistory = v.InferOutput<typeof PortfolioHistorySchema>

export const PortfolioHistoryErrorSchema = v.pipe(
  v.object({
    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [40010001] })),
    message: v.pipe(
      v.string(),
      v.metadata({ examples: ['query: "timeframe": invalid value: "2Min"'] }),
    ),
  }),
  v.description('Error returned by the portfolio history endpoint.'),
)

export type PortfolioHistoryError = v.InferOutput<typeof PortfolioHistoryErrorSchema>

export const PortfolioRunInitiatorSchema = v.pipe(
  v.picklist(['system', 'api', 'dashboard']),
  v.description(
    'Who created the run: `system` for runs Alpaca creates (scheduled rebalancing and subscription creation), `api` for runs created with `POST /v1/rebalancing/runs`, or `dashboard` for runs created by a user in the Broker API dashboard.',
  ),
)

export type PortfolioRunInitiator = v.InferOutput<typeof PortfolioRunInitiatorSchema>

export const SkippedOrderSchema = v.pipe(
  v.object({
    currency: v.optional(v.pipe(v.string(), v.description('Currency of the order'))),
    notional: v.optional(v.pipe(v.string(), v.description('Notional value of the order'))),
    reason: v.pipe(v.string(), v.description('Reason for the order being skipped')),
    reason_details: v.pipe(
      v.string(),
      v.description('Formatted error message with the cause of the skip'),
    ),
    side: v.optional(
      v.pipe(
        v.picklist(['buy', 'sell', 'sell_short']),
        v.description('Side of the order (buy, sell, sell_short)'),
      ),
    ),
    symbol: v.pipe(v.string(), v.description('Symbol for which the adjustment was skipped')),
  }),
  v.description(
    "Skipped orders model contains information for such orders that the rebalancing engine didn't send to our order system due to some validation issues.",
  ),
)

export type SkippedOrder = v.InferOutput<typeof SkippedOrderSchema>

export const PortfolioRunStatusSchema = v.pipe(
  v.picklist([
    'QUEUED',
    'IN_PROGRESS',
    'CANCELED',
    'CANCELED_MID_RUN',
    'ERROR',
    'TIMEOUT',
    'COMPLETED_ADJUSTED',
    'COMPLETED_SUCCESS',
  ]),
  v.description(
    "|       Status       | Final |                                 Represented State                                |                                                         Notes                                                        |\n|:------------------:|:-----:|:--------------------------------------------------------------------------------:|:--------------------------------------------------------------------------------------------------------------------:|\n| QUEUED             | No    | The run has been queued, waiting for our system to process it.                   | Runs only executed when the US market is open and there's at least 15 minutes before the market closes.              |\n| IN_PROGRESS        | No    | Portfolio adjustment is in progress.                                             |                                                                                                                      |\n| CANCELED           | Yes, unless the run was already placing orders | Portfolio run canceled before it started, or while waiting to be retried | If the run was already placing orders, those orders are not canceled and the run's final status can replace CANCELED. |\n| CANCELED_MID_RUN   | Yes   | Portfolio run canceled while executing.                                          | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| ERROR              | Yes   | There was an error while rebalancing the portfolio.                              | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| TIMEOUT            | Yes   | A timeout occurred while rebalancing the portfolio.                               | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| COMPLETED_ADJUSTED | Yes   | The portfolio has been adjusted                                                  | The adjustments have been prepared, but the run details haven't yet updated with the list of resulting orders        |\n| COMPLETED_SUCCESS  | Yes   | The portfolio has been adjusted, run status updated                              |                                                                                                                      |",
  ),
)

export type PortfolioRunStatus = v.InferOutput<typeof PortfolioRunStatusSchema>

export const PortfolioRunTypeSchema = v.pipe(
  v.picklist(['full_rebalance', 'partial_liquidation', 'invest_cash']),
  v.description(
    'full_rebalance, partial_liquidation, or invest_cash. partial_liquidation is emitted when a run has that type. Creating one through the REST API is rejected today.',
  ),
)

export type PortfolioRunType = v.InferOutput<typeof PortfolioRunTypeSchema>

export const PortfolioRunSchema = v.partial(
  v.object({
    account_id: v.pipe(v.string(), v.description('Account ID for given run')),
    canceled_at: v.pipe(v.string(), v.description('RFC3339 format')),
    completed_at: v.pipe(v.string(), v.description('RFC3339 format')),
    failed_orders: v.pipe(
      v.array(OrderSchema),
      v.description('Array of failed orders for this run'),
    ),
    id: v.pipe(v.string(), v.description('Run ID')),
    initiated_from: PortfolioRunInitiatorSchema,
    orders: v.pipe(v.array(OrderSchema), v.description('Array of executed orders for this run')),
    portfolio_id: v.pipe(v.string(), v.description('Portfolio ID for given run')),
    reason: v.pipe(v.string(), v.description('Explainer text in case of failed runs')),
    skipped_orders: v.pipe(
      v.array(SkippedOrderSchema),
      v.description('Array of skipped order for this run'),
    ),
    status: PortfolioRunStatusSchema,
    type: PortfolioRunTypeSchema,
    updated_at: v.pipe(v.string(), v.description('RFC3339 format')),
    weights: v.pipe(
      v.array(PortfolioWeightsSchema),
      v.description('Considered weighting for this run'),
    ),
  }),
)

export type PortfolioRun = v.InferOutput<typeof PortfolioRunSchema>

export const TradeMarkerSchema = v.pipe(
  v.picklist(['discretionary', 'unsolicited']),
  v.description(
    'How trades for a rebalancing subscription are marked. `discretionary` sends those orders as discretion exercised. `unsolicited` leaves them unmarked.',
  ),
)

export type TradeMarker = v.InferOutput<typeof TradeMarkerSchema>

export const PortfolioSubscriptionSchema = v.object({
  account_id: v.pipe(v.string(), v.description('Account ID subscribing to portfolio')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Subscription creation timestamp'),
  ),
  id: v.pipe(v.string(), v.description('Subscription ID')),
  last_rebalanced_at: v.optional(
    v.pipe(v.string(), v.description('Last rebalancing event for this subscription. Can be null.')),
  ),
  portfolio_id: v.pipe(v.string(), v.description('Portfolio ID for subscription')),
  trade_marker: v.pipe(
    v.union([TradeMarkerSchema, v.null()]),
    v.description(
      'How trades for this subscription are marked. `null` on subscriptions created before trade markers.',
    ),
  ),
})

export type PortfolioSubscription = v.InferOutput<typeof PortfolioSubscriptionSchema>

export const PortfolioWeightRequestBaseSchema = v.pipe(
  v.object({
    percent: v.pipe(
      v.string(),
      v.description(
        'Percentage allocated to this weight. Values must be greater than zero, and all supplied weights must total exactly 100.',
      ),
      v.metadata({ examples: ['50'] }),
    ),
    symbol: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Asset symbol. Required and non-null when `type` is `asset`.'),
      ),
    ),
    type: v.pipe(
      v.picklist(['cash', 'asset']),
      v.description('Type of weight entry in a portfolio.'),
    ),
  }),
  v.description('Shared fields for a portfolio weight in a create or update request.'),
)

export type PortfolioWeightRequestBase = v.InferOutput<typeof PortfolioWeightRequestBaseSchema>

export const PortfolioWeightAssetEntrySchema = v.pipe(
  v.intersect([
    PortfolioWeightRequestBaseSchema,
    v.object({ symbol: v.string(), type: v.literal('asset') }),
  ]),
  v.description('An asset weight. `symbol` is required.'),
)

export type PortfolioWeightAssetEntry = v.InferOutput<typeof PortfolioWeightAssetEntrySchema>

export const PortfolioWeightCashEntrySchema = v.pipe(
  v.intersect([PortfolioWeightRequestBaseSchema, v.object({ type: v.literal('cash') })]),
  v.description('A cash weight. `symbol` is optional and may be null.'),
)

export type PortfolioWeightCashEntry = v.InferOutput<typeof PortfolioWeightCashEntrySchema>

export const PortfolioWeightRequestSchema = v.pipe(
  v.union([
    v.intersect([PortfolioWeightCashEntrySchema, v.object({ type: v.literal('cash') })]),
    v.intersect([PortfolioWeightAssetEntrySchema, v.object({ type: v.literal('asset') })]),
  ]),
  v.description('Weight entry in a portfolio create or update request, selected by `type`.'),
)

export type PortfolioWeightRequest = v.InferOutput<typeof PortfolioWeightRequestSchema>

export const USDPositionSchema = v.pipe(
  v.partial(
    v.object({
      avg_entry_price: v.pipe(
        v.string(),
        v.description('Average entry price of the position in USD'),
        v.metadata({ examples: ['71.43'] }),
      ),
      change_today: v.pipe(
        v.string(),
        v.description('Percent change from last day price (by a factor of 1)'),
        v.metadata({ examples: ['0.67'] }),
      ),
      cost_basis: v.pipe(
        v.string(),
        v.description('Total cost basis in USD'),
        v.metadata({ examples: ['333.33'] }),
      ),
      current_price: v.pipe(
        v.string(),
        v.description('Current asset price per share in USD'),
        v.metadata({ examples: ['80.0'] }),
      ),
      lastday_price: v.pipe(
        v.string(),
        v.description(
          "Last day's asset price per share based on the closing value of the last trading day in USD",
        ),
        v.metadata({ examples: ['79.33'] }),
      ),
      market_value: v.pipe(
        v.string(),
        v.description('Total market value of the position in USD'),
        v.metadata({ examples: ['400.00'] }),
      ),
      unrealized_intraday_pl: v.pipe(
        v.string(),
        v.description('Unrealized profit/loss in USD for the day'),
        v.metadata({ examples: ['6.67'] }),
      ),
      unrealized_intraday_plpc: v.pipe(
        v.string(),
        v.description('Unrealized interday profit/loss percent (by a factor of 1)'),
        v.metadata({ examples: ['0.0084'] }),
      ),
      unrealized_pl: v.pipe(
        v.string(),
        v.description('Unrealized profit/loss in USD'),
        v.metadata({ examples: ['66.67'] }),
      ),
      unrealized_plpc: v.pipe(
        v.string(),
        v.description('Unrealized profit/loss percent (by a factor of 1)'),
        v.metadata({ examples: ['0.2'] }),
      ),
    }),
  ),
  v.description('Position values in USD. This is returned for LCT (non-USD) accounts only.'),
)

export type USDPosition = v.InferOutput<typeof USDPositionSchema>

export const PositionSchema = v.pipe(
  v.object({
    asset_class: AssetClassSchema,
    asset_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Asset ID (For options this represents the option contract ID)'),
      v.metadata({ examples: ['904837e3-3b76-47ec-b432-046db621571b'] }),
    ),
    asset_marginable: v.optional(
      v.pipe(v.boolean(), v.description('Indicates if this asset is marginable')),
    ),
    avg_entry_price: v.pipe(
      v.string(),
      v.description('Average entry price of the position'),
      v.metadata({ examples: ['100.0'] }),
    ),
    avg_entry_swap_rate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The average swap rate of the position. This is only returned for LCT accounts.',
        ),
        v.metadata({ examples: ['1.40'] }),
      ),
    ),
    change_today: v.pipe(
      v.string(),
      v.description('Percent change from last day price (by a factor of 1)'),
      v.metadata({ examples: ['0.0084'] }),
    ),
    cost_basis: v.pipe(
      v.string(),
      v.description('Total cost basis'),
      v.metadata({ examples: ['500.0'] }),
    ),
    current_price: v.pipe(
      v.string(),
      v.description('Current asset price per share'),
      v.metadata({ examples: ['120.0'] }),
    ),
    exchange: v.pipe(
      v.string(),
      v.description('Exchange name of the asset'),
      v.metadata({ examples: ['NASDAQ'] }),
    ),
    lastday_price: v.pipe(
      v.string(),
      v.description(
        "Last day's asset price per share based on the closing value of the last trading day",
      ),
      v.metadata({ examples: ['119.0'] }),
    ),
    market_value: v.pipe(
      v.string(),
      v.description('Total market value of the position'),
      v.metadata({ examples: ['600.0'] }),
    ),
    qty: v.pipe(v.string(), v.description('The number of shares'), v.metadata({ examples: ['5'] })),
    qty_available: v.pipe(
      v.string(),
      v.description(
        'Total number of shares available minus open orders / locked for options covered call',
      ),
      v.metadata({ examples: ['5'] }),
    ),
    side: v.pipe(v.picklist(['long', 'short']), v.metadata({ examples: ['long'] })),
    swap_rate: v.optional(
      v.pipe(
        v.string(),
        v.description('The latest swap rate. This is only returned for LCT accounts.'),
        v.metadata({ examples: ['1.50'] }),
      ),
    ),
    symbol: v.pipe(v.string(), v.description('Asset symbol'), v.metadata({ examples: ['AAPL'] })),
    unrealized_intraday_pl: v.pipe(
      v.string(),
      v.description('Unrealized profit/loss for the day'),
      v.metadata({ examples: ['10.0'] }),
    ),
    unrealized_intraday_plpc: v.pipe(
      v.string(),
      v.description('Unrealized interday profit/loss percent (by a factor of 1)'),
      v.metadata({ examples: ['0.0084'] }),
    ),
    unrealized_pl: v.pipe(
      v.string(),
      v.description('Unrealized profit/loss'),
      v.metadata({ examples: ['100.0'] }),
    ),
    unrealized_plpc: v.pipe(
      v.string(),
      v.description('Unrealized profit/loss percent (by a factor of 1)'),
      v.metadata({ examples: ['0.20'] }),
    ),
    usd: v.optional(USDPositionSchema),
  }),
  v.metadata({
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
  }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const PositionClosedResponseSchema = v.pipe(
  v.object({
    body: v.optional(
      v.pipe(
        v.union([OrderSchema, ClosePositionErrorSchema]),
        v.description(
          'The Order used to close out the position when `status` is 200; otherwise the error object.',
        ),
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Http status code for the attempt to close this position'),
    ),
    symbol: v.pipe(v.string(), v.description('Symbol name of the asset')),
  }),
  v.description(
    'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
  ),
  v.metadata({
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
  }),
)

export type PositionClosedResponse = v.InferOutput<typeof PositionClosedResponseSchema>

export const RebalancerEventRebalanceConditionSchema = v.pipe(
  v.object({
    day: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Calendar day. A lowercase weekday name (`monday` through `friday`) for `weekly`, a day of the month (`1` to `31`) for `monthly` and `quarterly`, and `MM-DD` for `annually`. Omitted when empty.',
        ),
      ),
    ),
    percent: v.optional(
      v.pipe(
        v.string(),
        v.description('Decimal string. Present for drift_band conditions. Omitted when empty.'),
      ),
    ),
    sub_type: v.optional(
      v.pipe(
        v.picklist(['absolute', 'relative', 'weekly', 'monthly', 'quarterly', 'annually']),
        v.description('Omitted when the producer sends no subtype.'),
      ),
    ),
    type: v.picklist(['drift_band', 'calendar', 'on_portfolio_update']),
  }),
  v.description(
    'Rebalance condition on a `portfolio.status_changed` event. Empty `sub_type`, `percent`, and `day` are omitted.',
  ),
)

export type RebalancerEventRebalanceCondition = v.InferOutput<
  typeof RebalancerEventRebalanceConditionSchema
>

export const RebalancerEventPortfolioSchema = v.pipe(
  v.object({
    cooldown_days: v.pipe(v.number(), v.integer()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    description: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    rebalance_conditions: v.array(RebalancerEventRebalanceConditionSchema),
    status: v.picklist(['active', 'inactive', 'needs_adjustment']),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    weights: v.array(PortfolioWeightsSchema),
  }),
  v.description(
    'Portfolio snapshot carried on `portfolio.status_changed`, including weights and rebalance conditions.',
  ),
)

export type RebalancerEventPortfolio = v.InferOutput<typeof RebalancerEventPortfolioSchema>

export const RebalancerPortfolioStatusChangedEventSchema = v.pipe(
  v.object({
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Business time of the portfolio status transition.'),
    ),
    event_id: v.pipe(v.string(), v.ulid()),
    event_type: v.literal('portfolio.status_changed'),
    portfolio: RebalancerEventPortfolioSchema,
  }),
  v.description(
    'Emitted when a portfolio status changes. `at` is the business time of the transition.',
  ),
)

export type RebalancerPortfolioStatusChangedEvent = v.InferOutput<
  typeof RebalancerPortfolioStatusChangedEventSchema
>

export const RebalancerEventRunSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    canceled_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    completed_at: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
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
    initiated_from: PortfolioRunInitiatorSchema,
    portfolio_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    reason: v.nullable(v.string()),
    status: v.pipe(
      v.picklist([
        'QUEUED',
        'IN_PROGRESS',
        'CANCELED',
        'ERROR',
        'TIMEOUT',
        'COMPLETED_ADJUSTED',
        'COMPLETED_SUCCESS',
      ]),
      v.description(
        'Run status delivered on the rebalancer stream. `CANCELED_MID_RUN` is a REST portfolio-run status and is not sent on this stream.',
      ),
    ),
    type: PortfolioRunTypeSchema,
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description(
    'Full run snapshot sent on `run.created` and `run.status_changed`. Order lists are omitted; read them from `GET /v1/rebalancing/runs/{run_id}`.',
  ),
)

export type RebalancerEventRun = v.InferOutput<typeof RebalancerEventRunSchema>

export const RebalancerRunCreatedEventSchema = v.pipe(
  v.object({
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Business time of the run creation.'),
    ),
    event_id: v.pipe(v.string(), v.ulid()),
    event_type: v.literal('run.created'),
    run: RebalancerEventRunSchema,
  }),
  v.description(
    'Emitted when a portfolio run is created. `run` is the full run snapshot, without order lists.',
  ),
)

export type RebalancerRunCreatedEvent = v.InferOutput<typeof RebalancerRunCreatedEventSchema>

export const RebalancerRunStatusChangedEventSchema = v.pipe(
  v.object({
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Business time of the run status transition.'),
    ),
    event_id: v.pipe(v.string(), v.ulid()),
    event_type: v.literal('run.status_changed'),
    run: RebalancerEventRunSchema,
  }),
  v.description(
    'Emitted when a portfolio run status changes. `run` is the same full snapshot sent on `run.created`.',
  ),
)

export type RebalancerRunStatusChangedEvent = v.InferOutput<
  typeof RebalancerRunStatusChangedEventSchema
>

export const RebalancerEventSchema = v.pipe(
  v.union([
    v.intersect([
      RebalancerPortfolioStatusChangedEventSchema,
      v.object({ event_type: v.literal('portfolio.status_changed') }),
    ]),
    v.intersect([
      RebalancerRunCreatedEventSchema,
      v.object({ event_type: v.literal('run.created') }),
    ]),
    v.intersect([
      RebalancerRunStatusChangedEventSchema,
      v.object({ event_type: v.literal('run.status_changed') }),
    ]),
  ]),
  v.description(
    'A correspondent-scoped rebalancer event delivered on `GET /v2/events/rebalancer`.\n\n`event_type` is one of `portfolio.status_changed`, `run.created`, or `run.status_changed`.\n',
  ),
)

export type RebalancerEvent = v.InferOutput<typeof RebalancerEventSchema>

export const RebalancingConditionsSchema = v.partial(
  v.object({
    day: v.pipe(
      v.string(),
      v.description(
        'Used to specify the rebalancing day for conditions of type = calendar. Only permitted and required for type = calendar. In scenarios when the specified day aligns to a non-trading day, the rebalance will be triggered on the preceding trading day. For type= annually, the value must be passed in MM-DD format. If 02-29 is specified and the current year is not a leap year, the rebalance will occur on the trading day preceding 2/29. For type= quarterly and monthly the value must be an integer between 1 and 31 inclusive. This represents the day of month. For quarterly, rebalancing will trigger on this day in January, March, June, and December. If the specified day is non-existent for the month then the rebalancing will trigger on the preceding trading day. For type = weekly, permitted values are Monday, Tuesday, Wednesday, Thursday, Friday.',
      ),
    ),
    percent: v.pipe(
      v.string(),
      v.description(
        'Must be a positive value, up to two decimal places. Only permitted and required for type = drift_band. This is the max allowable drift percent from any target weight (+/-)',
      ),
    ),
    sub_type: v.pipe(
      v.picklist(['absolute', 'relative', 'weekly', 'monthly', 'quarterly', 'annually']),
      v.description(
        'For type = drift_band: absolute or relative. For type = calendar: weekly,monthly, quarterly or annually. For type = on_portfolio_update: there is no subtype',
      ),
    ),
    type: v.pipe(
      v.picklist(['drift_band', 'calendar', 'on_portfolio_update']),
      v.description('Possible values of drift_band, calendar or on_portfolio_update'),
    ),
  }),
)

export type RebalancingConditions = v.InferOutput<typeof RebalancingConditionsSchema>

export const ReportsResponseSchema = v.object({
  account_no: v.string(),
  deadline: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  instant_funding_transfers: v.optional(v.array(InstantFundingSchema)),
  system_date: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  total_amount_owed: v.string(),
  total_interest_penalty: v.string(),
})

export type ReportsResponse = v.InferOutput<typeof ReportsResponseSchema>

export const ReverseBatchJournalRequestSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.array(
        v.partial(
          v.object({
            amount: v.pipe(v.string(), v.description("Journal amount in the entry's `currency`")),
            currency: v.pipe(
              v.string(),
              v.description(
                "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
              ),
            ),
            description: v.pipe(
              v.string(),
              v.description('Journal description, gets returned in the response'),
            ),
            from_account: v.pipe(
              v.string(),
              v.description('The ID of the from_account that you want to journal from'),
            ),
          }),
        ),
      ),
      entry_type: v.pipe(v.literal('JNLC'), v.description('Only supports `JNLC` for now')),
      to_account: v.pipe(
        v.string(),
        v.description('The destination of funds. Most likely is your Sweep Firm Account'),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type ReverseBatchJournalRequest = v.InferOutput<typeof ReverseBatchJournalRequestSchema>

export const VASPSchema = v.pipe(
  v.object({
    address: v.optional(v.string()),
    city: v.optional(v.string()),
    country: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 3166-1 alpha-2 country code for the VASP.'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    did: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^did:[a-zA-Z0-9]*:.*$/)),
        v.description('The W3C Decentralized Identifier (DID) representing the VASP.'),
        v.metadata({ examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'] }),
      ),
    ),
    emailDomain: v.optional(v.string()),
    id: v.pipe(
      v.string(),
      v.description('Opaque identifier for the VASP directory record.'),
      v.metadata({ examples: ['vasp-1'] }),
    ),
    name: v.string(),
    postalCode: v.optional(v.string()),
    state: v.optional(v.string()),
    website: v.optional(v.pipe(v.string(), v.url())),
  }),
  v.description('Virtual Asset Service Provider returned by the directory search.'),
)

export type VASP = v.InferOutput<typeof VASPSchema>

export const SearchVASPsResponseSchema = v.pipe(
  v.object({
    page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
    pages: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of matching records.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    vasps: v.pipe(
      v.array(VASPSchema),
      v.metadata({ examples: [[{ id: 'vasp-1', name: 'Example Exchange' }]] }),
    ),
  }),
  v.description('Paginated VASP directory search results.'),
)

export type SearchVASPsResponse = v.InferOutput<typeof SearchVASPsResponseSchema>

export const SettlementStatusSchema = v.pipe(
  v.picklist(['PENDING', 'AWAITING_ADDITIONAL_FUNDS', 'COMPLETED', 'FAILED']),
  v.description(
    'Values:\n * `PENDING`: Created and waiting to be processed\n * `AWAITING_ADDITIONAL_FUNDS`: Waiting for additional funds to be deposited\n * `COMPLETED`: All transactions are reconciled\n * `FAILED`: Attempt to process this settlement has failed. If this is observed\n  additional remittance information may be required, or one of the transfers being settled\n  accrued additional interest since the settlement was created.\n',
  ),
)

export type SettlementStatus = v.InferOutput<typeof SettlementStatusSchema>

export const SettlementResponseSchema = v.pipe(
  v.object({
    additional_info: v.optional(v.string()),
    asset_class: v.optional(JITAssetClassSchema),
    completed_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description('The currency of the settlement. Only applicable to JIT settlements.\n'),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    interest_amount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The total interest amount accrued on the transfers included in this settlement. Only applicable for instant funding settlements.\n',
        ),
      ),
    ),
    reason: v.optional(
      v.pipe(v.string(), v.description('The reason for failure, if applicable\n')),
    ),
    source_account_number: v.optional(v.string()),
    status: SettlementStatusSchema,
    total_amount: v.string(),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('A settlement response, either from creation or retrieval\n'),
)

export type SettlementResponse = v.InferOutput<typeof SettlementResponseSchema>

export const SettlementsResponseSchema = v.pipe(
  v.object({ settlements: v.array(SettlementResponseSchema) }),
  v.description('Response to a successful settlements request\n'),
)

export type SettlementsResponse = v.InferOutput<typeof SettlementsResponseSchema>

export const SignedAgreementTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The type of agreement that was signed. Union of per-party and per-account\nagreement types returned by `POST /v1/agreements`.\n\nPer-party agreements (no `account_id`):\n- margin_agreement\n- certifications_and_resolutions_statement (legal entities only)\n- nasdaq_agreement\n- nyse_agreement\n- oauth_api_agreement\n- opra_agreement\n- trusted_contact_consent\n- custodian_customer_agreement\n\nPer-account agreements (`account_id` present):\n- account_agreement\n- customer_agreement\n- options_agreement\n- master_securities_lending_agreement\n- crypto_agreement\n- dvp_customer_agreement\n- etc_agreement\n- joint_account_agreement\n',
  ),
  v.metadata({ examples: ['certifications_and_resolutions_statement'] }),
)

export type SignedAgreementType = v.InferOutput<typeof SignedAgreementTypeSchema>

export const SignedAgreementSchema = v.pipe(
  v.strictObject({
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The account associated with this agreement. Present for per-account agreements\nsuch as `customer_agreement`, `account_agreement`, `options_agreement`,\n`master_securities_lending_agreement`, `crypto_agreement`,\n`dvp_customer_agreement`, `etc_agreement`, and `joint_account_agreement`.\n',
        ),
        v.metadata({ examples: ['d7e8f9a0-b1c2-3d4e-5f67-890123456789'] }),
      ),
    ),
    agreement: SignedAgreementTypeSchema,
    ip_address: v.pipe(
      v.string(),
      v.description('The IP address from which the agreement was signed'),
      v.metadata({ examples: ['10.0.0.50'] }),
    ),
    party_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The party that signed the agreement'),
      v.metadata({ examples: ['e4d3c2b1-a098-7654-3210-fedcba987654'] }),
    ),
    revision: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The agreement revision. The format is `XX.YYYY.MM` where XX is an incrementing\nrevision number, YYYY is the year and MM is the month. If the revision is not\nspecified in the request, the active revision will be used, which will align\nwith the [Alpaca Documents Library](https://alpaca.markets/disclosures).\nOmitted for agreement types that do not support revisions\n(`nasdaq_agreement`, `nyse_agreement`, `oauth_api_agreement`).\n',
        ),
        v.metadata({ examples: ['01.2024.02'] }),
      ),
    ),
    signed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the agreement was signed'),
      v.metadata({ examples: ['2024-08-18T14:00:00Z'] }),
    ),
    signer_party_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The party ID of the authorized signer who signed on behalf of a legal entity.\nRequired for legal entity parties.\n',
        ),
        v.metadata({ examples: ['b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c'] }),
      ),
    ),
  }),
  v.description(
    'A signed agreement between a party and Alpaca, as returned by\n`POST /v1/agreements`. Includes both per-party and per-account agreements.\n',
  ),
)

export type SignedAgreement = v.InferOutput<typeof SignedAgreementSchema>

export const TransferStatusSchema = v.pipe(
  v.picklist([
    'QUEUED',
    'APPROVAL_PENDING',
    'PENDING',
    'SENT_TO_CLEARING',
    'REJECTED',
    'CANCELED',
    'APPROVED',
    'COMPLETE',
    'RETURNED',
  ]),
  v.description(
    '- **QUEUED**\nTransfer is in queue to be processed.\n- **APPROVAL_PENDING**\nTransfer is pending approval.\n- **PENDING**\nTransfer is pending processing.\n- **SENT_TO_CLEARING**\nTransfer is being processed by the clearing firm.\n- **REJECTED**\nTransfer is rejected.\n- **CANCELED**\nClient initiated transfer cancellation.\n- **APPROVED**\nTransfer is approved.\n- **COMPLETE**\nTransfer is completed.\n- **RETURNED**\nThe bank issued an ACH return for the transfer.\n',
  ),
  v.metadata({ examples: ['QUEUED'] }),
)

export type TransferStatus = v.InferOutput<typeof TransferStatusSchema>

export const SimulatedIncomingWireSchema = v.pipe(
  v.object({
    account_number: v.pipe(
      v.string(),
      v.description('Account number of the destination account.'),
      v.metadata({ examples: ['123456789'] }),
    ),
    amount: v.pipe(
      v.string(),
      v.description('Amount of the incoming wire.'),
      v.metadata({ examples: ['1000'] }),
    ),
    batch_processed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Not currently populated. Always returns the zero time `0001-01-01T00:00:00Z`.',
      ),
      v.metadata({ examples: ['0001-01-01T00:00:00Z'] }),
    ),
    correspondent: v.pipe(
      v.string(),
      v.description('Your 4-character correspondent code.'),
      v.metadata({ examples: ['TEST'] }),
    ),
    create_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the incoming wire was created.'),
      v.metadata({ examples: ['2026-11-09T17:45:12.123456Z'] }),
    ),
    currency: CurrencySchema,
    delay_until: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The `delay_until` value from the request, or `null` if none was sent. Not used to delay processing.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The incoming wire ID.'),
      v.metadata({ examples: ['0b6c4a9e-2f4d-4b8a-9c1e-7f3d2a1b5c6d'] }),
    ),
    status: TransferStatusSchema,
    wire_instructions: v.pipe(
      v.string(),
      v.description('The `wire_instructions` value from the request.'),
      v.metadata({ examples: ['FFC TEST-123456789'] }),
    ),
  }),
  v.description(
    'A simulated incoming wire transfer created with `POST /v1/testing/incoming_wires`.\n\nAvailable in the sandbox environment only.',
  ),
)

export type SimulatedIncomingWire = v.InferOutput<typeof SimulatedIncomingWireSchema>

export const SortOrderSchema = v.picklist(['ASC', 'DESC'])

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const StatusFundingEventSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Account UUID'),
    ),
    at: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Timestamp of when the transfer status changed'),
    ),
    correspondent: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
      v.description("Correspondent's code"),
    ),
    entity_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      v.description("Entity's UUID"),
    ),
    entity_type: v.pipe(
      v.picklist(['BankRelationship', 'WireBank', 'Transfer', 'FundingWallet']),
      v.description('Type of funding entity that `entity_id` identifies.'),
    ),
    event_id: v.pipe(
      v.pipe(v.string(), v.ulid(), v.minCodePoints(1)),
      v.description('lexically sortable, monotonically increasing character array'),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Used when an a bank relationship is rejected, a wire bank is canceled, etc.',
        ),
      ),
    ),
    status_from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
        ),
      ),
    ),
    status_to: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description(
        'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
      ),
    ),
  }),
  v.description(
    "Represents a change in a Funding entity's status, sent over the events streaming api. Currently, the supported entities are: bank relationships, bank wires, transfers and funding wallets.",
  ),
  v.metadata({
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
  }),
)

export type StatusFundingEvent = v.InferOutput<typeof StatusFundingEventSchema>

export const SystemEventV2Schema = v.pipe(
  v.object({
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp of the event'),
    ),
    description: v.pipe(
      v.string(),
      v.description('The human readable description of the system event'),
    ),
    event_id: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('lexically sortable, monotonically increasing character array'),
    ),
    system_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('the system date to which this system event belongs to'),
    ),
    type: v.pipe(
      v.picklist(['eod_balances_ready', 'eod_positions_ready']),
      v.description('the machine readable type of the system event'),
    ),
  }),
  v.description(
    'Represents that system event had occurred and sent over the events streaming api.\n',
  ),
  v.metadata({
    examples: [
      {
        at: '2026-01-05T10:28:23.163857Z',
        description: 'End-of-day balances are now available.',
        event_id: '01F535Y1FVY8WZHE763HCNS8SZ',
        system_date: '2026-01-05',
        type: 'eod_balances_ready',
      },
    ],
  }),
)

export type SystemEventV2 = v.InferOutput<typeof SystemEventV2Schema>

export const TokenizationIssuerSchema = v.pipe(
  v.picklist(['binance', 'bitget', 'coinbase', 'ondo', 'robinhood', 'st0x', 'xstocks']),
  v.description("The tokenized asset's issuer"),
  v.metadata({ examples: ['xstocks'] }),
)

export type TokenizationIssuer = v.InferOutput<typeof TokenizationIssuerSchema>

export const TokenizationNetworkSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description("The token's blockchain network"),
  v.metadata({ examples: ['solana'] }),
)

export type TokenizationNetwork = v.InferOutput<typeof TokenizationNetworkSchema>

export const TokenizationMintCallbackSchema = v.object({
  client_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
      ),
    ),
  ),
  client_external_account_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
      ),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  network: v.optional(TokenizationNetworkSchema),
  tokenization_request_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the tokenization request'),
  ),
  tx_hash: v.pipe(
    v.string(),
    v.description('Transaction hash of the completed request on the blockchain'),
  ),
  wallet_address: v.optional(
    v.pipe(v.string(), v.description('The wallet address to receive the tokenized asset')),
  ),
})

export type TokenizationMintCallback = v.InferOutput<typeof TokenizationMintCallbackSchema>

export const TokenizationMintRequestSchema = v.object({
  client_request_id: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description(
        'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
      ),
    ),
  ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: v.pipe(
    v.string(),
    v.description(
      'The underlying quantity to convert into the tokenized asset. It can be fractional.',
    ),
  ),
  underlying_symbol: v.pipe(v.string(), v.description('The underlying asset symbol')),
  wallet_address: v.pipe(
    v.string(),
    v.description('The wallet address to receive the tokenized asset'),
  ),
})

export type TokenizationMintRequest = v.InferOutput<typeof TokenizationMintRequestSchema>

export const TokenizationRequestStatusSchema = v.pipe(
  v.picklist(['pending', 'rejected', 'completed']),
  v.description('Status of the tokenization request'),
  v.metadata({ examples: ['completed'] }),
)

export type TokenizationRequestStatus = v.InferOutput<typeof TokenizationRequestStatusSchema>

export const TokenizationMintResponseSchema = v.object({
  client_request_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
      ),
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: v.pipe(
    v.string(),
    v.description('The quantity to convert for this tokenization request. It can be fractional.'),
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: v.pipe(v.string(), v.description('The tokenized asset symbol')),
  tokenization_request_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the tokenization request set by Alpaca'),
  ),
  underlying_symbol: v.pipe(v.string(), v.description('The underlying asset symbol')),
})

export type TokenizationMintResponse = v.InferOutput<typeof TokenizationMintResponseSchema>

export const TokenizationRedeemRequestSchema = v.object({
  client_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
      ),
    ),
  ),
  client_external_account_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
      ),
    ),
  ),
  client_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  issuer_request_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the redemption request set by the issuer'),
  ),
  network: TokenizationNetworkSchema,
  qty: v.pipe(
    v.string(),
    v.description('The quantity to convert into the underlying asset. It can be fractional.'),
  ),
  token_symbol: v.pipe(v.string(), v.description('The tokenized asset symbol')),
  tx_hash: v.pipe(
    v.string(),
    v.description('Transaction hash of the completed request on the blockchain'),
  ),
  underlying_symbol: v.pipe(v.string(), v.description('The underlying asset symbol')),
  wallet_address: v.pipe(
    v.string(),
    v.description('The address where the redeemed tokens were originally held'),
  ),
})

export type TokenizationRedeemRequest = v.InferOutput<typeof TokenizationRedeemRequestSchema>

export const TokenizationRequestTypeSchema = v.pipe(
  v.picklist(['mint', 'redeem']),
  v.description('Tokenization request type'),
  v.metadata({ examples: ['mint'] }),
)

export type TokenizationRequestType = v.InferOutput<typeof TokenizationRequestTypeSchema>

export const TokenizationRedeemResponseSchema = v.object({
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  issuer: TokenizationIssuerSchema,
  issuer_request_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the redemption request set by the issuer'),
  ),
  network: TokenizationNetworkSchema,
  qty: v.pipe(
    v.string(),
    v.description('The quantity to convert into the underlying asset. It can be fractional.'),
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: v.pipe(v.string(), v.description('The tokenized asset symbol')),
  tokenization_request_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the tokenization request set by Alpaca'),
  ),
  tx_hash: v.pipe(
    v.string(),
    v.description('Transaction hash of the completed request on the blockchain'),
  ),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: v.pipe(v.string(), v.description('The underlying asset symbol')),
  wallet_address: v.pipe(
    v.string(),
    v.description('The address where the redeemed tokens were originally held'),
  ),
})

export type TokenizationRedeemResponse = v.InferOutput<typeof TokenizationRedeemResponseSchema>

export const TokenizationTransferStatusSchema = v.pipe(
  v.picklist(['pending', 'completed', 'rejected']),
  v.description(
    'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
  ),
  v.metadata({ examples: ['completed'] }),
)

export type TokenizationTransferStatus = v.InferOutput<typeof TokenizationTransferStatusSchema>

export const TokenizationRequestSchema = v.object({
  account: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  client_account_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
      ),
    ),
  ),
  client_external_account_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
      ),
    ),
  ),
  client_request_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Authorized Participant-supplied label associated with this tokenization request',
      ),
    ),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  fees: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Fees charged for this tokenization request')),
  ),
  issuer: TokenizationIssuerSchema,
  issuer_account: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
      ),
      v.metadata({ deprecated: true }),
    ),
  ),
  issuer_request_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Unique identifier of the tokenization request set by the issuer'),
    ),
  ),
  network: TokenizationNetworkSchema,
  qty: v.pipe(
    v.string(),
    v.description('The quantity to convert for this tokenization request. It can be fractional.'),
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: v.pipe(v.string(), v.description('The tokenized asset symbol')),
  tokenization_request_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the tokenization request set by Alpaca'),
  ),
  transfer_status: v.optional(TokenizationTransferStatusSchema),
  tx_hash: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Transaction hash of the completed request on the blockchain'),
    ),
  ),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: v.pipe(v.string(), v.description('The underlying asset symbol')),
  updated_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  wallet_address: v.pipe(
    v.string(),
    v.description('The wallet address associated with this tokenization request'),
  ),
})

export type TokenizationRequest = v.InferOutput<typeof TokenizationRequestSchema>

export const TradeAccountSchema = v.pipe(
  v.object({
    account_blocked: v.pipe(
      v.boolean(),
      v.description('If true, the account activity by user is prohibited.'),
      v.metadata({ examples: [false] }),
    ),
    account_number: v.pipe(
      v.nullable(v.string()),
      v.description('The account number'),
      v.metadata({ examples: ['927584925'] }),
    ),
    accrued_fees: v.pipe(
      v.string(),
      v.description('Accrued fees'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    admin_configurations: AdminConfigurationsSchema,
    balance_asof: v.pipe(
      v.string(),
      v.description('The date of the snapshot for `last_*` fields'),
      v.metadata({ examples: ['2021-04-01'] }),
    ),
    buying_power: v.pipe(
      v.string(),
      v.description(
        'Current available cash buying power. If multiplier = 2 then buying_power = max(equity-initial_margin(0) * 2). If multiplier = 1 then buying_power = cash.',
      ),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    cash: v.pipe(
      v.string(),
      v.description('Cash balance'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    cash_transferable: v.optional(
      v.pipe(
        v.string(),
        v.description('Cash available for transfer (JNLC)'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    cash_withdrawable: v.optional(
      v.pipe(
        v.string(),
        v.description('Cash available for withdrawal'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    clearing_broker: v.optional(
      v.pipe(v.string(), v.description('Clearing broker'), v.metadata({ examples: ['Velox'] })),
    ),
    created_at: v.pipe(
      v.string(),
      v.description('Timestamp this account was created at'),
      v.metadata({ examples: ['2021-03-01T13:28:49.270232Z'] }),
    ),
    crypto_status: AccountStatusSchema,
    currency: v.pipe(v.string(), v.description('Always USD'), v.metadata({ examples: ['USD'] })),
    effective_buying_power: v.pipe(
      v.string(),
      v.description('Effective buying power (duplicate of buying power)'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    equity: v.pipe(
      v.string(),
      v.description('cash + long_market_value + short_market_value'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The account ID'),
      v.metadata({ examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] }),
    ),
    initial_margin: v.pipe(
      v.string(),
      v.description('Reg T initial margin requirement (continuously updated value)'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    intraday_adjustments: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
        ),
        v.metadata({ examples: ['0'] }),
      ),
    ),
    last_buying_power: v.optional(
      v.pipe(
        v.string(),
        v.description('Value of buying_power as of previous trading day at 16:00:00 ET'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    last_cash: v.optional(
      v.pipe(
        v.string(),
        v.description('Value of all cash as of previous trading day at 16:00:00 ET'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    last_equity: v.pipe(
      v.string(),
      v.description('Equity as of previous trading day at 16:00:00 ET'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    last_initial_margin: v.optional(
      v.pipe(
        v.string(),
        v.description('Value of Reg T margin as of previous trading day at 16:00:00 ET'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    last_long_market_value: v.optional(
      v.pipe(
        v.string(),
        v.description('Value of all long positions as of previous trading day at 16:00:00 ET'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    last_maintenance_margin: v.pipe(
      v.string(),
      v.description('Maintenance margin requirement on the previous trading day'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    last_options_buying_power: v.optional(
      v.pipe(
        v.string(),
        v.description('Value of option buying power as of previous trading day at 16:00:00 ET'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    last_regt_buying_power: v.optional(
      v.pipe(
        v.string(),
        v.description('Value of Reg T buying power as of previous trading day at 16:00:00 ET'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    last_short_market_value: v.optional(
      v.pipe(
        v.string(),
        v.description('Value of all short positions as of previous trading day at 16:00:00 ET'),
        v.metadata({ examples: ['0'] }),
      ),
    ),
    long_market_value: v.pipe(
      v.string(),
      v.description('Real-time MtM value of all long positions held in the account'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    maintenance_margin: v.pipe(
      v.string(),
      v.description('Maintenance margin requirement (continuously updated value)'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    memoposts: v.optional(
      v.pipe(
        v.string(),
        v.description('Outstanding memopost value'),
        v.metadata({ examples: ['100'] }),
      ),
    ),
    multiplier: v.pipe(
      v.string(),
      v.description(
        'Effective buying power multiplier for the account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
      ),
      v.metadata({ examples: ['2'] }),
    ),
    non_marginable_buying_power: v.pipe(
      v.string(),
      v.description('Non-marginable buying power (currently used for only crypto trading)'),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    options_approved_level: v.optional(
      v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        v.description(
          'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    options_buying_power: v.optional(
      v.pipe(
        v.string(),
        v.description('Your buying power for options trading'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    options_trading_level: v.optional(
      v.pipe(
        v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        v.description(
          'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    pending_reg_taf_fees: v.optional(
      v.pipe(
        v.string(),
        v.description('Pending regulatory fees for the account.'),
        v.metadata({ examples: ['0.01'] }),
      ),
    ),
    pending_transfer_out: v.optional(
      v.pipe(
        v.string(),
        v.description('Cash pending transfer out'),
        v.metadata({ examples: ['12345.6789'] }),
      ),
    ),
    portfolio_value: v.pipe(
      v.string(),
      v.description(
        'Total value of cash + holding positions. (This field is deprecated. It is equivalent to the equity field.)',
      ),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    position_market_value: v.pipe(
      v.string(),
      v.description('Real-time MtM value of all the positions held in the account'),
      v.metadata({ examples: ['0'] }),
    ),
    previous_close: v.optional(
      v.pipe(
        v.string(),
        v.description('Previous sessions close time'),
        v.metadata({ examples: ['2021-04-01T19:00:00-04:00'] }),
      ),
    ),
    regt_buying_power: v.pipe(
      v.string(),
      v.description(
        "User's buying power under Regulation T (excess equity - (equity - margin value) - * margin multiplier)",
      ),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    short_market_value: v.pipe(
      v.string(),
      v.description('Real-time MtM value of all short positions held in the account'),
      v.metadata({ examples: ['0'] }),
    ),
    shorting_enabled: v.pipe(
      v.boolean(),
      v.description('Flag to denote whether or not the account is permitted to short'),
      v.metadata({ examples: [false] }),
    ),
    sma: v.pipe(
      v.string(),
      v.description(
        'Value of Special Memorandum Account (will be used at a later date to provide additional buying_power)',
      ),
      v.metadata({ examples: ['12345.6789'] }),
    ),
    status: AccountStatusSchema,
    trade_suspended_by_user: v.pipe(
      v.boolean(),
      v.description('If true, the account is not allowed to place orders.'),
      v.metadata({ examples: [false] }),
    ),
    trading_blocked: v.pipe(
      v.boolean(),
      v.description('If true, the account is not allowed to place orders.'),
      v.metadata({ examples: [false] }),
    ),
    transfers_blocked: v.pipe(
      v.boolean(),
      v.description('If true, the account is not allowed to request money transfers.'),
      v.metadata({ examples: [false] }),
    ),
    user_configurations: v.optional(
      v.pipe(
        v.union([AccountConfigurationsSchema, v.null()]),
        v.description(
          'Custom user-level configuration overrides for this account.\n\nThis field is always present in the response, but its value will be `null` until user-level configurations have been explicitly set for the account.',
        ),
      ),
    ),
  }),
  v.description(
    'This is an extended version of the Account model found [in the trading api](https://alpaca.markets/docs/api-references/trading-api/account/#account-entity).\n\nExtra data has been added that would be useful for brokers.',
  ),
  v.metadata({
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
  }),
)

export type TradeAccount = v.InferOutput<typeof TradeAccountSchema>

export const TradeUpdateEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    '**Common events**\n\nThese are the events that are the expected results of actions you may have taken by sending API requests.\n\nThe meaning of the `timestamp` field changes for each type; the meanings have been specified here for which types the\ntimestamp field will be present.\n\n- `accepted`: Sent when an order is received and accepted by Alpaca.\n- `new`: Sent when an order has been routed to exchanges for execution.\n- `fill`: Sent when your order has been completely filled.\n  - `timestamp`: The time at which the order was filled.\n- `partial_fill`: Sent when a number of shares less than the total remaining quantity on your order has been filled.\n  - `timestamp`: The time at which the shares were filled.\n- `canceled`: Sent when the order transitions to the `canceled` state. This can be triggered by a user-submitted cancel request, by Alpaca as part of automated processing (e.g. corporate-action sweeps, aged-GTC expiration, overnight-session lifecycle), or by an upstream execution venue. When Alpaca populates a machine-readable cause, it is exposed on the top-level `reason` field — see the `reason` property on `TradeUpdateEventV2` for known values (e.g. `CORPORATE_ACTION`).\n  - `timestamp`: The time at which the order was canceled.\n- `expired`: Sent when an order has reached the end of its lifespan, as determined by the order\'s time in force value.\n  - `timestamp`: The time at which the order expired.\n- `done_for_day`: Sent when the order is done executing for the day, and will not receive further updates until the next trading day.\n- `replaced`: Sent when your requested replacement of an order is processed.\n  - `timestamp`: The time at which the order was replaced.\n\n**Rarer events**\n\nThese are events that may rarely be sent due to unexpected circumstances on the exchanges. It is unlikely you will need to design your code around them, but you may still wish to account for the possibility that they will occur.\n\n- `rejected`: Sent when your order has been rejected.\n  - `timestamp`: The time at which the rejection occurred.\n- `pending_new`: Sent when the order has been received by Alpaca and routed to the exchanges, but has not yet been accepted for execution.\n- `stopped`: Sent when your order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred.\n- `pending_cancel`: Sent when the order is awaiting cancellation. Most cancellations will occur without the order entering this state.\n- `pending_replace`: Sent when the order is awaiting replacement.\n- `calculated`: Sent when the order has been completed for the day - it is either `filled` or `done_for_day` - but remaining settlement calculations are still pending.\n- `suspended`: Sent when the order has been suspended and is not eligible for trading.\n- `order_replace_rejected`: Sent when the order replace has been rejected.\n- `order_cancel_rejected`: Sent when the order cancel has been rejected.\n- `trade_bust`: Sent when a previously reported execution has been canceled ("busted") by the upstream exchange.\n- `trade_correct`: Sent when a previously reported trade has been corrected. For example, the exchange may have updated the price, quantity, or another execution parameter after the trade was initially reported.\n- `restated`: Sent when the order is manually modified.\n',
  ),
)

export type TradeUpdateEventType = v.InferOutput<typeof TradeUpdateEventTypeSchema>

export const TradeUpdateEventV2LegSchema = v.pipe(
  v.partial(
    v.object({
      commission: v.pipe(
        v.string(),
        v.description(
          'The commission charged on this leg\'s execution. On a `trade_bust` event it is negative, refunding the busted execution\'s commission.\n\nOmitted when the execution carries no commission, such as on an equity leg. A zero commission is sent as `"0"`.\n\nA later event can list the same execution again, so key commissions by `execution_id` instead of adding up every event.',
        ),
        v.metadata({ examples: ['0.65'] }),
      ),
      execution_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.',
        ),
      ),
      order_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('Order UUID'),
      ),
      price: v.pipe(v.string(), v.description('The average price per share for this event.')),
      qty: v.pipe(v.string(), v.description('The amount of shares filled for this event')),
      symbol: v.pipe(v.string(), v.description('Symbol of an asset')),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp of this event leg\n'),
      ),
    }),
  ),
  v.description('Represents filled qty/price and commission of legs.'),
)

export type TradeUpdateEventV2Leg = v.InferOutput<typeof TradeUpdateEventV2LegSchema>

export const TradeUpdateEventV2Schema = v.pipe(
  v.partial(
    v.object({
      account_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('Account UUID'),
      ),
      at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.minCodePoints(1),
        ),
        v.description('Timestamp of event'),
      ),
      event: TradeUpdateEventTypeSchema,
      event_id: v.pipe(
        v.pipe(v.string(), v.ulid()),
        v.description('lexically sortable, monotonically increasing character array'),
      ),
      execution_id: v.pipe(
        v.string(),
        v.description(
          'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.\nNot present for `MultilegOptions`\n',
        ),
      ),
      legs: v.pipe(
        v.array(TradeUpdateEventV2LegSchema),
        v.description(
          'Only present when event is for `MultilegOptions`. Represents filled qty/price and commission of legs.\n',
        ),
      ),
      order: OrderSchema,
      position_qty: v.pipe(
        v.string(),
        v.description(
          'Only present when event is either `fill` or `partial_fill` other than `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
        ),
      ),
      position_qtys: v.pipe(
        v.string(),
        v.description(
          'Only present when event is either `fill` or `partial_fill` for `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
        ),
      ),
      previous_execution_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'ID of the original execution that was busted or corrected (present only in trade_bust and trade_correct events).',
        ),
      ),
      price: v.pipe(
        v.string(),
        v.description(
          'Only present when event is either `fill` or `partial_fill`. The average price per share at which the order was filled.',
        ),
      ),
      qty: v.pipe(
        v.string(),
        v.description(
          'Only present when event is either `fill`, `partial_fill`, `trade_bust` and `trade_correct`. The amount of shares this Trade order was for. <br /> For `trade_bust` events, the qty field may be negative, representing a reversal of the original quantity.',
        ),
      ),
      reason: v.pipe(
        v.nullable(v.string()),
        v.description(
          "Machine-readable code that explains **why** the event occurred. Only present when a reason applies; omitted from routine lifecycle events such as `new`, `fill`, and `partial_fill`.\n\nKnown values:\n\n| Value | Event(s) | Meaning |\n| --- | --- | --- |\n| `CORPORATE_ACTION` | `canceled` | Alpaca canceled the order internally because the underlying is scheduled for a mandatory corporate action other than a cash dividend (e.g. reverse split, symbol/CUSIP change, merger, liquidation). Emitted by the overnight-session lifecycle and, where enabled by Alpaca, the daytime GTC corporate-action sweep. Not emitted when the cancel is routed to the upstream venue instead (e.g. day-session, `extended_hours=false`, agency- or mixed-capacity orders); those `canceled` events carry the venue's own text in `reason` if any. |\n| `TOO_LATE_TO_CANCEL` | `order_cancel_rejected`, `order_replace_rejected` | The cancel or replace request arrived after the order had already reached a terminal state (typically `filled`). |\n| `TRADE_BUST` | `trade_bust` | Alpaca operations replayed or synthesized a bust of a previously reported execution. Busts that originate from the upstream venue surface the venue's own text in `reason` (or omit it entirely), so consumers should not rely on `TRADE_BUST` alone to identify all busts — key on the `event` field (`trade_bust`) for that. |\n\nFree-form strings may also appear in `reason`. In particular, `canceled`, `trade_bust`, and `trade_correct` events originating from the upstream venue carry the venue's own text field (when the venue provides one) rather than an Alpaca-defined code. Consumers should tolerate unknown values and, where they need to distinguish cases, key on `event` first and use `reason` as a secondary hint.\n",
        ),
        v.metadata({ examples: ['CORPORATE_ACTION'] }),
      ),
      settle_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          'Settlement date of the trade in format `YYYY-MM-DD` for `fill` and `partial_fill` events',
        ),
        v.metadata({ examples: ['2026-03-03'] }),
      ),
      swap_rate: v.pipe(
        v.string(),
        v.description(
          'Only present for `local currency trading account` or `crypto asset trade` when event is either `fill` or `partial_fill`. The swap rate at which the current trade was filled.',
        ),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Has various different meanings depending on the value of `event`, please see the [Trading Events](https://alpaca.markets/docs/api-references/broker-api/events/#trade-events)\nEnum in the documentation or the TradeUpdateEventType model for more details on when it means different things.\n',
        ),
      ),
    }),
  ),
  v.description('Represents an update to an order/trade, sent over the events streaming api.'),
)

export type TradeUpdateEventV2 = v.InferOutput<typeof TradeUpdateEventV2Schema>

export const TransactionSchema = v.pipe(
  v.partial(
    v.object({
      account_id: v.pipe(v.string(), v.description('The ledger ID')),
      account_name: v.pipe(v.string(), v.description('The ledger name')),
      account_no: v.pipe(v.string(), v.description('The ledger account number')),
      amount: v.pipe(v.string(), v.description('Total amount of the transaction')),
      balance: v.pipe(
        v.string(),
        v.description('Ending balance after the transaction has been applied'),
      ),
      contra_account_name: v.pipe(v.string(), v.description('Contra account of transaction')),
      description: v.pipe(v.string(), v.description('Plain text overview of the transaction')),
      entry_type: v.pipe(v.string(), v.description('Type of transaction')),
      system_date: v.pipe(v.string(), v.description('Date of transaction')),
    }),
  ),
  v.metadata({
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
  }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TransferIRADetailsSchema = v.partial(
  v.object({
    distribution_reason: v.pipe(v.string(), v.metadata({ examples: ['normal'] })),
    fed_withholding_amount: v.pipe(v.string(), v.metadata({ examples: ['102.5'] })),
    fed_withholding_pct: v.pipe(v.string(), v.metadata({ examples: ['10.25'] })),
    state_withholding_amount: v.pipe(v.string(), v.metadata({ examples: ['97.5'] })),
    state_withholding_pct: v.pipe(v.string(), v.metadata({ examples: ['9.75'] })),
    tax_year: v.pipe(v.string(), v.metadata({ examples: ['2024'] })),
  }),
)

export type TransferIRADetails = v.InferOutput<typeof TransferIRADetailsSchema>

export const TransferSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The account ID'),
    ),
    additional_information: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Additional information. Only applies when type = "wire".'),
      ),
    ),
    amount: v.pipe(v.string(), v.description('Must be > 0.00')),
    bank_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the Bank, only present if type = "wire"'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when transfer was created'),
    ),
    direction: TransferDirectionSchema,
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when transfer expires'),
      ),
    ),
    fee: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Fee amount to be collected. Only applies when type = "wire".'),
      ),
    ),
    fee_payment_method: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Either "user" or "invoice". Only applies when type = "wire".'),
      ),
    ),
    hold_until: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The transfer ID'),
    ),
    instant_amount: v.optional(v.string()),
    ira: v.optional(TransferIRADetailsSchema),
    reason: v.optional(v.pipe(v.nullable(v.string()), v.description('Cause of the status'))),
    relationship_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ACH relationship ID only present if type = "ach"'),
      ),
    ),
    requested_amount: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Must be > 0.00. Only applies when type = "wire".'),
      ),
    ),
    status: TransferStatusSchema,
    type: TransferTypeSchema,
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when transfer was updated'),
      ),
    ),
  }),
  v.description(
    "Transfers allow you to transfer money/balance into your end customers' account (deposits) or out (withdrawal).\n\n[Main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#the-transfer-object)",
  ),
  v.metadata({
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
  }),
)

export type Transfer = v.InferOutput<typeof TransferSchema>

export const TransferStatusFromSchema = v.pipe(
  v.union([TransferStatusSchema, v.literal('')]),
  v.description(
    'Previous transfer status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
  ),
)

export type TransferStatusFrom = v.InferOutput<typeof TransferStatusFromSchema>

export const TransferStatusEventSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Account UUID'),
    ),
    at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Timestamp of when the transfer status changed'),
    ),
    event_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
        ),
      ),
    ),
    event_ulid: v.pipe(
      v.pipe(v.string(), v.ulid()),
      v.description('lexically sortable, monotonically increasing character array'),
    ),
    status_from: TransferStatusFromSchema,
    status_to: TransferStatusSchema,
    transfer_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.minCodePoints(1),
      ),
      v.description('Transfer UUID'),
    ),
  }),
  v.description("Represents a change in a Transfer's status, sent over the events streaming api."),
  v.metadata({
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
  }),
)

export type TransferStatusEvent = v.InferOutput<typeof TransferStatusEventSchema>

export const TravelRuleValidationErrorCodeSchema = v.pipe(
  v.picklist([
    'INVALID_DATA',
    'UNKNOWN_VASP',
    'ADDRESS_BELONGS_TO_VASP',
    'TRAVEL_RULE_ACTION_REQUIRED',
    'BENEFICIARY_NAME_REQUIRED',
  ]),
  v.description('Machine-readable code identifying the travel rule validation failure.'),
  v.metadata({ examples: ['BENEFICIARY_NAME_REQUIRED'] }),
)

export type TravelRuleValidationErrorCode = v.InferOutput<
  typeof TravelRuleValidationErrorCodeSchema
>

export const TravelRuleFieldOptionSchema = v.pipe(
  v.object({ description: v.string(), value: v.string() }),
  v.description('Allowed value for a travel rule field that accepts a fixed set of choices.'),
)

export type TravelRuleFieldOption = v.InferOutput<typeof TravelRuleFieldOptionSchema>

export const TravelRuleRequiredFieldSchema = v.pipe(
  v.object({
    description: v.string(),
    field: v.string(),
    options: v.optional(
      v.pipe(
        v.nullable(v.array(TravelRuleFieldOptionSchema)),
        v.description(
          "List of valid choices for 'enum' types. Null for simple strings or booleans.",
        ),
      ),
    ),
    value_type: v.picklist(['string', 'bool']),
  }),
  v.description('Request field required to complete a travel rule action.'),
)

export type TravelRuleRequiredField = v.InferOutput<typeof TravelRuleRequiredFieldSchema>

export const TravelRuleNextActionSchema = v.pipe(
  v.object({
    description: v.string(),
    name: v.string(),
    required_fields: v.optional(v.array(TravelRuleRequiredFieldSchema)),
    type: v.picklist(['REQUIRED', 'ONE_OF']),
  }),
  v.description('Action the client must take to satisfy travel rule requirements.'),
)

export type TravelRuleNextAction = v.InferOutput<typeof TravelRuleNextActionSchema>

export const TravelRuleValidationErrorSchema = v.pipe(
  v.object({
    error_code: TravelRuleValidationErrorCodeSchema,
    message: v.pipe(
      v.string(),
      v.metadata({
        examples: ["Please provide the beneficiary's name. Select one of the following options."],
      }),
    ),
    next_actions: v.pipe(
      v.array(TravelRuleNextActionSchema),
      v.description('A list of actions to be taken to fulfill information requirements.'),
      v.metadata({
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
    ),
  }),
  v.description('Travel rule validation failure and the actions required to correct it.'),
)

export type TravelRuleValidationError = v.InferOutput<typeof TravelRuleValidationErrorSchema>

export const WalletErrorSchema = v.pipe(
  v.strictObject({
    message: v.pipe(v.string(), v.metadata({ examples: ['travel_rule_info is missing'] })),
  }),
  v.description('A wallet error response.'),
)

export type WalletError = v.InferOutput<typeof WalletErrorSchema>

export const TravelRuleErrorResponseSchema = v.pipe(
  v.union([TravelRuleValidationErrorSchema, WalletErrorSchema]),
  v.description('A wallet or travel rule validation error.'),
)

export type TravelRuleErrorResponse = v.InferOutput<typeof TravelRuleErrorResponseSchema>

export const TravelRuleManualEntrySchema = v.pipe(
  v.object({
    vasp_name: v.pipe(
      v.string(),
      v.description('The name of the receiving exchange.'),
      v.metadata({ examples: ['Alpaca'] }),
    ),
    vasp_website: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description("The receiving exchange's website."),
      v.metadata({ examples: ['https://alpaca.markets'] }),
    ),
  }),
  v.description(
    'Information about a beneficiary VASP that is not available in the VASP directory.',
  ),
)

export type TravelRuleManualEntry = v.InferOutput<typeof TravelRuleManualEntrySchema>

export const TravelRuleInfoSchema = v.pipe(
  v.partial(
    v.object({
      beneficiary_country_of_residence: v.pipe(
        v.string(),
        v.description("ISO 3166-1 country code for the beneficiary's country of residence."),
        v.metadata({ examples: ['US'] }),
      ),
      beneficiary_entity_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description("The beneficiary's legal entity name (required for legal entities)"),
        v.metadata({ examples: ['Alpaca Crypto LLC'] }),
      ),
      beneficiary_family_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description("The beneficiary's last name (required for natural persons)"),
        v.metadata({ examples: ['Doe'] }),
      ),
      beneficiary_geographic_address_building_number: v.pipe(
        v.string(),
        v.description("Building number in the beneficiary's geographic address."),
        v.metadata({ examples: ['1'] }),
      ),
      beneficiary_geographic_address_country: v.pipe(
        v.string(),
        v.description(
          "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
        ),
        v.metadata({ examples: ['US'] }),
      ),
      beneficiary_geographic_address_post_code: v.pipe(
        v.string(),
        v.description("Postal code in the beneficiary's geographic address."),
        v.metadata({ examples: ['10001'] }),
      ),
      beneficiary_geographic_address_street_name: v.pipe(
        v.string(),
        v.description("Street name in the beneficiary's geographic address."),
        v.metadata({ examples: ['Main Street'] }),
      ),
      beneficiary_geographic_address_town_name: v.pipe(
        v.string(),
        v.description("Town or city in the beneficiary's geographic address."),
        v.metadata({ examples: ['New York'] }),
      ),
      beneficiary_given_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description("The beneficiary's first name (required for natural persons)"),
        v.metadata({ examples: ['John'] }),
      ),
      beneficiary_is_self_hosted: v.pipe(
        v.boolean(),
        v.description('Beneficiary is receiving funds to a self-hosted / non-custodial wallet'),
        v.metadata({ examples: [true] }),
      ),
      beneficiary_manual_entry: TravelRuleManualEntrySchema,
      beneficiary_vasp_id: v.pipe(
        v.pipe(v.string(), v.regex(/^did:[a-zA-Z0-9]*:.*$/)),
        v.description(
          "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
        ),
        v.metadata({ examples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'] }),
      ),
    }),
  ),
  v.description(
    'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
  ),
)

export type TravelRuleInfo = v.InferOutput<typeof TravelRuleInfoSchema>

export const UnexpectedErrorSchema = v.pipe(
  v.object({ error: v.string(), message: v.string() }),
  v.description(
    'Returned when request handling stops unexpectedly. This body has no numeric code.',
  ),
)

export type UnexpectedError = v.InferOutput<typeof UnexpectedErrorSchema>

export const UpdateOrderRequestSchema = v.pipe(
  v.partial(
    v.object({
      advanced_instructions: AdvancedInstructionsSchema,
      client_order_id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description(
          'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
        ),
        v.metadata({ examples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'] }),
      ),
      limit_price: v.pipe(
        v.string(),
        v.description(
          "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
        ),
        v.metadata({ examples: ['3.14'] }),
      ),
      notional: v.pipe(
        v.string(),
        v.description(
          'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
        ),
        v.metadata({ examples: ['750'] }),
      ),
      qty: v.pipe(
        v.string(),
        v.description(
          'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
        ),
        v.metadata({ examples: ['4'] }),
      ),
      stop_price: v.pipe(
        v.string(),
        v.description("Required if original order's `type` field was stop or stop_limit"),
        v.metadata({ examples: ['3.14'] }),
      ),
      time_in_force: TimeInForceSchema,
      trail: v.pipe(
        v.string(),
        v.description('The new value of the trail_price or trail_percent'),
        v.metadata({ examples: ['3.14'] }),
      ),
    }),
  ),
  v.description(
    'Represents the fields that are editable in an order replace/update call.\n\nNote: client_order_id is currently not editable on its own, one of the other fields must be changed at the same time to effectively replace the order.\n\nNote: `commission`, `commission_type`, and `commission_bps` are not editable. They are ignored on a replace request and have no effect.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
  ),
)

export type UpdateOrderRequest = v.InferOutput<typeof UpdateOrderRequestSchema>

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = v.pipe(
  v.object({ travel_rule_info: TravelRuleInfoSchema }),
  v.description('Travel rule information to associate with a whitelisted address.'),
)

export type UpdateWhitelistedAddressTravelRuleInfoRequest = v.InferOutput<
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema
>

export const WatchlistSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the account that owns this watchlist.\n'),
    ),
    assets: v.optional(
      v.pipe(
        v.array(AssetSchema),
        v.description('The contents of the watchlist, in the order as registered'),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When watchlist was created'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the watchlist itself.\n'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
      v.description('User friendly Name of watchlist'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When watchlist was last updated'),
    ),
  }),
  v.description(
    'Represents a set of securities observed by a user.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
  ),
)

export type Watchlist = v.InferOutput<typeof WatchlistSchema>

export const WatchlistWithoutAssetSchema = v.pipe(
  v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the account that owns this watchlist.\n'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When watchlist was created'),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the watchlist itself.\n'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/)),
      v.description('User friendly Name of watchlist'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When watchlist was last updated'),
    ),
  }),
  v.description('Represents a set of securities observed by a user.'),
)

export type WatchlistWithoutAsset = v.InferOutput<typeof WatchlistWithoutAssetSchema>

export const WhitelistedAddressSchema = v.partial(
  v.object({
    address: v.pipe(v.string(), v.description('The whitelisted address')),
    asset: v.pipe(
      v.string(),
      v.description('Symbol of underlying asset for the whitelisted address'),
    ),
    chain: v.pipe(v.string(), v.description('Underlying network this address represents')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp (RFC3339) of account creation.'),
    ),
    id: v.pipe(v.string(), v.description('Unique ID for whitelisted address')),
    status: v.pipe(
      v.picklist(['APPROVED', 'PENDING']),
      v.description(
        'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
      ),
    ),
    travel_rule_info: v.pipe(
      TravelRuleInfoSchema,
      v.description('Travel rule information associated with the whitelisted address.'),
    ),
  }),
)

export type WhitelistedAddress = v.InferOutput<typeof WhitelistedAddressSchema>

export const BicSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z0-9]{11}$/), v.codePoints(11)),
  v.description('Business Identifier Code (BIC/SWIFT).'),
  v.metadata({ examples: ['IRVTUS3NXXX'] }),
)

export type Bic = v.InferOutput<typeof BicSchema>

export const BondStatusSchema = v.pipe(
  v.picklist(['outstanding', 'matured', 'pre_issuance']),
  v.description('Status of the bond.'),
)

export type BondStatus = v.InferOutput<typeof BondStatusSchema>

export const CalendarDaySchema = v.pipe(
  v.object({
    core_end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The end time of the core market session.'),
      v.metadata({ examples: ['2025-01-02T16:00:00-05:00'] }),
    ),
    core_start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of the core market session.'),
      v.metadata({ examples: ['2025-01-02T09:30:00-05:00'] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date of the calendar day.'),
      v.metadata({ examples: ['2025-01-02'] }),
    ),
    lunch_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time of the lunch session.'),
      ),
    ),
    lunch_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time of the lunch session.'),
      ),
    ),
    post_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time of the after-hours session.'),
        v.metadata({ examples: ['2025-01-02T20:00:00-05:00'] }),
      ),
    ),
    post_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time of the after-hours session.'),
        v.metadata({ examples: ['2025-01-02T16:00:00-05:00'] }),
      ),
    ),
    pre_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time of the pre-market session.'),
        v.metadata({ examples: ['2025-01-02T09:30:00-05:00'] }),
      ),
    ),
    pre_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time of the pre-market session.'),
        v.metadata({ examples: ['2025-01-02T04:00:00-05:00'] }),
      ),
    ),
    settlement_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The settlement date.'),
        v.metadata({ examples: ['2025-01-03'] }),
      ),
    ),
  }),
  v.description('A calendar day.'),
)

export type CalendarDay = v.InferOutput<typeof CalendarDaySchema>

export const CallTypeSchema = v.pipe(
  v.picklist(['ordinary', 'make_whole', 'regulatory', 'special']),
  v.description(
    'The type of call on the bond refers to one of a variety of circumstances under which a callable bond may be called.',
  ),
)

export type CallType = v.InferOutput<typeof CallTypeSchema>

export const MarketAcronymSchema = v.pipe(
  v.string(),
  v.description('The acronym of the market.'),
  v.metadata({ examples: ['NYSE'] }),
)

export type MarketAcronym = v.InferOutput<typeof MarketAcronymSchema>

export const MicSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z0-9]{4}$/), v.codePoints(4)),
  v.description('Market identifier code (ISO 10383).'),
  v.metadata({ examples: ['XNYS'] }),
)

export type Mic = v.InferOutput<typeof MicSchema>

export const MarketNameSchema = v.pipe(
  v.string(),
  v.description('The full name of the market.'),
  v.metadata({ examples: ['New York Stock Exchange'] }),
)

export type MarketName = v.InferOutput<typeof MarketNameSchema>

export const MarketTimezoneSchema = v.pipe(
  v.string(),
  v.description('The timezone of the market.'),
  v.metadata({ examples: ['America/New_York'] }),
)

export type MarketTimezone = v.InferOutput<typeof MarketTimezoneSchema>

export const PublicMarketSchema = v.pipe(
  v.object({
    acronym: MarketAcronymSchema,
    bic: v.optional(BicSchema),
    mic: v.optional(MicSchema),
    name: MarketNameSchema,
    timezone: MarketTimezoneSchema,
  }),
  v.description('A market.'),
)

export type PublicMarket = v.InferOutput<typeof PublicMarketSchema>

export const PhaseSchema = v.picklist(['closed', 'pre', 'core', 'lunch', 'post'])

export type Phase = v.InferOutput<typeof PhaseSchema>

export const ClockSchema = v.object({
  is_market_day: v.pipe(v.boolean(), v.description('Whether the clock is on a market day.')),
  market: PublicMarketSchema,
  next_market_close: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Next market close timestamp'),
  ),
  next_market_open: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Next market open timestamp'),
  ),
  phase: PhaseSchema,
  phase_until: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The end of the current phase.'),
  ),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The time on the clock.'),
  ),
})

export type Clock = v.InferOutput<typeof ClockSchema>

export const ClockRespSchema = v.pipe(
  v.object({ clocks: v.array(ClockSchema) }),
  v.description('Clock response.'),
)

export type ClockResp = v.InferOutput<typeof ClockRespSchema>

export const CouponFrequencySchema = v.pipe(
  v.picklist(['annual', 'semi_annual', 'quarterly', 'monthly', 'zero']),
  v.description('How often the coupon is paid'),
)

export type CouponFrequency = v.InferOutput<typeof CouponFrequencySchema>

export const CouponTypeSchema = v.pipe(
  v.picklist(['fixed', 'floating', 'zero']),
  v.description('The type of the coupon rate'),
)

export type CouponType = v.InferOutput<typeof CouponTypeSchema>

export const DayCountSchema = v.pipe(
  v.picklist(['A/360', 'A/365', '30/360', '30/365', 'A/A', '30E/360', 'B/252', 'A/364']),
  v.description(
    'The day count convention used to calculate accrued interest.\n\n- `A/360`: calculates the daily interest using a 360-day year and then multiplies that by the actual number of days in each time period.\n- `A/365`: calculates the daily interest using a 365-day year and then multiplies that by the actual number of days in each time period.\n- `30/360`: calculates the daily interest using a 360-day year and then multiplies that by 30 (standardized month).\n- `30/365`: calculates the daily interest using a 365-day year and then multiplies that by 30 (standardized month).\n- `A/A`: calculates the daily interest using the actual number of days in the year and then multiplies that by the actual number of days in each time period.\n- `30E/360`: number of days equals to the actual number of days (for February). If the start date or the end date of the period is the 31st of a month, that date is set to the 30th. The number of days in a year is 360.\n- `B/252`: calculates the daily interest using a 252-business-day year and then multiplies that by the actual number of days in each time period.\n- `A/364`: calculates the daily interest using a 364-day year and then multiplies that by the actual number of days in each time period.\n',
  ),
)

export type DayCount = v.InferOutput<typeof DayCountSchema>

export const LegacyCalendarDaySchema = v.pipe(
  v.object({
    close: v.pipe(
      v.string(),
      v.description('The time the market closes at on this date in HH:MM format.'),
      v.metadata({ examples: ['16:00'] }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date string in YYYY-MM-DD format.'),
      v.metadata({ examples: ['2025-01-02'] }),
    ),
    open: v.pipe(
      v.string(),
      v.description('The time the market opens at on this date in HH:MM format.'),
      v.metadata({ examples: ['09:30'] }),
    ),
    session_close: v.pipe(
      v.string(),
      v.description('The time the session closes at on this date in HHMM format.'),
      v.metadata({ examples: ['2000'] }),
    ),
    session_open: v.pipe(
      v.string(),
      v.description('The time the session opens at on this date in HHMM format.'),
      v.metadata({ examples: ['0400'] }),
    ),
    settlement_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
      ),
      v.metadata({ examples: ['2025-01-03'] }),
    ),
  }),
  v.description('A calendar day.'),
)

export type LegacyCalendarDay = v.InferOutput<typeof LegacyCalendarDaySchema>

export const LegacyClockSchema = v.pipe(
  v.object({
    is_open: v.pipe(v.boolean(), v.description('Whether or not the market is open.')),
    next_close: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Next market close timestamp.'),
    ),
    next_open: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Next market open timestamp.'),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Current timestamp.'),
    ),
  }),
  v.metadata({
    examples: [
      {
        is_open: true,
        next_close: '2025-06-24T16:00:00-04:00',
        next_open: '2025-06-25T09:30:00-04:00',
        timestamp: '2025-06-24T14:15:22-04:00',
      },
    ],
  }),
)

export type LegacyClock = v.InferOutput<typeof LegacyClockSchema>

export const LegacyPublicCalendarRespSchema = v.array(LegacyCalendarDaySchema)

export type LegacyPublicCalendarResp = v.InferOutput<typeof LegacyPublicCalendarRespSchema>

export const MarketSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The market identifier (MIC, BIC, or acronym).'),
)

export type Market = v.InferOutput<typeof MarketSchema>

export const PublicCalendarRespSchema = v.pipe(
  v.object({
    calendar: v.pipe(v.array(CalendarDaySchema), v.description('The market calendar.')),
    market: PublicMarketSchema,
  }),
  v.description('Calendar response.'),
)

export type PublicCalendarResp = v.InferOutput<typeof PublicCalendarRespSchema>

export const SpOutlookSchema = v.pipe(
  v.picklist(['positive', 'negative', 'developing', 'stable', 'not_rated', 'not_meaningful']),
  v.description(
    "A Standard & Poor's rating outlook indicates S&P's view regarding the potential direction of a long-term credit rating over the intermediate term (2 years for investment grade, 1 year for speculative grade)",
  ),
)

export type SpOutlook = v.InferOutput<typeof SpOutlookSchema>

export const TreasurySubtypeSchema = v.pipe(
  v.picklist(['bond', 'bill', 'note', 'strips', 'tips', 'floating']),
  v.description('The subtype of the treasury.'),
)

export type TreasurySubtype = v.InferOutput<typeof TreasurySubtypeSchema>

export const UsCorporateSchema = v.pipe(
  v.object({
    accrued_interest: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The interest that has accumulated on a bond in dollars per bond between the last interest payment and the present date that has not yet been paid to the bondholder',
        ),
      ),
    ),
    bond_status: BondStatusSchema,
    call_type: v.optional(CallTypeSchema),
    callable: v.pipe(
      v.boolean(),
      v.description(
        'Whether the bond is callable, meaning the issuer has the right, but not the obligation to redeem the bond - in other words, pay out the bondholder - before its maturity date at a set price (the call price)',
      ),
    ),
    close_price: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
        ),
      ),
    ),
    close_price_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the close price'),
      ),
    ),
    close_yield_to_maturity: v.optional(
      v.pipe(v.number(), v.description('Yield to maturity of the treasury after the last close')),
    ),
    close_yield_to_worst: v.optional(
      v.pipe(v.number(), v.description('Yield to worst of the treasury after the last close')),
    ),
    convertible: v.pipe(
      v.boolean(),
      v.description('A flag indicating whether the bond is convertible'),
    ),
    country_domicile: v.pipe(
      v.string(),
      v.description(
        'The country where the corporate is domiciled in the 2-alpha country code format (e.g., US, CA)',
      ),
    ),
    coupon: v.pipe(
      v.number(),
      v.description('The annual interest rate paid on the bond as a percentage of par value'),
    ),
    coupon_frequency: CouponFrequencySchema,
    coupon_type: CouponTypeSchema,
    cusip: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z0-9]{9}$/), v.codePoints(9)),
      v.description(
        'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
      ),
    ),
    dated_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The dated date marks the beginning of the period for which interest starts accruing on the bond',
      ),
    ),
    day_count: DayCountSchema,
    description: v.pipe(v.string(), v.description('Description of the corporate bond')),
    description_short: v.pipe(v.string(), v.description('Short description of the corporate bond')),
    first_coupon_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the first coupon payment'),
      ),
    ),
    fractionable: v.pipe(
      v.boolean(),
      v.description('Whether the corporate can be traded in fractional amounts'),
    ),
    isin: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}[A-Z0-9]{9}[0-9]$/), v.codePoints(12)),
      v.description('International Securities Identification Number'),
    ),
    issue_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date on which the bond was issued'),
    ),
    issue_minimum_denomination: v.pipe(
      v.number(),
      v.description('The smallest unit of the bond that can be purchased at its initial offering'),
    ),
    issue_price: v.pipe(
      v.number(),
      v.description(
        'The price at which the bond was originally issued as a percentage of par value',
      ),
    ),
    issue_size: v.pipe(
      v.number(),
      v.description('The total size amount of the bond issue in the issuing currency'),
    ),
    issuer: v.pipe(v.string(), v.description('The name of the issuer of the corporate bond')),
    last_coupon_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the last coupon payment'),
      ),
    ),
    liquidity_institutional_aggregate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell (no minimum trading sizes)',
        ),
      ),
    ),
    liquidity_institutional_buy: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy (no minimum trading sizes)',
        ),
      ),
    ),
    liquidity_institutional_sell: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell (no minimum trading sizes)',
        ),
      ),
    ),
    liquidity_micro_aggregate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to $1,000.00',
        ),
      ),
    ),
    liquidity_micro_buy: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Score (from 1-5 if the bond is priced, or null if the bond is not tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $1,000.00',
        ),
      ),
    ),
    liquidity_micro_sell: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to $1,000.00',
        ),
      ),
    ),
    liquidity_retail_aggregate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to 10,000',
        ),
      ),
    ),
    liquidity_retail_buy: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $10,000.00',
        ),
      ),
    ),
    liquidity_retail_sell: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to 10,000',
        ),
      ),
    ),
    marginable: v.pipe(v.boolean(), v.description('Whether the corporate is marginable')),
    maturity_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date on which the bond matures'),
      ),
    ),
    next_call_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the next possible call on the bond.'),
      ),
    ),
    next_call_price: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The price at which a callable bond can be redeemed by the issuer on the next call date, as a percentage of par.',
        ),
      ),
    ),
    next_coupon_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the next coupon payment'),
      ),
    ),
    par_value: v.pipe(
      v.number(),
      v.description(
        'The amount that the issuer of the bond will pay back to the bondholder upon maturity',
      ),
    ),
    perpetual: v.pipe(
      v.boolean(),
      v.description('A flag representing whether a bond is perpetual'),
    ),
    puttable: v.pipe(
      v.boolean(),
      v.description(
        'Whether the bond is puttable, meaning the bondholder has the right, but not the obligation to sell the bond back to the issuer at a set price (the put price) on specified dates before maturity',
      ),
    ),
    reg_s: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the security falls under Regulation S, a rule that provides an exemption from the registration requirements for securities offerings made outside the United States',
      ),
    ),
    reissue_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date on which the corporate was reissued'),
      ),
    ),
    reissue_price: v.optional(
      v.pipe(
        v.number(),
        v.description('The price at which the corporate was reissued as a percentage of par value'),
      ),
    ),
    reissue_size: v.optional(
      v.pipe(
        v.number(),
        v.description('The total size amount of the corporate reissue in the issuing currency'),
      ),
    ),
    sector: v.pipe(v.string(), v.description('The sector of the corporate bond')),
    seniority: v.pipe(v.string(), v.description('The seniority of the corporate bond')),
    sp_creditwatch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "S&P's CreditWatch highlights S&P's opinion regarding the potential direction of a short-term or long-term rating",
        ),
      ),
    ),
    sp_creditwatch_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          "The date of the most recent Standard & Poor's CreditWatch for the bond in YYYY-MM-DD format",
        ),
      ),
    ),
    sp_outlook: v.optional(SpOutlookSchema),
    sp_outlook_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          "The date of the most recent Standard & Poor's outlook for the bond in YYYY-MM-DD format",
        ),
      ),
    ),
    sp_rating: v.optional(
      v.pipe(
        v.string(),
        v.description("Standard & Poor's rating for the bond in the standard AAA - D format"),
      ),
    ),
    sp_rating_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          "The date in the timezone of the issuing country of the most recent Standard & Poor's rating for the bond in YYYY-MM-DD format",
        ),
      ),
    ),
    ticker: v.pipe(v.string(), v.description('The ticker symbol of the corporate')),
    tradable: v.pipe(v.boolean(), v.description('Whether the treasury is tradable')),
  }),
  v.description('A US corporate'),
)

export type UsCorporate = v.InferOutput<typeof UsCorporateSchema>

export const UsCorporatesRespSchema = v.object({ us_corporates: v.array(UsCorporateSchema) })

export type UsCorporatesResp = v.InferOutput<typeof UsCorporatesRespSchema>

export const UsTreasurySchema = v.pipe(
  v.object({
    bond_status: BondStatusSchema,
    close_price: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
        ),
      ),
    ),
    close_price_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the close price'),
      ),
    ),
    close_yield_to_maturity: v.optional(
      v.pipe(v.number(), v.description('Yield to maturity of the treasury after the last close')),
    ),
    close_yield_to_worst: v.optional(
      v.pipe(v.number(), v.description('Yield to worst of the treasury after the last close')),
    ),
    coupon: v.pipe(
      v.number(),
      v.description('The annual interest rate paid on the bond as a percentage of par value'),
    ),
    coupon_frequency: CouponFrequencySchema,
    coupon_type: CouponTypeSchema,
    cusip: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z0-9]{9}$/), v.codePoints(9)),
      v.description(
        'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
      ),
    ),
    description: v.pipe(v.string(), v.description('Description of the treasury')),
    description_short: v.pipe(v.string(), v.description('Short description of the treasury')),
    first_coupon_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the first coupon payment'),
      ),
    ),
    fractionable: v.pipe(
      v.boolean(),
      v.description('Whether the treasury can be traded in fractional amounts'),
    ),
    isin: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z]{2}[A-Z0-9]{9}[0-9]$/), v.codePoints(12)),
      v.description('International Securities Identification Number'),
    ),
    issue_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date on which the bond was issued'),
    ),
    last_coupon_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the last coupon payment'),
      ),
    ),
    maturity_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date on which the bond matures'),
    ),
    next_coupon_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of the next coupon payment'),
      ),
    ),
    subtype: TreasurySubtypeSchema,
    tradable: v.pipe(v.boolean(), v.description('Whether the treasury is tradable')),
  }),
  v.description('A US treasury'),
)

export type UsTreasury = v.InferOutput<typeof UsTreasurySchema>

export const UsTreasuriesRespSchema = v.object({ us_treasuries: v.array(UsTreasurySchema) })

export type UsTreasuriesResp = v.InferOutput<typeof UsTreasuriesRespSchema>

export const AccountDocumentTypeParamsSchema = v.pipe(
  v.picklist([
    'account_application',
    'account_statement',
    'crypto_account_statement',
    'options_application',
    'tax_statement',
    'trade_confirmation_json',
    'trade_confirmation',
  ]),
  v.metadata({ examples: ['account_statement'] }),
)
export const AccountIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ActivityTypeParamsSchema = ActivityTypeFilterSchema
export const AfterParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
)
export const AssetClassParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.picklist(['us_equity', 'us_option', 'crypto', 'all'])),
)
export const DirectionParamsSchema = v.pipe(
  v.picklist(['asc', 'desc']),
  v.metadata({ examples: ['desc'] }),
)
export const DocumentIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const IdempotencyKeyParamsSchema = v.pipe(v.string(), v.maxCodePoints(36))
export const LegacyIdempotencyKeyParamsSchema = v.pipe(v.string(), v.maxCodePoints(128))
export const OrderIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const PageTokenParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['MA=='] }))
export const SortParamsSchema = v.pipe(
  v.picklist(['asc', 'desc']),
  v.metadata({ examples: ['desc'] }),
)
export const SymbolsParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['AAPL,TSLA,MSFT'] }))
export const UntilParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
)
export const EndParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const LegacyDateTypeParamsSchema = v.picklist(['TRADING', 'SETTLEMENT'])
export const LegacyEndParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const LegacyStartParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const MarketParamsSchema = MarketSchema
export const MarketsParamsSchema = v.string()
export const StartParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const TimeParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const TimezoneParamsSchema = v.literal('UTC')

export const DeprecatedParamsHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['"deprecatedParam", "sort=legacy"'] }),
)
export const IdempotencyReplayedHeaderSchema = v.pipe(v.boolean(), v.metadata({ examples: [true] }))
export const RatelimitLimitHeaderSchema = v.pipe(v.number(), v.integer())
export const RatelimitRemainingHeaderSchema = v.pipe(v.number(), v.integer())
export const RatelimitResetHeaderSchema = v.pipe(v.number(), v.integer())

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
  content: { 'application/json': { schema: v.string() } },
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
  param: v.object({ account_id: v.string() }),
  response: FundingWalletSchema,
})

export const postV1betaAccountsAccountIdFundingWalletHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  response: FundingWalletSchema,
})

export const getV1betaAccountsAccountIdFundingWalletFundingDetailsHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  query: v.partial(
    v.object({ payment_type: FundingDetailPaymentTypeSchema, currency: v.string() }),
  ),
  response: v.any(),
})

export const getV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
})

export const postV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  json: v.object({
    account_number: v.pipe(v.string(), v.description('Bank account number.')),
    account_type: v.optional(
      v.pipe(v.picklist(['checking', 'savings']), v.description('Bank account type.')),
    ),
    bank_account_holder_name: v.optional(
      v.pipe(v.string(), v.description("Bank account holder's name.")),
    ),
    bank_country: v.pipe(
      v.string(),
      v.description(
        "Two-letter code for the country in which the beneficiary's bank account is held.",
      ),
    ),
    bank_name: v.string(),
    bic_swift: v.optional(v.pipe(v.string(), v.description('BIC/SWIFT code'))),
    city: v.pipe(v.string(), v.description('City')),
    currency: v.pipe(
      v.string(),
      v.description(
        "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
      ),
    ),
    iban: v.optional(v.pipe(v.string(), v.description('IBAN code'))),
    postal_code: v.optional(v.pipe(v.string(), v.description('Postal code'))),
    routing_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
        ),
      ),
    ),
    routing_code_type: v.optional(
      v.pipe(
        v.picklist([
          'sort_code',
          'aba',
          'bsb_code',
          'institution_no',
          'bank_code',
          'branch_code',
          'clabe',
          'cnaps',
          'ifsc',
        ]),
        v.description(
          'Local payment routing system. If supplied, routing_code should also be supplied.',
        ),
      ),
    ),
    state_or_province: v.optional(v.pipe(v.string(), v.description('State or province.'))),
    street_address: v.pipe(v.string(), v.description('First line of address.')),
  }),
  response: FundingWalletRecipientBankSchema,
})

export const deleteV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
})

export const getV1betaAccountsAccountIdFundingWalletTransfersHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  response: ListTransfersResponseSchema,
})

export const getV1betaAccountsAccountIdFundingWalletTransfersTransferIdHandler = defineHandler({
  param: v.object({ account_id: v.string(), transfer_id: v.string() }),
  response: FundingWalletTransferSchema,
})

export const postV1betaAccountsAccountIdFundingWalletWithdrawalHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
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
  query: v.object({
    account_number: v.optional(v.string()),
    transfer_type: v.optional(AcatsDtccTransferTypeSchema),
    transfer_direction: v.optional(AcatsTransferDirectionSchema),
    transfer_status: v.optional(AcatsTransferStatusSchema),
    dtcc_status: v.optional(AcatsDtccStatusSchema),
    contra_broker_number: v.optional(v.string()),
    since: v.optional(AcatsTimestampSchema),
    until: v.optional(AcatsTimestampSchema),
    sort_direction: v.optional(AcatsSortDirectionSchema),
    sort_by: v.optional(
      v.picklist([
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
      ]),
      'created_at',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    page_token: v.optional(AcatsPageTokenSchema),
  }),
  response: AcatsListTransfersResponseSchema,
})

export const getV1beta1AcatsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      page_token: AcatsPageTokenSchema,
    }),
  ),
  response: AcatsListTransfersResponseSchema,
})

export const postV1beta1AcatsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: AcatsInitiateTransferRequestSchema,
  response: AcatsInitiateTransferResponseSchema,
})

export const getV1beta1AcatsAccountIdAcatsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    acats_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AcatsTransferSchema,
})

export const getV1beta1AcatsAccountIdAcatsIdAssetsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    acats_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AcatsListAssetsResponseSchema,
})

export const getV1beta1AcatsContrabrokersHandler = defineHandler({
  response: AcatsListContraBrokersResponseSchema,
})

export const getV1beta1LogosSymbolHandler = defineHandler({
  param: v.object({ symbol: v.string() }),
  query: v.partial(v.object({ placeholder: v.string() })),
})

export const getV1AccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      created_after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.string(),
      sort: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] })),
      entities: v.picklist([
        'agreements',
        'contact',
        'disclosures',
        'documents',
        'identity',
        'trading_configurations',
        'trusted_contact',
      ]),
    }),
  ),
  response: v.array(AccountExtendedSchema),
})

export const postV1AccountsHandler = defineHandler({
  json: AccountCreationRequestSchema,
  response: AccountSchema,
})

export const getV1AccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: AccountExtendedSchema,
})

export const patchV1AccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: AccountUpdateRequestSchema,
  response: AccountExtendedSchema,
})

export const getV1AccountsAccountIdAchRelationshipsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ statuses: v.string() })),
  response: v.array(ACHRelationshipSchema),
})

export const postV1AccountsAccountIdAchRelationshipsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateACHRelationshipRequestSchema,
  response: ACHRelationshipSchema,
})

export const deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ach_relationship_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV1AccountsAccountIdActionsCloseHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
})

export const getV1AccountsAccountIdCipHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  response: CIPInfoSchema,
})

export const postV1AccountsAccountIdCipHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  json: CIPInfoSchema,
})

export const getV1AccountsAccountIdDocumentsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      type: v.pipe(
        v.picklist([
          'account_application',
          'account_statement',
          'crypto_account_statement',
          'options_application',
          'tax_statement',
          'trade_confirmation_json',
          'trade_confirmation',
        ]),
        v.metadata({ examples: ['account_statement'] }),
      ),
    }),
  ),
  response: v.array(AccountDocumentSchema),
})

export const getV1AccountsAccountIdDocumentsDocumentIdDownloadHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    document_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV1AccountsAccountIdDocumentsUploadHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.array(OwnerDocumentUploadRequestSchema),
})

export const getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadHandler = defineHandler({
  param: v.object({ account_id: v.string(), document_id: v.string() }),
})

export const patchV1AccountsAccountIdOnfidoSdkHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  json: v.object({
    outcome: OnfidoSDKOutcomeSchema,
    reason: v.optional(
      v.pipe(v.string(), v.description('Any additional information related to the outcome')),
    ),
    token: v.pipe(
      v.string(),
      v.description('The SDK token associated with the SDK flow you are updating the outcome for'),
    ),
  }),
})

export const getV1AccountsAccountIdOnfidoSdkTokensHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ referrer: v.string(), platform: v.string() })),
  response: v.partial(v.object({ token: v.string() })),
})

export const postV1AccountsAccountIdOptionsApprovalHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: OptionsApprovalRequestSchema,
  response: OptionsApprovalResponseSchema,
})

export const getV1AccountsAccountIdRecipientBanksHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      status: v.pipe(v.picklist(['ACTIVE', 'INACTIVE']), v.metadata({ examples: ['ACTIVE'] })),
      bank_name: v.string(),
    }),
  ),
  response: v.array(BankSchema),
})

export const postV1AccountsAccountIdRecipientBanksHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateBankRequestSchema,
  response: BankSchema,
})

export const deleteV1AccountsAccountIdRecipientBanksBankIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    bank_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV1AccountsAccountIdTokenizationCallbackMintHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: TokenizationMintCallbackSchema,
  response: TokenizationRequestSchema,
})

export const postV1AccountsAccountIdTokenizationCallbackRedeemHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(128)) })),
  json: TokenizationRedeemRequestSchema,
  response: TokenizationRedeemResponseSchema,
})

export const postV1AccountsAccountIdTokenizationMintHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(128)) })),
  json: TokenizationMintRequestSchema,
  response: TokenizationMintResponseSchema,
})

export const getV1AccountsAccountIdTokenizationRequestsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      type: v.picklist(['mint', 'redeem']),
      status: v.picklist(['pending', 'rejected', 'completed']),
      underlying_symbol: v.string(),
      issuer: TokenizationIssuerSchema,
      network: TokenizationNetworkSchema,
      after: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
      ),
      before: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2025-09-30T18:38:01.942282Z'] }),
      ),
    }),
  ),
  response: v.array(TokenizationRequestSchema),
})

export const getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdHandler = defineHandler(
  {
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tokenization_request_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    response: TokenizationRequestSchema,
  },
)

export const getV1AccountsAccountIdTokenizationRequestsByClientRequestIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    client_request_id: v.pipe(v.string(), v.metadata({ examples: ['ap-request-2025-11-04-001'] })),
  }),
  response: TokenizationRequestSchema,
})

export const getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    issuer_request_id: v.pipe(v.string(), v.metadata({ examples: ['ABCDEF123'] })),
  }),
  response: TokenizationRequestSchema,
})

export const getV1AccountsAccountIdTransfersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      direction: v.picklist(['INCOMING', 'OUTGOING']),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(TransferSchema),
})

export const postV1AccountsAccountIdTransfersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(36)) })),
  json: CreateTransferRequestSchema,
  response: TransferSchema,
})

export const deleteV1AccountsAccountIdTransfersTransferIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    transfer_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getV1AccountsAccountIdWalletsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      asset: v.string(),
      chain: v.picklist(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']),
      network: v.picklist(['ethereum', 'solana']),
    }),
  ),
  response: CryptoWalletSchema,
})

export const getV1AccountsAccountIdWalletsTransfersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CryptoTransferSchema,
})

export const postV1AccountsAccountIdWalletsTransfersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateCryptoTransferRequestSchema,
  response: CryptoTransferSchema,
})

export const getV1AccountsAccountIdWalletsTransfersTransferIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    transfer_id: v.string(),
  }),
  response: CryptoTransferSchema,
})

export const getV1AccountsAccountIdWalletsWhitelistsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WhitelistedAddressSchema,
})

export const postV1AccountsAccountIdWalletsWhitelistsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      address: v.pipe(v.string(), v.description('The address to be whitelisted')),
      asset: v.pipe(
        v.string(),
        v.description('Symbol of underlying asset for the whitelisted address'),
      ),
      chain: v.pipe(
        v.picklist(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']),
        v.description(
          'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
        ),
      ),
      travel_rule_info: TravelRuleInfoSchema,
    }),
  ),
  response: WhitelistedAddressSchema,
})

export const deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    whitelisted_address_id: v.string(),
  }),
})

export const patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      whitelisted_address_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: UpdateWhitelistedAddressTravelRuleInfoRequestSchema,
  })

export const getV1AccountsActivitiesHandler = defineHandler({
  query: v.object({
    account_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    activity_types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ActivityTypeFilterSchema),
      ),
    ),
    category: v.optional(v.picklist(['trade_activity', 'non_trade_activity'])),
    order_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
      ),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] }))),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: v.array(ActivitySchema),
})

export const getV1AccountsActivitiesActivityTypeHandler = defineHandler({
  param: v.object({ activity_type: ActivityTypeFilterSchema }),
  query: v.object({
    account_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    order_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'] }),
      ),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    direction: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] }))),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: v.array(ActivitySchema),
})

export const getV1AccountsIraExcessContributionsHandler = defineHandler({
  response: v.array(OvercontributedIRAAccountSchema),
})

export const getV1AccountsOptionsApprovalsHandler = defineHandler({
  query: v.object({
    account_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'] }),
      ),
    ),
    requested_level: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description(
          'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    approved_level: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description(
          'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    status: v.optional(OptionsApprovalStatusSchema),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
    page_token: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MA=='] }))),
  }),
  response: OptionsApprovalsListSchema,
})

export const getV1AccountsPositionsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      as_of: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      positions: v.object({}),
    }),
  ),
})

export const postV1AgreementsHandler = defineHandler({
  json: CreateAgreementRequestSchema,
  response: SignedAgreementSchema,
})

export const getV1AssetsHandler = defineHandler({
  query: v.object({
    status: v.pipe(
      v.optional(v.picklist(['active', 'inactive', 'all']), 'all'),
      v.metadata({ examples: ['all'] }),
    ),
    asset_class: v.pipe(
      v.optional(v.picklist(['us_equity', 'crypto']), 'us_equity'),
      v.metadata({ examples: ['us_equity'] }),
    ),
    attributes: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        ),
        [],
      ),
      v.metadata({ examples: [['ptp_no_exception', 'ipo']] }),
    ),
  }),
  response: v.array(AssetSchema),
})

export const getV1AssetsSymbolOrAssetIdHandler = defineHandler({
  param: v.object({ symbol_or_asset_id: v.string() }),
  response: AssetSchema,
})

export const getV1AssetsEntryRequirementsHandler = defineHandler({
  query: v.object({ symbols: v.string() }),
  response: v.array(AssetEntryRequirementsSchema),
})

export const getV1AssetsFixedIncomeUsCorporatesHandler = defineHandler({
  query: v.partial(
    v.object({
      bond_status: BondStatusSchema,
      isins: v.string(),
      cusips: v.string(),
      tickers: v.string(),
    }),
  ),
  response: UsCorporatesRespSchema,
})

export const getV1AssetsFixedIncomeUsTreasuriesHandler = defineHandler({
  query: v.partial(
    v.object({
      subtype: TreasurySubtypeSchema,
      bond_status: BondStatusSchema,
      cusips: v.string(),
      isins: v.string(),
    }),
  ),
  response: UsTreasuriesRespSchema,
})

export const getV1CalendarHandler = defineHandler({
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_type: v.picklist(['TRADING', 'SETTLEMENT']),
    }),
  ),
  response: LegacyPublicCalendarRespSchema,
})

export const getV1CashInterestAprTiersHandler = defineHandler({
  response: ListAPRTiersResponseSchema,
})

export const getV1ClockHandler = defineHandler({ response: LegacyClockSchema })

export const getV1CorporateActionsAnnouncementsHandler = defineHandler({
  query: v.object({
    ca_types: v.string(),
    since: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    until: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    symbol: v.optional(v.string()),
    cusip: v.optional(v.string()),
    date_type: v.optional(
      v.picklist(['declaration_date', 'ex_date', 'record_date', 'payable_date']),
    ),
  }),
  response: v.array(AnnouncementSchema),
})

export const getV1CorporateActionsAnnouncementsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV1CountryInfoHandler = defineHandler({ response: CountryInfosSchema })

export const getV1EventsAccountsStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      since_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      until_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      since_ulid: v.pipe(v.string(), v.ulid()),
      until_ulid: v.pipe(v.string(), v.ulid()),
      id: v.string(),
    }),
  ),
})

export const getV1EventsJournalsStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      since_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      until_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      since_ulid: v.pipe(v.string(), v.ulid()),
      until_ulid: v.pipe(v.string(), v.ulid()),
      id: v.string(),
    }),
  ),
})

export const getV1EventsNtaHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.string(),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      since_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      until_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      since_ulid: v.pipe(v.string(), v.ulid()),
      until_ulid: v.pipe(v.string(), v.ulid()),
      include_preprocessing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      group_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const getV1EventsTransfersStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      since_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      until_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      since_ulid: v.pipe(v.string(), v.ulid()),
      until_ulid: v.pipe(v.string(), v.ulid()),
    }),
  ),
})

export const getV1FpslAnalyticsAccountIdLoansHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: FPSLAnalyticsLoansResponseSchema,
})

export const getV1FpslLoansHandler = defineHandler({
  query: v.object({
    account_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    page_token: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: ListFPSLLoansResponseSchema,
})

export const getV1FpslTiersHandler = defineHandler({ response: v.array(FPSLTierSchema) })

export const getV1InstantFundingHandler = defineHandler({
  query: v.partial(
    v.object({
      sort_by: ListSortBySchema,
      sort_order: SortOrderSchema,
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      system_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      deadline: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      status: InstantFundingStatusSchema,
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(InstantFundingSchema),
})

export const postV1InstantFundingHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(128)) })),
  json: CreateIFTransferRequestSchema,
  response: InstantFundingSchema,
})

export const getV1InstantFundingInstantFundingIdHandler = defineHandler({
  param: v.object({ instant_funding_id: v.string() }),
  response: InstantFundingSchema,
})

export const deleteV1InstantFundingInstantFundingIdHandler = defineHandler({
  param: v.object({ instant_funding_id: v.string() }),
})

export const getV1InstantFundingLimitsHandler = defineHandler({
  response: CorrespondentLimitSchema,
})

export const getV1InstantFundingLimitsAccountsHandler = defineHandler({
  query: v.object({
    account_numbers: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(AccountLimitSchema),
})

export const getV1InstantFundingReportsHandler = defineHandler({
  query: v.partial(
    v.object({
      report_type: v.picklist(['summary', 'detail']),
      system_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: v.array(ReportsResponseSchema),
})

export const getV1InstantFundingSettlementsHandler = defineHandler({
  query: v.partial(v.object({ statuses: v.string() })),
  response: SettlementsResponseSchema,
})

export const postV1InstantFundingSettlementsHandler = defineHandler({
  json: CreateSettlementRequestSchema,
  response: SettlementResponseSchema,
})

export const getV1InstantFundingSettlementsSettlementIdHandler = defineHandler({
  param: v.object({
    settlement_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SettlementResponseSchema,
})

export const getV1IposHandler = defineHandler({
  query: v.object({
    availability: v.optional(v.picklist(['available', 'not_available', 'closed'])),
    ticker: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: IPOOfferingListResponseSchema,
})

export const getV1IposOfferingReferenceHandler = defineHandler({
  param: v.object({ offering_reference: v.string() }),
  response: IPOOfferingResponseSchema,
})

export const getV1JitSettlementsHandler = defineHandler({
  query: v.partial(v.object({ statuses: v.string() })),
  response: SettlementsResponseSchema,
})

export const postV1JitSettlementsHandler = defineHandler({
  json: CreateJITSettlementRequestSchema,
  response: SettlementResponseSchema,
})

export const getV1JitSettlementsSettlementIdHandler = defineHandler({
  param: v.object({
    settlement_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SettlementResponseSchema,
})

export const getV1JournalsHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      status: JournalStatusSchema,
      entry_type: v.picklist(['JNLC', 'JNLS']),
      to_account: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      from_account: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(JournalSchema),
})

export const postV1JournalsHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(128)) })),
  json: CreateJournalRequestSchema,
  response: JournalSchema,
})

export const getV1JournalsJournalIdHandler = defineHandler({
  param: v.object({
    journal_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: JournalSchema,
})

export const deleteV1JournalsJournalIdHandler = defineHandler({
  param: v.object({
    journal_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV1JournalsBatchHandler = defineHandler({
  header: v.partial(v.object({ 'idempotency-key': v.pipe(v.string(), v.maxCodePoints(128)) })),
  json: BatchJournalRequestSchema,
  response: v.array(BatchJournalResponseSchema),
})

export const postV1JournalsReverseBatchHandler = defineHandler({
  json: ReverseBatchJournalRequestSchema,
  response: v.array(JNLCSchema),
})

export const postV1OauthAuthorizeHandler = defineHandler({
  json: OAuthTokenRequestSchema,
  response: AuthorizeOAuthTokenResponseSchema,
})

export const getV1OauthClientsClientIdHandler = defineHandler({
  param: v.object({
    client_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      response_type: v.pipe(v.picklist(['code', 'token']), v.metadata({ examples: ['token'] })),
      redirect_uri: v.pipe(v.string(), v.metadata({ examples: ['https://example.com/authorize'] })),
      scope: v.pipe(v.string(), v.metadata({ examples: ['general'] })),
    }),
  ),
  response: OathClientResponseSchema,
})

export const postV1OauthTokenHandler = defineHandler({
  json: OAuthTokenRequestSchema,
  response: IssueOAuthTokenResponseSchema,
})

export const getV1OptionsContractsHandler = defineHandler({
  query: v.partial(
    v.object({
      underlying_symbols: v.string(),
      show_deliverables: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      status: v.picklist(['active', 'inactive']),
      expiration_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      expiration_date_gte: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      expiration_date_lte: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      root_symbol: v.string(),
      type: v.picklist(['call', 'put']),
      style: v.picklist(['american', 'european']),
      strike_price_gte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      strike_price_lte: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      page_token: v.pipe(v.string(), v.metadata({ examples: ['MA=='] })),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ppind: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.object({
    next_page_token: v.optional(NextPageTokenSchema),
    option_contracts: v.array(OptionContractSchema),
  }),
})

export const getV1OptionsContractsSymbolOrIdHandler = defineHandler({
  param: v.object({ symbol_or_id: v.string() }),
  response: OptionContractSchema,
})

export const getV1RebalancingPortfoliosHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      description: v.string(),
      symbol: v.string(),
      portfolio_id: v.string(),
      status: v.picklist(['active', 'inactive', 'needs_adjustment']),
    }),
  ),
  response: v.array(PortfolioSchema),
})

export const postV1RebalancingPortfoliosHandler = defineHandler({
  json: v.partial(
    v.object({
      cooldown_days: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
        ),
      ),
      description: v.pipe(v.string(), v.description('Text to describe portfolio')),
      name: v.pipe(v.string(), v.description('Name of portfolio')),
      rebalance_conditions: v.pipe(
        v.array(RebalancingConditionsSchema),
        v.description('Rebalancing conditions for portfolio'),
      ),
      weights: v.pipe(
        v.array(PortfolioWeightRequestSchema),
        v.description(
          'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
        ),
      ),
    }),
  ),
  response: PortfolioSchema,
})

export const getV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: v.object({ portfolio_id: v.string() }),
  response: PortfolioSchema,
})

export const deleteV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: v.object({ portfolio_id: v.string() }),
})

export const patchV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: v.object({ portfolio_id: v.string() }),
  json: v.pipe(
    v.partial(
      v.looseObject({
        cooldown_days: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Used to update portfolio cooldown days.'),
        ),
        description: v.pipe(v.string(), v.description('Used to update portfolio description.')),
        name: v.pipe(v.string(), v.description('Used to update portfolio name.')),
        rebalance_conditions: v.pipe(
          v.array(RebalancingConditionsSchema),
          v.description(
            "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
          ),
        ),
        weights: v.pipe(
          v.array(PortfolioWeightRequestSchema),
          v.description('Used to update portfolio weights.'),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  response: PortfolioSchema,
})

export const getV1RebalancingRunsHandler = defineHandler({
  query: v.object({
    account_id: v.optional(v.string()),
    status: v.optional(v.string()),
    type: v.optional(v.string()),
    page_token: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(1000000),
        ),
        '0',
      ),
      v.metadata({ examples: [100], default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '100',
      ),
      v.metadata({ examples: [100], default: 100 }),
    ),
  }),
  response: v.object({
    next_page_token: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
      ),
      v.metadata({ examples: [100] }),
    ),
    runs: v.pipe(
      v.array(PortfolioRunSchema),
      v.metadata({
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
    ),
  }),
})

export const postV1RebalancingRunsHandler = defineHandler({
  json: v.object({
    account_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The account to create the run for.'),
    ),
    amount: v.optional(
      v.pipe(
        v.nullable(v.union([v.string(), v.number()])),
        v.description(
          'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist(['full_rebalance', 'invest_cash']),
      v.description('The kind of rebalance run to create.'),
    ),
    weights: v.optional(
      v.pipe(
        v.array(PortfolioWeightRequestSchema),
        v.description(
          "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
        ),
      ),
    ),
  }),
})

export const getV1RebalancingRunsRunIdHandler = defineHandler({
  param: v.object({ run_id: v.string() }),
  response: PortfolioRunSchema,
})

export const deleteV1RebalancingRunsRunIdHandler = defineHandler({
  param: v.object({ run_id: v.string() }),
})

export const getV1RebalancingSubscriptionsHandler = defineHandler({
  query: v.object({
    account_id: v.optional(v.string()),
    portfolio_id: v.optional(v.string()),
    page_token: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(1000000),
        ),
        '0',
      ),
      v.metadata({ examples: [100], default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '100',
      ),
      v.metadata({ examples: [100], default: 100 }),
    ),
  }),
  response: v.object({
    next_page_token: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
      ),
      v.metadata({ examples: [100] }),
    ),
    subscriptions: v.array(PortfolioSubscriptionSchema),
  }),
})

export const postV1RebalancingSubscriptionsHandler = defineHandler({
  json: v.object({
    account_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
        ),
      ),
    ),
    portfolio_id: v.optional(
      v.pipe(v.string(), v.description('Portfolio ID. Portfolio must be active')),
    ),
    trade_marker: v.pipe(
      v.optional(TradeMarkerSchema, 'discretionary'),
      v.description(
        "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
      ),
    ),
  }),
  response: PortfolioSubscriptionSchema,
})

export const getV1RebalancingSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscription_id: v.string() }),
  response: PortfolioSubscriptionSchema,
})

export const deleteV1RebalancingSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscription_id: v.string() }),
})

export const getV1ReportingEodAggregatePositionsHandler = defineHandler({
  query: v.object({
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    symbols: v.optional(v.string()),
    firm_accounts: v.optional(v.string()),
  }),
  response: v.array(AggregatePositionResponseSchema),
})

export const getV1ReportingEodCashInterestHandler = defineHandler({
  query: v.object({
    account_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    direction: v.optional(v.picklist(['asc', 'desc'])),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
    page_token: v.optional(v.string()),
  }),
  response: EoDCashInterestReportResponseSchema,
})

export const getV1ReportingEodPositionsHandler = defineHandler({
  query: v.partial(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      asset: v.string(),
      asof: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      page_token: v.pipe(v.string(), v.metadata({ examples: ['MA=='] })),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      asof: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description("The date of the snapshot in the 'YYYY-MM-DD' format."),
      ),
      next_page_token: NextPageTokenSchema,
      positions: v.pipe(
        v.record(v.string(), v.array(PositionSchema)),
        v.description('A detailed map of account IDs to their respective positions.'),
      ),
    }),
  ),
})

export const postV1TestingIncomingWiresHandler = defineHandler({
  json: CreateSimulatedIncomingWireRequestSchema,
  response: SimulatedIncomingWireSchema,
})

export const getV1TradingAccountsAccountIdAccountHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: TradeAccountSchema,
})

export const patchV1TradingAccountsAccountIdAccountConfigurationsHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  json: AccountConfigurationsSchema,
  response: AccountConfigurationsSchema,
})

export const getV1TradingAccountsAccountIdAccountPortfolioHistoryHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    period: v.optional(v.pipe(v.string(), v.metadata({ examples: ['7D', '4W', '1M', '1A'] }))),
    timeframe: v.optional(PortfolioHistoryTimeframeSchema),
    intraday_reporting: v.optional(
      v.picklist(['market_hours', 'extended_hours', 'continuous']),
      'market_hours',
    ),
    start: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
        }),
      ),
    ),
    pnl_reset: v.optional(v.picklist(['no_reset', 'per_day']), 'per_day'),
    end: v.optional(
      v.pipe(
        v.string(),
        v.metadata({
          examples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
        }),
      ),
    ),
    extended_hours: v.optional(v.string()),
    cashflow_types: v.optional(v.string()),
  }),
  response: PortfolioHistorySchema,
})

export const getV1TradingAccountsAccountIdLimitsHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  response: AccountTradingLimitSchema,
})

export const getV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      status: v.picklist(['open', 'closed', 'all']),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [500] }),
      ),
      asset_class: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['us_equity', 'us_option', 'crypto', 'all'])),
      ),
      after: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2021-03-16T18:38:01.942282Z'] }),
      ),
      direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['desc'] })),
      nested: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      symbols: v.pipe(v.string(), v.metadata({ examples: ['AAPL,TSLA,MSFT'] })),
      qty_above: v.string(),
      qty_below: v.string(),
      subtag: v.string(),
    }),
  ),
  response: v.array(OrderSchema),
})

export const postV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateOrderRequestSchema,
  response: OrderSchema,
})

export const deleteV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(OrderClosedResponseSchema),
})

export const getV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    order_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: OrderSchema,
})

export const deleteV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    order_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    order_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateOrderRequestSchema,
  response: OrderSchema,
})

export const postV1TradingAccountsAccountIdOrdersEstimationHandler = defineHandler({
  param: v.object({ account_id: v.string() }),
  json: v.partial(
    v.object({
      notional: v.string(),
      side: OrderSideSchema,
      swap_fee_bps: v.pipe(v.number(), v.integer()),
      symbol: v.string(),
      time_in_force: TimeInForceSchema,
      type: OrderTypeSchema,
    }),
  ),
  response: OrderSchema,
})

export const getV1TradingAccountsAccountIdOrdersByClientOrderIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ client_order_id: v.string() }),
  response: OrderSchema,
})

export const getV1TradingAccountsAccountIdPositionsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(PositionSchema),
})

export const deleteV1TradingAccountsAccountIdPositionsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      cancel_orders: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(PositionClosedResponseSchema),
})

export const getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    symbol_or_asset_id: v.string(),
  }),
  response: PositionSchema,
})

export const deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    symbol_or_asset_id: v.string(),
  }),
  query: v.partial(v.object({ qty: v.string(), percentage: v.string() })),
  response: OrderSchema,
})

export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      symbol_or_contract_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: DoNotExerciseRequestSchema,
    response: DoNotExerciseResponseSchema,
  })

export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      symbol_or_contract_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    json: ExerciseRequestSchema,
    response: ExerciseResponseSchema,
  })

export const getV1TradingAccountsAccountIdWatchlistsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.array(WatchlistWithoutAssetSchema),
})

export const postV1TradingAccountsAccountIdWatchlistsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const getV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    watchlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WatchlistSchema,
})

export const putV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    watchlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: CreateWatchlistRequestSchema,
  response: WatchlistSchema,
})

export const postV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    watchlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.object({
      symbol: v.pipe(
        v.string(),
        v.description(
          'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        ),
      ),
    }),
  ),
  response: WatchlistSchema,
})

export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    watchlist_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolHandler = defineHandler({
  param: v.object({ account_id: v.string(), watchlist_id: v.string(), symbol: v.string() }),
})

export const getV1TransfersJitLedgerIdBalancesHandler = defineHandler({
  param: v.object({ ledger_id: v.string() }),
  query: v.partial(
    v.object({
      start_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      end_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      activity_amount: v.pipe(
        v.string(),
        v.description(
          'The number of transactions related to the ledger during the specified date range ',
        ),
      ),
      ending_balance: v.pipe(
        v.string(),
        v.description('Ledger balance at the end of the date range'),
      ),
      id: v.pipe(v.string(), v.description('The ledger ID')),
      ledger_name: v.pipe(v.string(), v.description('The ledger name')),
      ledger_no: v.pipe(v.string(), v.description('The ledger account number')),
      starting_balance: v.pipe(
        v.string(),
        v.description('Ledger balance at the beginning of the date range'),
      ),
      transactions: v.array(TransactionSchema),
    }),
  ),
})

export const getV1TransfersJitLedgersHandler = defineHandler({
  response: v.array(JITLedgerAccountSchema),
})

export const getV1TransfersJitLimitsHandler = defineHandler({ response: DailyTradingLimitSchema })

export const getV1TransfersJitReportsHandler = defineHandler({
  query: v.object({
    report_type: JITReportTypeSchema,
    system_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    asset_class: v.optional(v.picklist(['us_equity', 'crypto'])),
    response_type: v.optional(v.picklist(['inline', 'download_url']), 'inline'),
  }),
  response: JITReportDownloadURLSchema,
})

export const getV1WalletsFeesEstimateHandler = defineHandler({
  query: v.partial(
    v.object({
      asset: v.string(),
      from_address: v.string(),
      to_address: v.string(),
      amount: v.string(),
    }),
  ),
  response: v.partial(v.object({ fee: v.string() })),
})

export const getV1WalletsTravelRuleVaspsHandler = defineHandler({
  query: v.object({
    q: v.optional(v.string()),
    emailDomain: v.optional(v.string()),
    chainalysisName: v.optional(v.string()),
    fields: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    order: v.pipe(
      v.optional(
        v.pipe(v.string(), v.regex(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/)),
        'name:ASC',
      ),
      v.metadata({ examples: ['name:ASC'] }),
    ),
    includeSubsidiaryVASPs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: SearchVASPsResponseSchema,
})

export const getV2beta1AccountsAccountIdEventsActivitiesEventIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    event_id: v.pipe(v.string(), v.ulid()),
  }),
})

export const getV2beta1EventsActivitiesHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      since_id: v.pipe(v.string(), v.ulid()),
      until_id: v.pipe(v.string(), v.ulid()),
    }),
  ),
})

export const getV2CalendarMarketHandler = defineHandler({
  param: v.object({ market: MarketSchema }),
  query: v.partial(
    v.object({
      start: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      end: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      timezone: v.literal('UTC'),
    }),
  ),
  response: PublicCalendarRespSchema,
})

export const getV2ClockHandler = defineHandler({
  query: v.partial(
    v.object({
      markets: v.string(),
      time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: ClockRespSchema,
})

export const getV2EventsAdminActionsHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      since_id: v.pipe(v.string(), v.ulid()),
      until_id: v.pipe(v.string(), v.ulid()),
    }),
  ),
})

export const getV2EventsFundingStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      since_id: v.pipe(v.string(), v.ulid()),
      until_id: v.pipe(v.string(), v.ulid()),
    }),
  ),
})

export const getV2EventsIposHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      since_id: v.pipe(v.string(), v.ulid()),
      until_id: v.pipe(v.string(), v.ulid()),
    }),
  ),
})

export const getV2EventsJournalsStatusHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      since_id: v.pipe(v.string(), v.ulid()),
      until_id: v.pipe(v.string(), v.ulid()),
      id: v.string(),
    }),
  ),
})

export const getV2EventsRebalancerHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      since_id: v.pipe(v.string(), v.ulid()),
      until_id: v.pipe(v.string(), v.ulid()),
    }),
  ),
  header: v.partial(v.object({ 'last-event-id': v.pipe(v.string(), v.ulid()) })),
})

export const getV2EventsSystemHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      since_id: v.pipe(v.string(), v.ulid()),
      until_id: v.pipe(v.string(), v.ulid()),
    }),
  ),
})

export const getV2EventsTradesHandler = defineHandler({
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      since_id: v.pipe(v.string(), v.ulid()),
      until_id: v.pipe(v.string(), v.ulid()),
    }),
  ),
})
