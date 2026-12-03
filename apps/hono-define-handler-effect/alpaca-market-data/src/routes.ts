import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CaIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The internal Alpaca identifier of the corporate action.',
})

export type CaId = Schema.Schema.Type<typeof CaIdSchema>

export const ProcessDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'The date when the corporate action is processed by Alpaca.' })

export type ProcessDate = Schema.Schema.Type<typeof ProcessDateSchema>

export const CaEventBaseSchema = Schema.Struct({
  id: CaIdSchema,
  process_date: ProcessDateSchema,
}).annotate({
  description:
    'Common fields present on every `ca` payload regardless of `event_type`.\nNot meant to be referenced directly by clients -- it exists so each\nper-type payload schema (`ca_event_cash_dividend`, `ca_event_forward_split`,\n...) can `allOf`-compose it instead of restating `id` and `process_date`.\nThis makes the "always present" invariant structural (guaranteed by the\nschema) rather than emergent from repetition, and matches the "Common `ca`\nfields" section of the event-streaming Corporate Actions SSE design doc.\n',
})

export type CaEventBase = Schema.Schema.Type<typeof CaEventBaseSchema>

export const CurrencySchema = Schema.String.annotate({
  description:
    'The ISO 4217 currency code associated with the corporate action.\nEmpty value can mean USD, non-applicable (e.g. for name changes) or unknown\n(can change later to a valid currency).\n',
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const ExDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'The ex-date marks the cutoff point for shareholders to be credited.' })

export type ExDate = Schema.Schema.Type<typeof ExDateSchema>

export const IsinSchema = Schema.String.annotate({
  description:
    'International Securities Identification Number (ISIN) as defined by ISO 6166.\nMay be empty for US corporate actions.\n',
})

export type Isin = Schema.Schema.Type<typeof IsinSchema>

export const PayableDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'The date when the corporate action benefit is paid or distributed.' })

export type PayableDate = Schema.Schema.Type<typeof PayableDateSchema>

export const RecordDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'The date shareholders must own shares to receive the benefit.' })

export type RecordDate = Schema.Schema.Type<typeof RecordDateSchema>

export const CaEventCapitalGainsDistributionSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    cusip: Schema.String.annotate({ description: 'CUSIP of the security.' }),
    ex_date: ExDateSchema,
    isin: Schema.optionalKey(IsinSchema),
    long_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Long-term capital-gains payment per share, as a decimal string.',
        jsonSchemaExamples: ['1.4372'],
      }),
    ),
    payable_date: Schema.optionalKey(PayableDateSchema),
    record_date: Schema.optionalKey(RecordDateSchema),
    short_term_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Short-term capital-gains payment per share, as a decimal string.',
        jsonSchemaExamples: ['0.1051'],
      }),
    ),
    symbol: Schema.String.annotate({ description: 'Ticker paying the distribution.' }),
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
    'Capital-gains distribution payload delivered when\n`event_type == capital_gains_distribution_corporateaction_event`. Every\ndecimal field is emitted as a JSON string to preserve precision on the\nwire. At least one of `long_term_rate` / `short_term_rate` is present;\ncombined distributions carry both.\n',
})

export type CaEventCapitalGainsDistribution = Schema.Schema.Type<
  typeof CaEventCapitalGainsDistributionSchema
>

export const CaEventCashDividendSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    cusip: Schema.String.annotate({ description: 'CUSIP of the security.' }),
    due_bill_off_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'End of the due-bill period.' }),
    ),
    due_bill_on_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'Start of the due-bill period.' }),
    ),
    ex_date: ExDateSchema,
    foreign: Schema.Boolean.annotate({ description: '`true` if the issuer is not US-based.' }),
    isin: Schema.optionalKey(IsinSchema),
    payable_date: Schema.optionalKey(PayableDateSchema),
    rate: Schema.String.annotate({
      description: 'Cash paid per share, as a decimal string.',
      jsonSchemaExamples: ['0.24'],
    }),
    record_date: Schema.optionalKey(RecordDateSchema),
    special: Schema.Boolean.annotate({
      description:
        "`true` if this is a one-off dividend outside the issuer's regular\ndistribution schedule.\n",
    }),
    sub_type: Schema.optionalKey(
      Schema.Literals(['interest', 'return_of_capital']).annotate({
        description: 'Optional sub-classification of the dividend.',
      }),
    ),
    symbol: Schema.String.annotate({ description: 'Ticker paying the dividend.' }),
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
    'Cash dividend payload delivered when\n`event_type == cash_dividend_corporateaction_event`. Corresponds to\n`cash_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventCashDividend = Schema.Schema.Type<typeof CaEventCashDividendSchema>

export const EffectiveDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'The effective date marks the cutoff point for shareholders to be credited.',
})

export type EffectiveDate = Schema.Schema.Type<typeof EffectiveDateSchema>

export const CaEventCashMergerSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    acquiree_cusip: Schema.String.annotate({ description: 'CUSIP of the company being bought.' }),
    acquiree_isin: Schema.optionalKey(IsinSchema),
    acquiree_symbol: Schema.String.annotate({
      description: 'Ticker being bought (will disappear after the merger).',
    }),
    acquirer_cusip: Schema.optionalKey(Schema.String.annotate({ description: "Buyer's CUSIP." })),
    acquirer_isin: Schema.optionalKey(IsinSchema),
    acquirer_symbol: Schema.optionalKey(
      Schema.String.annotate({ description: "Buyer's ticker (the surviving company)." }),
    ),
    currency: Schema.optionalKey(CurrencySchema),
    effective_date: EffectiveDateSchema,
    payable_date: Schema.optionalKey(PayableDateSchema),
    rate: Schema.String.annotate({
      description: 'Cash paid per share of the acquired company, as a decimal string.',
      jsonSchemaExamples: ['42.50'],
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
    'Cash merger payload delivered when\n`event_type == cash_merger_corporateaction_event`. Corresponds to\n`cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventCashMerger = Schema.Schema.Type<typeof CaEventCashMergerSchema>

export const CaEventEquityPartialCallSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    cusip: Schema.optionalKey(Schema.String.annotate({ description: 'CUSIP of the security.' })),
    dividend_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Dividend rate associated with the called shares, as a decimal string.',
        jsonSchemaExamples: ['0.05'],
      }),
    ),
    isin: Schema.optionalKey(IsinSchema),
    lottery_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'When the lottery drawing happens.' }),
    ),
    lottery_type: Schema.optionalKey(
      Schema.Literals(['original', 'supplemental']).annotate({
        description: 'How called shares were allocated among holders.',
      }),
    ),
    payable_date: Schema.optionalKey(PayableDateSchema),
    price: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Price paid per called share, as a decimal string.',
        jsonSchemaExamples: ['15.00'],
      }),
    ),
    record_date: Schema.optionalKey(RecordDateSchema),
    results_publication_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'When the lottery results are published.' }),
    ),
    symbol: Schema.String.annotate({ description: 'Ticker being partially called.' }),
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
    'Partial redemption of an equity issue where the issuer calls back only a\nfraction of outstanding shares -- typically allocated to holders via a\nlottery. Delivered when\n`event_type == equity_partial_call_corporateaction_event`. Corresponds to\n`partial_calls` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventEquityPartialCall = Schema.Schema.Type<typeof CaEventEquityPartialCallSchema>

export const DueBillRedemptionDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'The date when due bill obligations are redeemed.' })

export type DueBillRedemptionDate = Schema.Schema.Type<typeof DueBillRedemptionDateSchema>

export const CaEventForwardSplitSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    cusip: Schema.String.annotate({ description: 'CUSIP of the security.' }),
    due_bill_redemption_date: Schema.optionalKey(DueBillRedemptionDateSchema),
    ex_date: ExDateSchema,
    isin: Schema.optionalKey(IsinSchema),
    new_rate: Schema.String.annotate({
      description: 'Shares after the split, as a decimal string.',
      jsonSchemaExamples: ['4'],
    }),
    old_rate: Schema.String.annotate({
      description: 'Shares before the split, as a decimal string.',
      jsonSchemaExamples: ['1'],
    }),
    payable_date: Schema.optionalKey(PayableDateSchema),
    record_date: Schema.optionalKey(RecordDateSchema),
    symbol: Schema.String.annotate({ description: 'Ticker being split.' }),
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
    'Forward stock split payload delivered when\n`event_type == forward_split_corporateaction_event`. Corresponds to\n`forward_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventForwardSplit = Schema.Schema.Type<typeof CaEventForwardSplitSchema>

export const CaEventNameChangeSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    new_cusip: Schema.String.annotate({ description: 'CUSIP after the change.' }),
    new_isin: Schema.optionalKey(IsinSchema),
    new_symbol: Schema.String.annotate({ description: 'Ticker after the change.' }),
    old_cusip: Schema.String.annotate({ description: 'CUSIP before the change.' }),
    old_isin: Schema.optionalKey(IsinSchema),
    old_symbol: Schema.String.annotate({ description: 'Ticker before the change.' }),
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
    'Name/ticker change payload delivered when\n`event_type == name_change_corporateaction_event`. Corresponds to\n`name_changes` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
})

export type CaEventNameChange = Schema.Schema.Type<typeof CaEventNameChangeSchema>

export const CaEventRedemptionSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    cusip: Schema.String.annotate({ description: 'CUSIP of the security.' }),
    isin: Schema.optionalKey(IsinSchema),
    payable_date: Schema.optionalKey(PayableDateSchema),
    rate: Schema.String.annotate({
      description: 'Cash paid per share, as a decimal string.',
      jsonSchemaExamples: ['25.00'],
    }),
    symbol: Schema.String.annotate({ description: 'Ticker being redeemed.' }),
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
    'Full redemption payload delivered when\n`event_type == redemption_corporateaction_event`. Corresponds to\n`redemptions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventRedemption = Schema.Schema.Type<typeof CaEventRedemptionSchema>

export const CaEventReorganizationStockMovementSchema = Schema.StructWithRest(
  Schema.Struct({
    cusip: Schema.String.annotate({ description: 'Replacement CUSIP.' }),
    isin: Schema.optionalKey(IsinSchema),
    new_rate: Schema.String.annotate({
      description: 'Replacement shares delivered per `source_rate`, as a decimal string.',
      jsonSchemaExamples: ['1'],
    }),
    source_rate: Schema.String.annotate({
      description: 'Source shares required for each `new_rate`, as a decimal string.',
      jsonSchemaExamples: ['10'],
    }),
    symbol: Schema.String.annotate({ description: 'Replacement ticker.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cusip', 'isin', 'new_rate', 'source_rate', 'symbol'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A single replacement-security leg of a\n[`ca_event_reorganization`](#/components/schemas/ca_event_reorganization)\npayload. All decimal fields are emitted as JSON strings to preserve\nprecision on the wire.\n',
  })

export type CaEventReorganizationStockMovement = Schema.Schema.Type<
  typeof CaEventReorganizationStockMovementSchema
>

export const CaEventReorganizationSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    cash_rate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Cash paid per source share, as a decimal string.',
        jsonSchemaExamples: ['5.00'],
      }),
    ),
    currency: Schema.optionalKey(CurrencySchema),
    cusip: Schema.String.annotate({ description: 'CUSIP of the original security.' }),
    effective_date: EffectiveDateSchema,
    isin: Schema.optionalKey(IsinSchema),
    payable_date: Schema.optionalKey(PayableDateSchema),
    stock_movements: Schema.optionalKey(
      Schema.Array(CaEventReorganizationStockMovementSchema).annotate({
        description: 'One entry per replacement security delivered to holders.',
      }),
    ),
    symbol: Schema.String.annotate({ description: 'Ticker undergoing the reorganization.' }),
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
    'General-purpose corporate restructuring (e.g. Chapter 11 emergence) where\nexisting holders receive a mix of cash and/or one or more replacement\nsecurities. Each entry in `stock_movements` describes a separate\nshare-class distribution. Delivered when\n`event_type == reorganization_corporateaction_event`. Corresponds to\n`reorganizations` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventReorganization = Schema.Schema.Type<typeof CaEventReorganizationSchema>

export const CaEventReverseSplitSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    ex_date: ExDateSchema,
    new_cusip: Schema.String.annotate({ description: 'CUSIP after the split.' }),
    new_isin: Schema.optionalKey(IsinSchema),
    new_rate: Schema.String.annotate({
      description: 'Shares after the split, as a decimal string.',
      jsonSchemaExamples: ['1'],
    }),
    new_symbol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Ticker after the split when the issuer also changes symbol (e.g. with\na "D" suffix). Omitted when the ticker doesn\'t change.\n',
      }),
    ),
    old_cusip: Schema.String.annotate({ description: 'CUSIP before the split.' }),
    old_isin: Schema.optionalKey(IsinSchema),
    old_rate: Schema.String.annotate({
      description: 'Shares before the split, as a decimal string.',
      jsonSchemaExamples: ['10'],
    }),
    payable_date: Schema.optionalKey(PayableDateSchema),
    record_date: Schema.optionalKey(RecordDateSchema),
    symbol: Schema.String.annotate({ description: 'Ticker being split.' }),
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
    'Reverse stock split payload delivered when\n`event_type == reverse_split_corporateaction_event`. Corresponds to\n`reverse_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventReverseSplit = Schema.Schema.Type<typeof CaEventReverseSplitSchema>

export const ExpirationDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)

export type ExpirationDate = Schema.Schema.Type<typeof ExpirationDateSchema>

export const CaEventRightsDistributionSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    ex_date: ExDateSchema,
    expiration_date: Schema.optionalKey(ExpirationDateSchema),
    new_cusip: Schema.String.annotate({ description: 'CUSIP of the new right.' }),
    new_isin: Schema.optionalKey(IsinSchema),
    new_symbol: Schema.String.annotate({ description: 'Ticker of the new right/warrant.' }),
    payable_date: PayableDateSchema,
    rate: Schema.String.annotate({
      description: 'Rights given per share you own, as a decimal string.',
      jsonSchemaExamples: ['0.25'],
    }),
    record_date: Schema.optionalKey(RecordDateSchema),
    source_cusip: Schema.String.annotate({ description: 'CUSIP of the underlying ticker.' }),
    source_isin: Schema.optionalKey(IsinSchema),
    source_symbol: Schema.String.annotate({
      description: 'Ticker whose holders receive the rights.',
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
    'Rights distribution payload delivered when\n`event_type == rights_distribution_corporateaction_event`. Corresponds to\n`rights_distributions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventRightsDistribution = Schema.Schema.Type<typeof CaEventRightsDistributionSchema>

export const CaEventSpinOffSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    due_bill_redemption_date: Schema.optionalKey(DueBillRedemptionDateSchema),
    ex_date: ExDateSchema,
    new_cusip: Schema.String.annotate({ description: 'CUSIP of the new spin-off company.' }),
    new_isin: Schema.optionalKey(IsinSchema),
    new_rate: Schema.String.annotate({
      description:
        'New-company shares distributed per `source_rate` parent shares, as a decimal string.',
      jsonSchemaExamples: ['0.5'],
    }),
    new_symbol: Schema.String.annotate({ description: 'Ticker of the new spin-off company.' }),
    payable_date: Schema.optionalKey(PayableDateSchema),
    record_date: Schema.optionalKey(RecordDateSchema),
    source_cusip: Schema.String.annotate({ description: 'Parent CUSIP.' }),
    source_isin: Schema.optionalKey(IsinSchema),
    source_rate: Schema.String.annotate({
      description: 'Parent shares required per ratio unit, as a decimal string.',
      jsonSchemaExamples: ['1'],
    }),
    source_symbol: Schema.String.annotate({ description: "Parent company's ticker." }),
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
    'Spin-off payload delivered when\n`event_type == spin_off_corporateaction_event`. Corresponds to\n`spin_offs` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventSpinOff = Schema.Schema.Type<typeof CaEventSpinOffSchema>

export const CaEventStockAndCashMergerSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    acquiree_cusip: Schema.String.annotate({ description: 'CUSIP of the company being bought.' }),
    acquiree_isin: Schema.optionalKey(IsinSchema),
    acquiree_rate: Schema.String.annotate({
      description: 'Bought-side ratio, as a decimal string.',
      jsonSchemaExamples: ['1'],
    }),
    acquiree_symbol: Schema.String.annotate({
      description: 'Ticker being bought (will disappear).',
    }),
    acquirer_cusip: Schema.String.annotate({ description: "Buyer's CUSIP." }),
    acquirer_isin: Schema.optionalKey(IsinSchema),
    acquirer_rate: Schema.String.annotate({
      description: 'Buyer shares given per unit ratio, as a decimal string.',
      jsonSchemaExamples: ['0.5'],
    }),
    acquirer_symbol: Schema.String.annotate({
      description: "Buyer's ticker (the surviving company).",
    }),
    cash_rate: Schema.String.annotate({
      description: 'Extra cash paid per share of the acquired company, as a decimal string.',
      jsonSchemaExamples: ['10.00'],
    }),
    currency: Schema.optionalKey(CurrencySchema),
    effective_date: EffectiveDateSchema,
    payable_date: Schema.optionalKey(PayableDateSchema),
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
    'Merger paying a mix of stock and cash. Delivered when\n`event_type == stock_and_cash_merger_corporateaction_event`. Corresponds\nto `stock_and_cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventStockAndCashMerger = Schema.Schema.Type<typeof CaEventStockAndCashMergerSchema>

export const CaEventStockDividendSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    cusip: Schema.String.annotate({ description: 'CUSIP of the security.' }),
    ex_date: ExDateSchema,
    isin: Schema.optionalKey(IsinSchema),
    payable_date: Schema.optionalKey(PayableDateSchema),
    rate: Schema.String.annotate({
      description: 'Extra shares received per share held, as a decimal string.',
      jsonSchemaExamples: ['0.05'],
    }),
    record_date: Schema.optionalKey(RecordDateSchema),
    symbol: Schema.String.annotate({ description: 'Ticker paying the stock dividend.' }),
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
    'Stock dividend payload delivered when\n`event_type == stock_dividend_corporateaction_event`. Corresponds to\n`stock_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventStockDividend = Schema.Schema.Type<typeof CaEventStockDividendSchema>

export const CaEventStockMergerSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    acquiree_cusip: Schema.String.annotate({ description: 'CUSIP of the company being bought.' }),
    acquiree_isin: Schema.optionalKey(IsinSchema),
    acquiree_rate: Schema.String.annotate({
      description: 'Bought-side ratio, as a decimal string.',
      jsonSchemaExamples: ['1'],
    }),
    acquiree_symbol: Schema.String.annotate({
      description: 'Ticker being bought (will disappear).',
    }),
    acquirer_cusip: Schema.String.annotate({ description: "Buyer's CUSIP." }),
    acquirer_isin: Schema.optionalKey(IsinSchema),
    acquirer_rate: Schema.String.annotate({
      description: 'Buyer-side ratio, as a decimal string.',
      jsonSchemaExamples: ['0.75'],
    }),
    acquirer_symbol: Schema.String.annotate({
      description: "Buyer's ticker (the surviving company).",
    }),
    currency: Schema.optionalKey(CurrencySchema),
    effective_date: EffectiveDateSchema,
    payable_date: Schema.optionalKey(PayableDateSchema),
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
    'All-stock merger payload delivered when\n`event_type == stock_merger_corporateaction_event`. Corresponds to\n`stock_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventStockMerger = Schema.Schema.Type<typeof CaEventStockMergerSchema>

export const CaEventUnitSplitSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    alternate_cusip: Schema.String.annotate({ description: 'CUSIP of the secondary leg.' }),
    alternate_isin: Schema.optionalKey(IsinSchema),
    alternate_rate: Schema.String.annotate({
      description: 'Secondary-leg shares delivered per unit, as a decimal string.',
      jsonSchemaExamples: ['1'],
    }),
    alternate_symbol: Schema.String.annotate({
      description: 'Ticker of the secondary leg (usually a warrant).',
    }),
    currency: Schema.optionalKey(CurrencySchema),
    effective_date: EffectiveDateSchema,
    new_cusip: Schema.String.annotate({ description: 'CUSIP of the primary leg.' }),
    new_isin: Schema.optionalKey(IsinSchema),
    new_rate: Schema.String.annotate({
      description: 'Primary-leg shares delivered per unit, as a decimal string.',
      jsonSchemaExamples: ['1'],
    }),
    new_symbol: Schema.String.annotate({
      description: 'Ticker of the primary leg (usually the common share).',
    }),
    old_cusip: Schema.String.annotate({ description: 'CUSIP of the unit.' }),
    old_isin: Schema.optionalKey(IsinSchema),
    old_rate: Schema.String.annotate({
      description: 'Units per ratio unit, as a decimal string.',
      jsonSchemaExamples: ['1'],
    }),
    old_symbol: Schema.String.annotate({ description: 'Ticker of the unit being split.' }),
    payable_date: Schema.optionalKey(PayableDateSchema),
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
    'Unit split payload delivered when\n`event_type == unit_split_corporateaction_event`. Corresponds to\n`unit_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
})

export type CaEventUnitSplit = Schema.Schema.Type<typeof CaEventUnitSplitSchema>

export const CaEventWorthlessRemovalSchema = (() => {
  const M0 = CaEventBaseSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(CurrencySchema),
    cusip: Schema.String.annotate({ description: 'CUSIP of the security.' }),
    isin: Schema.optionalKey(IsinSchema),
    symbol: Schema.String.annotate({ description: 'Ticker being removed.' }),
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
    'Worthless removal payload delivered when\n`event_type == worthless_removal_corporateaction_event`. Corresponds to\n`worthless_removals` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
})

export type CaEventWorthlessRemoval = Schema.Schema.Type<typeof CaEventWorthlessRemovalSchema>

export const CapitalGainsDistributionSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  cusip: Schema.String,
  ex_date: ExDateSchema,
  id: CaIdSchema,
  isin: Schema.optionalKey(IsinSchema),
  long_term_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Long-term capital-gain payment per share.' }),
  ),
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
  record_date: Schema.optionalKey(RecordDateSchema),
  short_term_rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Short-term capital-gain payment per share.' }),
  ),
  symbol: Schema.String,
}).annotate({
  description:
    'Capital gains distribution paid by a fund. A single event may carry a long-term\nleg (`long_term_rate`), a short-term leg (`short_term_rate`), or both when\ncombined. At least one of the two rates is always present.\n',
  jsonSchemaExamples: [
    {
      currency: 'USD',
      cusip: '36261K509',
      ex_date: '2025-12-26',
      id: '98c905a1-08c7-450c-8669-b8e7aee8b44d',
      isin: 'US36261K5090',
      long_term_rate: 0.45855,
      payable_date: '2026-01-09',
      process_date: '2026-01-08',
      record_date: '2025-12-29',
      short_term_rate: 0.11019,
      symbol: 'GCAD',
    },
  ],
})

export type CapitalGainsDistribution = Schema.Schema.Type<typeof CapitalGainsDistributionSchema>

export const CashDividendSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  cusip: Schema.String,
  due_bill_off_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  due_bill_on_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  ex_date: ExDateSchema,
  foreign: Schema.Boolean,
  id: CaIdSchema,
  isin: Schema.optionalKey(IsinSchema),
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
  rate: Schema.Number,
  record_date: Schema.optionalKey(RecordDateSchema),
  special: Schema.Boolean,
  sub_type: Schema.optionalKey(
    Schema.Literals(['interest', 'return_of_capital']).annotate({
      description: 'Sub-type of the cash dividend.',
    }),
  ),
  symbol: Schema.String,
}).annotate({
  description: 'Cash dividend.',
  jsonSchemaExamples: [
    {
      cusip: '319829107',
      ex_date: '2023-05-04',
      foreign: false,
      id: '11cfd108-292e-4cc6-bfbf-5999cdbc4029',
      payable_date: '2023-05-19',
      process_date: '2023-05-19',
      rate: 0.125,
      record_date: '2023-05-05',
      special: false,
      symbol: 'FCF',
    },
  ],
})

export type CashDividend = Schema.Schema.Type<typeof CashDividendSchema>

export const CashMergerSchema = Schema.Struct({
  acquiree_cusip: Schema.String,
  acquiree_isin: Schema.optionalKey(IsinSchema),
  acquiree_symbol: Schema.String,
  acquirer_cusip: Schema.optionalKey(Schema.String),
  acquirer_isin: Schema.optionalKey(IsinSchema),
  acquirer_symbol: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(CurrencySchema),
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
  rate: Schema.Number,
}).annotate({
  description: 'Cash merger.',
  jsonSchemaExamples: [
    {
      acquiree_cusip: 'Y2687W108',
      acquiree_symbol: 'GLOP',
      effective_date: '2023-07-17',
      id: '3772bbd7-4ad5-44d4-9cc0-f69156a2f8f5',
      payable_date: '2023-07-17',
      process_date: '2023-07-17',
      rate: 5.37,
    },
  ],
})

export type CashMerger = Schema.Schema.Type<typeof CashMergerSchema>

export const CorporateActionEventActionSchema = Schema.Literals([
  'insert',
  'update',
  'delete',
]).annotate({
  description:
    'Kind of mutation that produced this event on the upstream corporate actions\nstore:\n\n- `insert`: a new corporate action was created.\n- `update`: an existing corporate action was modified (e.g. a date or rate\n  correction). `ca.id` matches the original event.\n- `delete`: a previously published corporate action was removed. `ca.id`\n  matches the original event; subsequent events for the same id (if any)\n  will be new inserts.\n',
})

export type CorporateActionEventAction = Schema.Schema.Type<typeof CorporateActionEventActionSchema>

export const EventIdSchema = Schema.String.check(
  Schema.isULID(),
  Schema.isPattern(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/),
).annotate({
  description:
    'Lexically sortable, monotonically increasing 26-character\n[ULID](https://github.com/ulid/spec) (Crockford Base32, uppercase) that\nidentifies a single SSE emission. Unique per message -- an `update` or\n`delete` for the same underlying corporate action carries a fresh\n`event_id`. Because ULIDs sort in emission order, they can be used as\nresume cursors via `since_id`, `until_id`, or the standard `Last-Event-Id`\nreconnect header.\n',
  jsonSchemaExamples: ['01J9RPMV5TKB8WX3M4F1KZ7QH2'],
})

export type EventId = Schema.Schema.Type<typeof EventIdSchema>

export const CorporateActionEventRegionSchema = Schema.Literals(['us', 'non_us']).annotate({
  description:
    'Envelope-level classification derived from `metadata.global` on the upstream\ncorporate-action record. This is the only field the SSE `region` filter\ninspects on each event.\n\n- `us`: US-listed / US-regulated corporate action.\n- `non_us`: everything else.\n',
})

export type CorporateActionEventRegion = Schema.Schema.Type<typeof CorporateActionEventRegionSchema>

export const CorporateActionEventBaseSchema = Schema.Struct({
  action: CorporateActionEventActionSchema,
  at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'RFC-3339 timestamp when the streaming service emitted this event.',
    jsonSchemaExamples: ['2026-03-20T12:24:58.807230Z'],
  }),
  event_id: EventIdSchema,
  region: CorporateActionEventRegionSchema,
}).annotate({
  description:
    "Common envelope fields shared by every variant of\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\nThis schema is not meant to be used directly by clients -- it exists so each\nper-`event_type` `oneOf` branch can `allOf`-compose the envelope basics\n(`event_id`, `at`, `action`, `region`) alongside its narrowed `event_type` /\n`ca` pair. Keeping these in one place is what makes the envelope's\n`discriminator` play nicely with strict OpenAPI validators.\n",
})

export type CorporateActionEventBase = Schema.Schema.Type<typeof CorporateActionEventBaseSchema>

export const CorporateActionEventCapitalGainsDistributionSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventCapitalGainsDistributionSchema,
    event_type: Schema.Literal('capital_gains_distribution_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\ncapital_gains_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventCapitalGainsDistribution = Schema.Schema.Type<
  typeof CorporateActionEventCapitalGainsDistributionSchema
>

export const CorporateActionEventCashDividendSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventCashDividendSchema,
    event_type: Schema.Literal('cash_dividend_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\ncash_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventCashDividend = Schema.Schema.Type<
  typeof CorporateActionEventCashDividendSchema
>

export const CorporateActionEventCashMergerSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventCashMergerSchema,
    event_type: Schema.Literal('cash_merger_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\ncash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventCashMerger = Schema.Schema.Type<
  typeof CorporateActionEventCashMergerSchema
>

export const CorporateActionEventEquityPartialCallSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventEquityPartialCallSchema,
    event_type: Schema.Literal('equity_partial_call_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nequity_partial_call_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventEquityPartialCall = Schema.Schema.Type<
  typeof CorporateActionEventEquityPartialCallSchema
>

export const CorporateActionEventForwardSplitSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventForwardSplitSchema,
    event_type: Schema.Literal('forward_split_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nforward_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventForwardSplit = Schema.Schema.Type<
  typeof CorporateActionEventForwardSplitSchema
>

export const CorporateActionEventNameChangeSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventNameChangeSchema,
    event_type: Schema.Literal('name_change_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nname_change_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventNameChange = Schema.Schema.Type<
  typeof CorporateActionEventNameChangeSchema
>

export const CorporateActionEventRedemptionSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventRedemptionSchema,
    event_type: Schema.Literal('redemption_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nredemption_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventRedemption = Schema.Schema.Type<
  typeof CorporateActionEventRedemptionSchema
>

export const CorporateActionEventReorganizationSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventReorganizationSchema,
    event_type: Schema.Literal('reorganization_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nreorganization_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventReorganization = Schema.Schema.Type<
  typeof CorporateActionEventReorganizationSchema
>

export const CorporateActionEventReverseSplitSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventReverseSplitSchema,
    event_type: Schema.Literal('reverse_split_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nreverse_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventReverseSplit = Schema.Schema.Type<
  typeof CorporateActionEventReverseSplitSchema
>

export const CorporateActionEventRightsDistributionSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventRightsDistributionSchema,
    event_type: Schema.Literal('rights_distribution_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nrights_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventRightsDistribution = Schema.Schema.Type<
  typeof CorporateActionEventRightsDistributionSchema
>

export const CorporateActionEventSpinOffSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventSpinOffSchema,
    event_type: Schema.Literal('spin_off_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nspin_off_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventSpinOff = Schema.Schema.Type<
  typeof CorporateActionEventSpinOffSchema
>

export const CorporateActionEventStockAndCashMergerSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventStockAndCashMergerSchema,
    event_type: Schema.Literal('stock_and_cash_merger_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nstock_and_cash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventStockAndCashMerger = Schema.Schema.Type<
  typeof CorporateActionEventStockAndCashMergerSchema
>

export const CorporateActionEventStockDividendSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventStockDividendSchema,
    event_type: Schema.Literal('stock_dividend_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nstock_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventStockDividend = Schema.Schema.Type<
  typeof CorporateActionEventStockDividendSchema
>

export const CorporateActionEventStockMergerSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventStockMergerSchema,
    event_type: Schema.Literal('stock_merger_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nstock_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventStockMerger = Schema.Schema.Type<
  typeof CorporateActionEventStockMergerSchema
>

export const CorporateActionEventUnitSplitSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventUnitSplitSchema,
    event_type: Schema.Literal('unit_split_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nunit_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventUnitSplit = Schema.Schema.Type<
  typeof CorporateActionEventUnitSplitSchema
>

export const CorporateActionEventWorthlessRemovalSchema = (() => {
  const M0 = CorporateActionEventBaseSchema
  const M1 = Schema.Struct({
    ca: CaEventWorthlessRemovalSchema,
    event_type: Schema.Literal('worthless_removal_corporateaction_event'),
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
    '`corporate_action_event` envelope specialized to `event_type ==\nworthless_removal_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
})

export type CorporateActionEventWorthlessRemoval = Schema.Schema.Type<
  typeof CorporateActionEventWorthlessRemovalSchema
>

export const CorporateActionEventSchema = Schema.Union([
  (() => {
    const M0 = CorporateActionEventCapitalGainsDistributionSchema
    const M1 = Schema.Struct({
      event_type: Schema.Literal('capital_gains_distribution_corporateaction_event'),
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
  })(),
  (() => {
    const M0 = CorporateActionEventCashDividendSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('cash_dividend_corporateaction_event') })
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
    const M0 = CorporateActionEventCashMergerSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('cash_merger_corporateaction_event') })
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
    const M0 = CorporateActionEventEquityPartialCallSchema
    const M1 = Schema.Struct({
      event_type: Schema.Literal('equity_partial_call_corporateaction_event'),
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
  })(),
  (() => {
    const M0 = CorporateActionEventForwardSplitSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('forward_split_corporateaction_event') })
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
    const M0 = CorporateActionEventNameChangeSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('name_change_corporateaction_event') })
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
    const M0 = CorporateActionEventRedemptionSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('redemption_corporateaction_event') })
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
    const M0 = CorporateActionEventReorganizationSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('reorganization_corporateaction_event') })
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
    const M0 = CorporateActionEventReverseSplitSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('reverse_split_corporateaction_event') })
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
    const M0 = CorporateActionEventRightsDistributionSchema
    const M1 = Schema.Struct({
      event_type: Schema.Literal('rights_distribution_corporateaction_event'),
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
  })(),
  (() => {
    const M0 = CorporateActionEventSpinOffSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('spin_off_corporateaction_event') })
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
    const M0 = CorporateActionEventStockAndCashMergerSchema
    const M1 = Schema.Struct({
      event_type: Schema.Literal('stock_and_cash_merger_corporateaction_event'),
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
  })(),
  (() => {
    const M0 = CorporateActionEventStockDividendSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('stock_dividend_corporateaction_event') })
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
    const M0 = CorporateActionEventStockMergerSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('stock_merger_corporateaction_event') })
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
    const M0 = CorporateActionEventUnitSplitSchema
    const M1 = Schema.Struct({ event_type: Schema.Literal('unit_split_corporateaction_event') })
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
    const M0 = CorporateActionEventWorthlessRemovalSchema
    const M1 = Schema.Struct({
      event_type: Schema.Literal('worthless_removal_corporateaction_event'),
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
  })(),
]).annotate({
  description:
    'A single corporate-action mutation delivered over the\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n\nEvery event uses the same envelope. The `event_type` field selects which of\nthe 15 per-type schemas populates `ca`; see\n[`corporate_action_event_type`](#/components/schemas/corporate_action_event_type)\nfor the full mapping and follow the link on each row to the per-type `ca`\npayload schema.\n\nOptional fields (including `currency` and, on most CA types, `isin`) are\nomitted from the JSON when empty; `null` is never emitted.\n',
})

export type CorporateActionEvent = Schema.Schema.Type<typeof CorporateActionEventSchema>

export const CorporateActionEventTypeSchema = Schema.Literals([
  'capital_gains_distribution_corporateaction_event',
  'cash_dividend_corporateaction_event',
  'cash_merger_corporateaction_event',
  'equity_partial_call_corporateaction_event',
  'forward_split_corporateaction_event',
  'name_change_corporateaction_event',
  'redemption_corporateaction_event',
  'reorganization_corporateaction_event',
  'reverse_split_corporateaction_event',
  'rights_distribution_corporateaction_event',
  'spin_off_corporateaction_event',
  'stock_and_cash_merger_corporateaction_event',
  'stock_dividend_corporateaction_event',
  'stock_merger_corporateaction_event',
  'unit_split_corporateaction_event',
  'worthless_removal_corporateaction_event',
]).annotate({
  description:
    'Discriminator that determines the shape of the `ca` field on a\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\n\nEach value corresponds to a per-type payload schema:\n\n| `event_type` | `ca` schema |\n| --- | --- |\n| `capital_gains_distribution_corporateaction_event` | [`ca_event_capital_gains_distribution`](#/components/schemas/ca_event_capital_gains_distribution) |\n| `cash_dividend_corporateaction_event` | [`ca_event_cash_dividend`](#/components/schemas/ca_event_cash_dividend) |\n| `cash_merger_corporateaction_event` | [`ca_event_cash_merger`](#/components/schemas/ca_event_cash_merger) |\n| `equity_partial_call_corporateaction_event` | [`ca_event_equity_partial_call`](#/components/schemas/ca_event_equity_partial_call) |\n| `forward_split_corporateaction_event` | [`ca_event_forward_split`](#/components/schemas/ca_event_forward_split) |\n| `name_change_corporateaction_event` | [`ca_event_name_change`](#/components/schemas/ca_event_name_change) |\n| `redemption_corporateaction_event` | [`ca_event_redemption`](#/components/schemas/ca_event_redemption) |\n| `reorganization_corporateaction_event` | [`ca_event_reorganization`](#/components/schemas/ca_event_reorganization) |\n| `reverse_split_corporateaction_event` | [`ca_event_reverse_split`](#/components/schemas/ca_event_reverse_split) |\n| `rights_distribution_corporateaction_event` | [`ca_event_rights_distribution`](#/components/schemas/ca_event_rights_distribution) |\n| `spin_off_corporateaction_event` | [`ca_event_spin_off`](#/components/schemas/ca_event_spin_off) |\n| `stock_and_cash_merger_corporateaction_event` | [`ca_event_stock_and_cash_merger`](#/components/schemas/ca_event_stock_and_cash_merger) |\n| `stock_dividend_corporateaction_event` | [`ca_event_stock_dividend`](#/components/schemas/ca_event_stock_dividend) |\n| `stock_merger_corporateaction_event` | [`ca_event_stock_merger`](#/components/schemas/ca_event_stock_merger) |\n| `unit_split_corporateaction_event` | [`ca_event_unit_split`](#/components/schemas/ca_event_unit_split) |\n| `worthless_removal_corporateaction_event` | [`ca_event_worthless_removal`](#/components/schemas/ca_event_worthless_removal) |\n',
})

export type CorporateActionEventType = Schema.Schema.Type<typeof CorporateActionEventTypeSchema>

export const ForwardSplitSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  cusip: Schema.String,
  due_bill_redemption_date: Schema.optionalKey(DueBillRedemptionDateSchema),
  ex_date: ExDateSchema,
  id: CaIdSchema,
  isin: Schema.optionalKey(IsinSchema),
  new_rate: Schema.Number,
  old_rate: Schema.Number,
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
  record_date: Schema.optionalKey(RecordDateSchema),
  symbol: Schema.String,
}).annotate({
  description: 'Forward split.',
  jsonSchemaExamples: [
    {
      cusip: '816851109',
      due_bill_redemption_date: '2023-08-23',
      ex_date: '2023-08-22',
      id: '189bd849-ab9f-4b4d-aaaa-a6d415fd976d',
      new_rate: 2,
      old_rate: 1,
      payable_date: '2023-08-21',
      process_date: '2023-08-22',
      record_date: '2023-08-14',
      symbol: 'SRE',
    },
  ],
})

export type ForwardSplit = Schema.Schema.Type<typeof ForwardSplitSchema>

export const NameChangeSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  id: CaIdSchema,
  new_cusip: Schema.String,
  new_isin: Schema.optionalKey(IsinSchema),
  new_symbol: Schema.String,
  old_cusip: Schema.String,
  old_isin: Schema.optionalKey(IsinSchema),
  old_symbol: Schema.String,
  process_date: ProcessDateSchema,
}).annotate({
  description: 'Name change.',
  jsonSchemaExamples: [
    {
      id: '5a774c35-edec-4532-a812-a56d0bbb623a',
      new_cusip: 'Y9390M103',
      new_symbol: 'VFS',
      old_cusip: 'G11537100',
      old_symbol: 'BSAQ',
      process_date: '2023-08-15',
    },
  ],
})

export type NameChange = Schema.Schema.Type<typeof NameChangeSchema>

export const PartialCallSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  cusip: Schema.optionalKey(Schema.String),
  dividend_rate: Schema.optionalKey(Schema.Number),
  id: CaIdSchema,
  isin: Schema.optionalKey(IsinSchema),
  lottery_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  lottery_type: Schema.optionalKey(
    Schema.Literals(['original', 'supplemental']).annotate({
      description: 'The type of lottery for the partial call.',
    }),
  ),
  payable_date: Schema.optionalKey(PayableDateSchema),
  price: Schema.optionalKey(Schema.Number),
  process_date: ProcessDateSchema,
  record_date: Schema.optionalKey(RecordDateSchema),
  results_publication_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  symbol: Schema.String,
}).annotate({ description: 'Partial call.' })

export type PartialCall = Schema.Schema.Type<typeof PartialCallSchema>

export const RedemptionSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  cusip: Schema.String,
  id: CaIdSchema,
  isin: Schema.optionalKey(IsinSchema),
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
  rate: Schema.Number,
  symbol: Schema.String,
}).annotate({
  description: 'Redemption.',
  jsonSchemaExamples: [
    {
      cusip: '687305102',
      id: '395da031-0e57-4918-a6fb-64a7c713aca4',
      payable_date: '2023-06-13',
      process_date: '2023-06-13',
      rate: 0.141134,
      symbol: 'ORPHY',
    },
  ],
})

export type Redemption = Schema.Schema.Type<typeof RedemptionSchema>

export const ReorganizationStockMovementSchema = Schema.Struct({
  cusip: Schema.String,
  isin: Schema.optionalKey(Schema.String),
  new_rate: Schema.Number,
  source_rate: Schema.Number,
  symbol: Schema.String,
}).annotate({ description: 'A stock allocation leg in a reorganization.' })

export type ReorganizationStockMovement = Schema.Schema.Type<
  typeof ReorganizationStockMovementSchema
>

export const ReorganizationSchema = Schema.Struct({
  cash_rate: Schema.optionalKey(Schema.Number),
  currency: Schema.optionalKey(CurrencySchema),
  cusip: Schema.String,
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  isin: Schema.optionalKey(Schema.String),
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
  stock_movements: Schema.optionalKey(Schema.Array(ReorganizationStockMovementSchema)),
  symbol: Schema.String,
}).annotate({ description: 'Reorganization (cash and/or multiple stock allocations).' })

export type Reorganization = Schema.Schema.Type<typeof ReorganizationSchema>

export const ReverseSplitSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  ex_date: ExDateSchema,
  id: CaIdSchema,
  new_cusip: Schema.String,
  new_isin: Schema.optionalKey(IsinSchema),
  new_rate: Schema.Number,
  new_symbol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The post-split ticker. Empty when the reverse split does not change the\nticker (the most common case); only populated when the issuer assigns a\ndifferent symbol after the split.\n',
    }),
  ),
  old_cusip: Schema.String,
  old_isin: Schema.optionalKey(IsinSchema),
  old_rate: Schema.Number,
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
  record_date: Schema.optionalKey(RecordDateSchema),
  symbol: Schema.String,
}).annotate({
  description: 'Reverse split.',
  jsonSchemaExamples: [
    {
      ex_date: '2023-08-24',
      id: '913de862-c02c-46dc-a89c-fc8779a50d30',
      new_cusip: '60879E200',
      new_rate: 1,
      old_cusip: '60879E101',
      old_rate: 50,
      process_date: '2023-08-24',
      record_date: '2023-08-24',
      symbol: 'MNTS',
    },
  ],
})

export type ReverseSplit = Schema.Schema.Type<typeof ReverseSplitSchema>

export const RightsDistributionSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  ex_date: ExDateSchema,
  expiration_date: Schema.optionalKey(ExpirationDateSchema),
  id: CaIdSchema,
  new_cusip: Schema.String,
  new_isin: Schema.optionalKey(IsinSchema),
  new_symbol: Schema.String,
  payable_date: PayableDateSchema,
  process_date: ProcessDateSchema,
  rate: Schema.Number,
  record_date: Schema.optionalKey(RecordDateSchema),
  source_cusip: Schema.String,
  source_isin: Schema.optionalKey(IsinSchema),
  source_symbol: Schema.String,
}).annotate({
  description: 'Rights distribution.',
  jsonSchemaExamples: [
    {
      ex_date: '2024-04-17',
      expiration_date: '2024-05-14',
      id: '69794cfd-0adc-4e11-9211-9210a9cf8932',
      new_cusip: '454089111',
      new_symbol: 'IFN.RTWI',
      payable_date: '2024-04-19',
      process_date: '2024-04-19',
      rate: 1,
      record_date: '2024-04-18',
      source_cusip: '454089103',
      source_symbol: 'IFN',
    },
  ],
})

export type RightsDistribution = Schema.Schema.Type<typeof RightsDistributionSchema>

export const SpinOffSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  due_bill_redemption_date: Schema.optionalKey(DueBillRedemptionDateSchema),
  ex_date: ExDateSchema,
  id: CaIdSchema,
  new_cusip: Schema.String,
  new_isin: Schema.optionalKey(IsinSchema),
  new_rate: Schema.Number,
  new_symbol: Schema.String,
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
  record_date: Schema.optionalKey(RecordDateSchema),
  source_cusip: Schema.String,
  source_isin: Schema.optionalKey(IsinSchema),
  source_rate: Schema.Number,
  source_symbol: Schema.String,
}).annotate({
  description: 'Spin-off.',
  jsonSchemaExamples: [
    {
      ex_date: '2023-08-15',
      id: '82e602f6-35bc-4651-a5dd-f6d88ff37c55',
      new_cusip: '85237B101',
      new_rate: 1,
      new_symbol: 'SRM',
      process_date: '2023-08-15',
      record_date: '2023-08-15',
      source_cusip: '48208F105',
      source_rate: 19.35,
      source_symbol: 'JUPW',
    },
  ],
})

export type SpinOff = Schema.Schema.Type<typeof SpinOffSchema>

export const StockAndCashMergerSchema = Schema.Struct({
  acquiree_cusip: Schema.String,
  acquiree_isin: Schema.optionalKey(IsinSchema),
  acquiree_rate: Schema.Number,
  acquiree_symbol: Schema.String,
  acquirer_cusip: Schema.String,
  acquirer_isin: Schema.optionalKey(IsinSchema),
  acquirer_rate: Schema.Number,
  acquirer_symbol: Schema.String,
  cash_rate: Schema.Number,
  currency: Schema.optionalKey(CurrencySchema),
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
}).annotate({
  description: 'Stock and cash merger.',
  jsonSchemaExamples: [
    {
      acquiree_cusip: '561409103',
      acquiree_rate: 1,
      acquiree_symbol: 'MLVF',
      acquirer_cusip: '31931U102',
      acquirer_rate: 0.7733,
      acquirer_symbol: 'FRBA',
      cash_rate: 7.8,
      effective_date: '2023-07-18',
      id: 'e5248356-2c06-42cf-aeb9-1595bd616cdb',
      payable_date: '2023-07-18',
      process_date: '2023-07-18',
    },
  ],
})

export type StockAndCashMerger = Schema.Schema.Type<typeof StockAndCashMergerSchema>

export const StockDividendSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  cusip: Schema.String,
  ex_date: ExDateSchema,
  id: CaIdSchema,
  isin: Schema.optionalKey(IsinSchema),
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
  rate: Schema.Number,
  record_date: Schema.optionalKey(RecordDateSchema),
  symbol: Schema.String,
}).annotate({
  description: 'Stock dividend.',
  jsonSchemaExamples: [
    {
      cusip: '605015106',
      ex_date: '2023-05-19',
      id: '3ae94c30-2d37-473a-bf29-5f7b4ab6d3ca',
      payable_date: '2023-05-05',
      process_date: '2023-05-19',
      rate: 0.05,
      record_date: '2023-05-22',
      symbol: 'MSBC',
    },
  ],
})

export type StockDividend = Schema.Schema.Type<typeof StockDividendSchema>

export const StockMergerSchema = Schema.Struct({
  acquiree_cusip: Schema.String,
  acquiree_isin: Schema.optionalKey(IsinSchema),
  acquiree_rate: Schema.Number,
  acquiree_symbol: Schema.String,
  acquirer_cusip: Schema.String,
  acquirer_isin: Schema.optionalKey(IsinSchema),
  acquirer_rate: Schema.Number,
  acquirer_symbol: Schema.String,
  currency: Schema.optionalKey(CurrencySchema),
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
}).annotate({
  description: 'Stock merger.',
  jsonSchemaExamples: [
    {
      acquiree_cusip: '53223X107',
      acquiree_rate: 1,
      acquiree_symbol: 'LSI',
      acquirer_cusip: '30225T102',
      acquirer_rate: 0.895,
      acquirer_symbol: 'EXR',
      effective_date: '2023-07-20',
      id: '728f8cb2-a00e-4bc7-ad14-d15fe82bbcff',
      payable_date: '2023-07-20',
      process_date: '2023-07-20',
    },
  ],
})

export type StockMerger = Schema.Schema.Type<typeof StockMergerSchema>

export const UnitSplitSchema = Schema.Struct({
  alternate_cusip: Schema.String,
  alternate_isin: Schema.optionalKey(IsinSchema),
  alternate_rate: Schema.Number,
  alternate_symbol: Schema.String,
  currency: Schema.optionalKey(CurrencySchema),
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  new_cusip: Schema.String,
  new_isin: Schema.optionalKey(IsinSchema),
  new_rate: Schema.Number,
  new_symbol: Schema.String,
  old_cusip: Schema.String,
  old_isin: Schema.optionalKey(IsinSchema),
  old_rate: Schema.Number,
  old_symbol: Schema.String,
  payable_date: Schema.optionalKey(PayableDateSchema),
  process_date: ProcessDateSchema,
}).annotate({
  description: 'Unit split.',
  jsonSchemaExamples: [
    {
      alternate_cusip: 'G5391L110',
      alternate_rate: 0.3333,
      alternate_symbol: 'LVROW',
      effective_date: '2023-03-01',
      id: '3e68e87e-ae95-4d68-91d1-715d52ef143a',
      new_cusip: 'G5391L102',
      new_rate: 1,
      new_symbol: 'LVRO',
      old_cusip: 'G8990L119',
      old_rate: 1,
      old_symbol: 'TPBAU',
      process_date: '2023-03-01',
    },
  ],
})

export type UnitSplit = Schema.Schema.Type<typeof UnitSplitSchema>

export const WorthlessRemovalSchema = Schema.Struct({
  currency: Schema.optionalKey(CurrencySchema),
  cusip: Schema.String,
  id: CaIdSchema,
  isin: Schema.optionalKey(IsinSchema),
  process_date: ProcessDateSchema,
  symbol: Schema.String,
}).annotate({
  description: 'Worthless removal.',
  jsonSchemaExamples: [
    {
      cusip: '078771300',
      id: '106c2149-ee04-4d2e-a943-98dbb4d21a3c',
      process_date: '2024-12-19',
      symbol: 'BLPH',
    },
  ],
})

export type WorthlessRemoval = Schema.Schema.Type<typeof WorthlessRemovalSchema>

export const CorporateActionsSchema = Schema.Struct({
  capital_gains_distributions: Schema.optionalKey(Schema.Array(CapitalGainsDistributionSchema)),
  cash_dividends: Schema.optionalKey(Schema.Array(CashDividendSchema)),
  cash_mergers: Schema.optionalKey(Schema.Array(CashMergerSchema)),
  forward_splits: Schema.optionalKey(Schema.Array(ForwardSplitSchema)),
  name_changes: Schema.optionalKey(Schema.Array(NameChangeSchema)),
  partial_calls: Schema.optionalKey(Schema.Array(PartialCallSchema)),
  redemptions: Schema.optionalKey(Schema.Array(RedemptionSchema)),
  reorganizations: Schema.optionalKey(Schema.Array(ReorganizationSchema)),
  reverse_splits: Schema.optionalKey(Schema.Array(ReverseSplitSchema)),
  rights_distributions: Schema.optionalKey(Schema.Array(RightsDistributionSchema)),
  spin_offs: Schema.optionalKey(Schema.Array(SpinOffSchema)),
  stock_and_cash_mergers: Schema.optionalKey(Schema.Array(StockAndCashMergerSchema)),
  stock_dividends: Schema.optionalKey(Schema.Array(StockDividendSchema)),
  stock_mergers: Schema.optionalKey(Schema.Array(StockMergerSchema)),
  unit_splits: Schema.optionalKey(Schema.Array(UnitSplitSchema)),
  worthless_removals: Schema.optionalKey(Schema.Array(WorthlessRemovalSchema)),
})

export type CorporateActions = Schema.Schema.Type<typeof CorporateActionsSchema>

export const NextPageTokenSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Pagination token for the next page.',
})

export type NextPageToken = Schema.Schema.Type<typeof NextPageTokenSchema>

export const CorporateActionsRespSchema = Schema.Struct({
  corporate_actions: CorporateActionsSchema,
  next_page_token: NextPageTokenSchema,
})

export type CorporateActionsResp = Schema.Schema.Type<typeof CorporateActionsRespSchema>

export const TimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'Timestamp in RFC-3339 format with nanosecond precision.' })

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const CryptoBarSchema = Schema.Struct({
  c: Schema.Number.annotate({ description: 'Closing price.' }),
  h: Schema.Number.annotate({ description: 'High price.' }),
  l: Schema.Number.annotate({ description: 'Low price.' }),
  n: Schema.Union([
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
    .annotate({ description: 'Trade count in the bar.' }),
  o: Schema.Number.annotate({ description: 'Opening price.' }),
  t: TimestampSchema,
  v: Schema.Number.annotate({ description: 'Bar volume.' }),
  vw: Schema.Number.annotate({ description: 'Volume weighted average price.' }),
}).annotate({
  description: 'OHLC aggregate of all the trades in a given interval.',
  jsonSchemaExamples: [
    { c: 29003, h: 29003, l: 28999, n: 4, o: 28999, t: '2022-05-27T10:18:00Z', v: 0.01, vw: 29001 },
  ],
})

export type CryptoBar = Schema.Schema.Type<typeof CryptoBarSchema>

export const CryptoBarsRespSchema = Schema.Struct({
  bars: Schema.Record(Schema.String, Schema.Array(CryptoBarSchema)),
  next_page_token: NextPageTokenSchema,
})

export type CryptoBarsResp = Schema.Schema.Type<typeof CryptoBarsRespSchema>

export const CryptoHistoricalLocSchema = Schema.Literals([
  'us',
  'us-1',
  'us-2',
  'eu-1',
  'bs-1',
]).annotate({ description: 'Crypto location from where the historical market data is retrieved.' })

export type CryptoHistoricalLoc = Schema.Schema.Type<typeof CryptoHistoricalLocSchema>

export const CryptoLatestBarsRespSchema = Schema.Struct({
  bars: Schema.Record(Schema.String, CryptoBarSchema),
})

export type CryptoLatestBarsResp = Schema.Schema.Type<typeof CryptoLatestBarsRespSchema>

export const CryptoLatestLocSchema = Schema.Literals([
  'us',
  'us-1',
  'us-2',
  'eu-1',
  'bs-1',
]).annotate({ description: 'Crypto location from where the latest market data is retrieved.' })

export type CryptoLatestLoc = Schema.Schema.Type<typeof CryptoLatestLocSchema>

export const CryptoOrderbookEntrySchema = Schema.Struct({
  p: Schema.Number.annotate({ description: 'Price.' }),
  s: Schema.Number.annotate({ description: 'Size.' }),
}).annotate({
  description: 'A single entry in a crypto orderbook.',
  jsonSchemaExamples: [{ p: 20846, s: 0.1902 }],
})

export type CryptoOrderbookEntry = Schema.Schema.Type<typeof CryptoOrderbookEntrySchema>

export const CryptoOrderbookSchema = Schema.Struct({
  a: Schema.Array(CryptoOrderbookEntrySchema),
  b: Schema.Array(CryptoOrderbookEntrySchema),
  t: TimestampSchema,
}).annotate({
  description: 'Snapshot of the orderbook.',
  jsonSchemaExamples: [
    {
      a: [
        { p: 20902, s: 0.0097 },
        { p: 21444, s: 0 },
      ],
      b: [
        { p: 20846, s: 0.1902 },
        { p: 20350, s: 0 },
      ],
      t: '2022-06-24T08:00:14.137774336Z',
    },
  ],
})

export type CryptoOrderbook = Schema.Schema.Type<typeof CryptoOrderbookSchema>

export const CryptoLatestOrderbooksRespSchema = Schema.Struct({
  orderbooks: Schema.Record(Schema.String, CryptoOrderbookSchema),
})

export type CryptoLatestOrderbooksResp = Schema.Schema.Type<typeof CryptoLatestOrderbooksRespSchema>

export const CryptoQuoteSchema = Schema.Struct({
  ap: Schema.Number.annotate({ description: 'Ask price.' }),
  as: Schema.Number.annotate({
    description: 'Ask size in the base asset (left side of the pair), with no lot multiplier.',
  }),
  bp: Schema.Number.annotate({ description: 'Bid price.' }),
  bs: Schema.Number.annotate({
    description: 'Bid size in the base asset (left side of the pair), with no lot multiplier.',
  }),
  t: TimestampSchema,
}).annotate({
  description: 'The best bid and ask information for a given security.',
  jsonSchemaExamples: [
    { ap: 29059, as: 3.252, bp: 29058, bs: 0.3544, t: '2022-05-26T11:47:18.44347136Z' },
  ],
})

export type CryptoQuote = Schema.Schema.Type<typeof CryptoQuoteSchema>

export const CryptoLatestQuotesRespSchema = Schema.Struct({
  quotes: Schema.Record(Schema.String, CryptoQuoteSchema),
})

export type CryptoLatestQuotesResp = Schema.Schema.Type<typeof CryptoLatestQuotesRespSchema>

export const CryptoTakerSideSchema = Schema.Literals(['B', 'S', '-']).annotate({
  description: 'Taker side: B for buyer, S for seller, or - when the side is unknown.\n',
})

export type CryptoTakerSide = Schema.Schema.Type<typeof CryptoTakerSideSchema>

export const CryptoTradeSchema = Schema.Struct({
  i: Schema.Union([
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
    .annotate({ description: 'Trade ID.' }),
  p: Schema.Number.annotate({ description: 'Trade price.' }),
  s: Schema.Number.annotate({ description: 'Trade size.' }),
  t: TimestampSchema,
  tks: CryptoTakerSideSchema,
}).annotate({
  description: 'A crypto trade.',
  jsonSchemaExamples: [
    { i: 31455277, p: 29798, s: 0.1209, t: '2022-05-18T12:00:05.225055Z', tks: 'S' },
  ],
})

export type CryptoTrade = Schema.Schema.Type<typeof CryptoTradeSchema>

export const CryptoLatestTradesRespSchema = Schema.Struct({
  trades: Schema.Record(Schema.String, CryptoTradeSchema),
})

export type CryptoLatestTradesResp = Schema.Schema.Type<typeof CryptoLatestTradesRespSchema>

export const CryptoQuotesRespSchema = Schema.Struct({
  next_page_token: NextPageTokenSchema,
  quotes: Schema.Record(Schema.String, Schema.Array(CryptoQuoteSchema)),
})

export type CryptoQuotesResp = Schema.Schema.Type<typeof CryptoQuotesRespSchema>

export const CryptoSnapshotSchema = Schema.Struct({
  dailyBar: Schema.optionalKey(CryptoBarSchema),
  latestQuote: Schema.optionalKey(CryptoQuoteSchema),
  latestTrade: Schema.optionalKey(CryptoTradeSchema),
  minuteBar: Schema.optionalKey(CryptoBarSchema),
  prevDailyBar: Schema.optionalKey(CryptoBarSchema),
}).annotate({
  description:
    'A snapshot provides the latest trade, latest quote, latest minute bar, latest daily bar and previous daily bar.\n',
})

export type CryptoSnapshot = Schema.Schema.Type<typeof CryptoSnapshotSchema>

export const CryptoSnapshotsRespSchema = Schema.Struct({
  snapshots: Schema.Record(Schema.String, CryptoSnapshotSchema),
})

export type CryptoSnapshotsResp = Schema.Schema.Type<typeof CryptoSnapshotsRespSchema>

export const CryptoTradesRespSchema = Schema.Struct({
  next_page_token: NextPageTokenSchema,
  trades: Schema.Record(Schema.String, Schema.Array(CryptoTradeSchema)),
})

export type CryptoTradesResp = Schema.Schema.Type<typeof CryptoTradesRespSchema>

export const DataQualitySchema = Schema.Literals(['complete', 'all'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('complete')))
  .annotate({
    description:
      'Controls which corporate actions are returned based on data quality.\n\n- `complete` (default): exclude corporate actions that are still missing required\n  fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed.\n  Already-processed corporate actions are always included, even if they would\n  otherwise be considered incomplete.\n- `all`: return matching corporate actions regardless of field completeness.\n',
  })

export type DataQuality = Schema.Schema.Type<typeof DataQualitySchema>

export const DateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({ description: 'Date in RFC-3339.' })

export type Date = Schema.Schema.Type<typeof DateSchema>

export const FixedIncomePriceSchema = Schema.Struct({
  p: Schema.Number.annotate({ description: 'Price' }),
  t: TimestampSchema,
  ytm: Schema.optionalKey(Schema.Number.annotate({ description: 'Yield to maturity.' })),
  ytw: Schema.optionalKey(Schema.Number.annotate({ description: 'Yield to worst.' })),
}).annotate({
  description: 'The price of the instrument as a percentage of its par value.',
  jsonSchemaExamples: [{ p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 }],
})

export type FixedIncomePrice = Schema.Schema.Type<typeof FixedIncomePriceSchema>

export const FixedIncomeLatestPricesRespSchema = Schema.Struct({
  prices: Schema.Record(Schema.String, FixedIncomePriceSchema),
}).annotate({
  description: 'Latest fixed-income prices keyed by ISIN.',
  jsonSchemaExamples: [
    {
      prices: {
        US912797KJ59: { p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 },
      },
    },
  ],
})

export type FixedIncomeLatestPricesResp = Schema.Schema.Type<
  typeof FixedIncomeLatestPricesRespSchema
>

export const FixedIncomeQuoteSchema = Schema.Struct({
  ams: Schema.Union([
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
    .annotate({ description: 'Best ask minimum trade size in par value.' }),
  ap: Schema.Number.annotate({ description: 'Best ask price. 0 means there is no active ask.' }),
  as: Schema.Union([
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
    .annotate({ description: 'Best ask size in par value. 0 means there is no active ask.' }),
  aytm: Schema.Number.annotate({ description: 'Best ask yield to maturity.' }),
  aytw: Schema.Number.annotate({ description: 'Best ask yield to worst.' }),
  bms: Schema.Union([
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
    .annotate({ description: 'Best bid minimum trade size in par value.' }),
  bp: Schema.Number.annotate({ description: 'Best bid price. 0 means there is no active bid.' }),
  bs: Schema.Union([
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
    .annotate({ description: 'Best bid size in par value. 0 means there is no active bid.' }),
  bytm: Schema.Number.annotate({ description: 'Best bid yield to maturity.' }),
  bytw: Schema.Number.annotate({ description: 'Best bid yield to worst.' }),
  t: TimestampSchema,
}).annotate({
  description:
    'The best bid and ask information for a given fixed income security. A value of 0 means there is no active bid or ask for that field.\n',
  jsonSchemaExamples: [
    {
      ams: 1000,
      ap: 99.91958333,
      as: 1000000,
      aytm: 2.226923,
      aytw: 2.226923,
      bms: 1000,
      bp: 99.81091667,
      bs: 1000000,
      bytm: 5.236154,
      bytw: 5.236154,
      t: '2026-05-21T06:56:01.882466873Z',
    },
  ],
})

export type FixedIncomeQuote = Schema.Schema.Type<typeof FixedIncomeQuoteSchema>

export const FixedIncomeLatestQuotesRespSchema = Schema.Struct({
  quotes: Schema.Record(Schema.String, FixedIncomeQuoteSchema),
}).annotate({
  description: 'Latest fixed-income best bid and ask quotes keyed by ISIN.',
  jsonSchemaExamples: [
    {
      quotes: {
        US912797SX61: {
          ams: 1000,
          ap: 99.91958333,
          as: 1000000,
          aytm: 2.226923,
          aytw: 2.226923,
          bms: 1000,
          bp: 99.81091667,
          bs: 1000000,
          bytm: 5.236154,
          bytw: 5.236154,
          t: '2026-05-21T06:56:01.882466873Z',
        },
      },
    },
  ],
})

export type FixedIncomeLatestQuotesResp = Schema.Schema.Type<
  typeof FixedIncomeLatestQuotesRespSchema
>

export const MarketTypeSchema = Schema.Literals(['stocks', 'crypto']).annotate({
  description: 'Market type (stocks or crypto).',
})

export type MarketType = Schema.Schema.Type<typeof MarketTypeSchema>

export const MostActiveSchema = Schema.Struct({
  symbol: Schema.String,
  trade_count: Schema.Union([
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
    .annotate({ description: 'Cumulative trade count for the current trading day.' }),
  volume: Schema.Union([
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
    .annotate({ description: 'Cumulative volume for the current trading day.' }),
}).annotate({
  description: 'A stock that is most active by either volume or trade count.',
  jsonSchemaExamples: [{ symbol: 'AAPL', trade_count: 639626, volume: 122709184 }],
})

export type MostActive = Schema.Schema.Type<typeof MostActiveSchema>

export const MostActivesRespSchema = Schema.Struct({
  last_updated: Schema.String.annotate({
    description:
      'Time when the most actives were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
  }),
  most_actives: Schema.Array(MostActiveSchema).annotate({
    description: 'List of top N most active symbols.',
  }),
})

export type MostActivesResp = Schema.Schema.Type<typeof MostActivesRespSchema>

export const MoverSchema = Schema.Struct({
  change: Schema.Number.annotate({ description: 'Difference in change for the day.' }),
  percent_change: Schema.Number.annotate({
    description: 'Percentage difference change for the day.',
  }),
  price: Schema.Number.annotate({ description: 'Current price of market moving asset.' }),
  symbol: Schema.String.annotate({ description: 'Symbol of market moving asset.' }),
}).annotate({
  description: 'A symbol whose price moved significantly.',
  jsonSchemaExamples: [{ change: 2.46, percent_change: 145.56, price: 4.15, symbol: 'AGRI' }],
})

export type Mover = Schema.Schema.Type<typeof MoverSchema>

export const MoversRespSchema = Schema.Struct({
  gainers: Schema.Array(MoverSchema).annotate({ description: 'List of top N gainers.' }),
  last_updated: Schema.String.annotate({
    description:
      'Time when the movers were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
  }),
  losers: Schema.Array(MoverSchema).annotate({ description: 'List of top N losers.' }),
  market_type: MarketTypeSchema,
}).annotate({ description: 'Contains list of market movers.' })

export type MoversResp = Schema.Schema.Type<typeof MoversRespSchema>

export const NewsImageSchema = Schema.Struct({
  size: Schema.Literals(['thumb', 'small', 'large']).annotate({
    description: 'Possible values for size are thumb, small and large.',
    jsonSchemaExamples: ['thumb'],
  }),
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'URL to image from news article.' }),
}).annotate({
  description:
    'A model representing images for a news article. Simply a URL to the image along with a size parameter suggesting the display size of the image.',
})

export type NewsImage = Schema.Schema.Type<typeof NewsImageSchema>

export const NewsSchema = Schema.Struct({
  author: Schema.String.annotate({
    description: 'Original author of news article (may be empty).',
  }),
  content: Schema.String.annotate({
    description: 'Content of the news article (might contain HTML, may be empty).',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date article was created (RFC-3339).' }),
  headline: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Headline or title of the article.' }),
  id: Schema.Union([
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
    .annotate({ description: 'News article ID.' }),
  images: Schema.Array(NewsImageSchema)
    .check(Schema.isUnique())
    .annotate({ description: 'List of images (URLs) related to given article (may be empty).' }),
  source: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Source from which the news originated.' }),
  summary: Schema.String.annotate({
    description: 'Summary text for the article (may be first sentence of content or may be empty).',
  }),
  symbols: Schema.Array(Schema.String).annotate({
    description: 'List of related or mentioned symbols.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date article was updated (RFC-3339).' }),
  url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'URL of article (if applicable).',
    }),
  ),
}).annotate({ description: 'Model representing a news article.' })

export type News = Schema.Schema.Type<typeof NewsSchema>

export const NewsRespSchema = Schema.Struct({
  news: Schema.Array(NewsSchema),
  next_page_token: NextPageTokenSchema,
})

export type NewsResp = Schema.Schema.Type<typeof NewsRespSchema>

export const OptionBarSchema = Schema.Struct({
  c: Schema.Number.annotate({ description: 'Closing price.' }),
  h: Schema.Number.annotate({ description: 'High price.' }),
  l: Schema.Number.annotate({ description: 'Low price.' }),
  n: Schema.Union([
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
    .annotate({ description: 'Trade count in the bar.' }),
  o: Schema.Number.annotate({ description: 'Opening price.' }),
  t: TimestampSchema,
  v: Schema.Union([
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
    .annotate({ description: 'Bar volume.' }),
  vw: Schema.Number.annotate({ description: 'Volume weighted average price.' }),
}).annotate({
  description: 'OHLC aggregate of all the trades in a given interval.',
  jsonSchemaExamples: [
    { c: 0.23, h: 0.28, l: 0.23, n: 26, o: 0.28, t: '2024-01-18T05:00:00Z', v: 224, vw: 0.245045 },
  ],
})

export type OptionBar = Schema.Schema.Type<typeof OptionBarSchema>

export const OptionBarsRespSchema = Schema.Struct({
  bars: Schema.Record(Schema.String, Schema.Array(OptionBarSchema)),
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
})

export type OptionBarsResp = Schema.Schema.Type<typeof OptionBarsRespSchema>

export const OptionConditionsSchema = Schema.Record(Schema.String, Schema.String).annotate({
  jsonSchemaExamples: [
    {
      a: 'SLAN - Single Leg Auction Non ISO',
      e: 'SLFT - Single Leg Floor Trade',
      g: 'MLAT - Multi Leg Auction',
    },
  ],
})

export type OptionConditions = Schema.Schema.Type<typeof OptionConditionsSchema>

export const OptionExchangesSchema = Schema.Record(Schema.String, Schema.String).annotate({
  jsonSchemaExamples: [{ A: 'NYSE American Options', Q: 'Nasdaq Options' }],
})

export type OptionExchanges = Schema.Schema.Type<typeof OptionExchangesSchema>

export const OptionFeedSchema = Schema.Literals(['opra', 'indicative']).pipe(
  Schema.withDecodingDefault(Effect.succeed('opra')),
)

export type OptionFeed = Schema.Schema.Type<typeof OptionFeedSchema>

export const OptionGreeksSchema = Schema.Struct({
  delta: Schema.Number,
  gamma: Schema.Number,
  rho: Schema.Number,
  theta: Schema.Number,
  vega: Schema.Number,
}).annotate({
  description: 'The greeks for the contract calculated using the Black-Scholes model.',
})

export type OptionGreeks = Schema.Schema.Type<typeof OptionGreeksSchema>

export const OptionQuoteSchema = Schema.Struct({
  ap: Schema.Number.annotate({ description: 'Ask price.' }),
  as: Schema.Number.check(Schema.isUint32()).annotate({ description: 'Ask size.' }),
  ax: Schema.String.annotate({ description: 'Ask exchange.' }),
  bp: Schema.Number.annotate({ description: 'Bid price.' }),
  bs: Schema.Number.check(Schema.isUint32()).annotate({ description: 'Bid size.' }),
  bx: Schema.String.annotate({ description: 'Bid exchange.' }),
  c: Schema.String.annotate({ description: 'Quote condition.' }),
  t: TimestampSchema,
}).annotate({
  description: 'The best bid and ask information for a given option.\n',
  jsonSchemaExamples: [
    {
      ap: 0.16,
      as: 669,
      ax: 'w',
      bp: 0.15,
      bs: 164,
      bx: 'W',
      c: 'A',
      t: '2024-02-28T15:30:28.046330624Z',
    },
  ],
})

export type OptionQuote = Schema.Schema.Type<typeof OptionQuoteSchema>

export const OptionLatestQuotesRespSchema = Schema.Struct({
  quotes: Schema.Record(Schema.String, OptionQuoteSchema),
})

export type OptionLatestQuotesResp = Schema.Schema.Type<typeof OptionLatestQuotesRespSchema>

export const OptionTradeSchema = Schema.Struct({
  c: Schema.String.annotate({ description: 'Trade condition.' }),
  p: Schema.Number.annotate({ description: 'Trade price.' }),
  s: Schema.Number.check(Schema.isUint32()).annotate({ description: 'Trade size.' }),
  t: TimestampSchema,
  x: Schema.String,
}).annotate({
  description: 'An option trade.',
  jsonSchemaExamples: [{ c: 'I', p: 0.37, s: 1, t: '2024-01-18T15:03:44.56339456Z', x: 'B' }],
})

export type OptionTrade = Schema.Schema.Type<typeof OptionTradeSchema>

export const OptionLatestTradesRespSchema = Schema.Struct({
  trades: Schema.Record(Schema.String, OptionTradeSchema),
})

export type OptionLatestTradesResp = Schema.Schema.Type<typeof OptionLatestTradesRespSchema>

export const OptionSnapshotSchema = Schema.Struct({
  dailyBar: Schema.optionalKey(OptionBarSchema),
  greeks: Schema.optionalKey(OptionGreeksSchema),
  impliedVolatility: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Implied volatility calculated using the Black-Scholes model.',
    }),
  ),
  latestQuote: Schema.optionalKey(OptionQuoteSchema),
  latestTrade: Schema.optionalKey(OptionTradeSchema),
  minuteBar: Schema.optionalKey(OptionBarSchema),
  prevDailyBar: Schema.optionalKey(OptionBarSchema),
}).annotate({ description: 'A snapshot provides the latest trade and latest quote.' })

export type OptionSnapshot = Schema.Schema.Type<typeof OptionSnapshotSchema>

export const OptionSnapshotsRespSchema = Schema.Struct({
  next_page_token: NextPageTokenSchema,
  snapshots: Schema.Record(Schema.String, OptionSnapshotSchema),
})

export type OptionSnapshotsResp = Schema.Schema.Type<typeof OptionSnapshotsRespSchema>

export const OptionTradesRespSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
  trades: Schema.Record(Schema.String, Schema.Array(OptionTradeSchema)),
})

export type OptionTradesResp = Schema.Schema.Type<typeof OptionTradesRespSchema>

export const RegionSchema = Schema.Literals(['us', 'non_us', 'all'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('us')))
  .annotate({
    description:
      'The region to filter corporate actions by.\n\n- `us`: only US corporate actions\n- `non_us`: only non-US corporate actions\n- `all`: both US and non-US corporate actions\n',
  })

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const SortSchema = Schema.Literals(['asc', 'desc'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
  .annotate({ description: 'Sort data in ascending or descending order.' })

export type Sort = Schema.Schema.Type<typeof SortSchema>

export const StockAdjustmentSchema = Schema.Literals([
  'raw',
  'split',
  'dividend',
  'spin-off',
  'all',
]).annotate({ description: 'One adjustment applied to historical stock bars.' })

export type StockAdjustment = Schema.Schema.Type<typeof StockAdjustmentSchema>

export const StockAuctionSchema = Schema.Struct({
  c: Schema.String.annotate({
    description:
      'The condition flag indicating that this is an auction. See `v2/stocks/meta/conditions/trade` for more details.\n',
  }),
  p: Schema.Number.annotate({ description: 'Auction price.' }),
  s: Schema.optionalKey(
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
      .annotate({ description: 'Auction trade size.' }),
  ),
  t: TimestampSchema,
  x: Schema.String.annotate({
    description: 'Exchange code. See `v2/stocks/meta/exchanges` for more details.',
  }),
}).annotate({
  description: 'An auction\n',
  jsonSchemaExamples: [{ c: 'O', p: 135, t: '2022-10-13T13:30:01.688322951Z', x: 'Q' }],
})

export type StockAuction = Schema.Schema.Type<typeof StockAuctionSchema>

export const StockAuctionFeedSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('sip')),
)

export type StockAuctionFeed = Schema.Schema.Type<typeof StockAuctionFeedSchema>

export const StockDailyAuctionsSchema = Schema.Struct({
  c: Schema.Array(StockAuctionSchema).annotate({
    description:
      'Closing auctions. Every price / exchange / condition triplet is only shown once, with its earliest timestamp.',
  }),
  d: DateSchema,
  o: Schema.Array(StockAuctionSchema).annotate({ description: 'Opening auctions.' }),
}).annotate({ description: 'Opening and closing auction prices for a given day.\n' })

export type StockDailyAuctions = Schema.Schema.Type<typeof StockDailyAuctionsSchema>

export const StockAuctionsRespSchema = Schema.Struct({
  auctions: Schema.Record(Schema.String, Schema.Array(StockDailyAuctionsSchema)),
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
})

export type StockAuctionsResp = Schema.Schema.Type<typeof StockAuctionsRespSchema>

export const StockAuctionsRespSingleSchema = Schema.Struct({
  auctions: Schema.Array(StockDailyAuctionsSchema),
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
  symbol: Schema.String,
})

export type StockAuctionsRespSingle = Schema.Schema.Type<typeof StockAuctionsRespSingleSchema>

export const StockBarSchema = Schema.Struct({
  c: Schema.Number.annotate({ description: 'Closing price.' }),
  h: Schema.Number.annotate({ description: 'High price.' }),
  l: Schema.Number.annotate({ description: 'Low price.' }),
  n: Schema.Union([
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
    .annotate({ description: 'Trade count in the bar.' }),
  o: Schema.Number.annotate({ description: 'Opening price.' }),
  t: TimestampSchema,
  v: Schema.Union([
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
    .annotate({ description: 'Bar volume.' }),
  vw: Schema.Number.annotate({ description: 'Volume weighted average price.' }),
}).annotate({
  description: 'OHLC aggregate of all the trades in a given interval.\n',
  jsonSchemaExamples: [
    {
      c: 178.08,
      h: 178.34,
      l: 177.76,
      n: 1727,
      o: 178.26,
      t: '2022-01-03T09:00:00Z',
      v: 60937,
      vw: 177.954244,
    },
  ],
})

export type StockBar = Schema.Schema.Type<typeof StockBarSchema>

export const StockBarsRespSchema = Schema.Struct({
  bars: Schema.Record(Schema.String, Schema.Array(StockBarSchema)),
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
})

export type StockBarsResp = Schema.Schema.Type<typeof StockBarsRespSchema>

export const StockBarsRespSingleSchema = Schema.Struct({
  bars: Schema.Array(StockBarSchema),
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
  symbol: Schema.String,
})

export type StockBarsRespSingle = Schema.Schema.Type<typeof StockBarsRespSingleSchema>

export const StockConditionsSchema = Schema.Record(Schema.String, Schema.String).annotate({
  jsonSchemaExamples: [{ '@': 'Regular Sale', A: 'Acquisition', B: 'Bunched Trade' }],
})

export type StockConditions = Schema.Schema.Type<typeof StockConditionsSchema>

export const StockExchangesSchema = Schema.Record(Schema.String, Schema.String).annotate({
  jsonSchemaExamples: [{ N: 'New York Stock Exchange', V: 'IEX' }],
})

export type StockExchanges = Schema.Schema.Type<typeof StockExchangesSchema>

export const StockHistoricalFeedSchema = Schema.Literals(['iex', 'otc', 'sip', 'boats']).pipe(
  Schema.withDecodingDefault(Effect.succeed('sip')),
)

export type StockHistoricalFeed = Schema.Schema.Type<typeof StockHistoricalFeedSchema>

export const StockLatestBarsRespSchema = Schema.Struct({
  bars: Schema.Record(Schema.String, StockBarSchema),
  currency: Schema.optionalKey(Schema.String),
})

export type StockLatestBarsResp = Schema.Schema.Type<typeof StockLatestBarsRespSchema>

export const StockLatestBarsRespSingleSchema = Schema.Struct({
  bar: StockBarSchema,
  currency: Schema.optionalKey(Schema.String),
  symbol: Schema.String,
})

export type StockLatestBarsRespSingle = Schema.Schema.Type<typeof StockLatestBarsRespSingleSchema>

export const StockLatestFeedSchema = Schema.Literals([
  'delayed_sip',
  'iex',
  'otc',
  'sip',
  'boats',
  'overnight',
])

export type StockLatestFeed = Schema.Schema.Type<typeof StockLatestFeedSchema>

export const StockTapeSchema = Schema.Literals(['A', 'B', 'C', 'N', 'O']).annotate({
  description:
    '- A: New York Stock Exchange\n- B: NYSE Arca, Bats, IEX and other regional exchanges\n- C: NASDAQ\n- N: Overnight\n- O: OTC\n',
})

export type StockTape = Schema.Schema.Type<typeof StockTapeSchema>

export const StockQuoteSchema = Schema.Struct({
  ap: Schema.Number.annotate({ description: 'Ask price. 0 means the security has no active ask.' }),
  as: Schema.Number.check(Schema.isUint32()).annotate({
    description: 'Ask size in shares (round lots prior to November 3, 2025).',
  }),
  ax: Schema.String.annotate({
    description: 'Ask exchange. See `v2/stocks/meta/exchanges` for more details.',
  }),
  bp: Schema.Number.annotate({ description: 'Bid price. 0 means the security has no active bid.' }),
  bs: Schema.Number.check(Schema.isUint32()).annotate({
    description: 'Bid size in shares (round lots prior to November 3, 2025).',
  }),
  bx: Schema.String.annotate({
    description: 'Bid exchange. See `v2/stocks/meta/exchanges` for more details.',
  }),
  c: Schema.Array(Schema.String).annotate({
    description:
      'Condition flags. See `v2/stocks/meta/conditions/quote` for more details. If the array contains one flag, it applies to both the bid and ask. If the array contains two flags, the first one applies to the bid and the second one to the ask.\n',
  }),
  t: TimestampSchema,
  z: StockTapeSchema,
}).annotate({
  description: 'The best bid and ask information for a given security.',
  jsonSchemaExamples: [
    {
      ap: 387.7,
      as: 1,
      ax: 'C',
      bp: 387.67,
      bs: 1,
      bx: 'N',
      c: ['R'],
      t: '2021-02-06T13:35:08.946977536Z',
      z: 'C',
    },
  ],
})

export type StockQuote = Schema.Schema.Type<typeof StockQuoteSchema>

export const StockLatestQuotesRespSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  quotes: Schema.Record(Schema.String, StockQuoteSchema),
})

export type StockLatestQuotesResp = Schema.Schema.Type<typeof StockLatestQuotesRespSchema>

export const StockLatestQuotesRespSingleSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  quote: StockQuoteSchema,
  symbol: Schema.String,
})

export type StockLatestQuotesRespSingle = Schema.Schema.Type<
  typeof StockLatestQuotesRespSingleSchema
>

export const StockTradeUpdateSchema = Schema.Literals([
  'canceled',
  'incorrect',
  'corrected',
]).annotate({
  description:
    "Update to the trade. This field is optional, if it's missing, the trade is valid. Otherwise, it can have these values:\n - canceled: indicates that the trade has been canceled\n - incorrect: indicates that the trade has been corrected and the given trade is no longer valid\n - corrected: indicates that this trade is the correction of a previous (incorrect) trade\n",
})

export type StockTradeUpdate = Schema.Schema.Type<typeof StockTradeUpdateSchema>

export const StockTradeSchema = Schema.Struct({
  c: Schema.Array(Schema.String).annotate({
    description: 'Condition flags. See `v2/stocks/meta/conditions/trade` for more details.',
  }),
  i: Schema.Union([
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
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .annotate({ description: 'Trade ID sent by the exchange.' }),
  p: Schema.Number.annotate({ description: 'Trade price.' }),
  s: Schema.Number.check(Schema.isUint32()).annotate({ description: 'Trade size.' }),
  t: TimestampSchema,
  u: Schema.optionalKey(StockTradeUpdateSchema),
  x: Schema.String.annotate({
    description: 'Exchange code. See `v2/stocks/meta/exchanges` for more details.',
  }),
  z: StockTapeSchema,
}).annotate({
  description: 'A stock trade.',
  jsonSchemaExamples: [
    { c: ['@', 'T'], i: 1, p: 178.26, s: 246, t: '2022-01-03T09:00:00.086175744Z', x: 'P', z: 'C' },
  ],
})

export type StockTrade = Schema.Schema.Type<typeof StockTradeSchema>

export const StockLatestTradesRespSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  trades: Schema.Record(Schema.String, StockTradeSchema),
})

export type StockLatestTradesResp = Schema.Schema.Type<typeof StockLatestTradesRespSchema>

export const StockLatestTradesRespSingleSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  symbol: Schema.String,
  trade: StockTradeSchema,
})

export type StockLatestTradesRespSingle = Schema.Schema.Type<
  typeof StockLatestTradesRespSingleSchema
>

export const StockQuotesRespSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
  quotes: Schema.Record(Schema.String, Schema.Array(StockQuoteSchema)),
})

export type StockQuotesResp = Schema.Schema.Type<typeof StockQuotesRespSchema>

export const StockQuotesRespSingleSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
  quotes: Schema.Array(StockQuoteSchema),
  symbol: Schema.String,
})

export type StockQuotesRespSingle = Schema.Schema.Type<typeof StockQuotesRespSingleSchema>

export const StockSnapshotSchema = Schema.Struct({
  dailyBar: Schema.optionalKey(StockBarSchema),
  latestQuote: Schema.optionalKey(StockQuoteSchema),
  latestTrade: Schema.optionalKey(StockTradeSchema),
  minuteBar: Schema.optionalKey(StockBarSchema),
  prevDailyBar: Schema.optionalKey(StockBarSchema),
}).annotate({
  description:
    'A snapshot provides the latest trade, latest quote, latest minute bar, current daily bar and previous daily bar.\n',
})

export type StockSnapshot = Schema.Schema.Type<typeof StockSnapshotSchema>

export const StockSnapshotsRespSchema = Schema.Record(Schema.String, StockSnapshotSchema)

export type StockSnapshotsResp = Schema.Schema.Type<typeof StockSnapshotsRespSchema>

export const StockSnapshotsRespSingleSchema = (() => {
  const M0 = StockSnapshotSchema
  const M1 = Schema.Struct({
    currency: Schema.optionalKey(Schema.String),
    symbol: Schema.optionalKey(Schema.String),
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

export type StockSnapshotsRespSingle = Schema.Schema.Type<typeof StockSnapshotsRespSingleSchema>

export const StockTradesRespSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
  trades: Schema.Record(Schema.String, Schema.Array(StockTradeSchema)),
})

export type StockTradesResp = Schema.Schema.Type<typeof StockTradesRespSchema>

export const StockTradesRespSingleSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  next_page_token: NextPageTokenSchema,
  symbol: Schema.String,
  trades: Schema.Array(StockTradeSchema),
})

export type StockTradesRespSingle = Schema.Schema.Type<typeof StockTradesRespSingleSchema>

export const StockV3BarSchema = Schema.Struct({
  c: Schema.String.annotate({
    description: 'Price of the last trade in the bar, in the native quotation currency.',
  }),
  h: Schema.String.annotate({
    description: 'Highest trade price in the bar, in the native quotation currency.',
  }),
  l: Schema.String.annotate({
    description: 'Lowest trade price in the bar, in the native quotation currency.',
  }),
  n: Schema.String.annotate({ description: 'Number of trades in the bar.' }),
  o: Schema.String.annotate({
    description: 'Price of the first trade in the bar, in the native quotation currency.',
  }),
  t: TimestampSchema,
  v: Schema.String.annotate({ description: 'Number of shares traded in the bar.' }),
  vw: Schema.String.annotate({
    description:
      'Volume-weighted average price of the trades in the bar, in the native quotation currency.',
  }),
}).annotate({
  description:
    'OHLC aggregate of trades in an interval.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nBars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  jsonSchemaExamples: [
    {
      c: '57.88',
      h: '60.08',
      l: '57.88',
      n: '14950',
      o: '59.92',
      t: '2026-09-22T22:00:00Z',
      v: '2540940',
      vw: '58.365',
    },
  ],
})

export type StockV3Bar = Schema.Schema.Type<typeof StockV3BarSchema>

export const StockV3BarsRespSchema = Schema.Struct({
  bars: Schema.Record(Schema.String, Schema.Array(StockV3BarSchema)).annotate({
    description: 'Bars keyed by symbol (`TICKER:MIC`).',
  }),
  next_page_token: NextPageTokenSchema,
})

export type StockV3BarsResp = Schema.Schema.Type<typeof StockV3BarsRespSchema>

export const StockV3HistoricalFeedSchema = Schema.Literals([
  'euroctp',
  'xetr',
  'xhkg',
  'xlon',
  'xsau',
])

export type StockV3HistoricalFeed = Schema.Schema.Type<typeof StockV3HistoricalFeedSchema>

export const StockV3LatestBarsRespSchema = Schema.Struct({
  bars: Schema.Record(Schema.String, StockV3BarSchema).annotate({
    description: 'The latest minute bars keyed by symbol (`TICKER:MIC`).',
  }),
})

export type StockV3LatestBarsResp = Schema.Schema.Type<typeof StockV3LatestBarsRespSchema>

export const StockV3LatestFeedSchema = Schema.Literals(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'])

export type StockV3LatestFeed = Schema.Schema.Type<typeof StockV3LatestFeedSchema>

export const StockV3QuoteSchema = Schema.Struct({
  ap: Schema.String.annotate({ description: 'Best ask price, in the native quotation currency.' }),
  as: Schema.String.annotate({ description: 'Number of shares available at the best ask price.' }),
  bp: Schema.String.annotate({ description: 'Best bid price, in the native quotation currency.' }),
  bs: Schema.String.annotate({ description: 'Number of shares available at the best bid price.' }),
  t: TimestampSchema,
}).annotate({
  description: 'The best bid and offer (BBO) for the symbol.\n',
  jsonSchemaExamples: [
    { ap: '57.84', as: '260', bp: '57.82', bs: '520', t: '2026-09-24T13:30:00.041325568Z' },
  ],
})

export type StockV3Quote = Schema.Schema.Type<typeof StockV3QuoteSchema>

export const StockV3LatestQuotesRespSchema = Schema.Struct({
  quotes: Schema.Record(Schema.String, StockV3QuoteSchema).annotate({
    description: 'The latest quotes keyed by symbol (`TICKER:MIC`).',
  }),
})

export type StockV3LatestQuotesResp = Schema.Schema.Type<typeof StockV3LatestQuotesRespSchema>

export const StockV3TradeSchema = Schema.Struct({
  i: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Trade ID. Omitted when the venue does not publish one.',
    }),
  ),
  m: Schema.String.annotate({
    description:
      'MIC of the execution venue that published the print. It can differ from the listing MIC in the symbol.',
  }),
  p: Schema.String.annotate({ description: 'Trade price, in the native quotation currency.' }),
  s: Schema.String.annotate({ description: 'Number of shares traded.' }),
  t: TimestampSchema,
}).annotate({
  description:
    'A trade print published by an execution venue.\nTrades may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  jsonSchemaExamples: [
    { i: '1', m: 'XETR', p: '57.84', s: '120', t: '2026-09-24T13:30:00.086175744Z' },
    { m: 'CEUX', p: '57.84', s: '45', t: '2026-09-24T13:30:01.244839680Z' },
  ],
})

export type StockV3Trade = Schema.Schema.Type<typeof StockV3TradeSchema>

export const StockV3LatestTradesRespSchema = Schema.Struct({
  trades: Schema.Record(Schema.String, StockV3TradeSchema).annotate({
    description: 'The latest trades keyed by symbol (`TICKER:MIC`).',
  }),
})

export type StockV3LatestTradesResp = Schema.Schema.Type<typeof StockV3LatestTradesRespSchema>

export const StockV3QuotesRespSchema = Schema.Struct({
  next_page_token: NextPageTokenSchema,
  quotes: Schema.Record(Schema.String, Schema.Array(StockV3QuoteSchema)).annotate({
    description: 'Quotes keyed by symbol (`TICKER:MIC`).',
  }),
})

export type StockV3QuotesResp = Schema.Schema.Type<typeof StockV3QuotesRespSchema>

export const StockV3SnapshotSchema = Schema.Struct({
  daily_bar: Schema.optionalKey(StockV3BarSchema),
  latest_quote: Schema.optionalKey(StockV3QuoteSchema),
  latest_trade: Schema.optionalKey(StockV3TradeSchema),
  minute_bar: Schema.optionalKey(StockV3BarSchema),
  prev_daily_bar: Schema.optionalKey(StockV3BarSchema),
}).annotate({
  description:
    'The latest trade, latest quote, minute bar, current daily bar, and previous daily bar for one symbol.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nTrades and bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
})

export type StockV3Snapshot = Schema.Schema.Type<typeof StockV3SnapshotSchema>

export const StockV3SnapshotsRespSchema = Schema.Struct({
  snapshots: Schema.Record(Schema.String, StockV3SnapshotSchema).annotate({
    description: 'Snapshots keyed by symbol (`TICKER:MIC`).',
  }),
})

export type StockV3SnapshotsResp = Schema.Schema.Type<typeof StockV3SnapshotsRespSchema>

export const StockV3TradesRespSchema = Schema.Struct({
  next_page_token: NextPageTokenSchema,
  trades: Schema.Record(Schema.String, Schema.Array(StockV3TradeSchema)).annotate({
    description: 'Trades keyed by symbol (`TICKER:MIC`).',
  }),
})

export type StockV3TradesResp = Schema.Schema.Type<typeof StockV3TradesRespSchema>

export const CasCusipsParamsSchema = Schema.String
export const CasDataQualityParamsSchema = DataQualitySchema
export const CasEndParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const CasEventsLastEventIdParamsSchema = EventIdSchema
export const CasEventsRegionParamsSchema = Schema.Literals(['all', 'us', 'non_us']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('all')),
)
export const CasEventsSinceParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CasEventsSinceIdParamsSchema = EventIdSchema
export const CasEventsTypeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(CorporateActionEventTypeSchema)),
    ),
  ),
)
export const CasEventsUntilParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const CasEventsUntilIdParamsSchema = EventIdSchema
export const CasIdsParamsSchema = Schema.String
export const CasLimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const CasRegionParamsSchema = RegionSchema
export const CasStartParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const CasSymbolsParamsSchema = Schema.String
export const CasTypesParamsSchema = Schema.String
export const CryptoHistoricalLocParamsSchema = CryptoHistoricalLocSchema
export const CryptoLatestLocParamsSchema = CryptoLatestLocSchema
export const CryptoSymbolsParamsSchema = Schema.String
export const EndParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const EndUserIdParamsSchema = Schema.String.check(Schema.isUUID())
export const IsinsParamsSchema = Schema.String
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
export const MostActivesByParamsSchema = Schema.Literals(['volume', 'trades']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('volume')),
)
export const MostActivesTopParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const MoversMarketTypeParamsSchema = MarketTypeSchema
export const MoversTopParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const NewsSortParamsSchema = Schema.Literals(['asc', 'desc']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('desc')),
)
export const OptionFeedParamsSchema = OptionFeedSchema
export const OptionSnapshotLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
export const OptionSymbolsParamsSchema = Schema.String
export const OptionUnderlyingSymbolParamsSchema = Schema.String
export const OptionUpdatedSinceParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const PageTokenParamsSchema = Schema.String
export const SortParamsSchema = (() => {
  const M0 = SortSchema
  const M1 = Schema.String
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
export const StartParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const StockAdjustmentParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(StockAdjustmentSchema).check(Schema.isMinLength(1))),
    ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['raw']))),
  ),
)
export const StockAsofParamsSchema = Schema.String
export const StockAuctionFeedParamsSchema = StockAuctionFeedSchema
export const StockCurrencyParamsSchema = Schema.String
export const StockHistoricalFeedParamsSchema = StockHistoricalFeedSchema
export const StockLatestFeedParamsSchema = StockLatestFeedSchema
export const StockSymbolParamsSchema = Schema.String
export const StockSymbolsParamsSchema = Schema.String
export const StockV3EndParamsSchema = Schema.Union([
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
])
export const StockV3HistoricalFeedParamsSchema = StockV3HistoricalFeedSchema
export const StockV3LatestFeedParamsSchema = StockV3LatestFeedSchema
export const StockV3PageSizeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000)))
export const StockV3SortParamsSchema = (() => {
  const M0 = SortSchema
  const M1 = Schema.String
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
export const StockV3StartParamsSchema = Schema.Union([
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
])
export const StockV3SymbolsParamsSchema = Schema.String
export const SymbolParamsSchema = Schema.String
export const TimeframeParamsSchema = Schema.String
export const TradeSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32())

export const RatelimitLimitHeaderSchema = Schema.Number.check(Schema.isInt())
export const RatelimitRemainingHeaderSchema = Schema.Number.check(Schema.isInt())
export const RatelimitResetHeaderSchema = Schema.Number.check(Schema.isInt())

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const ApiKeySecurityScheme = { in: 'header', name: 'APCA-API-KEY-ID', type: 'apiKey' }
export const ApiSecretSecurityScheme = { in: 'header', name: 'APCA-API-SECRET-KEY', type: 'apiKey' }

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
export const _403Response = {
  description:
    'The requested resource is forbidden, for example because the subscription does not cover the requested data.\n',
}
export const _404Response = {
  description:
    'The requested resource was not found, for example because the requested feed does not exist.\n',
}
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
    'Internal server error. We recommend retrying these later. If the issue persists, please contact us on [Slack](https://alpaca.markets/slack) or on the [Community Forum](https://forum.alpaca.markets/).\n',
}

export const getV1beta1EventsCorporateActionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(CorporateActionEventTypeSchema)),
        ),
      ),
      region: Schema.Literals(['all', 'us', 'non_us']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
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
      since_id: Schema.optionalKey(EventIdSchema),
      until_id: Schema.optionalKey(EventIdSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'last-event-id': Schema.optionalKey(EventIdSchema) }),
  ),
})

export const getV1beta1FixedIncomeLatestPricesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ isins: Schema.String })),
  response: Schema.toStandardSchemaV1(FixedIncomeLatestPricesRespSchema),
})

export const getV1beta1FixedIncomeLatestQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      isins: Schema.String,
      trade_size: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(FixedIncomeLatestQuotesRespSchema),
})

export const getV1beta1LogosSymbolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      placeholder: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const getV1beta1NewsHandler = defineHandler({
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
      sort: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      symbols: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['AAPL,TSLA,BTCUSD'] }),
      ),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
      include_content: Schema.optionalKey(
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
      exclude_contentless: Schema.optionalKey(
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
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NewsRespSchema),
})

export const getV1beta1OptionsBarsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      timeframe: Schema.String,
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
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OptionBarsRespSchema),
})

export const getV1beta1OptionsMetaConditionsTicktypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ticktype: Schema.Literals(['trade', 'quote']) }),
  ),
  response: Schema.toStandardSchemaV1(OptionConditionsSchema),
})

export const getV1beta1OptionsMetaExchangesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OptionExchangesSchema),
})

export const getV1beta1OptionsQuotesLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      feed: Schema.Literals(['opra', 'indicative']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('opra')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OptionLatestQuotesRespSchema),
})

export const getV1beta1OptionsSnapshotsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      feed: Schema.Literals(['opra', 'indicative']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('opra')),
      ),
      updated_since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OptionSnapshotsRespSchema),
})

export const getV1beta1OptionsSnapshotsUnderlyingSymbolHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ underlying_symbol: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      feed: Schema.Literals(['opra', 'indicative']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('opra')),
      ),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      updated_since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page_token: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['call', 'put'])),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(OptionSnapshotsRespSchema),
})

export const getV1beta1OptionsTradesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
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
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OptionTradesRespSchema),
})

export const getV1beta1OptionsTradesLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      feed: Schema.Literals(['opra', 'indicative']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('opra')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OptionLatestTradesRespSchema),
})

export const getV1beta1ScreenerMarketTypeMoversHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ market_type: MarketTypeSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      top: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MoversRespSchema),
})

export const getV1beta1ScreenerStocksMostActivesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      by: Schema.Literals(['volume', 'trades']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('volume')),
      ),
      top: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MostActivesRespSchema),
})

export const getV1beta3CryptoLocBarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoHistoricalLocSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      timeframe: Schema.String,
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
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CryptoBarsRespSchema),
})

export const getV1beta3CryptoLocLatestBarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(CryptoLatestBarsRespSchema),
})

export const getV1beta3CryptoLocLatestOrderbooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(CryptoLatestOrderbooksRespSchema),
})

export const getV1beta3CryptoLocLatestQuotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(CryptoLatestQuotesRespSchema),
})

export const getV1beta3CryptoLocLatestTradesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(CryptoLatestTradesRespSchema),
})

export const getV1beta3CryptoLocQuotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoHistoricalLocSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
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
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CryptoQuotesRespSchema),
})

export const getV1beta3CryptoLocSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoLatestLocSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(CryptoSnapshotsRespSchema),
})

export const getV1beta3CryptoLocTradesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ loc: CryptoHistoricalLocSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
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
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CryptoTradesRespSchema),
})

export const getV1CorporateActionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.optionalKey(Schema.String),
      cusips: Schema.optionalKey(Schema.String),
      types: Schema.optionalKey(Schema.String),
      region: Schema.Literals(['us', 'non_us', 'all'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('us')))
        .annotate({
          description:
            'The region to filter corporate actions by.\n\n- `us`: only US corporate actions\n- `non_us`: only non-US corporate actions\n- `all`: both US and non-US corporate actions\n',
        }),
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
      ids: Schema.optionalKey(Schema.String),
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      data_quality: Schema.Literals(['complete', 'all'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('complete')))
        .annotate({
          description:
            'Controls which corporate actions are returned based on data quality.\n\n- `complete` (default): exclude corporate actions that are still missing required\n  fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed.\n  Already-processed corporate actions are always included, even if they would\n  otherwise be considered incomplete.\n- `all`: return matching corporate actions regardless of field completeness.\n',
        }),
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CorporateActionsRespSchema),
})

export const getV2StocksSymbolAuctionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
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
      asof: Schema.optionalKey(Schema.String),
      feed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sip'))),
      currency: Schema.optionalKey(Schema.String),
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockAuctionsRespSingleSchema),
})

export const getV2StocksSymbolBarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeframe: Schema.String,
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
      adjustment: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(StockAdjustmentSchema).check(Schema.isMinLength(1))),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['raw']))),
      asof: Schema.optionalKey(Schema.String),
      feed: Schema.Literals(['iex', 'otc', 'sip', 'boats']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('sip')),
      ),
      currency: Schema.optionalKey(Schema.String),
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockBarsRespSingleSchema),
})

export const getV2StocksSymbolBarsLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      feed: Schema.optionalKey(StockLatestFeedSchema),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockLatestBarsRespSingleSchema),
})

export const getV2StocksSymbolQuotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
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
      asof: Schema.optionalKey(Schema.String),
      feed: Schema.Literals(['iex', 'otc', 'sip', 'boats']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('sip')),
      ),
      currency: Schema.optionalKey(Schema.String),
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockQuotesRespSingleSchema),
})

export const getV2StocksSymbolQuotesLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      feed: Schema.optionalKey(StockLatestFeedSchema),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockLatestQuotesRespSingleSchema),
})

export const getV2StocksSymbolSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      feed: Schema.optionalKey(StockLatestFeedSchema),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockSnapshotsRespSingleSchema),
})

export const getV2StocksSymbolTradesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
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
      asof: Schema.optionalKey(Schema.String),
      feed: Schema.Literals(['iex', 'otc', 'sip', 'boats']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('sip')),
      ),
      currency: Schema.optionalKey(Schema.String),
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockTradesRespSingleSchema),
})

export const getV2StocksSymbolTradesLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ symbol: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      feed: Schema.optionalKey(StockLatestFeedSchema),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockLatestTradesRespSingleSchema),
})

export const getV2StocksAuctionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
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
      asof: Schema.optionalKey(Schema.String),
      feed: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('sip'))),
      currency: Schema.optionalKey(Schema.String),
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockAuctionsRespSchema),
})

export const getV2StocksBarsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      timeframe: Schema.String,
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
      adjustment: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(StockAdjustmentSchema).check(Schema.isMinLength(1))),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['raw']))),
      asof: Schema.optionalKey(Schema.String),
      feed: Schema.Literals(['iex', 'otc', 'sip', 'boats']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('sip')),
      ),
      currency: Schema.optionalKey(Schema.String),
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockBarsRespSchema),
})

export const getV2StocksBarsLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      feed: Schema.optionalKey(StockLatestFeedSchema),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockLatestBarsRespSchema),
})

export const getV2StocksMetaConditionsTicktypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ticktype: Schema.Literals(['trade', 'quote']) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ tape: Schema.Literals(['A', 'B', 'C']) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockConditionsSchema),
})

export const getV2StocksMetaExchangesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockExchangesSchema),
})

export const getV2StocksQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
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
      asof: Schema.optionalKey(Schema.String),
      feed: Schema.Literals(['iex', 'otc', 'sip', 'boats']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('sip')),
      ),
      currency: Schema.optionalKey(Schema.String),
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockQuotesRespSchema),
})

export const getV2StocksQuotesLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      feed: Schema.optionalKey(StockLatestFeedSchema),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockLatestQuotesRespSchema),
})

export const getV2StocksSnapshotsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      feed: Schema.optionalKey(StockLatestFeedSchema),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockSnapshotsRespSchema),
})

export const getV2StocksTradesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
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
      asof: Schema.optionalKey(Schema.String),
      feed: Schema.Literals(['iex', 'otc', 'sip', 'boats']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('sip')),
      ),
      currency: Schema.optionalKey(Schema.String),
      page_token: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockTradesRespSchema),
})

export const getV2StocksTradesLatestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      feed: Schema.optionalKey(StockLatestFeedSchema),
      currency: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'end-user-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(StockLatestTradesRespSchema),
})

export const getV3StocksFeedBarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3HistoricalFeedSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      timeframe: Schema.String,
      start: Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ]),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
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
  response: Schema.toStandardSchemaV1(StockV3BarsRespSchema),
})

export const getV3StocksFeedLatestBarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3LatestFeedSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(StockV3LatestBarsRespSchema),
})

export const getV3StocksFeedLatestQuotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3LatestFeedSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(StockV3LatestQuotesRespSchema),
})

export const getV3StocksFeedLatestTradesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3LatestFeedSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(StockV3LatestTradesRespSchema),
})

export const getV3StocksFeedQuotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3HistoricalFeedSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      start: Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ]),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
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
  response: Schema.toStandardSchemaV1(StockV3QuotesRespSchema),
})

export const getV3StocksFeedSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3LatestFeedSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String })),
  response: Schema.toStandardSchemaV1(StockV3SnapshotsRespSchema),
})

export const getV3StocksFeedTradesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ feed: StockV3HistoricalFeedSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      symbols: Schema.String,
      start: Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ]),
      end: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ]),
      ),
      sort: Schema.Literals(['asc', 'desc'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
        .annotate({ description: 'Sort data in ascending or descending order.' })
        .check(Schema.makeFilter((input) => Schema.is(Schema.String)(input))),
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
  response: Schema.toStandardSchemaV1(StockV3TradesRespSchema),
})
