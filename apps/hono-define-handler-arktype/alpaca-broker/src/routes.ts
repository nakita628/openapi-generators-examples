import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ACHRelationshipSchema = type({
  account_id: 'string.uuid',
  account_owner_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name of the account owner'),
  'bank_account_number?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'bank_account_type?': type("'CHECKING' | 'SAVINGS'").describe('Must be CHECKING or SAVINGS'),
  'bank_routing_number?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Format: 2020-01-01T01:01:01Z'),
  id: 'string.uuid',
  'nickname?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  status: "'QUEUED' | 'APPROVED' | 'REJECTED' | 'PENDING' | 'CANCEL_REQUESTED'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Format: 2020-01-01T01:01:01Z'),
})

export type ACHRelationship = typeof ACHRelationshipSchema.infer

export const APRTierDetailsSchema = type({
  'as_of?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date on which the total balance was recorded, at the end of the day. YYYY-MM-DD format.\n',
  ),
  'total_accounts?': type('number.integer').describe(
    'The total number of accounts assigned this APR tier.',
  ),
  'total_balance?': type('string').describe('The total balance of funds in this APR tier.'),
}).describe('Additional details of the APR tier\n')

export type APRTierDetails = typeof APRTierDetailsSchema.infer

export const APRTierSchema = type({
  'account_rate_bps?': type('number.integer').describe(
    'The annualized account interest rate, in basis points.',
  ),
  'correspondent_rate_bps?': type('number.integer').describe(
    'The annualized correspondent fee rate, in basis points.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp the APR tier was created, in RFC 3339 format.'),
  'currency?': type('string').describe('The currency of the APR tier'),
  'details?': APRTierDetailsSchema,
  'id?': type('string.uuid').describe('The unique identifier of the APR tier'),
  'is_default?': type('boolean').describe(
    'Whether this is the default APR tier for its currency. Each currency has at most one default tier. When true, an account that signs the required Alpaca Customer Agreement revision without providing cash_interest may be automatically enrolled in this tier. Do not rely on a default tier for enrollment; always set apr_tier_name explicitly via Create Account or Update Account.\n',
  ),
  'name?': type('string').describe('The unique name of the APR tier'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the last update to the APR tier, in RFC 3339 format.'),
})

export type APRTier = typeof APRTierSchema.infer

export const CommonNTAActivityV2Schema = type({
  'group_id?': type('string.uuid').describe(
    'Optional group ID which can help grouping together related activities',
  ),
  system_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The date when the activity was booked'),
}).describe('Shared fields for non-trade (NTA) activity records.')

export type CommonNTAActivityV2 = typeof CommonNTAActivityV2Schema.infer

export const CommonAcatActivityV2Schema = type({
  external_id: type('string').describe('The ID that DTCC assigned to this transfer'),
  'hold_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Hold date when the transfers settle'),
  request_id: type('string.uuid').describe('The ID for original ACATS request'),
})

export type CommonAcatActivityV2 = typeof CommonAcatActivityV2Schema.infer

export const AcatcActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(CommonAcatActivityV2Schema)
  .describe('Automated customer account transfer service (cash)')

export type AcatcActivityV2 = typeof AcatcActivityV2Schema.infer

export const AcatsAccountTypeSchema = type
  .enumerated(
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
  )
  .describe('Account type, as represented by DTCC')

export type AcatsAccountType = typeof AcatsAccountTypeSchema.infer

export const AcatsActivityV2Schema = type(
  type(CommonNTAActivityV2Schema).and(CommonAcatActivityV2Schema),
)
  .and(
    type({
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Automated customer account transfer service (stock)')

export type AcatsActivityV2 = typeof AcatsActivityV2Schema.infer

export const AcatsPositionSchema = type("'LONG' | 'SHORT' | 'CREDIT' | 'DEBIT'").describe(
  'Position type. `LONG` and `SHORT` apply to security positions; `CREDIT` and `DEBIT` apply to cash positions.',
)

export type AcatsPosition = typeof AcatsPositionSchema.infer

export const AcatsAssetSchema = type({
  'amount?': type('string').describe(
    'Positive number indicating the market value of the assets being transferred',
  ),
  asset_class: type("'EQUITY' | 'CASH' | 'OPTION' | 'OTHER'").describe('Asset type'),
  asset_description: type('string').describe(
    "Description, usually from DTCC's Security Master File",
  ),
  'currency_code?': type('string').describe('ISO currency code in which amount is denominated'),
  'cusip?': type('string').describe(
    'CUSIP security identifier for the asset. Only returned when a CUSIP was provided for this asset at the time the transfer was initiated, in which case it is returned alongside `symbol`.',
  ),
  'isin?': type('string').describe(
    '**Deprecation notice:**\nUse `symbol` or `cusip` instead. Returned with all assets only for backward compatibility while consumers migrate.\n\nSince: 2026-08-04\nSunset: 2027-02-04\n\n---\n\nISIN for the asset.',
  ),
  position: AcatsPositionSchema,
  'qty?': type('string').describe(
    'Positive number indicating how many shares or units are being transferred',
  ),
  'rejection_message?': type('string').describe(
    'Human readable reason for why an asset is considered ineligible for transfer',
  ),
  status: type(
    "'NOT_VALIDATED' | 'REQUESTED' | 'DELETED' | 'SETTLED' | 'REVERSED' | 'INTERFACE_REJECTED'",
  ).describe('Status'),
  'symbol?': type('string').describe(
    'Symbol identifier for the asset. Always returned when a symbol is known for the asset, including when the transfer was initiated with a CUSIP.',
  ),
}).describe('An asset included in an ACATS transfer.')

export type AcatsAsset = typeof AcatsAssetSchema.infer

export const AcatsCashBalanceSchema = type({
  'amount?': type('string').describe(
    'Amount of cash to be transferred. Can be positive or negative. Use `transfer_all` to transfer the entire balance instead of specifying an amount -- `amount` and `transfer_all: true` are mutually exclusive, and sending both is rejected with HTTP 400.',
  ),
  currency: type("'USD'").describe(
    'Currency of the cash balance. Only `USD` is currently supported; any other value is rejected with HTTP 400. Each currency may appear at most once in the `cash` array.',
  ),
  'transfer_all?': type('boolean').describe(
    'Set to true to transfer the entire balance of this currency. Must not be combined with `amount`. Setting it to `false` without an `amount` is rejected with HTTP 400.',
  ),
}).describe('Cash balance')

export type AcatsCashBalance = typeof AcatsCashBalanceSchema.infer

export const AcatsContraAccountDetailsSchema = type({
  account_number: type('string').describe('Account number at the contra broker'),
  'broker_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'Name of the contra broker (non-functional, used for auditability and display purposes)',
    ),
  broker_number: type('string').describe('Clearing number of the contra broker'),
  customer_name: type('string').describe('Name on the account at the contra broker'),
  customer_tax_id: type('string').describe('Tax ID on the account at the contra broker'),
}).describe('Contra account details')

export type AcatsContraAccountDetails = typeof AcatsContraAccountDetailsSchema.infer

export const AcatsContraBrokerTypeSchema =
  type("'BANK' | 'BROKER'").describe('ACATS participant type')

export type AcatsContraBrokerType = typeof AcatsContraBrokerTypeSchema.infer

export const AcatsContraBrokerSchema = type({
  name: type('string').describe('Participant name'),
  number: type('string').describe('DTCC account number'),
  type: AcatsContraBrokerTypeSchema,
}).describe(
  'A contra broker or bank participating in ACATS, identified by its DTCC account number.',
)

export type AcatsContraBroker = typeof AcatsContraBrokerSchema.infer

export const AcatsDtccStatusSchema = type
  .enumerated(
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
  )
  .describe('Transfer status as tracked by DTCC')

export type AcatsDtccStatus = typeof AcatsDtccStatusSchema.infer

export const AcatsDtccTransferTypeSchema = type(
  "'FUL' | 'FRV' | 'MFC' | 'PTD' | 'PTR' | 'RCL' | 'RCR' | 'PTF'",
).describe('ACATS transfer type')

export type AcatsDtccTransferType = typeof AcatsDtccTransferTypeSchema.infer

export const AcatsEquitySchema = type('unknown | unknown').describe(
  'Equity asset requested in a partial transfer. Identify the security with either `cusip` or `symbol` -- provide one, not both. Prefer `cusip` when you have it: it is a stable, unambiguous identifier. Use `symbol` only when a CUSIP is not available, as ticker symbols can change or be reused over time.',
)

export type AcatsEquity = typeof AcatsEquitySchema.infer

export const AcatsErrorSchema = type({ message: 'string' }).describe(
  'Body for responses with HTTP status codes indicating an error',
)

export type AcatsError = typeof AcatsErrorSchema.infer

export const FullTransferSchema = type(
  type(type({ type: "'FULL'" })).and(
    type({}).narrow(
      (data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data),
    ),
  ),
)
  .and(
    type({}).narrow(
      (data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data),
    ),
  )
  .describe(
    'Transfers the entire account. `cash` and `securities.equities`, if sent, must be empty.',
  )

export type FullTransfer = typeof FullTransferSchema.infer

export const AcatsSecuritiesSchema = type({
  'equities?': type(AcatsEquitySchema).array(),
}).describe('List of securities to transfer')

export type AcatsSecurities = typeof AcatsSecuritiesSchema.infer

export const PartialTransferSchema = type({
  'cash?': type(AcatsCashBalanceSchema).array().describe('Cash amounts to transfer.'),
  'securities?': AcatsSecuritiesSchema,
  type: "'PARTIAL'",
})
  .narrow(
    (data) =>
      !type({})
        .narrow((data: unknown) => typeof data !== 'object' || data === null || Array.isArray(data))
        .allows(data) ||
      type({
        securities: type({ equities: type('unknown[]').and(type('unknown[] >= 1')) }),
      }).allows(data),
  )
  .describe(
    'Transfers selected assets. Must carry a non-empty `cash` array, a non-empty `securities.equities` array, or both.',
  )

export type PartialTransfer = typeof PartialTransferSchema.infer

export const AcatsInitiateTransferTypeSchema = type("'FULL' | 'PARTIAL'").describe('Transfer type')

export type AcatsInitiateTransferType = typeof AcatsInitiateTransferTypeSchema.infer

export const AcatsInitiateTransferDetailsSchema = type(
  type(FullTransferSchema).and({ type: "'FULL'" }),
)
  .or(type(PartialTransferSchema).and({ type: "'PARTIAL'" }))
  .describe(
    'Transfer details. The two transfer types are mutually exclusive in what they accept:\n- `FULL`: do not include a non-empty `cash` or `securities.equities` array (the entire account will be transferred). Including either non-empty is rejected with HTTP 400.\n- `PARTIAL`: specify which assets to transfer using the `cash` and/or `securities` objects. At least one of the two must be present and non-empty, otherwise the request is rejected with HTTP 400.\n',
  )

export type AcatsInitiateTransferDetails = typeof AcatsInitiateTransferDetailsSchema.infer

export const AcatsInitiateTransferRequestSchema = type({
  contra_account_details: AcatsContraAccountDetailsSchema,
  ip_address: type('string').describe(
    'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
  ),
  signed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
  ),
  transfer_details: AcatsInitiateTransferDetailsSchema,
  'validate_account_number?': type('boolean').describe(
    "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
  ),
}).describe('Request body for initiating an incoming ACATS transfer.')

export type AcatsInitiateTransferRequest = typeof AcatsInitiateTransferRequestSchema.infer

export const AcatsInitiateTransferResponseSchema = type({
  acats_id: type('string').describe('The ID of the ACATS transfer that was just initiated'),
}).describe('Response returned when an ACATS transfer has been accepted for processing.')

export type AcatsInitiateTransferResponse = typeof AcatsInitiateTransferResponseSchema.infer

export const AcatsListAssetsResponseSchema = type(AcatsAssetSchema)
  .array()
  .describe('The list of assets associated with an ACATS transfer.')

export type AcatsListAssetsResponse = typeof AcatsListAssetsResponseSchema.infer

export const AcatsListContraBrokersResponseSchema = type({
  'brokers?': type(AcatsContraBrokerSchema).array(),
}).describe('Response containing the list of valid ACATS contra brokers.')

export type AcatsListContraBrokersResponse = typeof AcatsListContraBrokersResponseSchema.infer

export const AcatsPageTokenSchema = type('string').describe(
  'Page token, pass it back unchanged in the `page_token` query parameter to fetch the next or previous page.',
)

export type AcatsPageToken = typeof AcatsPageTokenSchema.infer

export const AcatsTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Timestamp in RFC-3339 format with microsecond precision')

export type AcatsTimestamp = typeof AcatsTimestampSchema.infer

export const AcatsTransferDirectionSchema =
  type("'INCOMING' | 'OUTGOING'").describe('Transfer direction')

export type AcatsTransferDirection = typeof AcatsTransferDirectionSchema.infer

export const AcatsRejectionDetailsSchema = type({
  'rejection_message?': type('string').describe(
    'Human readable message regarding the reason for the rejection',
  ),
  'rejection_reason?': type
    .enumerated(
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
    )
    .describe('Rejection reason, as returned by DTCC'),
}).describe('Why the transfer was rejected, only present on transfers in rejected status')

export type AcatsRejectionDetails = typeof AcatsRejectionDetailsSchema.infer

export const AcatsTransferStatusSchema = type(
  "'PENDING' | 'IN_PROGRESS' | 'REJECTED' | 'SETTLED'",
).describe('Transfer status as tracked by Alpaca')

export type AcatsTransferStatus = typeof AcatsTransferStatusSchema.infer

export const AcatsStatusDetailsSchema = type({
  'dtcc_status?': AcatsDtccStatusSchema,
  'transfer_status?': AcatsTransferStatusSchema,
}).describe('Status details')

export type AcatsStatusDetails = typeof AcatsStatusDetailsSchema.infer

export const AcatsTransferSchema = type({
  acats_id: type('string.uuid').describe('The ID of the ACATS transfer'),
  account_id: type('string.uuid').describe('Account ID associated with the ACATS transfer'),
  'account_name?': type('string').describe(
    'Name on the Alpaca account associated with the transfer',
  ),
  account_number: type('string').describe('Account number at Alpaca'),
  'account_type?': AcatsAccountTypeSchema,
  contra_account_number: type('string').describe('Account number at the contra broker'),
  'contra_broker_name?': type('string').describe('Name of the contra broker'),
  contra_broker_number: type('string').describe('DTCC account number for the contra broker'),
  'contra_broker_type?': AcatsContraBrokerTypeSchema,
  created_at: AcatsTimestampSchema,
  direction: AcatsTransferDirectionSchema,
  'ip_address?': type('string').describe("User's IP address (IPv4 or IPv6) at time of submission"),
  'original_transfer_identifier?': type('string').describe(
    'DTCC transfer identifier for a previous, related transfer',
  ),
  'rejection_details?': AcatsRejectionDetailsSchema,
  'settlement_date?': AcatsTimestampSchema,
  status: AcatsStatusDetailsSchema,
  'total_transfer_value?': type('string').describe(
    'Total transfer value is the sum of the market value of all assets and securities in an ACAT at the time of settlement, plus any cash balance.',
  ),
  'transfer_identifier?': type('string').describe(
    'DTCC transfer identifier, also known as the control number',
  ),
  transfer_type: AcatsDtccTransferTypeSchema,
}).describe('An ACATS transfer and its current status.')

export type AcatsTransfer = typeof AcatsTransferSchema.infer

export const AcatsListTransfersResponseSchema = type({
  'page_token_next?': AcatsPageTokenSchema.describe(
    'Page token for the next page of transfers. Pass it back in the `page_token` query parameter to fetch that page. Not returned when the caller is on the last page.',
  ),
  'page_token_previous?': AcatsPageTokenSchema.describe(
    'Page token for the previous page of transfers. Pass it back in the `page_token` query parameter to fetch that page. Not returned when the caller is on the first page.',
  ),
  'pending_transfers?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The count of ACATS transfers pending review'),
  transfers: type(AcatsTransferSchema).array(),
}).describe('A page of ACATS transfers, with optional pagination tokens.')

export type AcatsListTransfersResponse = typeof AcatsListTransfersResponseSchema.infer

export const AcatsSortDirectionSchema = type("'ASC' | 'DESC'").describe(
  'Sort direction for list results.',
)

export type AcatsSortDirection = typeof AcatsSortDirectionSchema.infer

export const AccountTypeSchema = type(
  "'trading' | 'custodial' | 'donor_advised' | 'ira' | 'trust' | 'omnibus_non_disclosed' | 'omnibus_sub' | 'hsa' | 'joint'",
).describe('The account type returned for the account.')

export type AccountType = typeof AccountTypeSchema.infer

export const AgreementTypeSchema = type(
  "'margin_agreement' | 'account_agreement' | 'customer_agreement' | 'crypto_agreement' | 'options_agreement' | 'custodian_customer_agreement' | 'trusted_contact_consent' | 'master_securities_lending_agreement' | 'certifications_and_resolutions_statement' | 'joint_account_agreement' | 'foreign_markets_addendum'",
).describe('The type of agreement the customer signed.')

export type AgreementType = typeof AgreementTypeSchema.infer

export const AgreementSchema = type({
  agreement: AgreementTypeSchema,
  ip_address: type('string.ip.v4').describe(
    'The ip_address the signed agreements were sent from by the user.',
  ),
  'revision?': type('string').describe(
    'The agreement revision.\nThe format is XX.YYYY.MM where XX is an incrementing revision number, YYYY is the year and MM is the month.\nIf the revision is not specified in a POST or PATCH request, the active revision will be used, which will align with the [Alpaca Documents Library](https://alpaca.markets/disclosures).\n',
  ),
  signed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp the agreement was signed.'),
})

export type Agreement = typeof AgreementSchema.infer

export const AccountCashInterestProgramSchema = type({
  'apr_tier_name?': type('string').describe(
    'The unique name of the APR tier for a specific program',
  ),
  'status?': type("'ACTIVE' | 'INACTIVE' | 'PENDING_CHANGE'").describe(
    'The status of the account within a cash interest program. One of:\n- **ACTIVE**\nThe account is enrolled and eligible for idle cash to be swept at the end of day (EOD).\n- **INACTIVE**\nThe account is not enrolled due to it either not being eligible (e.g. the updated Alpaca Customer Agreement has not been signed), an APR tier needs to be assigned, or they have been unenrolled.\n- **PENDING_CHANGE**\nAn enrollment, APR Tier change, or unenrollment is in progress\n',
  ),
})

export type AccountCashInterestProgram = typeof AccountCashInterestProgramSchema.infer

export const AccountCashInterestResponseSchema = type({
  'USD?': AccountCashInterestProgramSchema,
}).describe("The configuration and status of the account's USD cash interest program\n")

export type AccountCashInterestResponse = typeof AccountCashInterestResponseSchema.infer

export const StreetAddressSchema = type('string')

export type StreetAddress = typeof StreetAddressSchema.infer

export const ContactSchema = type({
  city: 'string',
  'country?': type('string').describe(
    'country code in ISO 3166-1 alpha-3 format, representing the country the person/entity resides in.',
  ),
  email_address: 'string.email',
  'phone_number?': type('string | null').describe(
    'Phone number should include the country code, format: "+15555555555"',
  ),
  'postal_code?': 'string',
  'state?': type('string').describe(
    "Required if the country or country_of_tax_residence (in the identity model below) is 'USA'.",
  ),
  street_address: type(StreetAddressSchema)
    .array()
    .describe(
      "The user's street address. If multiple lines in address, pass in as additional array elements. Maximum of 3 objects in array",
    ),
  'unit?': type('string').describe('The specific apartment number if applicable'),
}).describe('Contact is the model for the account owner contact information.\n')

export type Contact = typeof ContactSchema.infer

export const AccountStatusSchema = type(
  "'INACTIVE' | 'PAPER_ONLY' | 'ONBOARDING' | 'SUBMITTED' | 'SUBMISSION_FAILED' | 'ACTION_REQUIRED' | 'ACCOUNT_UPDATED' | 'APPROVAL_PENDING' | 'APPROVED' | 'REJECTED' | 'ACTIVE' | 'ACCOUNT_CLOSED'",
).describe(
  'Designates the current status of this account\n\nPossible Values:\n- **INACTIVE**\nAccount not set to trade given asset.\n- **PAPER_ONLY**\nThe account is limited to paper trading.\n- **ONBOARDING**\nAn application is expected for this user, but has not been submitted yet.\n- **SUBMITTED**\nThe application has been submitted and is being processed.\n- **SUBMISSION_FAILED**\nUsed to display if failure on submission\n- **ACTION_REQUIRED**\nThe application requires manual action.\n- **ACCOUNT_UPDATED**\nUsed to display when Account has been modified by user\n- **APPROVAL_PENDING**\nInitial value. The application approval process is in progress.\n- **APPROVED**\nThe account application has been approved, and waiting to be ACTIVE\n- **REJECTED**\nThe account application is rejected for some reason\n- **ACTIVE**\nThe account is fully active. Trading and funding are processed under this status.\n- **ACCOUNT_CLOSED**\nThe account is closed.\n',
)

export type AccountStatus = typeof AccountStatusSchema.infer

export const CurrencySchema = type('string').describe(
  '"USD" // US Dollar\n"JPY" // Japanese Yen\n"EUR" // Euro\n"CAD" // Canadian Dollar\n"GBP" // British Pound Sterling\n"CHF" // Swiss Franc\n"TRY" // Turkish Lira\n"AUD" // Australian Dollar\n"CZK" // Czech Koruna\n"SEK" // Swedish Krona\n"DKK" // Danish Krone\n"SGD" // Singapore Dollar\n"HKD" // Hong Kong Dollar\n"HUF" // Hungarian Forint\n"NZD" // New Zealand Dollar\n"NOK" // Norwegian Krone\n"PLN" // Poland Złoty',
)

export type Currency = typeof CurrencySchema.infer

export const DisclosureContextAnnotationSchema = type({
  'company_city?': type('string').describe('Required for FINRA affiliations and controlled firms.'),
  'company_compliance_email?': type('string').describe(
    'Required for FINRA affiliations and controlled firms.',
  ),
  'company_country?': type('string').describe(
    'Required for FINRA affiliations and controlled firms.',
  ),
  'company_name?': type('string').describe('Required for FINRA affiliations and controlled firms.'),
  'company_state?': type('string').describe('Required if and only if `company_country` is `USA`.'),
  'company_street_address?': type('string').describe(
    'Required for FINRA affiliations and controlled firms.',
  ),
  context_type: type("'CONTROLLED_FIRM' | 'IMMEDIATE_FAMILY_EXPOSED' | 'AFFILIATE_FIRM'").describe(
    'Specifies the type of disclosure annotation. Valid types are FINRA affiliations, for users affiliated with or employed by a FINRA member firm, a Stock Exchange Member, FINRA, Registered Investment Advisor, or a Municipal Securities Broker/Dealer; Company control relationships, for senior executives, and 10% or greater shareholders, of a publicly traded company; and immediate family members of politically exposed individuals.',
  ),
  'family_name?': type('string').describe(
    'Required for immediate family members of politically exposed persons.',
  ),
  'given_name?': type('string').describe(
    'Required for immediate family members of politically exposed persons.',
  ),
})

export type DisclosureContextAnnotation = typeof DisclosureContextAnnotationSchema.infer

export const DisclosuresSchema = type({
  'context?': type(type(DisclosureContextAnnotationSchema).array())
    .or('null')
    .describe(
      'Array of annotations describing the rationale for marking `is_control_person`, `is_affiliated_exchange_or_finra`, and/or `immediate_family_exposed` as true',
    ),
  'employer_address?': type('string').describe("The employer's address if the user is employed."),
  'employer_name?': type('string').describe('The name of the employer if the user is employed.'),
  'employment_position?': type('string').describe("The user's position if they are employed."),
  'employment_sector?': type
    .enumerated(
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
    )
    .describe(
      'The industry sector of employment.\nIf the `employment_status` is `unemployed` or `student`, set this property to `not_employed`.\nIf the `employment_status` is `retired`, set this to `self_employed`.\n',
    ),
  'employment_status?': type("'unemployed' | 'employed' | 'student' | 'retired'").describe(
    'One of the following: `employed`, `unemployed`, `retired`, or `student`.',
  ),
  immediate_family_exposed: type('boolean').describe(
    "If your user's immediate family member (sibling, husband/wife, child, parent) is either politically exposed or holds a control position.",
  ),
  is_affiliated_exchange_or_finra: type('boolean').describe(
    'Whether user is affiliated with any exchanges or FINRA.',
  ),
  is_control_person: type('boolean').describe(
    'Whether user holds a controlling position in a publicly traded company, member of the board of directors or has policy making abilities in a publicly traded company.',
  ),
  is_politically_exposed: type('boolean').describe('Whether the user is politically exposed.'),
}).describe(
  'Disclosures fields denote if the account owner falls under\neach category defined by FINRA rule. The client has to ask\nquestions for the end user and the values should reflect\ntheir answers.\nIf one of the answers is true (yes), the account goes into\nACTION_REQUIRED status.\n',
)

export type Disclosures = typeof DisclosuresSchema.infer

export const OwnerDocumentTypeSchema = type(
  "'account_approval_letter' | 'address_verification' | 'cip_result' | 'company_formation' | 'date_of_birth_verification' | 'entity_operating_document' | 'entity_registration' | 'hio_declaration_form' | 'identity_verification' | 'limited_trading_authorization' | 'pep_declaration_form' | 'tax_id_verification' | 'w8ben' | 'w9'",
).describe('The type of the owner document')

export type OwnerDocumentType = typeof OwnerDocumentTypeSchema.infer

export const OwnerDocumentSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'document_sub_type?': type('string').describe(
    'The sub-type of the document. This is a free-form property.',
  ),
  document_type: OwnerDocumentTypeSchema,
  id: 'string.uuid',
  'mime_type?': 'string',
}).describe('A document associated with an owner of the account')

export type OwnerDocument = typeof OwnerDocumentSchema.infer

export const AccountDRIPResponseSchema = type({
  equities_dividend_reinvestments: type('boolean').describe(
    'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
  ),
}).describe(
  "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting.\nThis field is returned only when DRIP was turned on for the account at least once.\n",
)

export type AccountDRIPResponse = typeof AccountDRIPResponseSchema.infer

export const EnabledAssetClassSchema = type("'us_equity' | 'us_option' | 'crypto'").describe(
  "An asset class that can be enabled on a brokerage account, i.e. a value that may appear in an account's `enabled_assets`. This differs from `AssetClass` (which also covers order and asset metadata) by excluding `ipo`, which is not an enable-able asset.",
)

export type EnabledAssetClass = typeof EnabledAssetClassSchema.infer

export const AccountFPSLItemSchema = type({
  'status?': type("'ACTIVE' | 'INACTIVE'").describe(
    'The status of the account for this FPSL market. One of:\n- **ACTIVE**\nThe account is successfully enrolled for FPSL for this market.\n- **INACTIVE**\nThe account is not enrolled for FPSL for this market due to it either not being eligible, an FPSL tier has not been assigned, or it has been unenrolled.\n',
  ),
  'tier_id?': type('string.uuid').describe('The id of the FPSL tier for this market'),
})

export type AccountFPSLItem = typeof AccountFPSLItemSchema.infer

export const AccountFPSLResponseSchema = type({ 'US?': AccountFPSLItemSchema }).describe(
  "The account's Fully Paid Securities Lending (FPSL) configuration.\nThis is only returned for accounts that have FPSL enabled.\n",
)

export type AccountFPSLResponse = typeof AccountFPSLResponseSchema.infer

export const IdentificationSchema = type({
  'expiry_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The expiry date in "YYYY-MM-DD" format. It must be later than today (UTC) and no earlier than `issued_date`.',
  ),
  'issued_country?': type('string').describe(
    'Required on write. [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) code of the issuing country.\n',
  ),
  'issued_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The issue date in "YYYY-MM-DD" format. It can\'t be later than today (UTC).'),
  'number?': type('string').describe(
    'Required on write. The identification number. An `LEI` number is 20 characters long and must pass the ISO 17442 check digits, or the request fails with 422. Lowercase letters are accepted and stored in uppercase.\n',
  ),
  type: type('string').describe(
    'The identification type, for example `passport`, `national_id` or `LEI`. `LEI` is uppercase.',
  ),
}).describe(
  'An identity document or identifier of the account owner. Responses return only `type`.',
)

export type Identification = typeof IdentificationSchema.infer

export const TaxIdTypeSchema = type
  .enumerated(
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
  )
  .describe(
    "The type of the tax ID or other government-issued identification number.\n\nEach country-specific type is meant for accounts whose `country_of_tax_residence` is the country it is named after, and some are also meant for that country's associated jurisdictions, such as its territories. For correspondents with strict tax ID validation, the type must match `country_of_tax_residence` and be supported in the account's booking center, so a listed type can still be rejected when the account is validated. The \"for individuals\" and \"for entities\" notes describe who each type is typically issued to, and aren't checked when the account is validated.\n\nPossible values are:\n\n- **USA_SSN**: USA SSN (Social Security Number), for individuals\n- **USA_EIN**: USA EIN (Employer Identification Number), for entities\n- **USA_ITIN**: USA ITIN (Individual Taxpayer Identification Number), for individuals\n- **USA_TIN**: USA TIN (Taxpayer Identification Number), for entities\n- **ABW_PN**: Aruba Persoonsnummer (Aruba TIN), for individuals and entities\n- **AGO_NIF**: Angola NIF (Número de Identificação Fiscal), for individuals and entities\n- **ALB_NIPT**: Albania NIPT (Numri i Identifikimit të Personit të Tatueshëm), for individuals and entities\n- **AND_NRT**: Andorra NRT (Número de Registre Tributari), for individuals and entities\n- **ARE_EID**: UAE Emirates ID, for individuals\n- **ARE_TRN**: UAE TRN (Tax Registration Number), for entities\n- **ARG_AG_CUIT**: Legacy value for an Argentina CUIT. Use `ARG_AR_CUIT` instead.\n- **ARG_AR_CUIT**: Argentina CUIT (Clave Única de Identificación Tributaria), for individuals and entities\n- **ARM_SSN**: Armenia SSN (Social Security Number), for individuals\n- **ARM_TIN**: Armenia TIN (Tax Identification Number), for entities\n- **AUS_ABN**: Australia ABN (Australian business number), for entities\n- **AUS_TFN**: Australia TFN (Tax File Number), for individuals and entities\n- **AUT_UID**: Austria UID-Nummer (VAT Identification Number), for entities\n- **AUT_VNR**: Austria Versicherungsnummer (Social Insurance Number), for individuals\n- **AZE_FIN**: Azerbaijan FIN (Fərdi İdentifikasiya Nömrəsi), for individuals\n- **AZE_VOEN**: Azerbaijan VÖEN (Tax Identification Number), for entities\n- **BEL_BCE**: Belgium BCE/KBO (Enterprise Number), for entities\n- **BEL_NN**: Belgium NN (Numéro National / Rijksregisternummer), for individuals\n- **BEN_IFU**: Benin IFU (Identifiant Fiscal Unique), for individuals and entities\n- **BFA_IFU**: Burkina Faso IFU (Identifiant Financier Unique), for individuals and entities\n- **BGD_TIN**: Bangladesh TIN (Tax Identification Number), for individuals and entities\n- **BGR_EGN**: Bulgaria EGN (Edinen Grazhdanski Nomer), for individuals\n- **BGR_EIK**: Bulgaria EIK/BULSTAT (Entity Identification Code), for entities\n- **BHR_CPR**: Bahrain CPR (Central Population Registry), for individuals\n- **BIH_JMBG**: Bosnia and Herzegovina JMBG (Jedinstveni Matični Broj Građana), for individuals\n- **BLR_ID**: Belarus Personal Identification Number, for individuals\n- **BLR_UNP**: Belarus UNP (Uchyotny Nomer Platelshchika), for entities\n- **BLZ_TIN**: Belize TIN (Tax Identification Number), for individuals and entities\n- **BOL_NIT**: Bolivia NIT (Número de Identificación Tributaria), for individuals and entities\n- **BRA_CNPJ**: Brazil CNPJ (Cadastro Nacional da Pessoa Jurídica), for entities\n- **BRA_CPF**: Brazil CPF (Cadastro de Pessoas Físicas), for individuals\n- **BRB_TIN**: Barbados TIN (Tax Identification Number), for individuals and entities\n- **BTN_TPN**: Bhutan TPN (Taxpayer Number), for individuals and entities\n- **BWA_TIN**: Botswana TIN (Tax Identification Number), for individuals and entities\n- **CAN_BN**: Canada BN (Business Number), for entities\n- **CAN_SIN**: Canada SIN (Social Insurance Number), for individuals\n- **CHE_AHV**: Switzerland AHV/AVS (Social Insurance Number), for individuals\n- **CHE_UID**: Switzerland UID (Unternehmens-Identifikationsnummer), for entities\n- **CHL_RUT**: Chile RUT (Rol Único Tributario), for individuals and entities\n- **CHN_RID**: China Resident Identity Card Number (居民身份证号码), for individuals\n- **CHN_USCC**: China USCC (Unified Social Credit Code / 统一社会信用代码), for entities\n- **CIV_NCC**: Côte d'Ivoire NCC (Numéro de Compte Contribuable), for individuals and entities\n- **CMR_NIU**: Cameroon NIU (Numéro d'Identifiant Unique), for individuals and entities\n- **COK_RMD**: Cook Islands RMD Number (Revenue Management Division), for individuals and entities\n- **COL_CC**: Colombia CC (Cédula de Ciudadanía), for individuals\n- **COL_CE**: Colombia CE (Cédula de Extranjería), for individuals\n- **COL_NIT**: Colombia NIT (Número de Identificación Tributaria), for individuals and entities\n- **COL_NUIP**: Colombia NUIP (Número Único de Identificación Personal), for individuals\n- **COL_PPT**: Colombia PPT (Permiso por Protección Temporal), for individuals\n- **CPV_NIF**: Cabo Verde NIF (Número de Identificação Fiscal), for individuals and entities\n- **CRI_CJ**: Costa Rica Cédula Jurídica (Legal Entity ID), for entities\n- **CRI_DIMEX**: Costa Rica DIMEX (Documento de Identificación Migratorio para Extranjeros), for individuals\n- **CRI_NITE**: Costa Rica NITE (Número de Identificación Tributaria Especial), for individuals and entities\n- **CRI_PIN**: Costa Rica Personal Identification Number (PIN), for individuals\n- **CUW_CRIB**: Curaçao CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **CYP_TIC**: Cyprus TIC (Tax Identification Code), for individuals and entities\n- **CZE_TIN**: Czech Republic TIN (Tax Identification Number), for individuals and entities\n- **DEU_TAX_ID**: Germany Tax ID (Identifikationsnummer), for individuals\n- **DEU_UST_ID**: Germany USt-IdNr (Umsatzsteuer-Identifikationsnummer), for entities\n- **DNK_CPR**: Denmark CPR-nummer (Det Centrale Personregister), for individuals\n- **DNK_CVR**: Denmark CVR-nummer (Det Centrale Virksomhedsregister), for entities\n- **DOM_CED**: Dominican Republic Cédula de Identidad y Electoral, for individuals\n- **DOM_RNC**: Dominican Republic RNC (Registro Nacional del Contribuyente), for entities\n- **DZA_NIF**: Algeria NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **ECU_RUC**: Ecuador RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **EGY_NID**: Egypt National ID Number, for individuals\n- **EGY_TRN**: Egypt Tax Registration Number, for entities\n- **ESP_DNI**: Spain DNI (Documento Nacional de Identidad), for individuals\n- **ESP_NIE**: Spain NIE (Número de Identidad de Extranjero), for individuals\n- **ESP_NIF**: Spain NIF (Número de Identificación Fiscal), for individuals and entities\n- **EST_IK**: Estonia Isikukood (Personal Identification Code), for individuals\n- **EST_RC**: Estonia Registrikood (Registry Code), for entities\n- **ETH_TIN**: Ethiopia TIN (Tax Identification Number), for individuals and entities\n- **FIN_HETU**: Finland HETU (Henkilötunnus), for individuals\n- **FIN_YTU**: Finland Y-tunnus (Business ID), for entities\n- **FJI_TIN**: Fiji TIN (Tax Identification Number), for individuals and entities\n- **FRA_SIREN**: France SIREN (Business tax ID), for entities\n- **FRA_SPI**: France SPI (Reference tax number), for individuals\n- **GAB_NIF**: Gabon NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **GBR_CRN**: UK CRN (Companies House Registration Number), for entities\n- **GBR_NINO**: UK NINO (National Insurance Number), for individuals\n- **GBR_UTR**: UK UTR (Unique Taxpayer Reference), for individuals and entities\n- **GEO_PID**: Georgia Personal Identification Number, for individuals\n- **GEO_TIN**: Georgia TIN (Tax Identification Number), for entities\n- **GHA_TIN**: Ghana TIN (Tax Identification Number), for individuals and entities\n- **GRC_AFM**: Greece AFM (Arithmos Forologikou Mitroou), for individuals and entities\n- **GTM_NIT**: Guatemala NIT (Número de Identificación Tributaria), for individuals and entities\n- **HKG_BRN**: Hong Kong BRN (Business Registration Number), for entities\n- **HKG_HKID**: Hong Kong HKID (Hong Kong Identity Card), for individuals\n- **HND_RTN**: Honduras RTN (Registro Tributario Nacional), for individuals and entities\n- **HRV_OIB**: Croatia OIB (Osobni Identifikacijski Broj), for individuals\n- **HTI_NIF**: Haiti NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **HUN_ENT**: Hungary Adószám (Entity Tax Number), for entities\n- **HUN_TIN**: Hungary TIN (Tax Identification Number), for individuals\n- **IDN_KTP**: Indonesia KTP (Indonesian Identity Card), for individuals\n- **IDN_NWPW**: Indonesia NPWP (Nomor Pokok Wajib Pajak), for individuals and entities. The code is spelled `IDN_NWPW`, not `IDN_NPWP`.\n- **IND_GSTIN**: India GSTIN (Goods and Services Tax Identification Number), for entities\n- **IND_PAN**: India PAN (Permanent Account Number), for individuals\n- **IRL_CRO**: Ireland CRO (Companies Registration Office Number), for entities\n- **IRL_PPS**: Ireland PPS (Personal Public Service Number), for individuals\n- **IRN_NID**: Iran National ID (Kode Melli), for individuals\n- **ISL_KT**: Iceland Kennitala (National Identification Number), for individuals\n- **ISR_CORP**: Israel Company Number (Mispar Chevra), for entities\n- **ISR_TAX_ID**: Israel Tax ID (Teudat Zehut), for individuals\n- **ITA_PIVA**: Italy Partita IVA (VAT Number), for entities\n- **ITA_TAX_ID**: Italy Tax ID (Codice fiscale), for individuals\n- **JAM_TRN**: Jamaica TRN (Taxpayer Registration Number), for individuals and entities\n- **JOR_NID**: Jordan National ID Number, for individuals\n- **JPN_CORP**: Japan Corporate Number (法人番号), for entities\n- **JPN_TAX_ID**: Japan Tax ID (kojin bango), for individuals\n- **KAZ_BIN**: Kazakhstan BIN (Business Identification Number), for entities\n- **KAZ_IIN**: Kazakhstan IIN (Individual Identification Number), for individuals\n- **KEN_KRA_PIN**: Kenya KRA PIN (Kenya Revenue Authority PIN), for individuals and entities\n- **KGZ_INN**: Kyrgyzstan INN (Individual Tax Number), for individuals\n- **KHM_NID**: Cambodia National ID Number, for individuals\n- **KOR_BRN**: South Korea BRN (Business Registration Number), for entities\n- **KOR_RRN**: South Korea RRN (Resident Registration Number), for individuals\n- **KWT_CID**: Kuwait Civil ID Number, for individuals\n- **LBN_TIN**: Lebanon TIN (Tax Identification Number), for individuals and entities\n- **LKA_NIC**: Sri Lanka NIC (National Identity Card), for individuals\n- **LKA_TIN**: Sri Lanka TIN (Tax Identification Number), for entities\n- **LTU_AK**: Lithuania Asmens Kodas (Personal Code), for individuals\n- **LTU_JAK**: Lithuania Juridinio Asmens Kodas (Legal Entity Code), for entities\n- **LUX_NIN**: Luxembourg Matricule (National Identification Number), for individuals\n- **LUX_TVA**: Luxembourg Numéro TVA (VAT Number), for entities\n- **LVA_PK**: Latvia Personas Kods (Personal Code), for individuals\n- **LVA_REG**: Latvia Reģistrācijas Numurs (Registration Number), for entities\n- **MAC_TIN**: Macao Taxpayer Number, for individuals and entities\n- **MAR_CIN**: Morocco CIN (Carte d'Identité Nationale), for individuals\n- **MAR_ICE**: Morocco ICE (Identifiant Commun de l'Entreprise), for entities\n- **MDA_IDNO**: Moldova IDNO (State Identification Number of Entity), for entities\n- **MDA_IDNP**: Moldova IDNP (Personal Identification Number), for individuals\n- **MEX_CURP**: Mexico CURP (Clave Única de Registro de Población), for individuals\n- **MEX_RFC**: Mexico RFC (Registro Federal de Contribuyentes), for individuals and entities\n- **MKD_EDB**: North Macedonia EDB (Unique Tax Number), for entities\n- **MKD_EMBG**: North Macedonia EMBG (Unique Master Citizen Number), for individuals\n- **MLI_NIF**: Mali NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **MLT_ID**: Malta Identity Card Number, for individuals\n- **MLT_VAT**: Malta VAT Number, for entities\n- **MNE_JMBG**: Montenegro Unique Master Citizen Number, for individuals\n- **MNE_PIB**: Montenegro PIB (Tax Identification Number), for entities\n- **MNG_RD**: Mongolia Register Number, for individuals\n- **MOZ_NUIT**: Mozambique NUIT (Tax Identification Number), for individuals and entities\n- **MUS_NID**: Mauritius National Identity Card Number, for individuals\n- **MUS_TAN_ENT**: Mauritius TAN (Entity Tax Account Number), for entities\n- **MUS_TAN_IND**: Mauritius TAN (Individual Tax Account Number), for individuals\n- **MWI_TPIN**: Malawi TPIN (Taxpayer Identification Number), for individuals and entities\n- **MYS_MYKAD**: Malaysia MyKad (National Registration Identity Card), for individuals\n- **MYS_ROC**: Malaysia ROC (Companies Commission Registration Number), for entities\n- **NAM_TIN**: Namibia TIN (Tax Identification Number), for individuals and entities\n- **NGA_NIN**: Nigeria NIN (National Identification Number), for individuals\n- **NGA_TIN**: Nigeria TIN (Tax Identification Number), for entities\n- **NIC_RUC**: Nicaragua RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **NLD_BTW**: Netherlands Btw-identificatienummer (btw-id), for entities\n- **NLD_KVK**: Netherlands KVK (Kamer van Koophandel), for entities\n- **NLD_OBN**: Netherlands Omzetbelastingnummer (ob-nummer), for entities\n- **NLD_TIN**: Netherlands BSN (Burgerservicenummer), for individuals\n- **NOR_FNR**: Norway Fødselsnummer (National Identity Number), for individuals\n- **NOR_ORG**: Norway Organisasjonsnummer (Organisation Number), for entities\n- **NPL_PAN**: Nepal PAN (Permanent Account Number), for individuals and entities\n- **NZL_IRD**: New Zealand IRD Number (Inland Revenue Department), for individuals and entities\n- **NZL_NZBN**: New Zealand NZBN (New Zealand Business Number), for entities\n- **OMN_CID**: Oman Civil ID Number, for individuals\n- **PAK_NIC**: Pakistan NIC (National Identity Card), for individuals\n- **PAK_NTN**: Pakistan NTN (National Tax Number), for individuals and entities\n- **PAN_RUC**: Panama RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PER_RUC**: Peru RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PHL_TIN**: Philippines TIN (Tax Identification Number), for individuals and entities\n- **POL_NIP**: Poland NIP (Numer Identyfikacji Podatkowej), for entities\n- **POL_PESEL**: Poland PESEL (Polish National Identification Number), for individuals\n- **PRT_NIF**: Portugal NIF (Número de Identificação Fiscal), for individuals and entities\n- **PRY_RUC**: Paraguay RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **QAT_QID**: Qatar QID (Qatar Identity Number), for individuals\n- **ROU_CNP**: Romania CNP (Cod Numeric Personal), for individuals\n- **ROU_CUI**: Romania CUI (Cod Unic de Înregistrare), for entities\n- **RUS_INN_ENT**: Russia INN (Entity Tax Number), for entities\n- **RUS_INN_IND**: Russia INN (Individual Tax Number), for individuals\n- **RWA_TIN**: Rwanda TIN (Tax Identification Number), for individuals and entities\n- **SAU_TIN**: Saudi Arabia TIN (Tax Identification Number), for individuals and entities\n- **SAU_VAT**: Saudi Arabia VAT Registration Number, for entities\n- **SEN_NINEA**: Senegal NINEA (Numéro d'Identification Nationale des Entreprises), for entities\n- **SGP_ASGD**: Singapore ASGD, for individuals\n- **SGP_FIN**: Singapore FIN, for individuals\n- **SGP_ITR**: Singapore ITR, for individuals and entities\n- **SGP_NRIC**: Singapore NRIC, for individuals\n- **SGP_UEN**: Singapore UEN (Unique Entity Number), for entities\n- **SLV_NIT**: El Salvador NIT (Número de Identificación Tributaria), for individuals and entities\n- **SRB_JMBG**: Serbia JMBG (Unique Master Citizen Number), for individuals\n- **SRB_PIB**: Serbia PIB (Tax Identification Number), for entities\n- **SVK_ICO**: Slovakia IČO (Identification Number of Organisation), for entities\n- **SVK_TIN**: Slovakia TIN (Tax Identification Number), for individuals\n- **SVN_DAS**: Slovenia Davčna Številka (Tax Number), for individuals and entities\n- **SVN_MS**: Slovenia Matična Številka (Registration Number), for entities\n- **SWE_ORG**: Sweden Organisationsnummer (Organisation Number), for entities\n- **SWE_TAX_ID**: Sweden Tax ID (Personnummer), for individuals\n- **SWZ_TIN**: Eswatini TIN (Tax Identification Number), for individuals and entities\n- **SXM_CRIB**: Sint Maarten CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **SYR_TIN**: Syria TIN (Tax Identification Number), for individuals and entities\n- **THA_NID**: Thailand National ID Card Number (เลขประจำตัวประชาชน), for individuals\n- **THA_TIN**: Thailand Tax ID (เลขประจำตัวผู้เสียภาษี), for entities\n- **TJK_TIN**: Tajikistan TIN (Tax Identification Number), for individuals and entities\n- **TTO_BIR**: Trinidad and Tobago BIR (Board of Inland Revenue File Number), for individuals and entities\n- **TUN_CIN**: Tunisia CIN (Carte d'Identité Nationale), for individuals\n- **TUN_MF**: Tunisia Matricule Fiscal (Tax Identification Number), for entities\n- **TUR_TIN**: Turkey TIN (Tax Identification Number), for individuals and entities\n- **TWN_GUI**: Taiwan GUI (Unified Business Number / 統一編號), for entities\n- **TWN_NID**: Taiwan National ID Number (身分證字號), for individuals\n- **TZA_TIN**: Tanzania TIN (Tax Identification Number), for individuals and entities\n- **UGA_TIN**: Uganda TIN (Tax Identification Number), for individuals and entities\n- **UKR_EDRPOU**: Ukraine EDRPOU (Entity Identification Code), for entities\n- **UKR_RNTRC**: Ukraine RNTRC (Individual Tax Number), for individuals\n- **URY_CI**: Uruguay CI (Cédula de Identidad), for individuals\n- **URY_RUT**: Uruguay RUT (Rol Único Tributario), for entities\n- **UZB_INN**: Uzbekistan INN (Entity Tax Number), for entities\n- **UZB_PINFL**: Uzbekistan PINFL (Personal Identification Number), for individuals\n- **VEN_RIF**: Venezuela RIF (Registro de Información Fiscal), for individuals and entities\n- **VNM_MST_BRN**: Vietnam MST Branch (Mã số thuế đơn vị phụ thuộc), for entities\n- **VNM_MST_CORP**: Vietnam MST Enterprise (Mã số thuế doanh nghiệp), for individuals and entities\n- **VNM_MST_PIN**: Vietnam PIN (Personal identification number / Số định danh cá nhân), for individuals\n- **WSM_TIN**: Samoa TIN (Tax Identification Number), for individuals and entities\n- **XXK_PID**: Kosovo Personal Identification Number, for individuals\n- **ZAF_CRN**: South Africa Company Registration Number, for entities\n- **ZAF_ID**: South African ID Number, for individuals\n- **ZMB_TPIN**: Zambia TPIN (Taxpayer Identification Number), for individuals and entities\n- **ZWE_TIN**: Zimbabwe TIN (Tax Identification Number), for individuals and entities\n- **NATIONAL_ID**: National ID number, if a tax ID number is not available\n- **PASSPORT**: Passport number, if a tax ID number is not available\n- **PERMANENT_RESIDENT**: Permanent resident number, if a tax ID number is not available\n- **DRIVER_LICENSE**: Driver's license number, if a tax ID number is not available\n- **OTHER_GOV_ID**: Other government issued identifier, if a tax ID number is not available\n- **NOT_SPECIFIED**: Other Tax IDs",
  )

export type TaxIdType = typeof TaxIdTypeSchema.infer

export const IdentitySchema = type({
  'annual_income_max?': type('string').describe("The upper bound of the user's annual income."),
  'annual_income_min?': type('string').describe("The lower bound of the user's annual income."),
  'country_of_birth?': type('string').describe(
    '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
  ),
  'country_of_citizenship?': type('string').describe(
    '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
  ),
  country_of_tax_residence: type('string').describe(
    '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
  ),
  date_of_birth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of birth in "YYYY-MM-DD" format.'),
  'date_of_departure_from_usa?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Required if `visa_type` = B1 or B2'),
  family_name: type('string').describe('The last name (surname) of the user.'),
  funding_source: type(
    "'employment_income' | 'investments' | 'inheritance' | 'business_income' | 'savings' | 'family'",
  )
    .array()
    .describe(
      'Can be one or more of the following: `employment_income`, `investments`, `inheritance`, `business_income`, `savings`, `family`.',
    ),
  given_name: type('string').describe('The first/given name of the user.'),
  'identifications?': type(IdentificationSchema)
    .array()
    .describe(
      'Identity documents and identifiers other than the tax ID, such as a passport or an LEI. On update, the array replaces every stored identification except the tax ID, which only `tax_id` and `tax_id_type` change.\n\nAccount responses include this field only for natural persons, and each entry has only `type`. Responses also list the tax ID as an entry typed with its tax ID type, for example `USA_SSN`, or `NOT_SPECIFIED` when the type is unknown. Omit that entry on update.\n',
    ),
  'investment_experience_with_options?': type("'none' | '1_to_5_years' | 'over_5_years'").describe(
    "The user's level of expertise and familiarity with investing in Options.\n",
  ),
  'investment_experience_with_stocks?': type("'none' | '1_to_5_years' | 'over_5_years'").describe(
    "The user's level of expertise and familiarity with investing in US Equities.\n",
  ),
  'investment_objective?': type(
    "'generate_income' | 'preserve_wealth' | 'market_speculation' | 'growth' | 'balance_preserve_wealth_with_growth'",
  ).describe(
    "The user's investment objective. This field is deprecated. Please use the top level `investment_objective` field.\n",
  ),
  'investment_time_horizon?': type(
    "'less_than_1_year' | '1_to_2_years' | '3_to_5_years' | '6_to_10_years' | 'more_than_10_years'",
  ).describe(
    'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field is deprecated. Please use the top level `investment_time_horizon` field.\n',
  ),
  'liquid_net_worth_max?': type('string').describe(
    "The upper bound of the user's liquid net worth.",
  ),
  'liquid_net_worth_min?': type('string').describe(
    "The lower bound of the user's liquid net worth.",
  ),
  'liquidity_needs?': type(
    "'very_important' | 'important' | 'somewhat_important' | 'does_not_matter'",
  ).describe(
    "The user's ability to quickly and easily convert all or part of their investments in this account to cash without significant loss in value. This field is deprecated. Please use the top level `liquidity_needs` field.\n",
  ),
  'marital_status?': type("'SINGLE' | 'MARRIED' | 'DIVORCED' | 'WIDOWED'").describe(
    'The marital status of the user.\n',
  ),
  'middle_name?': type('string').describe('The middle name of the user.'),
  'number_of_dependents?': type('number.integer').describe(
    'The number of dependents the user has.\n',
  ),
  'permanent_resident?': type('boolean').describe(
    'Only used to collect permanent residence status in the USA.',
  ),
  'risk_tolerance?': type("'conservative' | 'moderate' | 'significant_risk'").describe(
    "The user's investment risk tolerance. This field is deprecated. Please use the top level `risk_tolerance` field.\n",
  ),
  'tax_id?': type('string').describe('If this is provided, `tax_id_type` is required.'),
  'tax_id_type?': type(TaxIdTypeSchema)
    .or('null')
    .describe(
      'Required on write when `tax_id` is set. May be `null` on read when unset or for sparse identity on OmniSub / omnibus-non-disclosed accounts.\n\nAn LEI is not a tax ID: a request with `tax_id_type` set to `LEI`, in any case, fails with 422. Send the LEI in `identifications` and the national tax ID in `tax_id`.\n',
    ),
  'total_net_worth_max?': type('string').describe("The upper bound of the user's total net worth."),
  'total_net_worth_min?': type('string').describe("The lower bound of the user's total net worth."),
  'visa_expiration_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Required if `visa_type` is set.'),
  'visa_type?': type('string').describe(
    'Only used to collect visa types for users residing in the USA.',
  ),
}).describe("Identity is the model to provide account owner's identity information.\n")

export type Identity = typeof IdentitySchema.infer

export const TrustedContactSchema = type('unknown | unknown | unknown').describe(
  'This model input is optional. However, the client should make a reasonable effort to obtain the trusted contact information. See [FINRA Notice 17-11](https://www.finra.org/sites/default/files/Regulatory-Notice-17-11.pdf) for more details.\n\nAt least one of the following is required:\n- `email_address`\n- `phone_number`\n- `street_address`\n',
)

export type TrustedContact = typeof TrustedContactSchema.infer

export const AccountSchema = type({
  account_number: type('string | null').describe(
    'A human-readable account number that can be shown to the end user',
  ),
  'account_type?': AccountTypeSchema,
  'agreements?': type(AgreementSchema).array(),
  'allow_instant_ach?': type('boolean').describe(
    'Determines whether the account is enabled for Instant ACH by the partner.',
  ),
  'cash_interest?': AccountCashInterestResponseSchema,
  'contact?': ContactSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp (RFC3339) of account creation.'),
  'crypto_status?': AccountStatusSchema,
  currency: CurrencySchema,
  'disclosures?': DisclosuresSchema,
  'documents?': type(OwnerDocumentSchema)
    .array()
    .describe('The documents associated with the primary owner of the account'),
  'drip?': AccountDRIPResponseSchema,
  'enabled_assets?': type(EnabledAssetClassSchema)
    .array()
    .describe(
      'Assets the user has enabled and is able to trade once status and/or crypto_status are ACTIVE',
    ),
  'fpsl?': AccountFPSLResponseSchema,
  id: type('string.uuid').describe('UUID that identifies the account for later reference'),
  'identity?': IdentitySchema,
  'instant_ach_blocked?': type('boolean').describe(
    'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
  ),
  last_equity: type('string').describe(
    'EOD equity calculation (cash + long market value + short market value)',
  ),
  'primary_account_holder_id?': type('string.uuid | null').describe(
    "UUID of the account's primary holder when available; otherwise `null`.",
  ),
  status: AccountStatusSchema,
  'trusted_contact?': TrustedContactSchema,
}).describe(
  'Represents high level account info. Used when returning entire account information would not be useful like the getAllAccounts operation',
)

export type Account = typeof AccountSchema.infer

export const AccountCashInterestEventSchema = type({
  'apr_tier_name_from?': type('string').describe('The APR tier name before the change'),
  'apr_tier_name_to?': type('string').describe('The APR tier name after the change'),
  'currency?': type('string').describe('The currency of the cash interest program that changed.'),
  'status_from?': type('string').describe(
    'The cash_interest program status of the account before the change',
  ),
  'status_to?': type('string').describe(
    'The cash_interest program status of the account after the change',
  ),
}).describe(
  "This property is included when the account's cash interest program had changed due to an enrollment, APR tier change, or unenrollment.\nThe from and to status or APR tier name will be included in the event, depending on the change.\n",
)

export type AccountCashInterestEvent = typeof AccountCashInterestEventSchema.infer

export const AccountCashInterestPatchSchema = type({
  'USD?': AccountCashInterestProgramSchema,
}).describe(
  "Use this property to change the account's configuration for the USD cash interest program.\nTo enroll the account, specify the apr_tier_name. The status should not be specified on enrollment.\nTo change the APR tier, specify the new apr_tier_name. The status should not be specified on tier changes.\nThe unenroll, set the status to INACTIVE.\nAfter any change, the response will contain a status of PENDING_CHANGE.\nAn event showing the status change to ACTIVE (for enrollment or tier changes) or INACTIVE (for unenrollment) will be generated when the change is complete.\n",
)

export type AccountCashInterestPatch = typeof AccountCashInterestPatchSchema.infer

export const AccountCashInterestPostSchema = type({
  'USD?': AccountCashInterestProgramSchema,
}).describe(
  "The configuration of the account's USD cash interest program when creating an account.\nIf cash_interest is not provided and the request signs the required Alpaca Customer Agreement revision, the account may be enrolled in a default APR tier automatically. Do not rely on this; provide the cash_interest object with the desired apr_tier_name. The status should not be specified on enrollment.\nThe response will contain a status of PENDING_CHANGE. An event showing the status change to ACTIVE will be generated when the enrollment is complete.\n",
)

export type AccountCashInterestPost = typeof AccountCashInterestPostSchema.infer

export const AccountConfigurationsSchema = type({
  'disable_overnight_trading?': type('boolean').describe('If true, overnight trading is disabled.'),
  'fractional_trading?': type('boolean').describe(
    'If true, account is able to participate in fractional trading',
  ),
  'max_margin_multiplier?': type('string').describe(
    'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
  ),
  'max_options_trading_level?': type('0 | 1 | 2 | 3').describe(
    'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
  ),
  'no_shorting?': type('boolean').describe('If true, account becomes long-only mode.'),
  'ptp_no_exception_entry?': type('boolean').describe(
    'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
  ),
  'suspend_trade?': type('boolean').describe('If true, new orders are blocked.'),
  'trade_confirm_email?': type("'all' | 'none'").describe(
    'all or none. If none, emails for order fills are not sent.',
  ),
}).describe('Represents additional configuration settings for an account')

export type AccountConfigurations = typeof AccountConfigurationsSchema.infer

export const AccountSubTypeSchema = type("'traditional' | 'roth'").describe(
  'IRA Account only\n\nPossible values are:\n\n- traditional\n- roth',
)

export type AccountSubType = typeof AccountSubTypeSchema.infer

export const AccountCreationTypeSchema = type(
  "'trading' | 'custodial' | 'donor_advised' | 'ira'",
).describe('The account type to create.')

export type AccountCreationType = typeof AccountCreationTypeSchema.infer

export const BeneficiarySchema = type({
  date_of_birth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of birth in YYYY-MM-DD format. It cannot be in the future.'),
  family_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Beneficiary family name.'),
  given_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Beneficiary given name.'),
  'middle_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Beneficiary middle name. Omit this field or send null when the beneficiary has no middle name. An empty string is rejected. Account responses always include the field and use null when it is unset.\n',
    ),
  relationship: type("'spouse' | 'other'").describe(
    'Relationship of the beneficiary to the account holder.',
  ),
  share_pct: type('string').describe(
    'Share of the account allocated to this beneficiary, as a decimal string. The value must be greater than 0 and at most 100, with at most two decimal places.\n',
  ),
  tax_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Beneficiary tax identifier. Create and update requests require a USA SSN. Account responses always return the masked value `xxx-xx-xxxx`.\n',
    ),
  tax_id_type: type("'USA_SSN'").describe('Tax identifier type.'),
  type: type("'primary' | 'contingent'").describe(
    'Whether this beneficiary is primary or contingent. An account with beneficiaries needs at least one primary beneficiary. The `share_pct` values of all primary beneficiaries must add up to 100, and the `share_pct` values of all contingent beneficiaries, if any, must also add up to 100.\n',
  ),
}).describe(
  'Beneficiary of an IRA account. The same shape is used on account create, account update, and account responses.\n',
)

export type Beneficiary = typeof BeneficiarySchema.infer

export const W8benDocumentSchema = type({
  'additional_conditions?': type('string').describe('Any additional conditions to specify'),
  country_citizen: type('string').describe('The country that the applicant is a citizen of'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('date signed'),
  date_of_birth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('date of birth of applicant'),
  'foreign_tax_id?': type('string').describe("Applicant's tax id in their home country"),
  'ftin_not_required?': type('boolean').describe(
    'Required if foreign_tax_id and tax_id_ssn are empty.',
  ),
  full_name: type('string').describe('Full name of applicant'),
  'income_type?': type('string').describe('Income type of applicant'),
  ip_address: type('string').describe('IP address of applicant when signed'),
  'mailing_address_city_state?': type('string').describe('Mailing city/state of applicant'),
  'mailing_address_country?': type('string').describe('Mailing country for applicant'),
  'mailing_address_street?': type('string').describe('Mailing street address for applicant'),
  'paragraph_number?': 'string',
  'percent_rate_withholding?': 'number.integer',
  permanent_address_city_state: type('string').describe('Permanent city/state of applicant'),
  permanent_address_country: type('string').describe('Permanent country of residence of applicant'),
  permanent_address_street: type('string').describe('Permanent street address of applicant'),
  'reference_number?': 'string',
  'residency?': type('string').describe('Country of residency of applicant'),
  revision: type('string').describe('Revision of the W8BEN form'),
  signer_full_name: type('string').describe('Full name of signing user'),
  'tax_id_ssn?': type('string').describe('TaxID/SSN of applicant'),
  timestamp: type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('Timestamp when form data was gathered'),
}).describe(
  'Use this property (instead of the content property) to upload W-8 BEN data in JSON format.',
)

export type W8benDocument = typeof W8benDocumentSchema.infer

export const OwnerDocumentUploadRequestSchema = type({
  content: type('string').describe(
    'The base64 string encoding of the document contents. This property is required unless content_data is provided.',
  ),
  'content_data?': W8benDocumentSchema,
  'document_sub_type?': type('string').describe(
    'The specific type of document, e.g. passport. This is a free-form property.',
  ),
  document_type: OwnerDocumentTypeSchema,
  'mime_type?': type(
    "'application/pdf' | 'image/png' | 'image/jpeg' | 'application/json'",
  ).describe(
    'This field is required if content is specified. ENUM: application/pdf, image/png, or image/jpeg. If document_type is w8ben then application/json is also accepted',
  ),
}).describe('The request to upload a document for an owner of the account')

export type OwnerDocumentUploadRequest = typeof OwnerDocumentUploadRequestSchema.infer

export const AccountDRIPRequestSchema = type({
  'equities_dividend_reinvestments?': type('boolean').describe(
    'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
  ),
}).describe(
  "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting. Omit `drip` to keep the current setting.\n\nTo turn DRIP on, the account must have a signed customer agreement at the revision that Alpaca requires. The agreement can already be on the account, or you can send it in `agreements` in the same request. Otherwise the request fails with HTTP 422, and the error message names the required revision.\n\nDRIP enrollment must be available in the environment. While it is not, a request that turns DRIP on is accepted with HTTP 200 and does not enroll the account. The agreement is not checked, and the response has no `drip` object unless the account was enrolled before.\n\nDRIP is not available for `donor_advised`, `trust`, `omnibus_sub`, and `omnibus_non_disclosed` accounts. A request that turns DRIP on for one of these accounts fails with HTTP 422, even while DRIP enrollment is unavailable. A request that turns DRIP off is accepted.\n",
)

export type AccountDRIPRequest = typeof AccountDRIPRequestSchema.infer

export const AccountFPSLItemPostSchema = type({
  'tier_id?': type('string.uuid').describe('The id of the FPSL tier for this market'),
})

export type AccountFPSLItemPost = typeof AccountFPSLItemPostSchema.infer

export const AccountFPSLPostSchema = type({ 'US?': AccountFPSLItemPostSchema }).describe(
  "The account's Fully Paid Securities Lending (FPSL) configuration.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nCurrently only the US market is supported.\n",
)

export type AccountFPSLPost = typeof AccountFPSLPostSchema.infer

export const CustodialAccountMinorIdentitySchema = type({
  'country_of_birth?': 'string',
  'country_of_citizenship?': 'string',
  country_of_tax_residence: 'string',
  date_of_birth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  email: 'string.email',
  family_name: 'string',
  given_name: 'string',
  state: 'string',
  'tax_id?': 'string',
  tax_id_type: TaxIdTypeSchema,
}).describe(
  'Represents Identity information for a minor that an account of type "custodial" is for',
)

export type CustodialAccountMinorIdentity = typeof CustodialAccountMinorIdentitySchema.infer

export const AccountCreationRequestSchema = type({
  'account_sub_type?': AccountSubTypeSchema.describe(
    'The account subtype. Required for IRA accounts.',
  ),
  'account_type?': AccountCreationTypeSchema.describe(
    'The account type. Defaults to `trading` when omitted.',
  ),
  'agreements?': type(AgreementSchema)
    .array()
    .describe(
      'Agreements submitted for the account or holder. Required agreement types depend on account type, enabled assets, existing holder agreements, and correspondent configuration. The server validates required coverage.',
    ),
  'allow_instant_ach?': type('boolean').describe(
    'Determines whether the account will be enabled for Instant ACH by the partner. Defaults to false if not provided.',
  ),
  'beneficiaries?': type(BeneficiarySchema)
    .array()
    .describe('IRA Account only. A user can submit max 6 beneficiaries.'),
  'cash_interest?': AccountCashInterestPostSchema,
  'contact?': ContactSchema,
  'disclosures?': DisclosuresSchema,
  'documents?': type(OwnerDocumentUploadRequestSchema).array(),
  'drip?': AccountDRIPRequestSchema,
  'enabled_assets?': type(EnabledAssetClassSchema)
    .array()
    .describe(
      'Will default to `us_equity`. Alpaca has the ability to update the default value upon request.',
    ),
  'entity_id?': type('string.uuid').describe(
    'UUID of an existing legal entity used as the holder of a donor-advised account. Required for donor-advised accounts.',
  ),
  'fpsl?': AccountFPSLPostSchema,
  'identity?': IdentitySchema,
  'investment_objective?': type(
    "'generate_income' | 'preserve_wealth' | 'market_speculation' | 'growth' | 'balance_preserve_wealth_with_growth'",
  ).describe(
    "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
  ),
  'investment_time_horizon?': type(
    "'less_than_1_year' | '1_to_2_years' | '3_to_5_years' | '6_to_10_years' | 'more_than_10_years'",
  ).describe(
    'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
  ),
  'liquidity_needs?': type(
    "'very_important' | 'important' | 'somewhat_important' | 'does_not_matter'",
  ).describe(
    "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
  ),
  'minor_identity?': CustodialAccountMinorIdentitySchema.describe(
    'Identity information for the minor. Required for custodial accounts.',
  ),
  'primary_account_holder_id?': type('string.uuid').describe(
    'UUID of an existing party to use as the primary account holder. Among the documented account types, existing holders are supported for trading and IRA accounts.\n\nWhen provided, omit inline holder fields such as `contact`, `identity`, `disclosures`, and `minor_identity`. The server validates the referenced party, account-type compatibility, eligibility, and required agreements.\n',
  ),
  'risk_tolerance?': type("'conservative' | 'moderate' | 'significant_risk'").describe(
    "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
  ),
  'trading_configurations?': AccountConfigurationsSchema,
  'trusted_contact?': TrustedContactSchema,
}).describe(
  'Fields accepted when creating an account. Requirements vary by account type, enabled assets, existing holder agreements, and correspondent configuration. The server enforces conditional requirements that are not represented statically in this schema.\n\nAccount-specific requirements:\n- Trading accounts require inline `identity` plus `contact`, or an existing holder through `primary_account_holder_id`. Individual US equity accounts created with inline identity also require `disclosures`.\n- Custodial accounts require `identity` and `minor_identity`. US equity accounts also require `disclosures`.\n- IRA accounts require `account_sub_type`, US equity, and either inline `identity` or an existing holder through `primary_account_holder_id`; they do not support crypto. IRA accounts created with inline identity also require `disclosures`.\n- Donor-advised accounts require `entity_id`.\n',
)

export type AccountCreationRequest = typeof AccountCreationRequestSchema.infer

export const AccountDocumentTypeSchema = type(
  "'account_application' | 'account_statement' | 'crypto_account_statement' | 'options_application' | 'tax_statement' | 'trade_confirmation_json' | 'trade_confirmation'",
).describe('The type of the account document\n')

export type AccountDocumentType = typeof AccountDocumentTypeSchema.infer

export const AccountDocumentSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  id: 'string.uuid',
  'name?': 'string',
  'sub_type?': type('string').describe(
    'The sub-type of the document. This is a free-form property.',
  ),
  type: AccountDocumentTypeSchema,
}).describe('A document associated with an account')

export type AccountDocument = typeof AccountDocumentSchema.infer

export const CustodialAccountTypeSchema = type("'UTMA' | 'UGMA'").describe(
  'Represents the type of custodial account based on the state where the beneficiary resides.\nThis value is returned only when the `country_of_tax_residence` is `USA`. For other countries, this property is not included in the response.\n\n**Possible Return Values**\n\n`UTMA` - Indicates that the custodial account is governed by the Uniform Transfers to Minors Act.\n`UGMA` - Indicates that the custodial account is governed by the Uniform Gifts to Minors Act.',
)

export type CustodialAccountType = typeof CustodialAccountTypeSchema.infer

export const KYCResultTypeSchema = type('string').describe(
  'A KYC reason identifier used as a property name in `KYCResultTypeSet`. The set is extensible, so integrations must tolerate and preserve unrecognized values.',
)

export type KYCResultType = typeof KYCResultTypeSchema.infer

export const KYCResultTypeSetSchema = type(type({ '[string]': type({}) }))
  .or('null')
  .describe(
    'A nullable set of KYC reason identifiers represented as property names with empty object values. See `KYCResults` for documented identifiers and interpretation guidance.',
  )

export type KYCResultTypeSet = typeof KYCResultTypeSetSchema.infer

export const KYCResultsSchema = type(
  type({
    'accept?': KYCResultTypeSetSchema,
    'additional_information?': type('string').describe('Used to display a custom message.'),
    'indeterminate?': KYCResultTypeSetSchema,
    'reject?': KYCResultTypeSetSchema,
    'summary?': type("'pass' | 'fail'").describe(
      'Either `pass` or `fail`. Used to indicate if KYC has completed and passed or not. This field is used for internal purposes only.',
    ),
  }),
)
  .or('null')
  .describe(
    "Holds information about the result of KYC.\n\n`accept`, `indeterminate`, and `reject` are nullable sets represented as objects. Each property name is a KYC reason identifier, and every property value is always an empty object (`{}`) carrying no nested data. For example:\n\n```json\n{\n  \"IDENTITY_VERIFICATION\": {},\n  \"WATCHLIST_HIT\": {}\n}\n```\n\nInterpret each reason together with its enclosing result category and `additional_information`.\n\nDocumented reason identifiers:\n- `IDENTITY_VERIFICATION`: A government-issued identity document is required to verify the account owner's identity.\n- `TAX_IDENTIFICATION`: A tax identification document is required to verify the account owner's tax identification number.\n- `ADDRESS_VERIFICATION`: Additional documentation, such as a government-issued ID or statement, may be required to verify the account owner's residential address.\n- `DATE_OF_BIRTH`: A government-issued identity document is required to verify the account owner's date of birth.\n- `SELFIE_VERIFICATION`: A live selfie of the account owner is required to verify identity.\n- `PEP`: The account owner disclosed politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP`: The account owner disclosed that an immediate family member is politically exposed, and additional information may be required.\n- `CONTROL_PERSON`: Additional company information may be required because the account owner disclosed a control position.\n- `AFFILIATED`: Additional firm information may be required because the account owner disclosed an affiliation with FINRA or an exchange.\n- `VISA_TYPE_OTHER`: The account owner's visa type and expiration date may be required because the submitted visa type was \"other.\"\n- `W8BEN_CORRECTION`: A new W-8BEN with corrected identifying information is required.\n- `COUNTRY_NOT_SUPPORTED`: The account owner's country of tax residence or legal residence is not supported for this account.\n- `WATCHLIST_HIT`: Watchlist screening returned a result that requires further review; no action is needed from the account owner unless separately requested.\n- `OTHER`: See `additional_information` for a custom message describing what is required from the account owner.\n- `OTHER_PARTNER`: See `additional_information` for a custom message intended for the Broker API partner.\n- `CITIZENSHIP_COUNTRY_NOT_SUPPORTED`: The account owner's country of citizenship is not supported for this account.\n- `DIFFERING_COUNTRY`: A submitted identity document was issued by a country different from the account owner's country of tax residence.\n- `WL_PEP_SCREENING`: Watchlist screening returned a result related to possible political exposure.\n- `WL_LEGAL_REGULATORY_WARNING`: Watchlist screening returned a legal or regulatory warning result.\n- `UNDER_MINIMUM_AGE`: The account owner does not meet the minimum age requirement for this account.\n- `PEP_FOREIGN`: The account owner disclosed foreign politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP_FOREIGN`: The account owner disclosed that an immediate family member has foreign politically exposed person status, and additional information may be required.\n- `DISCRETIONARY`: The account is designated for discretionary trading by a registered investment adviser and requires review.\n- `HIO`: Additional information and a declaration form may be required because the account owner disclosed being the head of an international organization.\n- `INTERNAL_CHECK`: A non-specific account-opening check contributed to the KYC outcome; no more specific reason is available.\n- `compromised_document`: The identity document check indicated that the document may be compromised.\n- `data_comparison`: Data extracted from the identity document did not pass comparison checks and requires review.\n- `image_integrity`: A document or selfie image did not pass image-integrity checks and requires review.\n\nThe set of reason identifiers is extensible, so integrations must tolerate and preserve unrecognized values.\n",
  )

export type KYCResults = typeof KYCResultsSchema.infer

export const AccountExtendedSchema = type({
  'account_name?': 'string',
  account_number: 'string | null',
  'account_sub_type?': AccountSubTypeSchema,
  account_type: AccountTypeSchema,
  'agreements?': type(AgreementSchema).array(),
  'allow_instant_ach?': type('boolean').describe(
    'Determines whether the account is enabled for Instant ACH by the partner.',
  ),
  'beneficiaries?': type(BeneficiarySchema).array(),
  'cash_interest?': AccountCashInterestResponseSchema,
  'contact?': ContactSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'crypto_status?': AccountStatusSchema,
  currency: CurrencySchema,
  'custodial_account_type?': CustodialAccountTypeSchema,
  'disclosures?': DisclosuresSchema,
  'documents?': type(OwnerDocumentSchema)
    .array()
    .describe('The documents associated with the primary owner of the account'),
  'drip?': AccountDRIPResponseSchema,
  'enabled_assets?': type(EnabledAssetClassSchema).array(),
  'fpsl?': AccountFPSLResponseSchema,
  id: 'string.uuid',
  'identity?': IdentitySchema,
  'instant_ach_blocked?': type('boolean').describe(
    'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
  ),
  'investment_objective?': type(
    "'generate_income' | 'preserve_wealth' | 'market_speculation' | 'growth' | 'balance_preserve_wealth_with_growth'",
  ).describe(
    "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
  ),
  'investment_time_horizon?': type(
    "'less_than_1_year' | '1_to_2_years' | '3_to_5_years' | '6_to_10_years' | 'more_than_10_years'",
  ).describe(
    'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
  ),
  'kyc_results?': KYCResultsSchema,
  last_equity: 'string',
  'liquidity_needs?': type(
    "'very_important' | 'important' | 'somewhat_important' | 'does_not_matter'",
  ).describe(
    "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
  ),
  'minor_identity?': CustodialAccountMinorIdentitySchema,
  'primary_account_holder_id?': type('string.uuid | null').describe(
    "UUID of the account's primary holder when available; otherwise `null`.",
  ),
  'risk_tolerance?': type("'conservative' | 'moderate' | 'significant_risk'").describe(
    "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
  ),
  status: AccountStatusSchema,
  'trading_configurations?': AccountConfigurationsSchema,
  'trusted_contact?': TrustedContactSchema,
  'usd?': type({ 'last_equity?': 'string' }).describe(
    'values in USD. This is returned for LCT (non-USD) accounts only.',
  ),
}).describe(
  'Represents an account with all data available. If your api response is missing some of these fields, there is a good chance you are using a route that returns `Account` instances instead of these.',
)

export type AccountExtended = typeof AccountExtendedSchema.infer

export const AccountFPSLEventSchema = type({
  'US?': type({
    'status_from?': type('string').describe(
      'The FPSL program status of the account before the change',
    ),
    'status_to?': type('string').describe(
      'The FPSL program status of the account after the change',
    ),
    'tier_from?': type('string').describe('The tier id before the change'),
    'tier_to?': type('string').describe('The tier id after the change'),
  }),
}).describe(
  "This property is included when the account's FPSL information had changed due to an enrollment, tier change, or unenrollment.\nThe from and to status or tier id will be included in the event, depending on the change.\n",
)

export type AccountFPSLEvent = typeof AccountFPSLEventSchema.infer

export const AccountFPSLPatchSchema = type({ 'US?': AccountFPSLItemSchema }).describe(
  "The account's Fully Paid Securities Lending (FPSL) configuration.\nUse this property to change the account's configuration for the FPSL program.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nTo change the tier, specify the new tier_id. The status should not be specified on tier changes.\nTo unenroll, set the status to INACTIVE.\nTo re-enroll the account, set the status to ACTIVE. You can also specify the tier_id in case you want to change it.\nCurrently only US market is supported.\n",
)

export type AccountFPSLPatch = typeof AccountFPSLPatchSchema.infer

export const AccountLimitSchema = type({
  account_no: 'string',
  amount_available: 'string',
  amount_in_use: 'string',
  amount_limit: 'string',
})

export type AccountLimit = typeof AccountLimitSchema.infer

export const RestrictToLiquidationReasonsSchema = type({
  'ach_return?': type('boolean').describe('Set when an incoming ACH transfer gets rejected'),
  'position_to_equity_ratio?': type('boolean').describe(
    'Set when the position to equity ration exceeds the maximum limit',
  ),
  'unspecified?': type('boolean').describe('Default value for unknown reason'),
}).describe('Reasons why the liquidation only flag was set')

export type RestrictToLiquidationReasons = typeof RestrictToLiquidationReasonsSchema.infer

export const AdminConfigurationsEventSchema = type({
  'acct_daily_transfer_limit?': type({
    'from?': type('string').describe('Old value of the daily transfer limit'),
    'to?': type('string').describe('New value of the daily transfer limit'),
  }).describe('The correspondent level daily transfer limit override was changed'),
  'allow_instant_ach?': type('boolean').describe(
    'If true, the account is allowed to perform instant ACH',
  ),
  'disable_algodash_access?': type('boolean').describe(
    'If true, the account is allowed to access algo dash',
  ),
  'disable_api_key?': type('boolean').describe("If true, the account's API key will be disabled"),
  'disable_crypto?': type('boolean').describe(
    'If true, the account is not allowed to trade cryptos',
  ),
  'disable_day_trading?': type('boolean').describe(
    'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
  ),
  'disable_fractional?': type('boolean').describe(
    'If true, the account cannot create orders for fractional share positions',
  ),
  'disable_shorting?': type('boolean').describe(
    'If true the account is not allowed to create short position orders',
  ),
  'incoming_transfers_blocked?': type('boolean').describe(
    'If true, incoming transfers to this account are rejected',
  ),
  'max_margin_multiplier?': type({
    'from?': type('string').describe('Old value of margin multiplier'),
    'to?': type('string').describe('New value of margin multiplier'),
  }).describe('Max margin multiplier was changed by admin to this value'),
  'max_options_trading_level?': type({
    'from?': type('string').describe('Old value of max options trading level'),
    'to?': type('string').describe('New value of max options trading level'),
  }).describe(
    'Max options trading level was changed by admin to this value. It can be 0, 1, 2, or 3.',
  ),
  'outgoing_transfers_blocked?': type('boolean').describe(
    'If true, outgoing transfers from this account are rejected',
  ),
  'restrict_to_liquidation_reasons?': RestrictToLiquidationReasonsSchema,
}).describe(
  'Represents a change to admin configurations, as broadcast over the **events** streaming API. Only fields whose value changed are included; unrelated update events will not include a flag that did not change.\n\nDepending on the type of the Admin Configuration, the sent event will behave differently. For bool flags we are only sending the new value.\n\nFor example, the following payload means that the disable_shorting flag was set to true:\n\n```\n{\n  "disable_shorting": true\n}\n```\n\nFor other data types, we are embedding the old and new values into the payload. For example changing the max_margin_multiplier from 4 to 1 will yield this payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": 4,\n    "to": 1\n  }\n}\n```\n\nIntroducing an override value from the default will yield a null value as `from`. For example restricting the max_margin_multiplier to 1 from default will yield the following payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": null,\n    "to": 1\n  }\n}\n```',
)

export type AdminConfigurationsEvent = typeof AdminConfigurationsEventSchema.infer

export const OptionsApprovalEventSchema = type({
  'approved_level_from?': type('number.integer').describe(
    'The approved options level before the change',
  ),
  'approved_level_to?': type('number.integer').describe(
    'The approved options level after the change',
  ),
}).describe("This property is included when the account's approved options level changes.\n")

export type OptionsApprovalEvent = typeof OptionsApprovalEventSchema.infer

export const AccountStatusEventSchema = type({
  'account_blocked?': type('boolean').describe(
    'If true the account was blocked, if false, the account got unblocked',
  ),
  account_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The unique identifier of the account that was changed'),
  'account_number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The account number of the account that was changed'),
  'admin_configurations?': AdminConfigurationsEventSchema,
  at: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('timestamp of event'),
  'cash_interest?': AccountCashInterestEventSchema,
  'crypto_status_from?': type('string').describe('account crypto_status changed from'),
  'crypto_status_to?': type('string').describe('account crypto_status changed to'),
  'event_id?': type('number.integer').describe(
    'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
  ),
  event_ulid: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'lexically sortable, monotonically increasing character array',
  ),
  'fpsl?': AccountFPSLEventSchema,
  'kyc_results?': KYCResultsSchema,
  'options?': OptionsApprovalEventSchema,
  'reason?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'status_from?': type('string').describe('The account status before the change'),
  'status_to?': type('string').describe('The account status after the change'),
  'trading_blocked?': type('boolean').describe(
    'If true the account cannot trade going forward, if false, the ban has been lifted',
  ),
}).describe(
  'Represents a change to certain account properties, sent over the events streaming API.\n',
)

export type AccountStatusEvent = typeof AccountStatusEventSchema.infer

export const USDAccountTradingLimitSchema = type({
  'available?': type('string').describe(
    'The remaining net buying limit that can be used for trading.',
  ),
  'daily_net_limit?': type('string').describe(
    'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
  ),
  'held?': type('string').describe('The limit that is currently being held for open orders'),
  'used?': type('string').describe(
    'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
  ),
})

export type USDAccountTradingLimit = typeof USDAccountTradingLimitSchema.infer

export const AccountTradingLimitSchema = type({
  'available?': type('string').describe(
    'The remaining net buying limit that can be used for trading.',
  ),
  'daily_net_limit?': type('string').describe(
    'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
  ),
  'held?': type('string').describe('The limit that is currently being held for open orders'),
  'swap_rate?': type('string').describe(
    'The swap rate is applicable for Local Currency Trading (LCT) accounts',
  ),
  'usd?': USDAccountTradingLimitSchema,
  'used?': type('string').describe(
    'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
  ),
})

export type AccountTradingLimit = typeof AccountTradingLimitSchema.infer

export const AccountUpdateRequestSchema = type({
  'agreements?': type(AgreementSchema)
    .array()
    .describe(
      'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
    ),
  'allow_instant_ach?': type('boolean').describe(
    'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
  ),
  'beneficiaries?': type(BeneficiarySchema).array(),
  'cash_interest?': AccountCashInterestPatchSchema,
  'contact?': ContactSchema,
  'disclosures?': DisclosuresSchema,
  'drip?': AccountDRIPRequestSchema,
  'enabled_assets?': type(EnabledAssetClassSchema)
    .array()
    .describe(
      'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
    ),
  'fpsl?': AccountFPSLPatchSchema,
  'identity?': IdentitySchema,
  'primary_account_holder_id?': type('string.uuid').describe(
    'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
  ),
  'trusted_contact?': TrustedContactSchema,
})

export type AccountUpdateRequest = typeof AccountUpdateRequestSchema.infer

export const ActivityTypeSchema = type
  .enumerated(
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
  )
  .describe(
    'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits `ECJL`, crypto-deposit `JNLC`, and `SWP`.\n\n`TRANS` and `MISC` are filter aliases. They are not returned as `activity_type`.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type `FILL`.\n\n- **FILL**\n  Order Fills (Partial/Full)\n- **ACATC**\n  ACATS IN/OUT (Cash)\n- **ACATS**\n  ACATS IN/OUT (Securities)\n- **ALLOC**\n  Allocation\n- **CFEE**\n  Crypto fee\n- **CGD**\n  Capital Gains Distribution\n- **CIL**\n  Cash in Lieu of Stock\n- **CORR**\n  Correction\n- **CSD**\n  Cash deposit (+), including returned withdrawals\n- **CSR**\n  Cash receipt (-)\n- **CSW**\n  Cash withdrawal (-), including returned deposits\n- **DIV**\n  Dividend\n- **DIVCGL**\n  Dividend (Capital Gains Long Term)\n- **DIVCGS**\n  Dividend (Capital Gains Short Term)\n- **DIVFEE**\n  Dividend fee\n- **DIVFT**\n  Dividend adjusted (Foreign Tax Withheld)\n- **DIVNRA**\n  Dividend Adjusted (NRA Withheld)\n- **DIVROC**\n  Dividend Return of Capital\n- **DIVTW**\n  Dividend adjusted (Tefra Withheld)\n- **DIVTXEX**\n  Dividend (Tax Exempt)\n- **DIVWH**\n  Dividend withholding\n- **DTCS**\n  DTC security settlement\n- **DVF**\n  DVP flip\n- **ECEXP**\n  Event contract expiration\n- **EXTRD**\n  External trade\n- **FEE**\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n- **FIMAT**\n  Fixed income maturity\n- **FXCNV**\n  FX conversion\n- **FXTRD**\n  FX trade\n- **INT**\n  Interest (Credit/Margin)\n- **INTNRA**\n  Interest adjusted (NRA Withheld)\n- **INTTW**\n  Interest adjusted (Tefra Withheld)\n- **INVPNL**\n  Inventory profit and loss\n- **JNL**\n  Journal entry\n- **JNLC**\n  Journal Entry (Cash)\n- **JNLS**\n  Journal Entry (Stock)\n- **MA**\n  Merger/Acquisition\n- **MEM**\n  Memopost\n- **NC**\n  Name change\n- **OPASN**\n   Option Assignment\n- **OPCA**\n  Option Corporate Action\n- **OPCSH**\n   Option cash deliverable for non-standard contracts\n- **OPEXC**\n  Option Exercise\n- **OPEXP**\n  Option Expiration\n- **OPTRD**\n  Option Trade\n- **PTC**\n  Pass Thru Change\n- **PTR**\n  Pass Thru Rebate\n- **REO**\n  Reorganization\n- **REORG**\n  Worthless removal CA\n- **SC**\n  Symbol change\n- **SEG**\n  Segregation\n- **SPIN**\n  Stock Spinoff\n- **SPLIT**\n  Stock Split\n- **SSO**\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n- **SSP**\n  Former stock split code. Current splits use `SPLIT`.\n- **SUB**\n  Subscription\n- **VOF**\n  Voluntary Offering (tender, warrant, rights, or exchange offers)\n- **WH**\n  Withholding\n- **FOPT**\n  Free of Payment Transfers\n- **OCT**\n  On Chain Transactions (blockchain deposits/withdrawals)',
  )

export type ActivityType = typeof ActivityTypeSchema.infer

export const OrderStatusSchema = type(
  "'new' | 'partially_filled' | 'filled' | 'done_for_day' | 'canceled' | 'expired' | 'replaced' | 'pending_cancel' | 'pending_replace' | 'accepted' | 'pending_new' | 'accepted_for_bidding' | 'stopped' | 'rejected' | 'suspended' | 'calculated'",
)

export type OrderStatus = typeof OrderStatusSchema.infer

export const TradeActivitySideSchema = type("'buy' | 'sell' | 'sell_short'").describe(
  'Side of the fill on a trade activity. Includes `sell_short` when the fill short-sells. Distinct from `OrderSide`, which is only `buy` / `sell` for order requests and responses.',
)

export type TradeActivitySide = typeof TradeActivitySideSchema.infer

export const TradeActivitySchema = type({
  'cum_qty?': type('string').describe(
    'Valid only for trading activity types. Null for non-trading activities.',
  ),
  'leaves_qty?': type('string').describe(
    'Valid only for trading activity types. Null for non-trading activities.',
  ),
  'order_id?': type('string.uuid').describe(
    'Valid only for trading activity types. Null for non-trading activities.',
  ),
  'order_status?': OrderStatusSchema,
  'price?': type('string').describe(
    'Valid only for trading activity types. Null for non-trading activities.',
  ),
  'qty?': type('string').describe(
    'Valid only for trading activity types. Null for non-trading activities.',
  ),
  'side?': TradeActivitySideSchema,
  'symbol?': type('string').describe(
    'Valid only for trading activity types. Null for non-trading activities.',
  ),
  'transaction_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Valid only for trading activity types. Null for non-trading activities.'),
  'type?': type("'fill' | 'partial_fill'").describe(
    'Valid only for trading activity types. Null for non-trading activities.',
  ),
})

export type TradeActivity = typeof TradeActivitySchema.infer

export const ActivitySubTypeSchema = type('string').describe(
  'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types:\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (one cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
)

export type ActivitySubType = typeof ActivitySubTypeSchema.infer

export const NonTradeActivitySchema = type({
  'activity_sub_type?': ActivitySubTypeSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Valid only for non-trading activity types. Null for trading activities.'),
  'currency?': type('string').describe('Currency denomination of the activity. USD by default.'),
  'cusip?': type('string').describe(
    'Valid only for non-trading activity types. Null for trading activities.',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Valid only for non-trading activity types. Null for trading activities.'),
  'description?': type('string').describe(
    'Valid only for non-trading activity types. Null for trading activities.',
  ),
  'group_id?': type('string.uuid').describe(
    'ID used to link activities who share a sibling relationship',
  ),
  'net_amount?': type('string').describe(
    'Valid only for non-trading activity types. Null for trading activities.',
  ),
  'per_share_amount?': type('string').describe(
    'Valid only for non-trading activity types. Null for trading activities.',
  ),
  'qty?': type('string').describe(
    'Valid only for non-trading activity types. Null for trading activities.',
  ),
  'status?': type("'executed' | 'correct' | 'canceled'").describe(
    'Valid only for non-trading activity types. Null for trading activities.',
  ),
  'symbol?': type('string').describe(
    'Valid only for non-trading activity types. Null for trading activities.',
  ),
  'transfer_id?': type('string.uuid').describe(
    'The transfer ID of the associated deposit or withdrawal. Populated for `OCT` (On Chain Transactions) activities.',
  ),
})

export type NonTradeActivity = typeof NonTradeActivitySchema.infer

export const ActivitySchema = type(
  type({ 'account_id?': 'string.uuid', 'activity_type?': ActivityTypeSchema, 'id?': 'string' }),
)
  .and(type(TradeActivitySchema).or(NonTradeActivitySchema))
  .describe('Base for activity types')

export type Activity = typeof ActivitySchema.infer

export const ActivityEventV2AssetSchema = type({
  'cusip?': type('string').describe(
    'CUSIP. Only present for US assets when permitted by licensing.',
  ),
  'id?': type('string.uuid').describe(
    'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
  ),
  'isin?': type('string').describe(
    'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
  ),
  'symbol?': type('string').describe('Symbol. For options, the contract symbol.'),
}).describe(
  'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
)

export type ActivityEventV2Asset = typeof ActivityEventV2AssetSchema.infer

export const ActivityEventV2CommonFieldsSchema = type({
  account_id: type('string.uuid').describe('Account UUID'),
  'activity_subtype?': type('string').describe('Sub category for activity type, if any'),
  activity_type: type('string').describe(
    'The type of the activity, which can be trade or any of the non trade activities',
  ),
  'asset?': ActivityEventV2AssetSchema,
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timestamp of event'),
  currency: type('string').describe('Currency code in ISO format'),
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'Lexically sortable, monotonically increasing character string',
  ),
  executed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Execution time for the activity event'),
  'net_amount?': type('string').describe(
    'The net amount of money (positive or negative) associated with the activity',
  ),
  'previous_id?': type('string.uuid').describe(
    'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
  ),
  'price?': type('string').describe('The price of the security involved with the activity'),
  'qty?': type('string').describe('The quantity of the security involved with the activity'),
  ref_id: type('string.uuid').describe(
    'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
  ),
  settle_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Date when the activity settled'),
  status: type('string').describe('Status of the activity'),
  'swap_fee_bps?': type('string').describe(
    'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
  ),
  'swap_rate?': type('string').describe(
    'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
  ),
}).describe('Represents the common fields for all Activity V2 Events')

export type ActivityEventV2CommonFields = typeof ActivityEventV2CommonFieldsSchema.infer

export const ActivityV2DetailTRDSchema = type({
  asset_id: type('string.uuid').describe(
    'Asset ID (For options this represents the option contract ID)',
  ),
  'client_order_id?': type('string').describe('Order ID provided by the customer'),
  'commission?': type('string').describe('Commission to collect from the account holder'),
  cum_qty: type('string').describe('Total filled quantity on the order'),
  'cusip?': type('string').describe('CUSIP of the security involved with the activity'),
  execution_type: type("'fill' | 'partial_fill' | 'trade_correct' | 'trade_bust'").describe(
    'The execution type',
  ),
  leaves_qty: type('string').describe(
    'Unfilled quantity on the order, when order is filled value could be 0',
  ),
  order_id: type('string.uuid').describe('Order ID generated by Alpaca'),
  order_status: type('string').describe('Identifies the current status of the order'),
  'settlement_currency?': type('string').describe(
    'Settlement currency of the order. Omitted when the order has none.',
  ),
  side: type("'buy' | 'sell'").describe('Represents what side of the transaction an order was on'),
  symbol: type('string').describe('The symbol of the security involved with the activity'),
}).describe('Activity details for a fill or partial_fill event')

export type ActivityV2DetailTRD = typeof ActivityV2DetailTRDSchema.infer

export const CommonCaActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  type({
    'ca_id?': type('string.uuid').describe('The unique identifier for this corporate action'),
    position_date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    )
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The position_date for this corporate action'),
    'reorg_id?': type('string').describe(
      'The reorg identifier, if present in the source corporate action definition',
    ),
  }),
)

export type CommonCaActivityV2 = typeof CommonCaActivityV2Schema.infer

export const DIVSPDActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(
    type({
      cash_payout: type('string').describe('Total cash amount paid'),
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      'due_bill_off_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When due bills stop applying for this event'),
      'due_bill_on_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When due bills begin to apply for this event'),
      entitled_qty: type('string').describe('Quantity of shares entitled to receive cash in lieu'),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      foreign: type("'true' | 'false'").describe(
        'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      ),
      'isin?': type('string').describe('The ISIN of the security involved with the activity'),
      'payable_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payable_date for this corporate action'),
      rate: type('string').describe('Cash payout per share'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      special: type("'true' | 'false'").describe(
        'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      ),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Substitute payment in lieu of dividend')

export type DIVSPDActivityV2 = typeof DIVSPDActivityV2Schema.infer

export const CommonCDIVActivityV2Schema = type({
  cusip: type('string').describe('The CUSIP of the security involved with the activity'),
  'due_bill_off_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When due bills stop applying for this event'),
  'due_bill_on_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When due bills begin to apply for this event'),
  'ex_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ex_date for this corporate action'),
  foreign: type("'true' | 'false'").describe(
    'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
  ),
  'isin?': type('string').describe('The ISIN of the security involved with the activity'),
  'payable_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable_date for this corporate action'),
  rate: type('string').describe('Dividend rate per share'),
  'record_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The record_date for this corporate action'),
  special: type("'true' | 'false'").describe(
    'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
  ),
  symbol: type('string').describe('The symbol of the security involved with the activity'),
})

export type CommonCDIVActivityV2 = typeof CommonCDIVActivityV2Schema.infer

export const CDIVActivityV2Schema = type(
  type(CommonCaActivityV2Schema).and(CommonCDIVActivityV2Schema),
)
  .and(
    type({
      cash_payout: type('string').describe('Total cash amount paid'),
      entitled_qty: type('string').describe(
        'Quantity of shares entitled to receive the dividend or return of capital',
      ),
    }),
  )
  .describe('Cash-dividend related details. Used for both Cash Dividend and Return of Capital.')

export type CDIVActivityV2 = typeof CDIVActivityV2Schema.infer

export const CommonSDIVActivityV2Schema = type({
  cusip: type('string').describe('The CUSIP of the security involved with the activity'),
  'ex_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ex_date for this corporate action'),
  'isin?': type('string').describe('The ISIN of the security involved with the activity'),
  'payable_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable_date for this corporate action'),
  rate: type('string').describe('Dividend rate per share'),
  'record_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The record_date for this corporate action'),
  symbol: type('string').describe('The symbol of the security involved with the activity'),
})

export type CommonSDIVActivityV2 = typeof CommonSDIVActivityV2Schema.infer

export const SDIVActivityV2Schema = type(
  type(CommonCaActivityV2Schema).and(CommonSDIVActivityV2Schema),
)
  .and(
    type({
      entitled_qty: type('string').describe('Quantity of shares entitled to receive the dividend'),
      new_qty: type('string').describe('The total number of shares after the dividend'),
      paid_qty: type('string').describe('The paid quantity'),
    }),
  )
  .describe('Stock dividend')

export type SDIVActivityV2 = typeof SDIVActivityV2Schema.infer

export const CGDActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(
    type({
      cash_payout: type('string').describe('Cash amount paid for this leg'),
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      entitled_qty: type('string').describe(
        'Quantity of shares entitled to receive the capital gains distribution',
      ),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'isin?': type('string').describe('The ISIN of the security involved with the activity'),
      'long_term_rate?': type('string').describe(
        'Long-term capital gains distribution rate per share, when applicable',
      ),
      'payable_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payable_date for this corporate action'),
      rate: type('string').describe('Distribution rate per share for this leg (LTCG or STCG)'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      'short_term_rate?': type('string').describe(
        'Short-term capital gains distribution rate per share, when applicable',
      ),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe(
    "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
  )

export type CGDActivityV2 = typeof CGDActivityV2Schema.infer

export const CommonSplitActivityV2Schema = type({
  new_cusip: type('string').describe('CUSIP of the new security after the split'),
  'new_isin?': type('string').describe('ISIN of the new security after the split'),
  new_rate: type('string').describe('Ratio of new shares received'),
  old_cusip: type('string').describe('CUSIP of the old security before the split'),
  'old_isin?': type('string').describe('ISIN of the old security before the split'),
  old_rate: type('string').describe('Ratio of old shares exchanged'),
  'payable_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable_date for this corporate action'),
})

export type CommonSplitActivityV2 = typeof CommonSplitActivityV2Schema.infer

export const CommonSplitStockActivityV2Schema = type(
  type(CommonCaActivityV2Schema).and(CommonSplitActivityV2Schema),
).and(
  type({
    new_qty: type('string').describe('The new quantity after the split'),
    old_qty: type('string').describe('The old quantity before the split'),
  }),
)

export type CommonSplitStockActivityV2 = typeof CommonSplitStockActivityV2Schema.infer

export const ForwardSplitActivityV2Schema = type(CommonSplitStockActivityV2Schema)
  .and(
    type({
      'due_bill_redemption_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When due bills related to the split are redeemed'),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      symbol: type('string').describe('The symbol of the security being split'),
    }),
  )
  .describe('Forward stock split')

export type ForwardSplitActivityV2 = typeof ForwardSplitActivityV2Schema.infer

export const ReverseSplitActivityV2Schema = type(CommonSplitStockActivityV2Schema)
  .and(
    type({
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'new_symbol?': type('string').describe('Symbol of the new security after the split'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Reverse stock split')

export type ReverseSplitActivityV2 = typeof ReverseSplitActivityV2Schema.infer

export const UnitSplitActivityV2Schema = type(CommonSplitStockActivityV2Schema)
  .and(
    type({
      alternate_cusip: type('string').describe('CUSIP for the alternate security after the split'),
      'alternate_isin?': type('string').describe('ISIN for the alternate security after the split'),
      alternate_qty: type('string').describe('Quantity of alternate shares received'),
      alternate_rate: type('string').describe('Ratio of alternate shares received'),
      alternate_symbol: type('string').describe(
        'Symbol for the alternate security after the split',
      ),
      effective_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When the unit split becomes effective'),
      new_symbol: type('string').describe('Symbol of the new security after the split'),
      old_symbol: type('string').describe('Symbol of the old security before the split'),
    }),
  )
  .describe('Unit split')

export type UnitSplitActivityV2 = typeof UnitSplitActivityV2Schema.infer

export const CommonSpinoffActivityV2Schema = type({
  'due_bill_redemption_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When due bills related to the spinoff are redeemed'),
  'ex_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The ex_date for this corporate action'),
  new_cusip: type('string').describe('CUSIP of the new security'),
  'new_isin?': type('string').describe('ISIN of the new security'),
  new_price: type('string').describe('Market price of new shares after the spinoff'),
  new_rate: type('string').describe('Ratio of new shares received'),
  new_symbol: type('string').describe('Symbol of the new security'),
  'payable_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable_date for this corporate action'),
  'record_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The record_date for this corporate action'),
  source_cusip: type('string').describe('CUSIP of the parent security'),
  'source_isin?': type('string').describe('ISIN of the parent security'),
  source_price: type('string').describe('Market price of parent shares before the spinoff'),
  source_rate: type('string').describe('Ratio of parent shares'),
  source_symbol: type('string').describe('Symbol of the parent security'),
})

export type CommonSpinoffActivityV2 = typeof CommonSpinoffActivityV2Schema.infer

export const SpinoffActivityV2Schema = type(
  type(CommonCaActivityV2Schema).and(CommonSpinoffActivityV2Schema),
)
  .and(
    type({
      new_qty: type('string').describe('The new quantity'),
      source_qty: type('string').describe('The source quantity'),
    }),
  )
  .describe('Spinoff')

export type SpinoffActivityV2 = typeof SpinoffActivityV2Schema.infer

export const CommonMAActivityV2Schema = type({
  acquiree_cusip: type('string').describe('CUSIP of the acquiree'),
  'acquiree_isin?': type('string').describe('ISIN of the acquiree'),
  'acquiree_rate?': type('string').describe('Rate of the acquiree'),
  acquiree_symbol: type('string').describe('Symbol of the acquiree'),
  'acquirer_cusip?': type('string').describe('CUSIP of the acquirer'),
  'acquirer_isin?': type('string').describe('ISIN of the acquirer'),
  'acquirer_rate?': type('string').describe('Rate of the acquirer'),
  'acquirer_symbol?': type('string').describe('Symbol of the acquirer'),
  effective_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('When the merger/acquisition becomes effective'),
  payable_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The payable date'),
})

export type CommonMAActivityV2 = typeof CommonMAActivityV2Schema.infer

export const MAActivityV2Schema = type(type(CommonCaActivityV2Schema).and(CommonMAActivityV2Schema))
  .and(
    type({
      acquiree_qty: type('string').describe('Quantity of the acquiree'),
      'acquirer_qty?': type('string').describe('Quantity of the acquirer'),
      'cash_payout?': type('string').describe('The cash payout'),
      'cash_rate?': type('string').describe('The cash rate'),
    }),
  )
  .describe('Merger and acquisition')

export type MAActivityV2 = typeof MAActivityV2Schema.infer

export const CommonNCActivityV2Schema = type({
  new_cusip: type('string').describe('New CUSIP for the name change'),
  new_symbol: type('string').describe('New symbol for the name change'),
  old_cusip: type('string').describe('Old CUSIP for the name change'),
  old_symbol: type('string').describe('Old symbol for the name change'),
})

export type CommonNCActivityV2 = typeof CommonNCActivityV2Schema.infer

export const NCActivityV2Schema = type(type(CommonCaActivityV2Schema).and(CommonNCActivityV2Schema))
  .and(type({ position_qty: type('string').describe('The position quantity') }))
  .describe('Name change')

export type NCActivityV2 = typeof NCActivityV2Schema.infer

export const FixedIncomeRedemptionActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      ca_id: type('string').describe('The unique identifier for this corporate action'),
      cash_payout: type('string').describe('The cash payout'),
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      payment_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payment date'),
      qty: type('string').describe('Quantity for the redemption'),
    }),
  )
  .describe('Redemption')

export type FixedIncomeRedemptionActivityV2 = typeof FixedIncomeRedemptionActivityV2Schema.infer

export const FixedIncomeInterestTypeSchema = type("'coupon' | 'accrued'").describe(
  'Distinguishes coupon payments from accrued interest on INT/FI activities.',
)

export type FixedIncomeInterestType = typeof FixedIncomeInterestTypeSchema.infer

export const CommonFixedIncomeInterestActivityV2Schema = type({
  'accrued_interest_rate?': type('string').describe(
    'Accrued interest rate (present for accrued-interest-on-call variants)',
  ),
  cash_payout: type('string').describe('The cash payout for this interest activity'),
  cusip: type('string').describe('The CUSIP of the security involved with the activity'),
  entitled_qty: type('string').describe('The entitled quantity (principal / face amount)'),
  interest_type: FixedIncomeInterestTypeSchema,
  'isin?': type('string').describe('The ISIN of the security involved with the activity'),
  'order_id?': type('string.uuid').describe(
    'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
  ),
  'parent_id?': type('string.uuid').describe(
    'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
  ),
  'payment_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The payment date'),
  'price?': type('string').describe('Call price used for accrued-interest-on-call variants'),
  'rate?': type('string').describe('Coupon rate amount (present for regular coupon payments)'),
  'record_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The record date'),
}).describe(
  'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
)

export type CommonFixedIncomeInterestActivityV2 =
  typeof CommonFixedIncomeInterestActivityV2Schema.infer

export const FixedIncomeInterestActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(CommonFixedIncomeInterestActivityV2Schema)
  .describe('Fixed income interest (INT/FI)')

export type FixedIncomeInterestActivityV2 = typeof FixedIncomeInterestActivityV2Schema.infer

export const CommonREOActivityV2Schema = type({
  'cash_payout?': type('string').describe('Cash payout amount'),
  'cash_rate?': type('string').describe('Cash rate per share'),
  'cusip?': type('string').describe('CUSIP received on this stock leg'),
  'effective_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Effective date of the reorganization'),
  'isin?': type('string').describe('ISIN received on this stock leg'),
  'new_rate?': type('string').describe('New ratio for this stock leg'),
  payable_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Payable date of the reorganization'),
  'qty?': type('string').describe('Quantity received on this stock leg'),
  'removed_qty?': type('string').describe('Positive quantity removed from the source position'),
  source_cusip: type('string').describe('CUSIP of the source security'),
  'source_isin?': type('string').describe('ISIN of the source security'),
  'source_qty?': type('string').describe('Source position quantity'),
  'source_rate?': type('string').describe('Source ratio for this stock leg'),
  source_symbol: type('string').describe('Symbol of the source security'),
  'symbol?': type('string').describe('Symbol received on this stock leg'),
}).describe(
  'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
)

export type CommonREOActivityV2 = typeof CommonREOActivityV2Schema.infer

export const REOActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(CommonREOActivityV2Schema)
  .describe('Reorganization (REO)')

export type REOActivityV2 = typeof REOActivityV2Schema.infer

export const RightsDistributionActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(
    type({
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'expiration_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The expiration date for the rights distribution'),
      new_cusip: type('string').describe('The new CUSIP'),
      new_qty: type('string').describe('The new quantity'),
      new_symbol: type('string').describe('The new symbol'),
      'payable_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payable_date for this corporate action'),
      rate: type('string').describe('The rate for the rights distribution'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      source_cusip: type('string').describe('The source CUSIP'),
      source_qty: type('string').describe('The source quantity'),
      source_symbol: type('string').describe('The source symbol'),
    }),
  )
  .describe('Rights distribution')

export type RightsDistributionActivityV2 = typeof RightsDistributionActivityV2Schema.infer

export const CommonVOFSubtypeActivityV2Schema = type({
  'new_cusip?': type('string').describe('CUSIP of the new security'),
  'new_symbol?': type('string').describe('Symbol of the new security'),
  source_cusip: type('string').describe('CUSIP of the parent security'),
  source_symbol: type('string').describe('Symbol of the parent security'),
})

export type CommonVOFSubtypeActivityV2 = typeof CommonVOFSubtypeActivityV2Schema.infer

export const RightsSubscriptionElectionActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  CommonVOFSubtypeActivityV2Schema,
)

export type RightsSubscriptionElectionActivityV2 =
  typeof RightsSubscriptionElectionActivityV2Schema.infer

export const TenderOfferActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  CommonVOFSubtypeActivityV2Schema,
)

export type TenderOfferActivityV2 = typeof TenderOfferActivityV2Schema.infer

export const ExchangeOfferActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  CommonVOFSubtypeActivityV2Schema,
)

export type ExchangeOfferActivityV2 = typeof ExchangeOfferActivityV2Schema.infer

export const WarrantExerciseElectionActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  CommonVOFSubtypeActivityV2Schema,
)

export type WarrantExerciseElectionActivityV2 = typeof WarrantExerciseElectionActivityV2Schema.infer

export const WRMActivityV2Schema = type(CommonCaActivityV2Schema)
  .and(
    type({
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      'isin?': type('string').describe('The ISIN of the security involved with the activity'),
      removed_qty: type('string').describe('The removed quantity'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Worthless Removal')

export type WRMActivityV2 = typeof WRMActivityV2Schema.infer

export const CommonOPCAActivityV2Schema = type(CommonCaActivityV2Schema).and(
  type({
    new_contract_symbol: type('string').describe('The new contract symbol'),
    'new_qty?': type('string').describe(
      "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
    ),
    old_contract_symbol: type('string').describe('The old contract symbol'),
    'old_qty?': type('string').describe(
      "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
    ),
    'qty?': type('string').describe(
      "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
    ),
  }),
)

export type CommonOPCAActivityV2 = typeof CommonOPCAActivityV2Schema.infer

export const OpcaCDIVActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonCDIVActivityV2Schema)
  .describe('Options corporate action of cash dividend or return of capital')

export type OpcaCDIVActivityV2 = typeof OpcaCDIVActivityV2Schema.infer

export const OpcaSDIVActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonSDIVActivityV2Schema)
  .describe('Options corporate action of stock dividend')

export type OpcaSDIVActivityV2 = typeof OpcaSDIVActivityV2Schema.infer

export const OpcaMAActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonMAActivityV2Schema)
  .describe('Options corporate action of Mergers & Acquisitions')

export type OpcaMAActivityV2 = typeof OpcaMAActivityV2Schema.infer

export const OpcaNCActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonNCActivityV2Schema)
  .describe('Options corporate action of name changes')

export type OpcaNCActivityV2 = typeof OpcaNCActivityV2Schema.infer

export const OpcaSPINActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(CommonSpinoffActivityV2Schema)
  .describe('Options corporate action of spin-offs')

export type OpcaSPINActivityV2 = typeof OpcaSPINActivityV2Schema.infer

export const OpcaFSPLITActivityV2Schema = type(
  type(CommonOPCAActivityV2Schema).and(CommonSplitActivityV2Schema),
)
  .and(
    type({
      'due_bill_redemption_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When due bills related to the split are redeemed'),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Options corporate action of forward-splits')

export type OpcaFSPLITActivityV2 = typeof OpcaFSPLITActivityV2Schema.infer

export const OpcaRSPLITActivityV2Schema = type(
  type(CommonOPCAActivityV2Schema).and(CommonSplitActivityV2Schema),
)
  .and(
    type({
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for this corporate action'),
      'new_symbol?': type('string').describe('Symbol of the new security after the split'),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for this corporate action'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Options corporate action of reverse-splits')

export type OpcaRSPLITActivityV2 = typeof OpcaRSPLITActivityV2Schema.infer

export const OpcaUSPLITActivityV2Schema = type(
  type(CommonOPCAActivityV2Schema).and(CommonSplitActivityV2Schema),
)
  .and(
    type({
      alternate_cusip: type('string').describe('CUSIP for the alternate security after the split'),
      alternate_rate: type('string').describe('Ratio of alternate shares received'),
      alternate_symbol: type('string').describe(
        'Symbol for the alternate security after the split',
      ),
      effective_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('When the unit split becomes effective'),
      new_symbol: type('string').describe('Symbol of the new security after the unit split'),
      old_symbol: type('string').describe(
        'The old symbol of the security involved with the activity',
      ),
    }),
  )
  .describe('Options corporate action of unit-splits')

export type OpcaUSPLITActivityV2 = typeof OpcaUSPLITActivityV2Schema.infer

export const OpcaCGDActivityV2Schema = type(CommonOPCAActivityV2Schema)
  .and(
    type({
      cusip: type('string').describe('The CUSIP of the underlying security'),
      'ex_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ex_date for the underlying capital gains distribution'),
      'isin?': type('string').describe('The ISIN of the underlying security, when applicable'),
      'long_term_rate?': type('string').describe(
        'Long-term capital gains distribution rate per share, when applicable',
      ),
      'payable_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The payable_date for the underlying capital gains distribution'),
      rate: type('string').describe(
        'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
      ),
      'record_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The record_date for the underlying capital gains distribution'),
      'short_term_rate?': type('string').describe(
        'Short-term capital gains distribution rate per share, when applicable',
      ),
      symbol: type('string').describe('The symbol of the underlying security'),
    }),
  )
  .describe(
    'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
  )

export type OpcaCGDActivityV2 = typeof OpcaCGDActivityV2Schema.infer

export const CommonOptionsActivityV2Schema = type(CommonNTAActivityV2Schema).and(
  type({
    'contract_symbol?': type('string').describe(
      'The contract symbol of the security involved with the activity',
    ),
    'cusip?': type('string').describe('The CUSIP of the security involved with the activity'),
    'symbol?': type('string').describe('The symbol of the security involved with the activity'),
    group_id: 'unknown',
  }).describe('Shared fields for option-related non-trade activity records.'),
)

export type CommonOptionsActivityV2 = typeof CommonOptionsActivityV2Schema.infer

export const OPASNActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Option assignment')

export type OPASNActivityV2 = typeof OPASNActivityV2Schema.infer

export const OPEXCActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Option exercise')

export type OPEXCActivityV2 = typeof OPEXCActivityV2Schema.infer

export const OPEXPActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Option expiry')

export type OPEXPActivityV2 = typeof OPEXPActivityV2Schema.infer

export const OPTRDActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Trading activity that is paired with the assignment/exercise')

export type OPTRDActivityV2 = typeof OPTRDActivityV2Schema.infer

export const OPCSHActivityV2Schema = type(CommonOptionsActivityV2Schema)
  .and(type({}))
  .describe('Option cash deliverable for non-standard contracts')

export type OPCSHActivityV2 = typeof OPCSHActivityV2Schema.infer

export const FOPTActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      contra: type('string').describe('Contra for the transfer'),
      external_id: type('string').describe('External ID of the transfer'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Free-of-payment (FOP) transfers')

export type FOPTActivityV2 = typeof FOPTActivityV2Schema.infer

export const DIVNRAActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      parent_id: type('string.uuid').describe('The ref_id of the parent dividend'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
      'tax_country?': type('string').describe(
        'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
      ),
      'tax_rate?': type('string').describe(
        'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
      ),
    }),
  )
  .describe('Dividend withholding for non resident aliens')

export type DIVNRAActivityV2 = typeof DIVNRAActivityV2Schema.infer

export const DIVWHActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      cusip: type('string').describe('The CUSIP of the security involved with the activity'),
      'isin?': type('string').describe('The ISIN of the security involved with the activity'),
      parent_id: type('string.uuid').describe('The ref_id of the parent dividend'),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Dividend tax withholding (e.g. foreign withholding on global securities)')

export type DIVWHActivityV2 = typeof DIVWHActivityV2Schema.infer

export const CommonJournalActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(type({ 'journal_id?': type('string.uuid').describe("The journal's ID") }))
  .describe('Shared fields for journal non-trade activity records.')

export type CommonJournalActivityV2 = typeof CommonJournalActivityV2Schema.infer

export const JNLSActivityV2Schema = type(CommonJournalActivityV2Schema)
  .and(
    type({
      'issuer?': type('string').describe(
        'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
      ),
      symbol: type('string').describe('The symbol of the security involved with the activity'),
    }),
  )
  .describe('Journal entry (stock)')

export type JNLSActivityV2 = typeof JNLSActivityV2Schema.infer

export const JNLCActivityV2Schema = type(CommonJournalActivityV2Schema)
  .and(type({}))
  .describe('Journal entry (cash)')

export type JNLCActivityV2 = typeof JNLCActivityV2Schema.infer

export const CSWActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(type({ 'bank_transaction_id?': type('string.uuid').describe("The bank transaction's ID") }))
  .describe('Cash withdrawal')

export type CSWActivityV2 = typeof CSWActivityV2Schema.infer

export const FEEActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      'execution_id?': type('string.uuid').describe(
        'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
      ),
      'order_id?': type('string.uuid').describe(
        'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
      ),
      'parent_id?': type('string.uuid').describe(
        "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
      ),
      'swap_rate?': type('string').describe(
        'Exchange rate on the fee. Sent when the fee has a non-zero rate.',
      ),
    }),
  )
  .describe('Fee')

export type FEEActivityV2 = typeof FEEActivityV2Schema.infer

export const MEMActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(type({ transfer_id: type('string.uuid').describe("The transfer's ID") }))
  .describe('Instant funding memopost')

export type MEMActivityV2 = typeof MEMActivityV2Schema.infer

export const OCTActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      symbol: type('string').describe(
        'The symbol of the asset involved with the on chain transaction',
      ),
      transfer_id: type('string.uuid').describe(
        'The transfer ID of the associated deposit or withdrawal',
      ),
    }),
  )
  .describe('On chain transaction (blockchain deposit/withdrawal)')

export type OCTActivityV2 = typeof OCTActivityV2Schema.infer

export const FXTRDActivityV2Schema = type(CommonNTAActivityV2Schema)
  .and(
    type({
      'order_id?': type('string.uuid').describe(
        'Order ID of the conversion, when the activity has one.',
      ),
      'swap_rate?': type('string').describe(
        'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
      ),
    }),
  )
  .describe('Currency conversion.')

export type FXTRDActivityV2 = typeof FXTRDActivityV2Schema.infer

export const ActivityV2DetailNTASchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type(
                                                                                    type(
                                                                                      type(
                                                                                        DIVSPDActivityV2Schema,
                                                                                      ).or(
                                                                                        CDIVActivityV2Schema,
                                                                                      ),
                                                                                    ).or(
                                                                                      SDIVActivityV2Schema,
                                                                                    ),
                                                                                  ).or(
                                                                                    CGDActivityV2Schema,
                                                                                  ),
                                                                                ).or(
                                                                                  ForwardSplitActivityV2Schema,
                                                                                ),
                                                                              ).or(
                                                                                ReverseSplitActivityV2Schema,
                                                                              ),
                                                                            ).or(
                                                                              UnitSplitActivityV2Schema,
                                                                            ),
                                                                          ).or(
                                                                            SpinoffActivityV2Schema,
                                                                          ),
                                                                        ).or(MAActivityV2Schema),
                                                                      ).or(NCActivityV2Schema),
                                                                    ).or(
                                                                      FixedIncomeRedemptionActivityV2Schema,
                                                                    ),
                                                                  ).or(
                                                                    FixedIncomeInterestActivityV2Schema,
                                                                  ),
                                                                ).or(REOActivityV2Schema),
                                                              ).or(
                                                                RightsDistributionActivityV2Schema,
                                                              ),
                                                            ).or(
                                                              RightsSubscriptionElectionActivityV2Schema,
                                                            ),
                                                          ).or(TenderOfferActivityV2Schema),
                                                        ).or(ExchangeOfferActivityV2Schema),
                                                      ).or(WarrantExerciseElectionActivityV2Schema),
                                                    ).or(WRMActivityV2Schema),
                                                  ).or(OpcaCDIVActivityV2Schema),
                                                ).or(OpcaSDIVActivityV2Schema),
                                              ).or(OpcaMAActivityV2Schema),
                                            ).or(OpcaNCActivityV2Schema),
                                          ).or(OpcaSPINActivityV2Schema),
                                        ).or(OpcaFSPLITActivityV2Schema),
                                      ).or(OpcaRSPLITActivityV2Schema),
                                    ).or(OpcaUSPLITActivityV2Schema),
                                  ).or(OpcaCGDActivityV2Schema),
                                ).or(OPASNActivityV2Schema),
                              ).or(OPEXCActivityV2Schema),
                            ).or(OPEXPActivityV2Schema),
                          ).or(OPTRDActivityV2Schema),
                        ).or(OPCSHActivityV2Schema),
                      ).or(AcatsActivityV2Schema),
                    ).or(AcatcActivityV2Schema),
                  ).or(FOPTActivityV2Schema),
                ).or(DIVNRAActivityV2Schema),
              ).or(DIVWHActivityV2Schema),
            ).or(JNLSActivityV2Schema),
          ).or(JNLCActivityV2Schema),
        ).or(CSWActivityV2Schema),
      ).or(FEEActivityV2Schema),
    ).or(MEMActivityV2Schema),
  ).or(OCTActivityV2Schema),
).or(FXTRDActivityV2Schema)

export type ActivityV2DetailNTA = typeof ActivityV2DetailNTASchema.infer

export const ActivityEventV2Schema = type(ActivityEventV2CommonFieldsSchema)
  .and(type({ details: type(ActivityV2DetailTRDSchema).or(ActivityV2DetailNTASchema) }))
  .describe('Represents an account activity, sent over the Event Streaming API.')

export type ActivityEventV2 = typeof ActivityEventV2Schema.infer

export const ActivityTypeFilterSchema = type
  .enumerated(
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
  )
  .describe(
    'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- **TRANS**\n  Cash transactions (`CSD`, `CSR`, and `CSW`). Filter value only; not returned as an activity type.\n- **MISC**\n  A fixed group of less common activity types, such as `ACATC`, `INT`, and `JNLC`. `FEE`, `CFEE`, `DIV`, `SPLIT`, `SPIN`, `OPCA`, `VOF`, `WH`, `OCT`, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
  )

export type ActivityTypeFilter = typeof ActivityTypeFilterSchema.infer

export const AdminActionBelongsToKindSchema = type("'account' | 'owner' | 'correspondent'")

export type AdminActionBelongsToKind = typeof AdminActionBelongsToKindSchema.infer

export const AdminActionBelongsToSchema = type({
  'id_reference?': 'string',
  'kind?': AdminActionBelongsToKindSchema,
}).describe('Represents structure of an Identifier for all AdminAction type')

export type AdminActionBelongsTo = typeof AdminActionBelongsToSchema.infer

export const AdminActionCategorySchema = type("'accounts' | 'order' | 'other' | 'acats'").describe(
  'Category of the Admin Action',
)

export type AdminActionCategory = typeof AdminActionCategorySchema.infer

export const AdminActionCreatedByKindSchema = type("'admin' | 'service'")

export type AdminActionCreatedByKind = typeof AdminActionCreatedByKindSchema.infer

export const AdminActionCreatedBySchema = type({
  'id_reference?': 'string',
  'kind?': AdminActionCreatedByKindSchema,
}).describe("Represents structure of an Creator's Identifier for all AdminAction type\n")

export type AdminActionCreatedBy = typeof AdminActionCreatedBySchema.infer

export const AdminActionTypeSchema = type(
  "'liquidation_admin_event' | 'legacy_note_admin_event' | 'note_admin_event' | 'transaction_cancel_admin_event' | 'acats_status_admin_event'",
).describe('Type of the Admin Action')

export type AdminActionType = typeof AdminActionTypeSchema.infer

export const AdminActionVisibilitySchema = type(
  "'internal' | 'external' | 'correspondent_only'",
).describe('Visibility of the Admin Action')

export type AdminActionVisibility = typeof AdminActionVisibilitySchema.infer

export const AdminActionEventGeneralSchema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of event'),
  'belongs_to?': AdminActionBelongsToSchema.describe(
    '**Deprecation notice:**\nNever sent by the stream. Use belongs_to_kind and belongs_to_id_reference instead.\n\nSince: 2026-09-30\nSunset: 2027-01-13',
  ),
  belongs_to_id_reference: type('string').describe(
    'The ID of the entity that this event belongs to',
  ),
  belongs_to_kind: AdminActionBelongsToKindSchema,
  category: AdminActionCategorySchema,
  correspondent: type('string').describe('Related correspondent'),
  'created_by?': AdminActionCreatedBySchema.describe(
    '**Deprecation notice:**\nNever sent by the stream. Use created_by_kind and created_by_id_reference instead.\n\nSince: 2026-09-30\nSunset: 2027-01-13',
  ),
  created_by_id_reference: type('string').describe('The ID of the entity that created this event'),
  created_by_kind: AdminActionCreatedByKindSchema,
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'Lexically sortable, monotonically increasing character array',
  ),
  note: type('string').describe('Free text form description of the admin action'),
  'replaces_event_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'Id of the replaced event (optional)',
  ),
  type: AdminActionTypeSchema,
  visibility: AdminActionVisibilitySchema,
}).describe('Represents general fields for all AdminAction type')

export type AdminActionEventGeneral = typeof AdminActionEventGeneralSchema.infer

export const AdminActionAcatsTransferDirectionSchema = type(
  "'INCOMING' | 'OUTGOING' | 'UNSPECIFIED'",
).describe(
  'Direction of the ACATS transfer. `UNSPECIFIED` is sent when the direction is not known; use the ACATS endpoints to get the transfer direction.',
)

export type AdminActionAcatsTransferDirection = typeof AdminActionAcatsTransferDirectionSchema.infer

export const AdminActionAcatsTransferTypeSchema = type(
  "'FULL' | 'PARTIAL' | 'RCR' | 'UNSPECIFIED'",
).describe(
  'Type of the ACATS transfer. Note this is a simplified classification and differs from the DTCC transfer type code (`FUL`, `PTR`, ...) returned as `transfer_type` by the ACATS endpoints. `UNSPECIFIED` is sent when the type is not known or does not map to one of the other values; use the ACATS endpoints to get the DTCC transfer type.',
)

export type AdminActionAcatsTransferType = typeof AdminActionAcatsTransferTypeSchema.infer

export const AdminActionAcatsStatusDetailsSchema = type({
  'broker_name?': type('string').describe('Name of the contra broker. Omitted if not available.'),
  'broker_number?': type('string').describe(
    'DTCC participant number of the contra broker. Omitted if not available.',
  ),
  'dtcc_reject_reason?': type('string').describe(
    'Rejection reason, as returned by DTCC. Omitted if the transfer has not been rejected by DTCC. Uses the same values as `rejection_details.rejection_reason` on the ACATS transfer; DTCC system rejections may carry additional DTCC system reject reason codes, so treat unknown values as a generic rejection. May already be present on an `IN_PROGRESS` event, before the transfer is marked `REJECTED`.',
  ),
  'dtcc_status?': type('string').describe(
    'Transfer status as tracked by DTCC. Omitted until DTCC reports a status for the transfer. Usually one of the values of `status.dtcc_status` on the ACATS transfer; other values may appear, for example in sandbox, so treat unknown values as an intermediate status.',
  ),
  'rejection_message?': type('string').describe(
    'Human readable message regarding the reason for the rejection. Omitted if not available.',
  ),
  transfer_direction: AdminActionAcatsTransferDirectionSchema,
  transfer_status: type('string').describe(
    'Transfer status as tracked by Alpaca. Usually one of `PENDING`, `IN_PROGRESS`, `REJECTED` or `SETTLED`, matching `status.transfer_status` on the ACATS transfer. Other values may appear in some cases, so treat unknown values as still in progress and use the ACATS endpoints for the current state.',
  ),
  transfer_type: AdminActionAcatsTransferTypeSchema,
}).describe('Status details of the ACATS transfer at the time of the event.')

export type AdminActionAcatsStatusDetails = typeof AdminActionAcatsStatusDetailsSchema.infer

export const AdminActionAcatsStatusSchema = type(AdminActionEventGeneralSchema)
  .and(
    type({
      context: type({
        acats_id: type('string.uuid').describe('The ID of the ACATS transfer'),
        status_details: AdminActionAcatsStatusDetailsSchema,
        transfer_identifier: type('string').describe(
          'The ACATS control number (identifier) from the DTCC system. Empty until the transfer has been submitted to and acknowledged by DTCC, for example while the transfer is `PENDING`.',
        ),
      }).describe('Variable schema type which depends on the type'),
      'type?': type("'acats_status_admin_event'").describe('ACATS status discriminator value.'),
    }),
  )
  .describe(
    'Represents structure of an AcatsStatus type AdminAction.\n\nSent for ACATS transfers on accounts of correspondents with ACATS API access, whenever the transfer changes state: when the transfer is created (`PENDING`), when it is approved and submitted to DTCC (`IN_PROGRESS`), on each subsequent DTCC status change, and when it is `REJECTED` or `SETTLED`. Sent for both incoming and outgoing transfers, including transfers not initiated through the ACATS API.\n\nThe same status may be delivered more than once for a transfer. Use `context.acats_id` to correlate events with the transfer returned by the ACATS endpoints.\n',
  )

export type AdminActionAcatsStatus = typeof AdminActionAcatsStatusSchema.infer

export const AdminActionLegacyNoteSchema = type(AdminActionEventGeneralSchema)
  .and(
    type({
      context: type({}).describe('Variable schema type which depends on the type'),
      'type?': type("'note_admin_event' | 'legacy_note_admin_event'").describe(
        'Admin note discriminator value. Sent as `note_admin_event`; `legacy_note_admin_event` is accepted for older events.',
      ),
    }),
  )
  .describe('Represents structure of a LegacyNote type AdminAction')

export type AdminActionLegacyNote = typeof AdminActionLegacyNoteSchema.infer

export const AdminActionLiquidationSchema = type(AdminActionEventGeneralSchema)
  .and(
    type({
      context: type({
        'available_qty?': 'string',
        'error?': 'string',
        'reason?': 'string',
        'requested_qty?': 'string',
        'symbol?': 'string',
      }).describe('Variable schema type which depends on the type'),
      'type?': type("'liquidation_admin_event'").describe('Liquidation discriminator value.'),
    }),
  )
  .describe('Represents structure of a Liquidation type AdminAction')

export type AdminActionLiquidation = typeof AdminActionLiquidationSchema.infer

export const AdminActionTransactionCancelSchema = type(AdminActionEventGeneralSchema)
  .and(
    type({
      context: type({
        'entry_type?': 'string',
        'external_id?': 'string',
        'transaction_id?': 'string.uuid',
      }).describe('Variable schema type which depends on the type'),
      'type?': type("'transaction_cancel_admin_event'").describe(
        'Transaction cancel discriminator value.',
      ),
    }),
  )
  .describe('Represents structure of a TransactionCancel type AdminAction')

export type AdminActionTransactionCancel = typeof AdminActionTransactionCancelSchema.infer

export const AdminConfigurationsSchema = type({
  'acct_daily_transfer_limit?': type('string').describe(
    'Override the correspondent level daily transfer limits',
  ),
  'allow_instant_ach?': type('boolean').describe(
    'If true, the account is allowed to perform instant ACH',
  ),
  'disable_algodash_access?': type('boolean').describe(
    'If true, the account is allowed to access algo dash',
  ),
  'disable_api_key?': type('boolean').describe("If true, the account's API key will be disabled"),
  'disable_crypto?': type('boolean').describe(
    'If true, the account is not allowed to trade cryptos',
  ),
  'disable_day_trading?': type('boolean').describe(
    'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
  ),
  'disable_fractional?': type('boolean').describe(
    'If true, the account cannot create orders for fractional share positions',
  ),
  'disable_shorting?': type('boolean').describe(
    'If true the account is not allowed to create short position orders',
  ),
  'incoming_transfers_blocked?': type('boolean').describe(
    'If true, incoming transfers to this account are rejected',
  ),
  'max_margin_multiplier?': type('string').describe(
    'The max margin multiplier set by admin for this account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
  ),
  'max_options_trading_level?': type('0 | 1 | 2 | 3').describe(
    'The max options trading level set by admin for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
  ),
  'outgoing_transfers_blocked?': type('boolean').describe(
    'If true, outgoing transfers from this account are rejected',
  ),
  'restrict_to_liquidation_reasons?': RestrictToLiquidationReasonsSchema,
}).describe(
  'These configurations show account properties that are overridden either by Alpaca Broker Operations or an automated process.\n\nThese values cannot be modified by the Broker Partners.\n\nThis schema represents the current, effective value of each configuration (e.g. as returned by the get trading account endpoint). For the shape of the payloads broadcast by the **events** streaming API when these values change, see [AdminConfigurationsEvent](#/components/schemas/AdminConfigurationsEvent).',
)

export type AdminConfigurations = typeof AdminConfigurationsSchema.infer

export const AdvancedInstructionsSchema = type({
  'algorithm?': type("'DMA'").describe(
    'The advanced routing algorithm to use for the order. Only `DMA` (Direct Market Access) is supported.',
  ),
  'destination?': type("'IEX' | 'MEMX'").describe(
    'Target exchange for order execution. Required when `algorithm` is `DMA`.',
  ),
  'display_qty?': type('string').describe(
    'Maximum shares displayed on the exchange at any time. Must be in round lot increments.',
  ),
}).describe(
  'Advanced instructions for Direct Market Access (DMA) routing. When `algorithm` is `DMA`,\nthe order is routed directly to the exchange specified in `destination`. Note that this feature is only\navailable to partners/correspondents who have been enabled for DMA.',
)

export type AdvancedInstructions = typeof AdvancedInstructionsSchema.infer

export const AssetClassSchema = type(
  "'us_equity' | 'us_option' | 'us_index' | 'crypto' | 'crypto_perp' | 'ipo'",
).describe(
  'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
)

export type AssetClass = typeof AssetClassSchema.infer

export const AggregatePositionResponseSchema = type({
  'asset_type?': AssetClassSchema,
  'closing_price?': type('string').describe('EOD asset price per share at session close'),
  'cusip?': type('string').describe("Cusip (9 digits, can start with 0's)"),
  'long_market_value?': type('string').describe(
    "Aggregate notional dollar amount of the partner's long positions",
  ),
  'long_qty?': type('string').describe('Aggregate number of shares that the partner is long'),
  'num_accounts?': type('number.integer').describe(
    'Number of accounts that have a position in this asset (either long or short)',
  ),
  'short_market_value?': type('string').describe(
    "Aggregate notional dollar amount of the partner's short positions",
  ),
  'short_qty?': type('string').describe('Aggregate number of shares that the partner is short'),
  'symbol?': type('string').describe('Symbol of asset'),
})

export type AggregatePositionResponse = typeof AggregatePositionResponseSchema.infer

export const AnnouncementCASubTypeSchema = type(
  "'cash' | 'stock' | 'merger_update' | 'merger_completion' | 'stock_split' | 'unit_split' | 'reverse_split' | 'recapitalization' | 'spinoff'",
).describe(
  'Announcements have both a type and a subtype to categorize them. This model represents the lower level abstract "sub types" of Announcement. Please see the AnnouncementCAType model for higher level descriptions of the possible types\n\nPossible values are:\n\n- from the `dividend` type:\n  - **cash**\n\n    A cash payment based on the number of shares the account holds on the record date.\n  - **stock**\n\n    A stock payment based on the number of shares the account holds on the record date.\n\n- from the `merger` type:\n  - **merger_update**\n\n    An update to the terms of an upcoming merger. This can happen any number of times before the merger is completed and can be tracked by using the id parameter.\n\n  - **merger_completion**\n\n    A final update in the terms of the merger in which the initiating_symbol will acquire the target_symbol. Any previous terms updates for this announcement will have the same id value.\n\n- from the `split` type:\n  - **stock_split**\n\n    An increase in the number of shares outstanding with a decrease in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **unit_split**\n\n    A separation of a unit into its component securities. This announcement returns initiating_symbol, target_symbol, old_rate, and new_rate. It does not include the alternate security; that leg is on the corporate-actions and market-data unit-split records.\n  - **reverse_split**\n\n    A decrease in the number of shares outstanding with an increase in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **recapitalization**\n\n    A stock recapitalization, typically used by a company to adjust debt and equity ratios.\n\n- from the `spinoff` type:\n  - **spinoff**\n\n    A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
)

export type AnnouncementCASubType = typeof AnnouncementCASubTypeSchema.infer

export const AnnouncementCATypeSchema = type(
  "'dividend' | 'merger' | 'split' | 'spinoff'",
).describe(
  'Announcements have both a type and a subtype to categorize them. This model represents the higher level abstract "types" of Announcement. Please see the AnnouncementCASubType model for finer grain descriptions of the subtypes\n\nPossible values are:\n- dividend\n  can have `cash` and `stock` subtypes\n- merger\n  has `merger_update` and `merger_completion` sub types\n- split\n  has `stock_split`, `unit_split`, `reverse_split`, and `recapitalization` sub types\n- spinoff\n  currently has only the `spinoff` subtype and thus is just this higher level category for now. A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
)

export type AnnouncementCAType = typeof AnnouncementCATypeSchema.infer

export const AnnouncementSchema = type({
  ca_sub_type: AnnouncementCASubTypeSchema,
  ca_type: AnnouncementCATypeSchema,
  cash: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('The amount of cash to be paid per share held by an account on the record date.'),
  corporate_action_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      "ID that remains consistent across all announcements for the same corporate action. Unlike 'id', this can be used to connect multiple announcements to see how the terms have changed throughout the lifecycle of the corporate action event.",
    ),
  declaration_date: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Date the corporate action or subsequent terms update was announced.'),
  ex_date: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The first date that purchasing a security will not result in a corporate action entitlement.',
    ),
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('ID that is specific to a single announcement.'),
  initiating_original_cusip: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('CUSIP of the company initiating the announcement.'),
  initiating_symbol: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Symbol of the company initiating the announcement.'),
  new_rate: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('The numerator to determine any quantity change ratios in positions.'),
  old_rate: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('The denominator to determine any quantity change ratios in positions.'),
  payable_date: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The date the announcement will take effect. On this date, account stock and cash balances are expected to be processed accordingly.',
    ),
  record_date: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The date an account must hold a settled position in the security in order to receive the corporate action entitlement.',
    ),
  target_original_cusip: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('CUSIP of the child company involved in the announcement.'),
  target_symbol: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe('Symbol of the child company involved in the announcement.'),
}).describe(
  "The announcements endpoint contains public information on previous and upcoming dividends, mergers, spinoffs, and stock splits.\n\nAnnouncement data is made available through the API as soon as it is ingested by Alpaca, which is typically the following trading day after the declaration date. This provides insight into future account stock position and cash balance changes that will take effect on an announcement's payable date. Additionally, viewing previous announcement details can improve bookkeeping and reconciling previous account cash and position changes.",
)

export type Announcement = typeof AnnouncementSchema.infer

export const ExchangeSchema = type(
  "'AMEX' | 'ARCA' | 'BATS' | 'NYSE' | 'NASDAQ' | 'NYSEARCA' | 'OTC' | 'TXSE' | 'CRYPTO' | 'ERSX' | 'CRXL' | 'ASCX' | 'INDEX' | ''",
).describe(
  'Represents the exchange where an asset is traded.\n\nFor Stocks:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nFor Crypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nFor crypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
)

export type Exchange = typeof ExchangeSchema.infer

export const AssetSchema = type({
  'attributes?': type(
    "'ptp_no_exception' | 'ptp_with_exception' | 'ipo' | 'has_options' | 'options_late_close' | 'fractional_eh_enabled' | 'overnight_tradable' | 'overnight_halted'",
  )
    .array()
    .describe(
      "Unique characteristics of the asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
    ),
  'borrow_status?': type("'easy_to_borrow' | 'hard_to_borrow'").describe(
    'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
  ),
  class: AssetClassSchema,
  exchange: ExchangeSchema,
  fractionable: type('boolean').describe('Asset is fractionable or not'),
  id: type('string.uuid').describe(
    'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v1/options/contracts/{symbol_or_id}`.\n',
  ),
  'maintenance_margin_requirement?': type('number').describe(
    '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
  ),
  margin_requirement_long: type('string').describe(
    "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
  ),
  margin_requirement_short: type('string').describe(
    "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
  ),
  marginable: type('boolean').describe('Asset is marginable or not'),
  'min_order_size?': type('string').describe(
    'Minimum order size.  Field available for crypto only.',
  ),
  'min_trade_increment?': type('string').describe(
    'Amount a trade quantity can be incremented by. Field available for crypto only.',
  ),
  name: type('string').describe('The official name of the asset'),
  'price_increment?': type('string').describe(
    'Amount the price can be incremented by. Field available for crypto only.',
  ),
  shortable: type('boolean').describe('Asset is shortable or not'),
  status: type("'active' | 'inactive'").describe('active or inactive'),
  symbol: type('string').describe('The symbol of the asset'),
  tradable: type('boolean').describe('Asset is tradable on Alpaca or not'),
}).describe(
  'Assets are sorted by asset class, exchange and symbol. Some assets are not tradable with Alpaca. These assets will be marked with the flag tradable=false',
)

export type Asset = typeof AssetSchema.infer

export const AssetEntryRequirementsSchema = type({
  'regt_long?': type('string').describe(
    "The percentage of the asset's market value required as Reg T (2x) buying power to open a long position",
  ),
  'regt_short?': type('string').describe(
    "The percentage of the asset's market value required as Reg T (2x) buying power to open a short position",
  ),
  symbol: type('string').describe('The symbol (or asset id) of the requested asset'),
}).describe(
  'Defines the necessary conditions that must be met to initiate a position for a specific asset',
)

export type AssetEntryRequirements = typeof AssetEntryRequirementsSchema.infer

export const AuthorizeOAuthTokenResponseSchema = type({
  client_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('OAuth `client_id`'),
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('OAuth code to exchange with token'),
  redirect_uri: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Redirect URI of OAuth flow'),
  scope: type('string').describe('Granted scopes'),
}).describe('')

export type AuthorizeOAuthTokenResponse = typeof AuthorizeOAuthTokenResponseSchema.infer

export const BankAdditionalFieldsSchema = type({
  'intermediary_bank1_bic?': type('string').describe(
    'The primary intermediary (correspondent) bank to be used when routing the international wire transfer to the beneficiary bank.',
  ),
  'intermediary_bank2_bic?': type('string').describe(
    'An additional intermediary bank to be used if the wire transfer requires multiple correspondent banks before reaching the beneficiary bank.',
  ),
  'intermediary_bank3_bic?': type('string').describe(
    'A tertiary intermediary bank used in complex international wire routes that require three correspondent banks prior to reaching the beneficiary bank.',
  ),
}).describe(
  'Additional wire instructions used to explicitly specify intermediary (correspondent) banks for international wire transfers. If omitted, intermediary banks may be automatically selected by downstream institutions, which can result in delays or additional charges.\n',
)

export type BankAdditionalFields = typeof BankAdditionalFieldsSchema.infer

export const BankSchema = type({
  'account_id?': 'string.uuid',
  account_number: 'string',
  bank_code: type('string').describe('9-Digit ABA RTN (Routing Number) or BIC'),
  bank_code_type: type("'ABA' | 'BIC'").describe('ABA (Domestic) or BIC (International)'),
  'city?': type('string').describe('Only for international banks'),
  'country?': type('string').describe('Only for international banks'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Format: 2020-01-01T01:01:01Z'),
  'extra_fields?': BankAdditionalFieldsSchema,
  id: 'string.uuid',
  name: type('string').describe('Name of recipient bank'),
  'postal_code?': type('string').describe('Only for international banks'),
  'state_province?': type('string').describe('Only for international banks'),
  'status?': type("'QUEUED' | 'SENT_TO_CLEARING' | 'APPROVED' | 'REJECTED' | 'CANCELED'").describe(
    'QUEUED, SENT_TO_CLEARING, APPROVED, REJECTED, CANCELED',
  ),
  'street_address?': type('string').describe('Only for international banks'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Format: 2020-01-01T01:01:01Z'),
})

export type Bank = typeof BankSchema.infer

export const BatchCreateFundingWalletRequestSchema = type({
  'account_ids?': type('string[]').describe(
    'list of UUID account ids which will have funding wallets created',
  ),
})

export type BatchCreateFundingWalletRequest = typeof BatchCreateFundingWalletRequestSchema.infer

export const FundingWalletStatusSchema = type("'active' | 'pending' | 'disabled'").describe(
  'Status:\n * `active`: The funding wallet is ready\n * `pending`: The funding wallet is being processed\n * `disabled`: The funding wallet is disabled\n',
)

export type FundingWalletStatus = typeof FundingWalletStatusSchema.infer

export const FundingWalletSchema = type({
  account_id: 'string.uuid',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  status: FundingWalletStatusSchema,
})

export type FundingWallet = typeof FundingWalletSchema.infer

export const BatchCreateFundingWalletResponseSchema = type({
  'funding_wallets?': type(FundingWalletSchema).array(),
})

export type BatchCreateFundingWalletResponse = typeof BatchCreateFundingWalletResponseSchema.infer

export const BatchJournalRequestSchema = type({
  'correspondent?': type('string').describe('The 4-character correspondent code'),
  entries: type(
    type(
      type({
        amount: type('string | null').describe("Journal amount in the entry's `currency`"),
        'currency?': type('string | null').describe(
          "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies. All entries in a batch should use the same currency.",
        ),
        'description?': type('string').describe(
          'Journal entry description, gets returned in the response',
        ),
        'qty?': 'string | null',
        'symbol?': 'string',
        to_account: type('string.uuid').describe(
          'The ID of the account that you want to journal funds into',
        ),
        'transmitter_account_number?': type('string').describe(
          'Only valid for JNLC journals. Null for JNLS.max 255 characters',
        ),
        'transmitter_address?': type('string').describe(
          'Only valid for JNLC journals. Null for JNLS.max 255 characters',
        ),
        'transmitter_financial_institution?': type('string').describe(
          'Only valid for JNLC journals. Null for JNLS.max 255 characters',
        ),
        'transmitter_name?': type('string').describe(
          'Only valid for JNLC journals. Null for JNLS. Max 255 characters.',
        ),
        'transmitter_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'An array of objects describing which accounts you want to move funds into and how much to move into each account',
    ),
  entry_type: type("'JNLC'").describe('Only supports `JNLC` for now'),
  from_account: type('string.uuid').describe(
    'The account id that is the originator of the funds being moved. Most likely is your Sweep Firm Account',
  ),
}).describe(
  'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a request of many Journals out of one account to many others at once.',
)

export type BatchJournalRequest = typeof BatchJournalRequestSchema.infer

export const JournalStatusSchema = type(
  "'pending' | 'canceled' | 'executed' | 'activity_created' | 'queued' | 'rejected' | 'deleted' | 'refused' | 'sent_to_clearing' | 'correct'",
).describe(
  "Represents the status that a Journal instance can be in.\n\n**Current Values**\n\nqueued\tJournal in queue to be processed. Journal is not processed yet.\n\nsent_to_clearing\tJournal sent to be processed by Alpaca's booking system. The journal is not processed yet.\n\npending\t    Journal pending to be processed as it requires manual approval from Alpaca operations (for example due to hitting JNLC daily limits).\n\nexecuted\tJournal executed and balances updated for both sides of \nthe journal transaction. This is not a final status, journals can be reversed if there is an error.\n\nactivity_created\tNon-trade activity has been created for journal (JNLC v2-only).\n\nrejected\tJournal rejected. Please try again.\n\ncanceled\tJournal canceled. This is a **FINAL** status.\n\nrefused\tJournal refused. Please try again.\n\ndeleted\tJournal deleted. This is a **FINAL** status.\n\ncorrect\tJournal is corrected. Previously executed journal is cancelled and a new journal is corrected amount is created. This is a **FINAL** status.",
)

export type JournalStatus = typeof JournalStatusSchema.infer

export const TransmitterInfoSchema = type({
  'originator_bank_account_number?': type('string').describe(
    'Required if the requesting correspondent qualifies as a financial institution\n',
  ),
  'originator_bank_name?': type('string').describe(
    'Required if the requesting correspondent qualifies as a financial institution\n',
  ),
  'originator_city?': 'string',
  'originator_country?': type('string').describe(
    'Required if the requesting correspondent qualifies as a financial institution\n',
  ),
  'originator_full_name?': type('string').describe(
    'Required if the requesting correspondent qualifies as a financial institution\n',
  ),
  'originator_postal_code?': 'string',
  'originator_state?': 'string',
  'originator_street_address?': 'string',
  'other_identifying_information?': type('string').describe(
    "Used to facilitate transfer lookup in the event it is required. Recommended to be the originating bank's reference number for the transfer\n",
  ),
}).describe(
  'Information about the transmitter to satisfy travel rule requirements. Required if the requesting correspondent qualifies as a financial institution\n',
)

export type TransmitterInfo = typeof TransmitterInfoSchema.infer

export const JournalBaseSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation time when supplied by the endpoint.'),
  currency: type('string').describe('Currency denomination of the journal.'),
  description: type('string').describe('The journal description.'),
  from_account: type('string.uuid').describe('The account ID that initiated the journal.'),
  id: type('string.uuid').describe('The journal ID.'),
  net_amount: type('string | null').describe('The cash amount, or null when not applicable.'),
  price: type('string | null').describe(
    'The journaled security price, or null when not applicable.',
  ),
  qty: type('string | null').describe(
    'The journaled security quantity, or null when not applicable.',
  ),
  settle_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The settlement date, or null until one is assigned.'),
  status: JournalStatusSchema,
  symbol: type('string | null').describe(
    'The journaled security symbol, or null for a cash journal.',
  ),
  system_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The booking-system date, or null until one is assigned.'),
  to_account: type('string.uuid').describe('The account ID that received the journal.'),
  'transmitter_info?': TransmitterInfoSchema,
}).describe('Shared response fields returned for cash and securities journals.')

export type JournalBase = typeof JournalBaseSchema.infer

export const JNLCSchema = type(JournalBaseSchema)
  .and(
    type({
      entry_type: type("'JNLC'").describe('Cash journal discriminator value.'),
      'transmitter_account_number?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        ),
      'transmitter_address?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        ),
      'transmitter_financial_institution?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        ),
      'transmitter_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
        ),
      'transmitter_timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Optional for JNLC journals. RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      ),
    }),
  )
  .describe('A cash journal response with all shared Journal fields.')

export type JNLC = typeof JNLCSchema.infer

export const BatchJournalResponseJNLCSchema = type(JNLCSchema)
  .and(
    type({
      'error_message?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Description of why this journal transaction failed. Omitted for successful results.',
        ),
    }),
  )
  .describe('A cash journal result returned by the forward batch endpoint.')

export type BatchJournalResponseJNLC = typeof BatchJournalResponseJNLCSchema.infer

export const JNLSSchema = type(JournalBaseSchema)
  .and(type({ entry_type: type("'JNLS'").describe('Securities journal discriminator value.') }))
  .describe('A securities journal response with all shared Journal fields.')

export type JNLS = typeof JNLSSchema.infer

export const BatchJournalResponseJNLSSchema = type(JNLSSchema)
  .and(
    type({
      'error_message?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          'Description of why this journal transaction failed. Omitted for successful results.',
        ),
    }),
  )
  .describe(
    'A securities journal result that preserves discriminator-complete batch response modeling, although current public batch requests support JNLC only.',
  )

export type BatchJournalResponseJNLS = typeof BatchJournalResponseJNLSSchema.infer

export const BatchJournalResponseSchema = type(
  type(BatchJournalResponseJNLCSchema).and({ entry_type: "'JNLC'" }),
)
  .or(type(BatchJournalResponseJNLSSchema).and({ entry_type: "'JNLS'" }))
  .describe(
    'A forward batch journal result selected by `entry_type`, with an optional non-empty failure message.',
  )

export type BatchJournalResponse = typeof BatchJournalResponseSchema.infer

export const CIPResultSchema = type("'clear' | 'consider'").describe(
  'The result of the check. Either `clear` or `consider`.',
)

export type CIPResult = typeof CIPResultSchema.infer

export const CIPStatusSchema = type("'complete' | 'withdrawn'").describe(
  'An enum representing the status of the CIPInfo\n\n"complete"\n\n"withdrawn"',
)

export type CIPStatus = typeof CIPStatusSchema.infer

export const CIPDocumentSchema = type({
  'age_validation?': CIPResultSchema,
  'comprised_document?': CIPResultSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime for when this check was done'),
  'data_comparison?': CIPResultSchema,
  'data_comparison_breakdown?': type('string').describe(
    'json object representing the results of the various sub-checks\n          done when calculating the result on `data_comparison`. Example: {"date_of_birth": "clear",\n          "date_of_expiry": "clear" "document_numbers": "clear", "document_type": "clear", "first_name": "clear",\n          "gender": "clear", "issuing_country": "clear", "last_name": "clear"}',
  ),
  'date_of_birth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Datetime for when this check was done'),
  'date_of_expiry?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Datetime for when this check was done'),
  'document_numbers?': type('string[]').describe('Number of the document that was checked'),
  'document_type?': type('string').describe('Type of the document that was checked'),
  'first_name?': type('string').describe('First name extracted from the document'),
  'gender?': type('string').describe('Gender info extracted from the document'),
  id: type('string').describe('Your internal ID of check'),
  'image_integrity?': CIPResultSchema,
  'image_integrity_breakdown?': type('string').describe(
    'json object representing the results of the various sub-checks done\n          when calculating the result on `image_integrity`. Example: example: {"colour_picture": "clear",\n          "conclusive_document_quality": "clear", "image_quality": "clear", "supported_document": "clear"}',
  ),
  'issuing_country?': type('string').describe('Country for which issued the document'),
  'last_name?': type('string').describe('Last name extracted from the document'),
  'nationality?': type('string').describe('Nationality extracted from the document'),
  'police_record?': CIPStatusSchema,
  'result?': CIPResultSchema,
  'status?': CIPStatusSchema,
  'visual_authenticity?': type('string').describe(
    'json object representing the various sub-checks done when determining\n          whether visual (non-textual) elements are correct given the document type. Example: {\n          "digital_tampering": "clear", "face_detection": "clear", "fonts": "clear", "original_document_present":\n          "clear", "picture_face_integrity": "clear", "security_features": "clear", "template": "clear"}',
  ),
}).describe('Represents results of checking a document for CIPInfo\n')

export type CIPDocument = typeof CIPDocumentSchema.infer

export const CIPIdentitySchema = type({
  'address?': CIPResultSchema,
  'address_breakdown?': type('string').describe(
    'a json object representing the breakdown of the `address` field. For example:\n          {"credit_agencies": {"result": "clear","properties":{"number_of_matches":"1"}}',
  ),
  'created_at?': type('string').describe('datetime when identity check happened'),
  'date_of_birth?': CIPResultSchema,
  'date_of_birth_breakdown?': type('string').describe(
    'a json object representing the breakdown of the `date_of_birth` field.\n          For example: example: {"credit_agencies":{"result": "clear","properties": {"number_of_matches": "1"}}',
  ),
  id: type('string').describe('Your internal ID of check'),
  'matched_address?': CIPResultSchema,
  'matched_addresses?': type('string').describe('datetime when identity check happened'),
  'result?': CIPResultSchema,
  'sources?': CIPResultSchema,
  'sources_breakdown?': type('string').describe(
    'a json object representing the breakdown of `sources` field. For example:\n          {"total_sources": {"result": "clear","properties": {"total_number_of_sources": "3"}}}',
  ),
  'status?': CIPStatusSchema,
  'tax_id?': CIPResultSchema,
  'tax_id_breakdown?': type('string').describe(
    'a json object representing the breakdown of the `tax_id` field',
  ),
})

export type CIPIdentity = typeof CIPIdentitySchema.infer

export const CIPKYCSchema = type({
  'address?': type('string').describe(
    'Concatenated street address, city, state and country of applicant',
  ),
  'applicant_name?': type('string').describe('Given and family name of applicant'),
  'approval_status?': type("'approved' | 'rejected'").describe('Approval status of KYC check'),
  'approved_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Reason for approving this KYC check'),
  'approved_by?': type('string').describe('Identifier of who approved KYC check'),
  'approved_reason?': type('string').describe('Datetime that this KYC check was approved'),
  'check_completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('completion datetime of KYC check'),
  'check_initiated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('start datetime of KYC check'),
  'country_of_residency?': type('string').describe('country for `address` field'),
  'date_of_birth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('DOB of applicant'),
  'email_address?': type('string').describe('email address of applicant'),
  id: type('string.uuid').describe('Your internal ID of check'),
  'ip_address?': type('string').describe('IP address of applicant at time of KYC check'),
  'kyc_completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime that KYC check was completed at'),
  'nationality?': type('string').describe('nationality of applicant'),
  'postal_code?': type('string').describe('postal code for `address` field'),
  'risk_categories?': type('string[]').describe(
    'The list of risk categories returned by the KYC provider or assessed',
  ),
  'risk_level?': type('string').describe('Overall risk level returned by KYC provider or assessed'),
  'risk_score?': type('number.integer').describe(
    'Overall risk score returned by KYC provider or assessed',
  ),
}).describe('Represents Know Your Customer (KYC) info for a CIPInfo')

export type CIPKYC = typeof CIPKYCSchema.infer

export const CIPPhotoSchema = type({
  'created_at?': type('string').describe('datetime of when the check happened'),
  'face_comparison?': CIPResultSchema,
  'face_comparison_breakdown?': type('string').describe(
    'a json object representing the breakdown of sub-checks done in\n          `face_comparison`. Example: {"face_match":{"result": "clear","properties":{"score": "80"}}}',
  ),
  id: type('string').describe('Your internal ID of the check'),
  'image_integrity?': CIPResultSchema,
  'image_integrity_breakdown?': type('string').describe(
    'a json object representing the breakdown of sub-checks done in\n          `image_integrity`. Example  {"face_detected":{"result": "clear"},"source_integrity": {"result": "clear"}}',
  ),
  'result?': CIPResultSchema,
  'status?': type("'complete' | 'withdrawn'").describe(
    'Overall status of the check. Either `complete` or `withdrawn`.',
  ),
  'visual_authenticity?': CIPResultSchema,
  'visual_authenticity_breakdown?': type('string').describe(
    'a json object representing the breakdown of sub-checks don in\n          `visual_authenticity`. Example {"spoofing_detection": {"result": "clear","properties": {"score": "26"}}}}',
  ),
}).describe('Represents the results of checking a Photo for CIPInfo')

export type CIPPhoto = typeof CIPPhotoSchema.infer

export const CIPProviderSchema = type('string').describe(
  'KYC provider name. Examples:\n\n"alloy"   - ALLOY\n"trulioo" - TRULIOO\n"onfido"  - ONFIDO\n"veriff"  - VERIFF\n"jumio"   - JUMIO\n"getmati" - GETMATI',
)

export type CIPProvider = typeof CIPProviderSchema.infer

export const CIPWatchlistSchema = type({
  'adverse_media?': CIPResultSchema,
  'created_at?': type('string').describe('datetime when check happened'),
  id: type('string').describe('Your internal ID of check'),
  'monitored_lists?': CIPResultSchema,
  'politically_exposed_person?': CIPResultSchema,
  'records?': type('string').describe('a json object. Example [{"text": "Record info"}]'),
  'result?': CIPResultSchema,
  'sanction?': CIPResultSchema,
  'status?': CIPStatusSchema,
}).describe(
  'Represents the result of checking to see if the applicant is in any watchlists for a CIPInfo',
)

export type CIPWatchlist = typeof CIPWatchlistSchema.infer

export const CIPInfoSchema = type({
  'account_id?': type('string.uuid').describe('UUID of the Account instance this CIPInfo is for'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'document?': CIPDocumentSchema,
  'id?': type('string.uuid').describe('ID of this CIPInfo'),
  'identity?': CIPIdentitySchema,
  'kyc?': CIPKYCSchema,
  'photo?': CIPPhotoSchema,
  'provider_name?': type(CIPProviderSchema)
    .array()
    .describe('List of KYC providers this information came from'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'watchlist?': CIPWatchlistSchema,
}).describe('Customer Identification Program (CIP) information for an account applicant.')

export type CIPInfo = typeof CIPInfoSchema.infer

export const ClosePositionErrorSchema = type({
  'available?': type('string').describe(
    'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
  ),
  code: type('string').describe(
    'Alpaca error code, such as `"40310000"`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
  ),
  'existing_qty?': type('string').describe(
    'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
  ),
  'held_for_options?': type('string').describe(
    'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
  ),
  'held_for_orders?': type('string').describe(
    'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
  ),
  message: type('string').describe('Human-readable reason for the rejection.'),
  'symbol?': type('string').describe(
    'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'available',
          'code',
          'existing_qty',
          'held_for_options',
          'held_for_orders',
          'message',
          'symbol',
        ].includes(key) || type('string').allows(value),
    ),
  )
  .describe(
    "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  )

export type ClosePositionError = typeof ClosePositionErrorSchema.infer

export const CommissionTypeSchema = type("'notional' | 'qty' | 'bps'").describe(
  'An enum to select how to interpret the value provided in the commission field.\n\n- notional:\nCharge commission on a per order basis. (When the `commission_type` field is omitted from the order request, this is used as the default, except for `mleg` orders.)\nNot supported for `mleg` orders.\n\n- qty:\nCharge commission on a per qty/contract basis, pro rated.\nFor `mleg` orders, this is the only supported type and is required whenever `commission` is non-zero. Omitting `commission`, or sending `0`, is accepted as no commission. The rate is charged per option contract in the strategy.\n\n- bps:\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nCommission value in bps can have up to two decimal places.\nNot supported for `mleg` orders.',
)

export type CommissionType = typeof CommissionTypeSchema.infer

export const CorrespondentLimitSchema = type({
  'amount_available?': 'string',
  'amount_in_use?': 'string',
  'amount_limit?': 'string',
})

export type CorrespondentLimit = typeof CorrespondentLimitSchema.infer

export const CountryInfoSchema = type({
  crypto_risk_rating: type("'low' | 'medium' | 'high' | 'restricted' | 'prohibited'").describe(
    'crypto risk rating of the country',
  ),
  'crypto_supported_states?': type(type('string').describe('the state code defined by ISO 3166-2'))
    .array()
    .describe('states where Alpaca supports crypto trading'),
  full_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The full name of the country defined by ISO 3166-1'),
  securities_risk_rating: type("'low' | 'medium' | 'high' | 'restricted' | 'prohibited'").describe(
    'the securities risk rating of the country',
  ),
}).describe('Represents the info for a country.')

export type CountryInfo = typeof CountryInfoSchema.infer

export const CountryInfosSchema = type({ '[string]': CountryInfoSchema }).describe(
  'Represents the info for countries as a map where the keys are the ISO 3166 country codes.',
)

export type CountryInfos = typeof CountryInfosSchema.infer

export const CreateACHRelationshipRequestSchema = type({
  account_owner_name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  bank_account_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('In sandbox, this still must be a valid format'),
  bank_account_type: type("'CHECKING' | 'SAVINGS'").describe('Must be `CHECKING` or `SAVINGS`'),
  bank_routing_number: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('In sandbox, this still must be a valid format'),
  'instant?': 'boolean',
  'nickname?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'processor_token?': type('string').describe(
    'If using Plaid, you can specify a Plaid processor token here ',
  ),
}).describe(
  'Represents the fields used in creation of a new ACHRelationship.\n\nYou can create an ACHRelationship by passing the required fields here or if you have an account with Plaid you can use our integration with Plaid to create a relationship.\n\nPlease see the documentation [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#plaid-integration-for-bank-transfers) for more info on using Plaid with Alpaca',
)

export type CreateACHRelationshipRequest = typeof CreateACHRelationshipRequestSchema.infer

export const PerAccountAgreementTypeSchema = type(
  "'account_agreement' | 'customer_agreement' | 'options_agreement' | 'master_securities_lending_agreement' | 'crypto_agreement' | 'dvp_customer_agreement' | 'etc_agreement' | 'joint_account_agreement'",
).describe(
  'Per-account agreement types. These agreements are tied to a specific trading\naccount and require an `account_id`.\n',
)

export type PerAccountAgreementType = typeof PerAccountAgreementTypeSchema.infer

export const CreateAccountAgreementRequestSchema = type({
  account_id: type('string.uuid').describe(
    'The account associated with this agreement. Required for per-account agreements.',
  ),
  agreement: PerAccountAgreementTypeSchema,
  ip_address: type('string').describe('The IP address from which the agreement was signed'),
  party_id: type('string.uuid').describe('The party signing the agreement'),
  'revision?': type('string').describe(
    'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\n',
  ),
  signed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the agreement was signed'),
  'signer_party_id?': type('string.uuid').describe(
    'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
  ),
  '+': 'reject',
}).describe(
  'Request to create a per-account agreement. Per-account agreements are tied to a\nspecific trading account and require an `account_id`.\n',
)

export type CreateAccountAgreementRequest = typeof CreateAccountAgreementRequestSchema.infer

export const PartyAgreementTypeSchema = type(
  "'margin_agreement' | 'certifications_and_resolutions_statement' | 'nasdaq_agreement' | 'nyse_agreement' | 'oauth_api_agreement' | 'opra_agreement' | 'trusted_contact_consent' | 'custodian_customer_agreement'",
).describe(
  'Per-party agreement types. These agreements are signed at the party level\nand do not require an `account_id`.\n',
)

export type PartyAgreementType = typeof PartyAgreementTypeSchema.infer

export const CreatePartyAgreementRequestSchema = type({
  agreement: PartyAgreementTypeSchema,
  ip_address: type('string').describe('The IP address from which the agreement was signed'),
  party_id: type('string.uuid').describe('The party signing the agreement'),
  'revision?': type('string').describe(
    'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\nNot supported for `nasdaq_agreement`, `nyse_agreement`, or `oauth_api_agreement`;\nsending `revision` for these types returns `400`, and the response omits it.\n',
  ),
  signed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the agreement was signed'),
  'signer_party_id?': type('string.uuid').describe(
    'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
  ),
  '+': 'reject',
}).describe(
  'Request to create a per-party agreement. Per-party agreements are signed at the\nparty level and do not require an `account_id`. The `account_id` field is not allowed.\n',
)

export type CreatePartyAgreementRequest = typeof CreatePartyAgreementRequestSchema.infer

export const CreateAgreementRequestSchema = type(CreatePartyAgreementRequestSchema)
  .or(CreateAccountAgreementRequestSchema)
  .describe(
    'Request to create a signed agreement for a party.\n\nThis is a sum type with two variants:\n- `CreatePartyAgreementRequest`: for per-party agreements (no `account_id`)\n- `CreateAccountAgreementRequest`: for per-account agreements (`account_id` required)\n\nThe correct variant is determined by the agreement type and presence of `account_id`.\n',
  )

export type CreateAgreementRequest = typeof CreateAgreementRequestSchema.infer

export const CreateBankRequestSchema = type({
  account_number: 'string',
  bank_code: type('string').describe('9-Digit ABA RTN (Routing Number) or BIC'),
  bank_code_type: type("'ABA' | 'BIC'").describe('ABA (Domestic) or BIC (International)'),
  'city?': type('string').describe('Only for international banks, ie if bank_code_type = BIC'),
  'country?': type('string').describe('Only for international banks, ie if bank_code_type = BIC'),
  'extra_fields?': BankAdditionalFieldsSchema,
  name: type('string').describe('Name of recipient bank'),
  'postal_code?': type('string').describe(
    'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
  ),
  'state_province?': type('string').describe(
    'Only for international banks, ie if bank_code_type = BIC',
  ),
  'street_address?': type('string').describe(
    'Only for international banks, ie if bank_code_type = BIC',
  ),
}).describe(
  'Represents the possible fields to send when creating a new associated Bank resource for an account',
)

export type CreateBankRequest = typeof CreateBankRequestSchema.infer

export const CreateCryptoTransferRequestSchema = type({
  address: type('string').describe('The destination wallet address'),
  amount: type('string').describe(
    "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
  ),
  asset: 'string',
  'chain?': type("'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'").describe(
    'Optional chain identifier. The blockchain network used for the withdrawal.',
  ),
})

export type CreateCryptoTransferRequest = typeof CreateCryptoTransferRequestSchema.infer

export const FundingDetailPaymentTypeSchema = type("'swift_wire' | 'local_rails'").describe(
  'Status:\n * `swift_wire`: SWIFT wire\n * `local_rails`: Local scheme\n',
)

export type FundingDetailPaymentType = typeof FundingDetailPaymentTypeSchema.infer

export const CreateFundingWalletWithdrawalRequestSchema = type({
  'desired_currency?': 'string',
  'fee_inclusive?': type('boolean').describe(
    "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
  ),
  'payment_type?': FundingDetailPaymentTypeSchema,
  'usd_amount?': 'string',
})

export type CreateFundingWalletWithdrawalRequest =
  typeof CreateFundingWalletWithdrawalRequestSchema.infer

export const CreateIFTransferRequestSchema = type({
  account_no: 'string',
  amount: 'string',
  source_account_no: 'string',
}).describe('Request to create a new instant funding transfer\n')

export type CreateIFTransferRequest = typeof CreateIFTransferRequestSchema.infer

export const SettlementAccountSchema = type({
  account_number: type('string').describe('The account number of the client account to settle\n'),
  amount: 'string',
  transmitter_info: TransmitterInfoSchema,
})

export type SettlementAccount = typeof SettlementAccountSchema.infer

export const JITAssetClassSchema = type("'crypto' | 'us_equity'").describe(
  'Values:\n * `crypto`: Used to identify a crypto only account\n * `us_equity`: Used to identify an account that trades US equities, or both crypto and\n  US equities.\n',
)

export type JITAssetClass = typeof JITAssetClassSchema.infer

export const CreateJITSettlementRequestSchema = type({
  accounts: type(SettlementAccountSchema).array(),
  'additional_info?': type('string').describe(
    'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
  ),
  asset_class: JITAssetClassSchema,
  currency: type('string').describe(
    'The currency of the settlement. All accounts identified should have this base currency.\n',
  ),
}).describe(
  'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account.\n',
)

export type CreateJITSettlementRequest = typeof CreateJITSettlementRequestSchema.infer

export const JournalEntryTypeSchema = type("'JNLC' | 'JNLS'").describe(
  'This enum represents the various kinds of Journal alpaca supports.\n\nCurrent values are:\n\n- **JNLC**\n\n  Journal Cash between accounts\n\n- **JNLS**\n\n  Journal Securities between accounts',
)

export type JournalEntryType = typeof JournalEntryTypeSchema.infer

export const CreateJournalRequestSchema = type({
  'amount?': type('string').describe('Required if `entry_type` = `JNLC`'),
  'currency?': type('string').describe(
    "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
  ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'Max 1024 characters. Can include fixtures for amounts that are above the transaction limit',
    ),
  entry_type: JournalEntryTypeSchema,
  from_account: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The account_id you wish to journal from'),
  'qty?': type('string').describe('Required if `entry_type` = `JNLS`'),
  'symbol?': type('string').describe('Required if `entry_type` = `JNLS`'),
  to_account: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The account_id you wish to journal to'),
  'transmitter_account_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
    ),
  'transmitter_address?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
    ),
  'transmitter_financial_institution?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
    ),
  'transmitter_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
    ),
  'transmitter_timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
  ),
}).describe(
  'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a Journal\n\nFixture Rules\n\n- No Fixtures\n  - anything below limit is executed immediately\n  - anything above limit is pending until executed at EOD,\n- With Fixtures\n  - any status = rejected will be rejected EOD\n  - any status = pending will be pending forever',
)

export type CreateJournalRequest = typeof CreateJournalRequestSchema.infer

export const PositionIntentSchema = type(
  "'buy_to_open' | 'buy_to_close' | 'sell_to_open' | 'sell_to_close'",
).describe('Represents the desired position strategy.')

export type PositionIntent = typeof PositionIntentSchema.infer

export const OrderSideSchema = type("'buy' | 'sell'").describe(
  'Represents what side of the transaction an order was on. Required for all order classes except for `mleg`.',
)

export type OrderSide = typeof OrderSideSchema.infer

export const MLegOrderLegSchema = type({
  'position_intent?': PositionIntentSchema,
  ratio_qty: type('string').describe(
    'proportional quantity of this leg in relation to the overall multileg order qty',
  ),
  'side?': OrderSideSchema,
  symbol: type('string').describe('symbol or asset ID to identify the asset to trade'),
}).describe(
  'Represents an individual leg of a multileg options order.\n\n`commission`, `commission_type`, and `commission_bps` are ignored on a leg and have no effect. Set `commission` and `commission_type` on the parent order.',
)

export type MLegOrderLeg = typeof MLegOrderLegSchema.infer

export const OrderClassSchema = type("'simple' | 'bracket' | 'oco' | 'oto' | 'mleg' | ''").describe(
  'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
)

export type OrderClass = typeof OrderClassSchema.infer

export const TimeInForceSchema = type("'day' | 'gtc' | 'opg' | 'cls' | 'ioc' | 'fok'").describe(
  'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled.',
)

export type TimeInForce = typeof TimeInForceSchema.infer

export const OrderTypeSchema = type(
  "'market' | 'limit' | 'stop' | 'stop_limit' | 'trailing_stop'",
).describe(
  "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Options Multileg trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
)

export type OrderType = typeof OrderTypeSchema.infer

export const CreateOrderRequestSchema = type({
  'advanced_instructions?': AdvancedInstructionsSchema,
  'client_order_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
    ),
  'commission?': type('string').describe('The commission you want to collect from the user.'),
  'commission_bps?': type('string').describe(
    '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
  ),
  'commission_type?': CommissionTypeSchema,
  'extended_hours?': type('boolean').describe(
    'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
  ),
  'instructions?': 'string',
  'legs?': type(type(MLegOrderLegSchema).array())
    .and(type('unknown[] <= 4'))
    .describe('list of order legs (<= 4)'),
  'limit_price?': type('string').describe(
    'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
  ),
  'notional?': type('string').describe(
    'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
  ),
  'order_class?': OrderClassSchema,
  'position_intent?': PositionIntentSchema,
  'qty?': type('string').describe(
    '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
  ),
  'side?': OrderSideSchema,
  'source?': 'string',
  'stop_loss?': type({ 'limit_price?': 'string', 'stop_price?': 'string' }).describe(
    'Takes in a string/number values for stop_price and limit_price',
  ),
  'stop_price?': type('string').describe('Required if type is stop or stop_limit'),
  'subtag?': 'string',
  'swap_fee_bps?': 'string',
  'symbol?': type('string').describe(
    'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
  ),
  'take_profit?': type({ 'limit_price?': 'string' }).describe(
    'Takes in a string/number value for limit_price',
  ),
  time_in_force: TimeInForceSchema,
  'trail_percent?': type('string').describe(
    'If type is trailing_stop, then one of trail_price or trail_percent is required',
  ),
  'trail_price?': type('string').describe(
    'If type is trailing_stop, then one of trail_price or trail_percent is required',
  ),
  type: OrderTypeSchema,
})

export type CreateOrderRequest = typeof CreateOrderRequestSchema.infer

export const SettlementTransferSchema = type({
  instant_transfer_id: 'string.uuid',
  transmitter_info: TransmitterInfoSchema,
})

export type SettlementTransfer = typeof SettlementTransferSchema.infer

export const CreateSettlementRequestSchema = type({
  'additional_info?': type('string').describe(
    'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
  ),
  transfers: type(SettlementTransferSchema).array(),
}).describe(
  'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account as well as the transmitter information.\n',
)

export type CreateSettlementRequest = typeof CreateSettlementRequestSchema.infer

export const CreateSimulatedIncomingWireRequestSchema = type({
  amount: type('string').describe('Amount of the incoming wire. Must be greater than 0.'),
  'currency?': CurrencySchema,
  'delay_until?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Accepted and returned in the response, but not currently used. The wire is processed on the next worker run regardless of this value.',
    ),
  wire_instructions: type('string')
    .and(/FFC [0-9A-Za-z]{4}[-\s]?[0-9A-Za-z]{9}/)
    .describe(
      'Must contain an FFC (For Further Credit) string identifying the destination account, in the form `FFC <correspondent>-<account_number>`. The hyphen can also be a space or omitted. Text before or after the FFC string is ignored.\n\n`<correspondent>` must be your 4-character correspondent code, and `<account_number>` must be the 9-character account number of one of your accounts. Only the first 9 characters after the correspondent code are read as the account number.',
    ),
}).describe(
  'Request body for simulating an incoming wire transfer in the sandbox environment.\n\n`currency` defaults to `USD` when omitted and must match the base currency of the destination account. Supported currencies are `AUD`, `CAD`, `CHF`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `TRY`, and `USD`. Other currencies are rejected with `422`.',
)

export type CreateSimulatedIncomingWireRequest =
  typeof CreateSimulatedIncomingWireRequestSchema.infer

export const TransferDirectionSchema = type("'INCOMING' | 'OUTGOING'").describe(
  "- **INCOMING**\nFunds incoming to user's account (deposit).\n- **OUTGOING**\nFunds outgoing from user's account (withdrawal).\n",
)

export type TransferDirection = typeof TransferDirectionSchema.infer

export const FeePaymentMethodSchema = type("'user' | 'invoice'").describe(
  'Only outgoing wire fees are currently supported for automated processing.\n\n\n**user**\tThe end user will pay any applicable fees\n**invoice**\tAny applicable fees will be billed to the client in the following monthly invoice',
)

export type FeePaymentMethod = typeof FeePaymentMethodSchema.infer

export const TransferIRATaxWithholdingSchema = type({
  'fed_pct?': 'string',
  'state_pct?': 'string',
})

export type TransferIRATaxWithholding = typeof TransferIRATaxWithholdingSchema.infer

export const TransferIRASchema = type({
  'distribution_reason?': 'string',
  'tax_withholding?': TransferIRATaxWithholdingSchema,
  'tax_year?': 'string',
}).describe('This field is used for IRA Account only')

export type TransferIRA = typeof TransferIRASchema.infer

export const TransferTypeSchema = type("'ach' | 'wire'").describe(
  '- **ach**\nTransfer via ACH (US Only). Supports both `INCOMING` (deposit) and `OUTGOING` (withdrawal) directions.\n- **wire**\nTransfer via wire. `OUTGOING` (withdrawal) only.\n',
)

export type TransferType = typeof TransferTypeSchema.infer

export const CreateTransferRequestSchema = type({
  'additional_information?': type('string | null').describe(
    'Additional details for when type = `wire`',
  ),
  amount: type('string').describe('Must be > 0.00'),
  'bank_id?': type('string.uuid').describe(
    'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
  ),
  direction: TransferDirectionSchema,
  'fee_payment_method?': FeePaymentMethodSchema,
  'ira?': TransferIRASchema,
  'relationship_id?': type('string.uuid').describe(
    'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
  ),
  transfer_type: TransferTypeSchema,
}).describe(
  '[See main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#creating-a-transfer-entity)',
)

export type CreateTransferRequest = typeof CreateTransferRequestSchema.infer

export const CreateWatchlistRequestSchema = type({
  name: type('string').describe('The watchlist name'),
  symbols: type('string[]').describe(
    'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
  ),
}).describe(
  'This model represents the fields you can specify when Creating or Updating/Replacing a Watchlist',
)

export type CreateWatchlistRequest = typeof CreateWatchlistRequestSchema.infer

export const CryptoTransferStatusSchema = type("'PROCESSING' | 'FAILED' | 'COMPLETE'")

export type CryptoTransferStatus = typeof CryptoTransferStatusSchema.infer

export const CryptoTransferSchema = type({
  'amount?': type('string').describe(
    'Amount of transfer denominated in the underlying crypto asset',
  ),
  'asset?': type('string').describe('Symbol of crypto asset for given transfer (e.g. BTC)'),
  'chain?': type('string').describe('Underlying network for given transfer'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when transfer was created'),
  'direction?': TransferDirectionSchema,
  'fees?': 'string',
  'from_address?': type('string').describe('Originating address of the transfer'),
  'id?': type('string.uuid').describe('The crypto transfer ID'),
  'network_fee?': 'string',
  'status?': CryptoTransferStatusSchema,
  'to_address?': type('string').describe('Destination address of the transfer'),
  'tx_hash?': type('string').describe('On-chain transaction hash (e.g. 0xabc...xyz)'),
  'usd_value?': type('string').describe('Equivalent USD value at time of transfer'),
}).describe(
  "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
)

export type CryptoTransfer = typeof CryptoTransferSchema.infer

export const CryptoWalletSchema = type({
  'address?': 'string',
  'chain?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp (RFC3339) of account creation.'),
})

export type CryptoWallet = typeof CryptoWalletSchema.infer

export const DailyCashInterestSchema = type({
  'account_accrued_interest?': 'string',
  'account_id?': 'string.uuid',
  'account_rate_bps?': 'number.integer',
  'apr_tier_id?': 'string.uuid',
  'apr_tier_name?': 'string',
  'cash_balance?': 'string',
  'correspondent_fee?': 'string',
  'correspondent_rate_bps?': 'number.integer',
  'currency?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type DailyCashInterest = typeof DailyCashInterestSchema.infer

export const DailyTradingLimitSchema = type({
  'cash_held?': type('string').describe(
    'Cash reserved for open cash-secured put positions. Only present in the response when the correspondent has at least one open cash-secured put; the field is omitted from the response otherwise (including for options-enabled correspondents with no open cash-secured puts).',
  ),
  'correspondent?': type('string').describe('The correspondent code the limits apply to.'),
  'daily_net_limit?': type('string').describe(
    'The daily net buying limit for the correspondent; further buying is halted once the in_use_limit limit reaches this value.',
  ),
  'executed_buys?': type('string').describe(
    'Cumulative cash value of executed buy activity contributing to the in-use limit since the last reset.',
  ),
  'executed_sells?': type('string').describe(
    'Cumulative cash value of executed sell activity offsetting the in-use limit since the last reset.',
  ),
  'in_use_limit?': type('string').describe(
    'Real-time net amount currently consuming the daily limit. Equal to `executed_buys` − `executed_sells` + `open_buys` − `open_sells` (+ `cash_held` when a cash-secured put is open). Resets at the start of the next trading day at 8.00 PM ET.',
  ),
  'open_buys?': type('string').describe(
    'Reserved cash value of currently open buy orders (limit price for limit orders, notional or estimated mid for market orders) contributing to the in-use limit.',
  ),
  'open_sells?': type('string').describe(
    'Reserved cash value of currently open sell orders offsetting the in-use limit.',
  ),
}).describe(
  'Correspondent-level daily net buying limit and the real-time amount currently consuming it.',
)

export type DailyTradingLimit = typeof DailyTradingLimitSchema.infer

export const DemoFundingTransferSchema = type({
  'amount?': 'string',
  'currency?': 'string',
  'receiver_account_number?': 'string',
  'receiver_routing_code?': 'string',
})

export type DemoFundingTransfer = typeof DemoFundingTransferSchema.infer

export const DoNotExerciseRequestSchema = type({}).describe(
  'Request to submit a do-not-exercise (DNE) instruction for an option contract for an account.\nThe request body is empty. A successful request will mark the entire position as do not exercise.',
)

export type DoNotExerciseRequest = typeof DoNotExerciseRequestSchema.infer

export const DoNotExerciseResponseSchema = type({}).describe(
  'Response to a do-not-exercise request.\nA 200 response indicates that the entire position is set as do not exercise.\nThe response body is empty.',
)

export type DoNotExerciseResponse = typeof DoNotExerciseResponseSchema.infer

export const EoDCashInterestReportResponseSchema = type({
  'interest?': type(DailyCashInterestSchema).array(),
  'next_page_token?': 'string | null',
})

export type EoDCashInterestReportResponse = typeof EoDCashInterestReportResponseSchema.infer

export const ErrorSchema = type({
  code: type('number').describe(
    'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
  ),
  message: type('string').describe('Human-readable reason for the rejection.'),
})

export type Error = typeof ErrorSchema.infer

export const ExerciseRequestSchema = type({
  'commission?': type('string').describe(
    'The commission you want to collect from the user. (notional amount)',
  ),
  'qty?': type('string').describe(
    'The number of contracts to exercise. If not provided, all contracts will be exercised.',
  ),
}).describe(
  'Request to exercise an option contract for an account.\nThis can be omitted or left empty, but it also allows for optionally charging a commission for exercising or\nspecifying a specific quantity of contracts to exercise (rather than the full quantity of contracts held).',
)

export type ExerciseRequest = typeof ExerciseRequestSchema.infer

export const ExerciseResponseSchema = type({
  'qty_exercised?': type('string').describe('The total quantity of contracts exercised.'),
  'qty_remaining?': type('string').describe(
    'The total quantity of contracts remaining after the exercise.',
  ),
}).describe(
  'Response to an exercise request.\nThis will return the total quantity of contracts exercised as well as the quantity of remaining contracts.',
)

export type ExerciseResponse = typeof ExerciseResponseSchema.infer

export const FPSLInterestSchema = type({
  customer: type('string').describe('The interest accrued by the customer.'),
  partner: type('string').describe('The interest accrued by the partner.'),
}).describe(
  'FPSL interest split between the customer and the partner.\nInterest may be adjusted retroactively at any time until interests are finalized for the month.\n',
)

export type FPSLInterest = typeof FPSLInterestSchema.infer

export const FPSLAnalyticsLoansResponseSchema = type({
  account_number: type('string').describe("Account's number at Alpaca"),
  in_progress_lending_activities: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of FPSL lending activities currently in progress for the account.'),
  interest: FPSLInterestSchema.describe(
    'The accumulated interest totals for all loans in the date range.\nTotals may be adjusted retroactively at any time until interests are finalized for the month.\n',
  ),
  total_lending_activities: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total number of FPSL lending activities for the account within the specified date range.',
    ),
}).describe(
  'Aggregated FPSL interest and loan-activity counts for one account over a date range.\n',
)

export type FPSLAnalyticsLoansResponse = typeof FPSLAnalyticsLoansResponseSchema.infer

export const FPSLErrorSchema = type({ 'message?': 'string' }).describe('FPSL API error response')

export type FPSLError = typeof FPSLErrorSchema.infer

export const FPSLLoanSchema = type({
  account_id: type('string').describe("Account's ID at Alpaca"),
  account_number: type('string').describe("Account's number at Alpaca"),
  collateral: type('string').describe('The collateral posted for the loan.'),
  correspondent: type('string').describe("Account's correspondent"),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'interest?': FPSLInterestSchema.describe(
    "The loan's interest details.\nPlease note that the object might not be set if interest has not yet been calculated for the loan.\nAdditionally, interest details may be adjusted retroactively at any time until interests are finalized for the month.\nThe loan's changed `updated_at` field can indicate such an adjustment.\n",
  ),
  market_value: type('string').describe('The total market value of the shares on loan.'),
  quantity: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of shares in the loan. This may be less than the total number of eligible shares held by the account.',
    ),
  symbol: type('string').describe('Stock/Ticker symbol of a stock or security'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp of the last update to this loan in RFC-3339 format with microsecond precision with timezone.\nAn updated value may indicate adjusted interest values.\n',
  ),
}).describe('A loan of a security by an account on a date.')

export type FPSLLoan = typeof FPSLLoanSchema.infer

export const FPSLTierSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp the FPSL tier was created, in RFC 3339 format.'),
  'customer_split?': type('number').describe(
    'Percentage of the customer split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
  ),
  'id?': type('string.uuid').describe('The unique identifier of the FPSL tier'),
  'market?': type('string').describe('The market of the FPSL tier'),
  'partner_split?': type('number').describe(
    'Percentage of the partner split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
  ),
  'tier_name?': type('string').describe('The name of the FPSL tier'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the last update to the FPSL tier, in RFC 3339 format.'),
})

export type FPSLTier = typeof FPSLTierSchema.infer

export const FeePaymentTypeSchema = type("'invoice'").describe('Status:\n * `invoice`\n')

export type FeePaymentType = typeof FeePaymentTypeSchema.infer

export const FeeTypeSchema = type(
  "'withdrawal_fee' | 'fx_fee' | 'network_fee' | 'deposit_fee' | 'ach_return_fee' | 'parnter_fee' | 'alpaca_fee'",
).describe(
  'Status:\n  * `withdrawal_fee`: Withdrawal fee\n  * `fx_fee`: FX Fee\n  * `network_fee`\n  * `deposit_fee`\n  * `ach_return_fee`\n  * `parnter_fee`\n  * `alpaca_fee`\n',
)

export type FeeType = typeof FeeTypeSchema.infer

export const FundingDetailRoutingCodeTypeSchema = type(
  "'BIC' | 'ACH_ROUTING' | 'ABA' | 'ROUTING' | 'SORT_CODE'",
).describe(
  'Status:\n * `BIC`: bic_swift\n * `ACH`: ach_routing_code\n * `ABA`: aba\n * `ROUTING`: routing_code\n * `SORT_CODE`: sort_code\n',
)

export type FundingDetailRoutingCodeType = typeof FundingDetailRoutingCodeTypeSchema.infer

export const FundingDetailSchema = type({
  'account_holder_name?': 'string',
  'account_number?': 'string',
  'account_number_type?': 'string',
  'bank_address?': 'string',
  'bank_country?': 'string',
  'bank_name?': 'string',
  'currency?': 'string',
  'payment_type?': FundingDetailPaymentTypeSchema,
  'routing_code?': 'string',
  'routing_code_type?': FundingDetailRoutingCodeTypeSchema,
}).describe(
  'Gets funding details that can be used to settle and collect funds in each available currency.\n',
)

export type FundingDetail = typeof FundingDetailSchema.infer

export const FundingWalletRecipientBankSchema = type({
  'account_number?': type('string').describe('Bank account number.'),
  'bic_swift?': type('string').describe('BIC/SWIFT code'),
  'city?': type('string').describe('City'),
  'company_name?': 'string',
  'country?': type('string').describe('Two-letter ISO country code.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the beneficiary record was created.'),
  'currency?': type('string').describe(
    "Currency in which money is held in the beneficiary's bank account. Three-digit currency code.",
  ),
  'first_name?': 'string',
  'iban?': type('string').describe('IBAN code'),
  'id?': 'string.uuid',
  'last_name?': 'string',
  'payment_types?': type(FundingDetailPaymentTypeSchema).array(),
  'postal_code?': type('string').describe('Postal code'),
  'routing_code?': type('string').describe('Value for "routing_code_type".'),
  'routing_code_type?': type('string').describe('Local payment routing system.'),
  'state_or_province?': type('string').describe('State or province.'),
  'street_address?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the beneficiary record was last updated.'),
})

export type FundingWalletRecipientBank = typeof FundingWalletRecipientBankSchema.infer

export const FundingWalletTransferDirectionSchema = type("'incoming' | 'outgoing'").describe(
  'Status:\n * `incoming`: incoming amount\n * `outgoing`: outgoing amount\n',
)

export type FundingWalletTransferDirection = typeof FundingWalletTransferDirectionSchema.infer

export const TransferFeeSchema = type({
  amount: 'string',
  currency: CurrencySchema,
  payment_type: FeePaymentTypeSchema,
  type: FeeTypeSchema,
})

export type TransferFee = typeof TransferFeeSchema.infer

export const FundingWalletTransferStatusSchema = type(
  "'PENDING' | 'CANCELED' | 'EXECUTED' | 'FAILED' | 'COMPLETE'",
).describe(
  'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETE`: Transfer has settled\n',
)

export type FundingWalletTransferStatus = typeof FundingWalletTransferStatusSchema.infer

export const UsdSchema = type({ amount: 'string' })

export type Usd = typeof UsdSchema.infer

export const FundingWalletTransferSchema = type({
  'account_id?': 'string.uuid',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'direction?': FundingWalletTransferDirectionSchema,
  'fees?': type(TransferFeeSchema).array(),
  'id?': 'string.uuid',
  'original_amount?': type('string').describe(
    '**Deprecation notice:**\nUse `total_amount` for the actual amount debited from the account.\n\nSince: 2026-09-22\nSunset: 2026-12-21\n\n---\n\nThe amount you should expect to receive, calculated as requested amount - fees.',
  ),
  'original_currency?': type('string').describe(
    'The currency of the withdrawn amount, 3-letter ISO code',
  ),
  'payment_type?': FundingDetailPaymentTypeSchema,
  'requested_amount?': type('string').describe(
    'The amount requested when the transfer was created.',
  ),
  'status?': FundingWalletTransferStatusSchema,
  'total_amount?': type('string').describe(
    'The total amount moved for the transfer. For outgoing transfers with fees added on top, this is the requested amount plus fees (the total debited from the account). For fee-inclusive outgoing withdrawals, fees are taken out of the requested amount, so this equals requested_amount. For incoming transfers, this is the requested amount credited to the account.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'usd?': UsdSchema,
})

export type FundingWalletTransfer = typeof FundingWalletTransferSchema.infer

export const IFFeeTypeSchema = type("'partner' | 'alpaca'").describe(
  'Status:\n * `partner`: The fee on a transfer that was allocated to the partner\n * `alpaca`: The fee on a transfer that was allocated to Alpaca\n',
)

export type IFFeeType = typeof IFFeeTypeSchema.infer

export const IFFeeSchema = type({ amount: 'string', id: 'string.uuid', type: IFFeeTypeSchema })

export type IFFee = typeof IFFeeSchema.infer

export const IPOEventSchema = type({
  'account_id?': type('string.uuid').describe(
    'The account this event applies to. Only populated for `Allocation` events; omitted for system-wide verbs (`Offering`, `OfferingUpdate`, `Prospectus`, `SixtyMinMail`, `OfferingCancellation`).\n',
  ),
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp the event was emitted by the streaming service.'),
  'correspondent?': type('string').describe(
    'The correspondent that owns the account. Only populated for `Allocation` events.\n',
  ),
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'Lexically sortable, monotonically increasing identifier for this event. Use this value with `since_id`/`until_id` to resume the stream from a known point.',
  ),
  offering_reference: type('string').describe(
    'The IPO offering this event refers to. Use this value with `GET /v1/ipos/{offering_reference}` to fetch the full offering metadata.\n',
  ),
  'payload?': type({}).describe(
    'Verb-specific payload. The shape varies by `verb` - see schema description and `components/examples` for the structure of each. **Omitted entirely for `OfferingCancellation`.**\n',
  ),
  received_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Timestamp the upstream event was first received by Alpaca's IPO ingestion pipeline (before fanout).",
  ),
  verb: type(
    "'Allocation' | 'Offering' | 'OfferingUpdate' | 'Prospectus' | 'SixtyMinMail' | 'OfferingCancellation'",
  ).describe('The IPO event type. Determines the shape of `payload`.'),
}).describe(
  'Represents an IPO offering lifecycle event delivered over the IPO events streaming API (`/v2/events/ipos`).\n\nIPO events come in six `verb` types:\n- **`Offering`** - initial publication of an offering. The `payload` carries `name`, `available_to_order`, `ticker_symbol`, `min_price`, `max_price` (and optional `source`).\n- **`OfferingUpdate`** - update to a previously published offering. The `payload` shape is identical to `Offering`.\n- **`Prospectus`** - prospectus document is now available. The `payload` carries `prospectus_url` and `subject`.\n- **`SixtyMinMail`** - 60-minute pricing window has opened, no new orders accepted. The `payload` carries `sixty_minute_expiration_time` and `subject`.\n- **`Allocation`** - final allocation result for a specific account. The `payload` carries `cusip_id`, `final_price`, `allocated_shares`, `allocated_amount`, `subject`. **This is the only verb that is account-scoped**: `account_id` and `correspondent` are populated.\n- **`OfferingCancellation`** - offering was cancelled. **No `payload` is present.**\n\nSee the example payloads below for a concrete example per verb.\n',
)

export type IPOEvent = typeof IPOEventSchema.infer

export const IPOOfferingSchema = type({
  'anticipated_shares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Anticipated total share count for the offering, when known.'),
  availability: type("'available' | 'not_available' | 'closed'").describe(
    'Whether the offering is currently accepting orders.\n- `available` - accepting new orders.\n- `not_available` - not yet open for orders.\n- `closed` - no longer accepting orders.\n\nNote: the IPO Events Stream uses a different casing for the analogous `payload.available_to_order` field on `Offering`/`OfferingUpdate` events (`Available`, `NotAvailable`, `Closed`).\n',
  ),
  'cusip_id?': type('string').describe('CUSIP identifier of the offering.'),
  'description?': type('string').describe(
    'A longer human-readable description of the offering, when available.',
  ),
  ipo_reference: type('string').describe(
    'The unique offering identifier used across the IPO Events Stream and `/v1/ipos/{offering_reference}`. Note that this value is also used as the path parameter, where it is named `offering_reference`.\n',
  ),
  'logo_small?': type('string').describe('URL to a small logo asset for the issuer.'),
  max_price: type('string').describe('Upper bound of the indicated price range.'),
  'max_ticket_size?': type('string').describe('Maximum allowed order amount.'),
  min_price: type('string').describe('Lower bound of the indicated price range.'),
  'min_ticket_size?': type('string').describe('Minimum allowed order amount.'),
  name: type('string').describe('The official name of the offering.'),
  no_new_orders: type('boolean').describe(
    'When `true`, the offering is in its 60-minute pricing window and is not accepting new orders. This mirrors the `SixtyMinMail` event on the IPO Events Stream.\n',
  ),
  offering_type: type('string').describe('The type of offering. Currently always `IPO`.'),
  'prospectus_url?': type('string').describe(
    'URL to the prospectus document. Mirrors the `prospectus_url` payload of the corresponding `Prospectus` event on the IPO Events Stream.\n',
  ),
  'settlement_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Anticipated settlement date.'),
  'ticker_symbol?': type('string').describe(
    'The ticker symbol that will be used once the security begins trading on the secondary market.',
  ),
  'trade_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Anticipated first trading date on the secondary market.'),
  'underwriters?': type('string[]').describe(
    'List of underwriter names participating in the offering.',
  ),
  'unit_step_size?': type('string').describe(
    'The minimum increment in which order quantities can be specified.',
  ),
}).describe(
  'An IPO (Initial Public Offering) offering exposed via the IPO discovery REST API. Returned by `GET /v1/ipos` and `GET /v1/ipos/{offering_reference}`.\n\nMost IPO lifecycle changes (new offerings, prospectus availability, 60-minute mail, allocations, cancellations) are pushed in real time over the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
)

export type IPOOffering = typeof IPOOfferingSchema.infer

export const IPOOfferingListResponseSchema = type({
  data: type(IPOOfferingSchema).array().describe('The page of IPO offerings matching the query.'),
  next_page_token: type('string | null').describe(
    'Opaque cursor for the next page of results. When `null`, there are no further pages. Pass this value back as the `page_token` query parameter to fetch the next page.\n',
  ),
}).describe('Wrapper response returned by `GET /v1/ipos`.')

export type IPOOfferingListResponse = typeof IPOOfferingListResponseSchema.infer

export const IPOOfferingResponseSchema = type({ data: IPOOfferingSchema }).describe(
  'Wrapper response returned by `GET /v1/ipos/{offering_reference}`.',
)

export type IPOOfferingResponse = typeof IPOOfferingResponseSchema.infer

export const InstantFundingStatusSchema = type(
  "'PENDING' | 'CANCELED' | 'EXECUTED' | 'FAILED' | 'COMPLETED'",
).describe(
  'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `EXECUTED`: All fees (including Partner fee) are transacted\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETED`: All transactions are settled\n',
)

export type InstantFundingStatus = typeof InstantFundingStatusSchema.infer

export const InterestSchema = type({
  amount: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  id: 'string.uuid',
  reconciled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  status: InstantFundingStatusSchema,
})

export type Interest = typeof InterestSchema.infer

export const InstantFundingSchema = type({
  account_no: 'string',
  amount: 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  deadline: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  fees: type(IFFeeSchema).array(),
  id: 'string.uuid',
  interests: type(InterestSchema).array(),
  remaining_payable: 'string',
  source_account_no: 'string',
  status: InstantFundingStatusSchema,
  system_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  total_interest: 'string',
})

export type InstantFunding = typeof InstantFundingSchema.infer

export const IssueOAuthTokenResponseSchema = type({
  access_token: type('string').describe('OAuth token'),
  scope: type('string').describe("Token's scope"),
  token_type: type("'Bearer'").describe('Always `Bearer`'),
}).describe('')

export type IssueOAuthTokenResponse = typeof IssueOAuthTokenResponseSchema.infer

export const JITLedgerAccountSchema = type({
  'created_at?': type('string').describe('Creation time in UNIX format'),
  'id?': type('string').describe('The ledger ID'),
  'ledger_name?': type('string').describe('The ledger name'),
  'status?': 'string',
})

export type JITLedgerAccount = typeof JITLedgerAccountSchema.infer

export const JITReportDownloadURLSchema = type({
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the signed URL expires.'),
  filename: type('string').describe('Name of the generated report file.'),
  url: type('string.url').describe('Temporary signed URL used to download the report.'),
})

export type JITReportDownloadURL = typeof JITReportDownloadURLSchema.infer

export const JITReportTypeSchema = type(
  "'detail' | 'detail_v2' | 'net_summary' | 'net_summary_v2' | 'net_payment' | 'net_payment_final' | 'gross_summary' | 'gross_summary_v2' | 'gross_payment' | 'gross_payment_final' | 'obligation' | 'obligation_v2' | 'settlement' | 'balance' | 'summary' | 'payment'",
).describe(
  "Report file to retrieve. Availability depends on the correspondent's JIT configuration. The `_v2` suffix identifies a file format, not JIT generation v2.",
)

export type JITReportType = typeof JITReportTypeSchema.infer

export const JournalSchema = type(type(JNLCSchema).and({ entry_type: "'JNLC'" }))
  .or(type(JNLSSchema).and({ entry_type: "'JNLS'" }))
  .describe('Represents a cash or securities transfer between accounts, selected by `entry_type`.')

export type Journal = typeof JournalSchema.infer

export const JournalStatusFromSchema = type(JournalStatusSchema)
  .or("''")
  .describe(
    'Previous journal status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
  )

export type JournalStatusFrom = typeof JournalStatusFromSchema.infer

export const JournalStatusEventSchema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timestamp of event'),
  entry_type: JournalEntryTypeSchema,
  'event_id?': type('number.integer').describe(
    'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
  ),
  event_ulid: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'lexically sortable, monotonically increasing character array',
  ),
  journal_id: type('string.uuid').describe('The UUID of the related Journal'),
  status_from: JournalStatusFromSchema,
  status_to: JournalStatusSchema,
}).describe("Represents a change in a Journal's status, sent over the events streaming api.\n")

export type JournalStatusEvent = typeof JournalStatusEventSchema.infer

export const JournalStatusEventV2Schema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timestamp of event'),
  'batch_error_message?': type('string').describe(
    'If journal submitted in batch (that is, idempotency_key_type is batch), this is the error message of the batch journal execution.',
  ),
  'description?': type('string').describe('The description of the journal event when submitted'),
  entry_type: JournalEntryTypeSchema,
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'lexically sortable, monotonically increasing character array',
  ),
  'idempotency_key?': type('string.uuid').describe('The idempotency key of the journal event'),
  'idempotency_key_type?': type("'single' | 'batch'").describe('The type of idempotency key'),
  journal_id: type('string.uuid').describe('The UUID of the related Journal'),
  status_from: JournalStatusFromSchema,
  status_to: JournalStatusSchema,
}).describe("Represents a change in a Journal's status, sent over the events streaming api.\n")

export type JournalStatusEventV2 = typeof JournalStatusEventV2Schema.infer

export const ListAPRTiersResponseSchema = type({
  'apr_tiers?': type(APRTierSchema)
    .array()
    .describe('All configured APR tiers available for assignment to accounts'),
}).describe('Response to a successful request for a list of APR tiers.\n')

export type ListAPRTiersResponse = typeof ListAPRTiersResponseSchema.infer

export const ListFPSLLoansResponseSchema = type({
  loans: type(FPSLLoanSchema).array().describe('All FPSL loans matching the filter criteria'),
  next_page_token: type('string | null').describe(
    'The token to use to retrieve the next page of results. If `null`, there are no more pages.\n',
  ),
}).describe('Response to a successful request for a list of FPSL loans.\n')

export type ListFPSLLoansResponse = typeof ListFPSLLoansResponseSchema.infer

export const ListFundingDetailsSchema = type({
  'funding_details?': type(FundingDetailSchema).array(),
})

export type ListFundingDetails = typeof ListFundingDetailsSchema.infer

export const ListSortBySchema = type("'created_at' | 'amount' | 'deadline'")

export type ListSortBy = typeof ListSortBySchema.infer

export const ListTransfersResponseSchema = type({
  'transfers?': type(FundingWalletTransferSchema).array(),
})

export type ListTransfersResponse = typeof ListTransfersResponseSchema.infer

export const NextPageTokenSchema = type('string | null').describe(
  'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
)

export type NextPageToken = typeof NextPageTokenSchema.infer

export const NonTradeActivityEventSchema = type({
  account_id: type('string.uuid').describe('Account UUID'),
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of when the event was emitted'),
  'cusip?': type('string').describe(
    'CUSIP the event is associated with, not present when no CUSIP is applicable',
  ),
  description: type('string').describe(
    'Additional information about the event, empty string if not applicable',
  ),
  entry_type: type('string').describe('Type of entry for e.g JNLC, FEE, INT, DIVNRA etc'),
  'event_id?': type('number.integer').describe('Monotonically increasing 64bit integer'),
  event_ulid: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'lexically sortable, monotonically increasing character array',
  ),
  id: type('string.uuid').describe('Record UUID'),
  net_amount: type('number').describe('Net amount if applicable, 0 otherwise'),
  'per_share_amount?': type('number').describe('Per share amount if applicable'),
  'price?': type('string').describe('Price if applicable.'),
  'qty?': type('number').describe('Quantity of the stock affected. 0 for cash events'),
  settle_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of settlement if applicable'),
  'status?': type("'executed' | 'correct' | 'canceled' | 'pending'").describe(
    'Status of the event. `pending` is an internal/preprocessing status for journal-type NTAs and is only emitted when the subscriber opts in with `include_preprocessing=true`.\n',
  ),
  'symbol?': type('string').describe(
    'Symbol the event is associated with, empty string when no symbol is applicable',
  ),
  system_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of the event recorded in the system'),
}).describe('Represents a non-trade activity SSE event')

export type NonTradeActivityEvent = typeof NonTradeActivityEventSchema.infer

export const OAuthTokenRequestSchema = type({
  account_id: type('string.uuid').describe('end-user account ID'),
  client_id: type('string').describe('OAuth client ID'),
  client_secret: type('string').describe('OAuth client secret'),
  redirect_uri: type('string').describe('redirect URI for the OAuth flow'),
  scope: type('string').describe('scopes requested by the OAuth flow'),
}).describe('This model is used for both the Issue and Authorize OAuth token routes')

export type OAuthTokenRequest = typeof OAuthTokenRequestSchema.infer

export const OathClientResponseSchema = type({
  'client_id?': type('string').describe('OAuth client id'),
  'description?': 'string',
  'live_trading_approved?': 'boolean',
  'name?': type('string').describe('Broker name (your name)'),
  'privacy_policy?': type('string').describe('URL of Privacy Policy'),
  'redirect_uri?': 'string[]',
  'status?': type("'ACTIVE' | 'DISABLED'").describe('ACTIVE or DISABLED'),
  'terms_of_use?': type('string').describe('URL of Terms of Use'),
  'url?': 'string',
})

export type OathClientResponse = typeof OathClientResponseSchema.infer

export const OnfidoSDKOutcomeSchema = type(
  "'NOT_STARTED' | 'USER_EXITED' | 'SDK_ERROR' | 'USER_COMPLETED'",
).describe(
  '"NOT_STARTED"\tThe user has not started the SDK flow yet. outcome is set to this default value upon token generation\n"USER_EXITED"\tThe user exited the SDK flow\n"SDK_ERROR"\tAn error occurred in the SDK flow\n"USER_COMPLETED"\tThe user completed the SDK flow',
)

export type OnfidoSDKOutcome = typeof OnfidoSDKOutcomeSchema.infer

export const OptionDeliverableSchema = type({
  allocation_percentage: type('string').describe(
    'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
  ),
  amount: type('string').describe(
    'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
  ),
  'asset_id?': type('string').describe(
    'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
  ),
  delayed_settlement: type('boolean').describe(
    'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
  ),
  settlement_method: type("'BTOB' | 'CADF' | 'CAFX' | 'CCC'").describe(
    'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
  ),
  settlement_type: type("'T+0' | 'T+1' | 'T+2' | 'T+3' | 'T+4' | 'T+5'").describe(
    'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
  ),
  symbol: type('string').describe(
    'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
  ),
  type: type("'cash' | 'equity'").describe(
    'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
  ),
})

export type OptionDeliverable = typeof OptionDeliverableSchema.infer

export const OptionContractSchema = type({
  'close_price?': type('string').describe('The close price of the option contract.'),
  'close_price_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the close price data.'),
  'deliverables?': type(OptionDeliverableSchema)
    .array()
    .describe(
      'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
    ),
  expiration_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The expiration date of the option contract.'),
  id: type('string').describe('The unique identifier of the option contract.'),
  multiplier: type('string').describe(
    'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
  ),
  name: type('string').describe('The name of the option contract.'),
  'open_interest?': type('string').describe('The open interest of the option contract.'),
  'open_interest_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the open interest data.'),
  ppind: type('boolean').describe(
    'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
  ),
  'root_symbol?': type('string').describe('The root symbol of the option contract.'),
  size: type('string').describe(
    'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
  ),
  status: type("'active' | 'inactive'").describe('The status of the option contract.'),
  strike_price: type('string').describe('The strike price of the option contract.'),
  style: type("'american' | 'european'").describe('The style of the option contract.'),
  symbol: type('string').describe('The symbol representing the option contract.'),
  tradable: type('boolean').describe('Indicates whether the option contract is tradable.'),
  type: type("'call' | 'put'").describe('The type of the option contract.'),
  underlying_asset_id: type('string').describe('The unique identifier of the underlying asset.'),
  underlying_symbol: type('string').describe('The underlying symbol of the option contract.'),
})

export type OptionContract = typeof OptionContractSchema.infer

export const OptionsApprovalRequestSchema = type({
  'level?': type('1 | 2 | 3').describe(
    'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
  ),
})

export type OptionsApprovalRequest = typeof OptionsApprovalRequestSchema.infer

export const OptionsApprovalStatusSchema = type(
  "'PENDING' | 'APPROVED' | 'LOWER_LEVEL_APPROVED' | 'REJECTED'",
).describe(
  'The request status.\n- PENDING: The request is under review.\n- APPROVED: The request has been successfully approved, the account is now able to trade options.\n- LOWER_LEVEL_APPROVED: The request has been approved for a level lower than the requested one.\n- REJECTED: The request has been rejected.\n',
)

export type OptionsApprovalStatus = typeof OptionsApprovalStatusSchema.infer

export const OptionsApprovalResponseSchema = type({
  'account_id?': type('string.uuid').describe('The account ID.'),
  'approved_level?': type('0 | 1 | 2 | 3').describe(
    'The option trading level approved for this request. Only present once the request has completed processing.\nNote that a subsequent request may be approved for a different level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles."\n',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the request was submitted.'),
  'id?': type('string.uuid').describe('The request ID.'),
  'requested_level?': type('0 | 1 | 2 | 3').describe(
    'The request option trading level. 0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
  ),
  'requester?': type("'CORRESPONDENT' | 'ALPACA_ADMIN'").describe(
    'The requester of the options approval request.',
  ),
  'status?': OptionsApprovalStatusSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the request was last updated.'),
})

export type OptionsApprovalResponse = typeof OptionsApprovalResponseSchema.infer

export const OptionsApprovalsListSchema = type({
  'next_page_token?': NextPageTokenSchema,
  'options_approvals?': type(OptionsApprovalResponseSchema)
    .array()
    .describe('An array of options approval requests.'),
}).describe('A list of options approval requests.')

export type OptionsApprovalsList = typeof OptionsApprovalsListSchema.infer

export const OrderGroupRoleSchema = type("'entry' | 'take_profit' | 'stop_loss'").describe(
  'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
)

export type OrderGroupRole = typeof OrderGroupRoleSchema.infer

export const OrderLegSchema = type({
  'asset_class?': AssetClassSchema,
  'asset_id?': type('string.uuid').describe(
    'The asset ID (For options this represents the option contract ID)',
  ),
  'canceled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Can be null'),
  'client_order_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Client unique order ID'),
  'commission?': type('string').describe(
    'The dollar value commission you want to charge the end user.',
  ),
  'commission_bps?': type('string').describe(
    '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
  ),
  'commission_type?': CommissionTypeSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when order was entered'),
  'expired_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Can be null'),
  'extended_hours?': 'boolean',
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Can be null'),
  'filled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time the order was filled. Can be null if not filled'),
  'filled_avg_price?': type('string | null').describe(
    'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
  ),
  'filled_qty?': type('string').describe('Filled quantity'),
  'group_id?': type('string.uuid').describe(
    'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
  ),
  'group_role?': OrderGroupRoleSchema,
  'hwm?': type('string | null').describe(
    'The highest (lowest) market price seen since the trailing stop order was submitted.',
  ),
  id: type('string.uuid').describe('Order ID generated by Alpaca'),
  'legs?': type(type(type(type({})).array()).and(type('unknown[] <= 0')))
    .or('null')
    .describe(
      'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
    ),
  'limit_price?': type('string | null').describe('Limit price'),
  'notional?': type('string | null').describe(
    'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
  ),
  'order_class?': OrderClassSchema,
  'order_type?': OrderTypeSchema,
  'position_intent?': PositionIntentSchema,
  'qty?': type('string | null').describe(
    'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
  ),
  'replaced_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Can be null'),
  'replaced_by?': type('string.uuid | null').describe(
    'The order ID that this order was replaced by. (Can be null)',
  ),
  'replaces?': type('string.uuid | null').describe(
    'The order ID that this order replaces. (Can be null)',
  ),
  'settlement_currency?': type('string').describe(
    'Settlement currency of the order. Omitted when the order has none.',
  ),
  'side?': OrderSideSchema,
  'status?': OrderStatusSchema,
  'stop_price?': type('string | null').describe('Stop price'),
  'submitted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
  ),
  'swap_fee_bps?': type('string').describe(
    'Fee in basis points on top swap rate charged by the correspondent on every order',
  ),
  'swap_rate?': type('string').describe(
    'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
  ),
  symbol: type('string').describe('The asset symbol'),
  'time_in_force?': TimeInForceSchema,
  'trail_percent?': type('string | null').describe(
    'The percent value away from the high water mark for trailing stop orders.',
  ),
  'trail_price?': type('string | null').describe(
    'The dollar value away from the high water mark for trailing stop orders.',
  ),
  'type?': OrderTypeSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time of most recent change to the order'),
  'usd?': type({}).describe(
    'Nested object to encompass the USD equivalent fields for the local currency fields',
  ),
})

export type OrderLeg = typeof OrderLegSchema.infer

export const OrderSchema = type({
  'asset_class?': AssetClassSchema,
  'asset_id?': type('string.uuid').describe(
    'The asset ID (For options this represents the option contract ID)',
  ),
  'cancel_requested_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when cancellation or bust was requested (if applicable)'),
  'canceled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Can be null'),
  'client_order_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Client unique order ID'),
  'commission?': type('string').describe('The dollar value commission for this order.'),
  'commission_bps?': type('string').describe(
    '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
  ),
  'commission_type?': CommissionTypeSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time when order was entered'),
  'expired_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Can be null'),
  'extended_hours?': 'boolean',
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Can be null'),
  'filled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time the order was filled. Can be null if not filled'),
  'filled_avg_price?': type('string | null').describe(
    'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
  ),
  'filled_qty?': type('string').describe('Filled quantity'),
  'group_id?': type('string.uuid').describe(
    'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
  ),
  'group_role?': OrderGroupRoleSchema,
  'hwm?': type('string | null').describe(
    'The highest (lowest) market price seen since the trailing stop order was submitted.',
  ),
  id: type('string.uuid').describe('Order ID generated by Alpaca'),
  'legs?': type(type(OrderLegSchema).array())
    .or('null')
    .describe(
      'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null.',
    ),
  'limit_price?': type('string | null').describe('Limit price'),
  'notional?': type('string | null').describe(
    'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
  ),
  'order_class?': OrderClassSchema,
  'order_type?': OrderTypeSchema,
  'position_intent?': PositionIntentSchema,
  'qty?': type('string | null').describe(
    'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
  ),
  'replaced_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Can be null'),
  'replaced_by?': type('string.uuid | null').describe(
    'The order ID that this order was replaced by. (Can be null)',
  ),
  'replaces?': type('string.uuid | null').describe(
    'The order ID that this order replaces. (Can be null)',
  ),
  'settlement_currency?': type('string').describe(
    'Settlement currency of the order. Omitted when the order has none.',
  ),
  'side?': OrderSideSchema,
  'status?': OrderStatusSchema,
  'stop_price?': type('string | null').describe('Stop price'),
  'submitted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
  ),
  'swap_fee_bps?': type('string').describe(
    'Fee in basis points on top swap rate charged by the correspondent on every order',
  ),
  'swap_rate?': type('string').describe(
    'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
  ),
  symbol: type('string').describe('The asset symbol'),
  'time_in_force?': TimeInForceSchema,
  'trail_percent?': type('string | null').describe(
    'The percent value away from the high water mark for trailing stop orders.',
  ),
  'trail_price?': type('string | null').describe(
    'The dollar value away from the high water mark for trailing stop orders.',
  ),
  'type?': OrderTypeSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time of most recent change to the order'),
  'usd?': type({}).describe(
    'Nested object to encompass the USD equivalent fields for the local currency fields',
  ),
})

export type Order = typeof OrderSchema.infer

export const OrderClosedResponseSchema = type({
  'body?': OrderSchema,
  id: type('string.uuid').describe('UUID of the order that was canceled'),
  status: type('number.integer').describe('Http status code for the attempt to close this Order'),
}).describe('Represents the result of asking the api to cancel an Order.\n')

export type OrderClosedResponse = typeof OrderClosedResponseSchema.infer

export const OvercontributedIRAAccountSchema = type({
  'account_id?': type('string').describe('The account id'),
  'tax_year?': type('number').describe('The tax year'),
  'total_contribution_amount?': type('number').describe('The total contribution amount'),
})

export type OvercontributedIRAAccount = typeof OvercontributedIRAAccountSchema.infer

export const PartyErrorResponseSchema = type({
  error: type(
    "'invalid_request' | 'not_found' | 'unauthorized' | 'forbidden' | 'internal_error' | 'party_not_found' | 'invalid_party_id' | 'email_in_use' | 'rate_limited'",
  ).describe('Machine-readable error code'),
  'error_description?': type('string').describe('Human-readable error description'),
  'fields?': type(
    type({
      'error?': type('string').describe('Error message associated with the field'),
      name: type('string').describe('Name of the invalid request field'),
    }),
  )
    .array()
    .describe('List of invalid request fields, if any'),
  '+': 'reject',
}).describe('Error response returned by party, agreement, document, and verification endpoints.')

export type PartyErrorResponse = typeof PartyErrorResponseSchema.infer

export const RebalancingConditionsResponseSchema = type({
  day: type('string | null').describe(
    'Calendar day. For weekly: monday-friday. For monthly and quarterly: a day of the month from 1 to 31. For annually: MM-DD. null when the condition is not a calendar. Always present.',
  ),
  percent: type('string | null').describe(
    'Drift band threshold as a decimal string, up to two decimal places. null when the condition is not a drift band. Always present.',
  ),
  sub_type: type('string').describe(
    'For drift_band: absolute or relative. For calendar: weekly, monthly, quarterly, or annually. Empty string for on_portfolio_update, which has no sub-type. Always present.',
  ),
  type: type("'drift_band' | 'calendar' | 'on_portfolio_update'").describe(
    'Condition that triggers automatic rebalancing.',
  ),
}).describe(
  'A rebalancing condition as returned on a portfolio. type, sub_type, percent, and day are always present. percent and day are null when they do not apply.',
)

export type RebalancingConditionsResponse = typeof RebalancingConditionsResponseSchema.infer

export const PortfolioWeightsSchema = type({
  percent: type('string').describe('Percentage allocated to this weight as a decimal string.'),
  symbol: type('string | null').describe('Asset symbol. `null` for cash weights. Always present.'),
  type: type("'cash' | 'asset'").describe('Type of weight entry in a portfolio.'),
})

export type PortfolioWeights = typeof PortfolioWeightsSchema.infer

export const PortfolioSchema = type({
  cooldown_days: type('number.integer').describe(
    'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
  ),
  'created_at?': type('string').describe('Portfolio creation timestamp'),
  'description?': type('string').describe('Text to describe portfolio'),
  'id?': type('string').describe('Portfolio ID'),
  'name?': type('string').describe('Name of portfolio'),
  rebalance_conditions: type(RebalancingConditionsResponseSchema)
    .array()
    .describe(
      'Conditions that trigger automatic rebalancing. Always returned as an array; an empty array means the portfolio has no conditions.',
    ),
  'status?': type("'active' | 'inactive' | 'needs_adjustment'").describe(
    'Current status of portfolio',
  ),
  'updated_at?': type('string').describe('Portfolio updated timestamp'),
  'weights?': type(PortfolioWeightsSchema)
    .array()
    .describe(
      'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
    ),
})

export type Portfolio = typeof PortfolioSchema.infer

export const PortfolioHistoryTimeframeSchema = type(
  "'1D' | '1H' | '15Min' | '5Min' | '1Min'",
).describe('An interval, duration, or window of time.')

export type PortfolioHistoryTimeframe = typeof PortfolioHistoryTimeframeSchema.infer

export const PortfolioHistorySchema = type({
  base_value: type('number | null').describe('Basis in dollar of the profit loss calculation.'),
  'base_value_asof?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
  ),
  'cashflow?': type({ '[string]': 'number[]' }).describe(
    'Accumulated value in dollar amount as of the end of each time window.',
  ),
  equity: type('number | null')
    .array()
    .describe('Equity value of the account in dollar amount as of the end of each time window.'),
  profit_loss: type('number | null').array().describe('Profit/loss in dollar from the base value.'),
  profit_loss_pct: type('number | null')
    .array()
    .describe('Profit/loss in percentage from the base value.'),
  timeframe: PortfolioHistoryTimeframeSchema,
  timestamp: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
    ),
}).describe('Timeseries data for equity and profit loss information of the account.')

export type PortfolioHistory = typeof PortfolioHistorySchema.infer

export const PortfolioHistoryErrorSchema = type({
  code: 'number.integer',
  message: 'string',
}).describe('Error returned by the portfolio history endpoint.')

export type PortfolioHistoryError = typeof PortfolioHistoryErrorSchema.infer

export const PortfolioRunInitiatorSchema = type("'system' | 'api' | 'dashboard'").describe(
  'Who created the run: `system` for runs Alpaca creates (scheduled rebalancing and subscription creation), `api` for runs created with `POST /v1/rebalancing/runs`, or `dashboard` for runs created by a user in the Broker API dashboard.',
)

export type PortfolioRunInitiator = typeof PortfolioRunInitiatorSchema.infer

export const SkippedOrderSchema = type({
  'currency?': type('string').describe('Currency of the order'),
  'notional?': type('string').describe('Notional value of the order'),
  reason: type('string').describe('Reason for the order being skipped'),
  reason_details: type('string').describe('Formatted error message with the cause of the skip'),
  'side?': type("'buy' | 'sell' | 'sell_short'").describe(
    'Side of the order (buy, sell, sell_short)',
  ),
  symbol: type('string').describe('Symbol for which the adjustment was skipped'),
}).describe(
  "Skipped orders model contains information for such orders that the rebalancing engine didn't send to our order system due to some validation issues.",
)

export type SkippedOrder = typeof SkippedOrderSchema.infer

export const PortfolioRunStatusSchema = type(
  "'QUEUED' | 'IN_PROGRESS' | 'CANCELED' | 'CANCELED_MID_RUN' | 'ERROR' | 'TIMEOUT' | 'COMPLETED_ADJUSTED' | 'COMPLETED_SUCCESS'",
).describe(
  "|       Status       | Final |                                 Represented State                                |                                                         Notes                                                        |\n|:------------------:|:-----:|:--------------------------------------------------------------------------------:|:--------------------------------------------------------------------------------------------------------------------:|\n| QUEUED             | No    | The run has been queued, waiting for our system to process it.                   | Runs only executed when the US market is open and there's at least 15 minutes before the market closes.              |\n| IN_PROGRESS        | No    | Portfolio adjustment is in progress.                                             |                                                                                                                      |\n| CANCELED           | Yes, unless the run was already placing orders | Portfolio run canceled before it started, or while waiting to be retried | If the run was already placing orders, those orders are not canceled and the run's final status can replace CANCELED. |\n| CANCELED_MID_RUN   | Yes   | Portfolio run canceled while executing.                                          | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| ERROR              | Yes   | There was an error while rebalancing the portfolio.                              | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| TIMEOUT            | Yes   | A timeout occurred while rebalancing the portfolio.                               | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| COMPLETED_ADJUSTED | Yes   | The portfolio has been adjusted                                                  | The adjustments have been prepared, but the run details haven't yet updated with the list of resulting orders        |\n| COMPLETED_SUCCESS  | Yes   | The portfolio has been adjusted, run status updated                              |                                                                                                                      |",
)

export type PortfolioRunStatus = typeof PortfolioRunStatusSchema.infer

export const PortfolioRunTypeSchema = type(
  "'full_rebalance' | 'partial_liquidation' | 'invest_cash'",
).describe(
  'full_rebalance, partial_liquidation, or invest_cash. partial_liquidation is emitted when a run has that type. Creating one through the REST API is rejected today.',
)

export type PortfolioRunType = typeof PortfolioRunTypeSchema.infer

export const PortfolioRunSchema = type({
  'account_id?': type('string').describe('Account ID for given run'),
  'canceled_at?': type('string').describe('RFC3339 format'),
  'completed_at?': type('string').describe('RFC3339 format'),
  'failed_orders?': type(OrderSchema).array().describe('Array of failed orders for this run'),
  'id?': type('string').describe('Run ID'),
  'initiated_from?': PortfolioRunInitiatorSchema,
  'orders?': type(OrderSchema).array().describe('Array of executed orders for this run'),
  'portfolio_id?': type('string').describe('Portfolio ID for given run'),
  'reason?': type('string').describe('Explainer text in case of failed runs'),
  'skipped_orders?': type(SkippedOrderSchema)
    .array()
    .describe('Array of skipped order for this run'),
  'status?': PortfolioRunStatusSchema,
  'type?': PortfolioRunTypeSchema,
  'updated_at?': type('string').describe('RFC3339 format'),
  'weights?': type(PortfolioWeightsSchema).array().describe('Considered weighting for this run'),
})

export type PortfolioRun = typeof PortfolioRunSchema.infer

export const TradeMarkerSchema = type("'discretionary' | 'unsolicited'").describe(
  'How trades for a rebalancing subscription are marked. `discretionary` sends those orders as discretion exercised. `unsolicited` leaves them unmarked.',
)

export type TradeMarker = typeof TradeMarkerSchema.infer

export const PortfolioSubscriptionSchema = type({
  account_id: type('string').describe('Account ID subscribing to portfolio'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Subscription creation timestamp'),
  id: type('string').describe('Subscription ID'),
  'last_rebalanced_at?': type('string').describe(
    'Last rebalancing event for this subscription. Can be null.',
  ),
  portfolio_id: type('string').describe('Portfolio ID for subscription'),
  trade_marker: type(TradeMarkerSchema)
    .or('null')
    .describe(
      'How trades for this subscription are marked. `null` on subscriptions created before trade markers.',
    ),
})

export type PortfolioSubscription = typeof PortfolioSubscriptionSchema.infer

export const PortfolioWeightRequestBaseSchema = type({
  percent: type('string').describe(
    'Percentage allocated to this weight. Values must be greater than zero, and all supplied weights must total exactly 100.',
  ),
  'symbol?': type('string | null').describe(
    'Asset symbol. Required and non-null when `type` is `asset`.',
  ),
  type: type("'cash' | 'asset'").describe('Type of weight entry in a portfolio.'),
}).describe('Shared fields for a portfolio weight in a create or update request.')

export type PortfolioWeightRequestBase = typeof PortfolioWeightRequestBaseSchema.infer

export const PortfolioWeightAssetEntrySchema = type(PortfolioWeightRequestBaseSchema)
  .and(type({ symbol: 'string', type: "'asset'" }))
  .describe('An asset weight. `symbol` is required.')

export type PortfolioWeightAssetEntry = typeof PortfolioWeightAssetEntrySchema.infer

export const PortfolioWeightCashEntrySchema = type(PortfolioWeightRequestBaseSchema)
  .and(type({ type: "'cash'" }))
  .describe('A cash weight. `symbol` is optional and may be null.')

export type PortfolioWeightCashEntry = typeof PortfolioWeightCashEntrySchema.infer

export const PortfolioWeightRequestSchema = type(
  type(PortfolioWeightCashEntrySchema).and({ type: "'cash'" }),
)
  .or(type(PortfolioWeightAssetEntrySchema).and({ type: "'asset'" }))
  .describe('Weight entry in a portfolio create or update request, selected by `type`.')

export type PortfolioWeightRequest = typeof PortfolioWeightRequestSchema.infer

export const USDPositionSchema = type({
  'avg_entry_price?': type('string').describe('Average entry price of the position in USD'),
  'change_today?': type('string').describe('Percent change from last day price (by a factor of 1)'),
  'cost_basis?': type('string').describe('Total cost basis in USD'),
  'current_price?': type('string').describe('Current asset price per share in USD'),
  'lastday_price?': type('string').describe(
    "Last day's asset price per share based on the closing value of the last trading day in USD",
  ),
  'market_value?': type('string').describe('Total market value of the position in USD'),
  'unrealized_intraday_pl?': type('string').describe('Unrealized profit/loss in USD for the day'),
  'unrealized_intraday_plpc?': type('string').describe(
    'Unrealized interday profit/loss percent (by a factor of 1)',
  ),
  'unrealized_pl?': type('string').describe('Unrealized profit/loss in USD'),
  'unrealized_plpc?': type('string').describe('Unrealized profit/loss percent (by a factor of 1)'),
}).describe('Position values in USD. This is returned for LCT (non-USD) accounts only.')

export type USDPosition = typeof USDPositionSchema.infer

export const PositionSchema = type({
  asset_class: AssetClassSchema,
  asset_id: type('string.uuid').describe(
    'Asset ID (For options this represents the option contract ID)',
  ),
  'asset_marginable?': type('boolean').describe('Indicates if this asset is marginable'),
  avg_entry_price: type('string').describe('Average entry price of the position'),
  'avg_entry_swap_rate?': type('string').describe(
    'The average swap rate of the position. This is only returned for LCT accounts.',
  ),
  change_today: type('string').describe('Percent change from last day price (by a factor of 1)'),
  cost_basis: type('string').describe('Total cost basis'),
  current_price: type('string').describe('Current asset price per share'),
  exchange: type('string').describe('Exchange name of the asset'),
  lastday_price: type('string').describe(
    "Last day's asset price per share based on the closing value of the last trading day",
  ),
  market_value: type('string').describe('Total market value of the position'),
  qty: type('string').describe('The number of shares'),
  qty_available: type('string').describe(
    'Total number of shares available minus open orders / locked for options covered call',
  ),
  side: "'long' | 'short'",
  'swap_rate?': type('string').describe(
    'The latest swap rate. This is only returned for LCT accounts.',
  ),
  symbol: type('string').describe('Asset symbol'),
  unrealized_intraday_pl: type('string').describe('Unrealized profit/loss for the day'),
  unrealized_intraday_plpc: type('string').describe(
    'Unrealized interday profit/loss percent (by a factor of 1)',
  ),
  unrealized_pl: type('string').describe('Unrealized profit/loss'),
  unrealized_plpc: type('string').describe('Unrealized profit/loss percent (by a factor of 1)'),
  'usd?': USDPositionSchema,
})

export type Position = typeof PositionSchema.infer

export const PositionClosedResponseSchema = type({
  'body?': type(OrderSchema)
    .or(ClosePositionErrorSchema)
    .describe(
      'The Order used to close out the position when `status` is 200; otherwise the error object.',
    ),
  status: type('number.integer').describe(
    'Http status code for the attempt to close this position',
  ),
  symbol: type('string').describe('Symbol name of the asset'),
}).describe(
  'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
)

export type PositionClosedResponse = typeof PositionClosedResponseSchema.infer

export const RebalancerEventRebalanceConditionSchema = type({
  'day?': type('string').describe(
    'Calendar day. A lowercase weekday name (`monday` through `friday`) for `weekly`, a day of the month (`1` to `31`) for `monthly` and `quarterly`, and `MM-DD` for `annually`. Omitted when empty.',
  ),
  'percent?': type('string').describe(
    'Decimal string. Present for drift_band conditions. Omitted when empty.',
  ),
  'sub_type?': type(
    "'absolute' | 'relative' | 'weekly' | 'monthly' | 'quarterly' | 'annually'",
  ).describe('Omitted when the producer sends no subtype.'),
  type: "'drift_band' | 'calendar' | 'on_portfolio_update'",
}).describe(
  'Rebalance condition on a `portfolio.status_changed` event. Empty `sub_type`, `percent`, and `day` are omitted.',
)

export type RebalancerEventRebalanceCondition = typeof RebalancerEventRebalanceConditionSchema.infer

export const RebalancerEventPortfolioSchema = type({
  cooldown_days: 'number.integer',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  description: 'string',
  id: 'string.uuid',
  name: 'string',
  rebalance_conditions: type(RebalancerEventRebalanceConditionSchema).array(),
  status: "'active' | 'inactive' | 'needs_adjustment'",
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  weights: type(PortfolioWeightsSchema).array(),
}).describe(
  'Portfolio snapshot carried on `portfolio.status_changed`, including weights and rebalance conditions.',
)

export type RebalancerEventPortfolio = typeof RebalancerEventPortfolioSchema.infer

export const RebalancerPortfolioStatusChangedEventSchema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Business time of the portfolio status transition.'),
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  event_type: "'portfolio.status_changed'",
  portfolio: RebalancerEventPortfolioSchema,
}).describe('Emitted when a portfolio status changes. `at` is the business time of the transition.')

export type RebalancerPortfolioStatusChangedEvent =
  typeof RebalancerPortfolioStatusChangedEventSchema.infer

export const RebalancerEventRunSchema = type({
  account_id: 'string.uuid',
  canceled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  completed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string.uuid',
  initiated_from: PortfolioRunInitiatorSchema,
  portfolio_id: 'string.uuid',
  reason: 'string | null',
  status: type(
    "'QUEUED' | 'IN_PROGRESS' | 'CANCELED' | 'ERROR' | 'TIMEOUT' | 'COMPLETED_ADJUSTED' | 'COMPLETED_SUCCESS'",
  ).describe(
    'Run status delivered on the rebalancer stream. `CANCELED_MID_RUN` is a REST portfolio-run status and is not sent on this stream.',
  ),
  type: PortfolioRunTypeSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  'Full run snapshot sent on `run.created` and `run.status_changed`. Order lists are omitted; read them from `GET /v1/rebalancing/runs/{run_id}`.',
)

export type RebalancerEventRun = typeof RebalancerEventRunSchema.infer

export const RebalancerRunCreatedEventSchema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Business time of the run creation.'),
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  event_type: "'run.created'",
  run: RebalancerEventRunSchema,
}).describe(
  'Emitted when a portfolio run is created. `run` is the full run snapshot, without order lists.',
)

export type RebalancerRunCreatedEvent = typeof RebalancerRunCreatedEventSchema.infer

export const RebalancerRunStatusChangedEventSchema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Business time of the run status transition.'),
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
  event_type: "'run.status_changed'",
  run: RebalancerEventRunSchema,
}).describe(
  'Emitted when a portfolio run status changes. `run` is the same full snapshot sent on `run.created`.',
)

export type RebalancerRunStatusChangedEvent = typeof RebalancerRunStatusChangedEventSchema.infer

export const RebalancerEventSchema = type(
  type(
    type(RebalancerPortfolioStatusChangedEventSchema).and({
      event_type: "'portfolio.status_changed'",
    }),
  ).or(type(RebalancerRunCreatedEventSchema).and({ event_type: "'run.created'" })),
)
  .or(type(RebalancerRunStatusChangedEventSchema).and({ event_type: "'run.status_changed'" }))
  .describe(
    'A correspondent-scoped rebalancer event delivered on `GET /v2/events/rebalancer`.\n\n`event_type` is one of `portfolio.status_changed`, `run.created`, or `run.status_changed`.\n',
  )

export type RebalancerEvent = typeof RebalancerEventSchema.infer

export const RebalancingConditionsSchema = type({
  'day?': type('string').describe(
    'Used to specify the rebalancing day for conditions of type = calendar. Only permitted and required for type = calendar. In scenarios when the specified day aligns to a non-trading day, the rebalance will be triggered on the preceding trading day. For type= annually, the value must be passed in MM-DD format. If 02-29 is specified and the current year is not a leap year, the rebalance will occur on the trading day preceding 2/29. For type= quarterly and monthly the value must be an integer between 1 and 31 inclusive. This represents the day of month. For quarterly, rebalancing will trigger on this day in January, March, June, and December. If the specified day is non-existent for the month then the rebalancing will trigger on the preceding trading day. For type = weekly, permitted values are Monday, Tuesday, Wednesday, Thursday, Friday.',
  ),
  'percent?': type('string').describe(
    'Must be a positive value, up to two decimal places. Only permitted and required for type = drift_band. This is the max allowable drift percent from any target weight (+/-)',
  ),
  'sub_type?': type(
    "'absolute' | 'relative' | 'weekly' | 'monthly' | 'quarterly' | 'annually'",
  ).describe(
    'For type = drift_band: absolute or relative. For type = calendar: weekly,monthly, quarterly or annually. For type = on_portfolio_update: there is no subtype',
  ),
  'type?': type("'drift_band' | 'calendar' | 'on_portfolio_update'").describe(
    'Possible values of drift_band, calendar or on_portfolio_update',
  ),
})

export type RebalancingConditions = typeof RebalancingConditionsSchema.infer

export const ReportsResponseSchema = type({
  account_no: 'string',
  deadline: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'instant_funding_transfers?': type(InstantFundingSchema).array(),
  system_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  total_amount_owed: 'string',
  total_interest_penalty: 'string',
})

export type ReportsResponse = typeof ReportsResponseSchema.infer

export const ReverseBatchJournalRequestSchema = type({
  'entries?': type(
    type({
      'amount?': type('string').describe("Journal amount in the entry's `currency`"),
      'currency?': type('string').describe(
        "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
      ),
      'description?': type('string').describe('Journal description, gets returned in the response'),
      'from_account?': type('string').describe(
        'The ID of the from_account that you want to journal from',
      ),
    }),
  ).array(),
  'entry_type?': type("'JNLC'").describe('Only supports `JNLC` for now'),
  'to_account?': type('string').describe(
    'The destination of funds. Most likely is your Sweep Firm Account',
  ),
})

export type ReverseBatchJournalRequest = typeof ReverseBatchJournalRequestSchema.infer

export const VASPSchema = type({
  'address?': 'string',
  'city?': 'string',
  'country?': type('string').describe('ISO 3166-1 alpha-2 country code for the VASP.'),
  'did?': type('string')
    .and(/^did:[a-zA-Z0-9]*:.*$/)
    .describe('The W3C Decentralized Identifier (DID) representing the VASP.'),
  'emailDomain?': 'string',
  id: type('string').describe('Opaque identifier for the VASP directory record.'),
  name: 'string',
  'postalCode?': 'string',
  'state?': 'string',
  'website?': 'string.url',
}).describe('Virtual Asset Service Provider returned by the directory search.')

export type VASP = typeof VASPSchema.infer

export const SearchVASPsResponseSchema = type({
  'page?': 'number.integer',
  'pages?': 'number.integer',
  'total?': type('number.integer').describe('Total count of matching records.'),
  vasps: type(VASPSchema).array(),
}).describe('Paginated VASP directory search results.')

export type SearchVASPsResponse = typeof SearchVASPsResponseSchema.infer

export const SettlementStatusSchema = type(
  "'PENDING' | 'AWAITING_ADDITIONAL_FUNDS' | 'COMPLETED' | 'FAILED'",
).describe(
  'Values:\n * `PENDING`: Created and waiting to be processed\n * `AWAITING_ADDITIONAL_FUNDS`: Waiting for additional funds to be deposited\n * `COMPLETED`: All transactions are reconciled\n * `FAILED`: Attempt to process this settlement has failed. If this is observed\n  additional remittance information may be required, or one of the transfers being settled\n  accrued additional interest since the settlement was created.\n',
)

export type SettlementStatus = typeof SettlementStatusSchema.infer

export const SettlementResponseSchema = type({
  'additional_info?': 'string',
  'asset_class?': JITAssetClassSchema,
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'currency?': type('string').describe(
    'The currency of the settlement. Only applicable to JIT settlements.\n',
  ),
  id: 'string.uuid',
  'interest_amount?': type('string').describe(
    'The total interest amount accrued on the transfers included in this settlement. Only applicable for instant funding settlements.\n',
  ),
  'reason?': type('string').describe('The reason for failure, if applicable\n'),
  'source_account_number?': 'string',
  status: SettlementStatusSchema,
  total_amount: 'string',
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('A settlement response, either from creation or retrieval\n')

export type SettlementResponse = typeof SettlementResponseSchema.infer

export const SettlementsResponseSchema = type({
  settlements: type(SettlementResponseSchema).array(),
}).describe('Response to a successful settlements request\n')

export type SettlementsResponse = typeof SettlementsResponseSchema.infer

export const SignedAgreementTypeSchema = type(
  "'margin_agreement' | 'certifications_and_resolutions_statement' | 'nasdaq_agreement' | 'nyse_agreement' | 'oauth_api_agreement' | 'opra_agreement' | 'trusted_contact_consent' | 'custodian_customer_agreement' | 'account_agreement' | 'customer_agreement' | 'options_agreement' | 'master_securities_lending_agreement' | 'crypto_agreement' | 'dvp_customer_agreement' | 'etc_agreement' | 'joint_account_agreement'",
).describe(
  'The type of agreement that was signed. Union of per-party and per-account\nagreement types returned by `POST /v1/agreements`.\n\nPer-party agreements (no `account_id`):\n- margin_agreement\n- certifications_and_resolutions_statement (legal entities only)\n- nasdaq_agreement\n- nyse_agreement\n- oauth_api_agreement\n- opra_agreement\n- trusted_contact_consent\n- custodian_customer_agreement\n\nPer-account agreements (`account_id` present):\n- account_agreement\n- customer_agreement\n- options_agreement\n- master_securities_lending_agreement\n- crypto_agreement\n- dvp_customer_agreement\n- etc_agreement\n- joint_account_agreement\n',
)

export type SignedAgreementType = typeof SignedAgreementTypeSchema.infer

export const SignedAgreementSchema = type({
  'account_id?': type('string.uuid').describe(
    'The account associated with this agreement. Present for per-account agreements\nsuch as `customer_agreement`, `account_agreement`, `options_agreement`,\n`master_securities_lending_agreement`, `crypto_agreement`,\n`dvp_customer_agreement`, `etc_agreement`, and `joint_account_agreement`.\n',
  ),
  agreement: SignedAgreementTypeSchema,
  ip_address: type('string').describe('The IP address from which the agreement was signed'),
  party_id: type('string.uuid').describe('The party that signed the agreement'),
  'revision?': type('string').describe(
    'The agreement revision. The format is `XX.YYYY.MM` where XX is an incrementing\nrevision number, YYYY is the year and MM is the month. If the revision is not\nspecified in the request, the active revision will be used, which will align\nwith the [Alpaca Documents Library](https://alpaca.markets/disclosures).\nOmitted for agreement types that do not support revisions\n(`nasdaq_agreement`, `nyse_agreement`, `oauth_api_agreement`).\n',
  ),
  signed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the agreement was signed'),
  'signer_party_id?': type('string.uuid').describe(
    'The party ID of the authorized signer who signed on behalf of a legal entity.\nRequired for legal entity parties.\n',
  ),
  '+': 'reject',
}).describe(
  'A signed agreement between a party and Alpaca, as returned by\n`POST /v1/agreements`. Includes both per-party and per-account agreements.\n',
)

export type SignedAgreement = typeof SignedAgreementSchema.infer

export const TransferStatusSchema = type(
  "'QUEUED' | 'APPROVAL_PENDING' | 'PENDING' | 'SENT_TO_CLEARING' | 'REJECTED' | 'CANCELED' | 'APPROVED' | 'COMPLETE' | 'RETURNED'",
).describe(
  '- **QUEUED**\nTransfer is in queue to be processed.\n- **APPROVAL_PENDING**\nTransfer is pending approval.\n- **PENDING**\nTransfer is pending processing.\n- **SENT_TO_CLEARING**\nTransfer is being processed by the clearing firm.\n- **REJECTED**\nTransfer is rejected.\n- **CANCELED**\nClient initiated transfer cancellation.\n- **APPROVED**\nTransfer is approved.\n- **COMPLETE**\nTransfer is completed.\n- **RETURNED**\nThe bank issued an ACH return for the transfer.\n',
)

export type TransferStatus = typeof TransferStatusSchema.infer

export const SimulatedIncomingWireSchema = type({
  account_number: type('string').describe('Account number of the destination account.'),
  amount: type('string').describe('Amount of the incoming wire.'),
  batch_processed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Not currently populated. Always returns the zero time `0001-01-01T00:00:00Z`.'),
  correspondent: type('string').describe('Your 4-character correspondent code.'),
  create_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the incoming wire was created.'),
  currency: CurrencySchema,
  delay_until: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The `delay_until` value from the request, or `null` if none was sent. Not used to delay processing.',
    ),
  id: type('string.uuid').describe('The incoming wire ID.'),
  status: TransferStatusSchema,
  wire_instructions: type('string').describe('The `wire_instructions` value from the request.'),
}).describe(
  'A simulated incoming wire transfer created with `POST /v1/testing/incoming_wires`.\n\nAvailable in the sandbox environment only.',
)

export type SimulatedIncomingWire = typeof SimulatedIncomingWireSchema.infer

export const SortOrderSchema = type("'ASC' | 'DESC'")

export type SortOrder = typeof SortOrderSchema.infer

export const StatusFundingEventSchema = type({
  account_id: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account UUID'),
  at: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timestamp of when the transfer status changed'),
  correspondent: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe("Correspondent's code"),
  entity_id: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Entity's UUID"),
  entity_type: type("'BankRelationship' | 'WireBank' | 'Transfer' | 'FundingWallet'").describe(
    'Type of funding entity that `entity_id` identifies.',
  ),
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('lexically sortable, monotonically increasing character array'),
  'reason?': type('string').describe(
    'Used when an a bank relationship is rejected, a wire bank is canceled, etc.',
  ),
  'status_from?': type('string').describe(
    'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
  ),
  status_to: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
    ),
}).describe(
  "Represents a change in a Funding entity's status, sent over the events streaming api. Currently, the supported entities are: bank relationships, bank wires, transfers and funding wallets.",
)

export type StatusFundingEvent = typeof StatusFundingEventSchema.infer

export const SystemEventV2Schema = type({
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of the event'),
  description: type('string').describe('The human readable description of the system event'),
  event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'lexically sortable, monotonically increasing character array',
  ),
  system_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('the system date to which this system event belongs to'),
  type: type("'eod_balances_ready' | 'eod_positions_ready'").describe(
    'the machine readable type of the system event',
  ),
}).describe('Represents that system event had occurred and sent over the events streaming api.\n')

export type SystemEventV2 = typeof SystemEventV2Schema.infer

export const TokenizationIssuerSchema = type(
  "'binance' | 'bitget' | 'coinbase' | 'ondo' | 'robinhood' | 'st0x' | 'xstocks'",
).describe("The tokenized asset's issuer")

export type TokenizationIssuer = typeof TokenizationIssuerSchema.infer

export const TokenizationNetworkSchema = type(
  "'arbitrum' | 'base' | 'binance' | 'cronos' | 'ethereum' | 'hypercore' | 'hyperevm' | 'mantle' | 'robinhood' | 'solana' | 'ton' | 'tron'",
).describe("The token's blockchain network")

export type TokenizationNetwork = typeof TokenizationNetworkSchema.infer

export const TokenizationMintCallbackSchema = type({
  'client_account_id?': type('string.uuid').describe(
    'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
  ),
  'client_external_account_id?': type('string').describe(
    "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
  ),
  'client_id?': type('string').describe(
    "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
  ),
  'network?': TokenizationNetworkSchema,
  tokenization_request_id: type('string.uuid').describe(
    'Unique identifier of the tokenization request',
  ),
  tx_hash: type('string').describe('Transaction hash of the completed request on the blockchain'),
  'wallet_address?': type('string').describe('The wallet address to receive the tokenized asset'),
})

export type TokenizationMintCallback = typeof TokenizationMintCallbackSchema.infer

export const TokenizationMintRequestSchema = type({
  'client_request_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
    ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: type('string').describe(
    'The underlying quantity to convert into the tokenized asset. It can be fractional.',
  ),
  underlying_symbol: type('string').describe('The underlying asset symbol'),
  wallet_address: type('string').describe('The wallet address to receive the tokenized asset'),
})

export type TokenizationMintRequest = typeof TokenizationMintRequestSchema.infer

export const TokenizationRequestStatusSchema = type(
  "'pending' | 'rejected' | 'completed'",
).describe('Status of the tokenization request')

export type TokenizationRequestStatus = typeof TokenizationRequestStatusSchema.infer

export const TokenizationMintResponseSchema = type({
  'client_request_id?': type('string').describe(
    'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: type('string').describe(
    'The quantity to convert for this tokenization request. It can be fractional.',
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: type('string').describe('The tokenized asset symbol'),
  tokenization_request_id: type('string').describe(
    'Unique identifier of the tokenization request set by Alpaca',
  ),
  underlying_symbol: type('string').describe('The underlying asset symbol'),
})

export type TokenizationMintResponse = typeof TokenizationMintResponseSchema.infer

export const TokenizationRedeemRequestSchema = type({
  'client_account_id?': type('string.uuid').describe(
    'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
  ),
  'client_external_account_id?': type('string').describe(
    "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
  ),
  'client_id?': type('string').describe(
    "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
  ),
  issuer_request_id: type('string').describe(
    'Unique identifier of the redemption request set by the issuer',
  ),
  network: TokenizationNetworkSchema,
  qty: type('string').describe(
    'The quantity to convert into the underlying asset. It can be fractional.',
  ),
  token_symbol: type('string').describe('The tokenized asset symbol'),
  tx_hash: type('string').describe('Transaction hash of the completed request on the blockchain'),
  underlying_symbol: type('string').describe('The underlying asset symbol'),
  wallet_address: type('string').describe(
    'The address where the redeemed tokens were originally held',
  ),
})

export type TokenizationRedeemRequest = typeof TokenizationRedeemRequestSchema.infer

export const TokenizationRequestTypeSchema = type("'mint' | 'redeem'").describe(
  'Tokenization request type',
)

export type TokenizationRequestType = typeof TokenizationRequestTypeSchema.infer

export const TokenizationRedeemResponseSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  issuer: TokenizationIssuerSchema,
  issuer_request_id: type('string').describe(
    'Unique identifier of the redemption request set by the issuer',
  ),
  network: TokenizationNetworkSchema,
  qty: type('string').describe(
    'The quantity to convert into the underlying asset. It can be fractional.',
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: type('string').describe('The tokenized asset symbol'),
  tokenization_request_id: type('string').describe(
    'Unique identifier of the tokenization request set by Alpaca',
  ),
  tx_hash: type('string').describe('Transaction hash of the completed request on the blockchain'),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: type('string').describe('The underlying asset symbol'),
  wallet_address: type('string').describe(
    'The address where the redeemed tokens were originally held',
  ),
})

export type TokenizationRedeemResponse = typeof TokenizationRedeemResponseSchema.infer

export const TokenizationTransferStatusSchema = type(
  "'pending' | 'completed' | 'rejected'",
).describe(
  'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
)

export type TokenizationTransferStatus = typeof TokenizationTransferStatusSchema.infer

export const TokenizationRequestSchema = type({
  'account?': type('string').describe(
    '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
  ),
  'client_account_id?': type('string.uuid').describe(
    'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
  ),
  'client_external_account_id?': type('string').describe(
    'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
  ),
  'client_request_id?': type('string').describe(
    'Authorized Participant-supplied label associated with this tokenization request',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fees?': type('string | null').describe('Fees charged for this tokenization request'),
  issuer: TokenizationIssuerSchema,
  'issuer_account?': type('string').describe(
    "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
  ),
  'issuer_request_id?': type('string | null').describe(
    'Unique identifier of the tokenization request set by the issuer',
  ),
  network: TokenizationNetworkSchema,
  qty: type('string').describe(
    'The quantity to convert for this tokenization request. It can be fractional.',
  ),
  status: TokenizationRequestStatusSchema,
  token_symbol: type('string').describe('The tokenized asset symbol'),
  tokenization_request_id: type('string').describe(
    'Unique identifier of the tokenization request set by Alpaca',
  ),
  'transfer_status?': TokenizationTransferStatusSchema,
  'tx_hash?': type('string | null').describe(
    'Transaction hash of the completed request on the blockchain',
  ),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: type('string').describe('The underlying asset symbol'),
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  wallet_address: type('string').describe(
    'The wallet address associated with this tokenization request',
  ),
})

export type TokenizationRequest = typeof TokenizationRequestSchema.infer

export const TradeAccountSchema = type({
  account_blocked: type('boolean').describe('If true, the account activity by user is prohibited.'),
  account_number: type('string | null').describe('The account number'),
  accrued_fees: type('string').describe('Accrued fees'),
  admin_configurations: AdminConfigurationsSchema,
  balance_asof: type('string').describe('The date of the snapshot for `last_*` fields'),
  buying_power: type('string').describe(
    'Current available cash buying power. If multiplier = 2 then buying_power = max(equity-initial_margin(0) * 2). If multiplier = 1 then buying_power = cash.',
  ),
  cash: type('string').describe('Cash balance'),
  'cash_transferable?': type('string').describe('Cash available for transfer (JNLC)'),
  'cash_withdrawable?': type('string').describe('Cash available for withdrawal'),
  'clearing_broker?': type('string').describe('Clearing broker'),
  created_at: type('string').describe('Timestamp this account was created at'),
  crypto_status: AccountStatusSchema,
  currency: type('string').describe('Always USD'),
  effective_buying_power: type('string').describe(
    'Effective buying power (duplicate of buying power)',
  ),
  equity: type('string').describe('cash + long_market_value + short_market_value'),
  id: type('string.uuid').describe('The account ID'),
  initial_margin: type('string').describe(
    'Reg T initial margin requirement (continuously updated value)',
  ),
  'intraday_adjustments?': type('string').describe(
    'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
  ),
  'last_buying_power?': type('string').describe(
    'Value of buying_power as of previous trading day at 16:00:00 ET',
  ),
  'last_cash?': type('string').describe(
    'Value of all cash as of previous trading day at 16:00:00 ET',
  ),
  last_equity: type('string').describe('Equity as of previous trading day at 16:00:00 ET'),
  'last_initial_margin?': type('string').describe(
    'Value of Reg T margin as of previous trading day at 16:00:00 ET',
  ),
  'last_long_market_value?': type('string').describe(
    'Value of all long positions as of previous trading day at 16:00:00 ET',
  ),
  last_maintenance_margin: type('string').describe(
    'Maintenance margin requirement on the previous trading day',
  ),
  'last_options_buying_power?': type('string').describe(
    'Value of option buying power as of previous trading day at 16:00:00 ET',
  ),
  'last_regt_buying_power?': type('string').describe(
    'Value of Reg T buying power as of previous trading day at 16:00:00 ET',
  ),
  'last_short_market_value?': type('string').describe(
    'Value of all short positions as of previous trading day at 16:00:00 ET',
  ),
  long_market_value: type('string').describe(
    'Real-time MtM value of all long positions held in the account',
  ),
  maintenance_margin: type('string').describe(
    'Maintenance margin requirement (continuously updated value)',
  ),
  'memoposts?': type('string').describe('Outstanding memopost value'),
  multiplier: type('string').describe(
    'Effective buying power multiplier for the account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
  ),
  non_marginable_buying_power: type('string').describe(
    'Non-marginable buying power (currently used for only crypto trading)',
  ),
  'options_approved_level?': type('0 | 1 | 2 | 3').describe(
    'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
  ),
  'options_buying_power?': type('string').describe('Your buying power for options trading'),
  'options_trading_level?': type('0 | 1 | 2 | 3').describe(
    'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
  ),
  'pending_reg_taf_fees?': type('string').describe('Pending regulatory fees for the account.'),
  'pending_transfer_out?': type('string').describe('Cash pending transfer out'),
  portfolio_value: type('string').describe(
    'Total value of cash + holding positions. (This field is deprecated. It is equivalent to the equity field.)',
  ),
  position_market_value: type('string').describe(
    'Real-time MtM value of all the positions held in the account',
  ),
  'previous_close?': type('string').describe('Previous sessions close time'),
  regt_buying_power: type('string').describe(
    "User's buying power under Regulation T (excess equity - (equity - margin value) - * margin multiplier)",
  ),
  short_market_value: type('string').describe(
    'Real-time MtM value of all short positions held in the account',
  ),
  shorting_enabled: type('boolean').describe(
    'Flag to denote whether or not the account is permitted to short',
  ),
  sma: type('string').describe(
    'Value of Special Memorandum Account (will be used at a later date to provide additional buying_power)',
  ),
  status: AccountStatusSchema,
  trade_suspended_by_user: type('boolean').describe(
    'If true, the account is not allowed to place orders.',
  ),
  trading_blocked: type('boolean').describe('If true, the account is not allowed to place orders.'),
  transfers_blocked: type('boolean').describe(
    'If true, the account is not allowed to request money transfers.',
  ),
  'user_configurations?': type(AccountConfigurationsSchema)
    .or('null')
    .describe(
      'Custom user-level configuration overrides for this account.\n\nThis field is always present in the response, but its value will be `null` until user-level configurations have been explicitly set for the account.',
    ),
}).describe(
  'This is an extended version of the Account model found [in the trading api](https://alpaca.markets/docs/api-references/trading-api/account/#account-entity).\n\nExtra data has been added that would be useful for brokers.',
)

export type TradeAccount = typeof TradeAccountSchema.infer

export const TradeUpdateEventTypeSchema = type
  .enumerated(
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
  )
  .describe(
    '**Common events**\n\nThese are the events that are the expected results of actions you may have taken by sending API requests.\n\nThe meaning of the `timestamp` field changes for each type; the meanings have been specified here for which types the\ntimestamp field will be present.\n\n- `accepted`: Sent when an order is received and accepted by Alpaca.\n- `new`: Sent when an order has been routed to exchanges for execution.\n- `fill`: Sent when your order has been completely filled.\n  - `timestamp`: The time at which the order was filled.\n- `partial_fill`: Sent when a number of shares less than the total remaining quantity on your order has been filled.\n  - `timestamp`: The time at which the shares were filled.\n- `canceled`: Sent when the order transitions to the `canceled` state. This can be triggered by a user-submitted cancel request, by Alpaca as part of automated processing (e.g. corporate-action sweeps, aged-GTC expiration, overnight-session lifecycle), or by an upstream execution venue. When Alpaca populates a machine-readable cause, it is exposed on the top-level `reason` field — see the `reason` property on `TradeUpdateEventV2` for known values (e.g. `CORPORATE_ACTION`).\n  - `timestamp`: The time at which the order was canceled.\n- `expired`: Sent when an order has reached the end of its lifespan, as determined by the order\'s time in force value.\n  - `timestamp`: The time at which the order expired.\n- `done_for_day`: Sent when the order is done executing for the day, and will not receive further updates until the next trading day.\n- `replaced`: Sent when your requested replacement of an order is processed.\n  - `timestamp`: The time at which the order was replaced.\n\n**Rarer events**\n\nThese are events that may rarely be sent due to unexpected circumstances on the exchanges. It is unlikely you will need to design your code around them, but you may still wish to account for the possibility that they will occur.\n\n- `rejected`: Sent when your order has been rejected.\n  - `timestamp`: The time at which the rejection occurred.\n- `pending_new`: Sent when the order has been received by Alpaca and routed to the exchanges, but has not yet been accepted for execution.\n- `stopped`: Sent when your order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred.\n- `pending_cancel`: Sent when the order is awaiting cancellation. Most cancellations will occur without the order entering this state.\n- `pending_replace`: Sent when the order is awaiting replacement.\n- `calculated`: Sent when the order has been completed for the day - it is either `filled` or `done_for_day` - but remaining settlement calculations are still pending.\n- `suspended`: Sent when the order has been suspended and is not eligible for trading.\n- `order_replace_rejected`: Sent when the order replace has been rejected.\n- `order_cancel_rejected`: Sent when the order cancel has been rejected.\n- `trade_bust`: Sent when a previously reported execution has been canceled ("busted") by the upstream exchange.\n- `trade_correct`: Sent when a previously reported trade has been corrected. For example, the exchange may have updated the price, quantity, or another execution parameter after the trade was initially reported.\n- `restated`: Sent when the order is manually modified.\n',
  )

export type TradeUpdateEventType = typeof TradeUpdateEventTypeSchema.infer

export const TradeUpdateEventV2LegSchema = type({
  'commission?': type('string').describe(
    'The commission charged on this leg\'s execution. On a `trade_bust` event it is negative, refunding the busted execution\'s commission.\n\nOmitted when the execution carries no commission, such as on an equity leg. A zero commission is sent as `"0"`.\n\nA later event can list the same execution again, so key commissions by `execution_id` instead of adding up every event.',
  ),
  'execution_id?': type('string.uuid').describe(
    'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.',
  ),
  'order_id?': type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Order UUID'),
  'price?': type('string').describe('The average price per share for this event.'),
  'qty?': type('string').describe('The amount of shares filled for this event'),
  'symbol?': type('string').describe('Symbol of an asset'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp of this event leg\n'),
}).describe('Represents filled qty/price and commission of legs.')

export type TradeUpdateEventV2Leg = typeof TradeUpdateEventV2LegSchema.infer

export const TradeUpdateEventV2Schema = type({
  'account_id?': type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account UUID'),
  'at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timestamp of event'),
  'event?': TradeUpdateEventTypeSchema,
  'event_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'lexically sortable, monotonically increasing character array',
  ),
  'execution_id?': type('string').describe(
    'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.\nNot present for `MultilegOptions`\n',
  ),
  'legs?': type(TradeUpdateEventV2LegSchema)
    .array()
    .describe(
      'Only present when event is for `MultilegOptions`. Represents filled qty/price and commission of legs.\n',
    ),
  'order?': OrderSchema,
  'position_qty?': type('string').describe(
    'Only present when event is either `fill` or `partial_fill` other than `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
  ),
  'position_qtys?': type('string').describe(
    'Only present when event is either `fill` or `partial_fill` for `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
  ),
  'previous_execution_id?': type('string.uuid').describe(
    'ID of the original execution that was busted or corrected (present only in trade_bust and trade_correct events).',
  ),
  'price?': type('string').describe(
    'Only present when event is either `fill` or `partial_fill`. The average price per share at which the order was filled.',
  ),
  'qty?': type('string').describe(
    'Only present when event is either `fill`, `partial_fill`, `trade_bust` and `trade_correct`. The amount of shares this Trade order was for. <br /> For `trade_bust` events, the qty field may be negative, representing a reversal of the original quantity.',
  ),
  'reason?': type('string | null').describe(
    "Machine-readable code that explains **why** the event occurred. Only present when a reason applies; omitted from routine lifecycle events such as `new`, `fill`, and `partial_fill`.\n\nKnown values:\n\n| Value | Event(s) | Meaning |\n| --- | --- | --- |\n| `CORPORATE_ACTION` | `canceled` | Alpaca canceled the order internally because the underlying is scheduled for a mandatory corporate action other than a cash dividend (e.g. reverse split, symbol/CUSIP change, merger, liquidation). Emitted by the overnight-session lifecycle and, where enabled by Alpaca, the daytime GTC corporate-action sweep. Not emitted when the cancel is routed to the upstream venue instead (e.g. day-session, `extended_hours=false`, agency- or mixed-capacity orders); those `canceled` events carry the venue's own text in `reason` if any. |\n| `TOO_LATE_TO_CANCEL` | `order_cancel_rejected`, `order_replace_rejected` | The cancel or replace request arrived after the order had already reached a terminal state (typically `filled`). |\n| `TRADE_BUST` | `trade_bust` | Alpaca operations replayed or synthesized a bust of a previously reported execution. Busts that originate from the upstream venue surface the venue's own text in `reason` (or omit it entirely), so consumers should not rely on `TRADE_BUST` alone to identify all busts — key on the `event` field (`trade_bust`) for that. |\n\nFree-form strings may also appear in `reason`. In particular, `canceled`, `trade_bust`, and `trade_correct` events originating from the upstream venue carry the venue's own text field (when the venue provides one) rather than an Alpaca-defined code. Consumers should tolerate unknown values and, where they need to distinguish cases, key on `event` first and use `reason` as a secondary hint.\n",
  ),
  'settle_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Settlement date of the trade in format `YYYY-MM-DD` for `fill` and `partial_fill` events',
  ),
  'swap_rate?': type('string').describe(
    'Only present for `local currency trading account` or `crypto asset trade` when event is either `fill` or `partial_fill`. The swap rate at which the current trade was filled.',
  ),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Has various different meanings depending on the value of `event`, please see the [Trading Events](https://alpaca.markets/docs/api-references/broker-api/events/#trade-events)\nEnum in the documentation or the TradeUpdateEventType model for more details on when it means different things.\n',
  ),
}).describe('Represents an update to an order/trade, sent over the events streaming api.')

export type TradeUpdateEventV2 = typeof TradeUpdateEventV2Schema.infer

export const TransactionSchema = type({
  'account_id?': type('string').describe('The ledger ID'),
  'account_name?': type('string').describe('The ledger name'),
  'account_no?': type('string').describe('The ledger account number'),
  'amount?': type('string').describe('Total amount of the transaction'),
  'balance?': type('string').describe('Ending balance after the transaction has been applied'),
  'contra_account_name?': type('string').describe('Contra account of transaction'),
  'description?': type('string').describe('Plain text overview of the transaction'),
  'entry_type?': type('string').describe('Type of transaction'),
  'system_date?': type('string').describe('Date of transaction'),
})

export type Transaction = typeof TransactionSchema.infer

export const TransferIRADetailsSchema = type({
  'distribution_reason?': 'string',
  'fed_withholding_amount?': 'string',
  'fed_withholding_pct?': 'string',
  'state_withholding_amount?': 'string',
  'state_withholding_pct?': 'string',
  'tax_year?': 'string',
})

export type TransferIRADetails = typeof TransferIRADetailsSchema.infer

export const TransferSchema = type({
  account_id: type('string.uuid').describe('The account ID'),
  'additional_information?': type('string | null').describe(
    'Additional information. Only applies when type = "wire".',
  ),
  amount: type('string').describe('Must be > 0.00'),
  'bank_id?': type('string.uuid').describe('The ID of the Bank, only present if type = "wire"'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when transfer was created'),
  direction: TransferDirectionSchema,
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when transfer expires'),
  'fee?': type('string | null').describe(
    'Fee amount to be collected. Only applies when type = "wire".',
  ),
  'fee_payment_method?': type('string | null').describe(
    'Either "user" or "invoice". Only applies when type = "wire".',
  ),
  'hold_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: type('string.uuid').describe('The transfer ID'),
  'instant_amount?': 'string',
  'ira?': TransferIRADetailsSchema,
  'reason?': type('string | null').describe('Cause of the status'),
  'relationship_id?': type('string.uuid').describe(
    'The ACH relationship ID only present if type = "ach"',
  ),
  'requested_amount?': type('string | null').describe(
    'Must be > 0.00. Only applies when type = "wire".',
  ),
  status: TransferStatusSchema,
  type: TransferTypeSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when transfer was updated'),
}).describe(
  "Transfers allow you to transfer money/balance into your end customers' account (deposits) or out (withdrawal).\n\n[Main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#the-transfer-object)",
)

export type Transfer = typeof TransferSchema.infer

export const TransferStatusFromSchema = type(TransferStatusSchema)
  .or("''")
  .describe(
    'Previous transfer status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
  )

export type TransferStatusFrom = typeof TransferStatusFromSchema.infer

export const TransferStatusEventSchema = type({
  account_id: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Account UUID'),
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Timestamp of when the transfer status changed'),
  'event_id?': type('number.integer').describe(
    'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
  ),
  event_ulid: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/).describe(
    'lexically sortable, monotonically increasing character array',
  ),
  status_from: TransferStatusFromSchema,
  status_to: TransferStatusSchema,
  transfer_id: type('string.uuid')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Transfer UUID'),
}).describe("Represents a change in a Transfer's status, sent over the events streaming api.")

export type TransferStatusEvent = typeof TransferStatusEventSchema.infer

export const TravelRuleValidationErrorCodeSchema = type(
  "'INVALID_DATA' | 'UNKNOWN_VASP' | 'ADDRESS_BELONGS_TO_VASP' | 'TRAVEL_RULE_ACTION_REQUIRED' | 'BENEFICIARY_NAME_REQUIRED'",
).describe('Machine-readable code identifying the travel rule validation failure.')

export type TravelRuleValidationErrorCode = typeof TravelRuleValidationErrorCodeSchema.infer

export const TravelRuleFieldOptionSchema = type({
  description: 'string',
  value: 'string',
}).describe('Allowed value for a travel rule field that accepts a fixed set of choices.')

export type TravelRuleFieldOption = typeof TravelRuleFieldOptionSchema.infer

export const TravelRuleRequiredFieldSchema = type({
  description: 'string',
  field: 'string',
  'options?': type(type(TravelRuleFieldOptionSchema).array())
    .or('null')
    .describe("List of valid choices for 'enum' types. Null for simple strings or booleans."),
  value_type: "'string' | 'bool'",
}).describe('Request field required to complete a travel rule action.')

export type TravelRuleRequiredField = typeof TravelRuleRequiredFieldSchema.infer

export const TravelRuleNextActionSchema = type({
  description: 'string',
  name: 'string',
  'required_fields?': type(TravelRuleRequiredFieldSchema).array(),
  type: "'REQUIRED' | 'ONE_OF'",
}).describe('Action the client must take to satisfy travel rule requirements.')

export type TravelRuleNextAction = typeof TravelRuleNextActionSchema.infer

export const TravelRuleValidationErrorSchema = type({
  error_code: TravelRuleValidationErrorCodeSchema,
  message: 'string',
  next_actions: type(TravelRuleNextActionSchema)
    .array()
    .describe('A list of actions to be taken to fulfill information requirements.'),
}).describe('Travel rule validation failure and the actions required to correct it.')

export type TravelRuleValidationError = typeof TravelRuleValidationErrorSchema.infer

export const WalletErrorSchema = type({ message: 'string', '+': 'reject' }).describe(
  'A wallet error response.',
)

export type WalletError = typeof WalletErrorSchema.infer

export const TravelRuleErrorResponseSchema = type(TravelRuleValidationErrorSchema)
  .or(WalletErrorSchema)
  .describe('A wallet or travel rule validation error.')

export type TravelRuleErrorResponse = typeof TravelRuleErrorResponseSchema.infer

export const TravelRuleManualEntrySchema = type({
  vasp_name: type('string').describe('The name of the receiving exchange.'),
  vasp_website: type('string.url').describe("The receiving exchange's website."),
}).describe('Information about a beneficiary VASP that is not available in the VASP directory.')

export type TravelRuleManualEntry = typeof TravelRuleManualEntrySchema.infer

export const TravelRuleInfoSchema = type({
  'beneficiary_country_of_residence?': type('string').describe(
    "ISO 3166-1 country code for the beneficiary's country of residence.",
  ),
  'beneficiary_entity_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("The beneficiary's legal entity name (required for legal entities)"),
  'beneficiary_family_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("The beneficiary's last name (required for natural persons)"),
  'beneficiary_geographic_address_building_number?': type('string').describe(
    "Building number in the beneficiary's geographic address.",
  ),
  'beneficiary_geographic_address_country?': type('string').describe(
    "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
  ),
  'beneficiary_geographic_address_post_code?': type('string').describe(
    "Postal code in the beneficiary's geographic address.",
  ),
  'beneficiary_geographic_address_street_name?': type('string').describe(
    "Street name in the beneficiary's geographic address.",
  ),
  'beneficiary_geographic_address_town_name?': type('string').describe(
    "Town or city in the beneficiary's geographic address.",
  ),
  'beneficiary_given_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("The beneficiary's first name (required for natural persons)"),
  'beneficiary_is_self_hosted?': type('boolean').describe(
    'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
  ),
  'beneficiary_manual_entry?': TravelRuleManualEntrySchema,
  'beneficiary_vasp_id?': type('string')
    .and(/^did:[a-zA-Z0-9]*:.*$/)
    .describe("The W3C Decentralized Identifier (DID) representing the beneficiary's VASP."),
}).describe(
  'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
)

export type TravelRuleInfo = typeof TravelRuleInfoSchema.infer

export const UnexpectedErrorSchema = type({ error: 'string', message: 'string' }).describe(
  'Returned when request handling stops unexpectedly. This body has no numeric code.',
)

export type UnexpectedError = typeof UnexpectedErrorSchema.infer

export const UpdateOrderRequestSchema = type({
  'advanced_instructions?': AdvancedInstructionsSchema,
  'client_order_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
    ),
  'limit_price?': type('string').describe(
    "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
  ),
  'notional?': type('string').describe(
    'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
  ),
  'qty?': type('string').describe(
    'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
  ),
  'stop_price?': type('string').describe(
    "Required if original order's `type` field was stop or stop_limit",
  ),
  'time_in_force?': TimeInForceSchema,
  'trail?': type('string').describe('The new value of the trail_price or trail_percent'),
}).describe(
  'Represents the fields that are editable in an order replace/update call.\n\nNote: client_order_id is currently not editable on its own, one of the other fields must be changed at the same time to effectively replace the order.\n\nNote: `commission`, `commission_type`, and `commission_bps` are not editable. They are ignored on a replace request and have no effect.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
)

export type UpdateOrderRequest = typeof UpdateOrderRequestSchema.infer

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = type({
  travel_rule_info: TravelRuleInfoSchema,
}).describe('Travel rule information to associate with a whitelisted address.')

export type UpdateWhitelistedAddressTravelRuleInfoRequest =
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema.infer

export const WatchlistSchema = type({
  account_id: type('string.uuid').describe(
    'Unique identifier of the account that owns this watchlist.\n',
  ),
  'assets?': type(AssetSchema)
    .array()
    .describe('The contents of the watchlist, in the order as registered'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When watchlist was created'),
  id: type('string.uuid').describe('Unique identifier of the watchlist itself.\n'),
  name: type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .describe('User friendly Name of watchlist'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When watchlist was last updated'),
}).describe(
  'Represents a set of securities observed by a user.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
)

export type Watchlist = typeof WatchlistSchema.infer

export const WatchlistWithoutAssetSchema = type({
  account_id: type('string.uuid').describe(
    'Unique identifier of the account that owns this watchlist.\n',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When watchlist was created'),
  id: type('string.uuid').describe('Unique identifier of the watchlist itself.\n'),
  name: type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .describe('User friendly Name of watchlist'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When watchlist was last updated'),
}).describe('Represents a set of securities observed by a user.')

export type WatchlistWithoutAsset = typeof WatchlistWithoutAssetSchema.infer

export const WhitelistedAddressSchema = type({
  'address?': type('string').describe('The whitelisted address'),
  'asset?': type('string').describe('Symbol of underlying asset for the whitelisted address'),
  'chain?': type('string').describe('Underlying network this address represents'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp (RFC3339) of account creation.'),
  'id?': type('string').describe('Unique ID for whitelisted address'),
  'status?': type("'APPROVED' | 'PENDING'").describe(
    'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
  ),
  'travel_rule_info?': TravelRuleInfoSchema.describe(
    'Travel rule information associated with the whitelisted address.',
  ),
})

export type WhitelistedAddress = typeof WhitelistedAddressSchema.infer

export const BicSchema = type('string')
  .and(/^[A-Z0-9]{11}$/)
  .narrow((data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'))
  .describe('Business Identifier Code (BIC/SWIFT).')

export type Bic = typeof BicSchema.infer

export const BondStatusSchema = type("'outstanding' | 'matured' | 'pre_issuance'").describe(
  'Status of the bond.',
)

export type BondStatus = typeof BondStatusSchema.infer

export const CalendarDaySchema = type({
  core_end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the core market session.'),
  core_start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the core market session.'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the calendar day.'),
  'lunch_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the lunch session.'),
  'lunch_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the lunch session.'),
  'post_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the after-hours session.'),
  'post_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the after-hours session.'),
  'pre_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the pre-market session.'),
  'pre_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the pre-market session.'),
  'settlement_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The settlement date.'),
}).describe('A calendar day.')

export type CalendarDay = typeof CalendarDaySchema.infer

export const CallTypeSchema = type("'ordinary' | 'make_whole' | 'regulatory' | 'special'").describe(
  'The type of call on the bond refers to one of a variety of circumstances under which a callable bond may be called.',
)

export type CallType = typeof CallTypeSchema.infer

export const MarketAcronymSchema = type('string').describe('The acronym of the market.')

export type MarketAcronym = typeof MarketAcronymSchema.infer

export const MicSchema = type('string')
  .and(/^[A-Z0-9]{4}$/)
  .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
  .describe('Market identifier code (ISO 10383).')

export type Mic = typeof MicSchema.infer

export const MarketNameSchema = type('string').describe('The full name of the market.')

export type MarketName = typeof MarketNameSchema.infer

export const MarketTimezoneSchema = type('string').describe('The timezone of the market.')

export type MarketTimezone = typeof MarketTimezoneSchema.infer

export const PublicMarketSchema = type({
  acronym: MarketAcronymSchema,
  'bic?': BicSchema,
  'mic?': MicSchema,
  name: MarketNameSchema,
  timezone: MarketTimezoneSchema,
}).describe('A market.')

export type PublicMarket = typeof PublicMarketSchema.infer

export const PhaseSchema = type("'closed' | 'pre' | 'core' | 'lunch' | 'post'")

export type Phase = typeof PhaseSchema.infer

export const ClockSchema = type({
  is_market_day: type('boolean').describe('Whether the clock is on a market day.'),
  market: PublicMarketSchema,
  next_market_close: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Next market close timestamp'),
  next_market_open: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Next market open timestamp'),
  phase: PhaseSchema,
  phase_until: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end of the current phase.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time on the clock.'),
})

export type Clock = typeof ClockSchema.infer

export const ClockRespSchema = type({ clocks: type(ClockSchema).array() }).describe(
  'Clock response.',
)

export type ClockResp = typeof ClockRespSchema.infer

export const CouponFrequencySchema = type(
  "'annual' | 'semi_annual' | 'quarterly' | 'monthly' | 'zero'",
).describe('How often the coupon is paid')

export type CouponFrequency = typeof CouponFrequencySchema.infer

export const CouponTypeSchema = type("'fixed' | 'floating' | 'zero'").describe(
  'The type of the coupon rate',
)

export type CouponType = typeof CouponTypeSchema.infer

export const DayCountSchema = type(
  "'A/360' | 'A/365' | '30/360' | '30/365' | 'A/A' | '30E/360' | 'B/252' | 'A/364'",
).describe(
  'The day count convention used to calculate accrued interest.\n\n- `A/360`: calculates the daily interest using a 360-day year and then multiplies that by the actual number of days in each time period.\n- `A/365`: calculates the daily interest using a 365-day year and then multiplies that by the actual number of days in each time period.\n- `30/360`: calculates the daily interest using a 360-day year and then multiplies that by 30 (standardized month).\n- `30/365`: calculates the daily interest using a 365-day year and then multiplies that by 30 (standardized month).\n- `A/A`: calculates the daily interest using the actual number of days in the year and then multiplies that by the actual number of days in each time period.\n- `30E/360`: number of days equals to the actual number of days (for February). If the start date or the end date of the period is the 31st of a month, that date is set to the 30th. The number of days in a year is 360.\n- `B/252`: calculates the daily interest using a 252-business-day year and then multiplies that by the actual number of days in each time period.\n- `A/364`: calculates the daily interest using a 364-day year and then multiplies that by the actual number of days in each time period.\n',
)

export type DayCount = typeof DayCountSchema.infer

export const LegacyCalendarDaySchema = type({
  close: type('string').describe('The time the market closes at on this date in HH:MM format.'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date string in YYYY-MM-DD format.'),
  open: type('string').describe('The time the market opens at on this date in HH:MM format.'),
  session_close: type('string').describe(
    'The time the session closes at on this date in HHMM format.',
  ),
  session_open: type('string').describe(
    'The time the session opens at on this date in HHMM format.',
  ),
  settlement_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
  ),
}).describe('A calendar day.')

export type LegacyCalendarDay = typeof LegacyCalendarDaySchema.infer

export const LegacyClockSchema = type({
  is_open: type('boolean').describe('Whether or not the market is open.'),
  next_close: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Next market close timestamp.'),
  next_open: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Next market open timestamp.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Current timestamp.'),
})

export type LegacyClock = typeof LegacyClockSchema.infer

export const LegacyPublicCalendarRespSchema = type(LegacyCalendarDaySchema).array()

export type LegacyPublicCalendarResp = typeof LegacyPublicCalendarRespSchema.infer

export const MarketSchema = type
  .enumerated(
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
  )
  .describe('The market identifier (MIC, BIC, or acronym).')

export type Market = typeof MarketSchema.infer

export const PublicCalendarRespSchema = type({
  calendar: type(CalendarDaySchema).array().describe('The market calendar.'),
  market: PublicMarketSchema,
}).describe('Calendar response.')

export type PublicCalendarResp = typeof PublicCalendarRespSchema.infer

export const SpOutlookSchema = type(
  "'positive' | 'negative' | 'developing' | 'stable' | 'not_rated' | 'not_meaningful'",
).describe(
  "A Standard & Poor's rating outlook indicates S&P's view regarding the potential direction of a long-term credit rating over the intermediate term (2 years for investment grade, 1 year for speculative grade)",
)

export type SpOutlook = typeof SpOutlookSchema.infer

export const TreasurySubtypeSchema = type(
  "'bond' | 'bill' | 'note' | 'strips' | 'tips' | 'floating'",
).describe('The subtype of the treasury.')

export type TreasurySubtype = typeof TreasurySubtypeSchema.infer

export const UsCorporateSchema = type({
  'accrued_interest?': type('number').describe(
    'The interest that has accumulated on a bond in dollars per bond between the last interest payment and the present date that has not yet been paid to the bondholder',
  ),
  bond_status: BondStatusSchema,
  'call_type?': CallTypeSchema,
  callable: type('boolean').describe(
    'Whether the bond is callable, meaning the issuer has the right, but not the obligation to redeem the bond - in other words, pay out the bondholder - before its maturity date at a set price (the call price)',
  ),
  'close_price?': type('number').describe(
    'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
  ),
  'close_price_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the close price'),
  'close_yield_to_maturity?': type('number').describe(
    'Yield to maturity of the treasury after the last close',
  ),
  'close_yield_to_worst?': type('number').describe(
    'Yield to worst of the treasury after the last close',
  ),
  convertible: type('boolean').describe('A flag indicating whether the bond is convertible'),
  country_domicile: type('string').describe(
    'The country where the corporate is domiciled in the 2-alpha country code format (e.g., US, CA)',
  ),
  coupon: type('number').describe(
    'The annual interest rate paid on the bond as a percentage of par value',
  ),
  coupon_frequency: CouponFrequencySchema,
  coupon_type: CouponTypeSchema,
  cusip: type('string')
    .and(/^[A-Z0-9]{9}$/)
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe('CUSIP is a nine-character alphanumeric code that uniquely identifies the security'),
  dated_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The dated date marks the beginning of the period for which interest starts accruing on the bond',
  ),
  day_count: DayCountSchema,
  description: type('string').describe('Description of the corporate bond'),
  description_short: type('string').describe('Short description of the corporate bond'),
  'first_coupon_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the first coupon payment'),
  fractionable: type('boolean').describe(
    'Whether the corporate can be traded in fractional amounts',
  ),
  isin: type('string')
    .and(/^[A-Z]{2}[A-Z0-9]{9}[0-9]$/)
    .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
    .describe('International Securities Identification Number'),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date on which the bond was issued'),
  issue_minimum_denomination: type('number').describe(
    'The smallest unit of the bond that can be purchased at its initial offering',
  ),
  issue_price: type('number').describe(
    'The price at which the bond was originally issued as a percentage of par value',
  ),
  issue_size: type('number').describe(
    'The total size amount of the bond issue in the issuing currency',
  ),
  issuer: type('string').describe('The name of the issuer of the corporate bond'),
  'last_coupon_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the last coupon payment'),
  'liquidity_institutional_aggregate?': type('number').describe(
    'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell (no minimum trading sizes)',
  ),
  'liquidity_institutional_buy?': type('number').describe(
    'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy (no minimum trading sizes)',
  ),
  'liquidity_institutional_sell?': type('number').describe(
    'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell (no minimum trading sizes)',
  ),
  'liquidity_micro_aggregate?': type('number').describe(
    'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to $1,000.00',
  ),
  'liquidity_micro_buy?': type('number').describe(
    'Score (from 1-5 if the bond is priced, or null if the bond is not tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $1,000.00',
  ),
  'liquidity_micro_sell?': type('number').describe(
    'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to $1,000.00',
  ),
  'liquidity_retail_aggregate?': type('number').describe(
    'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to 10,000',
  ),
  'liquidity_retail_buy?': type('number').describe(
    'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $10,000.00',
  ),
  'liquidity_retail_sell?': type('number').describe(
    'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to 10,000',
  ),
  marginable: type('boolean').describe('Whether the corporate is marginable'),
  'maturity_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date on which the bond matures'),
  'next_call_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the next possible call on the bond.'),
  'next_call_price?': type('number').describe(
    'The price at which a callable bond can be redeemed by the issuer on the next call date, as a percentage of par.',
  ),
  'next_coupon_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the next coupon payment'),
  par_value: type('number').describe(
    'The amount that the issuer of the bond will pay back to the bondholder upon maturity',
  ),
  perpetual: type('boolean').describe('A flag representing whether a bond is perpetual'),
  puttable: type('boolean').describe(
    'Whether the bond is puttable, meaning the bondholder has the right, but not the obligation to sell the bond back to the issuer at a set price (the put price) on specified dates before maturity',
  ),
  reg_s: type('boolean').describe(
    'Indicates whether the security falls under Regulation S, a rule that provides an exemption from the registration requirements for securities offerings made outside the United States',
  ),
  'reissue_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date on which the corporate was reissued'),
  'reissue_price?': type('number').describe(
    'The price at which the corporate was reissued as a percentage of par value',
  ),
  'reissue_size?': type('number').describe(
    'The total size amount of the corporate reissue in the issuing currency',
  ),
  sector: type('string').describe('The sector of the corporate bond'),
  seniority: type('string').describe('The seniority of the corporate bond'),
  'sp_creditwatch?': type('string').describe(
    "S&P's CreditWatch highlights S&P's opinion regarding the potential direction of a short-term or long-term rating",
  ),
  'sp_creditwatch_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The date of the most recent Standard & Poor's CreditWatch for the bond in YYYY-MM-DD format",
  ),
  'sp_outlook?': SpOutlookSchema,
  'sp_outlook_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The date of the most recent Standard & Poor's outlook for the bond in YYYY-MM-DD format",
  ),
  'sp_rating?': type('string').describe(
    "Standard & Poor's rating for the bond in the standard AAA - D format",
  ),
  'sp_rating_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The date in the timezone of the issuing country of the most recent Standard & Poor's rating for the bond in YYYY-MM-DD format",
  ),
  ticker: type('string').describe('The ticker symbol of the corporate'),
  tradable: type('boolean').describe('Whether the treasury is tradable'),
}).describe('A US corporate')

export type UsCorporate = typeof UsCorporateSchema.infer

export const UsCorporatesRespSchema = type({ us_corporates: type(UsCorporateSchema).array() })

export type UsCorporatesResp = typeof UsCorporatesRespSchema.infer

export const UsTreasurySchema = type({
  bond_status: BondStatusSchema,
  'close_price?': type('number').describe(
    'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
  ),
  'close_price_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the close price'),
  'close_yield_to_maturity?': type('number').describe(
    'Yield to maturity of the treasury after the last close',
  ),
  'close_yield_to_worst?': type('number').describe(
    'Yield to worst of the treasury after the last close',
  ),
  coupon: type('number').describe(
    'The annual interest rate paid on the bond as a percentage of par value',
  ),
  coupon_frequency: CouponFrequencySchema,
  coupon_type: CouponTypeSchema,
  cusip: type('string')
    .and(/^[A-Z0-9]{9}$/)
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe('CUSIP is a nine-character alphanumeric code that uniquely identifies the security'),
  description: type('string').describe('Description of the treasury'),
  description_short: type('string').describe('Short description of the treasury'),
  'first_coupon_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the first coupon payment'),
  fractionable: type('boolean').describe(
    'Whether the treasury can be traded in fractional amounts',
  ),
  isin: type('string')
    .and(/^[A-Z]{2}[A-Z0-9]{9}[0-9]$/)
    .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
    .describe('International Securities Identification Number'),
  issue_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date on which the bond was issued'),
  'last_coupon_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the last coupon payment'),
  maturity_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date on which the bond matures'),
  'next_coupon_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the next coupon payment'),
  subtype: TreasurySubtypeSchema,
  tradable: type('boolean').describe('Whether the treasury is tradable'),
}).describe('A US treasury')

export type UsTreasury = typeof UsTreasurySchema.infer

export const UsTreasuriesRespSchema = type({ us_treasuries: type(UsTreasurySchema).array() })

export type UsTreasuriesResp = typeof UsTreasuriesRespSchema.infer

export const AccountDocumentTypeParamsSchema = type(
  "'account_application' | 'account_statement' | 'crypto_account_statement' | 'options_application' | 'tax_statement' | 'trade_confirmation_json' | 'trade_confirmation'",
)
export const AccountIDParamsSchema = type('string.uuid')
export const ActivityTypeParamsSchema = ActivityTypeFilterSchema
export const AfterParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const AssetClassParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type("'us_equity' | 'us_option' | 'crypto' | 'all'").array(),
)
export const DirectionParamsSchema = type("'asc' | 'desc'")
export const DocumentIDParamsSchema = type('string.uuid')
export const IdempotencyKeyParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
)
export const LegacyIdempotencyKeyParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)
export const OrderIDParamsSchema = type('string.uuid')
export const PageTokenParamsSchema = type('string')
export const SortParamsSchema = type("'asc' | 'desc'")
export const SymbolsParamsSchema = type('string')
export const UntilParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const EndParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const LegacyDateTypeParamsSchema = type("'TRADING' | 'SETTLEMENT'")
export const LegacyEndParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const LegacyStartParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const MarketParamsSchema = MarketSchema
export const MarketsParamsSchema = type('string')
export const StartParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const TimeParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const TimezoneParamsSchema = type("'UTC'")

export const DeprecatedParamsHeaderSchema = type('string')
export const IdempotencyReplayedHeaderSchema = type('boolean')
export const RatelimitLimitHeaderSchema = type('number.integer')
export const RatelimitRemainingHeaderSchema = type('number.integer')
export const RatelimitResetHeaderSchema = type('number.integer')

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
  content: { 'application/json': { schema: type('string') } },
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
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  response: { '~standard': FundingWalletSchema['~standard'] },
})

export const postV1betaAccountsAccountIdFundingWalletHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  response: { '~standard': FundingWalletSchema['~standard'] },
})

export const getV1betaAccountsAccountIdFundingWalletFundingDetailsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'payment_type?': FundingDetailPaymentTypeSchema, 'currency?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
})

export const postV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      account_number: type('string').describe('Bank account number.'),
      'account_type?': type("'checking' | 'savings'").describe('Bank account type.'),
      'bank_account_holder_name?': type('string').describe("Bank account holder's name."),
      bank_country: type('string').describe(
        "Two-letter code for the country in which the beneficiary's bank account is held.",
      ),
      bank_name: 'string',
      'bic_swift?': type('string').describe('BIC/SWIFT code'),
      city: type('string').describe('City'),
      currency: type('string').describe(
        "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
      ),
      'iban?': type('string').describe('IBAN code'),
      'postal_code?': type('string').describe('Postal code'),
      'routing_code?': type('string').describe(
        'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
      ),
      'routing_code_type?': type(
        "'sort_code' | 'aba' | 'bsb_code' | 'institution_no' | 'bank_code' | 'branch_code' | 'clabe' | 'cnaps' | 'ifsc'",
      ).describe(
        'Local payment routing system. If supplied, routing_code should also be supplied.',
      ),
      'state_or_province?': type('string').describe('State or province.'),
      street_address: type('string').describe('First line of address.'),
    })['~standard'],
  },
  response: { '~standard': FundingWalletRecipientBankSchema['~standard'] },
})

export const deleteV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
})

export const getV1betaAccountsAccountIdFundingWalletTransfersHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  response: { '~standard': ListTransfersResponseSchema['~standard'] },
})

export const getV1betaAccountsAccountIdFundingWalletTransfersTransferIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string', transfer_id: 'string' })['~standard'] },
  response: { '~standard': FundingWalletTransferSchema['~standard'] },
})

export const postV1betaAccountsAccountIdFundingWalletWithdrawalHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: { '~standard': CreateFundingWalletWithdrawalRequestSchema['~standard'] },
  response: { '~standard': FundingWalletTransferSchema['~standard'] },
})

export const postV1betaAccountsFundingWalletHandler = defineHandler({
  json: { '~standard': BatchCreateFundingWalletRequestSchema['~standard'] },
  response: { '~standard': BatchCreateFundingWalletResponseSchema['~standard'] },
})

export const postV1betaDemoBankingFundingHandler = defineHandler({
  json: { '~standard': DemoFundingTransferSchema['~standard'] },
  response: { '~standard': DemoFundingTransferSchema['~standard'] },
})

export const getV1beta1AcatsHandler = defineHandler({
  query: {
    '~standard': type({
      'account_number?': 'string',
      'transfer_type?': AcatsDtccTransferTypeSchema,
      'transfer_direction?': AcatsTransferDirectionSchema,
      'transfer_status?': AcatsTransferStatusSchema,
      'dtcc_status?': AcatsDtccStatusSchema,
      'contra_broker_number?': 'string',
      'since?': AcatsTimestampSchema,
      'until?': AcatsTimestampSchema,
      'sort_direction?': AcatsSortDirectionSchema,
      'sort_by?':
        "'account_number' | 'total_transfer_value' | 'created_at' | 'contra_account_number' | 'contra_broker_number' | 'external_transfer_id' | 'settled_at' | 'status' | 'transfer_type' | 'updated_at'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page_token?': AcatsPageTokenSchema,
    })['~standard'],
  },
  response: { '~standard': AcatsListTransfersResponseSchema['~standard'] },
})

export const getV1beta1AcatsAccountIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page_token?': AcatsPageTokenSchema,
    })['~standard'],
  },
  response: { '~standard': AcatsListTransfersResponseSchema['~standard'] },
})

export const postV1beta1AcatsAccountIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': AcatsInitiateTransferRequestSchema['~standard'] },
  response: { '~standard': AcatsInitiateTransferResponseSchema['~standard'] },
})

export const getV1beta1AcatsAccountIdAcatsIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid', acats_id: 'string.uuid' })['~standard'] },
  response: { '~standard': AcatsTransferSchema['~standard'] },
})

export const getV1beta1AcatsAccountIdAcatsIdAssetsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid', acats_id: 'string.uuid' })['~standard'] },
  response: { '~standard': AcatsListAssetsResponseSchema['~standard'] },
})

export const getV1beta1AcatsContrabrokersHandler = defineHandler({
  response: { '~standard': AcatsListContraBrokersResponseSchema['~standard'] },
})

export const getV1beta1LogosSymbolHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: { '~standard': type({ 'placeholder?': 'string' })['~standard'] },
})

export const getV1AccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'created_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'status?': 'string',
      'sort?': "'asc' | 'desc'",
      'entities?':
        "'agreements' | 'contact' | 'disclosures' | 'documents' | 'identity' | 'trading_configurations' | 'trusted_contact'",
    })['~standard'],
  },
  response: { '~standard': type(AccountExtendedSchema).array()['~standard'] },
})

export const postV1AccountsHandler = defineHandler({
  json: { '~standard': AccountCreationRequestSchema['~standard'] },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getV1AccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  response: { '~standard': AccountExtendedSchema['~standard'] },
})

export const patchV1AccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': AccountUpdateRequestSchema['~standard'] },
  response: { '~standard': AccountExtendedSchema['~standard'] },
})

export const getV1AccountsAccountIdAchRelationshipsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'statuses?': 'string' })['~standard'] },
  response: { '~standard': type(ACHRelationshipSchema).array()['~standard'] },
})

export const postV1AccountsAccountIdAchRelationshipsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateACHRelationshipRequestSchema['~standard'] },
  response: { '~standard': ACHRelationshipSchema['~standard'] },
})

export const deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', ach_relationship_id: 'string.uuid' })[
      '~standard'
    ],
  },
})

export const postV1AccountsAccountIdActionsCloseHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
})

export const getV1AccountsAccountIdCipHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  response: { '~standard': CIPInfoSchema['~standard'] },
})

export const postV1AccountsAccountIdCipHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: { '~standard': CIPInfoSchema['~standard'] },
})

export const getV1AccountsAccountIdDocumentsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'type?':
        "'account_application' | 'account_statement' | 'crypto_account_statement' | 'options_application' | 'tax_statement' | 'trade_confirmation_json' | 'trade_confirmation'",
    })['~standard'],
  },
  response: { '~standard': type(AccountDocumentSchema).array()['~standard'] },
})

export const getV1AccountsAccountIdDocumentsDocumentIdDownloadHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', document_id: 'string.uuid' })['~standard'],
  },
})

export const postV1AccountsAccountIdDocumentsUploadHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': type(OwnerDocumentUploadRequestSchema).array()['~standard'] },
})

export const getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string', document_id: 'string' })['~standard'] },
})

export const patchV1AccountsAccountIdOnfidoSdkHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      outcome: OnfidoSDKOutcomeSchema,
      'reason?': type('string').describe('Any additional information related to the outcome'),
      token: type('string').describe(
        'The SDK token associated with the SDK flow you are updating the outcome for',
      ),
    })['~standard'],
  },
})

export const getV1AccountsAccountIdOnfidoSdkTokensHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'referrer?': 'string', 'platform?': 'string' })['~standard'] },
  response: { '~standard': type({ 'token?': 'string' })['~standard'] },
})

export const postV1AccountsAccountIdOptionsApprovalHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': OptionsApprovalRequestSchema['~standard'] },
  response: { '~standard': OptionsApprovalResponseSchema['~standard'] },
})

export const getV1AccountsAccountIdRecipientBanksHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({ 'status?': "'ACTIVE' | 'INACTIVE'", 'bank_name?': 'string' })['~standard'],
  },
  response: { '~standard': type(BankSchema).array()['~standard'] },
})

export const postV1AccountsAccountIdRecipientBanksHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateBankRequestSchema['~standard'] },
  response: { '~standard': BankSchema['~standard'] },
})

export const deleteV1AccountsAccountIdRecipientBanksBankIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid', bank_id: 'string.uuid' })['~standard'] },
})

export const postV1AccountsAccountIdTokenizationCallbackMintHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': TokenizationMintCallbackSchema['~standard'] },
  response: { '~standard': TokenizationRequestSchema['~standard'] },
})

export const postV1AccountsAccountIdTokenizationCallbackRedeemHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': TokenizationRedeemRequestSchema['~standard'] },
  response: { '~standard': TokenizationRedeemResponseSchema['~standard'] },
})

export const postV1AccountsAccountIdTokenizationMintHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': TokenizationMintRequestSchema['~standard'] },
  response: { '~standard': TokenizationMintResponseSchema['~standard'] },
})

export const getV1AccountsAccountIdTokenizationRequestsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'type?': "'mint' | 'redeem'",
      'status?': "'pending' | 'rejected' | 'completed'",
      'underlying_symbol?': 'string',
      'issuer?': TokenizationIssuerSchema,
      'network?': TokenizationNetworkSchema,
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(TokenizationRequestSchema).array()['~standard'] },
})

export const getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdHandler = defineHandler(
  {
    param: {
      '~standard': type({ account_id: 'string.uuid', tokenization_request_id: 'string.uuid' })[
        '~standard'
      ],
    },
    response: { '~standard': TokenizationRequestSchema['~standard'] },
  },
)

export const getV1AccountsAccountIdTokenizationRequestsByClientRequestIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ client_request_id: 'string' })['~standard'] },
  response: { '~standard': TokenizationRequestSchema['~standard'] },
})

export const getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ issuer_request_id: 'string' })['~standard'] },
  response: { '~standard': TokenizationRequestSchema['~standard'] },
})

export const getV1AccountsAccountIdTransfersHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'direction?': "'INCOMING' | 'OUTGOING'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(TransferSchema).array()['~standard'] },
})

export const postV1AccountsAccountIdTransfersHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({
      'idempotency-key?': type('string').narrow(
        (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': CreateTransferRequestSchema['~standard'] },
  response: { '~standard': TransferSchema['~standard'] },
})

export const deleteV1AccountsAccountIdTransfersTransferIdHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', transfer_id: 'string.uuid' })['~standard'],
  },
})

export const getV1AccountsAccountIdWalletsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'asset?': 'string',
      'chain?': "'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'",
      'network?': "'ethereum' | 'solana'",
    })['~standard'],
  },
  response: { '~standard': CryptoWalletSchema['~standard'] },
})

export const getV1AccountsAccountIdWalletsTransfersHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  response: { '~standard': CryptoTransferSchema['~standard'] },
})

export const postV1AccountsAccountIdWalletsTransfersHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateCryptoTransferRequestSchema['~standard'] },
  response: { '~standard': CryptoTransferSchema['~standard'] },
})

export const getV1AccountsAccountIdWalletsTransfersTransferIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid', transfer_id: 'string' })['~standard'] },
  response: { '~standard': CryptoTransferSchema['~standard'] },
})

export const getV1AccountsAccountIdWalletsWhitelistsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WhitelistedAddressSchema['~standard'] },
})

export const postV1AccountsAccountIdWalletsWhitelistsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'address?': type('string').describe('The address to be whitelisted'),
      'asset?': type('string').describe('Symbol of underlying asset for the whitelisted address'),
      'chain?': type("'SOL' | 'ETH' | 'BTC' | 'XRP' | 'ARB'").describe(
        'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
      ),
      'travel_rule_info?': TravelRuleInfoSchema,
    })['~standard'],
  },
  response: { '~standard': WhitelistedAddressSchema['~standard'] },
})

export const deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', whitelisted_address_id: 'string' })['~standard'],
  },
})

export const patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler =
  defineHandler({
    param: {
      '~standard': type({ account_id: 'string.uuid', whitelisted_address_id: 'string.uuid' })[
        '~standard'
      ],
    },
    json: { '~standard': UpdateWhitelistedAddressTravelRuleInfoRequestSchema['~standard'] },
  })

export const getV1AccountsActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string.uuid',
      'activity_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ActivityTypeFilterSchema).array(),
      ),
      'category?': "'trade_activity' | 'non_trade_activity'",
      'order_id?': 'string.uuid',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'direction?': "'asc' | 'desc'",
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ActivitySchema).array()['~standard'] },
})

export const getV1AccountsActivitiesActivityTypeHandler = defineHandler({
  param: { '~standard': type({ activity_type: ActivityTypeFilterSchema })['~standard'] },
  query: {
    '~standard': type({
      'account_id?': 'string.uuid',
      'order_id?': 'string.uuid',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'direction?': "'asc' | 'desc'",
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ActivitySchema).array()['~standard'] },
})

export const getV1AccountsIraExcessContributionsHandler = defineHandler({
  response: { '~standard': type(OvercontributedIRAAccountSchema).array()['~standard'] },
})

export const getV1AccountsOptionsApprovalsHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string.uuid',
      'requested_level?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3')
        .describe(
          'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
      'approved_level?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3')
        .describe(
          'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
        ),
      'status?': OptionsApprovalStatusSchema,
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': OptionsApprovalsListSchema['~standard'] },
})

export const getV1AccountsPositionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'as_of?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'positions?': type({}),
    })['~standard'],
  },
})

export const postV1AgreementsHandler = defineHandler({
  json: { '~standard': CreateAgreementRequestSchema['~standard'] },
  response: { '~standard': SignedAgreementSchema['~standard'] },
})

export const getV1AssetsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': "'active' | 'inactive' | 'all'",
      'asset_class?': "'us_equity' | 'crypto'",
      'attributes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'ptp_no_exception' | 'ptp_with_exception' | 'ipo' | 'has_options' | 'options_late_close' | 'fractional_eh_enabled' | 'overnight_tradable' | 'overnight_halted'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(AssetSchema).array()['~standard'] },
})

export const getV1AssetsSymbolOrAssetIdHandler = defineHandler({
  param: { '~standard': type({ symbol_or_asset_id: 'string' })['~standard'] },
  response: { '~standard': AssetSchema['~standard'] },
})

export const getV1AssetsEntryRequirementsHandler = defineHandler({
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': type(AssetEntryRequirementsSchema).array()['~standard'] },
})

export const getV1AssetsFixedIncomeUsCorporatesHandler = defineHandler({
  query: {
    '~standard': type({
      'bond_status?': BondStatusSchema,
      'isins?': 'string',
      'cusips?': 'string',
      'tickers?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsCorporatesRespSchema['~standard'] },
})

export const getV1AssetsFixedIncomeUsTreasuriesHandler = defineHandler({
  query: {
    '~standard': type({
      'subtype?': TreasurySubtypeSchema,
      'bond_status?': BondStatusSchema,
      'cusips?': 'string',
      'isins?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsTreasuriesRespSchema['~standard'] },
})

export const getV1CalendarHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_type?': "'TRADING' | 'SETTLEMENT'",
    })['~standard'],
  },
  response: { '~standard': LegacyPublicCalendarRespSchema['~standard'] },
})

export const getV1CashInterestAprTiersHandler = defineHandler({
  response: { '~standard': ListAPRTiersResponseSchema['~standard'] },
})

export const getV1ClockHandler = defineHandler({
  response: { '~standard': LegacyClockSchema['~standard'] },
})

export const getV1CorporateActionsAnnouncementsHandler = defineHandler({
  query: {
    '~standard': type({
      ca_types: 'string',
      since: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      until: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'symbol?': 'string',
      'cusip?': 'string',
      'date_type?': "'declaration_date' | 'ex_date' | 'record_date' | 'payable_date'",
    })['~standard'],
  },
  response: { '~standard': type(AnnouncementSchema).array()['~standard'] },
})

export const getV1CorporateActionsAnnouncementsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1CountryInfoHandler = defineHandler({
  response: { '~standard': CountryInfosSchema['~standard'] },
})

export const getV1EventsAccountsStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'since_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'until_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'id?': 'string',
    })['~standard'],
  },
})

export const getV1EventsJournalsStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'since_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'until_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'id?': 'string',
    })['~standard'],
  },
})

export const getV1EventsNtaHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': 'string',
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'since_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'until_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'include_preprocessing?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'group_id?': 'string.uuid',
    })['~standard'],
  },
})

export const getV1EventsTransfersStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'since_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'until_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'since_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_ulid?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const getV1FpslAnalyticsAccountIdLoansHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': FPSLAnalyticsLoansResponseSchema['~standard'] },
})

export const getV1FpslLoansHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string.uuid',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_token?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  response: { '~standard': ListFPSLLoansResponseSchema['~standard'] },
})

export const getV1FpslTiersHandler = defineHandler({
  response: { '~standard': type(FPSLTierSchema).array()['~standard'] },
})

export const getV1InstantFundingHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_by?': ListSortBySchema,
      'sort_order?': SortOrderSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'system_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'deadline?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'status?': InstantFundingStatusSchema,
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(InstantFundingSchema).array()['~standard'] },
})

export const postV1InstantFundingHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': CreateIFTransferRequestSchema['~standard'] },
  response: { '~standard': InstantFundingSchema['~standard'] },
})

export const getV1InstantFundingInstantFundingIdHandler = defineHandler({
  param: { '~standard': type({ instant_funding_id: 'string' })['~standard'] },
  response: { '~standard': InstantFundingSchema['~standard'] },
})

export const deleteV1InstantFundingInstantFundingIdHandler = defineHandler({
  param: { '~standard': type({ instant_funding_id: 'string' })['~standard'] },
})

export const getV1InstantFundingLimitsHandler = defineHandler({
  response: { '~standard': CorrespondentLimitSchema['~standard'] },
})

export const getV1InstantFundingLimitsAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      account_numbers: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(AccountLimitSchema).array()['~standard'] },
})

export const getV1InstantFundingReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'report_type?': "'summary' | 'detail'",
      'system_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': type(ReportsResponseSchema).array()['~standard'] },
})

export const getV1InstantFundingSettlementsHandler = defineHandler({
  query: { '~standard': type({ 'statuses?': 'string' })['~standard'] },
  response: { '~standard': SettlementsResponseSchema['~standard'] },
})

export const postV1InstantFundingSettlementsHandler = defineHandler({
  json: { '~standard': CreateSettlementRequestSchema['~standard'] },
  response: { '~standard': SettlementResponseSchema['~standard'] },
})

export const getV1InstantFundingSettlementsSettlementIdHandler = defineHandler({
  param: { '~standard': type({ settlement_id: 'string.uuid' })['~standard'] },
  response: { '~standard': SettlementResponseSchema['~standard'] },
})

export const getV1IposHandler = defineHandler({
  query: {
    '~standard': type({
      'availability?': "'available' | 'not_available' | 'closed'",
      'ticker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': IPOOfferingListResponseSchema['~standard'] },
})

export const getV1IposOfferingReferenceHandler = defineHandler({
  param: { '~standard': type({ offering_reference: 'string' })['~standard'] },
  response: { '~standard': IPOOfferingResponseSchema['~standard'] },
})

export const getV1JitSettlementsHandler = defineHandler({
  query: { '~standard': type({ 'statuses?': 'string' })['~standard'] },
  response: { '~standard': SettlementsResponseSchema['~standard'] },
})

export const postV1JitSettlementsHandler = defineHandler({
  json: { '~standard': CreateJITSettlementRequestSchema['~standard'] },
  response: { '~standard': SettlementResponseSchema['~standard'] },
})

export const getV1JitSettlementsSettlementIdHandler = defineHandler({
  param: { '~standard': type({ settlement_id: 'string.uuid' })['~standard'] },
  response: { '~standard': SettlementResponseSchema['~standard'] },
})

export const getV1JournalsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'status?': JournalStatusSchema,
      'entry_type?': "'JNLC' | 'JNLS'",
      'to_account?': 'string.uuid',
      'from_account?': 'string.uuid',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(JournalSchema).array()['~standard'] },
})

export const postV1JournalsHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': CreateJournalRequestSchema['~standard'] },
  response: { '~standard': JournalSchema['~standard'] },
})

export const getV1JournalsJournalIdHandler = defineHandler({
  param: { '~standard': type({ journal_id: 'string.uuid' })['~standard'] },
  response: { '~standard': JournalSchema['~standard'] },
})

export const deleteV1JournalsJournalIdHandler = defineHandler({
  param: { '~standard': type({ journal_id: 'string.uuid' })['~standard'] },
})

export const postV1JournalsBatchHandler = defineHandler({
  header: {
    '~standard': type({
      'idempotency-key?': type('string').narrow(
        (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
      ),
    })['~standard'],
  },
  json: { '~standard': BatchJournalRequestSchema['~standard'] },
  response: { '~standard': type(BatchJournalResponseSchema).array()['~standard'] },
})

export const postV1JournalsReverseBatchHandler = defineHandler({
  json: { '~standard': ReverseBatchJournalRequestSchema['~standard'] },
  response: { '~standard': type(JNLCSchema).array()['~standard'] },
})

export const postV1OauthAuthorizeHandler = defineHandler({
  json: { '~standard': OAuthTokenRequestSchema['~standard'] },
  response: { '~standard': AuthorizeOAuthTokenResponseSchema['~standard'] },
})

export const getV1OauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'response_type?': "'code' | 'token'",
      'redirect_uri?': 'string',
      'scope?': 'string',
    })['~standard'],
  },
  response: { '~standard': OathClientResponseSchema['~standard'] },
})

export const postV1OauthTokenHandler = defineHandler({
  json: { '~standard': OAuthTokenRequestSchema['~standard'] },
  response: { '~standard': IssueOAuthTokenResponseSchema['~standard'] },
})

export const getV1OptionsContractsHandler = defineHandler({
  query: {
    '~standard': type({
      'underlying_symbols?': 'string',
      'show_deliverables?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': "'active' | 'inactive'",
      'expiration_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expiration_date_gte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'expiration_date_lte?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'root_symbol?': 'string',
      'type?': "'call' | 'put'",
      'style?': "'american' | 'european'",
      'strike_price_gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'strike_price_lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'page_token?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ppind?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'next_page_token?': NextPageTokenSchema,
      option_contracts: type(OptionContractSchema).array(),
    })['~standard'],
  },
})

export const getV1OptionsContractsSymbolOrIdHandler = defineHandler({
  param: { '~standard': type({ symbol_or_id: 'string' })['~standard'] },
  response: { '~standard': OptionContractSchema['~standard'] },
})

export const getV1RebalancingPortfoliosHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'description?': 'string',
      'symbol?': 'string',
      'portfolio_id?': 'string',
      'status?': "'active' | 'inactive' | 'needs_adjustment'",
    })['~standard'],
  },
  response: { '~standard': type(PortfolioSchema).array()['~standard'] },
})

export const postV1RebalancingPortfoliosHandler = defineHandler({
  json: {
    '~standard': type({
      'cooldown_days?': type('number.integer').describe(
        'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
      ),
      'description?': type('string').describe('Text to describe portfolio'),
      'name?': type('string').describe('Name of portfolio'),
      'rebalance_conditions?': type(RebalancingConditionsSchema)
        .array()
        .describe('Rebalancing conditions for portfolio'),
      'weights?': type(PortfolioWeightRequestSchema)
        .array()
        .describe(
          'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
        ),
    })['~standard'],
  },
  response: { '~standard': PortfolioSchema['~standard'] },
})

export const getV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: { '~standard': type({ portfolio_id: 'string' })['~standard'] },
  response: { '~standard': PortfolioSchema['~standard'] },
})

export const deleteV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: { '~standard': type({ portfolio_id: 'string' })['~standard'] },
})

export const patchV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: { '~standard': type({ portfolio_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'cooldown_days?': type('number.integer').describe('Used to update portfolio cooldown days.'),
      'description?': type('string').describe('Used to update portfolio description.'),
      'name?': type('string').describe('Used to update portfolio name.'),
      'rebalance_conditions?': type(RebalancingConditionsSchema)
        .array()
        .describe(
          "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
        ),
      'weights?': type(PortfolioWeightRequestSchema)
        .array()
        .describe('Used to update portfolio weights.'),
    }).narrow((data) => Object.keys(data).length >= 1)['~standard'],
  },
  response: { '~standard': PortfolioSchema['~standard'] },
})

export const getV1RebalancingRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string',
      'status?': 'string',
      'type?': 'string',
      'page_token?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000000',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      next_page_token: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe(
        'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
      ),
      runs: type(PortfolioRunSchema).array(),
    })['~standard'],
  },
})

export const postV1RebalancingRunsHandler = defineHandler({
  json: {
    '~standard': type({
      account_id: type('string.uuid').describe('The account to create the run for.'),
      'amount?': type('string | number | null').describe(
        'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
      ),
      type: type("'full_rebalance' | 'invest_cash'").describe(
        'The kind of rebalance run to create.',
      ),
      'weights?': type(PortfolioWeightRequestSchema)
        .array()
        .describe(
          "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
        ),
    })['~standard'],
  },
})

export const getV1RebalancingRunsRunIdHandler = defineHandler({
  param: { '~standard': type({ run_id: 'string' })['~standard'] },
  response: { '~standard': PortfolioRunSchema['~standard'] },
})

export const deleteV1RebalancingRunsRunIdHandler = defineHandler({
  param: { '~standard': type({ run_id: 'string' })['~standard'] },
})

export const getV1RebalancingSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string',
      'portfolio_id?': 'string',
      'page_token?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000000',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      next_page_token: type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe(
        'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
      ),
      subscriptions: type(PortfolioSubscriptionSchema).array(),
    })['~standard'],
  },
})

export const postV1RebalancingSubscriptionsHandler = defineHandler({
  json: {
    '~standard': type({
      'account_id?': type('string').describe(
        'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
      ),
      'portfolio_id?': type('string').describe('Portfolio ID. Portfolio must be active'),
      'trade_marker?': TradeMarkerSchema.describe(
        "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
      ),
    })['~standard'],
  },
  response: { '~standard': PortfolioSubscriptionSchema['~standard'] },
})

export const getV1RebalancingSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
  response: { '~standard': PortfolioSubscriptionSchema['~standard'] },
})

export const deleteV1RebalancingSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscription_id: 'string' })['~standard'] },
})

export const getV1ReportingEodAggregatePositionsHandler = defineHandler({
  query: {
    '~standard': type({
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'symbols?': 'string',
      'firm_accounts?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AggregatePositionResponseSchema).array()['~standard'] },
})

export const getV1ReportingEodCashInterestHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string.uuid',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'direction?': "'asc' | 'desc'",
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': EoDCashInterestReportResponseSchema['~standard'] },
})

export const getV1ReportingEodPositionsHandler = defineHandler({
  query: {
    '~standard': type({
      'account_id?': 'string.uuid',
      'asset?': 'string',
      'asof?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_token?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'asof?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe("The date of the snapshot in the 'YYYY-MM-DD' format."),
      'next_page_token?': NextPageTokenSchema,
      'positions?': type({ '[string]': type(PositionSchema).array() }).describe(
        'A detailed map of account IDs to their respective positions.',
      ),
    })['~standard'],
  },
})

export const postV1TestingIncomingWiresHandler = defineHandler({
  json: { '~standard': CreateSimulatedIncomingWireRequestSchema['~standard'] },
  response: { '~standard': SimulatedIncomingWireSchema['~standard'] },
})

export const getV1TradingAccountsAccountIdAccountHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  response: { '~standard': TradeAccountSchema['~standard'] },
})

export const patchV1TradingAccountsAccountIdAccountConfigurationsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: { '~standard': AccountConfigurationsSchema['~standard'] },
  response: { '~standard': AccountConfigurationsSchema['~standard'] },
})

export const getV1TradingAccountsAccountIdAccountPortfolioHistoryHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'period?': 'string',
      'timeframe?': PortfolioHistoryTimeframeSchema,
      'intraday_reporting?': "'market_hours' | 'extended_hours' | 'continuous'",
      'start?': 'string',
      'pnl_reset?': "'no_reset' | 'per_day'",
      'end?': 'string',
      'extended_hours?': 'string',
      'cashflow_types?': 'string',
    })['~standard'],
  },
  response: { '~standard': PortfolioHistorySchema['~standard'] },
})

export const getV1TradingAccountsAccountIdLimitsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  response: { '~standard': AccountTradingLimitSchema['~standard'] },
})

export const getV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'status?': "'open' | 'closed' | 'all'",
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'asset_class?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'us_equity' | 'us_option' | 'crypto' | 'all'").array(),
      ),
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'direction?': "'asc' | 'desc'",
      'nested?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'symbols?': 'string',
      'qty_above?': 'string',
      'qty_below?': 'string',
      'subtag?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(OrderSchema).array()['~standard'] },
})

export const postV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateOrderRequestSchema['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const deleteV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  response: { '~standard': type(OrderClosedResponseSchema).array()['~standard'] },
})

export const getV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid', order_id: 'string.uuid' })['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const deleteV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid', order_id: 'string.uuid' })['~standard'] },
})

export const patchV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid', order_id: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateOrderRequestSchema['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const postV1TradingAccountsAccountIdOrdersEstimationHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'notional?': 'string',
      'side?': OrderSideSchema,
      'swap_fee_bps?': 'number.integer',
      'symbol?': 'string',
      'time_in_force?': TimeInForceSchema,
      'type?': OrderTypeSchema,
    })['~standard'],
  },
  response: { '~standard': OrderSchema['~standard'] },
})

export const getV1TradingAccountsAccountIdOrdersByClientOrderIdHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ client_order_id: 'string' })['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const getV1TradingAccountsAccountIdPositionsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  response: { '~standard': type(PositionSchema).array()['~standard'] },
})

export const deleteV1TradingAccountsAccountIdPositionsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'cancel_orders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(PositionClosedResponseSchema).array()['~standard'] },
})

export const getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', symbol_or_asset_id: 'string' })['~standard'],
  },
  response: { '~standard': PositionSchema['~standard'] },
})

export const deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', symbol_or_asset_id: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'qty?': 'string', 'percentage?': 'string' })['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseHandler =
  defineHandler({
    param: {
      '~standard': type({ account_id: 'string.uuid', symbol_or_contract_id: 'string.uuid' })[
        '~standard'
      ],
    },
    json: { '~standard': DoNotExerciseRequestSchema['~standard'] },
    response: { '~standard': DoNotExerciseResponseSchema['~standard'] },
  })

export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseHandler =
  defineHandler({
    param: {
      '~standard': type({ account_id: 'string.uuid', symbol_or_contract_id: 'string.uuid' })[
        '~standard'
      ],
    },
    json: { '~standard': ExerciseRequestSchema['~standard'] },
    response: { '~standard': ExerciseResponseSchema['~standard'] },
  })

export const getV1TradingAccountsAccountIdWatchlistsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  response: { '~standard': type(WatchlistWithoutAssetSchema).array()['~standard'] },
})

export const postV1TradingAccountsAccountIdWatchlistsHandler = defineHandler({
  param: { '~standard': type({ account_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateWatchlistRequestSchema['~standard'] },
  response: { '~standard': WatchlistSchema['~standard'] },
})

export const getV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', watchlist_id: 'string.uuid' })['~standard'],
  },
  response: { '~standard': WatchlistSchema['~standard'] },
})

export const putV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', watchlist_id: 'string.uuid' })['~standard'],
  },
  json: { '~standard': CreateWatchlistRequestSchema['~standard'] },
  response: { '~standard': WatchlistSchema['~standard'] },
})

export const postV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', watchlist_id: 'string.uuid' })['~standard'],
  },
  json: {
    '~standard': type({
      'symbol?': type('string').describe(
        'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': WatchlistSchema['~standard'] },
})

export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string.uuid', watchlist_id: 'string.uuid' })['~standard'],
  },
})

export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolHandler = defineHandler({
  param: {
    '~standard': type({ account_id: 'string', watchlist_id: 'string', symbol: 'string' })[
      '~standard'
    ],
  },
})

export const getV1TransfersJitLedgerIdBalancesHandler = defineHandler({
  param: { '~standard': type({ ledger_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'activity_amount?': type('string').describe(
        'The number of transactions related to the ledger during the specified date range ',
      ),
      'ending_balance?': type('string').describe('Ledger balance at the end of the date range'),
      'id?': type('string').describe('The ledger ID'),
      'ledger_name?': type('string').describe('The ledger name'),
      'ledger_no?': type('string').describe('The ledger account number'),
      'starting_balance?': type('string').describe(
        'Ledger balance at the beginning of the date range',
      ),
      'transactions?': type(TransactionSchema).array(),
    })['~standard'],
  },
})

export const getV1TransfersJitLedgersHandler = defineHandler({
  response: { '~standard': type(JITLedgerAccountSchema).array()['~standard'] },
})

export const getV1TransfersJitLimitsHandler = defineHandler({
  response: { '~standard': DailyTradingLimitSchema['~standard'] },
})

export const getV1TransfersJitReportsHandler = defineHandler({
  query: {
    '~standard': type({
      report_type: JITReportTypeSchema,
      system_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'asset_class?': "'us_equity' | 'crypto'",
      'response_type?': "'inline' | 'download_url'",
    })['~standard'],
  },
  response: { '~standard': JITReportDownloadURLSchema['~standard'] },
})

export const getV1WalletsFeesEstimateHandler = defineHandler({
  query: {
    '~standard': type({
      'asset?': 'string',
      'from_address?': 'string',
      'to_address?': 'string',
      'amount?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'fee?': 'string' })['~standard'] },
})

export const getV1WalletsTravelRuleVaspsHandler = defineHandler({
  query: {
    '~standard': type({
      'q?': 'string',
      'emailDomain?': 'string',
      'chainalysisName?': 'string',
      'fields?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'order?': type('string').and(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
      'includeSubsidiaryVASPs?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': SearchVASPsResponseSchema['~standard'] },
})

export const getV2beta1AccountsAccountIdEventsActivitiesEventIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: 'string.uuid',
      event_id: type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const getV2beta1EventsActivitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const getV2CalendarMarketHandler = defineHandler({
  param: { '~standard': type({ market: MarketSchema })['~standard'] },
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'timezone?': "'UTC'",
    })['~standard'],
  },
  response: { '~standard': PublicCalendarRespSchema['~standard'] },
})

export const getV2ClockHandler = defineHandler({
  query: {
    '~standard': type({
      'markets?': 'string',
      'time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ClockRespSchema['~standard'] },
})

export const getV2EventsAdminActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const getV2EventsFundingStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const getV2EventsIposHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const getV2EventsJournalsStatusHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'id?': 'string',
    })['~standard'],
  },
})

export const getV2EventsRebalancerHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'last-event-id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/) })[
      '~standard'
    ],
  },
})

export const getV2EventsSystemHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})

export const getV2EventsTradesHandler = defineHandler({
  query: {
    '~standard': type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'since_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
      'until_id?': type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/),
    })['~standard'],
  },
})
