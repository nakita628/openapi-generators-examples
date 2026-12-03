import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ACHRelationshipSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  account_owner_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Name of the account owner' }),
  bank_account_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  bank_account_type: Schema.optionalKey(
    Schema.Literals(['CHECKING', 'SAVINGS']).annotate({
      description: 'Must be CHECKING or SAVINGS',
    }),
  ),
  bank_routing_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Format: 2020-01-01T01:01:01Z',
    jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
  }),
  nickname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  status: Schema.Literals(['QUEUED', 'APPROVED', 'REJECTED', 'PENDING', 'CANCEL_REQUESTED']),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Format: 2020-01-01T01:01:01Z',
    jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
  }),
})

export type ACHRelationship = Schema.Schema.Type<typeof ACHRelationshipSchema>

export const APRTierDetailsSchema = Schema.Struct({
  as_of: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date on which the total balance was recorded, at the end of the day. YYYY-MM-DD format.\n',
      jsonSchemaExamples: ['2024-09-27'],
    }),
  ),
  total_accounts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of accounts assigned this APR tier.',
      jsonSchemaExamples: [42],
    }),
  ),
  total_balance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total balance of funds in this APR tier.',
      jsonSchemaExamples: ['10485.76'],
    }),
  ),
}).annotate({ description: 'Additional details of the APR tier\n' })

export type APRTierDetails = Schema.Schema.Type<typeof APRTierDetailsSchema>

export const APRTierSchema = Schema.Struct({
  account_rate_bps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The annualized account interest rate, in basis points.',
      jsonSchemaExamples: [450],
    }),
  ),
  correspondent_rate_bps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The annualized correspondent fee rate, in basis points.',
      jsonSchemaExamples: [25],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp the APR tier was created, in RFC 3339 format.',
      jsonSchemaExamples: ['2024-09-16T20:06:32.207729Z'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the APR tier',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  details: Schema.optionalKey(APRTierDetailsSchema),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier of the APR tier',
      jsonSchemaExamples: ['150df7eb-31e7-46b3-8848-a54ca21ff3bc'],
    }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this is the default APR tier for its currency. Each currency has at most one default tier. When true, an account that signs the required Alpaca Customer Agreement revision without providing cash_interest may be automatically enrolled in this tier. Do not rely on a default tier for enrollment; always set apr_tier_name explicitly via Create Account or Update Account.\n',
      jsonSchemaExamples: [false],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique name of the APR tier',
      jsonSchemaExamples: ['gold'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp of the last update to the APR tier, in RFC 3339 format.',
      jsonSchemaExamples: ['2024-09-16T20:06:32.207729Z'],
    }),
  ),
})

export type APRTier = Schema.Schema.Type<typeof APRTierSchema>

export const CommonNTAActivityV2Schema = Schema.Struct({
  group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Optional group ID which can help grouping together related activities',
    }),
  ),
  system_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The date when the activity was booked' }),
}).annotate({ description: 'Shared fields for non-trade (NTA) activity records.' })

export type CommonNTAActivityV2 = Schema.Schema.Type<typeof CommonNTAActivityV2Schema>

export const CommonAcatActivityV2Schema = Schema.Struct({
  external_id: Schema.String.annotate({
    description: 'The ID that DTCC assigned to this transfer',
  }),
  hold_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Hold date when the transfers settle' }),
  ),
  request_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID for original ACATS request',
  }),
})

export type CommonAcatActivityV2 = Schema.Schema.Type<typeof CommonAcatActivityV2Schema>

export const AcatcActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonAcatActivityV2Schema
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
})().annotate({ description: 'Automated customer account transfer service (cash)' })

export type AcatcActivityV2 = Schema.Schema.Type<typeof AcatcActivityV2Schema>

export const AcatsAccountTypeSchema = Schema.Literals([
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
]).annotate({ description: 'Account type, as represented by DTCC' })

export type AcatsAccountType = Schema.Schema.Type<typeof AcatsAccountTypeSchema>

export const AcatsActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonAcatActivityV2Schema
  const M2 = Schema.Struct({
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'Automated customer account transfer service (stock)' })

export type AcatsActivityV2 = Schema.Schema.Type<typeof AcatsActivityV2Schema>

export const AcatsPositionSchema = Schema.Literals(['LONG', 'SHORT', 'CREDIT', 'DEBIT']).annotate({
  description:
    'Position type. `LONG` and `SHORT` apply to security positions; `CREDIT` and `DEBIT` apply to cash positions.',
})

export type AcatsPosition = Schema.Schema.Type<typeof AcatsPositionSchema>

export const AcatsAssetSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Positive number indicating the market value of the assets being transferred',
    }),
  ),
  asset_class: Schema.Literals(['EQUITY', 'CASH', 'OPTION', 'OTHER']).annotate({
    description: 'Asset type',
  }),
  asset_description: Schema.String.annotate({
    description: "Description, usually from DTCC's Security Master File",
  }),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO currency code in which amount is denominated' }),
  ),
  cusip: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CUSIP security identifier for the asset. Only returned when a CUSIP was provided for this asset at the time the transfer was initiated, in which case it is returned alongside `symbol`.',
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Deprecation notice:**\nUse `symbol` or `cusip` instead. Returned with all assets only for backward compatibility while consumers migrate.\n\nSince: 2026-08-04\nSunset: 2027-02-04\n\n---\n\nISIN for the asset.',
      jsonSchemaDeprecated: true,
    }),
  ),
  position: AcatsPositionSchema,
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Positive number indicating how many shares or units are being transferred',
    }),
  ),
  rejection_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable reason for why an asset is considered ineligible for transfer',
    }),
  ),
  status: Schema.Literals([
    'NOT_VALIDATED',
    'REQUESTED',
    'DELETED',
    'SETTLED',
    'REVERSED',
    'INTERFACE_REJECTED',
  ]).annotate({ description: 'Status' }),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Symbol identifier for the asset. Always returned when a symbol is known for the asset, including when the transfer was initiated with a CUSIP.',
    }),
  ),
}).annotate({
  description: 'An asset included in an ACATS transfer.',
  jsonSchemaExamples: [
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

export type AcatsAsset = Schema.Schema.Type<typeof AcatsAssetSchema>

export const AcatsCashBalanceSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Amount of cash to be transferred. Can be positive or negative. Use `transfer_all` to transfer the entire balance instead of specifying an amount -- `amount` and `transfer_all: true` are mutually exclusive, and sending both is rejected with HTTP 400.',
    }),
  ),
  currency: Schema.Literal('USD').annotate({
    description:
      'Currency of the cash balance. Only `USD` is currently supported; any other value is rejected with HTTP 400. Each currency may appear at most once in the `cash` array.',
  }),
  transfer_all: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to true to transfer the entire balance of this currency. Must not be combined with `amount`. Setting it to `false` without an `amount` is rejected with HTTP 400.',
    }),
  ),
}).annotate({
  description: 'Cash balance',
  jsonSchemaExamples: [{ amount: '10000', currency: 'USD' }],
})

export type AcatsCashBalance = Schema.Schema.Type<typeof AcatsCashBalanceSchema>

export const AcatsContraAccountDetailsSchema = Schema.Struct({
  account_number: Schema.String.annotate({ description: 'Account number at the contra broker' }),
  broker_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'Name of the contra broker (non-functional, used for auditability and display purposes)',
    }),
  ),
  broker_number: Schema.String.annotate({ description: 'Clearing number of the contra broker' }),
  customer_name: Schema.String.annotate({
    description: 'Name on the account at the contra broker',
  }),
  customer_tax_id: Schema.String.annotate({
    description: 'Tax ID on the account at the contra broker',
  }),
}).annotate({
  description: 'Contra account details',
  jsonSchemaExamples: [
    {
      account_number: '12345678A',
      broker_number: '1234',
      customer_name: 'John Smith',
      customer_tax_id: '911923333',
    },
  ],
})

export type AcatsContraAccountDetails = Schema.Schema.Type<typeof AcatsContraAccountDetailsSchema>

export const AcatsContraBrokerTypeSchema = Schema.Literals(['BANK', 'BROKER']).annotate({
  description: 'ACATS participant type',
})

export type AcatsContraBrokerType = Schema.Schema.Type<typeof AcatsContraBrokerTypeSchema>

export const AcatsContraBrokerSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Participant name' }),
  number: Schema.String.annotate({ description: 'DTCC account number' }),
  type: AcatsContraBrokerTypeSchema,
}).annotate({
  description:
    'A contra broker or bank participating in ACATS, identified by its DTCC account number.',
})

export type AcatsContraBroker = Schema.Schema.Type<typeof AcatsContraBrokerSchema>

export const AcatsDtccStatusSchema = Schema.Literals([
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
]).annotate({ description: 'Transfer status as tracked by DTCC' })

export type AcatsDtccStatus = Schema.Schema.Type<typeof AcatsDtccStatusSchema>

export const AcatsDtccTransferTypeSchema = Schema.Literals([
  'FUL',
  'FRV',
  'MFC',
  'PTD',
  'PTR',
  'RCL',
  'RCR',
  'PTF',
]).annotate({ description: 'ACATS transfer type' })

export type AcatsDtccTransferType = Schema.Schema.Type<typeof AcatsDtccTransferTypeSchema>

export const AcatsEquitySchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
  description:
    'Equity asset requested in a partial transfer. Identify the security with either `cusip` or `symbol` -- provide one, not both. Prefer `cusip` when you have it: it is a stable, unambiguous identifier. Use `symbol` only when a CUSIP is not available, as ticker symbols can change or be reused over time.',
  jsonSchemaExamples: [{ position: 'LONG', qty: '2', symbol: 'AAPL' }],
})

export type AcatsEquity = Schema.Schema.Type<typeof AcatsEquitySchema>

export const AcatsErrorSchema = Schema.Struct({ message: Schema.String }).annotate({
  description: 'Body for responses with HTTP status codes indicating an error',
  jsonSchemaExamples: [{ message: 'contra broker number is required' }],
})

export type AcatsError = Schema.Schema.Type<typeof AcatsErrorSchema>

export const FullTransferSchema = Schema.Struct({
  ...Schema.Struct({ type: Schema.Literal('FULL') }).fields,
  ...Schema.Struct({}).check(
    Schema.makeFilter(
      (input) => typeof input !== 'object' || input === null || Array.isArray(input),
    ),
  ).fields,
  ...Schema.Struct({}).check(
    Schema.makeFilter(
      (input) => typeof input !== 'object' || input === null || Array.isArray(input),
    ),
  ).fields,
}).annotate({
  description:
    'Transfers the entire account. `cash` and `securities.equities`, if sent, must be empty.',
})

export type FullTransfer = Schema.Schema.Type<typeof FullTransferSchema>

export const AcatsSecuritiesSchema = Schema.Struct({
  equities: Schema.optionalKey(Schema.Array(AcatsEquitySchema)),
}).annotate({ description: 'List of securities to transfer' })

export type AcatsSecurities = Schema.Schema.Type<typeof AcatsSecuritiesSchema>

export const PartialTransferSchema = Schema.StructWithRest(
  Schema.Struct({
    cash: Schema.optionalKey(
      Schema.Array(AcatsCashBalanceSchema).annotate({ description: 'Cash amounts to transfer.' }),
    ),
    securities: Schema.optionalKey(AcatsSecuritiesSchema),
    type: Schema.Literal('PARTIAL'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter(
      (input) =>
        !Schema.is(
          Schema.Struct({}).check(
            Schema.makeFilter(
              (input) => typeof input !== 'object' || input === null || Array.isArray(input),
            ),
          ),
        )(input) ||
        Schema.is(
          Schema.Struct({
            securities: Schema.Struct({
              equities: Schema.Array(Schema.Unknown).check(Schema.isMinLength(1)),
            }),
          }),
        )(input),
    ),
  )
  .annotate({
    description:
      'Transfers selected assets. Must carry a non-empty `cash` array, a non-empty `securities.equities` array, or both.',
  })

export type PartialTransfer = Schema.Schema.Type<typeof PartialTransferSchema>

export const AcatsInitiateTransferTypeSchema = Schema.Literals(['FULL', 'PARTIAL']).annotate({
  description: 'Transfer type',
})

export type AcatsInitiateTransferType = Schema.Schema.Type<typeof AcatsInitiateTransferTypeSchema>

export const AcatsInitiateTransferDetailsSchema = Schema.Union([
  (() => {
    const M0 = FullTransferSchema
    const M1 = Schema.Struct({ type: Schema.Literal('FULL') })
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
    const M0 = PartialTransferSchema
    const M1 = Schema.Struct({ type: Schema.Literal('PARTIAL') })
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
]).annotate({
  description:
    'Transfer details. The two transfer types are mutually exclusive in what they accept:\n- `FULL`: do not include a non-empty `cash` or `securities.equities` array (the entire account will be transferred). Including either non-empty is rejected with HTTP 400.\n- `PARTIAL`: specify which assets to transfer using the `cash` and/or `securities` objects. At least one of the two must be present and non-empty, otherwise the request is rejected with HTTP 400.\n',
  jsonSchemaExamples: [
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

export type AcatsInitiateTransferDetails = Schema.Schema.Type<
  typeof AcatsInitiateTransferDetailsSchema
>

export const AcatsInitiateTransferRequestSchema = Schema.Struct({
  contra_account_details: AcatsContraAccountDetailsSchema,
  ip_address: Schema.String.annotate({
    description: 'IP address from which the account holder initiated the transfer (IPv4 or IPv6)',
    jsonSchemaExamples: ['203.0.113.42'],
  }),
  signed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'Timestamp at which the account holder signed/authorized the transfer. Must be within the last week and must not be in the future (a 5 minute grace period absorbs clock skew); values outside that window are rejected with HTTP 400.',
    jsonSchemaExamples: ['2026-04-29T13:00:00Z'],
  }),
  transfer_details: AcatsInitiateTransferDetailsSchema,
  validate_account_number: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Whether to validate the contra account number against the contra broker's configured format rules. Defaults to false (no per-broker format check). Set to true to opt in, in which case a number that matches none of the broker's enabled rules is rejected with HTTP 422.",
  }),
}).annotate({
  description: 'Request body for initiating an incoming ACATS transfer.',
  jsonSchemaExamples: [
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

export type AcatsInitiateTransferRequest = Schema.Schema.Type<
  typeof AcatsInitiateTransferRequestSchema
>

export const AcatsInitiateTransferResponseSchema = Schema.Struct({
  acats_id: Schema.String.annotate({
    description: 'The ID of the ACATS transfer that was just initiated',
    jsonSchemaExamples: ['2c827687-ddd3-4ad9-bee8-0a3cdad35301'],
  }),
}).annotate({
  description: 'Response returned when an ACATS transfer has been accepted for processing.',
})

export type AcatsInitiateTransferResponse = Schema.Schema.Type<
  typeof AcatsInitiateTransferResponseSchema
>

export const AcatsListAssetsResponseSchema = Schema.Array(AcatsAssetSchema).annotate({
  description: 'The list of assets associated with an ACATS transfer.',
  jsonSchemaExamples: [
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

export type AcatsListAssetsResponse = Schema.Schema.Type<typeof AcatsListAssetsResponseSchema>

export const AcatsListContraBrokersResponseSchema = Schema.Struct({
  brokers: Schema.optionalKey(Schema.Array(AcatsContraBrokerSchema)),
}).annotate({
  description: 'Response containing the list of valid ACATS contra brokers.',
  jsonSchemaExamples: [
    {
      brokers: [
        { name: 'Example Brokerage Inc.', number: '0001', type: 'BROKER' },
        { name: 'Example Bank, N.A.', number: '0002', type: 'BANK' },
      ],
    },
  ],
})

export type AcatsListContraBrokersResponse = Schema.Schema.Type<
  typeof AcatsListContraBrokersResponseSchema
>

export const AcatsPageTokenSchema = Schema.String.annotate({
  description:
    'Page token, pass it back unchanged in the `page_token` query parameter to fetch the next or previous page.',
  jsonSchemaExamples: ['eyJjcmVhdGVkX2F0IjoiMjAyNi0wNC0yOFQxNDozMDowMFoiLCJpZCI6IjAxQUJDIn0='],
})

export type AcatsPageToken = Schema.Schema.Type<typeof AcatsPageTokenSchema>

export const AcatsTimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'Timestamp in RFC-3339 format with microsecond precision',
  jsonSchemaExamples: ['2026-01-01T00:00:00Z'],
})

export type AcatsTimestamp = Schema.Schema.Type<typeof AcatsTimestampSchema>

export const AcatsTransferDirectionSchema = Schema.Literals(['INCOMING', 'OUTGOING']).annotate({
  description: 'Transfer direction',
})

export type AcatsTransferDirection = Schema.Schema.Type<typeof AcatsTransferDirectionSchema>

export const AcatsRejectionDetailsSchema = Schema.Struct({
  rejection_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable message regarding the reason for the rejection',
    }),
  ),
  rejection_reason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Rejection reason, as returned by DTCC' }),
  ),
}).annotate({
  description: 'Why the transfer was rejected, only present on transfers in rejected status',
})

export type AcatsRejectionDetails = Schema.Schema.Type<typeof AcatsRejectionDetailsSchema>

export const AcatsTransferStatusSchema = Schema.Literals([
  'PENDING',
  'IN_PROGRESS',
  'REJECTED',
  'SETTLED',
]).annotate({ description: 'Transfer status as tracked by Alpaca' })

export type AcatsTransferStatus = Schema.Schema.Type<typeof AcatsTransferStatusSchema>

export const AcatsStatusDetailsSchema = Schema.Struct({
  dtcc_status: Schema.optionalKey(AcatsDtccStatusSchema),
  transfer_status: Schema.optionalKey(AcatsTransferStatusSchema),
}).annotate({ description: 'Status details' })

export type AcatsStatusDetails = Schema.Schema.Type<typeof AcatsStatusDetailsSchema>

export const AcatsTransferSchema = Schema.Struct({
  acats_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the ACATS transfer',
  }),
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Account ID associated with the ACATS transfer',
  }),
  account_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name on the Alpaca account associated with the transfer',
    }),
  ),
  account_number: Schema.String.annotate({ description: 'Account number at Alpaca' }),
  account_type: Schema.optionalKey(AcatsAccountTypeSchema),
  contra_account_number: Schema.String.annotate({
    description: 'Account number at the contra broker',
  }),
  contra_broker_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the contra broker' }),
  ),
  contra_broker_number: Schema.String.annotate({
    description: 'DTCC account number for the contra broker',
  }),
  contra_broker_type: Schema.optionalKey(AcatsContraBrokerTypeSchema),
  created_at: AcatsTimestampSchema,
  direction: AcatsTransferDirectionSchema,
  ip_address: Schema.optionalKey(
    Schema.String.annotate({
      description: "User's IP address (IPv4 or IPv6) at time of submission",
    }),
  ),
  original_transfer_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DTCC transfer identifier for a previous, related transfer',
    }),
  ),
  rejection_details: Schema.optionalKey(AcatsRejectionDetailsSchema),
  settlement_date: Schema.optionalKey(AcatsTimestampSchema),
  status: AcatsStatusDetailsSchema,
  total_transfer_value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total transfer value is the sum of the market value of all assets and securities in an ACAT at the time of settlement, plus any cash balance.',
    }),
  ),
  transfer_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DTCC transfer identifier, also known as the control number',
    }),
  ),
  transfer_type: AcatsDtccTransferTypeSchema,
}).annotate({
  description: 'An ACATS transfer and its current status.',
  jsonSchemaExamples: [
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

export type AcatsTransfer = Schema.Schema.Type<typeof AcatsTransferSchema>

export const AcatsListTransfersResponseSchema = Schema.Struct({
  page_token_next: Schema.optionalKey(
    AcatsPageTokenSchema.annotate({
      description:
        'Page token for the next page of transfers. Pass it back in the `page_token` query parameter to fetch that page. Not returned when the caller is on the last page.',
    }),
  ),
  page_token_previous: Schema.optionalKey(
    AcatsPageTokenSchema.annotate({
      description:
        'Page token for the previous page of transfers. Pass it back in the `page_token` query parameter to fetch that page. Not returned when the caller is on the first page.',
    }),
  ),
  pending_transfers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The count of ACATS transfers pending review',
      jsonSchemaExamples: [37],
    }),
  ),
  transfers: Schema.Array(AcatsTransferSchema),
}).annotate({
  description: 'A page of ACATS transfers, with optional pagination tokens.',
  jsonSchemaExamples: [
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

export type AcatsListTransfersResponse = Schema.Schema.Type<typeof AcatsListTransfersResponseSchema>

export const AcatsSortDirectionSchema = Schema.Literals(['ASC', 'DESC'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('DESC')))
  .annotate({ description: 'Sort direction for list results.' })

export type AcatsSortDirection = Schema.Schema.Type<typeof AcatsSortDirectionSchema>

export const AccountTypeSchema = Schema.Literals([
  'trading',
  'custodial',
  'donor_advised',
  'ira',
  'trust',
  'omnibus_non_disclosed',
  'omnibus_sub',
  'hsa',
  'joint',
]).annotate({
  description: 'The account type returned for the account.',
  jsonSchemaExamples: ['trading'],
})

export type AccountType = Schema.Schema.Type<typeof AccountTypeSchema>

export const AgreementTypeSchema = Schema.Literals([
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
]).annotate({
  description: 'The type of agreement the customer signed.',
  jsonSchemaExamples: ['customer_agreement'],
})

export type AgreementType = Schema.Schema.Type<typeof AgreementTypeSchema>

export const AgreementSchema = Schema.Struct({
  agreement: AgreementTypeSchema,
  ip_address: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
    ),
  ).annotate({
    description: 'The ip_address the signed agreements were sent from by the user.',
    jsonSchemaExamples: ['185.13.21.99'],
  }),
  revision: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The agreement revision.\nThe format is XX.YYYY.MM where XX is an incrementing revision number, YYYY is the year and MM is the month.\nIf the revision is not specified in a POST or PATCH request, the active revision will be used, which will align with the [Alpaca Documents Library](https://alpaca.markets/disclosures).\n',
    }),
  ),
  signed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp the agreement was signed.',
    jsonSchemaExamples: ['2019-09-11T18:09:33Z'],
  }),
})

export type Agreement = Schema.Schema.Type<typeof AgreementSchema>

export const AccountCashInterestProgramSchema = Schema.Struct({
  apr_tier_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique name of the APR tier for a specific program',
      jsonSchemaExamples: ['gold'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INACTIVE', 'PENDING_CHANGE']).annotate({
      description:
        'The status of the account within a cash interest program. One of:\n- **ACTIVE**\nThe account is enrolled and eligible for idle cash to be swept at the end of day (EOD).\n- **INACTIVE**\nThe account is not enrolled due to it either not being eligible (e.g. the updated Alpaca Customer Agreement has not been signed), an APR tier needs to be assigned, or they have been unenrolled.\n- **PENDING_CHANGE**\nAn enrollment, APR Tier change, or unenrollment is in progress\n',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
})

export type AccountCashInterestProgram = Schema.Schema.Type<typeof AccountCashInterestProgramSchema>

export const AccountCashInterestResponseSchema = Schema.Struct({
  USD: Schema.optionalKey(AccountCashInterestProgramSchema),
}).annotate({
  description: "The configuration and status of the account's USD cash interest program\n",
})

export type AccountCashInterestResponse = Schema.Schema.Type<
  typeof AccountCashInterestResponseSchema
>

export const StreetAddressSchema = Schema.String.annotate({
  jsonSchemaExamples: ['20 N San Mateo Dr'],
})

export type StreetAddress = Schema.Schema.Type<typeof StreetAddressSchema>

export const ContactSchema = Schema.Struct({
  city: Schema.String.annotate({ jsonSchemaExamples: ['San Mateo'] }),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'country code in ISO 3166-1 alpha-3 format, representing the country the person/entity resides in.',
      jsonSchemaExamples: ['USA'],
    }),
  ),
  email_address: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ jsonSchemaExamples: ['john.doe@example.com'] }),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Phone number should include the country code, format: "+15555555555"',
      jsonSchemaExamples: ['+15556667788'],
    }),
  ),
  postal_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['94401'] })),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required if the country or country_of_tax_residence (in the identity model below) is 'USA'.",
      jsonSchemaExamples: ['CA'],
    }),
  ),
  street_address: Schema.Array(StreetAddressSchema).annotate({
    description:
      "The user's street address. If multiple lines in address, pass in as additional array elements. Maximum of 3 objects in array",
  }),
  unit: Schema.optionalKey(
    Schema.String.annotate({ description: 'The specific apartment number if applicable' }),
  ),
}).annotate({ description: 'Contact is the model for the account owner contact information.\n' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const AccountStatusSchema = Schema.Literals([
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
]).annotate({
  description:
    'Designates the current status of this account\n\nPossible Values:\n- **INACTIVE**\nAccount not set to trade given asset.\n- **PAPER_ONLY**\nThe account is limited to paper trading.\n- **ONBOARDING**\nAn application is expected for this user, but has not been submitted yet.\n- **SUBMITTED**\nThe application has been submitted and is being processed.\n- **SUBMISSION_FAILED**\nUsed to display if failure on submission\n- **ACTION_REQUIRED**\nThe application requires manual action.\n- **ACCOUNT_UPDATED**\nUsed to display when Account has been modified by user\n- **APPROVAL_PENDING**\nInitial value. The application approval process is in progress.\n- **APPROVED**\nThe account application has been approved, and waiting to be ACTIVE\n- **REJECTED**\nThe account application is rejected for some reason\n- **ACTIVE**\nThe account is fully active. Trading and funding are processed under this status.\n- **ACCOUNT_CLOSED**\nThe account is closed.\n',
  jsonSchemaExamples: ['ACTIVE'],
})

export type AccountStatus = Schema.Schema.Type<typeof AccountStatusSchema>

export const CurrencySchema = Schema.String.annotate({
  description:
    '"USD" // US Dollar\n"JPY" // Japanese Yen\n"EUR" // Euro\n"CAD" // Canadian Dollar\n"GBP" // British Pound Sterling\n"CHF" // Swiss Franc\n"TRY" // Turkish Lira\n"AUD" // Australian Dollar\n"CZK" // Czech Koruna\n"SEK" // Swedish Krona\n"DKK" // Danish Krone\n"SGD" // Singapore Dollar\n"HKD" // Hong Kong Dollar\n"HUF" // Hungarian Forint\n"NZD" // New Zealand Dollar\n"NOK" // Norwegian Krone\n"PLN" // Poland Złoty',
  jsonSchemaExamples: ['USD'],
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const DisclosureContextAnnotationSchema = Schema.Struct({
  company_city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for FINRA affiliations and controlled firms.',
    }),
  ),
  company_compliance_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for FINRA affiliations and controlled firms.',
    }),
  ),
  company_country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for FINRA affiliations and controlled firms.',
    }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for FINRA affiliations and controlled firms.',
    }),
  ),
  company_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required if and only if `company_country` is `USA`.' }),
  ),
  company_street_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for FINRA affiliations and controlled firms.',
    }),
  ),
  context_type: Schema.Literals([
    'CONTROLLED_FIRM',
    'IMMEDIATE_FAMILY_EXPOSED',
    'AFFILIATE_FIRM',
  ]).annotate({
    description:
      'Specifies the type of disclosure annotation. Valid types are FINRA affiliations, for users affiliated with or employed by a FINRA member firm, a Stock Exchange Member, FINRA, Registered Investment Advisor, or a Municipal Securities Broker/Dealer; Company control relationships, for senior executives, and 10% or greater shareholders, of a publicly traded company; and immediate family members of politically exposed individuals.',
  }),
  family_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for immediate family members of politically exposed persons.',
    }),
  ),
  given_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required for immediate family members of politically exposed persons.',
    }),
  ),
})

export type DisclosureContextAnnotation = Schema.Schema.Type<
  typeof DisclosureContextAnnotationSchema
>

export const DisclosuresSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.NullOr(Schema.Array(DisclosureContextAnnotationSchema)).annotate({
      description:
        'Array of annotations describing the rationale for marking `is_control_person`, `is_affiliated_exchange_or_finra`, and/or `immediate_family_exposed` as true',
    }),
  ),
  employer_address: Schema.optionalKey(
    Schema.String.annotate({ description: "The employer's address if the user is employed." }),
  ),
  employer_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the employer if the user is employed.' }),
  ),
  employment_position: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's position if they are employed." }),
  ),
  employment_sector: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The industry sector of employment.\nIf the `employment_status` is `unemployed` or `student`, set this property to `not_employed`.\nIf the `employment_status` is `retired`, set this to `self_employed`.\n',
    }),
  ),
  employment_status: Schema.optionalKey(
    Schema.Literals(['unemployed', 'employed', 'student', 'retired']).annotate({
      description: 'One of the following: `employed`, `unemployed`, `retired`, or `student`.',
    }),
  ),
  immediate_family_exposed: Schema.Boolean.annotate({
    description:
      "If your user's immediate family member (sibling, husband/wife, child, parent) is either politically exposed or holds a control position.",
  }),
  is_affiliated_exchange_or_finra: Schema.Boolean.annotate({
    description: 'Whether user is affiliated with any exchanges or FINRA.',
  }),
  is_control_person: Schema.Boolean.annotate({
    description:
      'Whether user holds a controlling position in a publicly traded company, member of the board of directors or has policy making abilities in a publicly traded company.',
  }),
  is_politically_exposed: Schema.Boolean.annotate({
    description: 'Whether the user is politically exposed.',
  }),
}).annotate({
  description:
    'Disclosures fields denote if the account owner falls under\neach category defined by FINRA rule. The client has to ask\nquestions for the end user and the values should reflect\ntheir answers.\nIf one of the answers is true (yes), the account goes into\nACTION_REQUIRED status.\n',
  jsonSchemaExamples: [
    {
      immediate_family_exposed: false,
      is_affiliated_exchange_or_finra: false,
      is_control_person: false,
      is_politically_exposed: false,
    },
  ],
})

export type Disclosures = Schema.Schema.Type<typeof DisclosuresSchema>

export const OwnerDocumentTypeSchema = Schema.Literals([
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
]).annotate({
  description: 'The type of the owner document',
  jsonSchemaExamples: ['identity_verification'],
})

export type OwnerDocumentType = Schema.Schema.Type<typeof OwnerDocumentTypeSchema>

export const OwnerDocumentSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  document_sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub-type of the document. This is a free-form property.',
    }),
  ),
  document_type: OwnerDocumentTypeSchema,
  id: Schema.String.check(Schema.isUUID()),
  mime_type: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'A document associated with an owner of the account',
  jsonSchemaExamples: [
    {
      created_at: '2019-09-30T23:55:31.185998Z',
      document_sub_type: 'passport',
      document_type: 'identity_verification',
      id: '0d18ae51-3c94-4511-b209-101e1666416b',
      mime_type: 'image/jpeg',
    },
  ],
})

export type OwnerDocument = Schema.Schema.Type<typeof OwnerDocumentSchema>

export const AccountDRIPResponseSchema = Schema.Struct({
  equities_dividend_reinvestments: Schema.Boolean.annotate({
    description:
      'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  description:
    "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting.\nThis field is returned only when DRIP was turned on for the account at least once.\n",
  jsonSchemaExamples: [{ equities_dividend_reinvestments: true }],
})

export type AccountDRIPResponse = Schema.Schema.Type<typeof AccountDRIPResponseSchema>

export const EnabledAssetClassSchema = Schema.Literals([
  'us_equity',
  'us_option',
  'crypto',
]).annotate({
  description:
    "An asset class that can be enabled on a brokerage account, i.e. a value that may appear in an account's `enabled_assets`. This differs from `AssetClass` (which also covers order and asset metadata) by excluding `ipo`, which is not an enable-able asset.",
})

export type EnabledAssetClass = Schema.Schema.Type<typeof EnabledAssetClassSchema>

export const AccountFPSLItemSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({
      description:
        'The status of the account for this FPSL market. One of:\n- **ACTIVE**\nThe account is successfully enrolled for FPSL for this market.\n- **INACTIVE**\nThe account is not enrolled for FPSL for this market due to it either not being eligible, an FPSL tier has not been assigned, or it has been unenrolled.\n',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
  tier_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the FPSL tier for this market',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
})

export type AccountFPSLItem = Schema.Schema.Type<typeof AccountFPSLItemSchema>

export const AccountFPSLResponseSchema = Schema.Struct({
  US: Schema.optionalKey(AccountFPSLItemSchema),
}).annotate({
  description:
    "The account's Fully Paid Securities Lending (FPSL) configuration.\nThis is only returned for accounts that have FPSL enabled.\n",
})

export type AccountFPSLResponse = Schema.Schema.Type<typeof AccountFPSLResponseSchema>

export const IdentificationSchema = Schema.Struct({
  expiry_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The expiry date in "YYYY-MM-DD" format. It must be later than today (UTC) and no earlier than `issued_date`.',
      jsonSchemaExamples: ['2030-01-01'],
      writeOnly: true,
    }),
  ),
  issued_country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required on write. [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) code of the issuing country.\n',
      jsonSchemaExamples: ['GBR'],
      writeOnly: true,
    }),
  ),
  issued_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The issue date in "YYYY-MM-DD" format. It can\'t be later than today (UTC).',
      jsonSchemaExamples: ['2020-01-01'],
      writeOnly: true,
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required on write. The identification number. An `LEI` number is 20 characters long and must pass the ISO 17442 check digits, or the request fails with 422. Lowercase letters are accepted and stored in uppercase.\n',
      jsonSchemaExamples: ['5493001KJTIIGC8Y1R12'],
      writeOnly: true,
    }),
  ),
  type: Schema.String.annotate({
    description:
      'The identification type, for example `passport`, `national_id` or `LEI`. `LEI` is uppercase.',
    jsonSchemaExamples: ['LEI'],
  }),
}).annotate({
  description:
    'An identity document or identifier of the account owner. Responses return only `type`.',
  jsonSchemaExamples: [{ issued_country: 'GBR', number: '5493001KJTIIGC8Y1R12', type: 'LEI' }],
})

export type Identification = Schema.Schema.Type<typeof IdentificationSchema>

export const TaxIdTypeSchema = Schema.Literals([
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
]).annotate({
  description:
    "The type of the tax ID or other government-issued identification number.\n\nEach country-specific type is meant for accounts whose `country_of_tax_residence` is the country it is named after, and some are also meant for that country's associated jurisdictions, such as its territories. For correspondents with strict tax ID validation, the type must match `country_of_tax_residence` and be supported in the account's booking center, so a listed type can still be rejected when the account is validated. The \"for individuals\" and \"for entities\" notes describe who each type is typically issued to, and aren't checked when the account is validated.\n\nPossible values are:\n\n- **USA_SSN**: USA SSN (Social Security Number), for individuals\n- **USA_EIN**: USA EIN (Employer Identification Number), for entities\n- **USA_ITIN**: USA ITIN (Individual Taxpayer Identification Number), for individuals\n- **USA_TIN**: USA TIN (Taxpayer Identification Number), for entities\n- **ABW_PN**: Aruba Persoonsnummer (Aruba TIN), for individuals and entities\n- **AGO_NIF**: Angola NIF (Número de Identificação Fiscal), for individuals and entities\n- **ALB_NIPT**: Albania NIPT (Numri i Identifikimit të Personit të Tatueshëm), for individuals and entities\n- **AND_NRT**: Andorra NRT (Número de Registre Tributari), for individuals and entities\n- **ARE_EID**: UAE Emirates ID, for individuals\n- **ARE_TRN**: UAE TRN (Tax Registration Number), for entities\n- **ARG_AG_CUIT**: Legacy value for an Argentina CUIT. Use `ARG_AR_CUIT` instead.\n- **ARG_AR_CUIT**: Argentina CUIT (Clave Única de Identificación Tributaria), for individuals and entities\n- **ARM_SSN**: Armenia SSN (Social Security Number), for individuals\n- **ARM_TIN**: Armenia TIN (Tax Identification Number), for entities\n- **AUS_ABN**: Australia ABN (Australian business number), for entities\n- **AUS_TFN**: Australia TFN (Tax File Number), for individuals and entities\n- **AUT_UID**: Austria UID-Nummer (VAT Identification Number), for entities\n- **AUT_VNR**: Austria Versicherungsnummer (Social Insurance Number), for individuals\n- **AZE_FIN**: Azerbaijan FIN (Fərdi İdentifikasiya Nömrəsi), for individuals\n- **AZE_VOEN**: Azerbaijan VÖEN (Tax Identification Number), for entities\n- **BEL_BCE**: Belgium BCE/KBO (Enterprise Number), for entities\n- **BEL_NN**: Belgium NN (Numéro National / Rijksregisternummer), for individuals\n- **BEN_IFU**: Benin IFU (Identifiant Fiscal Unique), for individuals and entities\n- **BFA_IFU**: Burkina Faso IFU (Identifiant Financier Unique), for individuals and entities\n- **BGD_TIN**: Bangladesh TIN (Tax Identification Number), for individuals and entities\n- **BGR_EGN**: Bulgaria EGN (Edinen Grazhdanski Nomer), for individuals\n- **BGR_EIK**: Bulgaria EIK/BULSTAT (Entity Identification Code), for entities\n- **BHR_CPR**: Bahrain CPR (Central Population Registry), for individuals\n- **BIH_JMBG**: Bosnia and Herzegovina JMBG (Jedinstveni Matični Broj Građana), for individuals\n- **BLR_ID**: Belarus Personal Identification Number, for individuals\n- **BLR_UNP**: Belarus UNP (Uchyotny Nomer Platelshchika), for entities\n- **BLZ_TIN**: Belize TIN (Tax Identification Number), for individuals and entities\n- **BOL_NIT**: Bolivia NIT (Número de Identificación Tributaria), for individuals and entities\n- **BRA_CNPJ**: Brazil CNPJ (Cadastro Nacional da Pessoa Jurídica), for entities\n- **BRA_CPF**: Brazil CPF (Cadastro de Pessoas Físicas), for individuals\n- **BRB_TIN**: Barbados TIN (Tax Identification Number), for individuals and entities\n- **BTN_TPN**: Bhutan TPN (Taxpayer Number), for individuals and entities\n- **BWA_TIN**: Botswana TIN (Tax Identification Number), for individuals and entities\n- **CAN_BN**: Canada BN (Business Number), for entities\n- **CAN_SIN**: Canada SIN (Social Insurance Number), for individuals\n- **CHE_AHV**: Switzerland AHV/AVS (Social Insurance Number), for individuals\n- **CHE_UID**: Switzerland UID (Unternehmens-Identifikationsnummer), for entities\n- **CHL_RUT**: Chile RUT (Rol Único Tributario), for individuals and entities\n- **CHN_RID**: China Resident Identity Card Number (居民身份证号码), for individuals\n- **CHN_USCC**: China USCC (Unified Social Credit Code / 统一社会信用代码), for entities\n- **CIV_NCC**: Côte d'Ivoire NCC (Numéro de Compte Contribuable), for individuals and entities\n- **CMR_NIU**: Cameroon NIU (Numéro d'Identifiant Unique), for individuals and entities\n- **COK_RMD**: Cook Islands RMD Number (Revenue Management Division), for individuals and entities\n- **COL_CC**: Colombia CC (Cédula de Ciudadanía), for individuals\n- **COL_CE**: Colombia CE (Cédula de Extranjería), for individuals\n- **COL_NIT**: Colombia NIT (Número de Identificación Tributaria), for individuals and entities\n- **COL_NUIP**: Colombia NUIP (Número Único de Identificación Personal), for individuals\n- **COL_PPT**: Colombia PPT (Permiso por Protección Temporal), for individuals\n- **CPV_NIF**: Cabo Verde NIF (Número de Identificação Fiscal), for individuals and entities\n- **CRI_CJ**: Costa Rica Cédula Jurídica (Legal Entity ID), for entities\n- **CRI_DIMEX**: Costa Rica DIMEX (Documento de Identificación Migratorio para Extranjeros), for individuals\n- **CRI_NITE**: Costa Rica NITE (Número de Identificación Tributaria Especial), for individuals and entities\n- **CRI_PIN**: Costa Rica Personal Identification Number (PIN), for individuals\n- **CUW_CRIB**: Curaçao CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **CYP_TIC**: Cyprus TIC (Tax Identification Code), for individuals and entities\n- **CZE_TIN**: Czech Republic TIN (Tax Identification Number), for individuals and entities\n- **DEU_TAX_ID**: Germany Tax ID (Identifikationsnummer), for individuals\n- **DEU_UST_ID**: Germany USt-IdNr (Umsatzsteuer-Identifikationsnummer), for entities\n- **DNK_CPR**: Denmark CPR-nummer (Det Centrale Personregister), for individuals\n- **DNK_CVR**: Denmark CVR-nummer (Det Centrale Virksomhedsregister), for entities\n- **DOM_CED**: Dominican Republic Cédula de Identidad y Electoral, for individuals\n- **DOM_RNC**: Dominican Republic RNC (Registro Nacional del Contribuyente), for entities\n- **DZA_NIF**: Algeria NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **ECU_RUC**: Ecuador RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **EGY_NID**: Egypt National ID Number, for individuals\n- **EGY_TRN**: Egypt Tax Registration Number, for entities\n- **ESP_DNI**: Spain DNI (Documento Nacional de Identidad), for individuals\n- **ESP_NIE**: Spain NIE (Número de Identidad de Extranjero), for individuals\n- **ESP_NIF**: Spain NIF (Número de Identificación Fiscal), for individuals and entities\n- **EST_IK**: Estonia Isikukood (Personal Identification Code), for individuals\n- **EST_RC**: Estonia Registrikood (Registry Code), for entities\n- **ETH_TIN**: Ethiopia TIN (Tax Identification Number), for individuals and entities\n- **FIN_HETU**: Finland HETU (Henkilötunnus), for individuals\n- **FIN_YTU**: Finland Y-tunnus (Business ID), for entities\n- **FJI_TIN**: Fiji TIN (Tax Identification Number), for individuals and entities\n- **FRA_SIREN**: France SIREN (Business tax ID), for entities\n- **FRA_SPI**: France SPI (Reference tax number), for individuals\n- **GAB_NIF**: Gabon NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **GBR_CRN**: UK CRN (Companies House Registration Number), for entities\n- **GBR_NINO**: UK NINO (National Insurance Number), for individuals\n- **GBR_UTR**: UK UTR (Unique Taxpayer Reference), for individuals and entities\n- **GEO_PID**: Georgia Personal Identification Number, for individuals\n- **GEO_TIN**: Georgia TIN (Tax Identification Number), for entities\n- **GHA_TIN**: Ghana TIN (Tax Identification Number), for individuals and entities\n- **GRC_AFM**: Greece AFM (Arithmos Forologikou Mitroou), for individuals and entities\n- **GTM_NIT**: Guatemala NIT (Número de Identificación Tributaria), for individuals and entities\n- **HKG_BRN**: Hong Kong BRN (Business Registration Number), for entities\n- **HKG_HKID**: Hong Kong HKID (Hong Kong Identity Card), for individuals\n- **HND_RTN**: Honduras RTN (Registro Tributario Nacional), for individuals and entities\n- **HRV_OIB**: Croatia OIB (Osobni Identifikacijski Broj), for individuals\n- **HTI_NIF**: Haiti NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **HUN_ENT**: Hungary Adószám (Entity Tax Number), for entities\n- **HUN_TIN**: Hungary TIN (Tax Identification Number), for individuals\n- **IDN_KTP**: Indonesia KTP (Indonesian Identity Card), for individuals\n- **IDN_NWPW**: Indonesia NPWP (Nomor Pokok Wajib Pajak), for individuals and entities. The code is spelled `IDN_NWPW`, not `IDN_NPWP`.\n- **IND_GSTIN**: India GSTIN (Goods and Services Tax Identification Number), for entities\n- **IND_PAN**: India PAN (Permanent Account Number), for individuals\n- **IRL_CRO**: Ireland CRO (Companies Registration Office Number), for entities\n- **IRL_PPS**: Ireland PPS (Personal Public Service Number), for individuals\n- **IRN_NID**: Iran National ID (Kode Melli), for individuals\n- **ISL_KT**: Iceland Kennitala (National Identification Number), for individuals\n- **ISR_CORP**: Israel Company Number (Mispar Chevra), for entities\n- **ISR_TAX_ID**: Israel Tax ID (Teudat Zehut), for individuals\n- **ITA_PIVA**: Italy Partita IVA (VAT Number), for entities\n- **ITA_TAX_ID**: Italy Tax ID (Codice fiscale), for individuals\n- **JAM_TRN**: Jamaica TRN (Taxpayer Registration Number), for individuals and entities\n- **JOR_NID**: Jordan National ID Number, for individuals\n- **JPN_CORP**: Japan Corporate Number (法人番号), for entities\n- **JPN_TAX_ID**: Japan Tax ID (kojin bango), for individuals\n- **KAZ_BIN**: Kazakhstan BIN (Business Identification Number), for entities\n- **KAZ_IIN**: Kazakhstan IIN (Individual Identification Number), for individuals\n- **KEN_KRA_PIN**: Kenya KRA PIN (Kenya Revenue Authority PIN), for individuals and entities\n- **KGZ_INN**: Kyrgyzstan INN (Individual Tax Number), for individuals\n- **KHM_NID**: Cambodia National ID Number, for individuals\n- **KOR_BRN**: South Korea BRN (Business Registration Number), for entities\n- **KOR_RRN**: South Korea RRN (Resident Registration Number), for individuals\n- **KWT_CID**: Kuwait Civil ID Number, for individuals\n- **LBN_TIN**: Lebanon TIN (Tax Identification Number), for individuals and entities\n- **LKA_NIC**: Sri Lanka NIC (National Identity Card), for individuals\n- **LKA_TIN**: Sri Lanka TIN (Tax Identification Number), for entities\n- **LTU_AK**: Lithuania Asmens Kodas (Personal Code), for individuals\n- **LTU_JAK**: Lithuania Juridinio Asmens Kodas (Legal Entity Code), for entities\n- **LUX_NIN**: Luxembourg Matricule (National Identification Number), for individuals\n- **LUX_TVA**: Luxembourg Numéro TVA (VAT Number), for entities\n- **LVA_PK**: Latvia Personas Kods (Personal Code), for individuals\n- **LVA_REG**: Latvia Reģistrācijas Numurs (Registration Number), for entities\n- **MAC_TIN**: Macao Taxpayer Number, for individuals and entities\n- **MAR_CIN**: Morocco CIN (Carte d'Identité Nationale), for individuals\n- **MAR_ICE**: Morocco ICE (Identifiant Commun de l'Entreprise), for entities\n- **MDA_IDNO**: Moldova IDNO (State Identification Number of Entity), for entities\n- **MDA_IDNP**: Moldova IDNP (Personal Identification Number), for individuals\n- **MEX_CURP**: Mexico CURP (Clave Única de Registro de Población), for individuals\n- **MEX_RFC**: Mexico RFC (Registro Federal de Contribuyentes), for individuals and entities\n- **MKD_EDB**: North Macedonia EDB (Unique Tax Number), for entities\n- **MKD_EMBG**: North Macedonia EMBG (Unique Master Citizen Number), for individuals\n- **MLI_NIF**: Mali NIF (Numéro d'Identification Fiscale), for individuals and entities\n- **MLT_ID**: Malta Identity Card Number, for individuals\n- **MLT_VAT**: Malta VAT Number, for entities\n- **MNE_JMBG**: Montenegro Unique Master Citizen Number, for individuals\n- **MNE_PIB**: Montenegro PIB (Tax Identification Number), for entities\n- **MNG_RD**: Mongolia Register Number, for individuals\n- **MOZ_NUIT**: Mozambique NUIT (Tax Identification Number), for individuals and entities\n- **MUS_NID**: Mauritius National Identity Card Number, for individuals\n- **MUS_TAN_ENT**: Mauritius TAN (Entity Tax Account Number), for entities\n- **MUS_TAN_IND**: Mauritius TAN (Individual Tax Account Number), for individuals\n- **MWI_TPIN**: Malawi TPIN (Taxpayer Identification Number), for individuals and entities\n- **MYS_MYKAD**: Malaysia MyKad (National Registration Identity Card), for individuals\n- **MYS_ROC**: Malaysia ROC (Companies Commission Registration Number), for entities\n- **NAM_TIN**: Namibia TIN (Tax Identification Number), for individuals and entities\n- **NGA_NIN**: Nigeria NIN (National Identification Number), for individuals\n- **NGA_TIN**: Nigeria TIN (Tax Identification Number), for entities\n- **NIC_RUC**: Nicaragua RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **NLD_BTW**: Netherlands Btw-identificatienummer (btw-id), for entities\n- **NLD_KVK**: Netherlands KVK (Kamer van Koophandel), for entities\n- **NLD_OBN**: Netherlands Omzetbelastingnummer (ob-nummer), for entities\n- **NLD_TIN**: Netherlands BSN (Burgerservicenummer), for individuals\n- **NOR_FNR**: Norway Fødselsnummer (National Identity Number), for individuals\n- **NOR_ORG**: Norway Organisasjonsnummer (Organisation Number), for entities\n- **NPL_PAN**: Nepal PAN (Permanent Account Number), for individuals and entities\n- **NZL_IRD**: New Zealand IRD Number (Inland Revenue Department), for individuals and entities\n- **NZL_NZBN**: New Zealand NZBN (New Zealand Business Number), for entities\n- **OMN_CID**: Oman Civil ID Number, for individuals\n- **PAK_NIC**: Pakistan NIC (National Identity Card), for individuals\n- **PAK_NTN**: Pakistan NTN (National Tax Number), for individuals and entities\n- **PAN_RUC**: Panama RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PER_RUC**: Peru RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **PHL_TIN**: Philippines TIN (Tax Identification Number), for individuals and entities\n- **POL_NIP**: Poland NIP (Numer Identyfikacji Podatkowej), for entities\n- **POL_PESEL**: Poland PESEL (Polish National Identification Number), for individuals\n- **PRT_NIF**: Portugal NIF (Número de Identificação Fiscal), for individuals and entities\n- **PRY_RUC**: Paraguay RUC (Registro Unico de Contribuyentes), for individuals and entities\n- **QAT_QID**: Qatar QID (Qatar Identity Number), for individuals\n- **ROU_CNP**: Romania CNP (Cod Numeric Personal), for individuals\n- **ROU_CUI**: Romania CUI (Cod Unic de Înregistrare), for entities\n- **RUS_INN_ENT**: Russia INN (Entity Tax Number), for entities\n- **RUS_INN_IND**: Russia INN (Individual Tax Number), for individuals\n- **RWA_TIN**: Rwanda TIN (Tax Identification Number), for individuals and entities\n- **SAU_TIN**: Saudi Arabia TIN (Tax Identification Number), for individuals and entities\n- **SAU_VAT**: Saudi Arabia VAT Registration Number, for entities\n- **SEN_NINEA**: Senegal NINEA (Numéro d'Identification Nationale des Entreprises), for entities\n- **SGP_ASGD**: Singapore ASGD, for individuals\n- **SGP_FIN**: Singapore FIN, for individuals\n- **SGP_ITR**: Singapore ITR, for individuals and entities\n- **SGP_NRIC**: Singapore NRIC, for individuals\n- **SGP_UEN**: Singapore UEN (Unique Entity Number), for entities\n- **SLV_NIT**: El Salvador NIT (Número de Identificación Tributaria), for individuals and entities\n- **SRB_JMBG**: Serbia JMBG (Unique Master Citizen Number), for individuals\n- **SRB_PIB**: Serbia PIB (Tax Identification Number), for entities\n- **SVK_ICO**: Slovakia IČO (Identification Number of Organisation), for entities\n- **SVK_TIN**: Slovakia TIN (Tax Identification Number), for individuals\n- **SVN_DAS**: Slovenia Davčna Številka (Tax Number), for individuals and entities\n- **SVN_MS**: Slovenia Matična Številka (Registration Number), for entities\n- **SWE_ORG**: Sweden Organisationsnummer (Organisation Number), for entities\n- **SWE_TAX_ID**: Sweden Tax ID (Personnummer), for individuals\n- **SWZ_TIN**: Eswatini TIN (Tax Identification Number), for individuals and entities\n- **SXM_CRIB**: Sint Maarten CRIB (Centraal Registratie Informatie Belastingplichtige), for individuals and entities\n- **SYR_TIN**: Syria TIN (Tax Identification Number), for individuals and entities\n- **THA_NID**: Thailand National ID Card Number (เลขประจำตัวประชาชน), for individuals\n- **THA_TIN**: Thailand Tax ID (เลขประจำตัวผู้เสียภาษี), for entities\n- **TJK_TIN**: Tajikistan TIN (Tax Identification Number), for individuals and entities\n- **TTO_BIR**: Trinidad and Tobago BIR (Board of Inland Revenue File Number), for individuals and entities\n- **TUN_CIN**: Tunisia CIN (Carte d'Identité Nationale), for individuals\n- **TUN_MF**: Tunisia Matricule Fiscal (Tax Identification Number), for entities\n- **TUR_TIN**: Turkey TIN (Tax Identification Number), for individuals and entities\n- **TWN_GUI**: Taiwan GUI (Unified Business Number / 統一編號), for entities\n- **TWN_NID**: Taiwan National ID Number (身分證字號), for individuals\n- **TZA_TIN**: Tanzania TIN (Tax Identification Number), for individuals and entities\n- **UGA_TIN**: Uganda TIN (Tax Identification Number), for individuals and entities\n- **UKR_EDRPOU**: Ukraine EDRPOU (Entity Identification Code), for entities\n- **UKR_RNTRC**: Ukraine RNTRC (Individual Tax Number), for individuals\n- **URY_CI**: Uruguay CI (Cédula de Identidad), for individuals\n- **URY_RUT**: Uruguay RUT (Rol Único Tributario), for entities\n- **UZB_INN**: Uzbekistan INN (Entity Tax Number), for entities\n- **UZB_PINFL**: Uzbekistan PINFL (Personal Identification Number), for individuals\n- **VEN_RIF**: Venezuela RIF (Registro de Información Fiscal), for individuals and entities\n- **VNM_MST_BRN**: Vietnam MST Branch (Mã số thuế đơn vị phụ thuộc), for entities\n- **VNM_MST_CORP**: Vietnam MST Enterprise (Mã số thuế doanh nghiệp), for individuals and entities\n- **VNM_MST_PIN**: Vietnam PIN (Personal identification number / Số định danh cá nhân), for individuals\n- **WSM_TIN**: Samoa TIN (Tax Identification Number), for individuals and entities\n- **XXK_PID**: Kosovo Personal Identification Number, for individuals\n- **ZAF_CRN**: South Africa Company Registration Number, for entities\n- **ZAF_ID**: South African ID Number, for individuals\n- **ZMB_TPIN**: Zambia TPIN (Taxpayer Identification Number), for individuals and entities\n- **ZWE_TIN**: Zimbabwe TIN (Tax Identification Number), for individuals and entities\n- **NATIONAL_ID**: National ID number, if a tax ID number is not available\n- **PASSPORT**: Passport number, if a tax ID number is not available\n- **PERMANENT_RESIDENT**: Permanent resident number, if a tax ID number is not available\n- **DRIVER_LICENSE**: Driver's license number, if a tax ID number is not available\n- **OTHER_GOV_ID**: Other government issued identifier, if a tax ID number is not available\n- **NOT_SPECIFIED**: Other Tax IDs",
  jsonSchemaExamples: ['USA_SSN'],
})

export type TaxIdType = Schema.Schema.Type<typeof TaxIdTypeSchema>

export const IdentitySchema = Schema.Struct({
  annual_income_max: Schema.optionalKey(
    Schema.String.annotate({
      description: "The upper bound of the user's annual income.",
      jsonSchemaExamples: ['100000'],
    }),
  ),
  annual_income_min: Schema.optionalKey(
    Schema.String.annotate({
      description: "The lower bound of the user's annual income.",
      jsonSchemaExamples: ['50000'],
    }),
  ),
  country_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
      jsonSchemaExamples: ['USA'],
    }),
  ),
  country_of_citizenship: Schema.optionalKey(
    Schema.String.annotate({
      description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
      jsonSchemaExamples: ['USA'],
    }),
  ),
  country_of_tax_residence: Schema.String.annotate({
    description: '[ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html).\n',
    jsonSchemaExamples: ['USA'],
  }),
  date_of_birth: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The date of birth in "YYYY-MM-DD" format.',
    jsonSchemaExamples: ['1990-01-01'],
  }),
  date_of_departure_from_usa: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Required if `visa_type` = B1 or B2' }),
  ),
  family_name: Schema.String.annotate({
    description: 'The last name (surname) of the user.',
    jsonSchemaExamples: ['Doe'],
  }),
  funding_source: Schema.Array(
    Schema.Literals([
      'employment_income',
      'investments',
      'inheritance',
      'business_income',
      'savings',
      'family',
    ]),
  ).annotate({
    description:
      'Can be one or more of the following: `employment_income`, `investments`, `inheritance`, `business_income`, `savings`, `family`.',
  }),
  given_name: Schema.String.annotate({
    description: 'The first/given name of the user.',
    jsonSchemaExamples: ['John'],
  }),
  identifications: Schema.optionalKey(
    Schema.Array(IdentificationSchema).annotate({
      description:
        'Identity documents and identifiers other than the tax ID, such as a passport or an LEI. On update, the array replaces every stored identification except the tax ID, which only `tax_id` and `tax_id_type` change.\n\nAccount responses include this field only for natural persons, and each entry has only `type`. Responses also list the tax ID as an entry typed with its tax ID type, for example `USA_SSN`, or `NOT_SPECIFIED` when the type is unknown. Omit that entry on update.\n',
    }),
  ),
  investment_experience_with_options: Schema.optionalKey(
    Schema.Literals(['none', '1_to_5_years', 'over_5_years']).annotate({
      description: "The user's level of expertise and familiarity with investing in Options.\n",
    }),
  ),
  investment_experience_with_stocks: Schema.optionalKey(
    Schema.Literals(['none', '1_to_5_years', 'over_5_years']).annotate({
      description: "The user's level of expertise and familiarity with investing in US Equities.\n",
    }),
  ),
  investment_objective: Schema.optionalKey(
    Schema.Literals([
      'generate_income',
      'preserve_wealth',
      'market_speculation',
      'growth',
      'balance_preserve_wealth_with_growth',
    ]).annotate({
      description:
        "The user's investment objective. This field is deprecated. Please use the top level `investment_objective` field.\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  investment_time_horizon: Schema.optionalKey(
    Schema.Literals([
      'less_than_1_year',
      '1_to_2_years',
      '3_to_5_years',
      '6_to_10_years',
      'more_than_10_years',
    ]).annotate({
      description:
        'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field is deprecated. Please use the top level `investment_time_horizon` field.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  liquid_net_worth_max: Schema.optionalKey(
    Schema.String.annotate({
      description: "The upper bound of the user's liquid net worth.",
      jsonSchemaExamples: ['500000'],
    }),
  ),
  liquid_net_worth_min: Schema.optionalKey(
    Schema.String.annotate({
      description: "The lower bound of the user's liquid net worth.",
      jsonSchemaExamples: ['100000'],
    }),
  ),
  liquidity_needs: Schema.optionalKey(
    Schema.Literals([
      'very_important',
      'important',
      'somewhat_important',
      'does_not_matter',
    ]).annotate({
      description:
        "The user's ability to quickly and easily convert all or part of their investments in this account to cash without significant loss in value. This field is deprecated. Please use the top level `liquidity_needs` field.\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  marital_status: Schema.optionalKey(
    Schema.Literals(['SINGLE', 'MARRIED', 'DIVORCED', 'WIDOWED']).annotate({
      description: 'The marital status of the user.\n',
    }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The middle name of the user.' }),
  ),
  number_of_dependents: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of dependents the user has.\n',
    }),
  ),
  permanent_resident: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Only used to collect permanent residence status in the USA.',
    }),
  ),
  risk_tolerance: Schema.optionalKey(
    Schema.Literals(['conservative', 'moderate', 'significant_risk']).annotate({
      description:
        "The user's investment risk tolerance. This field is deprecated. Please use the top level `risk_tolerance` field.\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  tax_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this is provided, `tax_id_type` is required.',
      jsonSchemaExamples: ['666-55-4321'],
    }),
  ),
  tax_id_type: Schema.optionalKey(
    Schema.Union([TaxIdTypeSchema, Schema.Null]).annotate({
      description:
        'Required on write when `tax_id` is set. May be `null` on read when unset or for sparse identity on OmniSub / omnibus-non-disclosed accounts.\n\nAn LEI is not a tax ID: a request with `tax_id_type` set to `LEI`, in any case, fails with 422. Send the LEI in `identifications` and the national tax ID in `tax_id`.\n',
    }),
  ),
  total_net_worth_max: Schema.optionalKey(
    Schema.String.annotate({
      description: "The upper bound of the user's total net worth.",
      jsonSchemaExamples: ['1000000'],
    }),
  ),
  total_net_worth_min: Schema.optionalKey(
    Schema.String.annotate({
      description: "The lower bound of the user's total net worth.",
      jsonSchemaExamples: ['100000'],
    }),
  ),
  visa_expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Required if `visa_type` is set.' }),
  ),
  visa_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only used to collect visa types for users residing in the USA.',
    }),
  ),
}).annotate({
  description: "Identity is the model to provide account owner's identity information.\n",
  jsonSchemaExamples: [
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

export type Identity = Schema.Schema.Type<typeof IdentitySchema>

export const TrustedContactSchema = Schema.Union([
  Schema.Unknown,
  Schema.Unknown,
  Schema.Unknown,
]).annotate({
  description:
    'This model input is optional. However, the client should make a reasonable effort to obtain the trusted contact information. See [FINRA Notice 17-11](https://www.finra.org/sites/default/files/Regulatory-Notice-17-11.pdf) for more details.\n\nAt least one of the following is required:\n- `email_address`\n- `phone_number`\n- `street_address`\n',
  jsonSchemaExamples: [
    { email_address: 'jane.doe@example.com', family_name: 'Doe', given_name: 'Jane' },
  ],
})

export type TrustedContact = Schema.Schema.Type<typeof TrustedContactSchema>

export const AccountSchema = Schema.Struct({
  account_number: Schema.NullOr(Schema.String).annotate({
    description: 'A human-readable account number that can be shown to the end user',
  }),
  account_type: Schema.optionalKey(AccountTypeSchema),
  agreements: Schema.optionalKey(Schema.Array(AgreementSchema)),
  allow_instant_ach: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the account is enabled for Instant ACH by the partner.',
    }),
  ),
  cash_interest: Schema.optionalKey(AccountCashInterestResponseSchema),
  contact: Schema.optionalKey(ContactSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp (RFC3339) of account creation.' }),
  crypto_status: Schema.optionalKey(AccountStatusSchema),
  currency: CurrencySchema,
  disclosures: Schema.optionalKey(DisclosuresSchema),
  documents: Schema.optionalKey(
    Schema.Array(OwnerDocumentSchema).annotate({
      description: 'The documents associated with the primary owner of the account',
    }),
  ),
  drip: Schema.optionalKey(AccountDRIPResponseSchema),
  enabled_assets: Schema.optionalKey(
    Schema.Array(EnabledAssetClassSchema).annotate({
      description:
        'Assets the user has enabled and is able to trade once status and/or crypto_status are ACTIVE',
    }),
  ),
  fpsl: Schema.optionalKey(AccountFPSLResponseSchema),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'UUID that identifies the account for later reference',
  }),
  identity: Schema.optionalKey(IdentitySchema),
  instant_ach_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
    }),
  ),
  last_equity: Schema.String.annotate({
    description: 'EOD equity calculation (cash + long market value + short market value)',
  }),
  primary_account_holder_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: "UUID of the account's primary holder when available; otherwise `null`.",
    }),
  ),
  status: AccountStatusSchema,
  trusted_contact: Schema.optionalKey(TrustedContactSchema),
}).annotate({
  description:
    'Represents high level account info. Used when returning entire account information would not be useful like the getAllAccounts operation',
  jsonSchemaExamples: [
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

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountCashInterestEventSchema = Schema.Struct({
  apr_tier_name_from: Schema.optionalKey(
    Schema.String.annotate({ description: 'The APR tier name before the change' }),
  ),
  apr_tier_name_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'The APR tier name after the change' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the cash interest program that changed.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  status_from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cash_interest program status of the account before the change',
    }),
  ),
  status_to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cash_interest program status of the account after the change',
    }),
  ),
}).annotate({
  description:
    "This property is included when the account's cash interest program had changed due to an enrollment, APR tier change, or unenrollment.\nThe from and to status or APR tier name will be included in the event, depending on the change.\n",
})

export type AccountCashInterestEvent = Schema.Schema.Type<typeof AccountCashInterestEventSchema>

export const AccountCashInterestPatchSchema = Schema.Struct({
  USD: Schema.optionalKey(AccountCashInterestProgramSchema),
}).annotate({
  description:
    "Use this property to change the account's configuration for the USD cash interest program.\nTo enroll the account, specify the apr_tier_name. The status should not be specified on enrollment.\nTo change the APR tier, specify the new apr_tier_name. The status should not be specified on tier changes.\nThe unenroll, set the status to INACTIVE.\nAfter any change, the response will contain a status of PENDING_CHANGE.\nAn event showing the status change to ACTIVE (for enrollment or tier changes) or INACTIVE (for unenrollment) will be generated when the change is complete.\n",
})

export type AccountCashInterestPatch = Schema.Schema.Type<typeof AccountCashInterestPatchSchema>

export const AccountCashInterestPostSchema = Schema.Struct({
  USD: Schema.optionalKey(AccountCashInterestProgramSchema),
}).annotate({
  description:
    "The configuration of the account's USD cash interest program when creating an account.\nIf cash_interest is not provided and the request signs the required Alpaca Customer Agreement revision, the account may be enrolled in a default APR tier automatically. Do not rely on this; provide the cash_interest object with the desired apr_tier_name. The status should not be specified on enrollment.\nThe response will contain a status of PENDING_CHANGE. An event showing the status change to ACTIVE will be generated when the enrollment is complete.\n",
})

export type AccountCashInterestPost = Schema.Schema.Type<typeof AccountCashInterestPostSchema>

export const AccountConfigurationsSchema = Schema.Struct({
  disable_overnight_trading: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, overnight trading is disabled.' }),
  ),
  fractional_trading: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, account is able to participate in fractional trading',
    }),
  ),
  max_margin_multiplier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca.',
    }),
  ),
  max_options_trading_level: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description:
        'The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
    }),
  ),
  no_shorting: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, account becomes long-only mode.' }),
  ),
  ptp_no_exception_entry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false.',
    }),
  ),
  suspend_trade: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, new orders are blocked.' }),
  ),
  trade_confirm_email: Schema.optionalKey(
    Schema.Literals(['all', 'none']).annotate({
      description: 'all or none. If none, emails for order fills are not sent.',
    }),
  ),
}).annotate({ description: 'Represents additional configuration settings for an account' })

export type AccountConfigurations = Schema.Schema.Type<typeof AccountConfigurationsSchema>

export const AccountSubTypeSchema = Schema.Literals(['traditional', 'roth']).annotate({
  description: 'IRA Account only\n\nPossible values are:\n\n- traditional\n- roth',
  jsonSchemaExamples: ['traditional'],
})

export type AccountSubType = Schema.Schema.Type<typeof AccountSubTypeSchema>

export const AccountCreationTypeSchema = Schema.Literals([
  'trading',
  'custodial',
  'donor_advised',
  'ira',
]).annotate({ description: 'The account type to create.', jsonSchemaExamples: ['trading'] })

export type AccountCreationType = Schema.Schema.Type<typeof AccountCreationTypeSchema>

export const BeneficiarySchema = Schema.Struct({
  date_of_birth: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'Date of birth in YYYY-MM-DD format. It cannot be in the future.',
    jsonSchemaExamples: ['1970-01-01'],
  }),
  family_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Beneficiary family name.', jsonSchemaExamples: ['Doe'] }),
  given_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Beneficiary given name.', jsonSchemaExamples: ['Jane'] }),
  middle_name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({
      description:
        'Beneficiary middle name. Omit this field or send null when the beneficiary has no middle name. An empty string is rejected. Account responses always include the field and use null when it is unset.\n',
      jsonSchemaExamples: ['P'],
    }),
  ),
  relationship: Schema.Literals(['spouse', 'other']).annotate({
    description: 'Relationship of the beneficiary to the account holder.',
    jsonSchemaExamples: ['spouse'],
  }),
  share_pct: Schema.String.annotate({
    description:
      'Share of the account allocated to this beneficiary, as a decimal string. The value must be greater than 0 and at most 100, with at most two decimal places.\n',
    jsonSchemaExamples: ['100'],
  }),
  tax_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Beneficiary tax identifier. Create and update requests require a USA SSN. Account responses always return the masked value `xxx-xx-xxxx`.\n',
    jsonSchemaExamples: ['xxx-xx-xxxx'],
  }),
  tax_id_type: Schema.Literal('USA_SSN').annotate({
    description: 'Tax identifier type.',
    jsonSchemaExamples: ['USA_SSN'],
  }),
  type: Schema.Literals(['primary', 'contingent']).annotate({
    description:
      'Whether this beneficiary is primary or contingent. An account with beneficiaries needs at least one primary beneficiary. The `share_pct` values of all primary beneficiaries must add up to 100, and the `share_pct` values of all contingent beneficiaries, if any, must also add up to 100.\n',
    jsonSchemaExamples: ['primary'],
  }),
}).annotate({
  description:
    'Beneficiary of an IRA account. The same shape is used on account create, account update, and account responses.\n',
  jsonSchemaExamples: [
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

export type Beneficiary = Schema.Schema.Type<typeof BeneficiarySchema>

export const W8benDocumentSchema = Schema.Struct({
  additional_conditions: Schema.optionalKey(
    Schema.String.annotate({ description: 'Any additional conditions to specify' }),
  ),
  country_citizen: Schema.String.annotate({
    description: 'The country that the applicant is a citizen of',
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'date signed' }),
  date_of_birth: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'date of birth of applicant' }),
  foreign_tax_id: Schema.optionalKey(
    Schema.String.annotate({ description: "Applicant's tax id in their home country" }),
  ),
  ftin_not_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Required if foreign_tax_id and tax_id_ssn are empty.',
    }),
  ),
  full_name: Schema.String.annotate({ description: 'Full name of applicant' }),
  income_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Income type of applicant' }),
  ),
  ip_address: Schema.String.annotate({ description: 'IP address of applicant when signed' }),
  mailing_address_city_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mailing city/state of applicant' }),
  ),
  mailing_address_country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mailing country for applicant' }),
  ),
  mailing_address_street: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mailing street address for applicant' }),
  ),
  paragraph_number: Schema.optionalKey(Schema.String),
  percent_rate_withholding: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  permanent_address_city_state: Schema.String.annotate({
    description: 'Permanent city/state of applicant',
  }),
  permanent_address_country: Schema.String.annotate({
    description: 'Permanent country of residence of applicant',
  }),
  permanent_address_street: Schema.String.annotate({
    description: 'Permanent street address of applicant',
  }),
  reference_number: Schema.optionalKey(Schema.String),
  residency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country of residency of applicant' }),
  ),
  revision: Schema.String.annotate({ description: 'Revision of the W8BEN form' }),
  signer_full_name: Schema.String.annotate({ description: 'Full name of signing user' }),
  tax_id_ssn: Schema.optionalKey(Schema.String.annotate({ description: 'TaxID/SSN of applicant' })),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
    ),
  ).annotate({ description: 'Timestamp when form data was gathered' }),
}).annotate({
  description:
    'Use this property (instead of the content property) to upload W-8 BEN data in JSON format.',
  jsonSchemaExamples: [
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

export type W8benDocument = Schema.Schema.Type<typeof W8benDocumentSchema>

export const OwnerDocumentUploadRequestSchema = Schema.Struct({
  content: Schema.String.annotate({
    description:
      'The base64 string encoding of the document contents. This property is required unless content_data is provided.',
    jsonSchemaExamples: ['/9j/Cg=='],
  }),
  content_data: Schema.optionalKey(W8benDocumentSchema),
  document_sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The specific type of document, e.g. passport. This is a free-form property.',
      jsonSchemaExamples: ['passport'],
    }),
  ),
  document_type: OwnerDocumentTypeSchema,
  mime_type: Schema.optionalKey(
    Schema.Literals(['application/pdf', 'image/png', 'image/jpeg', 'application/json']).annotate({
      description:
        'This field is required if content is specified. ENUM: application/pdf, image/png, or image/jpeg. If document_type is w8ben then application/json is also accepted',
      jsonSchemaExamples: ['image/jpeg'],
    }),
  ),
}).annotate({
  description: 'The request to upload a document for an owner of the account',
  jsonSchemaExamples: [
    {
      content: '/9j/Cg==',
      document_sub_type: 'passport',
      document_type: 'identity_verification',
      mime_type: 'image/jpeg',
    },
  ],
})

export type OwnerDocumentUploadRequest = Schema.Schema.Type<typeof OwnerDocumentUploadRequestSchema>

export const AccountDRIPRequestSchema = Schema.Struct({
  equities_dividend_reinvestments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, Alpaca reinvests eligible cash dividends on US equities in the same security.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  description:
    "This feature is available in sandbox for beta partners only.\n\nThe account's dividend reinvestment (DRIP) setting. Omit `drip` to keep the current setting.\n\nTo turn DRIP on, the account must have a signed customer agreement at the revision that Alpaca requires. The agreement can already be on the account, or you can send it in `agreements` in the same request. Otherwise the request fails with HTTP 422, and the error message names the required revision.\n\nDRIP enrollment must be available in the environment. While it is not, a request that turns DRIP on is accepted with HTTP 200 and does not enroll the account. The agreement is not checked, and the response has no `drip` object unless the account was enrolled before.\n\nDRIP is not available for `donor_advised`, `trust`, `omnibus_sub`, and `omnibus_non_disclosed` accounts. A request that turns DRIP on for one of these accounts fails with HTTP 422, even while DRIP enrollment is unavailable. A request that turns DRIP off is accepted.\n",
  jsonSchemaExamples: [{ equities_dividend_reinvestments: true }],
})

export type AccountDRIPRequest = Schema.Schema.Type<typeof AccountDRIPRequestSchema>

export const AccountFPSLItemPostSchema = Schema.Struct({
  tier_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The id of the FPSL tier for this market',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
})

export type AccountFPSLItemPost = Schema.Schema.Type<typeof AccountFPSLItemPostSchema>

export const AccountFPSLPostSchema = Schema.Struct({
  US: Schema.optionalKey(AccountFPSLItemPostSchema),
}).annotate({
  description:
    "The account's Fully Paid Securities Lending (FPSL) configuration.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nCurrently only the US market is supported.\n",
})

export type AccountFPSLPost = Schema.Schema.Type<typeof AccountFPSLPostSchema>

export const CustodialAccountMinorIdentitySchema = Schema.Struct({
  country_of_birth: Schema.optionalKey(Schema.String),
  country_of_citizenship: Schema.optionalKey(Schema.String),
  country_of_tax_residence: Schema.String,
  date_of_birth: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  family_name: Schema.String,
  given_name: Schema.String,
  state: Schema.String,
  tax_id: Schema.optionalKey(Schema.String),
  tax_id_type: TaxIdTypeSchema,
}).annotate({
  description:
    'Represents Identity information for a minor that an account of type "custodial" is for',
})

export type CustodialAccountMinorIdentity = Schema.Schema.Type<
  typeof CustodialAccountMinorIdentitySchema
>

export const AccountCreationRequestSchema = Schema.Struct({
  account_sub_type: Schema.optionalKey(
    AccountSubTypeSchema.annotate({
      description: 'The account subtype. Required for IRA accounts.',
      jsonSchemaExamples: ['traditional'],
    }),
  ),
  account_type: AccountCreationTypeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('trading')),
  ).annotate({ description: 'The account type. Defaults to `trading` when omitted.' }),
  agreements: Schema.optionalKey(
    Schema.Array(AgreementSchema).annotate({
      description:
        'Agreements submitted for the account or holder. Required agreement types depend on account type, enabled assets, existing holder agreements, and correspondent configuration. The server validates required coverage.',
    }),
  ),
  allow_instant_ach: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Determines whether the account will be enabled for Instant ACH by the partner. Defaults to false if not provided.',
  }),
  beneficiaries: Schema.optionalKey(
    Schema.Array(BeneficiarySchema).annotate({
      description: 'IRA Account only. A user can submit max 6 beneficiaries.',
    }),
  ),
  cash_interest: Schema.optionalKey(AccountCashInterestPostSchema),
  contact: Schema.optionalKey(ContactSchema),
  disclosures: Schema.optionalKey(DisclosuresSchema),
  documents: Schema.optionalKey(Schema.Array(OwnerDocumentUploadRequestSchema)),
  drip: Schema.optionalKey(AccountDRIPRequestSchema),
  enabled_assets: Schema.optionalKey(
    Schema.Array(EnabledAssetClassSchema).annotate({
      description:
        'Will default to `us_equity`. Alpaca has the ability to update the default value upon request.',
    }),
  ),
  entity_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'UUID of an existing legal entity used as the holder of a donor-advised account. Required for donor-advised accounts.',
    }),
  ),
  fpsl: Schema.optionalKey(AccountFPSLPostSchema),
  identity: Schema.optionalKey(IdentitySchema),
  investment_objective: Schema.optionalKey(
    Schema.Literals([
      'generate_income',
      'preserve_wealth',
      'market_speculation',
      'growth',
      'balance_preserve_wealth_with_growth',
    ]).annotate({
      description:
        "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
    }),
  ),
  investment_time_horizon: Schema.optionalKey(
    Schema.Literals([
      'less_than_1_year',
      '1_to_2_years',
      '3_to_5_years',
      '6_to_10_years',
      'more_than_10_years',
    ]).annotate({
      description:
        'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
    }),
  ),
  liquidity_needs: Schema.optionalKey(
    Schema.Literals([
      'very_important',
      'important',
      'somewhat_important',
      'does_not_matter',
    ]).annotate({
      description:
        "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
    }),
  ),
  minor_identity: Schema.optionalKey(
    CustodialAccountMinorIdentitySchema.annotate({
      description: 'Identity information for the minor. Required for custodial accounts.',
    }),
  ),
  primary_account_holder_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'UUID of an existing party to use as the primary account holder. Among the documented account types, existing holders are supported for trading and IRA accounts.\n\nWhen provided, omit inline holder fields such as `contact`, `identity`, `disclosures`, and `minor_identity`. The server validates the referenced party, account-type compatibility, eligibility, and required agreements.\n',
    }),
  ),
  risk_tolerance: Schema.optionalKey(
    Schema.Literals(['conservative', 'moderate', 'significant_risk']).annotate({
      description:
        "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
    }),
  ),
  trading_configurations: Schema.optionalKey(AccountConfigurationsSchema),
  trusted_contact: Schema.optionalKey(TrustedContactSchema),
}).annotate({
  description:
    'Fields accepted when creating an account. Requirements vary by account type, enabled assets, existing holder agreements, and correspondent configuration. The server enforces conditional requirements that are not represented statically in this schema.\n\nAccount-specific requirements:\n- Trading accounts require inline `identity` plus `contact`, or an existing holder through `primary_account_holder_id`. Individual US equity accounts created with inline identity also require `disclosures`.\n- Custodial accounts require `identity` and `minor_identity`. US equity accounts also require `disclosures`.\n- IRA accounts require `account_sub_type`, US equity, and either inline `identity` or an existing holder through `primary_account_holder_id`; they do not support crypto. IRA accounts created with inline identity also require `disclosures`.\n- Donor-advised accounts require `entity_id`.\n',
})

export type AccountCreationRequest = Schema.Schema.Type<typeof AccountCreationRequestSchema>

export const AccountDocumentTypeSchema = Schema.Literals([
  'account_application',
  'account_statement',
  'crypto_account_statement',
  'options_application',
  'tax_statement',
  'trade_confirmation_json',
  'trade_confirmation',
]).annotate({
  description: 'The type of the account document\n',
  jsonSchemaExamples: ['account_application'],
})

export type AccountDocumentType = Schema.Schema.Type<typeof AccountDocumentTypeSchema>

export const AccountDocumentSchema = Schema.Struct({
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.optionalKey(Schema.String),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub-type of the document. This is a free-form property.',
    }),
  ),
  type: AccountDocumentTypeSchema,
}).annotate({
  description: 'A document associated with an account',
  jsonSchemaExamples: [
    {
      date: '2019-09-30',
      id: '0d18ae51-3c94-4511-b209-101e1666416b',
      sub_type: '1099-Comp',
      type: 'account_statement',
    },
  ],
})

export type AccountDocument = Schema.Schema.Type<typeof AccountDocumentSchema>

export const CustodialAccountTypeSchema = Schema.Literals(['UTMA', 'UGMA']).annotate({
  description:
    'Represents the type of custodial account based on the state where the beneficiary resides.\nThis value is returned only when the `country_of_tax_residence` is `USA`. For other countries, this property is not included in the response.\n\n**Possible Return Values**\n\n`UTMA` - Indicates that the custodial account is governed by the Uniform Transfers to Minors Act.\n`UGMA` - Indicates that the custodial account is governed by the Uniform Gifts to Minors Act.',
})

export type CustodialAccountType = Schema.Schema.Type<typeof CustodialAccountTypeSchema>

export const KYCResultTypeSchema = Schema.String.annotate({
  description:
    'A KYC reason identifier used as a property name in `KYCResultTypeSet`. The set is extensible, so integrations must tolerate and preserve unrecognized values.',
  jsonSchemaExamples: ['IDENTITY_VERIFICATION', 'compromised_document'],
})

export type KYCResultType = Schema.Schema.Type<typeof KYCResultTypeSchema>

export const KYCResultTypeSetSchema = Schema.NullOr(
  Schema.Record(Schema.String, Schema.Struct({})),
).annotate({
  description:
    'A nullable set of KYC reason identifiers represented as property names with empty object values. See `KYCResults` for documented identifiers and interpretation guidance.',
  jsonSchemaExamples: [null, {}, { IDENTITY_VERIFICATION: {}, WATCHLIST_HIT: {} }],
})

export type KYCResultTypeSet = Schema.Schema.Type<typeof KYCResultTypeSetSchema>

export const KYCResultsSchema = Schema.NullOr(
  Schema.Struct({
    accept: Schema.optionalKey(KYCResultTypeSetSchema),
    additional_information: Schema.optionalKey(
      Schema.String.annotate({ description: 'Used to display a custom message.' }),
    ),
    indeterminate: Schema.optionalKey(KYCResultTypeSetSchema),
    reject: Schema.optionalKey(KYCResultTypeSetSchema),
    summary: Schema.optionalKey(
      Schema.Literals(['pass', 'fail']).annotate({
        description:
          'Either `pass` or `fail`. Used to indicate if KYC has completed and passed or not. This field is used for internal purposes only.',
      }),
    ),
  }),
).annotate({
  description:
    "Holds information about the result of KYC.\n\n`accept`, `indeterminate`, and `reject` are nullable sets represented as objects. Each property name is a KYC reason identifier, and every property value is always an empty object (`{}`) carrying no nested data. For example:\n\n```json\n{\n  \"IDENTITY_VERIFICATION\": {},\n  \"WATCHLIST_HIT\": {}\n}\n```\n\nInterpret each reason together with its enclosing result category and `additional_information`.\n\nDocumented reason identifiers:\n- `IDENTITY_VERIFICATION`: A government-issued identity document is required to verify the account owner's identity.\n- `TAX_IDENTIFICATION`: A tax identification document is required to verify the account owner's tax identification number.\n- `ADDRESS_VERIFICATION`: Additional documentation, such as a government-issued ID or statement, may be required to verify the account owner's residential address.\n- `DATE_OF_BIRTH`: A government-issued identity document is required to verify the account owner's date of birth.\n- `SELFIE_VERIFICATION`: A live selfie of the account owner is required to verify identity.\n- `PEP`: The account owner disclosed politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP`: The account owner disclosed that an immediate family member is politically exposed, and additional information may be required.\n- `CONTROL_PERSON`: Additional company information may be required because the account owner disclosed a control position.\n- `AFFILIATED`: Additional firm information may be required because the account owner disclosed an affiliation with FINRA or an exchange.\n- `VISA_TYPE_OTHER`: The account owner's visa type and expiration date may be required because the submitted visa type was \"other.\"\n- `W8BEN_CORRECTION`: A new W-8BEN with corrected identifying information is required.\n- `COUNTRY_NOT_SUPPORTED`: The account owner's country of tax residence or legal residence is not supported for this account.\n- `WATCHLIST_HIT`: Watchlist screening returned a result that requires further review; no action is needed from the account owner unless separately requested.\n- `OTHER`: See `additional_information` for a custom message describing what is required from the account owner.\n- `OTHER_PARTNER`: See `additional_information` for a custom message intended for the Broker API partner.\n- `CITIZENSHIP_COUNTRY_NOT_SUPPORTED`: The account owner's country of citizenship is not supported for this account.\n- `DIFFERING_COUNTRY`: A submitted identity document was issued by a country different from the account owner's country of tax residence.\n- `WL_PEP_SCREENING`: Watchlist screening returned a result related to possible political exposure.\n- `WL_LEGAL_REGULATORY_WARNING`: Watchlist screening returned a legal or regulatory warning result.\n- `UNDER_MINIMUM_AGE`: The account owner does not meet the minimum age requirement for this account.\n- `PEP_FOREIGN`: The account owner disclosed foreign politically exposed person status, and additional information may be required.\n- `FAMILY_MEMBER_PEP_FOREIGN`: The account owner disclosed that an immediate family member has foreign politically exposed person status, and additional information may be required.\n- `DISCRETIONARY`: The account is designated for discretionary trading by a registered investment adviser and requires review.\n- `HIO`: Additional information and a declaration form may be required because the account owner disclosed being the head of an international organization.\n- `INTERNAL_CHECK`: A non-specific account-opening check contributed to the KYC outcome; no more specific reason is available.\n- `compromised_document`: The identity document check indicated that the document may be compromised.\n- `data_comparison`: Data extracted from the identity document did not pass comparison checks and requires review.\n- `image_integrity`: A document or selfie image did not pass image-integrity checks and requires review.\n\nThe set of reason identifiers is extensible, so integrations must tolerate and preserve unrecognized values.\n",
})

export type KYCResults = Schema.Schema.Type<typeof KYCResultsSchema>

export const AccountExtendedSchema = Schema.Struct({
  account_name: Schema.optionalKey(Schema.String),
  account_number: Schema.NullOr(Schema.String),
  account_sub_type: Schema.optionalKey(AccountSubTypeSchema),
  account_type: AccountTypeSchema,
  agreements: Schema.optionalKey(Schema.Array(AgreementSchema)),
  allow_instant_ach: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines whether the account is enabled for Instant ACH by the partner.',
    }),
  ),
  beneficiaries: Schema.optionalKey(Schema.Array(BeneficiarySchema)),
  cash_interest: Schema.optionalKey(AccountCashInterestResponseSchema),
  contact: Schema.optionalKey(ContactSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  crypto_status: Schema.optionalKey(AccountStatusSchema),
  currency: CurrencySchema,
  custodial_account_type: Schema.optionalKey(CustodialAccountTypeSchema),
  disclosures: Schema.optionalKey(DisclosuresSchema),
  documents: Schema.optionalKey(
    Schema.Array(OwnerDocumentSchema).annotate({
      description: 'The documents associated with the primary owner of the account',
    }),
  ),
  drip: Schema.optionalKey(AccountDRIPResponseSchema),
  enabled_assets: Schema.optionalKey(Schema.Array(EnabledAssetClassSchema)),
  fpsl: Schema.optionalKey(AccountFPSLResponseSchema),
  id: Schema.String.check(Schema.isUUID()),
  identity: Schema.optionalKey(IdentitySchema),
  instant_ach_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the account is blocked for Instant ACH by Alpaca. Defaults to false when the partner creates the account. If the partner has set allow_instant_ach to true but instant_ach_blocked is true, then the account is blocked for Instant ACH irrespective of the fact that the partner has it enabled.',
    }),
  ),
  investment_objective: Schema.optionalKey(
    Schema.Literals([
      'generate_income',
      'preserve_wealth',
      'market_speculation',
      'growth',
      'balance_preserve_wealth_with_growth',
    ]).annotate({
      description:
        "The user's investment objective. This field should be used instead of the deprecated `investment_objective` under identity.\n",
    }),
  ),
  investment_time_horizon: Schema.optionalKey(
    Schema.Literals([
      'less_than_1_year',
      '1_to_2_years',
      '3_to_5_years',
      '6_to_10_years',
      'more_than_10_years',
    ]).annotate({
      description:
        'The expected period of time the user plan to invest to achieve his/her financial goal(s). This field should be used instead of the deprecated `investment_time_horizon` under identity.\n',
    }),
  ),
  kyc_results: Schema.optionalKey(KYCResultsSchema),
  last_equity: Schema.String,
  liquidity_needs: Schema.optionalKey(
    Schema.Literals([
      'very_important',
      'important',
      'somewhat_important',
      'does_not_matter',
    ]).annotate({
      description:
        "The user's ability to quickly and easily convert to cash all or a portion of the investments in this account without experiencing significant loss in value. This field should be used instead of the deprecated `liquidity_needs` under identity.\n",
    }),
  ),
  minor_identity: Schema.optionalKey(CustodialAccountMinorIdentitySchema),
  primary_account_holder_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: "UUID of the account's primary holder when available; otherwise `null`.",
    }),
  ),
  risk_tolerance: Schema.optionalKey(
    Schema.Literals(['conservative', 'moderate', 'significant_risk']).annotate({
      description:
        "The user's investment risk tolerance. This field should be used instead of the deprecated `risk_tolerance` under identity.\n",
    }),
  ),
  status: AccountStatusSchema,
  trading_configurations: Schema.optionalKey(AccountConfigurationsSchema),
  trusted_contact: Schema.optionalKey(TrustedContactSchema),
  usd: Schema.optionalKey(
    Schema.Struct({
      last_equity: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123.45'] })),
    }).annotate({
      description: 'values in USD. This is returned for LCT (non-USD) accounts only.',
    }),
  ),
}).annotate({
  description:
    'Represents an account with all data available. If your api response is missing some of these fields, there is a good chance you are using a route that returns `Account` instances instead of these.',
  jsonSchemaExamples: [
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

export type AccountExtended = Schema.Schema.Type<typeof AccountExtendedSchema>

export const AccountFPSLEventSchema = Schema.Struct({
  US: Schema.optionalKey(
    Schema.Struct({
      status_from: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The FPSL program status of the account before the change',
        }),
      ),
      status_to: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The FPSL program status of the account after the change',
        }),
      ),
      tier_from: Schema.optionalKey(
        Schema.String.annotate({ description: 'The tier id before the change' }),
      ),
      tier_to: Schema.optionalKey(
        Schema.String.annotate({ description: 'The tier id after the change' }),
      ),
    }),
  ),
}).annotate({
  description:
    "This property is included when the account's FPSL information had changed due to an enrollment, tier change, or unenrollment.\nThe from and to status or tier id will be included in the event, depending on the change.\n",
})

export type AccountFPSLEvent = Schema.Schema.Type<typeof AccountFPSLEventSchema>

export const AccountFPSLPatchSchema = Schema.Struct({
  US: Schema.optionalKey(AccountFPSLItemSchema),
}).annotate({
  description:
    "The account's Fully Paid Securities Lending (FPSL) configuration.\nUse this property to change the account's configuration for the FPSL program.\nTo enroll the account for a market, specify the tier_id. The status should not be specified on enrollment.\nTo change the tier, specify the new tier_id. The status should not be specified on tier changes.\nTo unenroll, set the status to INACTIVE.\nTo re-enroll the account, set the status to ACTIVE. You can also specify the tier_id in case you want to change it.\nCurrently only US market is supported.\n",
})

export type AccountFPSLPatch = Schema.Schema.Type<typeof AccountFPSLPatchSchema>

export const AccountLimitSchema = Schema.Struct({
  account_no: Schema.String,
  amount_available: Schema.String,
  amount_in_use: Schema.String,
  amount_limit: Schema.String,
})

export type AccountLimit = Schema.Schema.Type<typeof AccountLimitSchema>

export const RestrictToLiquidationReasonsSchema = Schema.Struct({
  ach_return: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set when an incoming ACH transfer gets rejected' }),
  ),
  position_to_equity_ratio: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Set when the position to equity ration exceeds the maximum limit',
    }),
  ),
  unspecified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Default value for unknown reason' }),
  ),
}).annotate({ description: 'Reasons why the liquidation only flag was set' })

export type RestrictToLiquidationReasons = Schema.Schema.Type<
  typeof RestrictToLiquidationReasonsSchema
>

export const AdminConfigurationsEventSchema = Schema.Struct({
  acct_daily_transfer_limit: Schema.optionalKey(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.annotate({ description: 'Old value of the daily transfer limit' }),
      ),
      to: Schema.optionalKey(
        Schema.String.annotate({ description: 'New value of the daily transfer limit' }),
      ),
    }).annotate({
      description: 'The correspondent level daily transfer limit override was changed',
    }),
  ),
  allow_instant_ach: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the account is allowed to perform instant ACH',
    }),
  ),
  disable_algodash_access: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the account is allowed to access algo dash' }),
  ),
  disable_api_key: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "If true, the account's API key will be disabled" }),
  ),
  disable_crypto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the account is not allowed to trade cryptos',
    }),
  ),
  disable_day_trading: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
    }),
  ),
  disable_fractional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the account cannot create orders for fractional share positions',
    }),
  ),
  disable_shorting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true the account is not allowed to create short position orders',
    }),
  ),
  incoming_transfers_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, incoming transfers to this account are rejected',
    }),
  ),
  max_margin_multiplier: Schema.optionalKey(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.annotate({ description: 'Old value of margin multiplier' }),
      ),
      to: Schema.optionalKey(
        Schema.String.annotate({ description: 'New value of margin multiplier' }),
      ),
    }).annotate({ description: 'Max margin multiplier was changed by admin to this value' }),
  ),
  max_options_trading_level: Schema.optionalKey(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.annotate({ description: 'Old value of max options trading level' }),
      ),
      to: Schema.optionalKey(
        Schema.String.annotate({ description: 'New value of max options trading level' }),
      ),
    }).annotate({
      description:
        'Max options trading level was changed by admin to this value. It can be 0, 1, 2, or 3.',
    }),
  ),
  outgoing_transfers_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, outgoing transfers from this account are rejected',
    }),
  ),
  restrict_to_liquidation_reasons: Schema.optionalKey(RestrictToLiquidationReasonsSchema),
}).annotate({
  description:
    'Represents a change to admin configurations, as broadcast over the **events** streaming API. Only fields whose value changed are included; unrelated update events will not include a flag that did not change.\n\nDepending on the type of the Admin Configuration, the sent event will behave differently. For bool flags we are only sending the new value.\n\nFor example, the following payload means that the disable_shorting flag was set to true:\n\n```\n{\n  "disable_shorting": true\n}\n```\n\nFor other data types, we are embedding the old and new values into the payload. For example changing the max_margin_multiplier from 4 to 1 will yield this payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": 4,\n    "to": 1\n  }\n}\n```\n\nIntroducing an override value from the default will yield a null value as `from`. For example restricting the max_margin_multiplier to 1 from default will yield the following payload:\n\n```\n{\n  "max_margin_multiplier": {\n    "from": null,\n    "to": 1\n  }\n}\n```',
})

export type AdminConfigurationsEvent = Schema.Schema.Type<typeof AdminConfigurationsEventSchema>

export const OptionsApprovalEventSchema = Schema.Struct({
  approved_level_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The approved options level before the change',
    }),
  ),
  approved_level_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The approved options level after the change',
    }),
  ),
}).annotate({
  description: "This property is included when the account's approved options level changes.\n",
})

export type OptionsApprovalEvent = Schema.Schema.Type<typeof OptionsApprovalEventSchema>

export const AccountStatusEventSchema = Schema.Struct({
  account_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true the account was blocked, if false, the account got unblocked',
    }),
  ),
  account_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The unique identifier of the account that was changed' }),
  account_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The account number of the account that was changed' }),
  ),
  admin_configurations: Schema.optionalKey(AdminConfigurationsEventSchema),
  at: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'timestamp of event' }),
  cash_interest: Schema.optionalKey(AccountCashInterestEventSchema),
  crypto_status_from: Schema.optionalKey(
    Schema.String.annotate({ description: 'account crypto_status changed from' }),
  ),
  crypto_status_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'account crypto_status changed to' }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
    }),
  ),
  event_ulid: Schema.String.check(Schema.isULID()).annotate({
    description: 'lexically sortable, monotonically increasing character array',
  }),
  fpsl: Schema.optionalKey(AccountFPSLEventSchema),
  kyc_results: Schema.optionalKey(KYCResultsSchema),
  options: Schema.optionalKey(OptionsApprovalEventSchema),
  reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaDeprecated: true }),
  ),
  status_from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account status before the change',
      jsonSchemaExamples: ['APPROVED'],
    }),
  ),
  status_to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account status after the change',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
  trading_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true the account cannot trade going forward, if false, the ban has been lifted',
    }),
  ),
}).annotate({
  description:
    'Represents a change to certain account properties, sent over the events streaming API.\n',
  jsonSchemaExamples: [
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

export type AccountStatusEvent = Schema.Schema.Type<typeof AccountStatusEventSchema>

export const USDAccountTradingLimitSchema = Schema.Struct({
  available: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The remaining net buying limit that can be used for trading.',
    }),
  ),
  daily_net_limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
    }),
  ),
  held: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The limit that is currently being held for open orders',
    }),
  ),
  used: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
    }),
  ),
})

export type USDAccountTradingLimit = Schema.Schema.Type<typeof USDAccountTradingLimitSchema>

export const AccountTradingLimitSchema = Schema.Struct({
  available: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The remaining net buying limit that can be used for trading.',
    }),
  ),
  daily_net_limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The net buying limit that can be reached before further trading activity is restricted. Please reach out to learn more about how this limit is determined.',
    }),
  ),
  held: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The limit that is currently being held for open orders',
    }),
  ),
  swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The swap rate is applicable for Local Currency Trading (LCT) accounts',
    }),
  ),
  usd: Schema.optionalKey(USDAccountTradingLimitSchema),
  used: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The real time net value of cash inflows (buy trades, etc.) with cash outflows (sell trades, etc). This will be dynamic throughout the day based on user activity, with executed orders being reset at the start of the next trading day.',
    }),
  ),
})

export type AccountTradingLimit = Schema.Schema.Type<typeof AccountTradingLimitSchema>

export const AccountUpdateRequestSchema = Schema.Struct({
  agreements: Schema.optionalKey(
    Schema.Array(AgreementSchema).annotate({
      description:
        'Additional agreements, or new revisions of existing agreements, read and signed by the account holder.',
    }),
  ),
  allow_instant_ach: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If provided, updates whether the account is enabled for Instant ACH by the partner. Omitting the field leaves the current setting unchanged.',
    }),
  ),
  beneficiaries: Schema.optionalKey(Schema.Array(BeneficiarySchema)),
  cash_interest: Schema.optionalKey(AccountCashInterestPatchSchema),
  contact: Schema.optionalKey(ContactSchema),
  disclosures: Schema.optionalKey(DisclosuresSchema),
  drip: Schema.optionalKey(AccountDRIPRequestSchema),
  enabled_assets: Schema.optionalKey(
    Schema.Array(EnabledAssetClassSchema).annotate({
      description:
        'The asset classes enabled on the account. Omit this field to leave the\naccount\'s enabled assets unchanged. Updates are additive only: the\nsubmitted list must contain every asset class already enabled on the account,\nbecause asset removal is not supported. For example, to enable\ncrypto for an account that currently trades only equities, submit\n`["us_equity", "crypto"]` together with the signed crypto agreement.\n`us_option` may appear in this list for options-enabled accounts and\nmust be re-listed on additive updates, but options cannot be enabled\nthrough this endpoint.\n',
    }),
  ),
  fpsl: Schema.optionalKey(AccountFPSLPatchSchema),
  identity: Schema.optionalKey(IdentitySchema),
  primary_account_holder_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The UUID of the primary account holder. This field is immutable after the account is created.\n\n- Omitting the field, or supplying the value already associated with the account, is a no-op.\n- Supplying a value different from the current primary account holder returns HTTP 403.\n',
    }),
  ),
  trusted_contact: Schema.optionalKey(TrustedContactSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type AccountUpdateRequest = Schema.Schema.Type<typeof AccountUpdateRequestSchema>

export const ActivityTypeSchema = Schema.Literals([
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
]).annotate({
  description:
    'Entry type returned on an activity. The listing returns the stored entry type.\nIt omits `ECJL`, crypto-deposit `JNLC`, and `SWP`.\n\n`TRANS` and `MISC` are filter aliases. They are not returned as `activity_type`.\nThis is the known set. A new clearing code can appear without an API change.\n\nTrade activities always have the type `FILL`.\n\n- **FILL**\n  Order Fills (Partial/Full)\n- **ACATC**\n  ACATS IN/OUT (Cash)\n- **ACATS**\n  ACATS IN/OUT (Securities)\n- **ALLOC**\n  Allocation\n- **CFEE**\n  Crypto fee\n- **CGD**\n  Capital Gains Distribution\n- **CIL**\n  Cash in Lieu of Stock\n- **CORR**\n  Correction\n- **CSD**\n  Cash deposit (+), including returned withdrawals\n- **CSR**\n  Cash receipt (-)\n- **CSW**\n  Cash withdrawal (-), including returned deposits\n- **DIV**\n  Dividend\n- **DIVCGL**\n  Dividend (Capital Gains Long Term)\n- **DIVCGS**\n  Dividend (Capital Gains Short Term)\n- **DIVFEE**\n  Dividend fee\n- **DIVFT**\n  Dividend adjusted (Foreign Tax Withheld)\n- **DIVNRA**\n  Dividend Adjusted (NRA Withheld)\n- **DIVROC**\n  Dividend Return of Capital\n- **DIVTW**\n  Dividend adjusted (Tefra Withheld)\n- **DIVTXEX**\n  Dividend (Tax Exempt)\n- **DIVWH**\n  Dividend withholding\n- **DTCS**\n  DTC security settlement\n- **DVF**\n  DVP flip\n- **ECEXP**\n  Event contract expiration\n- **EXTRD**\n  External trade\n- **FEE**\n  Fee denominated in USD. See `activity_sub_type` for the specific fee.\n- **FIMAT**\n  Fixed income maturity\n- **FXCNV**\n  FX conversion\n- **FXTRD**\n  FX trade\n- **INT**\n  Interest (Credit/Margin)\n- **INTNRA**\n  Interest adjusted (NRA Withheld)\n- **INTTW**\n  Interest adjusted (Tefra Withheld)\n- **INVPNL**\n  Inventory profit and loss\n- **JNL**\n  Journal entry\n- **JNLC**\n  Journal Entry (Cash)\n- **JNLS**\n  Journal Entry (Stock)\n- **MA**\n  Merger/Acquisition\n- **MEM**\n  Memopost\n- **NC**\n  Name change\n- **OPASN**\n   Option Assignment\n- **OPCA**\n  Option Corporate Action\n- **OPCSH**\n   Option cash deliverable for non-standard contracts\n- **OPEXC**\n  Option Exercise\n- **OPEXP**\n  Option Expiration\n- **OPTRD**\n  Option Trade\n- **PTC**\n  Pass Thru Change\n- **PTR**\n  Pass Thru Rebate\n- **REO**\n  Reorganization\n- **REORG**\n  Worthless removal CA\n- **SC**\n  Symbol change\n- **SEG**\n  Segregation\n- **SPIN**\n  Stock Spinoff\n- **SPLIT**\n  Stock Split\n- **SSO**\n  Former stock spin-off code. Current spin-offs use `SPIN`.\n- **SSP**\n  Former stock split code. Current splits use `SPLIT`.\n- **SUB**\n  Subscription\n- **VOF**\n  Voluntary Offering (tender, warrant, rights, or exchange offers)\n- **WH**\n  Withholding\n- **FOPT**\n  Free of Payment Transfers\n- **OCT**\n  On Chain Transactions (blockchain deposits/withdrawals)',
})

export type ActivityType = Schema.Schema.Type<typeof ActivityTypeSchema>

export const OrderStatusSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['filled'] })

export type OrderStatus = Schema.Schema.Type<typeof OrderStatusSchema>

export const TradeActivitySideSchema = Schema.Literals(['buy', 'sell', 'sell_short']).annotate({
  description:
    'Side of the fill on a trade activity. Includes `sell_short` when the fill short-sells. Distinct from `OrderSide`, which is only `buy` / `sell` for order requests and responses.',
  jsonSchemaExamples: ['buy'],
})

export type TradeActivitySide = Schema.Schema.Type<typeof TradeActivitySideSchema>

export const TradeActivitySchema = Schema.Struct({
  cum_qty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      jsonSchemaExamples: ['0.9723'],
    }),
  ),
  leaves_qty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      jsonSchemaExamples: ['0.5123'],
    }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
    }),
  ),
  order_status: Schema.optionalKey(OrderStatusSchema),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      jsonSchemaExamples: ['3.1415'],
    }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      jsonSchemaExamples: ['0.38921'],
    }),
  ),
  side: Schema.optionalKey(TradeActivitySideSchema),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  transaction_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      jsonSchemaExamples: ['2021-05-10T14:01:04.650275Z'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['fill', 'partial_fill']).annotate({
      description: 'Valid only for trading activity types. Null for non-trading activities.',
      jsonSchemaExamples: ['fill'],
    }),
  ),
})

export type TradeActivity = Schema.Schema.Type<typeof TradeActivitySchema>

export const ActivitySubTypeSchema = Schema.String.annotate({
  description:
    'Represents a more specific classification to the `activity_type`.\nThis field is optional and may not always be populated, depending on the activity type and the available data.\nEach `activity_type` has a set of valid `activity_sub_type` values.\n\nThis field is a free-form string rather than a closed enum: sub-type codes\noriginate from several upstream clearing, corporate-action, and international-fee\nsystems, and new codes can appear without a corresponding API change. The mapping\nbelow documents the sub-types known at the time of writing; it is not guaranteed\nto be exhaustive.\n\nFull mapping of `activity_type` to `activity_sub_type`:\n\n- **CGD**: Capital Gains Distribution activity sub-types:\n  - **LTCG**: Long-Term Capital Gain\n  - **STCG**: Short-Term Capital Gain\n\n- **DIV**: Dividend activity sub-types:\n  - **CDIV**: Cash Dividend\n  - **ROC**: Return of Capital\n  - **SDIV**: Stock Dividend\n  - **SPD**: Substitute Payment In Lieu Of Dividend\n\n- **FEE**: Fee-related activity sub-types:\n  - **REG**: Regulatory Fee\n  - **TAF**: Trading Activity Fee\n  - **LCT**: Local Currency Trading Fee\n  - **ORF**: Options Regulatory Fee\n  - **OCC**: Options Clearing Corporation Fee\n  - **NRC**: Non-Retail Commission Fee\n  - **NRV**: Non-Retail Venue Fee\n  - **COM**: Commission\n  - **CAT**: Consolidated Audit Trail Fee\n  - **ICF**: Index Contract Fee\n  - **EPI**: Exchange Proprietary Fee\n\n- **INT**: Interest-related activity sub-types:\n  - **MGN**: Margin Interest\n  - **CDT**: Credit Interest\n  - **SWP**: Sweep Interest\n  - **QII**: Qualified Interest\n  - **FI**: Fixed Income Interest (coupon or accrued)\n\n- **MA**: Merger and Acquisition activity sub-types:\n  - **CMA**: Cash Merger\n  - **SMA**: Stock Merger\n  - **SCMA**: Stock & Cash Merger\n\n- **NC**: Name Change activity sub types\n  - **SNC**: Symbol Name Change\n  - **CNC**: CUSIP Name Change\n  - **SCNC**: Symbol & CUSIP Name Change\n\n- **OPCA**: Option Corporate Action activity sub-types:\n  - **DIV.CDIV**: Cash Dividend\n  - **DIV.ROC**: Return of Capital\n  - **DIV.SDIV**: Stock Dividend\n  - **MA.CMA**: Cash Merger\n  - **MA.SMA**: Stock Merger\n  - **MA.SCMA**: Stock & Cash Merger\n  - **NC.CNC**: CUSIP Name Change\n  - **NC.SNC**: Symbol Name Change\n  - **NC.SCNC**: Symbol & CUSIP Name Change\n  - **SPIN**: Spin-off\n  - **SPLIT.FSPLIT**: Forward Stock Split\n  - **SPLIT.RSPLIT**: Reverse Stock Split\n  - **SPLIT.USPLIT**: Unit Split\n\n- **REO**: Reorganization activity sub-types:\n  - **REOS**: Stock only (1 or more stock legs)\n  - **REOC**: Cash only (one cash leg)\n  - **REOSC**: Stock and cash\n\n- **REORG**: Activity sub-types:\n  - **WRM**: Worthless Removal\n\n- **SPLIT**: Stock Split activity sub-types:\n  - **FSPLIT**: Forward Stock Split\n  - **RSPLIT**: Reverse Stock Split\n  - **USPLIT**: Unit Split\n\n- **VOF**: Voluntary Offering activity sub-types:\n  - **VTND**: Tender Offer\n  - **VWRT**: Warrant Exercise\n  - **VRGT**: Rights Offer\n  - **VEXH**: Exchange Offer\n\n- **WH**: Withholding activity sub-types:\n  - **SWH**: State Withholding\n  - **FWH**: Federal Withholding\n  - **SLWH**: Sales Withholding',
})

export type ActivitySubType = Schema.Schema.Type<typeof ActivitySubTypeSchema>

export const NonTradeActivitySchema = Schema.Struct({
  activity_sub_type: Schema.optionalKey(ActivitySubTypeSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      jsonSchemaExamples: ['2021-05-10T14:01:04.650275Z'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency denomination of the activity. USD by default.',
    }),
  ),
  cusip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      jsonSchemaExamples: ['037833100'],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      jsonSchemaExamples: ['2021-05-21'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      jsonSchemaExamples: ['Example description'],
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'ID used to link activities who share a sibling relationship',
      jsonSchemaExamples: ['13d96cf3-1cbe-4632-b2f2-86a9df5a3b9d'],
    }),
  ),
  net_amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      jsonSchemaExamples: ['1234'],
    }),
  ),
  per_share_amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      jsonSchemaExamples: ['0.38921'],
    }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      jsonSchemaExamples: ['0.38921'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['executed', 'correct', 'canceled']).annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      jsonSchemaExamples: ['executed'],
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Valid only for non-trading activity types. Null for trading activities.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  transfer_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The transfer ID of the associated deposit or withdrawal. Populated for `OCT` (On Chain Transactions) activities.',
      jsonSchemaExamples: ['bacddbc5-1a45-4a54-8f6d-c3f2f9d2e2a1'],
    }),
  ),
})

export type NonTradeActivity = Schema.Schema.Type<typeof NonTradeActivitySchema>

export const ActivitySchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'],
    }),
  ),
  activity_type: Schema.optionalKey(ActivityTypeSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['20220208125959696::88b5f678-fef5-447b-af15-f21e367e6d8c'],
    }),
  ),
})
  .check(
    Schema.makeFilter((input) =>
      Schema.is(Schema.Union([TradeActivitySchema, NonTradeActivitySchema]))(input),
    ),
  )
  .annotate({ description: 'Base for activity types' })

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const ActivityEventV2AssetSchema = Schema.Struct({
  cusip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CUSIP. Only present for US assets when permitted by licensing.',
      jsonSchemaExamples: ['037833100'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`.',
      jsonSchemaExamples: ['790f3f26-4e7c-4f46-93f4-0425a28873da'],
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing.',
      jsonSchemaExamples: ['US0378331005'],
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Symbol. For options, the contract symbol.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
}).annotate({
  description:
    'Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced.',
  jsonSchemaExamples: [
    { cusip: '037833100', id: '790f3f26-4e7c-4f46-93f4-0425a28873da', symbol: 'AAPL' },
    { id: '5b4ec3b4-6a1f-4a47-9b8e-2f6c1d0a9e31', isin: 'HK0000069689', symbol: '1299:XHKG' },
  ],
})

export type ActivityEventV2Asset = Schema.Schema.Type<typeof ActivityEventV2AssetSchema>

export const ActivityEventV2CommonFieldsSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Account UUID' }),
  activity_subtype: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sub category for activity type, if any' }),
  ),
  activity_type: Schema.String.annotate({
    description: 'The type of the activity, which can be trade or any of the non trade activities',
  }),
  asset: Schema.optionalKey(ActivityEventV2AssetSchema),
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Timestamp of event' }),
  currency: Schema.String.annotate({ description: 'Currency code in ISO format' }),
  event_id: Schema.String.check(Schema.isULID()).annotate({
    description: 'Lexically sortable, monotonically increasing character string',
  }),
  executed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Execution time for the activity event' }),
  net_amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The net amount of money (positive or negative) associated with the activity',
    }),
  ),
  previous_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively',
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({ description: 'The price of the security involved with the activity' }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The quantity of the security involved with the activity',
    }),
  ),
  ref_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used.',
  }),
  settle_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Date when the activity settled' }),
  status: Schema.String.annotate({ description: 'Status of the activity' }),
  swap_fee_bps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities.',
    }),
  ),
  swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities.',
    }),
  ),
}).annotate({ description: 'Represents the common fields for all Activity V2 Events' })

export type ActivityEventV2CommonFields = Schema.Schema.Type<
  typeof ActivityEventV2CommonFieldsSchema
>

export const ActivityV2DetailTRDSchema = Schema.Struct({
  asset_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Asset ID (For options this represents the option contract ID)',
  }),
  client_order_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Order ID provided by the customer' }),
  ),
  commission: Schema.optionalKey(
    Schema.String.annotate({ description: 'Commission to collect from the account holder' }),
  ),
  cum_qty: Schema.String.annotate({ description: 'Total filled quantity on the order' }),
  cusip: Schema.optionalKey(
    Schema.String.annotate({ description: 'CUSIP of the security involved with the activity' }),
  ),
  execution_type: Schema.Literals(['fill', 'partial_fill', 'trade_correct', 'trade_bust']).annotate(
    { description: 'The execution type' },
  ),
  leaves_qty: Schema.String.annotate({
    description: 'Unfilled quantity on the order, when order is filled value could be 0',
  }),
  order_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Order ID generated by Alpaca',
  }),
  order_status: Schema.String.annotate({
    description: 'Identifies the current status of the order',
  }),
  settlement_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Settlement currency of the order. Omitted when the order has none.',
    }),
  ),
  side: Schema.Literals(['buy', 'sell']).annotate({
    description: 'Represents what side of the transaction an order was on',
  }),
  symbol: Schema.String.annotate({
    description: 'The symbol of the security involved with the activity',
  }),
}).annotate({ description: 'Activity details for a fill or partial_fill event' })

export type ActivityV2DetailTRD = Schema.Schema.Type<typeof ActivityV2DetailTRDSchema>

export const CommonCaActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    ca_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique identifier for this corporate action',
      }),
    ),
    position_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The position_date for this corporate action' }),
    reorg_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reorg identifier, if present in the source corporate action definition',
      }),
    ),
  })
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
})()

export type CommonCaActivityV2 = Schema.Schema.Type<typeof CommonCaActivityV2Schema>

export const DIVSPDActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    cash_payout: Schema.String.annotate({ description: 'Total cash amount paid' }),
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    due_bill_off_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'When due bills stop applying for this event' }),
    ),
    due_bill_on_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'When due bills begin to apply for this event' }),
    ),
    entitled_qty: Schema.String.annotate({
      description: 'Quantity of shares entitled to receive cash in lieu',
    }),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    foreign: Schema.Literals(['true', 'false']).annotate({
      description:
        'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      jsonSchemaExamples: ['false'],
    }),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the security involved with the activity',
      }),
    ),
    payable_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The payable_date for this corporate action' }),
    ),
    rate: Schema.String.annotate({ description: 'Cash payout per share' }),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    special: Schema.Literals(['true', 'false']).annotate({
      description:
        'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
      jsonSchemaExamples: ['false'],
    }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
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
})().annotate({ description: 'Substitute payment in lieu of dividend' })

export type DIVSPDActivityV2 = Schema.Schema.Type<typeof DIVSPDActivityV2Schema>

export const CommonCDIVActivityV2Schema = Schema.Struct({
  cusip: Schema.String.annotate({
    description: 'The CUSIP of the security involved with the activity',
  }),
  due_bill_off_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When due bills stop applying for this event' }),
  ),
  due_bill_on_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When due bills begin to apply for this event' }),
  ),
  ex_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The ex_date for this corporate action' }),
  ),
  foreign: Schema.Literals(['true', 'false']).annotate({
    description:
      'Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    jsonSchemaExamples: ['false'],
  }),
  isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISIN of the security involved with the activity' }),
  ),
  payable_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payable_date for this corporate action' }),
  ),
  rate: Schema.String.annotate({ description: 'Dividend rate per share' }),
  record_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The record_date for this corporate action' }),
  ),
  special: Schema.Literals(['true', 'false']).annotate({
    description:
      'Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean.',
    jsonSchemaExamples: ['false'],
  }),
  symbol: Schema.String.annotate({
    description: 'The symbol of the security involved with the activity',
  }),
})

export type CommonCDIVActivityV2 = Schema.Schema.Type<typeof CommonCDIVActivityV2Schema>

export const CDIVActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonCDIVActivityV2Schema
  const M2 = Schema.Struct({
    cash_payout: Schema.String.annotate({ description: 'Total cash amount paid' }),
    entitled_qty: Schema.String.annotate({
      description: 'Quantity of shares entitled to receive the dividend or return of capital',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({
  description: 'Cash-dividend related details. Used for both Cash Dividend and Return of Capital.',
})

export type CDIVActivityV2 = Schema.Schema.Type<typeof CDIVActivityV2Schema>

export const CommonSDIVActivityV2Schema = Schema.Struct({
  cusip: Schema.String.annotate({
    description: 'The CUSIP of the security involved with the activity',
  }),
  ex_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The ex_date for this corporate action' }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISIN of the security involved with the activity' }),
  ),
  payable_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payable_date for this corporate action' }),
  ),
  rate: Schema.String.annotate({ description: 'Dividend rate per share' }),
  record_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The record_date for this corporate action' }),
  ),
  symbol: Schema.String.annotate({
    description: 'The symbol of the security involved with the activity',
  }),
})

export type CommonSDIVActivityV2 = Schema.Schema.Type<typeof CommonSDIVActivityV2Schema>

export const SDIVActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonSDIVActivityV2Schema
  const M2 = Schema.Struct({
    entitled_qty: Schema.String.annotate({
      description: 'Quantity of shares entitled to receive the dividend',
    }),
    new_qty: Schema.String.annotate({
      description: 'The total number of shares after the dividend',
    }),
    paid_qty: Schema.String.annotate({ description: 'The paid quantity' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'Stock dividend' })

export type SDIVActivityV2 = Schema.Schema.Type<typeof SDIVActivityV2Schema>

export const CGDActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    cash_payout: Schema.String.annotate({ description: 'Cash amount paid for this leg' }),
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    entitled_qty: Schema.String.annotate({
      description: 'Quantity of shares entitled to receive the capital gains distribution',
    }),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the security involved with the activity',
      }),
    ),
    long_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Long-term capital gains distribution rate per share, when applicable',
      }),
    ),
    payable_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The payable_date for this corporate action' }),
    ),
    rate: Schema.String.annotate({
      description: 'Distribution rate per share for this leg (LTCG or STCG)',
    }),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    short_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Short-term capital gains distribution rate per share, when applicable',
      }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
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
})().annotate({
  description:
    "Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate.",
})

export type CGDActivityV2 = Schema.Schema.Type<typeof CGDActivityV2Schema>

export const CommonSplitActivityV2Schema = Schema.Struct({
  new_cusip: Schema.String.annotate({ description: 'CUSIP of the new security after the split' }),
  new_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the new security after the split' }),
  ),
  new_rate: Schema.String.annotate({ description: 'Ratio of new shares received' }),
  old_cusip: Schema.String.annotate({ description: 'CUSIP of the old security before the split' }),
  old_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the old security before the split' }),
  ),
  old_rate: Schema.String.annotate({ description: 'Ratio of old shares exchanged' }),
  payable_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payable_date for this corporate action' }),
  ),
})

export type CommonSplitActivityV2 = Schema.Schema.Type<typeof CommonSplitActivityV2Schema>

export const CommonSplitStockActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonSplitActivityV2Schema
  const M2 = Schema.Struct({
    new_qty: Schema.String.annotate({ description: 'The new quantity after the split' }),
    old_qty: Schema.String.annotate({ description: 'The old quantity before the split' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})()

export type CommonSplitStockActivityV2 = Schema.Schema.Type<typeof CommonSplitStockActivityV2Schema>

export const ForwardSplitActivityV2Schema = (() => {
  const M0 = CommonSplitStockActivityV2Schema
  const M1 = Schema.Struct({
    due_bill_redemption_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'When due bills related to the split are redeemed' }),
    ),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    symbol: Schema.String.annotate({ description: 'The symbol of the security being split' }),
  })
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
})().annotate({ description: 'Forward stock split' })

export type ForwardSplitActivityV2 = Schema.Schema.Type<typeof ForwardSplitActivityV2Schema>

export const ReverseSplitActivityV2Schema = (() => {
  const M0 = CommonSplitStockActivityV2Schema
  const M1 = Schema.Struct({
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    new_symbol: Schema.optionalKey(
      Schema.String.annotate({ description: 'Symbol of the new security after the split' }),
    ),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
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
})().annotate({ description: 'Reverse stock split' })

export type ReverseSplitActivityV2 = Schema.Schema.Type<typeof ReverseSplitActivityV2Schema>

export const UnitSplitActivityV2Schema = (() => {
  const M0 = CommonSplitStockActivityV2Schema
  const M1 = Schema.Struct({
    alternate_cusip: Schema.String.annotate({
      description: 'CUSIP for the alternate security after the split',
    }),
    alternate_isin: Schema.optionalKey(
      Schema.String.annotate({ description: 'ISIN for the alternate security after the split' }),
    ),
    alternate_qty: Schema.String.annotate({ description: 'Quantity of alternate shares received' }),
    alternate_rate: Schema.String.annotate({ description: 'Ratio of alternate shares received' }),
    alternate_symbol: Schema.String.annotate({
      description: 'Symbol for the alternate security after the split',
    }),
    effective_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When the unit split becomes effective' }),
    new_symbol: Schema.String.annotate({
      description: 'Symbol of the new security after the split',
    }),
    old_symbol: Schema.String.annotate({
      description: 'Symbol of the old security before the split',
    }),
  })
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
})().annotate({ description: 'Unit split' })

export type UnitSplitActivityV2 = Schema.Schema.Type<typeof UnitSplitActivityV2Schema>

export const CommonSpinoffActivityV2Schema = Schema.Struct({
  due_bill_redemption_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When due bills related to the spinoff are redeemed' }),
  ),
  ex_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The ex_date for this corporate action' }),
  ),
  new_cusip: Schema.String.annotate({ description: 'CUSIP of the new security' }),
  new_isin: Schema.optionalKey(Schema.String.annotate({ description: 'ISIN of the new security' })),
  new_price: Schema.String.annotate({
    description: 'Market price of new shares after the spinoff',
  }),
  new_rate: Schema.String.annotate({ description: 'Ratio of new shares received' }),
  new_symbol: Schema.String.annotate({ description: 'Symbol of the new security' }),
  payable_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payable_date for this corporate action' }),
  ),
  record_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The record_date for this corporate action' }),
  ),
  source_cusip: Schema.String.annotate({ description: 'CUSIP of the parent security' }),
  source_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the parent security' }),
  ),
  source_price: Schema.String.annotate({
    description: 'Market price of parent shares before the spinoff',
  }),
  source_rate: Schema.String.annotate({ description: 'Ratio of parent shares' }),
  source_symbol: Schema.String.annotate({ description: 'Symbol of the parent security' }),
})

export type CommonSpinoffActivityV2 = Schema.Schema.Type<typeof CommonSpinoffActivityV2Schema>

export const SpinoffActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonSpinoffActivityV2Schema
  const M2 = Schema.Struct({
    new_qty: Schema.String.annotate({ description: 'The new quantity' }),
    source_qty: Schema.String.annotate({ description: 'The source quantity' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'Spinoff' })

export type SpinoffActivityV2 = Schema.Schema.Type<typeof SpinoffActivityV2Schema>

export const CommonMAActivityV2Schema = Schema.Struct({
  acquiree_cusip: Schema.String.annotate({ description: 'CUSIP of the acquiree' }),
  acquiree_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the acquiree' }),
  ),
  acquiree_rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rate of the acquiree' }),
  ),
  acquiree_symbol: Schema.String.annotate({ description: 'Symbol of the acquiree' }),
  acquirer_cusip: Schema.optionalKey(
    Schema.String.annotate({ description: 'CUSIP of the acquirer' }),
  ),
  acquirer_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the acquirer' }),
  ),
  acquirer_rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rate of the acquirer' }),
  ),
  acquirer_symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of the acquirer' }),
  ),
  effective_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'When the merger/acquisition becomes effective' }),
  payable_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The payable date' }),
})

export type CommonMAActivityV2 = Schema.Schema.Type<typeof CommonMAActivityV2Schema>

export const MAActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonMAActivityV2Schema
  const M2 = Schema.Struct({
    acquiree_qty: Schema.String.annotate({ description: 'Quantity of the acquiree' }),
    acquirer_qty: Schema.optionalKey(
      Schema.String.annotate({ description: 'Quantity of the acquirer' }),
    ),
    cash_payout: Schema.optionalKey(Schema.String.annotate({ description: 'The cash payout' })),
    cash_rate: Schema.optionalKey(Schema.String.annotate({ description: 'The cash rate' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'Merger and acquisition' })

export type MAActivityV2 = Schema.Schema.Type<typeof MAActivityV2Schema>

export const CommonNCActivityV2Schema = Schema.Struct({
  new_cusip: Schema.String.annotate({ description: 'New CUSIP for the name change' }),
  new_symbol: Schema.String.annotate({ description: 'New symbol for the name change' }),
  old_cusip: Schema.String.annotate({ description: 'Old CUSIP for the name change' }),
  old_symbol: Schema.String.annotate({ description: 'Old symbol for the name change' }),
})

export type CommonNCActivityV2 = Schema.Schema.Type<typeof CommonNCActivityV2Schema>

export const NCActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonNCActivityV2Schema
  const M2 = Schema.Struct({
    position_qty: Schema.String.annotate({ description: 'The position quantity' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'Name change' })

export type NCActivityV2 = Schema.Schema.Type<typeof NCActivityV2Schema>

export const FixedIncomeRedemptionActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    ca_id: Schema.String.annotate({
      description: 'The unique identifier for this corporate action',
    }),
    cash_payout: Schema.String.annotate({ description: 'The cash payout' }),
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    payment_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The payment date' }),
    qty: Schema.String.annotate({ description: 'Quantity for the redemption' }),
  })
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
})().annotate({ description: 'Redemption' })

export type FixedIncomeRedemptionActivityV2 = Schema.Schema.Type<
  typeof FixedIncomeRedemptionActivityV2Schema
>

export const FixedIncomeInterestTypeSchema = Schema.Literals(['coupon', 'accrued']).annotate({
  description: 'Distinguishes coupon payments from accrued interest on INT/FI activities.',
  jsonSchemaExamples: ['accrued'],
})

export type FixedIncomeInterestType = Schema.Schema.Type<typeof FixedIncomeInterestTypeSchema>

export const CommonFixedIncomeInterestActivityV2Schema = Schema.Struct({
  accrued_interest_rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Accrued interest rate (present for accrued-interest-on-call variants)',
    }),
  ),
  cash_payout: Schema.String.annotate({
    description: 'The cash payout for this interest activity',
  }),
  cusip: Schema.String.annotate({
    description: 'The CUSIP of the security involved with the activity',
  }),
  entitled_qty: Schema.String.annotate({
    description: 'The entitled quantity (principal / face amount)',
    jsonSchemaExamples: ['1000'],
  }),
  interest_type: FixedIncomeInterestTypeSchema,
  isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ISIN of the security involved with the activity' }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The order that generated this accrued interest. Present for trade-accrued INT/FI.',
      jsonSchemaExamples: ['257bf308-a6b7-4777-8cf6-00dc441dc4d3'],
    }),
  ),
  parent_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available.',
      jsonSchemaExamples: ['46aecae1-4629-4bcf-b441-0d8c847a1787'],
    }),
  ),
  payment_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The payment date' }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Call price used for accrued-interest-on-call variants',
    }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Coupon rate amount (present for regular coupon payments)',
    }),
  ),
  record_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The record date' }),
  ),
}).annotate({
  description:
    'Fixed income interest fields (INT/FI). Variants from the same activity type:\n\n- Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`.\n- Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`.\n- Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available.',
})

export type CommonFixedIncomeInterestActivityV2 = Schema.Schema.Type<
  typeof CommonFixedIncomeInterestActivityV2Schema
>

export const FixedIncomeInterestActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonFixedIncomeInterestActivityV2Schema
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
})().annotate({ description: 'Fixed income interest (INT/FI)' })

export type FixedIncomeInterestActivityV2 = Schema.Schema.Type<
  typeof FixedIncomeInterestActivityV2Schema
>

export const CommonREOActivityV2Schema = Schema.Struct({
  cash_payout: Schema.optionalKey(Schema.String.annotate({ description: 'Cash payout amount' })),
  cash_rate: Schema.optionalKey(Schema.String.annotate({ description: 'Cash rate per share' })),
  cusip: Schema.optionalKey(
    Schema.String.annotate({ description: 'CUSIP received on this stock leg' }),
  ),
  effective_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Effective date of the reorganization' }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN received on this stock leg' }),
  ),
  new_rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'New ratio for this stock leg' }),
  ),
  payable_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Payable date of the reorganization' }),
  qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Quantity received on this stock leg' }),
  ),
  removed_qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Positive quantity removed from the source position' }),
  ),
  source_cusip: Schema.String.annotate({ description: 'CUSIP of the source security' }),
  source_isin: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISIN of the source security' }),
  ),
  source_qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source position quantity' }),
  ),
  source_rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source ratio for this stock leg' }),
  ),
  source_symbol: Schema.String.annotate({
    description: 'Symbol of the source security',
    jsonSchemaExamples: ['CEPT'],
  }),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Symbol received on this stock leg',
      jsonSchemaExamples: ['SECZ'],
    }),
  ),
}).annotate({
  description:
    'Reorganization (REO) activity sub-types:\n- **REOS**: Stock only (1 or more stock legs)\n- **REOC**: Cash only (one cash leg)\n- **REOSC**: Stock and cash',
})

export type CommonREOActivityV2 = Schema.Schema.Type<typeof CommonREOActivityV2Schema>

export const REOActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = CommonREOActivityV2Schema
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
})().annotate({ description: 'Reorganization (REO)' })

export type REOActivityV2 = Schema.Schema.Type<typeof REOActivityV2Schema>

export const RightsDistributionActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    expiration_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'The expiration date for the rights distribution' }),
    ),
    new_cusip: Schema.String.annotate({ description: 'The new CUSIP' }),
    new_qty: Schema.String.annotate({ description: 'The new quantity' }),
    new_symbol: Schema.String.annotate({ description: 'The new symbol' }),
    payable_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The payable_date for this corporate action' }),
    ),
    rate: Schema.String.annotate({ description: 'The rate for the rights distribution' }),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    source_cusip: Schema.String.annotate({ description: 'The source CUSIP' }),
    source_qty: Schema.String.annotate({ description: 'The source quantity' }),
    source_symbol: Schema.String.annotate({ description: 'The source symbol' }),
  })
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
})().annotate({ description: 'Rights distribution' })

export type RightsDistributionActivityV2 = Schema.Schema.Type<
  typeof RightsDistributionActivityV2Schema
>

export const CommonVOFSubtypeActivityV2Schema = Schema.Struct({
  new_cusip: Schema.optionalKey(
    Schema.String.annotate({ description: 'CUSIP of the new security' }),
  ),
  new_symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of the new security' }),
  ),
  source_cusip: Schema.String.annotate({ description: 'CUSIP of the parent security' }),
  source_symbol: Schema.String.annotate({ description: 'Symbol of the parent security' }),
})

export type CommonVOFSubtypeActivityV2 = Schema.Schema.Type<typeof CommonVOFSubtypeActivityV2Schema>

export const RightsSubscriptionElectionActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonVOFSubtypeActivityV2Schema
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
})()

export type RightsSubscriptionElectionActivityV2 = Schema.Schema.Type<
  typeof RightsSubscriptionElectionActivityV2Schema
>

export const TenderOfferActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonVOFSubtypeActivityV2Schema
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
})()

export type TenderOfferActivityV2 = Schema.Schema.Type<typeof TenderOfferActivityV2Schema>

export const ExchangeOfferActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonVOFSubtypeActivityV2Schema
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
})()

export type ExchangeOfferActivityV2 = Schema.Schema.Type<typeof ExchangeOfferActivityV2Schema>

export const WarrantExerciseElectionActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = CommonVOFSubtypeActivityV2Schema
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
})()

export type WarrantExerciseElectionActivityV2 = Schema.Schema.Type<
  typeof WarrantExerciseElectionActivityV2Schema
>

export const WRMActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the security involved with the activity',
      }),
    ),
    removed_qty: Schema.String.annotate({ description: 'The removed quantity' }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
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
})().annotate({ description: 'Worthless Removal' })

export type WRMActivityV2 = Schema.Schema.Type<typeof WRMActivityV2Schema>

export const CommonOPCAActivityV2Schema = (() => {
  const M0 = CommonCaActivityV2Schema
  const M1 = Schema.Struct({
    new_contract_symbol: Schema.String.annotate({ description: 'The new contract symbol' }),
    new_qty: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      }),
    ),
    old_contract_symbol: Schema.String.annotate({ description: 'The old contract symbol' }),
    old_qty: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "used when the old contract's quantity is not equal to the new contract's quantity. Mutually exclusive with 'qty'.",
      }),
    ),
    qty: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "used when the old contract's quantity is equal to the new contract's quantity. Mutually exclusive with 'old_qty' and 'new_qty'",
      }),
    ),
  })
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
})()

export type CommonOPCAActivityV2 = Schema.Schema.Type<typeof CommonOPCAActivityV2Schema>

export const OpcaCDIVActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonCDIVActivityV2Schema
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
})().annotate({ description: 'Options corporate action of cash dividend or return of capital' })

export type OpcaCDIVActivityV2 = Schema.Schema.Type<typeof OpcaCDIVActivityV2Schema>

export const OpcaSDIVActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSDIVActivityV2Schema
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
})().annotate({ description: 'Options corporate action of stock dividend' })

export type OpcaSDIVActivityV2 = Schema.Schema.Type<typeof OpcaSDIVActivityV2Schema>

export const OpcaMAActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonMAActivityV2Schema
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
})().annotate({ description: 'Options corporate action of Mergers & Acquisitions' })

export type OpcaMAActivityV2 = Schema.Schema.Type<typeof OpcaMAActivityV2Schema>

export const OpcaNCActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonNCActivityV2Schema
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
})().annotate({ description: 'Options corporate action of name changes' })

export type OpcaNCActivityV2 = Schema.Schema.Type<typeof OpcaNCActivityV2Schema>

export const OpcaSPINActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSpinoffActivityV2Schema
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
})().annotate({ description: 'Options corporate action of spin-offs' })

export type OpcaSPINActivityV2 = Schema.Schema.Type<typeof OpcaSPINActivityV2Schema>

export const OpcaFSPLITActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSplitActivityV2Schema
  const M2 = Schema.Struct({
    due_bill_redemption_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'When due bills related to the split are redeemed' }),
    ),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'Options corporate action of forward-splits' })

export type OpcaFSPLITActivityV2 = Schema.Schema.Type<typeof OpcaFSPLITActivityV2Schema>

export const OpcaRSPLITActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSplitActivityV2Schema
  const M2 = Schema.Struct({
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for this corporate action' }),
    ),
    new_symbol: Schema.optionalKey(
      Schema.String.annotate({ description: 'Symbol of the new security after the split' }),
    ),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for this corporate action' }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'Options corporate action of reverse-splits' })

export type OpcaRSPLITActivityV2 = Schema.Schema.Type<typeof OpcaRSPLITActivityV2Schema>

export const OpcaUSPLITActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = CommonSplitActivityV2Schema
  const M2 = Schema.Struct({
    alternate_cusip: Schema.String.annotate({
      description: 'CUSIP for the alternate security after the split',
    }),
    alternate_rate: Schema.String.annotate({ description: 'Ratio of alternate shares received' }),
    alternate_symbol: Schema.String.annotate({
      description: 'Symbol for the alternate security after the split',
    }),
    effective_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'When the unit split becomes effective' }),
    new_symbol: Schema.String.annotate({
      description: 'Symbol of the new security after the unit split',
    }),
    old_symbol: Schema.String.annotate({
      description: 'The old symbol of the security involved with the activity',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'Options corporate action of unit-splits' })

export type OpcaUSPLITActivityV2 = Schema.Schema.Type<typeof OpcaUSPLITActivityV2Schema>

export const OpcaCGDActivityV2Schema = (() => {
  const M0 = CommonOPCAActivityV2Schema
  const M1 = Schema.Struct({
    cusip: Schema.String.annotate({ description: 'The CUSIP of the underlying security' }),
    ex_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The ex_date for the underlying capital gains distribution' }),
    ),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the underlying security, when applicable',
      }),
    ),
    long_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Long-term capital gains distribution rate per share, when applicable',
      }),
    ),
    payable_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The payable_date for the underlying capital gains distribution' }),
    ),
    rate: Schema.String.annotate({
      description:
        'Combined per-share capital-gains rate (LTCG + STCG). By default this is the strike reduction applied to the option contract; the adjusted strike is reflected in `new_contract_symbol`.',
    }),
    record_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The record_date for the underlying capital gains distribution' }),
    ),
    short_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Short-term capital gains distribution rate per share, when applicable',
      }),
    ),
    symbol: Schema.String.annotate({ description: 'The symbol of the underlying security' }),
  })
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
})().annotate({
  description:
    'Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present.',
})

export type OpcaCGDActivityV2 = Schema.Schema.Type<typeof OpcaCGDActivityV2Schema>

export const CommonOptionsActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      contract_symbol: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The contract symbol of the security involved with the activity',
        }),
      ),
      cusip: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The CUSIP of the security involved with the activity',
        }),
      ),
      symbol: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The symbol of the security involved with the activity',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(Schema.makeFilter((input) => ['group_id'].every((key) => key in input)))
    .annotate({ description: 'Shared fields for option-related non-trade activity records.' })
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
})()

export type CommonOptionsActivityV2 = Schema.Schema.Type<typeof CommonOptionsActivityV2Schema>

export const OPASNActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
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
})().annotate({ description: 'Option assignment' })

export type OPASNActivityV2 = Schema.Schema.Type<typeof OPASNActivityV2Schema>

export const OPEXCActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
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
})().annotate({ description: 'Option exercise' })

export type OPEXCActivityV2 = Schema.Schema.Type<typeof OPEXCActivityV2Schema>

export const OPEXPActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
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
})().annotate({ description: 'Option expiry' })

export type OPEXPActivityV2 = Schema.Schema.Type<typeof OPEXPActivityV2Schema>

export const OPTRDActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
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
})().annotate({ description: 'Trading activity that is paired with the assignment/exercise' })

export type OPTRDActivityV2 = Schema.Schema.Type<typeof OPTRDActivityV2Schema>

export const OPCSHActivityV2Schema = (() => {
  const M0 = CommonOptionsActivityV2Schema
  const M1 = Schema.Struct({})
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
})().annotate({ description: 'Option cash deliverable for non-standard contracts' })

export type OPCSHActivityV2 = Schema.Schema.Type<typeof OPCSHActivityV2Schema>

export const FOPTActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    contra: Schema.String.annotate({ description: 'Contra for the transfer' }),
    external_id: Schema.String.annotate({ description: 'External ID of the transfer' }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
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
})().annotate({ description: 'Free-of-payment (FOP) transfers' })

export type FOPTActivityV2 = Schema.Schema.Type<typeof FOPTActivityV2Schema>

export const DIVNRAActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    parent_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ref_id of the parent dividend',
    }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
    tax_country: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Tax country used as the primary jurisdiction when determining withholding treatment for the dividend. Other factors may affect the final withholding rate.\nThe value is an [ISO 3166-1 alpha-3](https://www.iso.org/iso-3166-country-codes.html) country code.\n',
        jsonSchemaExamples: ['THA'],
      }),
    ),
    tax_rate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The tax withholding rate applied to the dividend, represented as a value between 0 and 1',
        jsonSchemaExamples: ['0.15'],
      }),
    ),
  })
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
})().annotate({ description: 'Dividend withholding for non resident aliens' })

export type DIVNRAActivityV2 = Schema.Schema.Type<typeof DIVNRAActivityV2Schema>

export const DIVWHActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    cusip: Schema.String.annotate({
      description: 'The CUSIP of the security involved with the activity',
    }),
    isin: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ISIN of the security involved with the activity',
      }),
    ),
    parent_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ref_id of the parent dividend',
    }),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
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
})().annotate({
  description: 'Dividend tax withholding (e.g. foreign withholding on global securities)',
})

export type DIVWHActivityV2 = Schema.Schema.Type<typeof DIVWHActivityV2Schema>

export const CommonJournalActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    journal_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: "The journal's ID" }),
    ),
  })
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
})().annotate({ description: 'Shared fields for journal non-trade activity records.' })

export type CommonJournalActivityV2 = Schema.Schema.Type<typeof CommonJournalActivityV2Schema>

export const JNLSActivityV2Schema = (() => {
  const M0 = CommonJournalActivityV2Schema
  const M1 = Schema.Struct({
    issuer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Issuer of the tokenized asset, on tokenization mint and redeem journals (`activity_subtype` `ITNJ`). Same value as `issuer` on the related tokenization request. Omitted for other journals and for journals booked before this field was added.',
        jsonSchemaExamples: ['xstocks'],
      }),
    ),
    symbol: Schema.String.annotate({
      description: 'The symbol of the security involved with the activity',
    }),
  })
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
})().annotate({ description: 'Journal entry (stock)' })

export type JNLSActivityV2 = Schema.Schema.Type<typeof JNLSActivityV2Schema>

export const JNLCActivityV2Schema = (() => {
  const M0 = CommonJournalActivityV2Schema
  const M1 = Schema.Struct({})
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
})().annotate({ description: 'Journal entry (cash)' })

export type JNLCActivityV2 = Schema.Schema.Type<typeof JNLCActivityV2Schema>

export const CSWActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    bank_transaction_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: "The bank transaction's ID" }),
    ),
  })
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
})().annotate({ description: 'Cash withdrawal' })

export type CSWActivityV2 = Schema.Schema.Type<typeof CSWActivityV2Schema>

export const FEEActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    execution_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Execution ID. Present only for activity subtype FOT, and only when the fee has one.',
      }),
    ),
    order_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Order ID. Present only for activity subtype FOT, and only when the fee has one.',
      }),
    ),
    parent_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          "The parent transaction's ID. Present for fees with a one-to-one relationship to a parent trade (e.g. COM). Omitted for volume-based or bulk fees charged across multiple trades for a period (e.g. REG, TAF, CAT, ORF, NRV, NRC, BSWP) and for LOC fees that are not linked to a parent transaction.",
      }),
    ),
    swap_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Exchange rate on the fee. Sent when the fee has a non-zero rate.',
      }),
    ),
  })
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
})().annotate({ description: 'Fee' })

export type FEEActivityV2 = Schema.Schema.Type<typeof FEEActivityV2Schema>

export const MEMActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    transfer_id: Schema.String.check(Schema.isUUID()).annotate({
      description: "The transfer's ID",
    }),
  })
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
})().annotate({ description: 'Instant funding memopost' })

export type MEMActivityV2 = Schema.Schema.Type<typeof MEMActivityV2Schema>

export const OCTActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    symbol: Schema.String.annotate({
      description: 'The symbol of the asset involved with the on chain transaction',
    }),
    transfer_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The transfer ID of the associated deposit or withdrawal',
    }),
  })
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
})().annotate({ description: 'On chain transaction (blockchain deposit/withdrawal)' })

export type OCTActivityV2 = Schema.Schema.Type<typeof OCTActivityV2Schema>

export const FXTRDActivityV2Schema = (() => {
  const M0 = CommonNTAActivityV2Schema
  const M1 = Schema.Struct({
    order_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Order ID of the conversion, when the activity has one.',
      }),
    ),
    swap_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Exchange rate of the conversion. Sent when the activity has a non-zero rate.',
      }),
    ),
  })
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
})().annotate({ description: 'Currency conversion.' })

export type FXTRDActivityV2 = Schema.Schema.Type<typeof FXTRDActivityV2Schema>

export const ActivityV2DetailNTASchema = Schema.Union([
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

export type ActivityV2DetailNTA = Schema.Schema.Type<typeof ActivityV2DetailNTASchema>

export const ActivityEventV2Schema = (() => {
  const M0 = ActivityEventV2CommonFieldsSchema
  const M1 = Schema.Struct({
    details: Schema.Union([ActivityV2DetailTRDSchema, ActivityV2DetailNTASchema]),
  })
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
})().annotate({ description: 'Represents an account activity, sent over the Event Streaming API.' })

export type ActivityEventV2 = Schema.Schema.Type<typeof ActivityEventV2Schema>

export const ActivityTypeFilterSchema = Schema.Literals([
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
]).annotate({
  description:
    'Activity type used to filter results. These are the values the backend accepts.\n\n`TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.\n\n`SWP` is accepted and then omitted from public results.\n\n- **TRANS**\n  Cash transactions (`CSD`, `CSR`, and `CSW`). Filter value only; not returned as an activity type.\n- **MISC**\n  A fixed group of less common activity types, such as `ACATC`, `INT`, and `JNLC`. `FEE`, `CFEE`, `DIV`, `SPLIT`, `SPIN`, `OPCA`, `VOF`, `WH`, `OCT`, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type.',
})

export type ActivityTypeFilter = Schema.Schema.Type<typeof ActivityTypeFilterSchema>

export const AdminActionBelongsToKindSchema = Schema.Literals(['account', 'owner', 'correspondent'])

export type AdminActionBelongsToKind = Schema.Schema.Type<typeof AdminActionBelongsToKindSchema>

export const AdminActionBelongsToSchema = Schema.Struct({
  id_reference: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(AdminActionBelongsToKindSchema),
}).annotate({ description: 'Represents structure of an Identifier for all AdminAction type' })

export type AdminActionBelongsTo = Schema.Schema.Type<typeof AdminActionBelongsToSchema>

export const AdminActionCategorySchema = Schema.Literals([
  'accounts',
  'order',
  'other',
  'acats',
]).annotate({ description: 'Category of the Admin Action' })

export type AdminActionCategory = Schema.Schema.Type<typeof AdminActionCategorySchema>

export const AdminActionCreatedByKindSchema = Schema.Literals(['admin', 'service'])

export type AdminActionCreatedByKind = Schema.Schema.Type<typeof AdminActionCreatedByKindSchema>

export const AdminActionCreatedBySchema = Schema.Struct({
  id_reference: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(AdminActionCreatedByKindSchema),
}).annotate({
  description: "Represents structure of an Creator's Identifier for all AdminAction type\n",
})

export type AdminActionCreatedBy = Schema.Schema.Type<typeof AdminActionCreatedBySchema>

export const AdminActionTypeSchema = Schema.Literals([
  'liquidation_admin_event',
  'legacy_note_admin_event',
  'note_admin_event',
  'transaction_cancel_admin_event',
  'acats_status_admin_event',
]).annotate({ description: 'Type of the Admin Action' })

export type AdminActionType = Schema.Schema.Type<typeof AdminActionTypeSchema>

export const AdminActionVisibilitySchema = Schema.Literals([
  'internal',
  'external',
  'correspondent_only',
]).annotate({ description: 'Visibility of the Admin Action' })

export type AdminActionVisibility = Schema.Schema.Type<typeof AdminActionVisibilitySchema>

export const AdminActionEventGeneralSchema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of event' }),
  belongs_to: Schema.optionalKey(
    AdminActionBelongsToSchema.annotate({
      description:
        '**Deprecation notice:**\nNever sent by the stream. Use belongs_to_kind and belongs_to_id_reference instead.\n\nSince: 2026-09-30\nSunset: 2027-01-13',
      jsonSchemaDeprecated: true,
    }),
  ),
  belongs_to_id_reference: Schema.String.annotate({
    description: 'The ID of the entity that this event belongs to',
  }),
  belongs_to_kind: AdminActionBelongsToKindSchema,
  category: AdminActionCategorySchema,
  correspondent: Schema.String.annotate({ description: 'Related correspondent' }),
  created_by: Schema.optionalKey(
    AdminActionCreatedBySchema.annotate({
      description:
        '**Deprecation notice:**\nNever sent by the stream. Use created_by_kind and created_by_id_reference instead.\n\nSince: 2026-09-30\nSunset: 2027-01-13',
      jsonSchemaDeprecated: true,
    }),
  ),
  created_by_id_reference: Schema.String.annotate({
    description: 'The ID of the entity that created this event',
  }),
  created_by_kind: AdminActionCreatedByKindSchema,
  event_id: Schema.String.check(Schema.isULID()).annotate({
    description: 'Lexically sortable, monotonically increasing character array',
  }),
  note: Schema.String.annotate({ description: 'Free text form description of the admin action' }),
  replaces_event_id: Schema.optionalKey(
    Schema.String.check(Schema.isULID()).annotate({
      description: 'Id of the replaced event (optional)',
    }),
  ),
  type: AdminActionTypeSchema,
  visibility: AdminActionVisibilitySchema,
}).annotate({ description: 'Represents general fields for all AdminAction type' })

export type AdminActionEventGeneral = Schema.Schema.Type<typeof AdminActionEventGeneralSchema>

export const AdminActionAcatsTransferDirectionSchema = Schema.Literals([
  'INCOMING',
  'OUTGOING',
  'UNSPECIFIED',
]).annotate({
  description:
    'Direction of the ACATS transfer. `UNSPECIFIED` is sent when the direction is not known; use the ACATS endpoints to get the transfer direction.',
})

export type AdminActionAcatsTransferDirection = Schema.Schema.Type<
  typeof AdminActionAcatsTransferDirectionSchema
>

export const AdminActionAcatsTransferTypeSchema = Schema.Literals([
  'FULL',
  'PARTIAL',
  'RCR',
  'UNSPECIFIED',
]).annotate({
  description:
    'Type of the ACATS transfer. Note this is a simplified classification and differs from the DTCC transfer type code (`FUL`, `PTR`, ...) returned as `transfer_type` by the ACATS endpoints. `UNSPECIFIED` is sent when the type is not known or does not map to one of the other values; use the ACATS endpoints to get the DTCC transfer type.',
})

export type AdminActionAcatsTransferType = Schema.Schema.Type<
  typeof AdminActionAcatsTransferTypeSchema
>

export const AdminActionAcatsStatusDetailsSchema = Schema.Struct({
  broker_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the contra broker. Omitted if not available.' }),
  ),
  broker_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DTCC participant number of the contra broker. Omitted if not available.',
    }),
  ),
  dtcc_reject_reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Rejection reason, as returned by DTCC. Omitted if the transfer has not been rejected by DTCC. Uses the same values as `rejection_details.rejection_reason` on the ACATS transfer; DTCC system rejections may carry additional DTCC system reject reason codes, so treat unknown values as a generic rejection. May already be present on an `IN_PROGRESS` event, before the transfer is marked `REJECTED`.',
      jsonSchemaExamples: ['ACCOUNT_TITLE_MISMATCH'],
    }),
  ),
  dtcc_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Transfer status as tracked by DTCC. Omitted until DTCC reports a status for the transfer. Usually one of the values of `status.dtcc_status` on the ACATS transfer; other values may appear, for example in sandbox, so treat unknown values as an intermediate status.',
      jsonSchemaExamples: ['REVIEW'],
    }),
  ),
  rejection_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human readable message regarding the reason for the rejection. Omitted if not available.',
    }),
  ),
  transfer_direction: AdminActionAcatsTransferDirectionSchema,
  transfer_status: Schema.String.annotate({
    description:
      'Transfer status as tracked by Alpaca. Usually one of `PENDING`, `IN_PROGRESS`, `REJECTED` or `SETTLED`, matching `status.transfer_status` on the ACATS transfer. Other values may appear in some cases, so treat unknown values as still in progress and use the ACATS endpoints for the current state.',
    jsonSchemaExamples: ['IN_PROGRESS'],
  }),
  transfer_type: AdminActionAcatsTransferTypeSchema,
}).annotate({ description: 'Status details of the ACATS transfer at the time of the event.' })

export type AdminActionAcatsStatusDetails = Schema.Schema.Type<
  typeof AdminActionAcatsStatusDetailsSchema
>

export const AdminActionAcatsStatusSchema = (() => {
  const M0 = AdminActionEventGeneralSchema
  const M1 = Schema.Struct({
    context: Schema.Struct({
      acats_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the ACATS transfer',
      }),
      status_details: AdminActionAcatsStatusDetailsSchema,
      transfer_identifier: Schema.String.annotate({
        description:
          'The ACATS control number (identifier) from the DTCC system. Empty until the transfer has been submitted to and acknowledged by DTCC, for example while the transfer is `PENDING`.',
      }),
    }).annotate({ description: 'Variable schema type which depends on the type' }),
    type: Schema.optionalKey(
      Schema.Literal('acats_status_admin_event').annotate({
        description: 'ACATS status discriminator value.',
      }),
    ),
  })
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
})().annotate({
  description:
    'Represents structure of an AcatsStatus type AdminAction.\n\nSent for ACATS transfers on accounts of correspondents with ACATS API access, whenever the transfer changes state: when the transfer is created (`PENDING`), when it is approved and submitted to DTCC (`IN_PROGRESS`), on each subsequent DTCC status change, and when it is `REJECTED` or `SETTLED`. Sent for both incoming and outgoing transfers, including transfers not initiated through the ACATS API.\n\nThe same status may be delivered more than once for a transfer. Use `context.acats_id` to correlate events with the transfer returned by the ACATS endpoints.\n',
  jsonSchemaExamples: [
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

export type AdminActionAcatsStatus = Schema.Schema.Type<typeof AdminActionAcatsStatusSchema>

export const AdminActionLegacyNoteSchema = (() => {
  const M0 = AdminActionEventGeneralSchema
  const M1 = Schema.Struct({
    context: Schema.Struct({}).annotate({
      description: 'Variable schema type which depends on the type',
    }),
    type: Schema.optionalKey(
      Schema.Literals(['note_admin_event', 'legacy_note_admin_event']).annotate({
        description:
          'Admin note discriminator value. Sent as `note_admin_event`; `legacy_note_admin_event` is accepted for older events.',
      }),
    ),
  })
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
})().annotate({
  description: 'Represents structure of a LegacyNote type AdminAction',
  jsonSchemaExamples: [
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

export type AdminActionLegacyNote = Schema.Schema.Type<typeof AdminActionLegacyNoteSchema>

export const AdminActionLiquidationSchema = (() => {
  const M0 = AdminActionEventGeneralSchema
  const M1 = Schema.Struct({
    context: Schema.Struct({
      available_qty: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.String),
      reason: Schema.optionalKey(Schema.String),
      requested_qty: Schema.optionalKey(Schema.String),
      symbol: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Variable schema type which depends on the type' }),
    type: Schema.optionalKey(
      Schema.Literal('liquidation_admin_event').annotate({
        description: 'Liquidation discriminator value.',
      }),
    ),
  })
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
})().annotate({
  description: 'Represents structure of a Liquidation type AdminAction',
  jsonSchemaExamples: [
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

export type AdminActionLiquidation = Schema.Schema.Type<typeof AdminActionLiquidationSchema>

export const AdminActionTransactionCancelSchema = (() => {
  const M0 = AdminActionEventGeneralSchema
  const M1 = Schema.Struct({
    context: Schema.Struct({
      entry_type: Schema.optionalKey(Schema.String),
      external_id: Schema.optionalKey(Schema.String),
      transaction_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }).annotate({ description: 'Variable schema type which depends on the type' }),
    type: Schema.optionalKey(
      Schema.Literal('transaction_cancel_admin_event').annotate({
        description: 'Transaction cancel discriminator value.',
      }),
    ),
  })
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
})().annotate({
  description: 'Represents structure of a TransactionCancel type AdminAction',
  jsonSchemaExamples: [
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

export type AdminActionTransactionCancel = Schema.Schema.Type<
  typeof AdminActionTransactionCancelSchema
>

export const AdminConfigurationsSchema = Schema.Struct({
  acct_daily_transfer_limit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Override the correspondent level daily transfer limits',
    }),
  ),
  allow_instant_ach: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the account is allowed to perform instant ACH',
    }),
  ),
  disable_algodash_access: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, the account is allowed to access algo dash' }),
  ),
  disable_api_key: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "If true, the account's API key will be disabled" }),
  ),
  disable_crypto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the account is not allowed to trade cryptos',
    }),
  ),
  disable_day_trading: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the account is not allowed to day trade (e.g. buy and sell the same security on the same day)',
    }),
  ),
  disable_fractional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the account cannot create orders for fractional share positions',
    }),
  ),
  disable_shorting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true the account is not allowed to create short position orders',
    }),
  ),
  incoming_transfers_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, incoming transfers to this account are rejected',
    }),
  ),
  max_margin_multiplier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The max margin multiplier set by admin for this account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
    }),
  ),
  max_options_trading_level: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description:
        'The max options trading level set by admin for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
    }),
  ),
  outgoing_transfers_blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, outgoing transfers from this account are rejected',
    }),
  ),
  restrict_to_liquidation_reasons: Schema.optionalKey(RestrictToLiquidationReasonsSchema),
}).annotate({
  description:
    'These configurations show account properties that are overridden either by Alpaca Broker Operations or an automated process.\n\nThese values cannot be modified by the Broker Partners.\n\nThis schema represents the current, effective value of each configuration (e.g. as returned by the get trading account endpoint). For the shape of the payloads broadcast by the **events** streaming API when these values change, see [AdminConfigurationsEvent](#/components/schemas/AdminConfigurationsEvent).',
})

export type AdminConfigurations = Schema.Schema.Type<typeof AdminConfigurationsSchema>

export const AdvancedInstructionsSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literal('DMA').annotate({
      description:
        'The advanced routing algorithm to use for the order. Only `DMA` (Direct Market Access) is supported.',
      jsonSchemaExamples: ['DMA'],
    }),
  ),
  destination: Schema.optionalKey(
    Schema.Literals(['IEX', 'MEMX']).annotate({
      description: 'Target exchange for order execution. Required when `algorithm` is `DMA`.',
      jsonSchemaExamples: ['IEX'],
    }),
  ),
  display_qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum shares displayed on the exchange at any time. Must be in round lot increments.',
      jsonSchemaExamples: ['100'],
    }),
  ),
}).annotate({
  description:
    'Advanced instructions for Direct Market Access (DMA) routing. When `algorithm` is `DMA`,\nthe order is routed directly to the exchange specified in `destination`. Note that this feature is only\navailable to partners/correspondents who have been enabled for DMA.',
  jsonSchemaExamples: [{ algorithm: 'DMA', destination: 'IEX', display_qty: '100' }],
})

export type AdvancedInstructions = Schema.Schema.Type<typeof AdvancedInstructionsSchema>

export const AssetClassSchema = Schema.Literals([
  'us_equity',
  'us_option',
  'us_index',
  'crypto',
  'crypto_perp',
  'ipo',
]).annotate({
  description:
    'This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, and "ipo" for IPO indications of interest. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag.',
})

export type AssetClass = Schema.Schema.Type<typeof AssetClassSchema>

export const AggregatePositionResponseSchema = Schema.Struct({
  asset_type: Schema.optionalKey(AssetClassSchema),
  closing_price: Schema.optionalKey(
    Schema.String.annotate({ description: 'EOD asset price per share at session close' }),
  ),
  cusip: Schema.optionalKey(
    Schema.String.annotate({ description: "Cusip (9 digits, can start with 0's)" }),
  ),
  long_market_value: Schema.optionalKey(
    Schema.String.annotate({
      description: "Aggregate notional dollar amount of the partner's long positions",
    }),
  ),
  long_qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Aggregate number of shares that the partner is long' }),
  ),
  num_accounts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of accounts that have a position in this asset (either long or short)',
    }),
  ),
  short_market_value: Schema.optionalKey(
    Schema.String.annotate({
      description: "Aggregate notional dollar amount of the partner's short positions",
    }),
  ),
  short_qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Aggregate number of shares that the partner is short' }),
  ),
  symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Symbol of asset' })),
}).annotate({
  jsonSchemaExamples: [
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

export type AggregatePositionResponse = Schema.Schema.Type<typeof AggregatePositionResponseSchema>

export const AnnouncementCASubTypeSchema = Schema.Literals([
  'cash',
  'stock',
  'merger_update',
  'merger_completion',
  'stock_split',
  'unit_split',
  'reverse_split',
  'recapitalization',
  'spinoff',
]).annotate({
  description:
    'Announcements have both a type and a subtype to categorize them. This model represents the lower level abstract "sub types" of Announcement. Please see the AnnouncementCAType model for higher level descriptions of the possible types\n\nPossible values are:\n\n- from the `dividend` type:\n  - **cash**\n\n    A cash payment based on the number of shares the account holds on the record date.\n  - **stock**\n\n    A stock payment based on the number of shares the account holds on the record date.\n\n- from the `merger` type:\n  - **merger_update**\n\n    An update to the terms of an upcoming merger. This can happen any number of times before the merger is completed and can be tracked by using the id parameter.\n\n  - **merger_completion**\n\n    A final update in the terms of the merger in which the initiating_symbol will acquire the target_symbol. Any previous terms updates for this announcement will have the same id value.\n\n- from the `split` type:\n  - **stock_split**\n\n    An increase in the number of shares outstanding with a decrease in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **unit_split**\n\n    A separation of a unit into its component securities. This announcement returns initiating_symbol, target_symbol, old_rate, and new_rate. It does not include the alternate security; that leg is on the corporate-actions and market-data unit-split records.\n  - **reverse_split**\n\n    A decrease in the number of shares outstanding with an increase in the dollar value of each share. The new_rate and old_rate parameters will be returned in order to derive the ratio of the split.\n  - **recapitalization**\n\n    A stock recapitalization, typically used by a company to adjust debt and equity ratios.\n\n- from the `spinoff` type:\n  - **spinoff**\n\n    A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
})

export type AnnouncementCASubType = Schema.Schema.Type<typeof AnnouncementCASubTypeSchema>

export const AnnouncementCATypeSchema = Schema.Literals([
  'dividend',
  'merger',
  'split',
  'spinoff',
]).annotate({
  description:
    'Announcements have both a type and a subtype to categorize them. This model represents the higher level abstract "types" of Announcement. Please see the AnnouncementCASubType model for finer grain descriptions of the subtypes\n\nPossible values are:\n- dividend\n  can have `cash` and `stock` subtypes\n- merger\n  has `merger_update` and `merger_completion` sub types\n- split\n  has `stock_split`, `unit_split`, `reverse_split`, and `recapitalization` sub types\n- spinoff\n  currently has only the `spinoff` subtype and thus is just this higher level category for now. A disbursement of a newly tradable security when the initiating_symbol creates the target_symbol.',
  jsonSchemaExamples: ['dividend'],
})

export type AnnouncementCAType = Schema.Schema.Type<typeof AnnouncementCATypeSchema>

export const AnnouncementSchema = Schema.Struct({
  ca_sub_type: AnnouncementCASubTypeSchema,
  ca_type: AnnouncementCATypeSchema,
  cash: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({
    description: 'The amount of cash to be paid per share held by an account on the record date.',
  }),
  corporate_action_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      "ID that remains consistent across all announcements for the same corporate action. Unlike 'id', this can be used to connect multiple announcements to see how the terms have changed throughout the lifecycle of the corporate action event.",
  }),
  declaration_date: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Date the corporate action or subsequent terms update was announced.',
  }),
  ex_date: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({
    description:
      'The first date that purchasing a security will not result in a corporate action entitlement.',
  }),
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'ID that is specific to a single announcement.' }),
  initiating_original_cusip: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'CUSIP of the company initiating the announcement.' }),
  initiating_symbol: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Symbol of the company initiating the announcement.' }),
  new_rate: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({
    description: 'The numerator to determine any quantity change ratios in positions.',
  }),
  old_rate: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({
    description: 'The denominator to determine any quantity change ratios in positions.',
  }),
  payable_date: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The date the announcement will take effect. On this date, account stock and cash balances are expected to be processed accordingly.',
  }),
  record_date: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({
    description:
      'The date an account must hold a settled position in the security in order to receive the corporate action entitlement.',
  }),
  target_original_cusip: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({ description: 'CUSIP of the child company involved in the announcement.' }),
  target_symbol: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ).annotate({ description: 'Symbol of the child company involved in the announcement.' }),
}).annotate({
  description:
    "The announcements endpoint contains public information on previous and upcoming dividends, mergers, spinoffs, and stock splits.\n\nAnnouncement data is made available through the API as soon as it is ingested by Alpaca, which is typically the following trading day after the declaration date. This provides insight into future account stock position and cash balance changes that will take effect on an announcement's payable date. Additionally, viewing previous announcement details can improve bookkeeping and reconciling previous account cash and position changes.",
  jsonSchemaExamples: [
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

export type Announcement = Schema.Schema.Type<typeof AnnouncementSchema>

export const ExchangeSchema = Schema.Literals([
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
]).annotate({
  description:
    'Represents the exchange where an asset is traded.\n\nFor Stocks:\n- AMEX\n- ARCA\n- BATS\n- NYSE\n- NASDAQ\n- NYSEARCA\n- OTC\n- TXSE\n\nFor Crypto:\n- CRYPTO\n- ERSX\n- CRXL\n\nFor crypto perpetuals:\n- ASCX\n\nIndex symbols:\n- INDEX\n\nINDEX is the artificial exchange for index symbols such as SPX.\n\nCan be empty if not applicable (e.g., for options contracts in a watchlist)',
  jsonSchemaExamples: ['NASDAQ'],
})

export type Exchange = Schema.Schema.Type<typeof ExchangeSchema>

export const AssetSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ptp_no_exception',
        'ptp_with_exception',
        'ipo',
        'has_options',
        'options_late_close',
        'fractional_eh_enabled',
        'overnight_tradable',
        'overnight_halted',
      ]),
    ).annotate({
      description:
        "Unique characteristics of the asset. Supported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints.",
      jsonSchemaExamples: [['ptp_no_exception', 'ipo']],
    }),
  ),
  borrow_status: Schema.optionalKey(
    Schema.Literals(['easy_to_borrow', 'hard_to_borrow']).annotate({
      description:
        'Borrow status for US equity assets. This field is omitted for non-US-equity assets.',
      jsonSchemaExamples: ['easy_to_borrow'],
    }),
  ),
  class: AssetClassSchema,
  exchange: ExchangeSchema,
  fractionable: Schema.Boolean.annotate({
    description: 'Asset is fractionable or not',
    jsonSchemaExamples: [true],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v1/options/contracts/{symbol_or_id}`.\n',
    jsonSchemaExamples: ['904837e3-3b76-47ec-b432-046db621571b'],
  }),
  maintenance_margin_requirement: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '**deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string.\nShows the margin requirement percentage for the asset (equities only).\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  margin_requirement_long: Schema.String.annotate({
    description:
      "The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string.",
    jsonSchemaExamples: ['100'],
  }),
  margin_requirement_short: Schema.String.annotate({
    description:
      "The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string.",
    jsonSchemaExamples: ['30'],
  }),
  marginable: Schema.Boolean.annotate({
    description: 'Asset is marginable or not',
    jsonSchemaExamples: [true],
  }),
  min_order_size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Minimum order size.  Field available for crypto only.',
    }),
  ),
  min_trade_increment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Amount a trade quantity can be incremented by. Field available for crypto only.',
    }),
  ),
  name: Schema.String.annotate({
    description: 'The official name of the asset',
    jsonSchemaExamples: ['Apple Inc. Common Stock'],
  }),
  price_increment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Amount the price can be incremented by. Field available for crypto only.',
    }),
  ),
  shortable: Schema.Boolean.annotate({
    description: 'Asset is shortable or not',
    jsonSchemaExamples: [true],
  }),
  status: Schema.Literals(['active', 'inactive']).annotate({
    description: 'active or inactive',
    jsonSchemaExamples: ['active'],
  }),
  symbol: Schema.String.annotate({
    description: 'The symbol of the asset',
    jsonSchemaExamples: ['AAPL'],
  }),
  tradable: Schema.Boolean.annotate({
    description: 'Asset is tradable on Alpaca or not',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  description:
    'Assets are sorted by asset class, exchange and symbol. Some assets are not tradable with Alpaca. These assets will be marked with the flag tradable=false',
})

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssetEntryRequirementsSchema = Schema.Struct({
  regt_long: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The percentage of the asset's market value required as Reg T (2x) buying power to open a long position",
      jsonSchemaExamples: ['0.5'],
    }),
  ),
  regt_short: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The percentage of the asset's market value required as Reg T (2x) buying power to open a short position",
      jsonSchemaExamples: ['0.5'],
    }),
  ),
  symbol: Schema.String.annotate({
    description: 'The symbol (or asset id) of the requested asset',
    jsonSchemaExamples: ['AAPL'],
  }),
}).annotate({
  description:
    'Defines the necessary conditions that must be met to initiate a position for a specific asset',
})

export type AssetEntryRequirements = Schema.Schema.Type<typeof AssetEntryRequirementsSchema>

export const AuthorizeOAuthTokenResponseSchema = Schema.Struct({
  client_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'OAuth `client_id`' }),
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'OAuth code to exchange with token' }),
  redirect_uri: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Redirect URI of OAuth flow' }),
  scope: Schema.String.annotate({ description: 'Granted scopes' }),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
      code: '912b5502-c983-40f7-a01d-6a66f13a754d',
      redirect_uri: 'http://localhost',
      scope: '',
    },
  ],
})

export type AuthorizeOAuthTokenResponse = Schema.Schema.Type<
  typeof AuthorizeOAuthTokenResponseSchema
>

export const BankAdditionalFieldsSchema = Schema.Struct({
  intermediary_bank1_bic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The primary intermediary (correspondent) bank to be used when routing the international wire transfer to the beneficiary bank.',
    }),
  ),
  intermediary_bank2_bic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An additional intermediary bank to be used if the wire transfer requires multiple correspondent banks before reaching the beneficiary bank.',
    }),
  ),
  intermediary_bank3_bic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A tertiary intermediary bank used in complex international wire routes that require three correspondent banks prior to reaching the beneficiary bank.',
    }),
  ),
}).annotate({
  description:
    'Additional wire instructions used to explicitly specify intermediary (correspondent) banks for international wire transfers. If omitted, intermediary banks may be automatically selected by downstream institutions, which can result in delays or additional charges.\n',
})

export type BankAdditionalFields = Schema.Schema.Type<typeof BankAdditionalFieldsSchema>

export const BankSchema = Schema.Struct({
  account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  account_number: Schema.String,
  bank_code: Schema.String.annotate({ description: '9-Digit ABA RTN (Routing Number) or BIC' }),
  bank_code_type: Schema.Literals(['ABA', 'BIC']).annotate({
    description: 'ABA (Domestic) or BIC (International)',
  }),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'Only for international banks' })),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only for international banks' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Format: 2020-01-01T01:01:01Z',
    jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
  }),
  extra_fields: Schema.optionalKey(BankAdditionalFieldsSchema),
  id: Schema.String.check(Schema.isUUID()).annotate({
    jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
  }),
  name: Schema.String.annotate({ description: 'Name of recipient bank' }),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only for international banks' }),
  ),
  state_province: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only for international banks' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['QUEUED', 'SENT_TO_CLEARING', 'APPROVED', 'REJECTED', 'CANCELED']).annotate({
      description: 'QUEUED, SENT_TO_CLEARING, APPROVED, REJECTED, CANCELED',
    }),
  ),
  street_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only for international banks' }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Format: 2020-01-01T01:01:01Z',
    jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type Bank = Schema.Schema.Type<typeof BankSchema>

export const BatchCreateFundingWalletRequestSchema = Schema.Struct({
  account_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of UUID account ids which will have funding wallets created',
    }),
  ),
})

export type BatchCreateFundingWalletRequest = Schema.Schema.Type<
  typeof BatchCreateFundingWalletRequestSchema
>

export const FundingWalletStatusSchema = Schema.Literals([
  'active',
  'pending',
  'disabled',
]).annotate({
  description:
    'Status:\n * `active`: The funding wallet is ready\n * `pending`: The funding wallet is being processed\n * `disabled`: The funding wallet is disabled\n',
})

export type FundingWalletStatus = Schema.Schema.Type<typeof FundingWalletStatusSchema>

export const FundingWalletSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  status: FundingWalletStatusSchema,
})

export type FundingWallet = Schema.Schema.Type<typeof FundingWalletSchema>

export const BatchCreateFundingWalletResponseSchema = Schema.Struct({
  funding_wallets: Schema.optionalKey(Schema.Array(FundingWalletSchema)),
})

export type BatchCreateFundingWalletResponse = Schema.Schema.Type<
  typeof BatchCreateFundingWalletResponseSchema
>

export const BatchJournalRequestSchema = Schema.Struct({
  correspondent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 4-character correspondent code',
      jsonSchemaExamples: ['LPCA'],
    }),
  ),
  entries: Schema.Array(
    Schema.Struct({
      amount: Schema.NullOr(Schema.String).annotate({
        description: "Journal amount in the entry's `currency`",
      }),
      currency: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies. All entries in a batch should use the same currency.",
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Journal entry description, gets returned in the response',
        }),
      ),
      qty: Schema.optionalKey(Schema.NullOr(Schema.String)),
      symbol: Schema.optionalKey(Schema.String),
      to_account: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the account that you want to journal funds into',
      }),
      transmitter_account_number: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters',
        }),
      ),
      transmitter_address: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters',
        }),
      ),
      transmitter_financial_institution: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Only valid for JNLC journals. Null for JNLS.max 255 characters',
        }),
      ),
      transmitter_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Only valid for JNLC journals. Null for JNLS. Max 255 characters.',
        }),
      ),
      transmitter_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description:
        'An array of objects describing which accounts you want to move funds into and how much to move into each account',
    }),
  entry_type: Schema.Literal('JNLC').annotate({ description: 'Only supports `JNLC` for now' }),
  from_account: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The account id that is the originator of the funds being moved. Most likely is your Sweep Firm Account',
  }),
}).annotate({
  description:
    'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a request of many Journals out of one account to many others at once.',
})

export type BatchJournalRequest = Schema.Schema.Type<typeof BatchJournalRequestSchema>

export const JournalStatusSchema = Schema.Literals([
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
]).annotate({
  description:
    "Represents the status that a Journal instance can be in.\n\n**Current Values**\n\nqueued\tJournal in queue to be processed. Journal is not processed yet.\n\nsent_to_clearing\tJournal sent to be processed by Alpaca's booking system. The journal is not processed yet.\n\npending\t    Journal pending to be processed as it requires manual approval from Alpaca operations (for example due to hitting JNLC daily limits).\n\nexecuted\tJournal executed and balances updated for both sides of \nthe journal transaction. This is not a final status, journals can be reversed if there is an error.\n\nactivity_created\tNon-trade activity has been created for journal (JNLC v2-only).\n\nrejected\tJournal rejected. Please try again.\n\ncanceled\tJournal canceled. This is a **FINAL** status.\n\nrefused\tJournal refused. Please try again.\n\ndeleted\tJournal deleted. This is a **FINAL** status.\n\ncorrect\tJournal is corrected. Previously executed journal is cancelled and a new journal is corrected amount is created. This is a **FINAL** status.",
})

export type JournalStatus = Schema.Schema.Type<typeof JournalStatusSchema>

export const TransmitterInfoSchema = Schema.Struct({
  originator_bank_account_number: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if the requesting correspondent qualifies as a financial institution\n',
    }),
  ),
  originator_bank_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if the requesting correspondent qualifies as a financial institution\n',
    }),
  ),
  originator_city: Schema.optionalKey(Schema.String),
  originator_country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if the requesting correspondent qualifies as a financial institution\n',
    }),
  ),
  originator_full_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if the requesting correspondent qualifies as a financial institution\n',
    }),
  ),
  originator_postal_code: Schema.optionalKey(Schema.String),
  originator_state: Schema.optionalKey(Schema.String),
  originator_street_address: Schema.optionalKey(Schema.String),
  other_identifying_information: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used to facilitate transfer lookup in the event it is required. Recommended to be the originating bank's reference number for the transfer\n",
    }),
  ),
}).annotate({
  description:
    'Information about the transmitter to satisfy travel rule requirements. Required if the requesting correspondent qualifies as a financial institution\n',
})

export type TransmitterInfo = Schema.Schema.Type<typeof TransmitterInfoSchema>

export const JournalBaseSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation time when supplied by the endpoint.' }),
  ),
  currency: Schema.String.annotate({ description: 'Currency denomination of the journal.' }),
  description: Schema.String.annotate({ description: 'The journal description.' }),
  from_account: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The account ID that initiated the journal.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The journal ID.' }),
  net_amount: Schema.NullOr(Schema.String).annotate({
    description: 'The cash amount, or null when not applicable.',
  }),
  price: Schema.NullOr(Schema.String).annotate({
    description: 'The journaled security price, or null when not applicable.',
  }),
  qty: Schema.NullOr(Schema.String).annotate({
    description: 'The journaled security quantity, or null when not applicable.',
  }),
  settle_date: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).annotate({ description: 'The settlement date, or null until one is assigned.' }),
  status: JournalStatusSchema,
  symbol: Schema.NullOr(Schema.String).annotate({
    description: 'The journaled security symbol, or null for a cash journal.',
  }),
  system_date: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).annotate({ description: 'The booking-system date, or null until one is assigned.' }),
  to_account: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The account ID that received the journal.',
  }),
  transmitter_info: Schema.optionalKey(TransmitterInfoSchema),
}).annotate({ description: 'Shared response fields returned for cash and securities journals.' })

export type JournalBase = Schema.Schema.Type<typeof JournalBaseSchema>

export const JNLCSchema = (() => {
  const M0 = JournalBaseSchema
  const M1 = Schema.Struct({
    entry_type: Schema.Literal('JNLC').annotate({
      description: 'Cash journal discriminator value.',
    }),
    transmitter_account_number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_address: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_financial_institution: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'Optional for JNLC journals. Maximum 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
    transmitter_timestamp: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Optional for JNLC journals. RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
      }),
    ),
  })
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
})().annotate({
  description: 'A cash journal response with all shared Journal fields.',
  jsonSchemaExamples: [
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

export type JNLC = Schema.Schema.Type<typeof JNLCSchema>

export const BatchJournalResponseJNLCSchema = (() => {
  const M0 = JNLCSchema
  const M1 = Schema.Struct({
    error_message: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'Description of why this journal transaction failed. Omitted for successful results.',
      }),
    ),
  })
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
})().annotate({
  description: 'A cash journal result returned by the forward batch endpoint.',
  jsonSchemaExamples: [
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

export type BatchJournalResponseJNLC = Schema.Schema.Type<typeof BatchJournalResponseJNLCSchema>

export const JNLSSchema = (() => {
  const M0 = JournalBaseSchema
  const M1 = Schema.Struct({
    entry_type: Schema.Literal('JNLS').annotate({
      description: 'Securities journal discriminator value.',
    }),
  })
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
})().annotate({
  description: 'A securities journal response with all shared Journal fields.',
  jsonSchemaExamples: [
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

export type JNLS = Schema.Schema.Type<typeof JNLSSchema>

export const BatchJournalResponseJNLSSchema = (() => {
  const M0 = JNLSSchema
  const M1 = Schema.Struct({
    error_message: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'Description of why this journal transaction failed. Omitted for successful results.',
      }),
    ),
  })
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
})().annotate({
  description:
    'A securities journal result that preserves discriminator-complete batch response modeling, although current public batch requests support JNLC only.',
  jsonSchemaExamples: [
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

export type BatchJournalResponseJNLS = Schema.Schema.Type<typeof BatchJournalResponseJNLSSchema>

export const BatchJournalResponseSchema = Schema.Union([
  (() => {
    const M0 = BatchJournalResponseJNLCSchema
    const M1 = Schema.Struct({ entry_type: Schema.Literal('JNLC') })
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
    const M0 = BatchJournalResponseJNLSSchema
    const M1 = Schema.Struct({ entry_type: Schema.Literal('JNLS') })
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
]).annotate({
  description:
    'A forward batch journal result selected by `entry_type`, with an optional non-empty failure message.',
  jsonSchemaExamples: [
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

export type BatchJournalResponse = Schema.Schema.Type<typeof BatchJournalResponseSchema>

export const CIPResultSchema = Schema.Literals(['clear', 'consider']).annotate({
  description: 'The result of the check. Either `clear` or `consider`.',
})

export type CIPResult = Schema.Schema.Type<typeof CIPResultSchema>

export const CIPStatusSchema = Schema.Literals(['complete', 'withdrawn']).annotate({
  description: 'An enum representing the status of the CIPInfo\n\n"complete"\n\n"withdrawn"',
})

export type CIPStatus = Schema.Schema.Type<typeof CIPStatusSchema>

export const CIPDocumentSchema = Schema.Struct({
  age_validation: Schema.optionalKey(CIPResultSchema),
  comprised_document: Schema.optionalKey(CIPResultSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime for when this check was done' }),
  ),
  data_comparison: Schema.optionalKey(CIPResultSchema),
  data_comparison_breakdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'json object representing the results of the various sub-checks\n          done when calculating the result on `data_comparison`. Example: {"date_of_birth": "clear",\n          "date_of_expiry": "clear" "document_numbers": "clear", "document_type": "clear", "first_name": "clear",\n          "gender": "clear", "issuing_country": "clear", "last_name": "clear"}',
    }),
  ),
  date_of_birth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Datetime for when this check was done' }),
  ),
  date_of_expiry: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Datetime for when this check was done' }),
  ),
  document_numbers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Number of the document that was checked',
    }),
  ),
  document_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of the document that was checked' }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'First name extracted from the document' }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({ description: 'Gender info extracted from the document' }),
  ),
  id: Schema.String.annotate({ description: 'Your internal ID of check' }),
  image_integrity: Schema.optionalKey(CIPResultSchema),
  image_integrity_breakdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'json object representing the results of the various sub-checks done\n          when calculating the result on `image_integrity`. Example: example: {"colour_picture": "clear",\n          "conclusive_document_quality": "clear", "image_quality": "clear", "supported_document": "clear"}',
    }),
  ),
  issuing_country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country for which issued the document' }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last name extracted from the document' }),
  ),
  nationality: Schema.optionalKey(
    Schema.String.annotate({ description: 'Nationality extracted from the document' }),
  ),
  police_record: Schema.optionalKey(CIPStatusSchema),
  result: Schema.optionalKey(CIPResultSchema),
  status: Schema.optionalKey(CIPStatusSchema),
  visual_authenticity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'json object representing the various sub-checks done when determining\n          whether visual (non-textual) elements are correct given the document type. Example: {\n          "digital_tampering": "clear", "face_detection": "clear", "fonts": "clear", "original_document_present":\n          "clear", "picture_face_integrity": "clear", "security_features": "clear", "template": "clear"}',
    }),
  ),
}).annotate({
  description: 'Represents results of checking a document for CIPInfo\n',
  jsonSchemaExamples: [
    {
      created_at: '2021-06-10T15:37:03Z',
      id: '55B9931A-3BE6-4BC0-9BDD-0B954E4A4632',
      image_integrity: 'clear',
      result: 'clear',
      status: 'complete',
    },
  ],
})

export type CIPDocument = Schema.Schema.Type<typeof CIPDocumentSchema>

export const CIPIdentitySchema = Schema.Struct({
  address: Schema.optionalKey(CIPResultSchema),
  address_breakdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'a json object representing the breakdown of the `address` field. For example:\n          {"credit_agencies": {"result": "clear","properties":{"number_of_matches":"1"}}',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'datetime when identity check happened' }),
  ),
  date_of_birth: Schema.optionalKey(CIPResultSchema),
  date_of_birth_breakdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'a json object representing the breakdown of the `date_of_birth` field.\n          For example: example: {"credit_agencies":{"result": "clear","properties": {"number_of_matches": "1"}}',
    }),
  ),
  id: Schema.String.annotate({ description: 'Your internal ID of check' }),
  matched_address: Schema.optionalKey(CIPResultSchema),
  matched_addresses: Schema.optionalKey(
    Schema.String.annotate({ description: 'datetime when identity check happened' }),
  ),
  result: Schema.optionalKey(CIPResultSchema),
  sources: Schema.optionalKey(CIPResultSchema),
  sources_breakdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'a json object representing the breakdown of `sources` field. For example:\n          {"total_sources": {"result": "clear","properties": {"total_number_of_sources": "3"}}}',
    }),
  ),
  status: Schema.optionalKey(CIPStatusSchema),
  tax_id: Schema.optionalKey(CIPResultSchema),
  tax_id_breakdown: Schema.optionalKey(
    Schema.String.annotate({
      description: 'a json object representing the breakdown of the `tax_id` field',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type CIPIdentity = Schema.Schema.Type<typeof CIPIdentitySchema>

export const CIPKYCSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Concatenated street address, city, state and country of applicant',
    }),
  ),
  applicant_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Given and family name of applicant' }),
  ),
  approval_status: Schema.optionalKey(
    Schema.Literals(['approved', 'rejected']).annotate({
      description: 'Approval status of KYC check',
      jsonSchemaExamples: ['approved'],
    }),
  ),
  approved_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Reason for approving this KYC check' }),
  ),
  approved_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifier of who approved KYC check' }),
  ),
  approved_reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Datetime that this KYC check was approved' }),
  ),
  check_completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'completion datetime of KYC check' }),
  ),
  check_initiated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'start datetime of KYC check' }),
  ),
  country_of_residency: Schema.optionalKey(
    Schema.String.annotate({ description: 'country for `address` field' }),
  ),
  date_of_birth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'DOB of applicant' }),
  ),
  email_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'email address of applicant' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Your internal ID of check' }),
  ip_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address of applicant at time of KYC check' }),
  ),
  kyc_completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Datetime that KYC check was completed at' }),
  ),
  nationality: Schema.optionalKey(
    Schema.String.annotate({ description: 'nationality of applicant' }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'postal code for `address` field' }),
  ),
  risk_categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of risk categories returned by the KYC provider or assessed',
    }),
  ),
  risk_level: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Overall risk level returned by KYC provider or assessed',
    }),
  ),
  risk_score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Overall risk score returned by KYC provider or assessed',
    }),
  ),
}).annotate({
  description: 'Represents Know Your Customer (KYC) info for a CIPInfo',
  jsonSchemaExamples: [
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

export type CIPKYC = Schema.Schema.Type<typeof CIPKYCSchema>

export const CIPPhotoSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'datetime of when the check happened' }),
  ),
  face_comparison: Schema.optionalKey(CIPResultSchema),
  face_comparison_breakdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'a json object representing the breakdown of sub-checks done in\n          `face_comparison`. Example: {"face_match":{"result": "clear","properties":{"score": "80"}}}',
    }),
  ),
  id: Schema.String.annotate({ description: 'Your internal ID of the check' }),
  image_integrity: Schema.optionalKey(CIPResultSchema),
  image_integrity_breakdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'a json object representing the breakdown of sub-checks done in\n          `image_integrity`. Example  {"face_detected":{"result": "clear"},"source_integrity": {"result": "clear"}}',
    }),
  ),
  result: Schema.optionalKey(CIPResultSchema),
  status: Schema.optionalKey(
    Schema.Literals(['complete', 'withdrawn']).annotate({
      description: 'Overall status of the check. Either `complete` or `withdrawn`.',
    }),
  ),
  visual_authenticity: Schema.optionalKey(CIPResultSchema),
  visual_authenticity_breakdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'a json object representing the breakdown of sub-checks don in\n          `visual_authenticity`. Example {"spoofing_detection": {"result": "clear","properties": {"score": "26"}}}}',
    }),
  ),
}).annotate({
  description: 'Represents the results of checking a Photo for CIPInfo',
  jsonSchemaExamples: [
    {
      created_at: '2021-06-10T15:37:03Z',
      face_comparison: 'clear',
      id: '0DD13020-F0FD-4B5A-B58F-BC1885E90A6D',
      result: 'clear',
      status: 'complete',
    },
  ],
})

export type CIPPhoto = Schema.Schema.Type<typeof CIPPhotoSchema>

export const CIPProviderSchema = Schema.String.annotate({
  description:
    'KYC provider name. Examples:\n\n"alloy"   - ALLOY\n"trulioo" - TRULIOO\n"onfido"  - ONFIDO\n"veriff"  - VERIFF\n"jumio"   - JUMIO\n"getmati" - GETMATI',
})

export type CIPProvider = Schema.Schema.Type<typeof CIPProviderSchema>

export const CIPWatchlistSchema = Schema.Struct({
  adverse_media: Schema.optionalKey(CIPResultSchema),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'datetime when check happened' }),
  ),
  id: Schema.String.annotate({ description: 'Your internal ID of check' }),
  monitored_lists: Schema.optionalKey(CIPResultSchema),
  politically_exposed_person: Schema.optionalKey(CIPResultSchema),
  records: Schema.optionalKey(
    Schema.String.annotate({ description: 'a json object. Example [{"text": "Record info"}]' }),
  ),
  result: Schema.optionalKey(CIPResultSchema),
  sanction: Schema.optionalKey(CIPResultSchema),
  status: Schema.optionalKey(CIPStatusSchema),
}).annotate({
  description:
    'Represents the result of checking to see if the applicant is in any watchlists for a CIPInfo',
  jsonSchemaExamples: [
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

export type CIPWatchlist = Schema.Schema.Type<typeof CIPWatchlistSchema>

export const CIPInfoSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'UUID of the Account instance this CIPInfo is for',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  document: Schema.optionalKey(CIPDocumentSchema),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of this CIPInfo' }),
  ),
  identity: Schema.optionalKey(CIPIdentitySchema),
  kyc: Schema.optionalKey(CIPKYCSchema),
  photo: Schema.optionalKey(CIPPhotoSchema),
  provider_name: Schema.optionalKey(
    Schema.Array(CIPProviderSchema).annotate({
      description: 'List of KYC providers this information came from',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  watchlist: Schema.optionalKey(CIPWatchlistSchema),
}).annotate({
  description: 'Customer Identification Program (CIP) information for an account applicant.',
})

export type CIPInfo = Schema.Schema.Type<typeof CIPInfoSchema>

export const ClosePositionErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    available: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Quantity available. On insufficient-quantity rejections, the position quantity available to close.',
      }),
    ),
    code: Schema.String.annotate({
      description:
        'Alpaca error code, such as `"40310000"`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason.',
    }),
    existing_qty: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Absolute quantity of the existing position. Present only on insufficient-quantity rejections.',
      }),
    ),
    held_for_options: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive.',
      }),
    ),
    held_for_orders: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Position quantity held by open orders. Present only on insufficient-quantity rejections.',
      }),
    ),
    message: Schema.String.annotate({ description: 'Human-readable reason for the rejection.' }),
    symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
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
          ].includes(key) || Schema.is(Schema.toEncoded(Schema.String))(value),
      ),
    ),
  )
  .annotate({
    description:
      "The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear.",
  })

export type ClosePositionError = Schema.Schema.Type<typeof ClosePositionErrorSchema>

export const CommissionTypeSchema = Schema.Literals(['notional', 'qty', 'bps'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('notional')))
  .annotate({
    description:
      'An enum to select how to interpret the value provided in the commission field.\n\n- notional:\nCharge commission on a per order basis. (When the `commission_type` field is omitted from the order request, this is used as the default, except for `mleg` orders.)\nNot supported for `mleg` orders.\n\n- qty:\nCharge commission on a per qty/contract basis, pro rated.\nFor `mleg` orders, this is the only supported type and is required whenever `commission` is non-zero. Omitting `commission`, or sending `0`, is accepted as no commission. The rate is charged per option contract in the strategy.\n\n- bps:\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nCommission value in bps can have up to two decimal places.\nNot supported for `mleg` orders.',
    jsonSchemaExamples: ['qty'],
  })

export type CommissionType = Schema.Schema.Type<typeof CommissionTypeSchema>

export const CorrespondentLimitSchema = Schema.Struct({
  amount_available: Schema.optionalKey(Schema.String),
  amount_in_use: Schema.optionalKey(Schema.String),
  amount_limit: Schema.optionalKey(Schema.String),
})

export type CorrespondentLimit = Schema.Schema.Type<typeof CorrespondentLimitSchema>

export const CountryInfoSchema = Schema.Struct({
  crypto_risk_rating: Schema.Literals([
    'low',
    'medium',
    'high',
    'restricted',
    'prohibited',
  ]).annotate({ description: 'crypto risk rating of the country' }),
  crypto_supported_states: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'the state code defined by ISO 3166-2' }),
    ).annotate({ description: 'states where Alpaca supports crypto trading' }),
  ),
  full_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The full name of the country defined by ISO 3166-1',
    jsonSchemaExamples: ['Åland Islands'],
  }),
  securities_risk_rating: Schema.Literals([
    'low',
    'medium',
    'high',
    'restricted',
    'prohibited',
  ]).annotate({ description: 'the securities risk rating of the country' }),
}).annotate({ description: 'Represents the info for a country.' })

export type CountryInfo = Schema.Schema.Type<typeof CountryInfoSchema>

export const CountryInfosSchema = Schema.Record(Schema.String, CountryInfoSchema).annotate({
  description:
    'Represents the info for countries as a map where the keys are the ISO 3166 country codes.',
})

export type CountryInfos = Schema.Schema.Type<typeof CountryInfosSchema>

export const CreateACHRelationshipRequestSchema = Schema.Struct({
  account_owner_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ),
  bank_account_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'In sandbox, this still must be a valid format' }),
  bank_account_type: Schema.Literals(['CHECKING', 'SAVINGS']).annotate({
    description: 'Must be `CHECKING` or `SAVINGS`',
  }),
  bank_routing_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'In sandbox, this still must be a valid format' }),
  instant: Schema.optionalKey(Schema.Boolean),
  nickname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  processor_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If using Plaid, you can specify a Plaid processor token here ',
    }),
  ),
}).annotate({
  description:
    'Represents the fields used in creation of a new ACHRelationship.\n\nYou can create an ACHRelationship by passing the required fields here or if you have an account with Plaid you can use our integration with Plaid to create a relationship.\n\nPlease see the documentation [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#plaid-integration-for-bank-transfers) for more info on using Plaid with Alpaca',
})

export type CreateACHRelationshipRequest = Schema.Schema.Type<
  typeof CreateACHRelationshipRequestSchema
>

export const PerAccountAgreementTypeSchema = Schema.Literals([
  'account_agreement',
  'customer_agreement',
  'options_agreement',
  'master_securities_lending_agreement',
  'crypto_agreement',
  'dvp_customer_agreement',
  'etc_agreement',
  'joint_account_agreement',
]).annotate({
  description:
    'Per-account agreement types. These agreements are tied to a specific trading\naccount and require an `account_id`.\n',
  jsonSchemaExamples: ['customer_agreement'],
})

export type PerAccountAgreementType = Schema.Schema.Type<typeof PerAccountAgreementTypeSchema>

export const CreateAccountAgreementRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The account associated with this agreement. Required for per-account agreements.',
      jsonSchemaExamples: ['d7e8f9a0-b1c2-3d4e-5f67-890123456789'],
    }),
    agreement: PerAccountAgreementTypeSchema,
    ip_address: Schema.String.annotate({
      description: 'The IP address from which the agreement was signed',
      jsonSchemaExamples: ['192.168.1.100'],
    }),
    party_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The party signing the agreement',
      jsonSchemaExamples: ['f47ac10b-58cc-4372-a567-0e02b2c3d479'],
    }),
    revision: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\n',
        jsonSchemaExamples: ['19.2024.01'],
      }),
    ),
    signed_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the agreement was signed',
      jsonSchemaExamples: ['2024-01-15T11:00:00Z'],
    }),
    signer_party_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
        jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440003'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_id',
          'agreement',
          'ip_address',
          'party_id',
          'revision',
          'signed_at',
          'signer_party_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Request to create a per-account agreement. Per-account agreements are tied to a\nspecific trading account and require an `account_id`.\n',
  })

export type CreateAccountAgreementRequest = Schema.Schema.Type<
  typeof CreateAccountAgreementRequestSchema
>

export const PartyAgreementTypeSchema = Schema.Literals([
  'margin_agreement',
  'certifications_and_resolutions_statement',
  'nasdaq_agreement',
  'nyse_agreement',
  'oauth_api_agreement',
  'opra_agreement',
  'trusted_contact_consent',
  'custodian_customer_agreement',
]).annotate({
  description:
    'Per-party agreement types. These agreements are signed at the party level\nand do not require an `account_id`.\n',
  jsonSchemaExamples: ['certifications_and_resolutions_statement'],
})

export type PartyAgreementType = Schema.Schema.Type<typeof PartyAgreementTypeSchema>

export const CreatePartyAgreementRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    agreement: PartyAgreementTypeSchema,
    ip_address: Schema.String.annotate({
      description: 'The IP address from which the agreement was signed',
      jsonSchemaExamples: ['10.0.0.50'],
    }),
    party_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The party signing the agreement',
      jsonSchemaExamples: ['e4d3c2b1-a098-7654-3210-fedcba987654'],
    }),
    revision: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Optional agreement revision in format `XX.YYYY.MM`.\nIf omitted, the active revision from the agreements reference table is used.\nNot supported for `nasdaq_agreement`, `nyse_agreement`, or `oauth_api_agreement`;\nsending `revision` for these types returns `400`, and the response omits it.\n',
        jsonSchemaExamples: ['01.2024.02'],
      }),
    ),
    signed_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the agreement was signed',
      jsonSchemaExamples: ['2024-08-18T14:00:00Z'],
    }),
    signer_party_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Required for legal entity parties. Must reference a natural person party\nthat is an authorized signer of the legal entity.\n',
        jsonSchemaExamples: ['b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'agreement',
          'ip_address',
          'party_id',
          'revision',
          'signed_at',
          'signer_party_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Request to create a per-party agreement. Per-party agreements are signed at the\nparty level and do not require an `account_id`. The `account_id` field is not allowed.\n',
  })

export type CreatePartyAgreementRequest = Schema.Schema.Type<
  typeof CreatePartyAgreementRequestSchema
>

export const CreateAgreementRequestSchema = Schema.Union([
  CreatePartyAgreementRequestSchema,
  CreateAccountAgreementRequestSchema,
]).annotate({
  description:
    'Request to create a signed agreement for a party.\n\nThis is a sum type with two variants:\n- `CreatePartyAgreementRequest`: for per-party agreements (no `account_id`)\n- `CreateAccountAgreementRequest`: for per-account agreements (`account_id` required)\n\nThe correct variant is determined by the agreement type and presence of `account_id`.\n',
})

export type CreateAgreementRequest = Schema.Schema.Type<typeof CreateAgreementRequestSchema>

export const CreateBankRequestSchema = Schema.Struct({
  account_number: Schema.String,
  bank_code: Schema.String.annotate({ description: '9-Digit ABA RTN (Routing Number) or BIC' }),
  bank_code_type: Schema.Literals(['ABA', 'BIC']).annotate({
    description: 'ABA (Domestic) or BIC (International)',
  }),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only for international banks, ie if bank_code_type = BIC',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only for international banks, ie if bank_code_type = BIC',
    }),
  ),
  extra_fields: Schema.optionalKey(BankAdditionalFieldsSchema),
  name: Schema.String.annotate({ description: 'Name of recipient bank' }),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only for international banks, ie if bank_code_type = BIC. Minimum of 3 characters',
    }),
  ),
  state_province: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only for international banks, ie if bank_code_type = BIC',
    }),
  ),
  street_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only for international banks, ie if bank_code_type = BIC',
    }),
  ),
}).annotate({
  description:
    'Represents the possible fields to send when creating a new associated Bank resource for an account',
})

export type CreateBankRequest = Schema.Schema.Type<typeof CreateBankRequestSchema>

export const CreateCryptoTransferRequestSchema = Schema.Struct({
  address: Schema.String.annotate({ description: 'The destination wallet address' }),
  amount: Schema.String.annotate({
    description:
      "The amount, denoted in the specified asset, to be withdrawn from the user's wallet",
  }),
  asset: Schema.String,
  chain: Schema.optionalKey(
    Schema.Literals(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']).annotate({
      description: 'Optional chain identifier. The blockchain network used for the withdrawal.',
    }),
  ),
})

export type CreateCryptoTransferRequest = Schema.Schema.Type<
  typeof CreateCryptoTransferRequestSchema
>

export const FundingDetailPaymentTypeSchema = Schema.Literals([
  'swift_wire',
  'local_rails',
]).annotate({
  description: 'Status:\n * `swift_wire`: SWIFT wire\n * `local_rails`: Local scheme\n',
})

export type FundingDetailPaymentType = Schema.Schema.Type<typeof FundingDetailPaymentTypeSchema>

export const CreateFundingWalletWithdrawalRequestSchema = Schema.Struct({
  desired_currency: Schema.optionalKey(Schema.String),
  fee_inclusive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "When true, fees are deducted from `usd_amount` instead of being added on top, so the total amount debited from the account equals `usd_amount` exactly (the beneficiary receives `usd_amount` minus fees). This lets the account be drained to zero: pass the account's full available cash as `usd_amount`. The request is rejected if `usd_amount` is less than or equal to the fees. Defaults to false (fees added on top of `usd_amount`).\n",
  }),
  payment_type: Schema.optionalKey(FundingDetailPaymentTypeSchema),
  usd_amount: Schema.optionalKey(Schema.String),
})

export type CreateFundingWalletWithdrawalRequest = Schema.Schema.Type<
  typeof CreateFundingWalletWithdrawalRequestSchema
>

export const CreateIFTransferRequestSchema = Schema.Struct({
  account_no: Schema.String,
  amount: Schema.String,
  source_account_no: Schema.String,
}).annotate({ description: 'Request to create a new instant funding transfer\n' })

export type CreateIFTransferRequest = Schema.Schema.Type<typeof CreateIFTransferRequestSchema>

export const SettlementAccountSchema = Schema.Struct({
  account_number: Schema.String.annotate({
    description: 'The account number of the client account to settle\n',
  }),
  amount: Schema.String,
  transmitter_info: TransmitterInfoSchema,
})

export type SettlementAccount = Schema.Schema.Type<typeof SettlementAccountSchema>

export const JITAssetClassSchema = Schema.Literals(['crypto', 'us_equity']).annotate({
  description:
    'Values:\n * `crypto`: Used to identify a crypto only account\n * `us_equity`: Used to identify an account that trades US equities, or both crypto and\n  US equities.\n',
})

export type JITAssetClass = Schema.Schema.Type<typeof JITAssetClassSchema>

export const CreateJITSettlementRequestSchema = Schema.Struct({
  accounts: Schema.Array(SettlementAccountSchema),
  additional_info: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
    }),
  ),
  asset_class: JITAssetClassSchema,
  currency: Schema.String.annotate({
    description:
      'The currency of the settlement. All accounts identified should have this base currency.\n',
  }),
}).annotate({
  description:
    'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account.\n',
})

export type CreateJITSettlementRequest = Schema.Schema.Type<typeof CreateJITSettlementRequestSchema>

export const JournalEntryTypeSchema = Schema.Literals(['JNLC', 'JNLS']).annotate({
  description:
    'This enum represents the various kinds of Journal alpaca supports.\n\nCurrent values are:\n\n- **JNLC**\n\n  Journal Cash between accounts\n\n- **JNLS**\n\n  Journal Securities between accounts',
})

export type JournalEntryType = Schema.Schema.Type<typeof JournalEntryTypeSchema>

export const CreateJournalRequestSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required if `entry_type` = `JNLC`' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        'Max 1024 characters. Can include fixtures for amounts that are above the transaction limit',
    }),
  ),
  entry_type: JournalEntryTypeSchema,
  from_account: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The account_id you wish to journal from' }),
  qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required if `entry_type` = `JNLS`' }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required if `entry_type` = `JNLS`' }),
  ),
  to_account: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The account_id you wish to journal to' }),
  transmitter_account_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
    }),
  ),
  transmitter_address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
    }),
  ),
  transmitter_financial_institution: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
    }),
  ),
  transmitter_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Max 255 characters. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
    }),
  ),
  transmitter_timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'RFC 3339 format. See more details about [Travel Rule](https://alpaca.markets/docs/broker/integration/funding/#travel-rule) in our main documentation.',
    }),
  ),
}).annotate({
  description:
    'Journals API allows you to move cash or securities from one account to another.\n\nThis model represents the fields you can specify when creating a Journal\n\nFixture Rules\n\n- No Fixtures\n  - anything below limit is executed immediately\n  - anything above limit is pending until executed at EOD,\n- With Fixtures\n  - any status = rejected will be rejected EOD\n  - any status = pending will be pending forever',
  jsonSchemaExamples: [
    {
      amount: '51',
      description: 'Move cash to a customer account',
      entry_type: 'JNLC',
      from_account: '7c891489-574f-4f9a-82f0-4082a07f4736',
      to_account: '2d47a229-0c25-40a2-8cc7-b2c8821ff93a',
    },
  ],
})

export type CreateJournalRequest = Schema.Schema.Type<typeof CreateJournalRequestSchema>

export const PositionIntentSchema = Schema.Literals([
  'buy_to_open',
  'buy_to_close',
  'sell_to_open',
  'sell_to_close',
]).annotate({
  description: 'Represents the desired position strategy.',
  jsonSchemaExamples: ['buy_to_open'],
})

export type PositionIntent = Schema.Schema.Type<typeof PositionIntentSchema>

export const OrderSideSchema = Schema.Literals(['buy', 'sell']).annotate({
  description:
    'Represents what side of the transaction an order was on. Required for all order classes except for `mleg`.',
  jsonSchemaExamples: ['buy'],
})

export type OrderSide = Schema.Schema.Type<typeof OrderSideSchema>

export const MLegOrderLegSchema = Schema.Struct({
  position_intent: Schema.optionalKey(PositionIntentSchema),
  ratio_qty: Schema.String.annotate({
    description: 'proportional quantity of this leg in relation to the overall multileg order qty',
    jsonSchemaExamples: ['1'],
  }),
  side: Schema.optionalKey(OrderSideSchema),
  symbol: Schema.String.annotate({
    description: 'symbol or asset ID to identify the asset to trade',
  }),
}).annotate({
  description:
    'Represents an individual leg of a multileg options order.\n\n`commission`, `commission_type`, and `commission_bps` are ignored on a leg and have no effect. Set `commission` and `commission_type` on the parent order.',
})

export type MLegOrderLeg = Schema.Schema.Type<typeof MLegOrderLegSchema>

export const OrderClassSchema = Schema.Literals([
  'simple',
  'bracket',
  'oco',
  'oto',
  'mleg',
  '',
]).annotate({
  description:
    'The order classes supported by Alpaca vary based on the order\'s security type. The following provides a comprehensive breakdown of the supported order classes for each category:\n  - Equity trading: simple (or ""), oco, oto, bracket.\n  - Options trading:\n    - simple (or "")\n    - mleg (required for multi-leg complex option strategies)\n  - Crypto trading: simple (or "").',
  jsonSchemaExamples: [''],
})

export type OrderClass = Schema.Schema.Type<typeof OrderClassSchema>

export const TimeInForceSchema = Schema.Literals([
  'day',
  'gtc',
  'opg',
  'cls',
  'ioc',
  'fok',
]).annotate({
  description:
    'The Time-In-Force values supported by Alpaca vary based on the order\'s security type. Here is a breakdown of the supported TIFs for each specific security type:\n- Equity trading: day, gtc, opg, cls, ioc, fok.\n- Options trading: day, gtc.\n- Crypto trading: gtc, ioc.\n\nBelow are the descriptions of each TIF:\n- day:\n  A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.\n\n- gtc:\n  The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.\n\n- opg:\n  Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day\'s opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange\'s auction rules.\n\n- cls:\n  Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day\'s closing auction.\n\n- ioc:\n  An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.\n\n- fok:\n  A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled.',
  jsonSchemaExamples: ['gtc'],
})

export type TimeInForce = Schema.Schema.Type<typeof TimeInForceSchema>

export const OrderTypeSchema = Schema.Literals([
  'market',
  'limit',
  'stop',
  'stop_limit',
  'trailing_stop',
]).annotate({
  description:
    "The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:\n - Equity trading: market, limit, stop, stop_limit, trailing_stop.\n - Options trading: market, limit, stop, stop_limit.\n - Options Multileg trading: market, limit.\n - Crypto trading: market, limit, stop_limit.",
  jsonSchemaExamples: ['market'],
})

export type OrderType = Schema.Schema.Type<typeof OrderTypeSchema>

export const CreateOrderRequestSchema = Schema.Struct({
  advanced_instructions: Schema.optionalKey(AdvancedInstructionsSchema),
  client_order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'A unique identifier for the order. Automatically generated if not sent. (<= 128 characters)',
      jsonSchemaExamples: ['eb9e2aaa-f71a-4f51-b5b4-52a6c565dad4'],
    }),
  ),
  commission: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The commission you want to collect from the user.',
      jsonSchemaExamples: ['1.0'],
    }),
  ),
  commission_bps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\nNot supported for `mleg` orders.\n',
      jsonSchemaExamples: ['10'],
      jsonSchemaDeprecated: true,
    }),
  ),
  commission_type: Schema.optionalKey(CommissionTypeSchema),
  extended_hours: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defaults to false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`.',
      jsonSchemaExamples: [false],
    }),
  ),
  instructions: Schema.optionalKey(Schema.String),
  legs: Schema.optionalKey(
    Schema.Array(MLegOrderLegSchema)
      .check(Schema.isMaxLength(4))
      .annotate({ description: 'list of order legs (<= 4)' }),
  ),
  limit_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if type is `limit` or `stop_limit`.\n- In case of `mleg`, the limit_price parameter is expressed with the following notation:\n  - A positive value indicates a debit, representing a cost or payment to be made.\n  - A negative value signifies a credit, reflecting an amount to be received.\n- In case of Fixed Income, the price is expressed in percentage of par value (face value).\nPrice is always clean price, meaning it does not include accrued interest.',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  notional: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Dollar amount to trade. Cannot work with qty. Only market and limit orders supported with time_in_force = day; Only limit orders for extended hours.',
      jsonSchemaExamples: ['3'],
    }),
  ),
  order_class: Schema.optionalKey(OrderClassSchema),
  position_intent: Schema.optionalKey(PositionIntentSchema),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '- For equities, the number of shares to trade. Can be fractionable for only market and day order types.\n- Required for `mleg` order class, represents the number of units to trade of this strategy.\n- For Fixed Income securities, qty represents the order size in par value (face value).\nFor example, to place an order for 1 bond with a face value of $1,000, provide a qty of 1000.\n',
      jsonSchemaExamples: ['4.124'],
    }),
  ),
  side: Schema.optionalKey(OrderSideSchema),
  source: Schema.optionalKey(Schema.String),
  stop_loss: Schema.optionalKey(
    Schema.Struct({
      limit_price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3.14'] })),
      stop_price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3.14'] })),
    }).annotate({ description: 'Takes in a string/number values for stop_price and limit_price' }),
  ),
  stop_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required if type is stop or stop_limit',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  subtag: Schema.optionalKey(Schema.String),
  swap_fee_bps: Schema.optionalKey(Schema.String),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Symbol or asset ID to identify the asset to trade. Required for all order classes except for `mleg`.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  take_profit: Schema.optionalKey(
    Schema.Struct({
      limit_price: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3.14'] })),
    }).annotate({ description: 'Takes in a string/number value for limit_price' }),
  ),
  time_in_force: TimeInForceSchema,
  trail_percent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If type is trailing_stop, then one of trail_price or trail_percent is required',
      jsonSchemaExamples: ['5.0'],
    }),
  ),
  trail_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If type is trailing_stop, then one of trail_price or trail_percent is required',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  type: OrderTypeSchema,
})

export type CreateOrderRequest = Schema.Schema.Type<typeof CreateOrderRequestSchema>

export const SettlementTransferSchema = Schema.Struct({
  instant_transfer_id: Schema.String.check(Schema.isUUID()),
  transmitter_info: TransmitterInfoSchema,
})

export type SettlementTransfer = Schema.Schema.Type<typeof SettlementTransferSchema>

export const CreateSettlementRequestSchema = Schema.Struct({
  additional_info: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional remittance information. Include if the funding source may require additional information to associate to the source account or settlement.\n',
    }),
  ),
  transfers: Schema.Array(SettlementTransferSchema),
}).annotate({
  description:
    'Request to create a new settlement. All transfers included must use the same source account, and the total amount received must be in the same currency as the base currency of the source account as well as the transmitter information.\n',
})

export type CreateSettlementRequest = Schema.Schema.Type<typeof CreateSettlementRequestSchema>

export const CreateSimulatedIncomingWireRequestSchema = Schema.Struct({
  amount: Schema.String.annotate({
    description: 'Amount of the incoming wire. Must be greater than 0.',
    jsonSchemaExamples: ['1000.00'],
  }),
  currency: Schema.optionalKey(CurrencySchema),
  delay_until: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'Accepted and returned in the response, but not currently used. The wire is processed on the next worker run regardless of this value.',
      jsonSchemaExamples: ['2026-11-10T14:00:00Z'],
    }),
  ),
  wire_instructions: Schema.String.check(
    Schema.isPattern(/FFC [0-9A-Za-z]{4}[-\s]?[0-9A-Za-z]{9}/),
  ).annotate({
    description:
      'Must contain an FFC (For Further Credit) string identifying the destination account, in the form `FFC <correspondent>-<account_number>`. The hyphen can also be a space or omitted. Text before or after the FFC string is ignored.\n\n`<correspondent>` must be your 4-character correspondent code, and `<account_number>` must be the 9-character account number of one of your accounts. Only the first 9 characters after the correspondent code are read as the account number.',
    jsonSchemaExamples: ['FFC TEST-123456789'],
  }),
}).annotate({
  description:
    'Request body for simulating an incoming wire transfer in the sandbox environment.\n\n`currency` defaults to `USD` when omitted and must match the base currency of the destination account. Supported currencies are `AUD`, `CAD`, `CHF`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `TRY`, and `USD`. Other currencies are rejected with `422`.',
})

export type CreateSimulatedIncomingWireRequest = Schema.Schema.Type<
  typeof CreateSimulatedIncomingWireRequestSchema
>

export const TransferDirectionSchema = Schema.Literals(['INCOMING', 'OUTGOING']).annotate({
  description:
    "- **INCOMING**\nFunds incoming to user's account (deposit).\n- **OUTGOING**\nFunds outgoing from user's account (withdrawal).\n",
  jsonSchemaExamples: ['INCOMING'],
})

export type TransferDirection = Schema.Schema.Type<typeof TransferDirectionSchema>

export const FeePaymentMethodSchema = Schema.Literals(['user', 'invoice']).annotate({
  description:
    'Only outgoing wire fees are currently supported for automated processing.\n\n\n**user**\tThe end user will pay any applicable fees\n**invoice**\tAny applicable fees will be billed to the client in the following monthly invoice',
})

export type FeePaymentMethod = Schema.Schema.Type<typeof FeePaymentMethodSchema>

export const TransferIRATaxWithholdingSchema = Schema.Struct({
  fed_pct: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10.25'] })),
  state_pct: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['8.25'] })),
})

export type TransferIRATaxWithholding = Schema.Schema.Type<typeof TransferIRATaxWithholdingSchema>

export const TransferIRASchema = Schema.Struct({
  distribution_reason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['normal'] }),
  ),
  tax_withholding: Schema.optionalKey(TransferIRATaxWithholdingSchema),
  tax_year: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2024'] })),
}).annotate({ description: 'This field is used for IRA Account only' })

export type TransferIRA = Schema.Schema.Type<typeof TransferIRASchema>

export const TransferTypeSchema = Schema.Literals(['ach', 'wire']).annotate({
  description:
    '- **ach**\nTransfer via ACH (US Only). Supports both `INCOMING` (deposit) and `OUTGOING` (withdrawal) directions.\n- **wire**\nTransfer via wire. `OUTGOING` (withdrawal) only.\n',
  jsonSchemaExamples: ['ach'],
})

export type TransferType = Schema.Schema.Type<typeof TransferTypeSchema>

export const CreateTransferRequestSchema = Schema.Struct({
  additional_information: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Additional details for when type = `wire`',
    }),
  ),
  amount: Schema.String.annotate({ description: 'Must be > 0.00' }),
  bank_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Required if type = `wire`\n\nThe bank_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/bank/#creating-a-new-bank-relationship)',
    }),
  ),
  direction: TransferDirectionSchema,
  fee_payment_method: Schema.optionalKey(FeePaymentMethodSchema),
  ira: Schema.optionalKey(TransferIRASchema),
  relationship_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Required if type = `ach`\n\nThe ach_relationship created for the account_id [here](https://alpaca.markets/docs/api-references/broker-api/funding/ach/#creating-an-ach-relationship)',
    }),
  ),
  transfer_type: TransferTypeSchema,
}).annotate({
  description:
    '[See main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#creating-a-transfer-entity)',
})

export type CreateTransferRequest = Schema.Schema.Type<typeof CreateTransferRequestSchema>

export const CreateWatchlistRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The watchlist name' }),
  symbols: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['["AAPL", "TSLA", "AAPL250620C00100000"]'] }),
  ).annotate({
    description:
      'The new list of symbol names to watch. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
  }),
}).annotate({
  description:
    'This model represents the fields you can specify when Creating or Updating/Replacing a Watchlist',
})

export type CreateWatchlistRequest = Schema.Schema.Type<typeof CreateWatchlistRequestSchema>

export const CryptoTransferStatusSchema = Schema.Literals([
  'PROCESSING',
  'FAILED',
  'COMPLETE',
]).annotate({ jsonSchemaExamples: ['PROCESSING'] })

export type CryptoTransferStatus = Schema.Schema.Type<typeof CryptoTransferStatusSchema>

export const CryptoTransferSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Amount of transfer denominated in the underlying crypto asset',
    }),
  ),
  asset: Schema.optionalKey(
    Schema.String.annotate({ description: 'Symbol of crypto asset for given transfer (e.g. BTC)' }),
  ),
  chain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Underlying network for given transfer' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when transfer was created' }),
  ),
  direction: Schema.optionalKey(TransferDirectionSchema),
  fees: Schema.optionalKey(Schema.String),
  from_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Originating address of the transfer' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'The crypto transfer ID' }),
  ),
  network_fee: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(CryptoTransferStatusSchema),
  to_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Destination address of the transfer' }),
  ),
  tx_hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'On-chain transaction hash (e.g. 0xabc...xyz)' }),
  ),
  usd_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Equivalent USD value at time of transfer' }),
  ),
}).annotate({
  description:
    "Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal).",
})

export type CryptoTransfer = Schema.Schema.Type<typeof CryptoTransferSchema>

export const CryptoWalletSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  chain: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp (RFC3339) of account creation.' }),
  ),
})

export type CryptoWallet = Schema.Schema.Type<typeof CryptoWalletSchema>

export const DailyCashInterestSchema = Schema.Struct({
  account_accrued_interest: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1.2152'] }),
  ),
  account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['02e5c5ba-36d2-467a-8699-81dc24271291'],
    }),
  ),
  account_rate_bps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [423] }),
  ),
  apr_tier_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['13d149c8-d620-43e0-978b-88af8abb2ef1'],
    }),
  ),
  apr_tier_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['gold'] })),
  cash_balance: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10485.76'] })),
  correspondent_fee: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0.0718'] })),
  correspondent_rate_bps: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
  ),
  currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['USD'] })),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2024-09-27'] }),
  ),
})

export type DailyCashInterest = Schema.Schema.Type<typeof DailyCashInterestSchema>

export const DailyTradingLimitSchema = Schema.Struct({
  cash_held: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cash reserved for open cash-secured put positions. Only present in the response when the correspondent has at least one open cash-secured put; the field is omitted from the response otherwise (including for options-enabled correspondents with no open cash-secured puts).',
      jsonSchemaExamples: ['20000'],
    }),
  ),
  correspondent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The correspondent code the limits apply to.',
      jsonSchemaExamples: ['EXMP'],
    }),
  ),
  daily_net_limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The daily net buying limit for the correspondent; further buying is halted once the in_use_limit limit reaches this value.',
      jsonSchemaExamples: ['1000000'],
    }),
  ),
  executed_buys: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cumulative cash value of executed buy activity contributing to the in-use limit since the last reset.',
      jsonSchemaExamples: ['55'],
    }),
  ),
  executed_sells: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cumulative cash value of executed sell activity offsetting the in-use limit since the last reset.',
      jsonSchemaExamples: ['0'],
    }),
  ),
  in_use_limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Real-time net amount currently consuming the daily limit. Equal to `executed_buys` − `executed_sells` + `open_buys` − `open_sells` (+ `cash_held` when a cash-secured put is open). Resets at the start of the next trading day at 8.00 PM ET.',
      jsonSchemaExamples: ['55'],
    }),
  ),
  open_buys: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reserved cash value of currently open buy orders (limit price for limit orders, notional or estimated mid for market orders) contributing to the in-use limit.',
      jsonSchemaExamples: ['0'],
    }),
  ),
  open_sells: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reserved cash value of currently open sell orders offsetting the in-use limit.',
      jsonSchemaExamples: ['0'],
    }),
  ),
}).annotate({
  description:
    'Correspondent-level daily net buying limit and the real-time amount currently consuming it.',
})

export type DailyTradingLimit = Schema.Schema.Type<typeof DailyTradingLimitSchema>

export const DemoFundingTransferSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(Schema.String),
  receiver_account_number: Schema.optionalKey(Schema.String),
  receiver_routing_code: Schema.optionalKey(Schema.String),
})

export type DemoFundingTransfer = Schema.Schema.Type<typeof DemoFundingTransferSchema>

export const DoNotExerciseRequestSchema = Schema.Struct({}).annotate({
  description:
    'Request to submit a do-not-exercise (DNE) instruction for an option contract for an account.\nThe request body is empty. A successful request will mark the entire position as do not exercise.',
})

export type DoNotExerciseRequest = Schema.Schema.Type<typeof DoNotExerciseRequestSchema>

export const DoNotExerciseResponseSchema = Schema.Struct({}).annotate({
  description:
    'Response to a do-not-exercise request.\nA 200 response indicates that the entire position is set as do not exercise.\nThe response body is empty.',
})

export type DoNotExerciseResponse = Schema.Schema.Type<typeof DoNotExerciseResponseSchema>

export const EoDCashInterestReportResponseSchema = Schema.Struct({
  interest: Schema.optionalKey(Schema.Array(DailyCashInterestSchema)),
  next_page_token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['293639be-8807-423f-b00d-68c781e8bb56'],
    }),
  ),
})

export type EoDCashInterestReportResponse = Schema.Schema.Type<
  typeof EoDCashInterestReportResponseSchema
>

export const ErrorSchema = Schema.Struct({
  code: Schema.Number.annotate({
    description:
      'Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several errors can share the same code, so check `message` for the specific reason.',
  }),
  message: Schema.String.annotate({ description: 'Human-readable reason for the rejection.' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ExerciseRequestSchema = Schema.Struct({
  commission: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The commission you want to collect from the user. (notional amount)',
      jsonSchemaExamples: ['0.25'],
    }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of contracts to exercise. If not provided, all contracts will be exercised.',
      jsonSchemaExamples: ['1'],
    }),
  ),
}).annotate({
  description:
    'Request to exercise an option contract for an account.\nThis can be omitted or left empty, but it also allows for optionally charging a commission for exercising or\nspecifying a specific quantity of contracts to exercise (rather than the full quantity of contracts held).',
})

export type ExerciseRequest = Schema.Schema.Type<typeof ExerciseRequestSchema>

export const ExerciseResponseSchema = Schema.Struct({
  qty_exercised: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total quantity of contracts exercised.' }),
  ),
  qty_remaining: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total quantity of contracts remaining after the exercise.',
    }),
  ),
}).annotate({
  description:
    'Response to an exercise request.\nThis will return the total quantity of contracts exercised as well as the quantity of remaining contracts.',
})

export type ExerciseResponse = Schema.Schema.Type<typeof ExerciseResponseSchema>

export const FPSLInterestSchema = Schema.Struct({
  customer: Schema.String.annotate({
    description: 'The interest accrued by the customer.',
    jsonSchemaExamples: ['1.23'],
  }),
  partner: Schema.String.annotate({
    description: 'The interest accrued by the partner.',
    jsonSchemaExamples: ['1.65'],
  }),
}).annotate({
  description:
    'FPSL interest split between the customer and the partner.\nInterest may be adjusted retroactively at any time until interests are finalized for the month.\n',
})

export type FPSLInterest = Schema.Schema.Type<typeof FPSLInterestSchema>

export const FPSLAnalyticsLoansResponseSchema = Schema.Struct({
  account_number: Schema.String.annotate({
    description: "Account's number at Alpaca",
    jsonSchemaExamples: ['286873545'],
  }),
  in_progress_lending_activities: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The number of FPSL lending activities currently in progress for the account.',
      jsonSchemaExamples: [2],
    }),
  interest: FPSLInterestSchema.annotate({
    description:
      'The accumulated interest totals for all loans in the date range.\nTotals may be adjusted retroactively at any time until interests are finalized for the month.\n',
    jsonSchemaExamples: [{ customer: '8.61', partner: '11.55' }],
  }),
  total_lending_activities: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The total number of FPSL lending activities for the account within the specified date range.',
      jsonSchemaExamples: [7],
    }),
}).annotate({
  description:
    'Aggregated FPSL interest and loan-activity counts for one account over a date range.\n',
})

export type FPSLAnalyticsLoansResponse = Schema.Schema.Type<typeof FPSLAnalyticsLoansResponseSchema>

export const FPSLErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Internal Server Error'] }),
  ),
}).annotate({ description: 'FPSL API error response' })

export type FPSLError = Schema.Schema.Type<typeof FPSLErrorSchema>

export const FPSLLoanSchema = Schema.Struct({
  account_id: Schema.String.annotate({
    description: "Account's ID at Alpaca",
    jsonSchemaExamples: ['06d83e79-5bea-4ce9-a362-a25251a700ec'],
  }),
  account_number: Schema.String.annotate({
    description: "Account's number at Alpaca",
    jsonSchemaExamples: ['286873545'],
  }),
  collateral: Schema.String.annotate({
    description: 'The collateral posted for the loan.',
    jsonSchemaExamples: ['1161.015'],
  }),
  correspondent: Schema.String.annotate({
    description: "Account's correspondent",
    jsonSchemaExamples: ['LPCA'],
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ jsonSchemaExamples: ['2025-03-21'] }),
  interest: Schema.optionalKey(
    FPSLInterestSchema.annotate({
      description:
        "The loan's interest details.\nPlease note that the object might not be set if interest has not yet been calculated for the loan.\nAdditionally, interest details may be adjusted retroactively at any time until interests are finalized for the month.\nThe loan's changed `updated_at` field can indicate such an adjustment.\n",
    }),
  ),
  market_value: Schema.String.annotate({
    description: 'The total market value of the shares on loan.',
    jsonSchemaExamples: ['1138.25'],
  }),
  quantity: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of shares in the loan. This may be less than the total number of eligible shares held by the account.',
      jsonSchemaExamples: [5],
    }),
  symbol: Schema.String.annotate({
    description: 'Stock/Ticker symbol of a stock or security',
    jsonSchemaExamples: ['AAPL'],
  }),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp of the last update to this loan in RFC-3339 format with microsecond precision with timezone.\nAn updated value may indicate adjusted interest values.\n',
      jsonSchemaExamples: ['2025-03-21T15:54:19.857034+01:00'],
    }),
  ),
}).annotate({ description: 'A loan of a security by an account on a date.' })

export type FPSLLoan = Schema.Schema.Type<typeof FPSLLoanSchema>

export const FPSLTierSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp the FPSL tier was created, in RFC 3339 format.',
      jsonSchemaExamples: ['2024-09-16T20:06:32.207729Z'],
    }),
  ),
  customer_split: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of the customer split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
      jsonSchemaExamples: [0.25],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier of the FPSL tier',
      jsonSchemaExamples: ['150df7eb-31e7-46b3-8848-a54ca21ff3bc'],
    }),
  ),
  market: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The market of the FPSL tier',
      jsonSchemaExamples: ['US'],
    }),
  ),
  partner_split: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage of the partner split represented as a value between 0 and 1.00. Max 2 decimal places are allowed.',
      jsonSchemaExamples: [0.3],
    }),
  ),
  tier_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the FPSL tier',
      jsonSchemaExamples: ['gold'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp of the last update to the FPSL tier, in RFC 3339 format.',
      jsonSchemaExamples: ['2024-09-16T20:06:32.207729Z'],
    }),
  ),
})

export type FPSLTier = Schema.Schema.Type<typeof FPSLTierSchema>

export const FeePaymentTypeSchema = Schema.Literal('invoice').annotate({
  description: 'Status:\n * `invoice`\n',
})

export type FeePaymentType = Schema.Schema.Type<typeof FeePaymentTypeSchema>

export const FeeTypeSchema = Schema.Literals([
  'withdrawal_fee',
  'fx_fee',
  'network_fee',
  'deposit_fee',
  'ach_return_fee',
  'parnter_fee',
  'alpaca_fee',
]).annotate({
  description:
    'Status:\n  * `withdrawal_fee`: Withdrawal fee\n  * `fx_fee`: FX Fee\n  * `network_fee`\n  * `deposit_fee`\n  * `ach_return_fee`\n  * `parnter_fee`\n  * `alpaca_fee`\n',
})

export type FeeType = Schema.Schema.Type<typeof FeeTypeSchema>

export const FundingDetailRoutingCodeTypeSchema = Schema.Literals([
  'BIC',
  'ACH_ROUTING',
  'ABA',
  'ROUTING',
  'SORT_CODE',
]).annotate({
  description:
    'Status:\n * `BIC`: bic_swift\n * `ACH`: ach_routing_code\n * `ABA`: aba\n * `ROUTING`: routing_code\n * `SORT_CODE`: sort_code\n',
})

export type FundingDetailRoutingCodeType = Schema.Schema.Type<
  typeof FundingDetailRoutingCodeTypeSchema
>

export const FundingDetailSchema = Schema.Struct({
  account_holder_name: Schema.optionalKey(Schema.String),
  account_number: Schema.optionalKey(Schema.String),
  account_number_type: Schema.optionalKey(Schema.String),
  bank_address: Schema.optionalKey(Schema.String),
  bank_country: Schema.optionalKey(Schema.String),
  bank_name: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(Schema.String),
  payment_type: Schema.optionalKey(FundingDetailPaymentTypeSchema),
  routing_code: Schema.optionalKey(Schema.String),
  routing_code_type: Schema.optionalKey(FundingDetailRoutingCodeTypeSchema),
}).annotate({
  description:
    'Gets funding details that can be used to settle and collect funds in each available currency.\n',
})

export type FundingDetail = Schema.Schema.Type<typeof FundingDetailSchema>

export const FundingWalletRecipientBankSchema = Schema.Struct({
  account_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bank account number.' }),
  ),
  bic_swift: Schema.optionalKey(Schema.String.annotate({ description: 'BIC/SWIFT code' })),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'City' })),
  company_name: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Two-letter ISO country code.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the beneficiary record was created.' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Currency in which money is held in the beneficiary's bank account. Three-digit currency code.",
    }),
  ),
  first_name: Schema.optionalKey(Schema.String),
  iban: Schema.optionalKey(Schema.String.annotate({ description: 'IBAN code' })),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  last_name: Schema.optionalKey(Schema.String),
  payment_types: Schema.optionalKey(Schema.Array(FundingDetailPaymentTypeSchema)),
  postal_code: Schema.optionalKey(Schema.String.annotate({ description: 'Postal code' })),
  routing_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value for "routing_code_type".' }),
  ),
  routing_code_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Local payment routing system.' }),
  ),
  state_or_province: Schema.optionalKey(
    Schema.String.annotate({ description: 'State or province.' }),
  ),
  street_address: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the beneficiary record was last updated.' }),
  ),
})

export type FundingWalletRecipientBank = Schema.Schema.Type<typeof FundingWalletRecipientBankSchema>

export const FundingWalletTransferDirectionSchema = Schema.Literals([
  'incoming',
  'outgoing',
]).annotate({
  description: 'Status:\n * `incoming`: incoming amount\n * `outgoing`: outgoing amount\n',
})

export type FundingWalletTransferDirection = Schema.Schema.Type<
  typeof FundingWalletTransferDirectionSchema
>

export const TransferFeeSchema = Schema.Struct({
  amount: Schema.String,
  currency: CurrencySchema,
  payment_type: FeePaymentTypeSchema,
  type: FeeTypeSchema,
})

export type TransferFee = Schema.Schema.Type<typeof TransferFeeSchema>

export const FundingWalletTransferStatusSchema = Schema.Literals([
  'PENDING',
  'CANCELED',
  'EXECUTED',
  'FAILED',
  'COMPLETE',
]).annotate({
  description:
    'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETE`: Transfer has settled\n',
})

export type FundingWalletTransferStatus = Schema.Schema.Type<
  typeof FundingWalletTransferStatusSchema
>

export const UsdSchema = Schema.Struct({ amount: Schema.String })

export type Usd = Schema.Schema.Type<typeof UsdSchema>

export const FundingWalletTransferSchema = Schema.Struct({
  account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  direction: Schema.optionalKey(FundingWalletTransferDirectionSchema),
  fees: Schema.optionalKey(Schema.Array(TransferFeeSchema)),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  original_amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Deprecation notice:**\nUse `total_amount` for the actual amount debited from the account.\n\nSince: 2026-09-22\nSunset: 2026-12-21\n\n---\n\nThe amount you should expect to receive, calculated as requested amount - fees.',
      jsonSchemaDeprecated: true,
    }),
  ),
  original_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the withdrawn amount, 3-letter ISO code',
    }),
  ),
  payment_type: Schema.optionalKey(FundingDetailPaymentTypeSchema),
  requested_amount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount requested when the transfer was created.' }),
  ),
  status: Schema.optionalKey(FundingWalletTransferStatusSchema),
  total_amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total amount moved for the transfer. For outgoing transfers with fees added on top, this is the requested amount plus fees (the total debited from the account). For fee-inclusive outgoing withdrawals, fees are taken out of the requested amount, so this equals requested_amount. For incoming transfers, this is the requested amount credited to the account.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  usd: Schema.optionalKey(UsdSchema),
})

export type FundingWalletTransfer = Schema.Schema.Type<typeof FundingWalletTransferSchema>

export const IFFeeTypeSchema = Schema.Literals(['partner', 'alpaca']).annotate({
  description:
    'Status:\n * `partner`: The fee on a transfer that was allocated to the partner\n * `alpaca`: The fee on a transfer that was allocated to Alpaca\n',
})

export type IFFeeType = Schema.Schema.Type<typeof IFFeeTypeSchema>

export const IFFeeSchema = Schema.Struct({
  amount: Schema.String,
  id: Schema.String.check(Schema.isUUID()),
  type: IFFeeTypeSchema,
})

export type IFFee = Schema.Schema.Type<typeof IFFeeSchema>

export const IPOEventSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The account this event applies to. Only populated for `Allocation` events; omitted for system-wide verbs (`Offering`, `OfferingUpdate`, `Prospectus`, `SixtyMinMail`, `OfferingCancellation`).\n',
    }),
  ),
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp the event was emitted by the streaming service.' }),
  correspondent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The correspondent that owns the account. Only populated for `Allocation` events.\n',
      jsonSchemaExamples: ['COR1'],
    }),
  ),
  event_id: Schema.String.check(Schema.isULID()).annotate({
    description:
      'Lexically sortable, monotonically increasing identifier for this event. Use this value with `since_id`/`until_id` to resume the stream from a known point.',
  }),
  offering_reference: Schema.String.annotate({
    description:
      'The IPO offering this event refers to. Use this value with `GET /v1/ipos/{offering_reference}` to fetch the full offering metadata.\n',
    jsonSchemaExamples: ['FI111225'],
  }),
  payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Verb-specific payload. The shape varies by `verb` - see schema description and `components/examples` for the structure of each. **Omitted entirely for `OfferingCancellation`.**\n',
    }),
  ),
  received_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "Timestamp the upstream event was first received by Alpaca's IPO ingestion pipeline (before fanout).",
  }),
  verb: Schema.Literals([
    'Allocation',
    'Offering',
    'OfferingUpdate',
    'Prospectus',
    'SixtyMinMail',
    'OfferingCancellation',
  ]).annotate({ description: 'The IPO event type. Determines the shape of `payload`.' }),
}).annotate({
  description:
    'Represents an IPO offering lifecycle event delivered over the IPO events streaming API (`/v2/events/ipos`).\n\nIPO events come in six `verb` types:\n- **`Offering`** - initial publication of an offering. The `payload` carries `name`, `available_to_order`, `ticker_symbol`, `min_price`, `max_price` (and optional `source`).\n- **`OfferingUpdate`** - update to a previously published offering. The `payload` shape is identical to `Offering`.\n- **`Prospectus`** - prospectus document is now available. The `payload` carries `prospectus_url` and `subject`.\n- **`SixtyMinMail`** - 60-minute pricing window has opened, no new orders accepted. The `payload` carries `sixty_minute_expiration_time` and `subject`.\n- **`Allocation`** - final allocation result for a specific account. The `payload` carries `cusip_id`, `final_price`, `allocated_shares`, `allocated_amount`, `subject`. **This is the only verb that is account-scoped**: `account_id` and `correspondent` are populated.\n- **`OfferingCancellation`** - offering was cancelled. **No `payload` is present.**\n\nSee the example payloads below for a concrete example per verb.\n',
  jsonSchemaExamples: [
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

export type IPOEvent = Schema.Schema.Type<typeof IPOEventSchema>

export const IPOOfferingSchema = Schema.Struct({
  anticipated_shares: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Anticipated total share count for the offering, when known.' }),
  ),
  availability: Schema.Literals(['available', 'not_available', 'closed']).annotate({
    description:
      'Whether the offering is currently accepting orders.\n- `available` - accepting new orders.\n- `not_available` - not yet open for orders.\n- `closed` - no longer accepting orders.\n\nNote: the IPO Events Stream uses a different casing for the analogous `payload.available_to_order` field on `Offering`/`OfferingUpdate` events (`Available`, `NotAvailable`, `Closed`).\n',
    jsonSchemaExamples: ['available'],
  }),
  cusip_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CUSIP identifier of the offering.',
      jsonSchemaExamples: ['123456789'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A longer human-readable description of the offering, when available.',
    }),
  ),
  ipo_reference: Schema.String.annotate({
    description:
      'The unique offering identifier used across the IPO Events Stream and `/v1/ipos/{offering_reference}`. Note that this value is also used as the path parameter, where it is named `offering_reference`.\n',
    jsonSchemaExamples: ['FI111225'],
  }),
  logo_small: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to a small logo asset for the issuer.' }),
  ),
  max_price: Schema.String.annotate({
    description: 'Upper bound of the indicated price range.',
    jsonSchemaExamples: ['42'],
  }),
  max_ticket_size: Schema.optionalKey(
    Schema.String.annotate({ description: 'Maximum allowed order amount.' }),
  ),
  min_price: Schema.String.annotate({
    description: 'Lower bound of the indicated price range.',
    jsonSchemaExamples: ['42'],
  }),
  min_ticket_size: Schema.optionalKey(
    Schema.String.annotate({ description: 'Minimum allowed order amount.' }),
  ),
  name: Schema.String.annotate({
    description: 'The official name of the offering.',
    jsonSchemaExamples: ['Example Corp'],
  }),
  no_new_orders: Schema.Boolean.annotate({
    description:
      'When `true`, the offering is in its 60-minute pricing window and is not accepting new orders. This mirrors the `SixtyMinMail` event on the IPO Events Stream.\n',
    jsonSchemaExamples: [false],
  }),
  offering_type: Schema.String.annotate({
    description: 'The type of offering. Currently always `IPO`.',
    jsonSchemaExamples: ['IPO'],
  }),
  prospectus_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to the prospectus document. Mirrors the `prospectus_url` payload of the corresponding `Prospectus` event on the IPO Events Stream.\n',
    }),
  ),
  settlement_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Anticipated settlement date.' }),
  ),
  ticker_symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ticker symbol that will be used once the security begins trading on the secondary market.',
      jsonSchemaExamples: ['EXMP'],
    }),
  ),
  trade_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Anticipated first trading date on the secondary market.' }),
  ),
  underwriters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of underwriter names participating in the offering.',
    }),
  ),
  unit_step_size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The minimum increment in which order quantities can be specified.',
    }),
  ),
}).annotate({
  description:
    'An IPO (Initial Public Offering) offering exposed via the IPO discovery REST API. Returned by `GET /v1/ipos` and `GET /v1/ipos/{offering_reference}`.\n\nMost IPO lifecycle changes (new offerings, prospectus availability, 60-minute mail, allocations, cancellations) are pushed in real time over the [IPO Events Stream](#operation/subscribeToIPOEventsSSE).\n',
})

export type IPOOffering = Schema.Schema.Type<typeof IPOOfferingSchema>

export const IPOOfferingListResponseSchema = Schema.Struct({
  data: Schema.Array(IPOOfferingSchema).annotate({
    description: 'The page of IPO offerings matching the query.',
  }),
  next_page_token: Schema.NullOr(Schema.String).annotate({
    description:
      'Opaque cursor for the next page of results. When `null`, there are no further pages. Pass this value back as the `page_token` query parameter to fetch the next page.\n',
  }),
}).annotate({ description: 'Wrapper response returned by `GET /v1/ipos`.' })

export type IPOOfferingListResponse = Schema.Schema.Type<typeof IPOOfferingListResponseSchema>

export const IPOOfferingResponseSchema = Schema.Struct({ data: IPOOfferingSchema }).annotate({
  description: 'Wrapper response returned by `GET /v1/ipos/{offering_reference}`.',
})

export type IPOOfferingResponse = Schema.Schema.Type<typeof IPOOfferingResponseSchema>

export const InstantFundingStatusSchema = Schema.Literals([
  'PENDING',
  'CANCELED',
  'EXECUTED',
  'FAILED',
  'COMPLETED',
]).annotate({
  description:
    'Status:\n * `PENDING`: Created and waiting to be processed\n * `CANCELED`: Canceled\n * `EXECUTED`: All fees (including Partner fee) are transacted\n * `FAILED`: Failed mostly due to technical reasons\n * `COMPLETED`: All transactions are settled\n',
})

export type InstantFundingStatus = Schema.Schema.Type<typeof InstantFundingStatusSchema>

export const InterestSchema = Schema.Struct({
  amount: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  id: Schema.String.check(Schema.isUUID()),
  reconciled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  status: InstantFundingStatusSchema,
})

export type Interest = Schema.Schema.Type<typeof InterestSchema>

export const InstantFundingSchema = Schema.Struct({
  account_no: Schema.String,
  amount: Schema.String,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  deadline: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  fees: Schema.Array(IFFeeSchema),
  id: Schema.String.check(Schema.isUUID()),
  interests: Schema.Array(InterestSchema),
  remaining_payable: Schema.String,
  source_account_no: Schema.String,
  status: InstantFundingStatusSchema,
  system_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  total_interest: Schema.String,
})

export type InstantFunding = Schema.Schema.Type<typeof InstantFundingSchema>

export const IssueOAuthTokenResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({ description: 'OAuth token' }),
  scope: Schema.String.annotate({ description: "Token's scope" }),
  token_type: Schema.Literal('Bearer').annotate({
    description: 'Always `Bearer`',
    jsonSchemaExamples: ['Bearer'],
  }),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      access_token: '87586f14-c3f4-4912-b107-f75bc17ff87a',
      scope: 'general',
      token_type: 'Bearer',
    },
  ],
})

export type IssueOAuthTokenResponse = Schema.Schema.Type<typeof IssueOAuthTokenResponseSchema>

export const JITLedgerAccountSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Creation time in UNIX format' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ledger ID' })),
  ledger_name: Schema.optionalKey(Schema.String.annotate({ description: 'The ledger name' })),
  status: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      created_at: '1653532627',
      id: '2896b9e2-3198-44cd-a08e-4cc4079aee33',
      ledger_name: 'Securities JIT IN',
      status: 'active',
    },
  ],
})

export type JITLedgerAccount = Schema.Schema.Type<typeof JITLedgerAccountSchema>

export const JITReportDownloadURLSchema = Schema.Struct({
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the signed URL expires.',
    jsonSchemaExamples: ['2026-04-14T23:55:00Z'],
  }),
  filename: Schema.String.annotate({
    description: 'Name of the generated report file.',
    jsonSchemaExamples: ['ALPC-2026-04-14-common_stock-detail.csv'],
  }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Temporary signed URL used to download the report.',
  }),
})

export type JITReportDownloadURL = Schema.Schema.Type<typeof JITReportDownloadURLSchema>

export const JITReportTypeSchema = Schema.Literals([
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
]).annotate({
  description:
    "Report file to retrieve. Availability depends on the correspondent's JIT configuration. The `_v2` suffix identifies a file format, not JIT generation v2.",
  jsonSchemaExamples: ['gross_summary_v2'],
})

export type JITReportType = Schema.Schema.Type<typeof JITReportTypeSchema>

export const JournalSchema = Schema.Union([
  (() => {
    const M0 = JNLCSchema
    const M1 = Schema.Struct({ entry_type: Schema.Literal('JNLC') })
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
    const M0 = JNLSSchema
    const M1 = Schema.Struct({ entry_type: Schema.Literal('JNLS') })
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
]).annotate({
  description:
    'Represents a cash or securities transfer between accounts, selected by `entry_type`.',
  jsonSchemaExamples: [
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

export type Journal = Schema.Schema.Type<typeof JournalSchema>

export const JournalStatusFromSchema = Schema.Union([
  JournalStatusSchema,
  Schema.Literal(''),
]).annotate({
  description:
    'Previous journal status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
})

export type JournalStatusFrom = Schema.Schema.Type<typeof JournalStatusFromSchema>

export const JournalStatusEventSchema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Timestamp of event' }),
  entry_type: JournalEntryTypeSchema,
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
    }),
  ),
  event_ulid: Schema.String.check(Schema.isULID()).annotate({
    description: 'lexically sortable, monotonically increasing character array',
  }),
  journal_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The UUID of the related Journal',
  }),
  status_from: JournalStatusFromSchema,
  status_to: JournalStatusSchema,
}).annotate({
  description: "Represents a change in a Journal's status, sent over the events streaming api.\n",
  jsonSchemaExamples: [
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

export type JournalStatusEvent = Schema.Schema.Type<typeof JournalStatusEventSchema>

export const JournalStatusEventV2Schema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Timestamp of event' }),
  batch_error_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If journal submitted in batch (that is, idempotency_key_type is batch), this is the error message of the batch journal execution.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the journal event when submitted',
      jsonSchemaExamples: ['Journal of cash between accounts'],
    }),
  ),
  entry_type: JournalEntryTypeSchema,
  event_id: Schema.String.check(Schema.isULID()).annotate({
    description: 'lexically sortable, monotonically increasing character array',
  }),
  idempotency_key: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The idempotency key of the journal event',
    }),
  ),
  idempotency_key_type: Schema.optionalKey(
    Schema.Literals(['single', 'batch']).annotate({ description: 'The type of idempotency key' }),
  ),
  journal_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The UUID of the related Journal',
  }),
  status_from: JournalStatusFromSchema,
  status_to: JournalStatusSchema,
}).annotate({
  description: "Represents a change in a Journal's status, sent over the events streaming api.\n",
  jsonSchemaExamples: [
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

export type JournalStatusEventV2 = Schema.Schema.Type<typeof JournalStatusEventV2Schema>

export const ListAPRTiersResponseSchema = Schema.Struct({
  apr_tiers: Schema.optionalKey(
    Schema.Array(APRTierSchema).annotate({
      description: 'All configured APR tiers available for assignment to accounts',
    }),
  ),
}).annotate({ description: 'Response to a successful request for a list of APR tiers.\n' })

export type ListAPRTiersResponse = Schema.Schema.Type<typeof ListAPRTiersResponseSchema>

export const ListFPSLLoansResponseSchema = Schema.Struct({
  loans: Schema.Array(FPSLLoanSchema).annotate({
    description: 'All FPSL loans matching the filter criteria',
  }),
  next_page_token: Schema.NullOr(Schema.String).annotate({
    description:
      'The token to use to retrieve the next page of results. If `null`, there are no more pages.\n',
  }),
}).annotate({
  description: 'Response to a successful request for a list of FPSL loans.\n',
  jsonSchemaExamples: [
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

export type ListFPSLLoansResponse = Schema.Schema.Type<typeof ListFPSLLoansResponseSchema>

export const ListFundingDetailsSchema = Schema.Struct({
  funding_details: Schema.optionalKey(Schema.Array(FundingDetailSchema)),
})

export type ListFundingDetails = Schema.Schema.Type<typeof ListFundingDetailsSchema>

export const ListSortBySchema = Schema.Literals(['created_at', 'amount', 'deadline'])

export type ListSortBy = Schema.Schema.Type<typeof ListSortBySchema>

export const ListTransfersResponseSchema = Schema.Struct({
  transfers: Schema.optionalKey(Schema.Array(FundingWalletTransferSchema)),
})

export type ListTransfersResponse = Schema.Schema.Type<typeof ListTransfersResponseSchema>

export const NextPageTokenSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch.\n',
  jsonSchemaExamples: ['MTAwMA=='],
})

export type NextPageToken = Schema.Schema.Type<typeof NextPageTokenSchema>

export const NonTradeActivityEventSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Account UUID' }),
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of when the event was emitted' }),
  cusip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'CUSIP the event is associated with, not present when no CUSIP is applicable',
      jsonSchemaExamples: ['037833100'],
    }),
  ),
  description: Schema.String.annotate({
    description: 'Additional information about the event, empty string if not applicable',
    jsonSchemaExamples: ['Example description'],
  }),
  entry_type: Schema.String.annotate({
    description: 'Type of entry for e.g JNLC, FEE, INT, DIVNRA etc',
    jsonSchemaExamples: ['JNLC'],
  }),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonically increasing 64bit integer',
    }),
  ),
  event_ulid: Schema.String.check(Schema.isULID()).annotate({
    description: 'lexically sortable, monotonically increasing character array',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Record UUID' }),
  net_amount: Schema.Number.annotate({
    description: 'Net amount if applicable, 0 otherwise',
    jsonSchemaExamples: [1],
  }),
  per_share_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Per share amount if applicable',
      jsonSchemaExamples: [0.3],
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Price if applicable.',
      jsonSchemaExamples: ['0.38921'],
    }),
  ),
  qty: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity of the stock affected. 0 for cash events' }),
  ),
  settle_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Date of settlement if applicable' }),
  status: Schema.optionalKey(
    Schema.Literals(['executed', 'correct', 'canceled', 'pending']).annotate({
      description:
        'Status of the event. `pending` is an internal/preprocessing status for journal-type NTAs and is only emitted when the subscriber opts in with `include_preprocessing=true`.\n',
      jsonSchemaExamples: ['executed'],
    }),
  ),
  symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Symbol the event is associated with, empty string when no symbol is applicable',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  system_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Date of the event recorded in the system' }),
}).annotate({
  description: 'Represents a non-trade activity SSE event',
  jsonSchemaExamples: [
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

export type NonTradeActivityEvent = Schema.Schema.Type<typeof NonTradeActivityEventSchema>

export const OAuthTokenRequestSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'end-user account ID' }),
  client_id: Schema.String.annotate({ description: 'OAuth client ID' }),
  client_secret: Schema.String.annotate({ description: 'OAuth client secret' }),
  redirect_uri: Schema.String.annotate({ description: 'redirect URI for the OAuth flow' }),
  scope: Schema.String.annotate({ description: 'scopes requested by the OAuth flow' }),
}).annotate({
  description: 'This model is used for both the Issue and Authorize OAuth token routes',
  jsonSchemaExamples: [
    {
      account_id: '0d18ae51-3c94-4511-b209-101e1666416b',
      client_id: '7a3c52a910e1dc2abbb14da2b6b8e711',
      client_secret: 'bbb14da2b6b8e7117a3c52a910e1dc2a',
      redirect_uri: 'http://localhost',
      scope: 'general',
    },
  ],
})

export type OAuthTokenRequest = Schema.Schema.Type<typeof OAuthTokenRequestSchema>

export const OathClientResponseSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth client id' })),
  description: Schema.optionalKey(Schema.String),
  live_trading_approved: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Broker name (your name)' })),
  privacy_policy: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of Privacy Policy' }),
  ),
  redirect_uri: Schema.optionalKey(Schema.Array(Schema.String)),
  status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'DISABLED']).annotate({
      description: 'ACTIVE or DISABLED',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
  terms_of_use: Schema.optionalKey(Schema.String.annotate({ description: 'URL of Terms of Use' })),
  url: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type OathClientResponse = Schema.Schema.Type<typeof OathClientResponseSchema>

export const OnfidoSDKOutcomeSchema = Schema.Literals([
  'NOT_STARTED',
  'USER_EXITED',
  'SDK_ERROR',
  'USER_COMPLETED',
]).annotate({
  description:
    '"NOT_STARTED"\tThe user has not started the SDK flow yet. outcome is set to this default value upon token generation\n"USER_EXITED"\tThe user exited the SDK flow\n"SDK_ERROR"\tAn error occurred in the SDK flow\n"USER_COMPLETED"\tThe user completed the SDK flow',
})

export type OnfidoSDKOutcome = Schema.Schema.Type<typeof OnfidoSDKOutcomeSchema>

export const OptionDeliverableSchema = Schema.Struct({
  allocation_percentage: Schema.String.annotate({
    description:
      'Cost allocation percentage of the deliverable.\nThis is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.\n',
    jsonSchemaExamples: ['100'],
  }),
  amount: Schema.String.annotate({
    description:
      'The deliverable amount. For cash deliverables, this is the cash amount.\nFor standard contract, this is always 100.\nWhen deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.\n',
    jsonSchemaExamples: ['100'],
  }),
  asset_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts.\nThis field is not returned for cash deliverables.\n',
      jsonSchemaExamples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
    }),
  ),
  delayed_settlement: Schema.Boolean.annotate({
    description:
      'If true, the settlement of the deliverable will be delayed.\nFor instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.\n',
    jsonSchemaExamples: [false],
  }),
  settlement_method: Schema.Literals(['BTOB', 'CADF', 'CAFX', 'CCC']).annotate({
    description:
      'Indicates the settlement method that will be used:\n- **BTOB**: Broker to Broker\n- **CADF**: Cash Difference\n- **CAFX**: Cash Fixed\n- **CCC**: Correspondent Clearing Corp\n',
    jsonSchemaExamples: ['CCC'],
  }),
  settlement_type: Schema.Literals(['T+0', 'T+1', 'T+2', 'T+3', 'T+4', 'T+5']).annotate({
    description:
      'Indicates when the deliverable will be settled if the contract is exercised/assigned.\n',
    jsonSchemaExamples: ['T+2'],
  }),
  symbol: Schema.String.annotate({
    description:
      'Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.\n',
    jsonSchemaExamples: ['AAPL'],
  }),
  type: Schema.Literals(['cash', 'equity']).annotate({
    description:
      'Type of deliverable, indicating whether it\'s cash or equity. For standard contracts, it is always "equity".\n',
    jsonSchemaExamples: ['equity'],
  }),
})

export type OptionDeliverable = Schema.Schema.Type<typeof OptionDeliverableSchema>

export const OptionContractSchema = Schema.Struct({
  close_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The close price of the option contract.',
      jsonSchemaExamples: ['148.38'],
    }),
  ),
  close_price_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date of the close price data.',
      jsonSchemaExamples: ['2023-12-11'],
    }),
  ),
  deliverables: Schema.optionalKey(
    Schema.Array(OptionDeliverableSchema).annotate({
      description:
        'Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters.\nThis array is included in the list contracts response only if the query parameter show_deliverables=true is provided.\n',
    }),
  ),
  expiration_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The expiration date of the option contract.',
    jsonSchemaExamples: ['2025-06-20'],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier of the option contract.',
    jsonSchemaExamples: ['98359ef7-5124-49f3-85ea-5cf02df6defa'],
  }),
  multiplier: Schema.String.annotate({
    description:
      'The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100.\nFor instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00.\nSimilarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier.',
    jsonSchemaExamples: ['100'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the option contract.',
    jsonSchemaExamples: ['AAPL Jun 20 2025 100 Call'],
  }),
  open_interest: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The open interest of the option contract.',
      jsonSchemaExamples: ['237'],
    }),
  ),
  open_interest_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date of the open interest data.',
      jsonSchemaExamples: ['2023-12-11'],
    }),
  ),
  ppind: Schema.Boolean.annotate({
    description:
      'The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not.',
    jsonSchemaExamples: [true],
  }),
  root_symbol: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The root symbol of the option contract.',
      jsonSchemaExamples: ['AAPL'],
    }),
  ),
  size: Schema.String.annotate({
    description:
      'Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100.\nThis field should **not** be used as a multiplier, specially for non-standard contracts.',
    jsonSchemaExamples: ['100'],
  }),
  status: Schema.Literals(['active', 'inactive']).annotate({
    description: 'The status of the option contract.',
    jsonSchemaExamples: ['active'],
  }),
  strike_price: Schema.String.annotate({
    description: 'The strike price of the option contract.',
    jsonSchemaExamples: ['100'],
  }),
  style: Schema.Literals(['american', 'european']).annotate({
    description: 'The style of the option contract.',
    jsonSchemaExamples: ['american'],
  }),
  symbol: Schema.String.annotate({
    description: 'The symbol representing the option contract.',
    jsonSchemaExamples: ['AAPL250620C00100000'],
  }),
  tradable: Schema.Boolean.annotate({
    description: 'Indicates whether the option contract is tradable.',
    jsonSchemaExamples: [true],
  }),
  type: Schema.Literals(['call', 'put']).annotate({
    description: 'The type of the option contract.',
    jsonSchemaExamples: ['call'],
  }),
  underlying_asset_id: Schema.String.annotate({
    description: 'The unique identifier of the underlying asset.',
    jsonSchemaExamples: ['b0b6dd9d-8b9b-48a9-ba46-b9d54906e415'],
  }),
  underlying_symbol: Schema.String.annotate({
    description: 'The underlying symbol of the option contract.',
    jsonSchemaExamples: ['AAPL'],
  }),
})

export type OptionContract = Schema.Schema.Type<typeof OptionContractSchema>

export const OptionsApprovalRequestSchema = Schema.Struct({
  level: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({
      description:
        'The desired option trading level. 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      jsonSchemaExamples: [3],
    }),
  ),
})

export type OptionsApprovalRequest = Schema.Schema.Type<typeof OptionsApprovalRequestSchema>

export const OptionsApprovalStatusSchema = Schema.Literals([
  'PENDING',
  'APPROVED',
  'LOWER_LEVEL_APPROVED',
  'REJECTED',
]).annotate({
  description:
    'The request status.\n- PENDING: The request is under review.\n- APPROVED: The request has been successfully approved, the account is now able to trade options.\n- LOWER_LEVEL_APPROVED: The request has been approved for a level lower than the requested one.\n- REJECTED: The request has been rejected.\n',
  jsonSchemaExamples: ['PENDING'],
})

export type OptionsApprovalStatus = Schema.Schema.Type<typeof OptionsApprovalStatusSchema>

export const OptionsApprovalResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The account ID.',
      jsonSchemaExamples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'],
    }),
  ),
  approved_level: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description:
        'The option trading level approved for this request. Only present once the request has completed processing.\nNote that a subsequent request may be approved for a different level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles."\n',
      jsonSchemaExamples: [3],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time when the request was submitted.',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The request ID.',
      jsonSchemaExamples: ['88b5f678-fef5-447b-af15-f21e367e6d8c'],
    }),
  ),
  requested_level: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description:
        'The request option trading level. 0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.',
      jsonSchemaExamples: [3],
    }),
  ),
  requester: Schema.optionalKey(
    Schema.Literals(['CORRESPONDENT', 'ALPACA_ADMIN']).annotate({
      description: 'The requester of the options approval request.',
      jsonSchemaExamples: ['CORRESPONDENT'],
    }),
  ),
  status: Schema.optionalKey(OptionsApprovalStatusSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time when the request was last updated.',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
})

export type OptionsApprovalResponse = Schema.Schema.Type<typeof OptionsApprovalResponseSchema>

export const OptionsApprovalsListSchema = Schema.Struct({
  next_page_token: Schema.optionalKey(NextPageTokenSchema),
  options_approvals: Schema.optionalKey(
    Schema.Array(OptionsApprovalResponseSchema).annotate({
      description: 'An array of options approval requests.',
    }),
  ),
}).annotate({ description: 'A list of options approval requests.' })

export type OptionsApprovalsList = Schema.Schema.Type<typeof OptionsApprovalsListSchema>

export const OrderGroupRoleSchema = Schema.Literals(['entry', 'take_profit', 'stop_loss']).annotate(
  {
    description:
      'The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`.\n- `entry`: The entry order of a `bracket` or `oto` order.\n- `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order.\n- `stop_loss`: The stop-loss stop or stop-limit order.\n\nOmitted whenever `group_id` is omitted.',
    jsonSchemaExamples: ['take_profit'],
  },
)

export type OrderGroupRole = Schema.Schema.Type<typeof OrderGroupRoleSchema>

export const OrderLegSchema = Schema.Struct({
  asset_class: Schema.optionalKey(AssetClassSchema),
  asset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The asset ID (For options this represents the option contract ID)',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Can be null', jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
  client_order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'Client unique order ID',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
  commission: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The dollar value commission you want to charge the end user.',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  commission_bps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
      jsonSchemaExamples: ['10'],
      jsonSchemaDeprecated: true,
    }),
  ),
  commission_type: Schema.optionalKey(CommissionTypeSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time when order was entered',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  expired_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Can be null', jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
  extended_hours: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Can be null', jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
  filled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Time the order was filled. Can be null if not filled',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  filled_avg_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
      jsonSchemaExamples: ['4.2'],
    }),
  ),
  filled_qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Filled quantity', jsonSchemaExamples: ['4.2'] }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      jsonSchemaExamples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
    }),
  ),
  group_role: Schema.optionalKey(OrderGroupRoleSchema),
  hwm: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The highest (lowest) market price seen since the trailing stop order was submitted.',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Order ID generated by Alpaca',
    jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
  }),
  legs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Struct({})).check(Schema.isMaxLength(0))).annotate({
      description:
        'Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility.',
      jsonSchemaExamples: [null],
    }),
  ),
  limit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Limit price',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  notional: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
      jsonSchemaExamples: ['4.2'],
    }),
  ),
  order_class: Schema.optionalKey(OrderClassSchema),
  order_type: Schema.optionalKey(OrderTypeSchema),
  position_intent: Schema.optionalKey(PositionIntentSchema),
  qty: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
      jsonSchemaExamples: ['4.2'],
    }),
  ),
  replaced_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Can be null', jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
  replaced_by: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The order ID that this order was replaced by. (Can be null)',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
  replaces: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The order ID that this order replaces. (Can be null)',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
  settlement_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Settlement currency of the order. Omitted when the order has none.',
    }),
  ),
  side: Schema.optionalKey(OrderSideSchema),
  status: Schema.optionalKey(OrderStatusSchema),
  stop_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Stop price',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  submitted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  swap_fee_bps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fee in basis points on top swap rate charged by the correspondent on every order',
    }),
  ),
  swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
    }),
  ),
  symbol: Schema.String.annotate({ description: 'The asset symbol', jsonSchemaExamples: ['AALP'] }),
  time_in_force: Schema.optionalKey(TimeInForceSchema),
  trail_percent: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The percent value away from the high water mark for trailing stop orders.',
      jsonSchemaExamples: ['5.0'],
    }),
  ),
  trail_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The dollar value away from the high water mark for trailing stop orders.',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  type: Schema.optionalKey(OrderTypeSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time of most recent change to the order',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  usd: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Nested object to encompass the USD equivalent fields for the local currency fields',
    }),
  ),
})

export type OrderLeg = Schema.Schema.Type<typeof OrderLegSchema>

export const OrderSchema = Schema.Struct({
  asset_class: Schema.optionalKey(AssetClassSchema),
  asset_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The asset ID (For options this represents the option contract ID)',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
  cancel_requested_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Time when cancellation or bust was requested (if applicable)',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Can be null', jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
  client_order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'Client unique order ID',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
  commission: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The dollar value commission for this order.',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  commission_bps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**deprecated**: Please use the commission_type = bps instead and set the desired bps value in the `commission` field.\nThe percent commission you want to charge the end user on the order (expressed in bps). Alpaca will convert the order to a notional amount for purposes of calculating commission.\n',
      jsonSchemaExamples: ['10'],
      jsonSchemaDeprecated: true,
    }),
  ),
  commission_type: Schema.optionalKey(CommissionTypeSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time when order was entered',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  expired_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Can be null', jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
  extended_hours: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Can be null', jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
  filled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'Time the order was filled. Can be null if not filled',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  filled_avg_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Filled average price. Can be 0 until order is processed in case order is passed outside of market hours',
      jsonSchemaExamples: ['4.2'],
    }),
  ),
  filled_qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'Filled quantity', jsonSchemaExamples: ['4.2'] }),
  ),
  group_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders.',
      jsonSchemaExamples: ['3f1c2b7e-8d4a-4c6e-9f2a-5b7d1e0c9a84'],
    }),
  ),
  group_role: Schema.optionalKey(OrderGroupRoleSchema),
  hwm: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The highest (lowest) market price seen since the trailing stop order was submitted.',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Order ID generated by Alpaca',
    jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
  }),
  legs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(OrderLegSchema)).annotate({
      description:
        'When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null.',
    }),
  ),
  limit_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Limit price',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  notional: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Ordered notional amount. If entered, qty will be null. Can take up to 2 decimal points.',
      jsonSchemaExamples: ['4.2'],
    }),
  ),
  order_class: Schema.optionalKey(OrderClassSchema),
  order_type: Schema.optionalKey(OrderTypeSchema),
  position_intent: Schema.optionalKey(PositionIntentSchema),
  qty: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Ordered quantity. If entered, notional will be null. Can take up to 2 decimal points.',
      jsonSchemaExamples: ['4.2'],
    }),
  ),
  replaced_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Can be null', jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
  ),
  replaced_by: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The order ID that this order was replaced by. (Can be null)',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
  replaces: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'The order ID that this order replaces. (Can be null)',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
  settlement_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Settlement currency of the order. Omitted when the order has none.',
    }),
  ),
  side: Schema.optionalKey(OrderSideSchema),
  status: Schema.optionalKey(OrderStatusSchema),
  stop_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Stop price',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  submitted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Time the order was submitted for execution or, if not yet submitted the created_at time. Because orders are submitted for execution asynchronous to database updates, at times this may be after the created_at time.',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  swap_fee_bps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fee in basis points on top swap rate charged by the correspondent on every order',
    }),
  ),
  swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Swap rate is the exchange rate (without mark-up) used to convert the price into local currency or crypto asset',
    }),
  ),
  symbol: Schema.String.annotate({ description: 'The asset symbol', jsonSchemaExamples: ['AALP'] }),
  time_in_force: Schema.optionalKey(TimeInForceSchema),
  trail_percent: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The percent value away from the high water mark for trailing stop orders.',
      jsonSchemaExamples: ['5.0'],
    }),
  ),
  trail_price: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The dollar value away from the high water mark for trailing stop orders.',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  type: Schema.optionalKey(OrderTypeSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time of most recent change to the order',
      jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'],
    }),
  ),
  usd: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Nested object to encompass the USD equivalent fields for the local currency fields',
    }),
  ),
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const OrderClosedResponseSchema = Schema.Struct({
  body: Schema.optionalKey(OrderSchema),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'UUID of the order that was canceled',
  }),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Http status code for the attempt to close this Order',
  }),
}).annotate({ description: 'Represents the result of asking the api to cancel an Order.\n' })

export type OrderClosedResponse = Schema.Schema.Type<typeof OrderClosedResponseSchema>

export const OvercontributedIRAAccountSchema = Schema.Struct({
  account_id: Schema.optionalKey(Schema.String.annotate({ description: 'The account id' })),
  tax_year: Schema.optionalKey(Schema.Number.annotate({ description: 'The tax year' })),
  total_contribution_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total contribution amount' }),
  ),
})

export type OvercontributedIRAAccount = Schema.Schema.Type<typeof OvercontributedIRAAccountSchema>

export const PartyErrorResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.Literals([
      'invalid_request',
      'not_found',
      'unauthorized',
      'forbidden',
      'internal_error',
      'party_not_found',
      'invalid_party_id',
      'email_in_use',
      'rate_limited',
    ]).annotate({
      description: 'Machine-readable error code',
      jsonSchemaExamples: ['invalid_request'],
    }),
    error_description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Human-readable error description',
        jsonSchemaExamples: ['Validation failed'],
      }),
    ),
    fields: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          error: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Error message associated with the field',
              jsonSchemaExamples: ['must be an authorized signer of the party'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of the invalid request field',
            jsonSchemaExamples: ['signer_party_id'],
          }),
        }),
      ).annotate({
        description: 'List of invalid request fields, if any',
        jsonSchemaExamples: [
          [{ error: 'must be an authorized signer of the party', name: 'signer_party_id' }],
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['error', 'error_description', 'fields'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Error response returned by party, agreement, document, and verification endpoints.',
  })

export type PartyErrorResponse = Schema.Schema.Type<typeof PartyErrorResponseSchema>

export const RebalancingConditionsResponseSchema = Schema.Struct({
  day: Schema.NullOr(Schema.String).annotate({
    description:
      'Calendar day. For weekly: monday-friday. For monthly and quarterly: a day of the month from 1 to 31. For annually: MM-DD. null when the condition is not a calendar. Always present.',
    jsonSchemaExamples: ['1'],
  }),
  percent: Schema.NullOr(Schema.String).annotate({
    description:
      'Drift band threshold as a decimal string, up to two decimal places. null when the condition is not a drift band. Always present.',
    jsonSchemaExamples: ['5'],
  }),
  sub_type: Schema.String.annotate({
    description:
      'For drift_band: absolute or relative. For calendar: weekly, monthly, quarterly, or annually. Empty string for on_portfolio_update, which has no sub-type. Always present.',
    jsonSchemaExamples: ['absolute'],
  }),
  type: Schema.Literals(['drift_band', 'calendar', 'on_portfolio_update']).annotate({
    description: 'Condition that triggers automatic rebalancing.',
    jsonSchemaExamples: ['drift_band'],
  }),
}).annotate({
  description:
    'A rebalancing condition as returned on a portfolio. type, sub_type, percent, and day are always present. percent and day are null when they do not apply.',
  jsonSchemaExamples: [{ day: null, percent: '5', sub_type: 'absolute', type: 'drift_band' }],
})

export type RebalancingConditionsResponse = Schema.Schema.Type<
  typeof RebalancingConditionsResponseSchema
>

export const PortfolioWeightsSchema = Schema.Struct({
  percent: Schema.String.annotate({
    description: 'Percentage allocated to this weight as a decimal string.',
  }),
  symbol: Schema.NullOr(Schema.String).annotate({
    description: 'Asset symbol. `null` for cash weights. Always present.',
  }),
  type: Schema.Literals(['cash', 'asset']).annotate({
    description: 'Type of weight entry in a portfolio.',
  }),
})

export type PortfolioWeights = Schema.Schema.Type<typeof PortfolioWeightsSchema>

export const PortfolioSchema = Schema.Struct({
  cooldown_days: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
  }),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Portfolio creation timestamp' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Text to describe portfolio' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Portfolio ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of portfolio' })),
  rebalance_conditions: Schema.Array(RebalancingConditionsResponseSchema).annotate({
    description:
      'Conditions that trigger automatic rebalancing. Always returned as an array; an empty array means the portfolio has no conditions.',
    jsonSchemaExamples: [[]],
  }),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive', 'needs_adjustment']).annotate({
      description: 'Current status of portfolio',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Portfolio updated timestamp' }),
  ),
  weights: Schema.optionalKey(
    Schema.Array(PortfolioWeightsSchema).annotate({
      description:
        'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
    }),
  ),
})

export type Portfolio = Schema.Schema.Type<typeof PortfolioSchema>

export const PortfolioHistoryTimeframeSchema = Schema.Literals([
  '1D',
  '1H',
  '15Min',
  '5Min',
  '1Min',
]).annotate({
  description: 'An interval, duration, or window of time.',
  jsonSchemaExamples: ['15Min'],
})

export type PortfolioHistoryTimeframe = Schema.Schema.Type<typeof PortfolioHistoryTimeframeSchema>

export const PortfolioHistorySchema = Schema.Struct({
  base_value: Schema.NullOr(Schema.Number).annotate({
    description: 'Basis in dollar of the profit loss calculation.',
  }),
  base_value_asof: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "If included, then it indicates that the base_value is the account's closing\nequity value at this trading date.\n\nIf not specified, then the baseline calculation is done against the earliest returned data item. This could happen for\naccounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point\nis used as a reference point.\n",
      jsonSchemaExamples: ['2023-10-20'],
    }),
  ),
  cashflow: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.Number)).annotate({
      description: 'Accumulated value in dollar amount as of the end of each time window.',
    }),
  ),
  equity: Schema.Array(Schema.NullOr(Schema.Number)).annotate({
    description: 'Equity value of the account in dollar amount as of the end of each time window.',
  }),
  profit_loss: Schema.Array(Schema.NullOr(Schema.Number)).annotate({
    description: 'Profit/loss in dollar from the base value.',
  }),
  profit_loss_pct: Schema.Array(Schema.NullOr(Schema.Number)).annotate({
    description: 'Profit/loss in percentage from the base value.',
    jsonSchemaExamples: [[0.001, 0.002]],
  }),
  timeframe: PortfolioHistoryTimeframeSchema,
  timestamp: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({
    description:
      'Time of each data element, left-labeled (the beginning of time window).\n\nThe values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).\n',
  }),
}).annotate({
  description: 'Timeseries data for equity and profit loss information of the account.',
})

export type PortfolioHistory = Schema.Schema.Type<typeof PortfolioHistorySchema>

export const PortfolioHistoryErrorSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [40010001] }),
  message: Schema.String.annotate({
    jsonSchemaExamples: ['query: "timeframe": invalid value: "2Min"'],
  }),
}).annotate({ description: 'Error returned by the portfolio history endpoint.' })

export type PortfolioHistoryError = Schema.Schema.Type<typeof PortfolioHistoryErrorSchema>

export const PortfolioRunInitiatorSchema = Schema.Literals(['system', 'api', 'dashboard']).annotate(
  {
    description:
      'Who created the run: `system` for runs Alpaca creates (scheduled rebalancing and subscription creation), `api` for runs created with `POST /v1/rebalancing/runs`, or `dashboard` for runs created by a user in the Broker API dashboard.',
  },
)

export type PortfolioRunInitiator = Schema.Schema.Type<typeof PortfolioRunInitiatorSchema>

export const SkippedOrderSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String.annotate({ description: 'Currency of the order' })),
  notional: Schema.optionalKey(
    Schema.String.annotate({ description: 'Notional value of the order' }),
  ),
  reason: Schema.String.annotate({ description: 'Reason for the order being skipped' }),
  reason_details: Schema.String.annotate({
    description: 'Formatted error message with the cause of the skip',
  }),
  side: Schema.optionalKey(
    Schema.Literals(['buy', 'sell', 'sell_short']).annotate({
      description: 'Side of the order (buy, sell, sell_short)',
    }),
  ),
  symbol: Schema.String.annotate({ description: 'Symbol for which the adjustment was skipped' }),
}).annotate({
  description:
    "Skipped orders model contains information for such orders that the rebalancing engine didn't send to our order system due to some validation issues.",
})

export type SkippedOrder = Schema.Schema.Type<typeof SkippedOrderSchema>

export const PortfolioRunStatusSchema = Schema.Literals([
  'QUEUED',
  'IN_PROGRESS',
  'CANCELED',
  'CANCELED_MID_RUN',
  'ERROR',
  'TIMEOUT',
  'COMPLETED_ADJUSTED',
  'COMPLETED_SUCCESS',
]).annotate({
  description:
    "|       Status       | Final |                                 Represented State                                |                                                         Notes                                                        |\n|:------------------:|:-----:|:--------------------------------------------------------------------------------:|:--------------------------------------------------------------------------------------------------------------------:|\n| QUEUED             | No    | The run has been queued, waiting for our system to process it.                   | Runs only executed when the US market is open and there's at least 15 minutes before the market closes.              |\n| IN_PROGRESS        | No    | Portfolio adjustment is in progress.                                             |                                                                                                                      |\n| CANCELED           | Yes, unless the run was already placing orders | Portfolio run canceled before it started, or while waiting to be retried | If the run was already placing orders, those orders are not canceled and the run's final status can replace CANCELED. |\n| CANCELED_MID_RUN   | Yes   | Portfolio run canceled while executing.                                          | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| ERROR              | Yes   | There was an error while rebalancing the portfolio.                              | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| TIMEOUT            | Yes   | A timeout occurred while rebalancing the portfolio.                               | The portfolio's state is in between the pre-run and post-run state, manual remediation or job re-run is recommended. |\n| COMPLETED_ADJUSTED | Yes   | The portfolio has been adjusted                                                  | The adjustments have been prepared, but the run details haven't yet updated with the list of resulting orders        |\n| COMPLETED_SUCCESS  | Yes   | The portfolio has been adjusted, run status updated                              |                                                                                                                      |",
})

export type PortfolioRunStatus = Schema.Schema.Type<typeof PortfolioRunStatusSchema>

export const PortfolioRunTypeSchema = Schema.Literals([
  'full_rebalance',
  'partial_liquidation',
  'invest_cash',
]).annotate({
  description:
    'full_rebalance, partial_liquidation, or invest_cash. partial_liquidation is emitted when a run has that type. Creating one through the REST API is rejected today.',
})

export type PortfolioRunType = Schema.Schema.Type<typeof PortfolioRunTypeSchema>

export const PortfolioRunSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID for given run' }),
  ),
  canceled_at: Schema.optionalKey(Schema.String.annotate({ description: 'RFC3339 format' })),
  completed_at: Schema.optionalKey(Schema.String.annotate({ description: 'RFC3339 format' })),
  failed_orders: Schema.optionalKey(
    Schema.Array(OrderSchema).annotate({ description: 'Array of failed orders for this run' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Run ID' })),
  initiated_from: Schema.optionalKey(PortfolioRunInitiatorSchema),
  orders: Schema.optionalKey(
    Schema.Array(OrderSchema).annotate({ description: 'Array of executed orders for this run' }),
  ),
  portfolio_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Portfolio ID for given run' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Explainer text in case of failed runs' }),
  ),
  skipped_orders: Schema.optionalKey(
    Schema.Array(SkippedOrderSchema).annotate({
      description: 'Array of skipped order for this run',
    }),
  ),
  status: Schema.optionalKey(PortfolioRunStatusSchema),
  type: Schema.optionalKey(PortfolioRunTypeSchema),
  updated_at: Schema.optionalKey(Schema.String.annotate({ description: 'RFC3339 format' })),
  weights: Schema.optionalKey(
    Schema.Array(PortfolioWeightsSchema).annotate({
      description: 'Considered weighting for this run',
    }),
  ),
})

export type PortfolioRun = Schema.Schema.Type<typeof PortfolioRunSchema>

export const TradeMarkerSchema = Schema.Literals(['discretionary', 'unsolicited']).annotate({
  description:
    'How trades for a rebalancing subscription are marked. `discretionary` sends those orders as discretion exercised. `unsolicited` leaves them unmarked.',
})

export type TradeMarker = Schema.Schema.Type<typeof TradeMarkerSchema>

export const PortfolioSubscriptionSchema = Schema.Struct({
  account_id: Schema.String.annotate({ description: 'Account ID subscribing to portfolio' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Subscription creation timestamp' }),
  id: Schema.String.annotate({ description: 'Subscription ID' }),
  last_rebalanced_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last rebalancing event for this subscription. Can be null.',
    }),
  ),
  portfolio_id: Schema.String.annotate({ description: 'Portfolio ID for subscription' }),
  trade_marker: Schema.Union([TradeMarkerSchema, Schema.Null]).annotate({
    description:
      'How trades for this subscription are marked. `null` on subscriptions created before trade markers.',
  }),
})

export type PortfolioSubscription = Schema.Schema.Type<typeof PortfolioSubscriptionSchema>

export const PortfolioWeightRequestBaseSchema = Schema.Struct({
  percent: Schema.String.annotate({
    description:
      'Percentage allocated to this weight. Values must be greater than zero, and all supplied weights must total exactly 100.',
    jsonSchemaExamples: ['50'],
  }),
  symbol: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Asset symbol. Required and non-null when `type` is `asset`.',
    }),
  ),
  type: Schema.Literals(['cash', 'asset']).annotate({
    description: 'Type of weight entry in a portfolio.',
  }),
}).annotate({ description: 'Shared fields for a portfolio weight in a create or update request.' })

export type PortfolioWeightRequestBase = Schema.Schema.Type<typeof PortfolioWeightRequestBaseSchema>

export const PortfolioWeightAssetEntrySchema = (() => {
  const M0 = PortfolioWeightRequestBaseSchema
  const M1 = Schema.Struct({ symbol: Schema.String, type: Schema.Literal('asset') })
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
})().annotate({ description: 'An asset weight. `symbol` is required.' })

export type PortfolioWeightAssetEntry = Schema.Schema.Type<typeof PortfolioWeightAssetEntrySchema>

export const PortfolioWeightCashEntrySchema = (() => {
  const M0 = PortfolioWeightRequestBaseSchema
  const M1 = Schema.Struct({ type: Schema.Literal('cash') })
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
})().annotate({ description: 'A cash weight. `symbol` is optional and may be null.' })

export type PortfolioWeightCashEntry = Schema.Schema.Type<typeof PortfolioWeightCashEntrySchema>

export const PortfolioWeightRequestSchema = Schema.Union([
  (() => {
    const M0 = PortfolioWeightCashEntrySchema
    const M1 = Schema.Struct({ type: Schema.Literal('cash') })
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
    const M0 = PortfolioWeightAssetEntrySchema
    const M1 = Schema.Struct({ type: Schema.Literal('asset') })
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
]).annotate({
  description: 'Weight entry in a portfolio create or update request, selected by `type`.',
})

export type PortfolioWeightRequest = Schema.Schema.Type<typeof PortfolioWeightRequestSchema>

export const USDPositionSchema = Schema.Struct({
  avg_entry_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Average entry price of the position in USD',
      jsonSchemaExamples: ['71.43'],
    }),
  ),
  change_today: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Percent change from last day price (by a factor of 1)',
      jsonSchemaExamples: ['0.67'],
    }),
  ),
  cost_basis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total cost basis in USD',
      jsonSchemaExamples: ['333.33'],
    }),
  ),
  current_price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Current asset price per share in USD',
      jsonSchemaExamples: ['80.0'],
    }),
  ),
  lastday_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Last day's asset price per share based on the closing value of the last trading day in USD",
      jsonSchemaExamples: ['79.33'],
    }),
  ),
  market_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total market value of the position in USD',
      jsonSchemaExamples: ['400.00'],
    }),
  ),
  unrealized_intraday_pl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unrealized profit/loss in USD for the day',
      jsonSchemaExamples: ['6.67'],
    }),
  ),
  unrealized_intraday_plpc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unrealized interday profit/loss percent (by a factor of 1)',
      jsonSchemaExamples: ['0.0084'],
    }),
  ),
  unrealized_pl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unrealized profit/loss in USD',
      jsonSchemaExamples: ['66.67'],
    }),
  ),
  unrealized_plpc: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unrealized profit/loss percent (by a factor of 1)',
      jsonSchemaExamples: ['0.2'],
    }),
  ),
}).annotate({
  description: 'Position values in USD. This is returned for LCT (non-USD) accounts only.',
})

export type USDPosition = Schema.Schema.Type<typeof USDPositionSchema>

export const PositionSchema = Schema.Struct({
  asset_class: AssetClassSchema,
  asset_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Asset ID (For options this represents the option contract ID)',
    jsonSchemaExamples: ['904837e3-3b76-47ec-b432-046db621571b'],
  }),
  asset_marginable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if this asset is marginable' }),
  ),
  avg_entry_price: Schema.String.annotate({
    description: 'Average entry price of the position',
    jsonSchemaExamples: ['100.0'],
  }),
  avg_entry_swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The average swap rate of the position. This is only returned for LCT accounts.',
      jsonSchemaExamples: ['1.40'],
    }),
  ),
  change_today: Schema.String.annotate({
    description: 'Percent change from last day price (by a factor of 1)',
    jsonSchemaExamples: ['0.0084'],
  }),
  cost_basis: Schema.String.annotate({
    description: 'Total cost basis',
    jsonSchemaExamples: ['500.0'],
  }),
  current_price: Schema.String.annotate({
    description: 'Current asset price per share',
    jsonSchemaExamples: ['120.0'],
  }),
  exchange: Schema.String.annotate({
    description: 'Exchange name of the asset',
    jsonSchemaExamples: ['NASDAQ'],
  }),
  lastday_price: Schema.String.annotate({
    description:
      "Last day's asset price per share based on the closing value of the last trading day",
    jsonSchemaExamples: ['119.0'],
  }),
  market_value: Schema.String.annotate({
    description: 'Total market value of the position',
    jsonSchemaExamples: ['600.0'],
  }),
  qty: Schema.String.annotate({ description: 'The number of shares', jsonSchemaExamples: ['5'] }),
  qty_available: Schema.String.annotate({
    description:
      'Total number of shares available minus open orders / locked for options covered call',
    jsonSchemaExamples: ['5'],
  }),
  side: Schema.Literals(['long', 'short']).annotate({ jsonSchemaExamples: ['long'] }),
  swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The latest swap rate. This is only returned for LCT accounts.',
      jsonSchemaExamples: ['1.50'],
    }),
  ),
  symbol: Schema.String.annotate({ description: 'Asset symbol', jsonSchemaExamples: ['AAPL'] }),
  unrealized_intraday_pl: Schema.String.annotate({
    description: 'Unrealized profit/loss for the day',
    jsonSchemaExamples: ['10.0'],
  }),
  unrealized_intraday_plpc: Schema.String.annotate({
    description: 'Unrealized interday profit/loss percent (by a factor of 1)',
    jsonSchemaExamples: ['0.0084'],
  }),
  unrealized_pl: Schema.String.annotate({
    description: 'Unrealized profit/loss',
    jsonSchemaExamples: ['100.0'],
  }),
  unrealized_plpc: Schema.String.annotate({
    description: 'Unrealized profit/loss percent (by a factor of 1)',
    jsonSchemaExamples: ['0.20'],
  }),
  usd: Schema.optionalKey(USDPositionSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type Position = Schema.Schema.Type<typeof PositionSchema>

export const PositionClosedResponseSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.Union([OrderSchema, ClosePositionErrorSchema]).annotate({
      description:
        'The Order used to close out the position when `status` is 200; otherwise the error object.',
    }),
  ),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Http status code for the attempt to close this position',
  }),
  symbol: Schema.String.annotate({ description: 'Symbol name of the asset' }),
}).annotate({
  description:
    'Represents the result of asking the api to close a position.\n\nWhen `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected.',
  jsonSchemaExamples: [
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

export type PositionClosedResponse = Schema.Schema.Type<typeof PositionClosedResponseSchema>

export const RebalancerEventRebalanceConditionSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Calendar day. A lowercase weekday name (`monday` through `friday`) for `weekly`, a day of the month (`1` to `31`) for `monthly` and `quarterly`, and `MM-DD` for `annually`. Omitted when empty.',
    }),
  ),
  percent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Decimal string. Present for drift_band conditions. Omitted when empty.',
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.Literals([
      'absolute',
      'relative',
      'weekly',
      'monthly',
      'quarterly',
      'annually',
    ]).annotate({ description: 'Omitted when the producer sends no subtype.' }),
  ),
  type: Schema.Literals(['drift_band', 'calendar', 'on_portfolio_update']),
}).annotate({
  description:
    'Rebalance condition on a `portfolio.status_changed` event. Empty `sub_type`, `percent`, and `day` are omitted.',
})

export type RebalancerEventRebalanceCondition = Schema.Schema.Type<
  typeof RebalancerEventRebalanceConditionSchema
>

export const RebalancerEventPortfolioSchema = Schema.Struct({
  cooldown_days: Schema.Number.check(Schema.isInt()),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  description: Schema.String,
  id: Schema.String.check(Schema.isUUID()),
  name: Schema.String,
  rebalance_conditions: Schema.Array(RebalancerEventRebalanceConditionSchema),
  status: Schema.Literals(['active', 'inactive', 'needs_adjustment']),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  weights: Schema.Array(PortfolioWeightsSchema),
}).annotate({
  description:
    'Portfolio snapshot carried on `portfolio.status_changed`, including weights and rebalance conditions.',
})

export type RebalancerEventPortfolio = Schema.Schema.Type<typeof RebalancerEventPortfolioSchema>

export const RebalancerPortfolioStatusChangedEventSchema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Business time of the portfolio status transition.' }),
  event_id: Schema.String.check(Schema.isULID()),
  event_type: Schema.Literal('portfolio.status_changed'),
  portfolio: RebalancerEventPortfolioSchema,
}).annotate({
  description:
    'Emitted when a portfolio status changes. `at` is the business time of the transition.',
})

export type RebalancerPortfolioStatusChangedEvent = Schema.Schema.Type<
  typeof RebalancerPortfolioStatusChangedEventSchema
>

export const RebalancerEventRunSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()),
  canceled_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  completed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String.check(Schema.isUUID()),
  initiated_from: PortfolioRunInitiatorSchema,
  portfolio_id: Schema.String.check(Schema.isUUID()),
  reason: Schema.NullOr(Schema.String),
  status: Schema.Literals([
    'QUEUED',
    'IN_PROGRESS',
    'CANCELED',
    'ERROR',
    'TIMEOUT',
    'COMPLETED_ADJUSTED',
    'COMPLETED_SUCCESS',
  ]).annotate({
    description:
      'Run status delivered on the rebalancer stream. `CANCELED_MID_RUN` is a REST portfolio-run status and is not sent on this stream.',
  }),
  type: PortfolioRunTypeSchema,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description:
    'Full run snapshot sent on `run.created` and `run.status_changed`. Order lists are omitted; read them from `GET /v1/rebalancing/runs/{run_id}`.',
})

export type RebalancerEventRun = Schema.Schema.Type<typeof RebalancerEventRunSchema>

export const RebalancerRunCreatedEventSchema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Business time of the run creation.' }),
  event_id: Schema.String.check(Schema.isULID()),
  event_type: Schema.Literal('run.created'),
  run: RebalancerEventRunSchema,
}).annotate({
  description:
    'Emitted when a portfolio run is created. `run` is the full run snapshot, without order lists.',
})

export type RebalancerRunCreatedEvent = Schema.Schema.Type<typeof RebalancerRunCreatedEventSchema>

export const RebalancerRunStatusChangedEventSchema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Business time of the run status transition.' }),
  event_id: Schema.String.check(Schema.isULID()),
  event_type: Schema.Literal('run.status_changed'),
  run: RebalancerEventRunSchema,
}).annotate({
  description:
    'Emitted when a portfolio run status changes. `run` is the same full snapshot sent on `run.created`.',
})

export type RebalancerRunStatusChangedEvent = Schema.Schema.Type<
  typeof RebalancerRunStatusChangedEventSchema
>

export const RebalancerEventSchema = Schema.Union([
  (() => {
    const M0 = RebalancerPortfolioStatusChangedEventSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('portfolio.status_changed') })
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
    const M0 = RebalancerRunCreatedEventSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('run.created') })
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
    const M0 = RebalancerRunStatusChangedEventSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('run.status_changed') })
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
]).annotate({
  description:
    'A correspondent-scoped rebalancer event delivered on `GET /v2/events/rebalancer`.\n\n`event_type` is one of `portfolio.status_changed`, `run.created`, or `run.status_changed`.\n',
})

export type RebalancerEvent = Schema.Schema.Type<typeof RebalancerEventSchema>

export const RebalancingConditionsSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used to specify the rebalancing day for conditions of type = calendar. Only permitted and required for type = calendar. In scenarios when the specified day aligns to a non-trading day, the rebalance will be triggered on the preceding trading day. For type= annually, the value must be passed in MM-DD format. If 02-29 is specified and the current year is not a leap year, the rebalance will occur on the trading day preceding 2/29. For type= quarterly and monthly the value must be an integer between 1 and 31 inclusive. This represents the day of month. For quarterly, rebalancing will trigger on this day in January, March, June, and December. If the specified day is non-existent for the month then the rebalancing will trigger on the preceding trading day. For type = weekly, permitted values are Monday, Tuesday, Wednesday, Thursday, Friday.',
    }),
  ),
  percent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Must be a positive value, up to two decimal places. Only permitted and required for type = drift_band. This is the max allowable drift percent from any target weight (+/-)',
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.Literals([
      'absolute',
      'relative',
      'weekly',
      'monthly',
      'quarterly',
      'annually',
    ]).annotate({
      description:
        'For type = drift_band: absolute or relative. For type = calendar: weekly,monthly, quarterly or annually. For type = on_portfolio_update: there is no subtype',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['drift_band', 'calendar', 'on_portfolio_update']).annotate({
      description: 'Possible values of drift_band, calendar or on_portfolio_update',
    }),
  ),
})

export type RebalancingConditions = Schema.Schema.Type<typeof RebalancingConditionsSchema>

export const ReportsResponseSchema = Schema.Struct({
  account_no: Schema.String,
  deadline: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  instant_funding_transfers: Schema.optionalKey(Schema.Array(InstantFundingSchema)),
  system_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  total_amount_owed: Schema.String,
  total_interest_penalty: Schema.String,
})

export type ReportsResponse = Schema.Schema.Type<typeof ReportsResponseSchema>

export const ReverseBatchJournalRequestSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        amount: Schema.optionalKey(
          Schema.String.annotate({ description: "Journal amount in the entry's `currency`" }),
        ),
        currency: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The currency of the journal. Defaults to the system currency (for example, USD in the US or EUR in the EU) when omitted. Correspondents with local currency trading enabled must send this field, and the value must be the system currency or one of the correspondent's enabled currencies",
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Journal description, gets returned in the response',
          }),
        ),
        from_account: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the from_account that you want to journal from',
          }),
        ),
      }),
    ),
  ),
  entry_type: Schema.optionalKey(
    Schema.Literal('JNLC').annotate({ description: 'Only supports `JNLC` for now' }),
  ),
  to_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The destination of funds. Most likely is your Sweep Firm Account',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type ReverseBatchJournalRequest = Schema.Schema.Type<typeof ReverseBatchJournalRequestSchema>

export const VASPSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ISO 3166-1 alpha-2 country code for the VASP.',
      jsonSchemaExamples: ['US'],
    }),
  ),
  did: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^did:[a-zA-Z0-9]*:.*$/)).annotate({
      description: 'The W3C Decentralized Identifier (DID) representing the VASP.',
      jsonSchemaExamples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
    }),
  ),
  emailDomain: Schema.optionalKey(Schema.String),
  id: Schema.String.annotate({
    description: 'Opaque identifier for the VASP directory record.',
    jsonSchemaExamples: ['vasp-1'],
  }),
  name: Schema.String,
  postalCode: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
}).annotate({ description: 'Virtual Asset Service Provider returned by the directory search.' })

export type VASP = Schema.Schema.Type<typeof VASPSchema>

export const SearchVASPsResponseSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of matching records.',
      jsonSchemaExamples: [1],
    }),
  ),
  vasps: Schema.Array(VASPSchema).annotate({
    jsonSchemaExamples: [[{ id: 'vasp-1', name: 'Example Exchange' }]],
  }),
}).annotate({ description: 'Paginated VASP directory search results.' })

export type SearchVASPsResponse = Schema.Schema.Type<typeof SearchVASPsResponseSchema>

export const SettlementStatusSchema = Schema.Literals([
  'PENDING',
  'AWAITING_ADDITIONAL_FUNDS',
  'COMPLETED',
  'FAILED',
]).annotate({
  description:
    'Values:\n * `PENDING`: Created and waiting to be processed\n * `AWAITING_ADDITIONAL_FUNDS`: Waiting for additional funds to be deposited\n * `COMPLETED`: All transactions are reconciled\n * `FAILED`: Attempt to process this settlement has failed. If this is observed\n  additional remittance information may be required, or one of the transfers being settled\n  accrued additional interest since the settlement was created.\n',
})

export type SettlementStatus = Schema.Schema.Type<typeof SettlementStatusSchema>

export const SettlementResponseSchema = Schema.Struct({
  additional_info: Schema.optionalKey(Schema.String),
  asset_class: Schema.optionalKey(JITAssetClassSchema),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the settlement. Only applicable to JIT settlements.\n',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()),
  interest_amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total interest amount accrued on the transfers included in this settlement. Only applicable for instant funding settlements.\n',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason for failure, if applicable\n' }),
  ),
  source_account_number: Schema.optionalKey(Schema.String),
  status: SettlementStatusSchema,
  total_amount: Schema.String,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({ description: 'A settlement response, either from creation or retrieval\n' })

export type SettlementResponse = Schema.Schema.Type<typeof SettlementResponseSchema>

export const SettlementsResponseSchema = Schema.Struct({
  settlements: Schema.Array(SettlementResponseSchema),
}).annotate({ description: 'Response to a successful settlements request\n' })

export type SettlementsResponse = Schema.Schema.Type<typeof SettlementsResponseSchema>

export const SignedAgreementTypeSchema = Schema.Literals([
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
]).annotate({
  description:
    'The type of agreement that was signed. Union of per-party and per-account\nagreement types returned by `POST /v1/agreements`.\n\nPer-party agreements (no `account_id`):\n- margin_agreement\n- certifications_and_resolutions_statement (legal entities only)\n- nasdaq_agreement\n- nyse_agreement\n- oauth_api_agreement\n- opra_agreement\n- trusted_contact_consent\n- custodian_customer_agreement\n\nPer-account agreements (`account_id` present):\n- account_agreement\n- customer_agreement\n- options_agreement\n- master_securities_lending_agreement\n- crypto_agreement\n- dvp_customer_agreement\n- etc_agreement\n- joint_account_agreement\n',
  jsonSchemaExamples: ['certifications_and_resolutions_statement'],
})

export type SignedAgreementType = Schema.Schema.Type<typeof SignedAgreementTypeSchema>

export const SignedAgreementSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'The account associated with this agreement. Present for per-account agreements\nsuch as `customer_agreement`, `account_agreement`, `options_agreement`,\n`master_securities_lending_agreement`, `crypto_agreement`,\n`dvp_customer_agreement`, `etc_agreement`, and `joint_account_agreement`.\n',
        jsonSchemaExamples: ['d7e8f9a0-b1c2-3d4e-5f67-890123456789'],
      }),
    ),
    agreement: SignedAgreementTypeSchema,
    ip_address: Schema.String.annotate({
      description: 'The IP address from which the agreement was signed',
      jsonSchemaExamples: ['10.0.0.50'],
    }),
    party_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The party that signed the agreement',
      jsonSchemaExamples: ['e4d3c2b1-a098-7654-3210-fedcba987654'],
    }),
    revision: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The agreement revision. The format is `XX.YYYY.MM` where XX is an incrementing\nrevision number, YYYY is the year and MM is the month. If the revision is not\nspecified in the request, the active revision will be used, which will align\nwith the [Alpaca Documents Library](https://alpaca.markets/disclosures).\nOmitted for agreement types that do not support revisions\n(`nasdaq_agreement`, `nyse_agreement`, `oauth_api_agreement`).\n',
        jsonSchemaExamples: ['01.2024.02'],
      }),
    ),
    signed_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the agreement was signed',
      jsonSchemaExamples: ['2024-08-18T14:00:00Z'],
    }),
    signer_party_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'The party ID of the authorized signer who signed on behalf of a legal entity.\nRequired for legal entity parties.\n',
        jsonSchemaExamples: ['b5c7e1a2-3d4f-4e5a-8b6c-9d0e1f2a3b4c'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_id',
          'agreement',
          'ip_address',
          'party_id',
          'revision',
          'signed_at',
          'signer_party_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A signed agreement between a party and Alpaca, as returned by\n`POST /v1/agreements`. Includes both per-party and per-account agreements.\n',
  })

export type SignedAgreement = Schema.Schema.Type<typeof SignedAgreementSchema>

export const TransferStatusSchema = Schema.Literals([
  'QUEUED',
  'APPROVAL_PENDING',
  'PENDING',
  'SENT_TO_CLEARING',
  'REJECTED',
  'CANCELED',
  'APPROVED',
  'COMPLETE',
  'RETURNED',
]).annotate({
  description:
    '- **QUEUED**\nTransfer is in queue to be processed.\n- **APPROVAL_PENDING**\nTransfer is pending approval.\n- **PENDING**\nTransfer is pending processing.\n- **SENT_TO_CLEARING**\nTransfer is being processed by the clearing firm.\n- **REJECTED**\nTransfer is rejected.\n- **CANCELED**\nClient initiated transfer cancellation.\n- **APPROVED**\nTransfer is approved.\n- **COMPLETE**\nTransfer is completed.\n- **RETURNED**\nThe bank issued an ACH return for the transfer.\n',
  jsonSchemaExamples: ['QUEUED'],
})

export type TransferStatus = Schema.Schema.Type<typeof TransferStatusSchema>

export const SimulatedIncomingWireSchema = Schema.Struct({
  account_number: Schema.String.annotate({
    description: 'Account number of the destination account.',
    jsonSchemaExamples: ['123456789'],
  }),
  amount: Schema.String.annotate({
    description: 'Amount of the incoming wire.',
    jsonSchemaExamples: ['1000'],
  }),
  batch_processed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Not currently populated. Always returns the zero time `0001-01-01T00:00:00Z`.',
    jsonSchemaExamples: ['0001-01-01T00:00:00Z'],
  }),
  correspondent: Schema.String.annotate({
    description: 'Your 4-character correspondent code.',
    jsonSchemaExamples: ['TEST'],
  }),
  create_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the incoming wire was created.',
    jsonSchemaExamples: ['2026-11-09T17:45:12.123456Z'],
  }),
  currency: CurrencySchema,
  delay_until: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The `delay_until` value from the request, or `null` if none was sent. Not used to delay processing.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The incoming wire ID.',
    jsonSchemaExamples: ['0b6c4a9e-2f4d-4b8a-9c1e-7f3d2a1b5c6d'],
  }),
  status: TransferStatusSchema,
  wire_instructions: Schema.String.annotate({
    description: 'The `wire_instructions` value from the request.',
    jsonSchemaExamples: ['FFC TEST-123456789'],
  }),
}).annotate({
  description:
    'A simulated incoming wire transfer created with `POST /v1/testing/incoming_wires`.\n\nAvailable in the sandbox environment only.',
})

export type SimulatedIncomingWire = Schema.Schema.Type<typeof SimulatedIncomingWireSchema>

export const SortOrderSchema = Schema.Literals(['ASC', 'DESC'])

export type SortOrder = Schema.Schema.Type<typeof SortOrderSchema>

export const StatusFundingEventSchema = Schema.Struct({
  account_id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Account UUID' }),
  at: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Timestamp of when the transfer status changed' }),
  correspondent: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 4, {
      expected: 'a string of at most 4 characters',
    }),
  ).annotate({ description: "Correspondent's code" }),
  entity_id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: "Entity's UUID" }),
  entity_type: Schema.Literals([
    'BankRelationship',
    'WireBank',
    'Transfer',
    'FundingWallet',
  ]).annotate({ description: 'Type of funding entity that `entity_id` identifies.' }),
  event_id: Schema.String.check(
    Schema.isULID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'lexically sortable, monotonically increasing character array' }),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Used when an a bank relationship is rejected, a wire bank is canceled, etc.',
    }),
  ),
  status_from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
    }),
  ),
  status_to: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'Valid values are based on entity type:\n- BankRelationship:\n  - QUEUED\n  - CANCEL_REQUESTED\n  - CANCEL_SENT\n  - CANCEL_FAILED\n  - PENDING\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- WireBank:\n  - QUEUED\n  - SENT_TO_CLEARING\n  - APPROVED\n  - CANCELED\n  - REJECTED\n- Transfer:\n  - QUEUED\n  - APPROVAL_PENDING\n  - CANCELED\n  - EXPIRED\n  - APPROVED\n  - REJECTED\n  - SENT_TO_CLEARING\n  - COMPLETE\n  - RETURNED\n- FundingWallet:\n  - active\n  - pending\n',
  }),
}).annotate({
  description:
    "Represents a change in a Funding entity's status, sent over the events streaming api. Currently, the supported entities are: bank relationships, bank wires, transfers and funding wallets.",
  jsonSchemaExamples: [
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

export type StatusFundingEvent = Schema.Schema.Type<typeof StatusFundingEventSchema>

export const SystemEventV2Schema = Schema.Struct({
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp of the event' }),
  description: Schema.String.annotate({
    description: 'The human readable description of the system event',
  }),
  event_id: Schema.String.check(Schema.isULID()).annotate({
    description: 'lexically sortable, monotonically increasing character array',
  }),
  system_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'the system date to which this system event belongs to' }),
  type: Schema.Literals(['eod_balances_ready', 'eod_positions_ready']).annotate({
    description: 'the machine readable type of the system event',
  }),
}).annotate({
  description:
    'Represents that system event had occurred and sent over the events streaming api.\n',
  jsonSchemaExamples: [
    {
      at: '2026-01-05T10:28:23.163857Z',
      description: 'End-of-day balances are now available.',
      event_id: '01F535Y1FVY8WZHE763HCNS8SZ',
      system_date: '2026-01-05',
      type: 'eod_balances_ready',
    },
  ],
})

export type SystemEventV2 = Schema.Schema.Type<typeof SystemEventV2Schema>

export const TokenizationIssuerSchema = Schema.Literals([
  'binance',
  'bitget',
  'coinbase',
  'ondo',
  'robinhood',
  'st0x',
  'xstocks',
]).annotate({ description: "The tokenized asset's issuer", jsonSchemaExamples: ['xstocks'] })

export type TokenizationIssuer = Schema.Schema.Type<typeof TokenizationIssuerSchema>

export const TokenizationNetworkSchema = Schema.Literals([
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
]).annotate({ description: "The token's blockchain network", jsonSchemaExamples: ['solana'] })

export type TokenizationNetwork = Schema.Schema.Type<typeof TokenizationNetworkSchema>

export const TokenizationMintCallbackSchema = Schema.Struct({
  client_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
    }),
  ),
  client_external_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided, matching the identifier used on the original mint request. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
      jsonSchemaDeprecated: true,
    }),
  ),
  network: Schema.optionalKey(TokenizationNetworkSchema),
  tokenization_request_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the tokenization request',
  }),
  tx_hash: Schema.String.annotate({
    description: 'Transaction hash of the completed request on the blockchain',
  }),
  wallet_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The wallet address to receive the tokenized asset' }),
  ),
})

export type TokenizationMintCallback = Schema.Schema.Type<typeof TokenizationMintCallbackSchema>

export const TokenizationMintRequestSchema = Schema.Struct({
  client_request_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.\n\nMust be at most 128 printable ASCII characters with no leading or trailing whitespace.',
    }),
  ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: Schema.String.annotate({
    description:
      'The underlying quantity to convert into the tokenized asset. It can be fractional.',
  }),
  underlying_symbol: Schema.String.annotate({ description: 'The underlying asset symbol' }),
  wallet_address: Schema.String.annotate({
    description: 'The wallet address to receive the tokenized asset',
  }),
})

export type TokenizationMintRequest = Schema.Schema.Type<typeof TokenizationMintRequestSchema>

export const TokenizationRequestStatusSchema = Schema.Literals([
  'pending',
  'rejected',
  'completed',
]).annotate({
  description: 'Status of the tokenization request',
  jsonSchemaExamples: ['completed'],
})

export type TokenizationRequestStatus = Schema.Schema.Type<typeof TokenizationRequestStatusSchema>

export const TokenizationMintResponseSchema = Schema.Struct({
  client_request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `client_request_id` supplied on the mint request. Omitted when none was supplied.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  issuer: TokenizationIssuerSchema,
  network: TokenizationNetworkSchema,
  qty: Schema.String.annotate({
    description: 'The quantity to convert for this tokenization request. It can be fractional.',
  }),
  status: TokenizationRequestStatusSchema,
  token_symbol: Schema.String.annotate({ description: 'The tokenized asset symbol' }),
  tokenization_request_id: Schema.String.annotate({
    description: 'Unique identifier of the tokenization request set by Alpaca',
  }),
  underlying_symbol: Schema.String.annotate({ description: 'The underlying asset symbol' }),
})

export type TokenizationMintResponse = Schema.Schema.Type<typeof TokenizationMintResponseSchema>

export const TokenizationRedeemRequestSchema = Schema.Struct({
  client_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Alpaca account ID (UUID) of the Authorized Participant. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.',
    }),
  ),
  client_external_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Customer's client identifier on the issuer's platform. Exactly one of `client_external_account_id` or `client_account_id` must be provided to identify the Authorized Participant whose account will receive the underlying asset. The deprecated `client_id` field is still accepted as an alias for `client_external_account_id` during the deprecation window.",
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nCustomer's client identifier on the issuer's platform.",
      jsonSchemaDeprecated: true,
    }),
  ),
  issuer_request_id: Schema.String.annotate({
    description: 'Unique identifier of the redemption request set by the issuer',
  }),
  network: TokenizationNetworkSchema,
  qty: Schema.String.annotate({
    description: 'The quantity to convert into the underlying asset. It can be fractional.',
  }),
  token_symbol: Schema.String.annotate({ description: 'The tokenized asset symbol' }),
  tx_hash: Schema.String.annotate({
    description: 'Transaction hash of the completed request on the blockchain',
  }),
  underlying_symbol: Schema.String.annotate({ description: 'The underlying asset symbol' }),
  wallet_address: Schema.String.annotate({
    description: 'The address where the redeemed tokens were originally held',
  }),
})

export type TokenizationRedeemRequest = Schema.Schema.Type<typeof TokenizationRedeemRequestSchema>

export const TokenizationRequestTypeSchema = Schema.Literals(['mint', 'redeem']).annotate({
  description: 'Tokenization request type',
  jsonSchemaExamples: ['mint'],
})

export type TokenizationRequestType = Schema.Schema.Type<typeof TokenizationRequestTypeSchema>

export const TokenizationRedeemResponseSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  issuer: TokenizationIssuerSchema,
  issuer_request_id: Schema.String.annotate({
    description: 'Unique identifier of the redemption request set by the issuer',
  }),
  network: TokenizationNetworkSchema,
  qty: Schema.String.annotate({
    description: 'The quantity to convert into the underlying asset. It can be fractional.',
  }),
  status: TokenizationRequestStatusSchema,
  token_symbol: Schema.String.annotate({ description: 'The tokenized asset symbol' }),
  tokenization_request_id: Schema.String.annotate({
    description: 'Unique identifier of the tokenization request set by Alpaca',
  }),
  tx_hash: Schema.String.annotate({
    description: 'Transaction hash of the completed request on the blockchain',
  }),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: Schema.String.annotate({ description: 'The underlying asset symbol' }),
  wallet_address: Schema.String.annotate({
    description: 'The address where the redeemed tokens were originally held',
  }),
})

export type TokenizationRedeemResponse = Schema.Schema.Type<typeof TokenizationRedeemResponseSchema>

export const TokenizationTransferStatusSchema = Schema.Literals([
  'pending',
  'completed',
  'rejected',
]).annotate({
  description:
    'Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.\n\n- `pending`: the shares have not moved yet.\n- `completed`: the shares have moved. Account activities can lag until after end-of-day posting.\n- `rejected`: the share transfer failed.\n\nReturned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation.',
  jsonSchemaExamples: ['completed'],
})

export type TokenizationTransferStatus = Schema.Schema.Type<typeof TokenizationTransferStatusSchema>

export const TokenizationRequestSchema = Schema.Struct({
  account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Deprecation notice:**\nUse `client_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nAlpaca account ID associated with this tokenization request.',
      jsonSchemaDeprecated: true,
    }),
  ),
  client_account_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Alpaca account UUID of the Authorized Participant associated with this tokenization request',
    }),
  ),
  client_external_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Issuer-side account identifier of the Authorized Participant associated with this tokenization request',
    }),
  ),
  client_request_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authorized Participant-supplied label associated with this tokenization request',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  fees: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Fees charged for this tokenization request',
    }),
  ),
  issuer: TokenizationIssuerSchema,
  issuer_account: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "**Deprecation notice:**\nUse `client_external_account_id` instead.\n\nSince: 2026-07-15\nSunset: 2027-02-28\n\n---\n\nIssuer's account ID associated with this tokenization request.",
      jsonSchemaDeprecated: true,
    }),
  ),
  issuer_request_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique identifier of the tokenization request set by the issuer',
    }),
  ),
  network: TokenizationNetworkSchema,
  qty: Schema.String.annotate({
    description: 'The quantity to convert for this tokenization request. It can be fractional.',
  }),
  status: TokenizationRequestStatusSchema,
  token_symbol: Schema.String.annotate({ description: 'The tokenized asset symbol' }),
  tokenization_request_id: Schema.String.annotate({
    description: 'Unique identifier of the tokenization request set by Alpaca',
  }),
  transfer_status: Schema.optionalKey(TokenizationTransferStatusSchema),
  tx_hash: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Transaction hash of the completed request on the blockchain',
    }),
  ),
  type: TokenizationRequestTypeSchema,
  underlying_symbol: Schema.String.annotate({ description: 'The underlying asset symbol' }),
  updated_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  wallet_address: Schema.String.annotate({
    description: 'The wallet address associated with this tokenization request',
  }),
})

export type TokenizationRequest = Schema.Schema.Type<typeof TokenizationRequestSchema>

export const TradeAccountSchema = Schema.Struct({
  account_blocked: Schema.Boolean.annotate({
    description: 'If true, the account activity by user is prohibited.',
    jsonSchemaExamples: [false],
  }),
  account_number: Schema.NullOr(Schema.String).annotate({
    description: 'The account number',
    jsonSchemaExamples: ['927584925'],
  }),
  accrued_fees: Schema.String.annotate({
    description: 'Accrued fees',
    jsonSchemaExamples: ['12345.6789'],
  }),
  admin_configurations: AdminConfigurationsSchema,
  balance_asof: Schema.String.annotate({
    description: 'The date of the snapshot for `last_*` fields',
    jsonSchemaExamples: ['2021-04-01'],
  }),
  buying_power: Schema.String.annotate({
    description:
      'Current available cash buying power. If multiplier = 2 then buying_power = max(equity-initial_margin(0) * 2). If multiplier = 1 then buying_power = cash.',
    jsonSchemaExamples: ['12345.6789'],
  }),
  cash: Schema.String.annotate({ description: 'Cash balance', jsonSchemaExamples: ['12345.6789'] }),
  cash_transferable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cash available for transfer (JNLC)',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  cash_withdrawable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cash available for withdrawal',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  clearing_broker: Schema.optionalKey(
    Schema.String.annotate({ description: 'Clearing broker', jsonSchemaExamples: ['Velox'] }),
  ),
  created_at: Schema.String.annotate({
    description: 'Timestamp this account was created at',
    jsonSchemaExamples: ['2021-03-01T13:28:49.270232Z'],
  }),
  crypto_status: AccountStatusSchema,
  currency: Schema.String.annotate({ description: 'Always USD', jsonSchemaExamples: ['USD'] }),
  effective_buying_power: Schema.String.annotate({
    description: 'Effective buying power (duplicate of buying power)',
    jsonSchemaExamples: ['12345.6789'],
  }),
  equity: Schema.String.annotate({
    description: 'cash + long_market_value + short_market_value',
    jsonSchemaExamples: ['12345.6789'],
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The account ID',
    jsonSchemaExamples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'],
  }),
  initial_margin: Schema.String.annotate({
    description: 'Reg T initial margin requirement (continuously updated value)',
    jsonSchemaExamples: ['12345.6789'],
  }),
  intraday_adjustments: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The intraday adjustment by non_trade_activities such as fund deposit/withdraw.\n',
      jsonSchemaExamples: ['0'],
    }),
  ),
  last_buying_power: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of buying_power as of previous trading day at 16:00:00 ET',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  last_cash: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of all cash as of previous trading day at 16:00:00 ET',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  last_equity: Schema.String.annotate({
    description: 'Equity as of previous trading day at 16:00:00 ET',
    jsonSchemaExamples: ['12345.6789'],
  }),
  last_initial_margin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of Reg T margin as of previous trading day at 16:00:00 ET',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  last_long_market_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of all long positions as of previous trading day at 16:00:00 ET',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  last_maintenance_margin: Schema.String.annotate({
    description: 'Maintenance margin requirement on the previous trading day',
    jsonSchemaExamples: ['12345.6789'],
  }),
  last_options_buying_power: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of option buying power as of previous trading day at 16:00:00 ET',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  last_regt_buying_power: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of Reg T buying power as of previous trading day at 16:00:00 ET',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  last_short_market_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Value of all short positions as of previous trading day at 16:00:00 ET',
      jsonSchemaExamples: ['0'],
    }),
  ),
  long_market_value: Schema.String.annotate({
    description: 'Real-time MtM value of all long positions held in the account',
    jsonSchemaExamples: ['12345.6789'],
  }),
  maintenance_margin: Schema.String.annotate({
    description: 'Maintenance margin requirement (continuously updated value)',
    jsonSchemaExamples: ['12345.6789'],
  }),
  memoposts: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Outstanding memopost value',
      jsonSchemaExamples: ['100'],
    }),
  ),
  multiplier: Schema.String.annotate({
    description:
      'Effective buying power multiplier for the account, as a decimal string. Public configuration values are "1", "2", and "4"; other decimal values set by Alpaca may also be returned.',
    jsonSchemaExamples: ['2'],
  }),
  non_marginable_buying_power: Schema.String.annotate({
    description: 'Non-marginable buying power (currently used for only crypto trading)',
    jsonSchemaExamples: ['12345.6789'],
  }),
  options_approved_level: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description:
        'The options trading level that was approved for this account.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
      jsonSchemaExamples: [3],
    }),
  ),
  options_buying_power: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your buying power for options trading',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  options_trading_level: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description:
        'The effective options trading level of the account.\nThis is the minimum between account options_approved_level and account configurations max_options_trading_level.\n0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
      jsonSchemaExamples: [3],
    }),
  ),
  pending_reg_taf_fees: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pending regulatory fees for the account.',
      jsonSchemaExamples: ['0.01'],
    }),
  ),
  pending_transfer_out: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cash pending transfer out',
      jsonSchemaExamples: ['12345.6789'],
    }),
  ),
  portfolio_value: Schema.String.annotate({
    description:
      'Total value of cash + holding positions. (This field is deprecated. It is equivalent to the equity field.)',
    jsonSchemaExamples: ['12345.6789'],
  }),
  position_market_value: Schema.String.annotate({
    description: 'Real-time MtM value of all the positions held in the account',
    jsonSchemaExamples: ['0'],
  }),
  previous_close: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Previous sessions close time',
      jsonSchemaExamples: ['2021-04-01T19:00:00-04:00'],
    }),
  ),
  regt_buying_power: Schema.String.annotate({
    description:
      "User's buying power under Regulation T (excess equity - (equity - margin value) - * margin multiplier)",
    jsonSchemaExamples: ['12345.6789'],
  }),
  short_market_value: Schema.String.annotate({
    description: 'Real-time MtM value of all short positions held in the account',
    jsonSchemaExamples: ['0'],
  }),
  shorting_enabled: Schema.Boolean.annotate({
    description: 'Flag to denote whether or not the account is permitted to short',
    jsonSchemaExamples: [false],
  }),
  sma: Schema.String.annotate({
    description:
      'Value of Special Memorandum Account (will be used at a later date to provide additional buying_power)',
    jsonSchemaExamples: ['12345.6789'],
  }),
  status: AccountStatusSchema,
  trade_suspended_by_user: Schema.Boolean.annotate({
    description: 'If true, the account is not allowed to place orders.',
    jsonSchemaExamples: [false],
  }),
  trading_blocked: Schema.Boolean.annotate({
    description: 'If true, the account is not allowed to place orders.',
    jsonSchemaExamples: [false],
  }),
  transfers_blocked: Schema.Boolean.annotate({
    description: 'If true, the account is not allowed to request money transfers.',
    jsonSchemaExamples: [false],
  }),
  user_configurations: Schema.optionalKey(
    Schema.Union([AccountConfigurationsSchema, Schema.Null]).annotate({
      description:
        'Custom user-level configuration overrides for this account.\n\nThis field is always present in the response, but its value will be `null` until user-level configurations have been explicitly set for the account.',
    }),
  ),
}).annotate({
  description:
    'This is an extended version of the Account model found [in the trading api](https://alpaca.markets/docs/api-references/trading-api/account/#account-entity).\n\nExtra data has been added that would be useful for brokers.',
  jsonSchemaExamples: [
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

export type TradeAccount = Schema.Schema.Type<typeof TradeAccountSchema>

export const TradeUpdateEventTypeSchema = Schema.Literals([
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
]).annotate({
  description:
    '**Common events**\n\nThese are the events that are the expected results of actions you may have taken by sending API requests.\n\nThe meaning of the `timestamp` field changes for each type; the meanings have been specified here for which types the\ntimestamp field will be present.\n\n- `accepted`: Sent when an order is received and accepted by Alpaca.\n- `new`: Sent when an order has been routed to exchanges for execution.\n- `fill`: Sent when your order has been completely filled.\n  - `timestamp`: The time at which the order was filled.\n- `partial_fill`: Sent when a number of shares less than the total remaining quantity on your order has been filled.\n  - `timestamp`: The time at which the shares were filled.\n- `canceled`: Sent when the order transitions to the `canceled` state. This can be triggered by a user-submitted cancel request, by Alpaca as part of automated processing (e.g. corporate-action sweeps, aged-GTC expiration, overnight-session lifecycle), or by an upstream execution venue. When Alpaca populates a machine-readable cause, it is exposed on the top-level `reason` field — see the `reason` property on `TradeUpdateEventV2` for known values (e.g. `CORPORATE_ACTION`).\n  - `timestamp`: The time at which the order was canceled.\n- `expired`: Sent when an order has reached the end of its lifespan, as determined by the order\'s time in force value.\n  - `timestamp`: The time at which the order expired.\n- `done_for_day`: Sent when the order is done executing for the day, and will not receive further updates until the next trading day.\n- `replaced`: Sent when your requested replacement of an order is processed.\n  - `timestamp`: The time at which the order was replaced.\n\n**Rarer events**\n\nThese are events that may rarely be sent due to unexpected circumstances on the exchanges. It is unlikely you will need to design your code around them, but you may still wish to account for the possibility that they will occur.\n\n- `rejected`: Sent when your order has been rejected.\n  - `timestamp`: The time at which the rejection occurred.\n- `pending_new`: Sent when the order has been received by Alpaca and routed to the exchanges, but has not yet been accepted for execution.\n- `stopped`: Sent when your order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred.\n- `pending_cancel`: Sent when the order is awaiting cancellation. Most cancellations will occur without the order entering this state.\n- `pending_replace`: Sent when the order is awaiting replacement.\n- `calculated`: Sent when the order has been completed for the day - it is either `filled` or `done_for_day` - but remaining settlement calculations are still pending.\n- `suspended`: Sent when the order has been suspended and is not eligible for trading.\n- `order_replace_rejected`: Sent when the order replace has been rejected.\n- `order_cancel_rejected`: Sent when the order cancel has been rejected.\n- `trade_bust`: Sent when a previously reported execution has been canceled ("busted") by the upstream exchange.\n- `trade_correct`: Sent when a previously reported trade has been corrected. For example, the exchange may have updated the price, quantity, or another execution parameter after the trade was initially reported.\n- `restated`: Sent when the order is manually modified.\n',
})

export type TradeUpdateEventType = Schema.Schema.Type<typeof TradeUpdateEventTypeSchema>

export const TradeUpdateEventV2LegSchema = Schema.Struct({
  commission: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The commission charged on this leg\'s execution. On a `trade_bust` event it is negative, refunding the busted execution\'s commission.\n\nOmitted when the execution carries no commission, such as on an equity leg. A zero commission is sent as `"0"`.\n\nA later event can list the same execution again, so key commissions by `execution_id` instead of adding up every event.',
      jsonSchemaExamples: ['0.65'],
    }),
  ),
  execution_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.',
    }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Order UUID' }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({ description: 'The average price per share for this event.' }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount of shares filled for this event' }),
  ),
  symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Symbol of an asset' })),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp of this event leg\n' }),
  ),
}).annotate({ description: 'Represents filled qty/price and commission of legs.' })

export type TradeUpdateEventV2Leg = Schema.Schema.Type<typeof TradeUpdateEventV2LegSchema>

export const TradeUpdateEventV2Schema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isUUID(),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Account UUID' }),
  ),
  at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'Timestamp of event' }),
  ),
  event: Schema.optionalKey(TradeUpdateEventTypeSchema),
  event_id: Schema.optionalKey(
    Schema.String.check(Schema.isULID()).annotate({
      description: 'lexically sortable, monotonically increasing character array',
    }),
  ),
  execution_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Corresponding execution of an order. If an order gets filled over two executions (a partial_fill for example), you will receive two events with different IDs.\nNot present for `MultilegOptions`\n',
    }),
  ),
  legs: Schema.optionalKey(
    Schema.Array(TradeUpdateEventV2LegSchema).annotate({
      description:
        'Only present when event is for `MultilegOptions`. Represents filled qty/price and commission of legs.\n',
    }),
  ),
  order: Schema.optionalKey(OrderSchema),
  position_qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only present when event is either `fill` or `partial_fill` other than `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
    }),
  ),
  position_qtys: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only present when event is either `fill` or `partial_fill` for `MultilegOptions`. The size of your total position, after this fill event, in shares. Positive for long positions, negative for short positions.\n',
    }),
  ),
  previous_execution_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'ID of the original execution that was busted or corrected (present only in trade_bust and trade_correct events).',
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only present when event is either `fill` or `partial_fill`. The average price per share at which the order was filled.',
    }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only present when event is either `fill`, `partial_fill`, `trade_bust` and `trade_correct`. The amount of shares this Trade order was for. <br /> For `trade_bust` events, the qty field may be negative, representing a reversal of the original quantity.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "Machine-readable code that explains **why** the event occurred. Only present when a reason applies; omitted from routine lifecycle events such as `new`, `fill`, and `partial_fill`.\n\nKnown values:\n\n| Value | Event(s) | Meaning |\n| --- | --- | --- |\n| `CORPORATE_ACTION` | `canceled` | Alpaca canceled the order internally because the underlying is scheduled for a mandatory corporate action other than a cash dividend (e.g. reverse split, symbol/CUSIP change, merger, liquidation). Emitted by the overnight-session lifecycle and, where enabled by Alpaca, the daytime GTC corporate-action sweep. Not emitted when the cancel is routed to the upstream venue instead (e.g. day-session, `extended_hours=false`, agency- or mixed-capacity orders); those `canceled` events carry the venue's own text in `reason` if any. |\n| `TOO_LATE_TO_CANCEL` | `order_cancel_rejected`, `order_replace_rejected` | The cancel or replace request arrived after the order had already reached a terminal state (typically `filled`). |\n| `TRADE_BUST` | `trade_bust` | Alpaca operations replayed or synthesized a bust of a previously reported execution. Busts that originate from the upstream venue surface the venue's own text in `reason` (or omit it entirely), so consumers should not rely on `TRADE_BUST` alone to identify all busts — key on the `event` field (`trade_bust`) for that. |\n\nFree-form strings may also appear in `reason`. In particular, `canceled`, `trade_bust`, and `trade_correct` events originating from the upstream venue carry the venue's own text field (when the venue provides one) rather than an Alpaca-defined code. Consumers should tolerate unknown values and, where they need to distinguish cases, key on `event` first and use `reason` as a secondary hint.\n",
      jsonSchemaExamples: ['CORPORATE_ACTION'],
    }),
  ),
  settle_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'Settlement date of the trade in format `YYYY-MM-DD` for `fill` and `partial_fill` events',
      jsonSchemaExamples: ['2026-03-03'],
    }),
  ),
  swap_rate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Only present for `local currency trading account` or `crypto asset trade` when event is either `fill` or `partial_fill`. The swap rate at which the current trade was filled.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Has various different meanings depending on the value of `event`, please see the [Trading Events](https://alpaca.markets/docs/api-references/broker-api/events/#trade-events)\nEnum in the documentation or the TradeUpdateEventType model for more details on when it means different things.\n',
    }),
  ),
}).annotate({
  description: 'Represents an update to an order/trade, sent over the events streaming api.',
})

export type TradeUpdateEventV2 = Schema.Schema.Type<typeof TradeUpdateEventV2Schema>

export const TransactionSchema = Schema.Struct({
  account_id: Schema.optionalKey(Schema.String.annotate({ description: 'The ledger ID' })),
  account_name: Schema.optionalKey(Schema.String.annotate({ description: 'The ledger name' })),
  account_no: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ledger account number' }),
  ),
  amount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total amount of the transaction' }),
  ),
  balance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Ending balance after the transaction has been applied',
    }),
  ),
  contra_account_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contra account of transaction' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Plain text overview of the transaction' }),
  ),
  entry_type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of transaction' })),
  system_date: Schema.optionalKey(Schema.String.annotate({ description: 'Date of transaction' })),
}).annotate({
  jsonSchemaExamples: [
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

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const TransferIRADetailsSchema = Schema.Struct({
  distribution_reason: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['normal'] }),
  ),
  fed_withholding_amount: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['102.5'] }),
  ),
  fed_withholding_pct: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['10.25'] }),
  ),
  state_withholding_amount: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['97.5'] }),
  ),
  state_withholding_pct: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['9.75'] }),
  ),
  tax_year: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2024'] })),
})

export type TransferIRADetails = Schema.Schema.Type<typeof TransferIRADetailsSchema>

export const TransferSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The account ID' }),
  additional_information: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Additional information. Only applies when type = "wire".',
    }),
  ),
  amount: Schema.String.annotate({ description: 'Must be > 0.00' }),
  bank_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the Bank, only present if type = "wire"',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when transfer was created' }),
  direction: TransferDirectionSchema,
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when transfer expires' }),
  ),
  fee: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Fee amount to be collected. Only applies when type = "wire".',
    }),
  ),
  fee_payment_method: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Either "user" or "invoice". Only applies when type = "wire".',
    }),
  ),
  hold_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The transfer ID' }),
  instant_amount: Schema.optionalKey(Schema.String),
  ira: Schema.optionalKey(TransferIRADetailsSchema),
  reason: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Cause of the status' }),
  ),
  relationship_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ACH relationship ID only present if type = "ach"',
    }),
  ),
  requested_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Must be > 0.00. Only applies when type = "wire".',
    }),
  ),
  status: TransferStatusSchema,
  type: TransferTypeSchema,
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when transfer was updated' }),
  ),
}).annotate({
  description:
    "Transfers allow you to transfer money/balance into your end customers' account (deposits) or out (withdrawal).\n\n[Main docs here](https://alpaca.markets/docs/api-references/broker-api/funding/transfers/#the-transfer-object)",
  jsonSchemaExamples: [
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

export type Transfer = Schema.Schema.Type<typeof TransferSchema>

export const TransferStatusFromSchema = Schema.Union([
  TransferStatusSchema,
  Schema.Literal(''),
]).annotate({
  description:
    'Previous transfer status in stream status-change events. Empty string is used for the initial status-change event when there is no previous status.',
})

export type TransferStatusFrom = Schema.Schema.Type<typeof TransferStatusFromSchema>

export const TransferStatusEventSchema = Schema.Struct({
  account_id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Account UUID' }),
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Timestamp of when the transfer status changed' }),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Monotonically increasing 64-bit integer not available to new partners, and for backward compatibility purposes only; use `event_ulid` as the stable identifier where possible\n',
    }),
  ),
  event_ulid: Schema.String.check(Schema.isULID()).annotate({
    description: 'lexically sortable, monotonically increasing character array',
  }),
  status_from: TransferStatusFromSchema,
  status_to: TransferStatusSchema,
  transfer_id: Schema.String.check(
    Schema.isUUID(),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Transfer UUID' }),
}).annotate({
  description: "Represents a change in a Transfer's status, sent over the events streaming api.",
  jsonSchemaExamples: [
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

export type TransferStatusEvent = Schema.Schema.Type<typeof TransferStatusEventSchema>

export const TravelRuleValidationErrorCodeSchema = Schema.Literals([
  'INVALID_DATA',
  'UNKNOWN_VASP',
  'ADDRESS_BELONGS_TO_VASP',
  'TRAVEL_RULE_ACTION_REQUIRED',
  'BENEFICIARY_NAME_REQUIRED',
]).annotate({
  description: 'Machine-readable code identifying the travel rule validation failure.',
  jsonSchemaExamples: ['BENEFICIARY_NAME_REQUIRED'],
})

export type TravelRuleValidationErrorCode = Schema.Schema.Type<
  typeof TravelRuleValidationErrorCodeSchema
>

export const TravelRuleFieldOptionSchema = Schema.Struct({
  description: Schema.String,
  value: Schema.String,
}).annotate({
  description: 'Allowed value for a travel rule field that accepts a fixed set of choices.',
})

export type TravelRuleFieldOption = Schema.Schema.Type<typeof TravelRuleFieldOptionSchema>

export const TravelRuleRequiredFieldSchema = Schema.Struct({
  description: Schema.String,
  field: Schema.String,
  options: Schema.optionalKey(
    Schema.NullOr(Schema.Array(TravelRuleFieldOptionSchema)).annotate({
      description: "List of valid choices for 'enum' types. Null for simple strings or booleans.",
    }),
  ),
  value_type: Schema.Literals(['string', 'bool']),
}).annotate({ description: 'Request field required to complete a travel rule action.' })

export type TravelRuleRequiredField = Schema.Schema.Type<typeof TravelRuleRequiredFieldSchema>

export const TravelRuleNextActionSchema = Schema.Struct({
  description: Schema.String,
  name: Schema.String,
  required_fields: Schema.optionalKey(Schema.Array(TravelRuleRequiredFieldSchema)),
  type: Schema.Literals(['REQUIRED', 'ONE_OF']),
}).annotate({ description: 'Action the client must take to satisfy travel rule requirements.' })

export type TravelRuleNextAction = Schema.Schema.Type<typeof TravelRuleNextActionSchema>

export const TravelRuleValidationErrorSchema = Schema.Struct({
  error_code: TravelRuleValidationErrorCodeSchema,
  message: Schema.String.annotate({
    jsonSchemaExamples: [
      "Please provide the beneficiary's name. Select one of the following options.",
    ],
  }),
  next_actions: Schema.Array(TravelRuleNextActionSchema).annotate({
    description: 'A list of actions to be taken to fulfill information requirements.',
    jsonSchemaExamples: [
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
}).annotate({
  description: 'Travel rule validation failure and the actions required to correct it.',
})

export type TravelRuleValidationError = Schema.Schema.Type<typeof TravelRuleValidationErrorSchema>

export const WalletErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.String.annotate({ jsonSchemaExamples: ['travel_rule_info is missing'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ description: 'A wallet error response.' })

export type WalletError = Schema.Schema.Type<typeof WalletErrorSchema>

export const TravelRuleErrorResponseSchema = Schema.Union([
  TravelRuleValidationErrorSchema,
  WalletErrorSchema,
]).annotate({ description: 'A wallet or travel rule validation error.' })

export type TravelRuleErrorResponse = Schema.Schema.Type<typeof TravelRuleErrorResponseSchema>

export const TravelRuleManualEntrySchema = Schema.Struct({
  vasp_name: Schema.String.annotate({
    description: 'The name of the receiving exchange.',
    jsonSchemaExamples: ['Alpaca'],
  }),
  vasp_website: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: "The receiving exchange's website.",
    jsonSchemaExamples: ['https://alpaca.markets'],
  }),
}).annotate({
  description: 'Information about a beneficiary VASP that is not available in the VASP directory.',
})

export type TravelRuleManualEntry = Schema.Schema.Type<typeof TravelRuleManualEntrySchema>

export const TravelRuleInfoSchema = Schema.Struct({
  beneficiary_country_of_residence: Schema.optionalKey(
    Schema.String.annotate({
      description: "ISO 3166-1 country code for the beneficiary's country of residence.",
      jsonSchemaExamples: ['US'],
    }),
  ),
  beneficiary_entity_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: "The beneficiary's legal entity name (required for legal entities)",
      jsonSchemaExamples: ['Alpaca Crypto LLC'],
    }),
  ),
  beneficiary_family_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: "The beneficiary's last name (required for natural persons)",
      jsonSchemaExamples: ['Doe'],
    }),
  ),
  beneficiary_geographic_address_building_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "Building number in the beneficiary's geographic address.",
      jsonSchemaExamples: ['1'],
    }),
  ),
  beneficiary_geographic_address_country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address.",
      jsonSchemaExamples: ['US'],
    }),
  ),
  beneficiary_geographic_address_post_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "Postal code in the beneficiary's geographic address.",
      jsonSchemaExamples: ['10001'],
    }),
  ),
  beneficiary_geographic_address_street_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Street name in the beneficiary's geographic address.",
      jsonSchemaExamples: ['Main Street'],
    }),
  ),
  beneficiary_geographic_address_town_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Town or city in the beneficiary's geographic address.",
      jsonSchemaExamples: ['New York'],
    }),
  ),
  beneficiary_given_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: "The beneficiary's first name (required for natural persons)",
      jsonSchemaExamples: ['John'],
    }),
  ),
  beneficiary_is_self_hosted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Beneficiary is receiving funds to a self-hosted / non-custodial wallet',
      jsonSchemaExamples: [true],
    }),
  ),
  beneficiary_manual_entry: Schema.optionalKey(TravelRuleManualEntrySchema),
  beneficiary_vasp_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^did:[a-zA-Z0-9]*:.*$/)).annotate({
      description: "The W3C Decentralized Identifier (DID) representing the beneficiary's VASP.",
      jsonSchemaExamples: ['did:ethr:0xf1c002f9e7ca88018d6dcf1e86403fb2f5f055f4'],
    }),
  ),
}).annotate({
  description:
    'Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided.',
})

export type TravelRuleInfo = Schema.Schema.Type<typeof TravelRuleInfoSchema>

export const UnexpectedErrorSchema = Schema.Struct({
  error: Schema.String,
  message: Schema.String,
}).annotate({
  description: 'Returned when request handling stops unexpectedly. This body has no numeric code.',
})

export type UnexpectedError = Schema.Schema.Type<typeof UnexpectedErrorSchema>

export const UpdateOrderRequestSchema = Schema.Struct({
  advanced_instructions: Schema.optionalKey(AdvancedInstructionsSchema),
  client_order_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters)',
      jsonSchemaExamples: ['61e69015-8549-4bfd-b9c3-01e75843f47d'],
    }),
  ),
  limit_price: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required if original order's `type` field was `limit` or `stop_limit`.\nIn case of `mleg`, the limit_price parameter is expressed with the following notation:\n- A positive value indicates a debit, representing a cost or payment to be made.\n- A negative value signifies a credit, reflecting an amount to be received.",
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  notional: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class.\nMutually exclusive with `qty` on the same replace request.',
      jsonSchemaExamples: ['750'],
    }),
  ),
  qty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'You can only patch full shares for now.\n\nQty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead.\nIn case of multi-leg orders represents the number of units to trade of this strategy.',
      jsonSchemaExamples: ['4'],
    }),
  ),
  stop_price: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required if original order's `type` field was stop or stop_limit",
      jsonSchemaExamples: ['3.14'],
    }),
  ),
  time_in_force: Schema.optionalKey(TimeInForceSchema),
  trail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The new value of the trail_price or trail_percent',
      jsonSchemaExamples: ['3.14'],
    }),
  ),
}).annotate({
  description:
    'Represents the fields that are editable in an order replace/update call.\n\nNote: client_order_id is currently not editable on its own, one of the other fields must be changed at the same time to effectively replace the order.\n\nNote: `commission`, `commission_type`, and `commission_bps` are not editable. They are ignored on a replace request and have no effect.\n\nNote: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all.',
})

export type UpdateOrderRequest = Schema.Schema.Type<typeof UpdateOrderRequestSchema>

export const UpdateWhitelistedAddressTravelRuleInfoRequestSchema = Schema.Struct({
  travel_rule_info: TravelRuleInfoSchema,
}).annotate({ description: 'Travel rule information to associate with a whitelisted address.' })

export type UpdateWhitelistedAddressTravelRuleInfoRequest = Schema.Schema.Type<
  typeof UpdateWhitelistedAddressTravelRuleInfoRequestSchema
>

export const WatchlistSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the account that owns this watchlist.\n',
  }),
  assets: Schema.optionalKey(
    Schema.Array(AssetSchema).annotate({
      description: 'The contents of the watchlist, in the order as registered',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When watchlist was created' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the watchlist itself.\n',
  }),
  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)).annotate({
    description: 'User friendly Name of watchlist',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When watchlist was last updated' }),
}).annotate({
  description:
    'Represents a set of securities observed by a user.\n\nAn option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list.\n',
})

export type Watchlist = Schema.Schema.Type<typeof WatchlistSchema>

export const WatchlistWithoutAssetSchema = Schema.Struct({
  account_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the account that owns this watchlist.\n',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When watchlist was created' }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the watchlist itself.\n',
  }),
  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)).annotate({
    description: 'User friendly Name of watchlist',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When watchlist was last updated' }),
}).annotate({ description: 'Represents a set of securities observed by a user.' })

export type WatchlistWithoutAsset = Schema.Schema.Type<typeof WatchlistWithoutAssetSchema>

export const WhitelistedAddressSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: 'The whitelisted address' })),
  asset: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Symbol of underlying asset for the whitelisted address',
    }),
  ),
  chain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Underlying network this address represents' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp (RFC3339) of account creation.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID for whitelisted address' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['APPROVED', 'PENDING']).annotate({
      description:
        'Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED.',
    }),
  ),
  travel_rule_info: Schema.optionalKey(
    TravelRuleInfoSchema.annotate({
      description: 'Travel rule information associated with the whitelisted address.',
    }),
  ),
})

export type WhitelistedAddress = Schema.Schema.Type<typeof WhitelistedAddressSchema>

export const BicSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z0-9]{11}$/),
  Schema.makeFilter((input) => [...input].length === 11, { expected: 'a string of 11 characters' }),
).annotate({
  description: 'Business Identifier Code (BIC/SWIFT).',
  jsonSchemaExamples: ['IRVTUS3NXXX'],
})

export type Bic = Schema.Schema.Type<typeof BicSchema>

export const BondStatusSchema = Schema.Literals([
  'outstanding',
  'matured',
  'pre_issuance',
]).annotate({ description: 'Status of the bond.' })

export type BondStatus = Schema.Schema.Type<typeof BondStatusSchema>

export const CalendarDaySchema = Schema.Struct({
  core_end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The end time of the core market session.',
    jsonSchemaExamples: ['2025-01-02T16:00:00-05:00'],
  }),
  core_start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start time of the core market session.',
    jsonSchemaExamples: ['2025-01-02T09:30:00-05:00'],
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date of the calendar day.', jsonSchemaExamples: ['2025-01-02'] }),
  lunch_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The end time of the lunch session.' }),
  ),
  lunch_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The start time of the lunch session.' }),
  ),
  post_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end time of the after-hours session.',
      jsonSchemaExamples: ['2025-01-02T20:00:00-05:00'],
    }),
  ),
  post_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start time of the after-hours session.',
      jsonSchemaExamples: ['2025-01-02T16:00:00-05:00'],
    }),
  ),
  pre_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The end time of the pre-market session.',
      jsonSchemaExamples: ['2025-01-02T09:30:00-05:00'],
    }),
  ),
  pre_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The start time of the pre-market session.',
      jsonSchemaExamples: ['2025-01-02T04:00:00-05:00'],
    }),
  ),
  settlement_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The settlement date.', jsonSchemaExamples: ['2025-01-03'] }),
  ),
}).annotate({ description: 'A calendar day.' })

export type CalendarDay = Schema.Schema.Type<typeof CalendarDaySchema>

export const CallTypeSchema = Schema.Literals([
  'ordinary',
  'make_whole',
  'regulatory',
  'special',
]).annotate({
  description:
    'The type of call on the bond refers to one of a variety of circumstances under which a callable bond may be called.',
})

export type CallType = Schema.Schema.Type<typeof CallTypeSchema>

export const MarketAcronymSchema = Schema.String.annotate({
  description: 'The acronym of the market.',
  jsonSchemaExamples: ['NYSE'],
})

export type MarketAcronym = Schema.Schema.Type<typeof MarketAcronymSchema>

export const MicSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z0-9]{4}$/),
  Schema.makeFilter((input) => [...input].length === 4, { expected: 'a string of 4 characters' }),
).annotate({ description: 'Market identifier code (ISO 10383).', jsonSchemaExamples: ['XNYS'] })

export type Mic = Schema.Schema.Type<typeof MicSchema>

export const MarketNameSchema = Schema.String.annotate({
  description: 'The full name of the market.',
  jsonSchemaExamples: ['New York Stock Exchange'],
})

export type MarketName = Schema.Schema.Type<typeof MarketNameSchema>

export const MarketTimezoneSchema = Schema.String.annotate({
  description: 'The timezone of the market.',
  jsonSchemaExamples: ['America/New_York'],
})

export type MarketTimezone = Schema.Schema.Type<typeof MarketTimezoneSchema>

export const PublicMarketSchema = Schema.Struct({
  acronym: MarketAcronymSchema,
  bic: Schema.optionalKey(BicSchema),
  mic: Schema.optionalKey(MicSchema),
  name: MarketNameSchema,
  timezone: MarketTimezoneSchema,
}).annotate({ description: 'A market.' })

export type PublicMarket = Schema.Schema.Type<typeof PublicMarketSchema>

export const PhaseSchema = Schema.Literals(['closed', 'pre', 'core', 'lunch', 'post'])

export type Phase = Schema.Schema.Type<typeof PhaseSchema>

export const ClockSchema = Schema.Struct({
  is_market_day: Schema.Boolean.annotate({ description: 'Whether the clock is on a market day.' }),
  market: PublicMarketSchema,
  next_market_close: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Next market close timestamp' }),
  next_market_open: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Next market open timestamp' }),
  phase: PhaseSchema,
  phase_until: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The end of the current phase.' }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time on the clock.' }),
})

export type Clock = Schema.Schema.Type<typeof ClockSchema>

export const ClockRespSchema = Schema.Struct({ clocks: Schema.Array(ClockSchema) }).annotate({
  description: 'Clock response.',
})

export type ClockResp = Schema.Schema.Type<typeof ClockRespSchema>

export const CouponFrequencySchema = Schema.Literals([
  'annual',
  'semi_annual',
  'quarterly',
  'monthly',
  'zero',
]).annotate({ description: 'How often the coupon is paid' })

export type CouponFrequency = Schema.Schema.Type<typeof CouponFrequencySchema>

export const CouponTypeSchema = Schema.Literals(['fixed', 'floating', 'zero']).annotate({
  description: 'The type of the coupon rate',
})

export type CouponType = Schema.Schema.Type<typeof CouponTypeSchema>

export const DayCountSchema = Schema.Literals([
  'A/360',
  'A/365',
  '30/360',
  '30/365',
  'A/A',
  '30E/360',
  'B/252',
  'A/364',
]).annotate({
  description:
    'The day count convention used to calculate accrued interest.\n\n- `A/360`: calculates the daily interest using a 360-day year and then multiplies that by the actual number of days in each time period.\n- `A/365`: calculates the daily interest using a 365-day year and then multiplies that by the actual number of days in each time period.\n- `30/360`: calculates the daily interest using a 360-day year and then multiplies that by 30 (standardized month).\n- `30/365`: calculates the daily interest using a 365-day year and then multiplies that by 30 (standardized month).\n- `A/A`: calculates the daily interest using the actual number of days in the year and then multiplies that by the actual number of days in each time period.\n- `30E/360`: number of days equals to the actual number of days (for February). If the start date or the end date of the period is the 31st of a month, that date is set to the 30th. The number of days in a year is 360.\n- `B/252`: calculates the daily interest using a 252-business-day year and then multiplies that by the actual number of days in each time period.\n- `A/364`: calculates the daily interest using a 364-day year and then multiplies that by the actual number of days in each time period.\n',
})

export type DayCount = Schema.Schema.Type<typeof DayCountSchema>

export const LegacyCalendarDaySchema = Schema.Struct({
  close: Schema.String.annotate({
    description: 'The time the market closes at on this date in HH:MM format.',
    jsonSchemaExamples: ['16:00'],
  }),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'Date string in YYYY-MM-DD format.',
    jsonSchemaExamples: ['2025-01-02'],
  }),
  open: Schema.String.annotate({
    description: 'The time the market opens at on this date in HH:MM format.',
    jsonSchemaExamples: ['09:30'],
  }),
  session_close: Schema.String.annotate({
    description: 'The time the session closes at on this date in HHMM format.',
    jsonSchemaExamples: ['2000'],
  }),
  session_open: Schema.String.annotate({
    description: 'The time the session opens at on this date in HHMM format.',
    jsonSchemaExamples: ['0400'],
  }),
  settlement_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'Date string in YYYY-MM-DD format. Representing the settlement date for the trade date.',
    jsonSchemaExamples: ['2025-01-03'],
  }),
}).annotate({ description: 'A calendar day.' })

export type LegacyCalendarDay = Schema.Schema.Type<typeof LegacyCalendarDaySchema>

export const LegacyClockSchema = Schema.Struct({
  is_open: Schema.Boolean.annotate({ description: 'Whether or not the market is open.' }),
  next_close: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Next market close timestamp.' }),
  next_open: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Next market open timestamp.' }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Current timestamp.' }),
}).annotate({
  jsonSchemaExamples: [
    {
      is_open: true,
      next_close: '2025-06-24T16:00:00-04:00',
      next_open: '2025-06-25T09:30:00-04:00',
      timestamp: '2025-06-24T14:15:22-04:00',
    },
  ],
})

export type LegacyClock = Schema.Schema.Type<typeof LegacyClockSchema>

export const LegacyPublicCalendarRespSchema = Schema.Array(LegacyCalendarDaySchema)

export type LegacyPublicCalendarResp = Schema.Schema.Type<typeof LegacyPublicCalendarRespSchema>

export const MarketSchema = Schema.Literals([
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
]).annotate({ description: 'The market identifier (MIC, BIC, or acronym).' })

export type Market = Schema.Schema.Type<typeof MarketSchema>

export const PublicCalendarRespSchema = Schema.Struct({
  calendar: Schema.Array(CalendarDaySchema).annotate({ description: 'The market calendar.' }),
  market: PublicMarketSchema,
}).annotate({ description: 'Calendar response.' })

export type PublicCalendarResp = Schema.Schema.Type<typeof PublicCalendarRespSchema>

export const SpOutlookSchema = Schema.Literals([
  'positive',
  'negative',
  'developing',
  'stable',
  'not_rated',
  'not_meaningful',
]).annotate({
  description:
    "A Standard & Poor's rating outlook indicates S&P's view regarding the potential direction of a long-term credit rating over the intermediate term (2 years for investment grade, 1 year for speculative grade)",
})

export type SpOutlook = Schema.Schema.Type<typeof SpOutlookSchema>

export const TreasurySubtypeSchema = Schema.Literals([
  'bond',
  'bill',
  'note',
  'strips',
  'tips',
  'floating',
]).annotate({ description: 'The subtype of the treasury.' })

export type TreasurySubtype = Schema.Schema.Type<typeof TreasurySubtypeSchema>

export const UsCorporateSchema = Schema.Struct({
  accrued_interest: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The interest that has accumulated on a bond in dollars per bond between the last interest payment and the present date that has not yet been paid to the bondholder',
    }),
  ),
  bond_status: BondStatusSchema,
  call_type: Schema.optionalKey(CallTypeSchema),
  callable: Schema.Boolean.annotate({
    description:
      'Whether the bond is callable, meaning the issuer has the right, but not the obligation to redeem the bond - in other words, pay out the bondholder - before its maturity date at a set price (the call price)',
  }),
  close_price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
    }),
  ),
  close_price_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the close price' }),
  ),
  close_yield_to_maturity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Yield to maturity of the treasury after the last close',
    }),
  ),
  close_yield_to_worst: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Yield to worst of the treasury after the last close' }),
  ),
  convertible: Schema.Boolean.annotate({
    description: 'A flag indicating whether the bond is convertible',
  }),
  country_domicile: Schema.String.annotate({
    description:
      'The country where the corporate is domiciled in the 2-alpha country code format (e.g., US, CA)',
  }),
  coupon: Schema.Number.annotate({
    description: 'The annual interest rate paid on the bond as a percentage of par value',
  }),
  coupon_frequency: CouponFrequencySchema,
  coupon_type: CouponTypeSchema,
  cusip: Schema.String.check(
    Schema.isPattern(/^[A-Z0-9]{9}$/),
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  ).annotate({
    description:
      'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
  }),
  dated_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The dated date marks the beginning of the period for which interest starts accruing on the bond',
  }),
  day_count: DayCountSchema,
  description: Schema.String.annotate({ description: 'Description of the corporate bond' }),
  description_short: Schema.String.annotate({
    description: 'Short description of the corporate bond',
  }),
  first_coupon_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the first coupon payment' }),
  ),
  fractionable: Schema.Boolean.annotate({
    description: 'Whether the corporate can be traded in fractional amounts',
  }),
  isin: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}[A-Z0-9]{9}[0-9]$/),
    Schema.makeFilter((input) => [...input].length === 12, {
      expected: 'a string of 12 characters',
    }),
  ).annotate({ description: 'International Securities Identification Number' }),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date on which the bond was issued' }),
  issue_minimum_denomination: Schema.Number.annotate({
    description: 'The smallest unit of the bond that can be purchased at its initial offering',
  }),
  issue_price: Schema.Number.annotate({
    description: 'The price at which the bond was originally issued as a percentage of par value',
  }),
  issue_size: Schema.Number.annotate({
    description: 'The total size amount of the bond issue in the issuing currency',
  }),
  issuer: Schema.String.annotate({ description: 'The name of the issuer of the corporate bond' }),
  last_coupon_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the last coupon payment' }),
  ),
  liquidity_institutional_aggregate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell (no minimum trading sizes)',
    }),
  ),
  liquidity_institutional_buy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy (no minimum trading sizes)',
    }),
  ),
  liquidity_institutional_sell: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell (no minimum trading sizes)',
    }),
  ),
  liquidity_micro_aggregate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to $1,000.00',
    }),
  ),
  liquidity_micro_buy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score (from 1-5 if the bond is priced, or null if the bond is not tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $1,000.00',
    }),
  ),
  liquidity_micro_sell: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to $1,000.00',
    }),
  ),
  liquidity_retail_aggregate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy or sell with minimum trading sizes less than or equal to 10,000',
    }),
  ),
  liquidity_retail_buy: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to buy with minimum trading sizes less than or equal to $10,000.00',
    }),
  ),
  liquidity_retail_sell: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Score (from 1-5 or null if the bond is not priced/tradable) reflecting the historical depth of executable liquidity to sell with minimum trading sizes less than or equal to 10,000',
    }),
  ),
  marginable: Schema.Boolean.annotate({ description: 'Whether the corporate is marginable' }),
  maturity_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date on which the bond matures' }),
  ),
  next_call_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the next possible call on the bond.' }),
  ),
  next_call_price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The price at which a callable bond can be redeemed by the issuer on the next call date, as a percentage of par.',
    }),
  ),
  next_coupon_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the next coupon payment' }),
  ),
  par_value: Schema.Number.annotate({
    description:
      'The amount that the issuer of the bond will pay back to the bondholder upon maturity',
  }),
  perpetual: Schema.Boolean.annotate({
    description: 'A flag representing whether a bond is perpetual',
  }),
  puttable: Schema.Boolean.annotate({
    description:
      'Whether the bond is puttable, meaning the bondholder has the right, but not the obligation to sell the bond back to the issuer at a set price (the put price) on specified dates before maturity',
  }),
  reg_s: Schema.Boolean.annotate({
    description:
      'Indicates whether the security falls under Regulation S, a rule that provides an exemption from the registration requirements for securities offerings made outside the United States',
  }),
  reissue_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date on which the corporate was reissued' }),
  ),
  reissue_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The price at which the corporate was reissued as a percentage of par value',
    }),
  ),
  reissue_size: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total size amount of the corporate reissue in the issuing currency',
    }),
  ),
  sector: Schema.String.annotate({ description: 'The sector of the corporate bond' }),
  seniority: Schema.String.annotate({ description: 'The seniority of the corporate bond' }),
  sp_creditwatch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "S&P's CreditWatch highlights S&P's opinion regarding the potential direction of a short-term or long-term rating",
    }),
  ),
  sp_creditwatch_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "The date of the most recent Standard & Poor's CreditWatch for the bond in YYYY-MM-DD format",
    }),
  ),
  sp_outlook: Schema.optionalKey(SpOutlookSchema),
  sp_outlook_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "The date of the most recent Standard & Poor's outlook for the bond in YYYY-MM-DD format",
    }),
  ),
  sp_rating: Schema.optionalKey(
    Schema.String.annotate({
      description: "Standard & Poor's rating for the bond in the standard AAA - D format",
    }),
  ),
  sp_rating_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "The date in the timezone of the issuing country of the most recent Standard & Poor's rating for the bond in YYYY-MM-DD format",
    }),
  ),
  ticker: Schema.String.annotate({ description: 'The ticker symbol of the corporate' }),
  tradable: Schema.Boolean.annotate({ description: 'Whether the treasury is tradable' }),
}).annotate({ description: 'A US corporate' })

export type UsCorporate = Schema.Schema.Type<typeof UsCorporateSchema>

export const UsCorporatesRespSchema = Schema.Struct({
  us_corporates: Schema.Array(UsCorporateSchema),
})

export type UsCorporatesResp = Schema.Schema.Type<typeof UsCorporatesRespSchema>

export const UsTreasurySchema = Schema.Struct({
  bond_status: BondStatusSchema,
  close_price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The price of the last transaction of a security before the market closes for normal trading, shown as a percentage of par value',
    }),
  ),
  close_price_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the close price' }),
  ),
  close_yield_to_maturity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Yield to maturity of the treasury after the last close',
    }),
  ),
  close_yield_to_worst: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Yield to worst of the treasury after the last close' }),
  ),
  coupon: Schema.Number.annotate({
    description: 'The annual interest rate paid on the bond as a percentage of par value',
  }),
  coupon_frequency: CouponFrequencySchema,
  coupon_type: CouponTypeSchema,
  cusip: Schema.String.check(
    Schema.isPattern(/^[A-Z0-9]{9}$/),
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  ).annotate({
    description:
      'CUSIP is a nine-character alphanumeric code that uniquely identifies the security',
  }),
  description: Schema.String.annotate({ description: 'Description of the treasury' }),
  description_short: Schema.String.annotate({ description: 'Short description of the treasury' }),
  first_coupon_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the first coupon payment' }),
  ),
  fractionable: Schema.Boolean.annotate({
    description: 'Whether the treasury can be traded in fractional amounts',
  }),
  isin: Schema.String.check(
    Schema.isPattern(/^[A-Z]{2}[A-Z0-9]{9}[0-9]$/),
    Schema.makeFilter((input) => [...input].length === 12, {
      expected: 'a string of 12 characters',
    }),
  ).annotate({ description: 'International Securities Identification Number' }),
  issue_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date on which the bond was issued' }),
  last_coupon_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the last coupon payment' }),
  ),
  maturity_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date on which the bond matures' }),
  next_coupon_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date of the next coupon payment' }),
  ),
  subtype: TreasurySubtypeSchema,
  tradable: Schema.Boolean.annotate({ description: 'Whether the treasury is tradable' }),
}).annotate({ description: 'A US treasury' })

export type UsTreasury = Schema.Schema.Type<typeof UsTreasurySchema>

export const UsTreasuriesRespSchema = Schema.Struct({
  us_treasuries: Schema.Array(UsTreasurySchema),
})

export type UsTreasuriesResp = Schema.Schema.Type<typeof UsTreasuriesRespSchema>

export const AccountDocumentTypeParamsSchema = Schema.Literals([
  'account_application',
  'account_statement',
  'crypto_account_statement',
  'options_application',
  'tax_statement',
  'trade_confirmation_json',
  'trade_confirmation',
]).annotate({ jsonSchemaExamples: ['account_statement'] })
export const AccountIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ActivityTypeParamsSchema = ActivityTypeFilterSchema
export const AfterParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] })
export const AssetClassParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.Literals(['us_equity', 'us_option', 'crypto', 'all']))),
)
export const DirectionParamsSchema = Schema.Literals(['asc', 'desc']).annotate({
  jsonSchemaExamples: ['desc'],
})
export const DocumentIDParamsSchema = Schema.String.check(Schema.isUUID())
export const IdempotencyKeyParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 36, {
    expected: 'a string of at most 36 characters',
  }),
)
export const LegacyIdempotencyKeyParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)
export const OrderIDParamsSchema = Schema.String.check(Schema.isUUID())
export const PageTokenParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })
export const SortParamsSchema = Schema.Literals(['asc', 'desc']).annotate({
  jsonSchemaExamples: ['desc'],
})
export const SymbolsParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['AAPL,TSLA,MSFT'],
})
export const UntilParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] })
export const EndParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const LegacyDateTypeParamsSchema = Schema.Literals(['TRADING', 'SETTLEMENT'])
export const LegacyEndParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const LegacyStartParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const MarketParamsSchema = MarketSchema
export const MarketsParamsSchema = Schema.String
export const StartParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const TimeParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const TimezoneParamsSchema = Schema.Literal('UTC')

export const DeprecatedParamsHeaderSchema = Schema.String.annotate({
  jsonSchemaExamples: ['"deprecatedParam", "sort=legacy"'],
})
export const IdempotencyReplayedHeaderSchema = Schema.Boolean.annotate({
  jsonSchemaExamples: [true],
})
export const RatelimitLimitHeaderSchema = Schema.Number.check(Schema.isInt())
export const RatelimitRemainingHeaderSchema = Schema.Number.check(Schema.isInt())
export const RatelimitResetHeaderSchema = Schema.Number.check(Schema.isInt())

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
  content: { 'application/json': { schema: Schema.String } },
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  response: Schema.toStandardSchemaV1(FundingWalletSchema),
})

export const postV1betaAccountsAccountIdFundingWalletHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  response: Schema.toStandardSchemaV1(FundingWalletSchema),
})

export const getV1betaAccountsAccountIdFundingWalletFundingDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      payment_type: Schema.optionalKey(FundingDetailPaymentTypeSchema),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
})

export const postV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_number: Schema.String.annotate({ description: 'Bank account number.' }),
      account_type: Schema.optionalKey(
        Schema.Literals(['checking', 'savings']).annotate({ description: 'Bank account type.' }),
      ),
      bank_account_holder_name: Schema.optionalKey(
        Schema.String.annotate({ description: "Bank account holder's name." }),
      ),
      bank_country: Schema.String.annotate({
        description:
          "Two-letter code for the country in which the beneficiary's bank account is held.",
      }),
      bank_name: Schema.String,
      bic_swift: Schema.optionalKey(Schema.String.annotate({ description: 'BIC/SWIFT code' })),
      city: Schema.String.annotate({ description: 'City' }),
      currency: Schema.String.annotate({
        description:
          "Currency in which money is held in the beneficiary's bank account. ISO-3 currency code.",
      }),
      iban: Schema.optionalKey(Schema.String.annotate({ description: 'IBAN code' })),
      postal_code: Schema.optionalKey(Schema.String.annotate({ description: 'Postal code' })),
      routing_code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Routing code for routing_code_type. If supplied, routing_code_type should also be supplied.',
        }),
      ),
      routing_code_type: Schema.optionalKey(
        Schema.Literals([
          'sort_code',
          'aba',
          'bsb_code',
          'institution_no',
          'bank_code',
          'branch_code',
          'clabe',
          'cnaps',
          'ifsc',
        ]).annotate({
          description:
            'Local payment routing system. If supplied, routing_code should also be supplied.',
        }),
      ),
      state_or_province: Schema.optionalKey(
        Schema.String.annotate({ description: 'State or province.' }),
      ),
      street_address: Schema.String.annotate({ description: 'First line of address.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FundingWalletRecipientBankSchema),
})

export const deleteV1betaAccountsAccountIdFundingWalletRecipientBankHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
})

export const getV1betaAccountsAccountIdFundingWalletTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ListTransfersResponseSchema),
})

export const getV1betaAccountsAccountIdFundingWalletTransfersTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String, transfer_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FundingWalletTransferSchema),
})

export const postV1betaAccountsAccountIdFundingWalletWithdrawalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateFundingWalletWithdrawalRequestSchema),
  response: Schema.toStandardSchemaV1(FundingWalletTransferSchema),
})

export const postV1betaAccountsFundingWalletHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchCreateFundingWalletRequestSchema),
  response: Schema.toStandardSchemaV1(BatchCreateFundingWalletResponseSchema),
})

export const postV1betaDemoBankingFundingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DemoFundingTransferSchema),
  response: Schema.toStandardSchemaV1(DemoFundingTransferSchema),
})

export const getV1beta1AcatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_number: Schema.optionalKey(Schema.String),
      transfer_type: Schema.optionalKey(AcatsDtccTransferTypeSchema),
      transfer_direction: Schema.optionalKey(AcatsTransferDirectionSchema),
      transfer_status: Schema.optionalKey(AcatsTransferStatusSchema),
      dtcc_status: Schema.optionalKey(AcatsDtccStatusSchema),
      contra_broker_number: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(AcatsTimestampSchema),
      until: Schema.optionalKey(AcatsTimestampSchema),
      sort_direction: Schema.Literals(['ASC', 'DESC'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('DESC')))
        .annotate({ description: 'Sort direction for list results.' }),
      sort_by: Schema.Literals([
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
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('created_at'))),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      page_token: Schema.optionalKey(AcatsPageTokenSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AcatsListTransfersResponseSchema),
})

export const getV1beta1AcatsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      page_token: Schema.optionalKey(AcatsPageTokenSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(AcatsListTransfersResponseSchema),
})

export const postV1beta1AcatsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AcatsInitiateTransferRequestSchema),
  response: Schema.toStandardSchemaV1(AcatsInitiateTransferResponseSchema),
})

export const getV1beta1AcatsAccountIdAcatsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      acats_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AcatsTransferSchema),
})

export const getV1beta1AcatsAccountIdAcatsIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      acats_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(AcatsListAssetsResponseSchema),
})

export const getV1beta1AcatsContrabrokersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AcatsListContraBrokersResponseSchema),
})

export const getV1beta1LogosSymbolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ placeholder: Schema.optionalKey(Schema.String) }),
  ),
})

export const getV1AccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      created_after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
      ),
      entities: Schema.optionalKey(
        Schema.Literals([
          'agreements',
          'contact',
          'disclosures',
          'documents',
          'identity',
          'trading_configurations',
          'trusted_contact',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountExtendedSchema)),
})

export const postV1AccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccountCreationRequestSchema),
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getV1AccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(AccountExtendedSchema),
})

export const patchV1AccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(AccountUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(AccountExtendedSchema),
})

export const getV1AccountsAccountIdAchRelationshipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ statuses: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ACHRelationshipSchema)),
})

export const postV1AccountsAccountIdAchRelationshipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateACHRelationshipRequestSchema),
  response: Schema.toStandardSchemaV1(ACHRelationshipSchema),
})

export const deleteV1AccountsAccountIdAchRelationshipsAchRelationshipIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      ach_relationship_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const postV1AccountsAccountIdActionsCloseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
})

export const getV1AccountsAccountIdCipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  response: Schema.toStandardSchemaV1(CIPInfoSchema),
})

export const postV1AccountsAccountIdCipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CIPInfoSchema),
})

export const getV1AccountsAccountIdDocumentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
          'account_application',
          'account_statement',
          'crypto_account_statement',
          'options_application',
          'tax_statement',
          'trade_confirmation_json',
          'trade_confirmation',
        ]).annotate({ jsonSchemaExamples: ['account_statement'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountDocumentSchema)),
})

export const getV1AccountsAccountIdDocumentsDocumentIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      document_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const postV1AccountsAccountIdDocumentsUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(OwnerDocumentUploadRequestSchema)),
})

export const getV1AccountsAccountIdDocumentsW8benDocumentIdDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String, document_id: Schema.String }),
  ),
})

export const patchV1AccountsAccountIdOnfidoSdkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      outcome: OnfidoSDKOutcomeSchema,
      reason: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Any additional information related to the outcome',
        }),
      ),
      token: Schema.String.annotate({
        description: 'The SDK token associated with the SDK flow you are updating the outcome for',
      }),
    }),
  ),
})

export const getV1AccountsAccountIdOnfidoSdkTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      referrer: Schema.optionalKey(Schema.String),
      platform: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
})

export const postV1AccountsAccountIdOptionsApprovalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(OptionsApprovalRequestSchema),
  response: Schema.toStandardSchemaV1(OptionsApprovalResponseSchema),
})

export const getV1AccountsAccountIdRecipientBanksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literals(['ACTIVE', 'INACTIVE']).annotate({ jsonSchemaExamples: ['ACTIVE'] }),
      ),
      bank_name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BankSchema)),
})

export const postV1AccountsAccountIdRecipientBanksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateBankRequestSchema),
  response: Schema.toStandardSchemaV1(BankSchema),
})

export const deleteV1AccountsAccountIdRecipientBanksBankIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      bank_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const postV1AccountsAccountIdTokenizationCallbackMintHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(TokenizationMintCallbackSchema),
  response: Schema.toStandardSchemaV1(TokenizationRequestSchema),
})

export const postV1AccountsAccountIdTokenizationCallbackRedeemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TokenizationRedeemRequestSchema),
  response: Schema.toStandardSchemaV1(TokenizationRedeemResponseSchema),
})

export const postV1AccountsAccountIdTokenizationMintHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TokenizationMintRequestSchema),
  response: Schema.toStandardSchemaV1(TokenizationMintResponseSchema),
})

export const getV1AccountsAccountIdTokenizationRequestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['mint', 'redeem'])),
      status: Schema.optionalKey(Schema.Literals(['pending', 'rejected', 'completed'])),
      underlying_symbol: Schema.optionalKey(Schema.String),
      issuer: Schema.optionalKey(TokenizationIssuerSchema),
      network: Schema.optionalKey(TokenizationNetworkSchema),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2025-09-30T18:38:01.942282Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TokenizationRequestSchema)),
})

export const getV1AccountsAccountIdTokenizationRequestsTokenizationRequestIdHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.String.check(Schema.isUUID()),
        tokenization_request_id: Schema.String.check(Schema.isUUID()),
      }),
    ),
    response: Schema.toStandardSchemaV1(TokenizationRequestSchema),
  },
)

export const getV1AccountsAccountIdTokenizationRequestsByClientRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_request_id: Schema.String.annotate({
        jsonSchemaExamples: ['ap-request-2025-11-04-001'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenizationRequestSchema),
})

export const getV1AccountsAccountIdTokenizationRequestsByIssuerRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      issuer_request_id: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEF123'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenizationRequestSchema),
})

export const getV1AccountsAccountIdTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(Schema.Literals(['INCOMING', 'OUTGOING'])),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TransferSchema)),
})

export const postV1AccountsAccountIdTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 36, {
            expected: 'a string of at most 36 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateTransferRequestSchema),
  response: Schema.toStandardSchemaV1(TransferSchema),
})

export const deleteV1AccountsAccountIdTransfersTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      transfer_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getV1AccountsAccountIdWalletsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset: Schema.optionalKey(Schema.String),
      chain: Schema.optionalKey(Schema.Literals(['SOL', 'ETH', 'BTC', 'XRP', 'ARB'])),
      network: Schema.optionalKey(Schema.Literals(['ethereum', 'solana'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(CryptoWalletSchema),
})

export const getV1AccountsAccountIdWalletsTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(CryptoTransferSchema),
})

export const postV1AccountsAccountIdWalletsTransfersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateCryptoTransferRequestSchema),
  response: Schema.toStandardSchemaV1(CryptoTransferSchema),
})

export const getV1AccountsAccountIdWalletsTransfersTransferIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()), transfer_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CryptoTransferSchema),
})

export const getV1AccountsAccountIdWalletsWhitelistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(WhitelistedAddressSchema),
})

export const postV1AccountsAccountIdWalletsWhitelistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.annotate({ description: 'The address to be whitelisted' }),
      ),
      asset: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Symbol of underlying asset for the whitelisted address',
        }),
      ),
      chain: Schema.optionalKey(
        Schema.Literals(['SOL', 'ETH', 'BTC', 'XRP', 'ARB']).annotate({
          description:
            'Optional chain identifier. Use when the underlying asset for the whitelisted address is a multi-chain crypto asset.',
        }),
      ),
      travel_rule_info: Schema.optionalKey(TravelRuleInfoSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(WhitelistedAddressSchema),
})

export const deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      whitelisted_address_id: Schema.String,
    }),
  ),
})

export const patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfoHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.String.check(Schema.isUUID()),
        whitelisted_address_id: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateWhitelistedAddressTravelRuleInfoRequestSchema),
  })

export const getV1AccountsActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      activity_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ActivityTypeFilterSchema)),
        ),
      ),
      category: Schema.optionalKey(Schema.Literals(['trade_activity', 'non_trade_activity'])),
      order_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
        }),
      ),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
      ),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)),
})

export const getV1AccountsActivitiesActivityTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ activity_type: ActivityTypeFilterSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      order_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['fe060a1b-5b45-4eba-ba46-c3a3345d8255'],
        }),
      ),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
      ),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)),
})

export const getV1AccountsIraExcessContributionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OvercontributedIRAAccountSchema)),
})

export const getV1AccountsOptionsApprovalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['c8f1ef5d-edc0-4f23-9ee4-378f19cb92a4'],
        }),
      ),
      requested_level: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3])))
          .annotate({
            description:
              'Only return requests with the specified requested level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            jsonSchemaExamples: [3],
          }),
      ),
      approved_level: Schema.optionalKey(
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
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3])))
          .annotate({
            description:
              'Only return requests with the specified approved level.\n0=Disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.\n',
            jsonSchemaExamples: [3],
          }),
      ),
      status: Schema.optionalKey(OptionsApprovalStatusSchema),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      page_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OptionsApprovalsListSchema),
})

export const getV1AccountsPositionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      as_of: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      positions: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
})

export const postV1AgreementsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAgreementRequestSchema),
  response: Schema.toStandardSchemaV1(SignedAgreementSchema),
})

export const getV1AssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literals(['active', 'inactive', 'all'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('all')))
        .annotate({ jsonSchemaExamples: ['all'] }),
      asset_class: Schema.Literals(['us_equity', 'crypto'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('us_equity')))
        .annotate({ jsonSchemaExamples: ['us_equity'] }),
      attributes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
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
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
        .annotate({ jsonSchemaExamples: [['ptp_no_exception', 'ipo']] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AssetSchema)),
})

export const getV1AssetsSymbolOrAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_asset_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const getV1AssetsEntryRequirementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssetEntryRequirementsSchema)),
})

export const getV1AssetsFixedIncomeUsCorporatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bond_status: Schema.optionalKey(BondStatusSchema),
      isins: Schema.optionalKey(Schema.String),
      cusips: Schema.optionalKey(Schema.String),
      tickers: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsCorporatesRespSchema),
})

export const getV1AssetsFixedIncomeUsTreasuriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      subtype: Schema.optionalKey(TreasurySubtypeSchema),
      bond_status: Schema.optionalKey(BondStatusSchema),
      cusips: Schema.optionalKey(Schema.String),
      isins: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsTreasuriesRespSchema),
})

export const getV1CalendarHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      date_type: Schema.optionalKey(Schema.Literals(['TRADING', 'SETTLEMENT'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(LegacyPublicCalendarRespSchema),
})

export const getV1CashInterestAprTiersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ListAPRTiersResponseSchema),
})

export const getV1ClockHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LegacyClockSchema),
})

export const getV1CorporateActionsAnnouncementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ca_types: Schema.String,
      since: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      until: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      symbol: Schema.optionalKey(Schema.String),
      cusip: Schema.optionalKey(Schema.String),
      date_type: Schema.optionalKey(
        Schema.Literals(['declaration_date', 'ex_date', 'record_date', 'payable_date']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AnnouncementSchema)),
})

export const getV1CorporateActionsAnnouncementsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1CountryInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CountryInfosSchema),
})

export const getV1EventsAccountsStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(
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
      until_id: Schema.optionalKey(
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
      since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      id: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getV1EventsJournalsStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(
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
      until_id: Schema.optionalKey(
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
      since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      id: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getV1EventsNtaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(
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
      until_id: Schema.optionalKey(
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
      since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      include_preprocessing: Schema.optionalKey(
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
      group_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
})

export const getV1EventsTransfersStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(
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
      until_id: Schema.optionalKey(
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
      since_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_ulid: Schema.optionalKey(Schema.String.check(Schema.isULID())),
    }),
  ),
})

export const getV1FpslAnalyticsAccountIdLoansHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FPSLAnalyticsLoansResponseSchema),
})

export const getV1FpslLoansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page_token: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFPSLLoansResponseSchema),
})

export const getV1FpslTiersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FPSLTierSchema)),
})

export const getV1InstantFundingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort_by: Schema.optionalKey(ListSortBySchema),
      sort_order: Schema.optionalKey(SortOrderSchema),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      system_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      deadline: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      status: Schema.optionalKey(InstantFundingStatusSchema),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(InstantFundingSchema)),
})

export const postV1InstantFundingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateIFTransferRequestSchema),
  response: Schema.toStandardSchemaV1(InstantFundingSchema),
})

export const getV1InstantFundingInstantFundingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instant_funding_id: Schema.String })),
  response: Schema.toStandardSchemaV1(InstantFundingSchema),
})

export const deleteV1InstantFundingInstantFundingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instant_funding_id: Schema.String })),
})

export const getV1InstantFundingLimitsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CorrespondentLimitSchema),
})

export const getV1InstantFundingLimitsAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_numbers: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccountLimitSchema)),
})

export const getV1InstantFundingReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      report_type: Schema.optionalKey(Schema.Literals(['summary', 'detail'])),
      system_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReportsResponseSchema)),
})

export const getV1InstantFundingSettlementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ statuses: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SettlementsResponseSchema),
})

export const postV1InstantFundingSettlementsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSettlementRequestSchema),
  response: Schema.toStandardSchemaV1(SettlementResponseSchema),
})

export const getV1InstantFundingSettlementsSettlementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ settlement_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SettlementResponseSchema),
})

export const getV1IposHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      availability: Schema.optionalKey(Schema.Literals(['available', 'not_available', 'closed'])),
      ticker: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IPOOfferingListResponseSchema),
})

export const getV1IposOfferingReferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ offering_reference: Schema.String })),
  response: Schema.toStandardSchemaV1(IPOOfferingResponseSchema),
})

export const getV1JitSettlementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ statuses: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SettlementsResponseSchema),
})

export const postV1JitSettlementsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateJITSettlementRequestSchema),
  response: Schema.toStandardSchemaV1(SettlementResponseSchema),
})

export const getV1JitSettlementsSettlementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ settlement_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SettlementResponseSchema),
})

export const getV1JournalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      status: Schema.optionalKey(JournalStatusSchema),
      entry_type: Schema.optionalKey(Schema.Literals(['JNLC', 'JNLS'])),
      to_account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      from_account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      limit: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(JournalSchema)),
})

export const postV1JournalsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateJournalRequestSchema),
  response: Schema.toStandardSchemaV1(JournalSchema),
})

export const getV1JournalsJournalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ journal_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(JournalSchema),
})

export const deleteV1JournalsJournalIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ journal_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const postV1JournalsBatchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'idempotency-key': Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchJournalRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(BatchJournalResponseSchema)),
})

export const postV1JournalsReverseBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReverseBatchJournalRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(JNLCSchema)),
})

export const postV1OauthAuthorizeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OAuthTokenRequestSchema),
  response: Schema.toStandardSchemaV1(AuthorizeOAuthTokenResponseSchema),
})

export const getV1OauthClientsClientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ client_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      response_type: Schema.optionalKey(
        Schema.Literals(['code', 'token']).annotate({ jsonSchemaExamples: ['token'] }),
      ),
      redirect_uri: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/authorize'] }),
      ),
      scope: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['general'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(OathClientResponseSchema),
})

export const postV1OauthTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OAuthTokenRequestSchema),
  response: Schema.toStandardSchemaV1(IssueOAuthTokenResponseSchema),
})

export const getV1OptionsContractsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      underlying_symbols: Schema.optionalKey(Schema.String),
      show_deliverables: Schema.optionalKey(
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
      status: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
      expiration_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expiration_date_gte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expiration_date_lte: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      root_symbol: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['call', 'put'])),
      style: Schema.optionalKey(Schema.Literals(['american', 'european'])),
      strike_price_gte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      strike_price_lte: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      page_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })),
      limit: Schema.optionalKey(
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
      ppind: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      next_page_token: Schema.optionalKey(NextPageTokenSchema),
      option_contracts: Schema.Array(OptionContractSchema),
    }),
  ),
})

export const getV1OptionsContractsSymbolOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol_or_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OptionContractSchema),
})

export const getV1RebalancingPortfoliosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      symbol: Schema.optionalKey(Schema.String),
      portfolio_id: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['active', 'inactive', 'needs_adjustment'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PortfolioSchema)),
})

export const postV1RebalancingPortfoliosHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      cooldown_days: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Count of calendar days following a rebalance before a subscription is eligible to trigger another rebalance',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Text to describe portfolio' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of portfolio' })),
      rebalance_conditions: Schema.optionalKey(
        Schema.Array(RebalancingConditionsSchema).annotate({
          description: 'Rebalancing conditions for portfolio',
        }),
      ),
      weights: Schema.optionalKey(
        Schema.Array(PortfolioWeightRequestSchema).annotate({
          description:
            'Weight configuration to portfolio. Sum of "percent" values in the weights array must be 100.00',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortfolioSchema),
})

export const getV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PortfolioSchema),
})

export const deleteV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_id: Schema.String })),
})

export const patchV1RebalancingPortfoliosPortfolioIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ portfolio_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        cooldown_days: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Used to update portfolio cooldown days.',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Used to update portfolio description.' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Used to update portfolio name.' }),
        ),
        rebalance_conditions: Schema.optionalKey(
          Schema.Array(RebalancingConditionsSchema).annotate({
            description:
              "Conditions that replace the portfolio's current rebalance conditions. Omit this field to leave the current conditions unchanged. An empty array removes every condition.",
          }),
        ),
        weights: Schema.optionalKey(
          Schema.Array(PortfolioWeightRequestSchema).annotate({
            description: 'Used to update portfolio weights.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => Object.keys(input).length >= 1)),
  ),
  response: Schema.toStandardSchemaV1(PortfolioSchema),
})

export const getV1RebalancingRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      page_token: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1000000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [100] }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [100] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      next_page_token: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Offset to use as the next page_token, or null when there are no more\nruns. Set only when the page is full (result count equals the\nrequested limit).\n',
        jsonSchemaExamples: [100],
      }),
      runs: Schema.Array(PortfolioRunSchema).annotate({
        jsonSchemaExamples: [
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
  ),
})

export const postV1RebalancingRunsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The account to create the run for.',
      }),
      amount: Schema.optionalKey(
        Schema.NullOr(Schema.Union([Schema.String, Schema.Number])).annotate({
          description:
            'Optional decimal amount used by the run. JSON strings and numbers are accepted.',
        }),
      ),
      type: Schema.Literals(['full_rebalance', 'invest_cash']).annotate({
        description: 'The kind of rebalance run to create.',
      }),
      weights: Schema.optionalKey(
        Schema.Array(PortfolioWeightRequestSchema).annotate({
          description:
            "Asset allocation weights. Omit this field or provide an empty array to use the account's active subscription. Provide a non-empty array to create a manual one-off run. A manual run is rejected if the account already has an active subscription.",
        }),
      ),
    }),
  ),
})

export const getV1RebalancingRunsRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PortfolioRunSchema),
})

export const deleteV1RebalancingRunsRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String })),
})

export const getV1RebalancingSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(Schema.String),
      portfolio_id: Schema.optionalKey(Schema.String),
      page_token: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1000000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [100] }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [100] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      next_page_token: Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
        description:
          'Offset to use as the next page_token, or null when there are no more\nsubscriptions. Set only when the page is full (result count equals the\nrequested limit).\n',
        jsonSchemaExamples: [100],
      }),
      subscriptions: Schema.Array(PortfolioSubscriptionSchema),
    }),
  ),
})

export const postV1RebalancingSubscriptionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Account ID. Account must be active and the account must not have any active subscriptions already (only 1 is permitted at a time)',
        }),
      ),
      portfolio_id: Schema.optionalKey(
        Schema.String.annotate({ description: 'Portfolio ID. Portfolio must be active' }),
      ),
      trade_marker: TradeMarkerSchema.pipe(
        Schema.withDecodingDefault(Effect.succeed('discretionary')),
      ).annotate({
        description:
          "How trades for this subscription are marked. Omitted means discretionary. Discretionary requires the correspondent's advisor to be marked discretionary. Send unsolicited when that flag is not set.",
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortfolioSubscriptionSchema),
})

export const getV1RebalancingSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PortfolioSubscriptionSchema),
})

export const deleteV1RebalancingSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
})

export const getV1ReportingEodAggregatePositionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      symbols: Schema.optionalKey(Schema.String),
      firm_accounts: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AggregatePositionResponseSchema)),
})

export const getV1ReportingEodCashInterestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EoDCashInterestReportResponseSchema),
})

export const getV1ReportingEodPositionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      asset: Schema.optionalKey(Schema.String),
      asof: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page_token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MA=='] })),
      limit: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      asof: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: "The date of the snapshot in the 'YYYY-MM-DD' format." }),
      ),
      next_page_token: Schema.optionalKey(NextPageTokenSchema),
      positions: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.Array(PositionSchema)).annotate({
          description: 'A detailed map of account IDs to their respective positions.',
        }),
      ),
    }),
  ),
})

export const postV1TestingIncomingWiresHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSimulatedIncomingWireRequestSchema),
  response: Schema.toStandardSchemaV1(SimulatedIncomingWireSchema),
})

export const getV1TradingAccountsAccountIdAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(TradeAccountSchema),
})

export const patchV1TradingAccountsAccountIdAccountConfigurationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  json: Schema.toStandardSchemaV1(AccountConfigurationsSchema),
  response: Schema.toStandardSchemaV1(AccountConfigurationsSchema),
})

export const getV1TradingAccountsAccountIdAccountPortfolioHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['7D', '4W', '1M', '1A'] }),
      ),
      timeframe: Schema.optionalKey(PortfolioHistoryTimeframeSchema),
      intraday_reporting: Schema.Literals(['market_hours', 'extended_hours', 'continuous']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('market_hours')),
      ),
      start: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
        }),
      ),
      pnl_reset: Schema.Literals(['no_reset', 'per_day']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('per_day')),
      ),
      end: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['2021-03-16T18:38:01Z', '2021-03-16T18:38:01-04:00', '2021-03-16'],
        }),
      ),
      extended_hours: Schema.optionalKey(Schema.String),
      cashflow_types: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PortfolioHistorySchema),
})

export const getV1TradingAccountsAccountIdLimitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AccountTradingLimitSchema),
})

export const getV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['open', 'closed', 'all'])),
      limit: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [500] }),
      ),
      asset_class: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['us_equity', 'us_option', 'crypto', 'all'])),
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2021-03-16T18:38:01.942282Z'] }),
      ),
      direction: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
      ),
      nested: Schema.optionalKey(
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
      symbols: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['AAPL,TSLA,MSFT'] }),
      ),
      qty_above: Schema.optionalKey(Schema.String),
      qty_below: Schema.optionalKey(Schema.String),
      subtag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrderSchema)),
})

export const postV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrderRequestSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const deleteV1TradingAccountsAccountIdOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrderClosedResponseSchema)),
})

export const getV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      order_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const deleteV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      order_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const patchV1TradingAccountsAccountIdOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      order_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOrderRequestSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const postV1TradingAccountsAccountIdOrdersEstimationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      notional: Schema.optionalKey(Schema.String),
      side: Schema.optionalKey(OrderSideSchema),
      swap_fee_bps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      symbol: Schema.optionalKey(Schema.String),
      time_in_force: Schema.optionalKey(TimeInForceSchema),
      type: Schema.optionalKey(OrderTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const getV1TradingAccountsAccountIdOrdersByClientOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ client_order_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const getV1TradingAccountsAccountIdPositionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PositionSchema)),
})

export const deleteV1TradingAccountsAccountIdPositionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cancel_orders: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(PositionClosedResponseSchema)),
})

export const getV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      symbol_or_asset_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PositionSchema),
})

export const deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      symbol_or_asset_id: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      qty: Schema.optionalKey(Schema.String),
      percentage: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExerciseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.String.check(Schema.isUUID()),
        symbol_or_contract_id: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(DoNotExerciseRequestSchema),
    response: Schema.toStandardSchemaV1(DoNotExerciseResponseSchema),
  })

export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExerciseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        account_id: Schema.String.check(Schema.isUUID()),
        symbol_or_contract_id: Schema.String.check(Schema.isUUID()),
      }),
    ),
    json: Schema.toStandardSchemaV1(ExerciseRequestSchema),
    response: Schema.toStandardSchemaV1(ExerciseResponseSchema),
  })

export const getV1TradingAccountsAccountIdWatchlistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WatchlistWithoutAssetSchema)),
})

export const postV1TradingAccountsAccountIdWatchlistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(CreateWatchlistRequestSchema),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const getV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      watchlist_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const putV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      watchlist_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateWatchlistRequestSchema),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const postV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      watchlist_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbol: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WatchlistSchema),
})

export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      watchlist_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String,
      watchlist_id: Schema.String,
      symbol: Schema.String,
    }),
  ),
})

export const getV1TransfersJitLedgerIdBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ledger_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      activity_amount: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The number of transactions related to the ledger during the specified date range ',
        }),
      ),
      ending_balance: Schema.optionalKey(
        Schema.String.annotate({ description: 'Ledger balance at the end of the date range' }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The ledger ID' })),
      ledger_name: Schema.optionalKey(Schema.String.annotate({ description: 'The ledger name' })),
      ledger_no: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ledger account number' }),
      ),
      starting_balance: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Ledger balance at the beginning of the date range',
        }),
      ),
      transactions: Schema.optionalKey(Schema.Array(TransactionSchema)),
    }),
  ),
})

export const getV1TransfersJitLedgersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(JITLedgerAccountSchema)),
})

export const getV1TransfersJitLimitsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DailyTradingLimitSchema),
})

export const getV1TransfersJitReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      report_type: JITReportTypeSchema,
      system_date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      asset_class: Schema.optionalKey(Schema.Literals(['us_equity', 'crypto'])),
      response_type: Schema.Literals(['inline', 'download_url']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('inline')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(JITReportDownloadURLSchema),
})

export const getV1WalletsFeesEstimateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset: Schema.optionalKey(Schema.String),
      from_address: Schema.optionalKey(Schema.String),
      to_address: Schema.optionalKey(Schema.String),
      amount: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ fee: Schema.optionalKey(Schema.String) })),
})

export const getV1WalletsTravelRuleVaspsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      emailDomain: Schema.optionalKey(Schema.String),
      chainalysisName: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      order: Schema.String.check(
        Schema.isPattern(/^([ A-Za-z]+(:(ASC|DESC))?(:NULLS (FIRST|LAST))?(,?))+$/),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('name:ASC')))
        .annotate({ jsonSchemaExamples: ['name:ASC'] }),
      includeSubsidiaryVASPs: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchVASPsResponseSchema),
})

export const getV2beta1AccountsAccountIdEventsActivitiesEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isUUID()),
      event_id: Schema.String.check(Schema.isULID()),
    }),
  ),
})

export const getV2beta1EventsActivitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
    }),
  ),
})

export const getV2CalendarMarketHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ market: MarketSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      timezone: Schema.optionalKey(Schema.Literal('UTC')),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicCalendarRespSchema),
})

export const getV2ClockHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      markets: Schema.optionalKey(Schema.String),
      time: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClockRespSchema),
})

export const getV2EventsAdminActionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
    }),
  ),
})

export const getV2EventsFundingStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
    }),
  ),
})

export const getV2EventsIposHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
    }),
  ),
})

export const getV2EventsJournalsStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      id: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getV2EventsRebalancerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'last-event-id': Schema.optionalKey(Schema.String.check(Schema.isULID())) }),
  ),
})

export const getV2EventsSystemHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
    }),
  ),
})

export const getV2EventsTradesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      since_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
      until_id: Schema.optionalKey(Schema.String.check(Schema.isULID())),
    }),
  ),
})
