import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const CaIdSchema = Type.String({
  ref: 'ca_id',
  format: 'uuid',
  description: 'The internal Alpaca identifier of the corporate action.',
})

export type CaId = Static<typeof CaIdSchema>

export const ProcessDateSchema = Type.String({
  ref: 'process_date',
  format: 'date',
  description: 'The date when the corporate action is processed by Alpaca.',
})

export type ProcessDate = Static<typeof ProcessDateSchema>

export const CaEventBaseSchema = Type.Object(
  { id: CaIdSchema, process_date: ProcessDateSchema },
  {
    ref: 'ca_event_base',
    description:
      'Common fields present on every `ca` payload regardless of `event_type`.\nNot meant to be referenced directly by clients -- it exists so each\nper-type payload schema (`ca_event_cash_dividend`, `ca_event_forward_split`,\n...) can `allOf`-compose it instead of restating `id` and `process_date`.\nThis makes the "always present" invariant structural (guaranteed by the\nschema) rather than emergent from repetition, and matches the "Common `ca`\nfields" section of the event-streaming Corporate Actions SSE design doc.\n',
  },
)

export type CaEventBase = Static<typeof CaEventBaseSchema>

export const CurrencySchema = Type.String({
  ref: 'currency',
  description:
    'The ISO 4217 currency code associated with the corporate action.\nEmpty value can mean USD, non-applicable (e.g. for name changes) or unknown\n(can change later to a valid currency).\n',
})

export type Currency = Static<typeof CurrencySchema>

export const ExDateSchema = Type.String({
  ref: 'ex_date',
  format: 'date',
  description: 'The ex-date marks the cutoff point for shareholders to be credited.',
})

export type ExDate = Static<typeof ExDateSchema>

export const IsinSchema = Type.String({
  ref: 'isin',
  description:
    'International Securities Identification Number (ISIN) as defined by ISO 6166.\nMay be empty for US corporate actions.\n',
})

export type Isin = Static<typeof IsinSchema>

export const PayableDateSchema = Type.String({
  ref: 'payable_date',
  format: 'date',
  description: 'The date when the corporate action benefit is paid or distributed.',
})

export type PayableDate = Static<typeof PayableDateSchema>

export const RecordDateSchema = Type.String({
  ref: 'record_date',
  format: 'date',
  description: 'The date shareholders must own shares to receive the benefit.',
})

export type RecordDate = Static<typeof RecordDateSchema>

export const CaEventCapitalGainsDistributionSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      cusip: Type.String({ description: 'CUSIP of the security.' }),
      ex_date: ExDateSchema,
      isin: Type.Optional(IsinSchema),
      long_term_rate: Type.Optional(
        Type.String({
          description: 'Long-term capital-gains payment per share, as a decimal string.',
          examples: ['1.4372'],
        }),
      ),
      payable_date: Type.Optional(PayableDateSchema),
      record_date: Type.Optional(RecordDateSchema),
      short_term_rate: Type.Optional(
        Type.String({
          description: 'Short-term capital-gains payment per share, as a decimal string.',
          examples: ['0.1051'],
        }),
      ),
      symbol: Type.String({ description: 'Ticker paying the distribution.' }),
    }),
  ],
  {
    ref: 'ca_event_capital_gains_distribution',
    description:
      'Capital-gains distribution payload delivered when\n`event_type == capital_gains_distribution_corporateaction_event`. Every\ndecimal field is emitted as a JSON string to preserve precision on the\nwire. At least one of `long_term_rate` / `short_term_rate` is present;\ncombined distributions carry both.\n',
  },
)

export type CaEventCapitalGainsDistribution = Static<typeof CaEventCapitalGainsDistributionSchema>

export const CaEventCashDividendSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      cusip: Type.String({ description: 'CUSIP of the security.' }),
      due_bill_off_date: Type.Optional(
        Type.String({ format: 'date', description: 'End of the due-bill period.' }),
      ),
      due_bill_on_date: Type.Optional(
        Type.String({ format: 'date', description: 'Start of the due-bill period.' }),
      ),
      ex_date: ExDateSchema,
      foreign: Type.Boolean({ description: '`true` if the issuer is not US-based.' }),
      isin: Type.Optional(IsinSchema),
      payable_date: Type.Optional(PayableDateSchema),
      rate: Type.String({
        description: 'Cash paid per share, as a decimal string.',
        examples: ['0.24'],
      }),
      record_date: Type.Optional(RecordDateSchema),
      special: Type.Boolean({
        description:
          "`true` if this is a one-off dividend outside the issuer's regular\ndistribution schedule.\n",
      }),
      sub_type: Type.Optional(
        Type.Union([Type.Literal('interest'), Type.Literal('return_of_capital')], {
          description: 'Optional sub-classification of the dividend.',
        }),
      ),
      symbol: Type.String({ description: 'Ticker paying the dividend.' }),
    }),
  ],
  {
    ref: 'ca_event_cash_dividend',
    description:
      'Cash dividend payload delivered when\n`event_type == cash_dividend_corporateaction_event`. Corresponds to\n`cash_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventCashDividend = Static<typeof CaEventCashDividendSchema>

export const EffectiveDateSchema = Type.String({
  ref: 'effective_date',
  format: 'date',
  description: 'The effective date marks the cutoff point for shareholders to be credited.',
})

export type EffectiveDate = Static<typeof EffectiveDateSchema>

export const CaEventCashMergerSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      acquiree_cusip: Type.String({ description: 'CUSIP of the company being bought.' }),
      acquiree_isin: Type.Optional(IsinSchema),
      acquiree_symbol: Type.String({
        description: 'Ticker being bought (will disappear after the merger).',
      }),
      acquirer_cusip: Type.Optional(Type.String({ description: "Buyer's CUSIP." })),
      acquirer_isin: Type.Optional(IsinSchema),
      acquirer_symbol: Type.Optional(
        Type.String({ description: "Buyer's ticker (the surviving company)." }),
      ),
      currency: Type.Optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      payable_date: Type.Optional(PayableDateSchema),
      rate: Type.String({
        description: 'Cash paid per share of the acquired company, as a decimal string.',
        examples: ['42.50'],
      }),
    }),
  ],
  {
    ref: 'ca_event_cash_merger',
    description:
      'Cash merger payload delivered when\n`event_type == cash_merger_corporateaction_event`. Corresponds to\n`cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventCashMerger = Static<typeof CaEventCashMergerSchema>

export const CaEventEquityPartialCallSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      cusip: Type.Optional(Type.String({ description: 'CUSIP of the security.' })),
      dividend_rate: Type.Optional(
        Type.String({
          description: 'Dividend rate associated with the called shares, as a decimal string.',
          examples: ['0.05'],
        }),
      ),
      isin: Type.Optional(IsinSchema),
      lottery_date: Type.Optional(
        Type.String({ format: 'date', description: 'When the lottery drawing happens.' }),
      ),
      lottery_type: Type.Optional(
        Type.Union([Type.Literal('original'), Type.Literal('supplemental')], {
          description: 'How called shares were allocated among holders.',
        }),
      ),
      payable_date: Type.Optional(PayableDateSchema),
      price: Type.Optional(
        Type.String({
          description: 'Price paid per called share, as a decimal string.',
          examples: ['15.00'],
        }),
      ),
      record_date: Type.Optional(RecordDateSchema),
      results_publication_date: Type.Optional(
        Type.String({ format: 'date', description: 'When the lottery results are published.' }),
      ),
      symbol: Type.String({ description: 'Ticker being partially called.' }),
    }),
  ],
  {
    ref: 'ca_event_equity_partial_call',
    description:
      'Partial redemption of an equity issue where the issuer calls back only a\nfraction of outstanding shares -- typically allocated to holders via a\nlottery. Delivered when\n`event_type == equity_partial_call_corporateaction_event`. Corresponds to\n`partial_calls` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventEquityPartialCall = Static<typeof CaEventEquityPartialCallSchema>

export const DueBillRedemptionDateSchema = Type.String({
  ref: 'due_bill_redemption_date',
  format: 'date',
  description: 'The date when due bill obligations are redeemed.',
})

export type DueBillRedemptionDate = Static<typeof DueBillRedemptionDateSchema>

export const CaEventForwardSplitSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      cusip: Type.String({ description: 'CUSIP of the security.' }),
      due_bill_redemption_date: Type.Optional(DueBillRedemptionDateSchema),
      ex_date: ExDateSchema,
      isin: Type.Optional(IsinSchema),
      new_rate: Type.String({
        description: 'Shares after the split, as a decimal string.',
        examples: ['4'],
      }),
      old_rate: Type.String({
        description: 'Shares before the split, as a decimal string.',
        examples: ['1'],
      }),
      payable_date: Type.Optional(PayableDateSchema),
      record_date: Type.Optional(RecordDateSchema),
      symbol: Type.String({ description: 'Ticker being split.' }),
    }),
  ],
  {
    ref: 'ca_event_forward_split',
    description:
      'Forward stock split payload delivered when\n`event_type == forward_split_corporateaction_event`. Corresponds to\n`forward_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventForwardSplit = Static<typeof CaEventForwardSplitSchema>

export const CaEventNameChangeSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      new_cusip: Type.String({ description: 'CUSIP after the change.' }),
      new_isin: Type.Optional(IsinSchema),
      new_symbol: Type.String({ description: 'Ticker after the change.' }),
      old_cusip: Type.String({ description: 'CUSIP before the change.' }),
      old_isin: Type.Optional(IsinSchema),
      old_symbol: Type.String({ description: 'Ticker before the change.' }),
    }),
  ],
  {
    ref: 'ca_event_name_change',
    description:
      'Name/ticker change payload delivered when\n`event_type == name_change_corporateaction_event`. Corresponds to\n`name_changes` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  },
)

export type CaEventNameChange = Static<typeof CaEventNameChangeSchema>

export const CaEventRedemptionSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      cusip: Type.String({ description: 'CUSIP of the security.' }),
      isin: Type.Optional(IsinSchema),
      payable_date: Type.Optional(PayableDateSchema),
      rate: Type.String({
        description: 'Cash paid per share, as a decimal string.',
        examples: ['25.00'],
      }),
      symbol: Type.String({ description: 'Ticker being redeemed.' }),
    }),
  ],
  {
    ref: 'ca_event_redemption',
    description:
      'Full redemption payload delivered when\n`event_type == redemption_corporateaction_event`. Corresponds to\n`redemptions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventRedemption = Static<typeof CaEventRedemptionSchema>

export const CaEventReorganizationStockMovementSchema = Type.Object(
  {
    cusip: Type.String({ description: 'Replacement CUSIP.' }),
    isin: Type.Optional(IsinSchema),
    new_rate: Type.String({
      description: 'Replacement shares delivered per `source_rate`, as a decimal string.',
      examples: ['1'],
    }),
    source_rate: Type.String({
      description: 'Source shares required for each `new_rate`, as a decimal string.',
      examples: ['10'],
    }),
    symbol: Type.String({ description: 'Replacement ticker.' }),
  },
  {
    ref: 'ca_event_reorganization_stock_movement',
    additionalProperties: false,
    description:
      'A single replacement-security leg of a\n[`ca_event_reorganization`](#/components/schemas/ca_event_reorganization)\npayload. All decimal fields are emitted as JSON strings to preserve\nprecision on the wire.\n',
  },
)

export type CaEventReorganizationStockMovement = Static<
  typeof CaEventReorganizationStockMovementSchema
>

export const CaEventReorganizationSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      cash_rate: Type.Optional(
        Type.String({
          description: 'Cash paid per source share, as a decimal string.',
          examples: ['5.00'],
        }),
      ),
      currency: Type.Optional(CurrencySchema),
      cusip: Type.String({ description: 'CUSIP of the original security.' }),
      effective_date: EffectiveDateSchema,
      isin: Type.Optional(IsinSchema),
      payable_date: Type.Optional(PayableDateSchema),
      stock_movements: Type.Optional(
        Type.Array(CaEventReorganizationStockMovementSchema, {
          description: 'One entry per replacement security delivered to holders.',
        }),
      ),
      symbol: Type.String({ description: 'Ticker undergoing the reorganization.' }),
    }),
  ],
  {
    ref: 'ca_event_reorganization',
    description:
      'General-purpose corporate restructuring (e.g. Chapter 11 emergence) where\nexisting holders receive a mix of cash and/or one or more replacement\nsecurities. Each entry in `stock_movements` describes a separate\nshare-class distribution. Delivered when\n`event_type == reorganization_corporateaction_event`. Corresponds to\n`reorganizations` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventReorganization = Static<typeof CaEventReorganizationSchema>

export const CaEventReverseSplitSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      ex_date: ExDateSchema,
      new_cusip: Type.String({ description: 'CUSIP after the split.' }),
      new_isin: Type.Optional(IsinSchema),
      new_rate: Type.String({
        description: 'Shares after the split, as a decimal string.',
        examples: ['1'],
      }),
      new_symbol: Type.Optional(
        Type.String({
          description:
            'Ticker after the split when the issuer also changes symbol (e.g. with\na "D" suffix). Omitted when the ticker doesn\'t change.\n',
        }),
      ),
      old_cusip: Type.String({ description: 'CUSIP before the split.' }),
      old_isin: Type.Optional(IsinSchema),
      old_rate: Type.String({
        description: 'Shares before the split, as a decimal string.',
        examples: ['10'],
      }),
      payable_date: Type.Optional(PayableDateSchema),
      record_date: Type.Optional(RecordDateSchema),
      symbol: Type.String({ description: 'Ticker being split.' }),
    }),
  ],
  {
    ref: 'ca_event_reverse_split',
    description:
      'Reverse stock split payload delivered when\n`event_type == reverse_split_corporateaction_event`. Corresponds to\n`reverse_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventReverseSplit = Static<typeof CaEventReverseSplitSchema>

export const ExpirationDateSchema = Type.String({ ref: 'expiration_date', format: 'date' })

export type ExpirationDate = Static<typeof ExpirationDateSchema>

export const CaEventRightsDistributionSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      ex_date: ExDateSchema,
      expiration_date: Type.Optional(ExpirationDateSchema),
      new_cusip: Type.String({ description: 'CUSIP of the new right.' }),
      new_isin: Type.Optional(IsinSchema),
      new_symbol: Type.String({ description: 'Ticker of the new right/warrant.' }),
      payable_date: PayableDateSchema,
      rate: Type.String({
        description: 'Rights given per share you own, as a decimal string.',
        examples: ['0.25'],
      }),
      record_date: Type.Optional(RecordDateSchema),
      source_cusip: Type.String({ description: 'CUSIP of the underlying ticker.' }),
      source_isin: Type.Optional(IsinSchema),
      source_symbol: Type.String({ description: 'Ticker whose holders receive the rights.' }),
    }),
  ],
  {
    ref: 'ca_event_rights_distribution',
    description:
      'Rights distribution payload delivered when\n`event_type == rights_distribution_corporateaction_event`. Corresponds to\n`rights_distributions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventRightsDistribution = Static<typeof CaEventRightsDistributionSchema>

export const CaEventSpinOffSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      due_bill_redemption_date: Type.Optional(DueBillRedemptionDateSchema),
      ex_date: ExDateSchema,
      new_cusip: Type.String({ description: 'CUSIP of the new spin-off company.' }),
      new_isin: Type.Optional(IsinSchema),
      new_rate: Type.String({
        description:
          'New-company shares distributed per `source_rate` parent shares, as a decimal string.',
        examples: ['0.5'],
      }),
      new_symbol: Type.String({ description: 'Ticker of the new spin-off company.' }),
      payable_date: Type.Optional(PayableDateSchema),
      record_date: Type.Optional(RecordDateSchema),
      source_cusip: Type.String({ description: 'Parent CUSIP.' }),
      source_isin: Type.Optional(IsinSchema),
      source_rate: Type.String({
        description: 'Parent shares required per ratio unit, as a decimal string.',
        examples: ['1'],
      }),
      source_symbol: Type.String({ description: "Parent company's ticker." }),
    }),
  ],
  {
    ref: 'ca_event_spin_off',
    description:
      'Spin-off payload delivered when\n`event_type == spin_off_corporateaction_event`. Corresponds to\n`spin_offs` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventSpinOff = Static<typeof CaEventSpinOffSchema>

export const CaEventStockAndCashMergerSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      acquiree_cusip: Type.String({ description: 'CUSIP of the company being bought.' }),
      acquiree_isin: Type.Optional(IsinSchema),
      acquiree_rate: Type.String({
        description: 'Bought-side ratio, as a decimal string.',
        examples: ['1'],
      }),
      acquiree_symbol: Type.String({ description: 'Ticker being bought (will disappear).' }),
      acquirer_cusip: Type.String({ description: "Buyer's CUSIP." }),
      acquirer_isin: Type.Optional(IsinSchema),
      acquirer_rate: Type.String({
        description: 'Buyer shares given per unit ratio, as a decimal string.',
        examples: ['0.5'],
      }),
      acquirer_symbol: Type.String({ description: "Buyer's ticker (the surviving company)." }),
      cash_rate: Type.String({
        description: 'Extra cash paid per share of the acquired company, as a decimal string.',
        examples: ['10.00'],
      }),
      currency: Type.Optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      payable_date: Type.Optional(PayableDateSchema),
    }),
  ],
  {
    ref: 'ca_event_stock_and_cash_merger',
    description:
      'Merger paying a mix of stock and cash. Delivered when\n`event_type == stock_and_cash_merger_corporateaction_event`. Corresponds\nto `stock_and_cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventStockAndCashMerger = Static<typeof CaEventStockAndCashMergerSchema>

export const CaEventStockDividendSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      cusip: Type.String({ description: 'CUSIP of the security.' }),
      ex_date: ExDateSchema,
      isin: Type.Optional(IsinSchema),
      payable_date: Type.Optional(PayableDateSchema),
      rate: Type.String({
        description: 'Extra shares received per share held, as a decimal string.',
        examples: ['0.05'],
      }),
      record_date: Type.Optional(RecordDateSchema),
      symbol: Type.String({ description: 'Ticker paying the stock dividend.' }),
    }),
  ],
  {
    ref: 'ca_event_stock_dividend',
    description:
      'Stock dividend payload delivered when\n`event_type == stock_dividend_corporateaction_event`. Corresponds to\n`stock_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventStockDividend = Static<typeof CaEventStockDividendSchema>

export const CaEventStockMergerSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      acquiree_cusip: Type.String({ description: 'CUSIP of the company being bought.' }),
      acquiree_isin: Type.Optional(IsinSchema),
      acquiree_rate: Type.String({
        description: 'Bought-side ratio, as a decimal string.',
        examples: ['1'],
      }),
      acquiree_symbol: Type.String({ description: 'Ticker being bought (will disappear).' }),
      acquirer_cusip: Type.String({ description: "Buyer's CUSIP." }),
      acquirer_isin: Type.Optional(IsinSchema),
      acquirer_rate: Type.String({
        description: 'Buyer-side ratio, as a decimal string.',
        examples: ['0.75'],
      }),
      acquirer_symbol: Type.String({ description: "Buyer's ticker (the surviving company)." }),
      currency: Type.Optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      payable_date: Type.Optional(PayableDateSchema),
    }),
  ],
  {
    ref: 'ca_event_stock_merger',
    description:
      'All-stock merger payload delivered when\n`event_type == stock_merger_corporateaction_event`. Corresponds to\n`stock_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventStockMerger = Static<typeof CaEventStockMergerSchema>

export const CaEventUnitSplitSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      alternate_cusip: Type.String({ description: 'CUSIP of the secondary leg.' }),
      alternate_isin: Type.Optional(IsinSchema),
      alternate_rate: Type.String({
        description: 'Secondary-leg shares delivered per unit, as a decimal string.',
        examples: ['1'],
      }),
      alternate_symbol: Type.String({
        description: 'Ticker of the secondary leg (usually a warrant).',
      }),
      currency: Type.Optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      new_cusip: Type.String({ description: 'CUSIP of the primary leg.' }),
      new_isin: Type.Optional(IsinSchema),
      new_rate: Type.String({
        description: 'Primary-leg shares delivered per unit, as a decimal string.',
        examples: ['1'],
      }),
      new_symbol: Type.String({
        description: 'Ticker of the primary leg (usually the common share).',
      }),
      old_cusip: Type.String({ description: 'CUSIP of the unit.' }),
      old_isin: Type.Optional(IsinSchema),
      old_rate: Type.String({
        description: 'Units per ratio unit, as a decimal string.',
        examples: ['1'],
      }),
      old_symbol: Type.String({ description: 'Ticker of the unit being split.' }),
      payable_date: Type.Optional(PayableDateSchema),
    }),
  ],
  {
    ref: 'ca_event_unit_split',
    description:
      'Unit split payload delivered when\n`event_type == unit_split_corporateaction_event`. Corresponds to\n`unit_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export type CaEventUnitSplit = Static<typeof CaEventUnitSplitSchema>

export const CaEventWorthlessRemovalSchema = Type.Intersect(
  [
    CaEventBaseSchema,
    Type.Object({
      currency: Type.Optional(CurrencySchema),
      cusip: Type.String({ description: 'CUSIP of the security.' }),
      isin: Type.Optional(IsinSchema),
      symbol: Type.String({ description: 'Ticker being removed.' }),
    }),
  ],
  {
    ref: 'ca_event_worthless_removal',
    description:
      'Worthless removal payload delivered when\n`event_type == worthless_removal_corporateaction_event`. Corresponds to\n`worthless_removals` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  },
)

export type CaEventWorthlessRemoval = Static<typeof CaEventWorthlessRemovalSchema>

export const CapitalGainsDistributionSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    cusip: Type.String(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: Type.Optional(IsinSchema),
    long_term_rate: Type.Optional(
      Type.Number({ description: 'Long-term capital-gain payment per share.' }),
    ),
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: Type.Optional(RecordDateSchema),
    short_term_rate: Type.Optional(
      Type.Number({ description: 'Short-term capital-gain payment per share.' }),
    ),
    symbol: Type.String(),
  },
  {
    ref: 'capital_gains_distribution',
    description:
      'Capital gains distribution paid by a fund. A single event may carry a long-term\nleg (`long_term_rate`), a short-term leg (`short_term_rate`), or both when\ncombined. At least one of the two rates is always present.\n',
    examples: [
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
  },
)

export type CapitalGainsDistribution = Static<typeof CapitalGainsDistributionSchema>

export const CashDividendSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    cusip: Type.String(),
    due_bill_off_date: Type.Optional(Type.String({ format: 'date' })),
    due_bill_on_date: Type.Optional(Type.String({ format: 'date' })),
    ex_date: ExDateSchema,
    foreign: Type.Boolean(),
    id: CaIdSchema,
    isin: Type.Optional(IsinSchema),
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: Type.Number(),
    record_date: Type.Optional(RecordDateSchema),
    special: Type.Boolean(),
    sub_type: Type.Optional(
      Type.Union([Type.Literal('interest'), Type.Literal('return_of_capital')], {
        description: 'Sub-type of the cash dividend.',
      }),
    ),
    symbol: Type.String(),
  },
  {
    ref: 'cash_dividend',
    description: 'Cash dividend.',
    examples: [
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
  },
)

export type CashDividend = Static<typeof CashDividendSchema>

export const CashMergerSchema = Type.Object(
  {
    acquiree_cusip: Type.String(),
    acquiree_isin: Type.Optional(IsinSchema),
    acquiree_symbol: Type.String(),
    acquirer_cusip: Type.Optional(Type.String()),
    acquirer_isin: Type.Optional(IsinSchema),
    acquirer_symbol: Type.Optional(Type.String()),
    currency: Type.Optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: Type.Number(),
  },
  {
    ref: 'cash_merger',
    description: 'Cash merger.',
    examples: [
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
  },
)

export type CashMerger = Static<typeof CashMergerSchema>

export const CorporateActionEventActionSchema = Type.Union(
  [Type.Literal('insert'), Type.Literal('update'), Type.Literal('delete')],
  {
    ref: 'corporate_action_event_action',
    description:
      'Kind of mutation that produced this event on the upstream corporate actions\nstore:\n\n- `insert`: a new corporate action was created.\n- `update`: an existing corporate action was modified (e.g. a date or rate\n  correction). `ca.id` matches the original event.\n- `delete`: a previously published corporate action was removed. `ca.id`\n  matches the original event; subsequent events for the same id (if any)\n  will be new inserts.\n',
  },
)

export type CorporateActionEventAction = Static<typeof CorporateActionEventActionSchema>

export const EventIdSchema = Type.String({
  ref: 'event_id',
  pattern: '^[0-7][0-9A-HJKMNP-TV-Z]{25}$',
  description:
    'Lexically sortable, monotonically increasing 26-character\n[ULID](https://github.com/ulid/spec) (Crockford Base32, uppercase) that\nidentifies a single SSE emission. Unique per message -- an `update` or\n`delete` for the same underlying corporate action carries a fresh\n`event_id`. Because ULIDs sort in emission order, they can be used as\nresume cursors via `since_id`, `until_id`, or the standard `Last-Event-Id`\nreconnect header.\n',
  examples: ['01J9RPMV5TKB8WX3M4F1KZ7QH2'],
})

export type EventId = Static<typeof EventIdSchema>

export const CorporateActionEventRegionSchema = Type.Union(
  [Type.Literal('us'), Type.Literal('non_us')],
  {
    ref: 'corporate_action_event_region',
    description:
      'Envelope-level classification derived from `metadata.global` on the upstream\ncorporate-action record. This is the only field the SSE `region` filter\ninspects on each event.\n\n- `us`: US-listed / US-regulated corporate action.\n- `non_us`: everything else.\n',
  },
)

export type CorporateActionEventRegion = Static<typeof CorporateActionEventRegionSchema>

export const CorporateActionEventBaseSchema = Type.Object(
  {
    action: CorporateActionEventActionSchema,
    at: Type.String({
      format: 'date-time',
      description: 'RFC-3339 timestamp when the streaming service emitted this event.',
      examples: ['2026-03-20T12:24:58.807230Z'],
    }),
    event_id: EventIdSchema,
    region: CorporateActionEventRegionSchema,
  },
  {
    ref: 'corporate_action_event_base',
    description:
      "Common envelope fields shared by every variant of\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\nThis schema is not meant to be used directly by clients -- it exists so each\nper-`event_type` `oneOf` branch can `allOf`-compose the envelope basics\n(`event_id`, `at`, `action`, `region`) alongside its narrowed `event_type` /\n`ca` pair. Keeping these in one place is what makes the envelope's\n`discriminator` play nicely with strict OpenAPI validators.\n",
  },
)

export type CorporateActionEventBase = Static<typeof CorporateActionEventBaseSchema>

export const CorporateActionEventCapitalGainsDistributionSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventCapitalGainsDistributionSchema,
      event_type: Type.Literal('capital_gains_distribution_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_capital_gains_distribution',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\ncapital_gains_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventCapitalGainsDistribution = Static<
  typeof CorporateActionEventCapitalGainsDistributionSchema
>

export const CorporateActionEventCashDividendSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventCashDividendSchema,
      event_type: Type.Literal('cash_dividend_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_cash_dividend',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\ncash_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventCashDividend = Static<typeof CorporateActionEventCashDividendSchema>

export const CorporateActionEventCashMergerSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventCashMergerSchema,
      event_type: Type.Literal('cash_merger_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_cash_merger',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\ncash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventCashMerger = Static<typeof CorporateActionEventCashMergerSchema>

export const CorporateActionEventEquityPartialCallSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventEquityPartialCallSchema,
      event_type: Type.Literal('equity_partial_call_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_equity_partial_call',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nequity_partial_call_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventEquityPartialCall = Static<
  typeof CorporateActionEventEquityPartialCallSchema
>

export const CorporateActionEventForwardSplitSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventForwardSplitSchema,
      event_type: Type.Literal('forward_split_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_forward_split',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nforward_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventForwardSplit = Static<typeof CorporateActionEventForwardSplitSchema>

export const CorporateActionEventNameChangeSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventNameChangeSchema,
      event_type: Type.Literal('name_change_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_name_change',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nname_change_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventNameChange = Static<typeof CorporateActionEventNameChangeSchema>

export const CorporateActionEventRedemptionSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventRedemptionSchema,
      event_type: Type.Literal('redemption_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_redemption',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nredemption_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventRedemption = Static<typeof CorporateActionEventRedemptionSchema>

export const CorporateActionEventReorganizationSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventReorganizationSchema,
      event_type: Type.Literal('reorganization_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_reorganization',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nreorganization_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventReorganization = Static<
  typeof CorporateActionEventReorganizationSchema
>

export const CorporateActionEventReverseSplitSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventReverseSplitSchema,
      event_type: Type.Literal('reverse_split_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_reverse_split',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nreverse_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventReverseSplit = Static<typeof CorporateActionEventReverseSplitSchema>

export const CorporateActionEventRightsDistributionSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventRightsDistributionSchema,
      event_type: Type.Literal('rights_distribution_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_rights_distribution',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nrights_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventRightsDistribution = Static<
  typeof CorporateActionEventRightsDistributionSchema
>

export const CorporateActionEventSpinOffSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventSpinOffSchema,
      event_type: Type.Literal('spin_off_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_spin_off',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nspin_off_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventSpinOff = Static<typeof CorporateActionEventSpinOffSchema>

export const CorporateActionEventStockAndCashMergerSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventStockAndCashMergerSchema,
      event_type: Type.Literal('stock_and_cash_merger_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_stock_and_cash_merger',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nstock_and_cash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventStockAndCashMerger = Static<
  typeof CorporateActionEventStockAndCashMergerSchema
>

export const CorporateActionEventStockDividendSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventStockDividendSchema,
      event_type: Type.Literal('stock_dividend_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_stock_dividend',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nstock_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventStockDividend = Static<
  typeof CorporateActionEventStockDividendSchema
>

export const CorporateActionEventStockMergerSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventStockMergerSchema,
      event_type: Type.Literal('stock_merger_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_stock_merger',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nstock_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventStockMerger = Static<typeof CorporateActionEventStockMergerSchema>

export const CorporateActionEventUnitSplitSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventUnitSplitSchema,
      event_type: Type.Literal('unit_split_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_unit_split',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nunit_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventUnitSplit = Static<typeof CorporateActionEventUnitSplitSchema>

export const CorporateActionEventWorthlessRemovalSchema = Type.Intersect(
  [
    CorporateActionEventBaseSchema,
    Type.Object({
      ca: CaEventWorthlessRemovalSchema,
      event_type: Type.Literal('worthless_removal_corporateaction_event'),
    }),
  ],
  {
    ref: 'corporate_action_event_worthless_removal',
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nworthless_removal_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export type CorporateActionEventWorthlessRemoval = Static<
  typeof CorporateActionEventWorthlessRemovalSchema
>

export const CorporateActionEventSchema = Type.Union(
  [
    Type.Intersect([
      CorporateActionEventCapitalGainsDistributionSchema,
      Type.Object({ event_type: Type.Literal('capital_gains_distribution_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventCashDividendSchema,
      Type.Object({ event_type: Type.Literal('cash_dividend_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventCashMergerSchema,
      Type.Object({ event_type: Type.Literal('cash_merger_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventEquityPartialCallSchema,
      Type.Object({ event_type: Type.Literal('equity_partial_call_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventForwardSplitSchema,
      Type.Object({ event_type: Type.Literal('forward_split_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventNameChangeSchema,
      Type.Object({ event_type: Type.Literal('name_change_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventRedemptionSchema,
      Type.Object({ event_type: Type.Literal('redemption_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventReorganizationSchema,
      Type.Object({ event_type: Type.Literal('reorganization_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventReverseSplitSchema,
      Type.Object({ event_type: Type.Literal('reverse_split_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventRightsDistributionSchema,
      Type.Object({ event_type: Type.Literal('rights_distribution_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventSpinOffSchema,
      Type.Object({ event_type: Type.Literal('spin_off_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventStockAndCashMergerSchema,
      Type.Object({ event_type: Type.Literal('stock_and_cash_merger_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventStockDividendSchema,
      Type.Object({ event_type: Type.Literal('stock_dividend_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventStockMergerSchema,
      Type.Object({ event_type: Type.Literal('stock_merger_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventUnitSplitSchema,
      Type.Object({ event_type: Type.Literal('unit_split_corporateaction_event') }),
    ]),
    Type.Intersect([
      CorporateActionEventWorthlessRemovalSchema,
      Type.Object({ event_type: Type.Literal('worthless_removal_corporateaction_event') }),
    ]),
  ],
  {
    ref: 'corporate_action_event',
    description:
      'A single corporate-action mutation delivered over the\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n\nEvery event uses the same envelope. The `event_type` field selects which of\nthe 15 per-type schemas populates `ca`; see\n[`corporate_action_event_type`](#/components/schemas/corporate_action_event_type)\nfor the full mapping and follow the link on each row to the per-type `ca`\npayload schema.\n\nOptional fields (including `currency` and, on most CA types, `isin`) are\nomitted from the JSON when empty; `null` is never emitted.\n',
  },
)

export type CorporateActionEvent = Static<typeof CorporateActionEventSchema>

export const CorporateActionEventTypeSchema = Type.Union(
  [
    Type.Literal('capital_gains_distribution_corporateaction_event'),
    Type.Literal('cash_dividend_corporateaction_event'),
    Type.Literal('cash_merger_corporateaction_event'),
    Type.Literal('equity_partial_call_corporateaction_event'),
    Type.Literal('forward_split_corporateaction_event'),
    Type.Literal('name_change_corporateaction_event'),
    Type.Literal('redemption_corporateaction_event'),
    Type.Literal('reorganization_corporateaction_event'),
    Type.Literal('reverse_split_corporateaction_event'),
    Type.Literal('rights_distribution_corporateaction_event'),
    Type.Literal('spin_off_corporateaction_event'),
    Type.Literal('stock_and_cash_merger_corporateaction_event'),
    Type.Literal('stock_dividend_corporateaction_event'),
    Type.Literal('stock_merger_corporateaction_event'),
    Type.Literal('unit_split_corporateaction_event'),
    Type.Literal('worthless_removal_corporateaction_event'),
  ],
  {
    ref: 'corporate_action_event_type',
    description:
      'Discriminator that determines the shape of the `ca` field on a\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\n\nEach value corresponds to a per-type payload schema:\n\n| `event_type` | `ca` schema |\n| --- | --- |\n| `capital_gains_distribution_corporateaction_event` | [`ca_event_capital_gains_distribution`](#/components/schemas/ca_event_capital_gains_distribution) |\n| `cash_dividend_corporateaction_event` | [`ca_event_cash_dividend`](#/components/schemas/ca_event_cash_dividend) |\n| `cash_merger_corporateaction_event` | [`ca_event_cash_merger`](#/components/schemas/ca_event_cash_merger) |\n| `equity_partial_call_corporateaction_event` | [`ca_event_equity_partial_call`](#/components/schemas/ca_event_equity_partial_call) |\n| `forward_split_corporateaction_event` | [`ca_event_forward_split`](#/components/schemas/ca_event_forward_split) |\n| `name_change_corporateaction_event` | [`ca_event_name_change`](#/components/schemas/ca_event_name_change) |\n| `redemption_corporateaction_event` | [`ca_event_redemption`](#/components/schemas/ca_event_redemption) |\n| `reorganization_corporateaction_event` | [`ca_event_reorganization`](#/components/schemas/ca_event_reorganization) |\n| `reverse_split_corporateaction_event` | [`ca_event_reverse_split`](#/components/schemas/ca_event_reverse_split) |\n| `rights_distribution_corporateaction_event` | [`ca_event_rights_distribution`](#/components/schemas/ca_event_rights_distribution) |\n| `spin_off_corporateaction_event` | [`ca_event_spin_off`](#/components/schemas/ca_event_spin_off) |\n| `stock_and_cash_merger_corporateaction_event` | [`ca_event_stock_and_cash_merger`](#/components/schemas/ca_event_stock_and_cash_merger) |\n| `stock_dividend_corporateaction_event` | [`ca_event_stock_dividend`](#/components/schemas/ca_event_stock_dividend) |\n| `stock_merger_corporateaction_event` | [`ca_event_stock_merger`](#/components/schemas/ca_event_stock_merger) |\n| `unit_split_corporateaction_event` | [`ca_event_unit_split`](#/components/schemas/ca_event_unit_split) |\n| `worthless_removal_corporateaction_event` | [`ca_event_worthless_removal`](#/components/schemas/ca_event_worthless_removal) |\n',
  },
)

export type CorporateActionEventType = Static<typeof CorporateActionEventTypeSchema>

export const ForwardSplitSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    cusip: Type.String(),
    due_bill_redemption_date: Type.Optional(DueBillRedemptionDateSchema),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: Type.Optional(IsinSchema),
    new_rate: Type.Number(),
    old_rate: Type.Number(),
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: Type.Optional(RecordDateSchema),
    symbol: Type.String(),
  },
  {
    ref: 'forward_split',
    description: 'Forward split.',
    examples: [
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
  },
)

export type ForwardSplit = Static<typeof ForwardSplitSchema>

export const NameChangeSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    id: CaIdSchema,
    new_cusip: Type.String(),
    new_isin: Type.Optional(IsinSchema),
    new_symbol: Type.String(),
    old_cusip: Type.String(),
    old_isin: Type.Optional(IsinSchema),
    old_symbol: Type.String(),
    process_date: ProcessDateSchema,
  },
  {
    ref: 'name_change',
    description: 'Name change.',
    examples: [
      {
        id: '5a774c35-edec-4532-a812-a56d0bbb623a',
        new_cusip: 'Y9390M103',
        new_symbol: 'VFS',
        old_cusip: 'G11537100',
        old_symbol: 'BSAQ',
        process_date: '2023-08-15',
      },
    ],
  },
)

export type NameChange = Static<typeof NameChangeSchema>

export const PartialCallSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    cusip: Type.Optional(Type.String()),
    dividend_rate: Type.Optional(Type.Number()),
    id: CaIdSchema,
    isin: Type.Optional(IsinSchema),
    lottery_date: Type.Optional(Type.String({ format: 'date' })),
    lottery_type: Type.Optional(
      Type.Union([Type.Literal('original'), Type.Literal('supplemental')], {
        description: 'The type of lottery for the partial call.',
      }),
    ),
    payable_date: Type.Optional(PayableDateSchema),
    price: Type.Optional(Type.Number()),
    process_date: ProcessDateSchema,
    record_date: Type.Optional(RecordDateSchema),
    results_publication_date: Type.Optional(Type.String({ format: 'date' })),
    symbol: Type.String(),
  },
  { ref: 'partial_call', description: 'Partial call.' },
)

export type PartialCall = Static<typeof PartialCallSchema>

export const RedemptionSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    cusip: Type.String(),
    id: CaIdSchema,
    isin: Type.Optional(IsinSchema),
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: Type.Number(),
    symbol: Type.String(),
  },
  {
    ref: 'redemption',
    description: 'Redemption.',
    examples: [
      {
        cusip: '687305102',
        id: '395da031-0e57-4918-a6fb-64a7c713aca4',
        payable_date: '2023-06-13',
        process_date: '2023-06-13',
        rate: 0.141134,
        symbol: 'ORPHY',
      },
    ],
  },
)

export type Redemption = Static<typeof RedemptionSchema>

export const ReorganizationStockMovementSchema = Type.Object(
  {
    cusip: Type.String(),
    isin: Type.Optional(Type.String()),
    new_rate: Type.Number(),
    source_rate: Type.Number(),
    symbol: Type.String(),
  },
  {
    ref: 'reorganization_stock_movement',
    description: 'A stock allocation leg in a reorganization.',
  },
)

export type ReorganizationStockMovement = Static<typeof ReorganizationStockMovementSchema>

export const ReorganizationSchema = Type.Object(
  {
    cash_rate: Type.Optional(Type.Number()),
    currency: Type.Optional(CurrencySchema),
    cusip: Type.String(),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    isin: Type.Optional(Type.String()),
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    stock_movements: Type.Optional(Type.Array(ReorganizationStockMovementSchema)),
    symbol: Type.String(),
  },
  {
    ref: 'reorganization',
    description: 'Reorganization (cash and/or multiple stock allocations).',
  },
)

export type Reorganization = Static<typeof ReorganizationSchema>

export const ReverseSplitSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    new_cusip: Type.String(),
    new_isin: Type.Optional(IsinSchema),
    new_rate: Type.Number(),
    new_symbol: Type.Optional(
      Type.String({
        description:
          'The post-split ticker. Empty when the reverse split does not change the\nticker (the most common case); only populated when the issuer assigns a\ndifferent symbol after the split.\n',
      }),
    ),
    old_cusip: Type.String(),
    old_isin: Type.Optional(IsinSchema),
    old_rate: Type.Number(),
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: Type.Optional(RecordDateSchema),
    symbol: Type.String(),
  },
  {
    ref: 'reverse_split',
    description: 'Reverse split.',
    examples: [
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
  },
)

export type ReverseSplit = Static<typeof ReverseSplitSchema>

export const RightsDistributionSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    ex_date: ExDateSchema,
    expiration_date: Type.Optional(ExpirationDateSchema),
    id: CaIdSchema,
    new_cusip: Type.String(),
    new_isin: Type.Optional(IsinSchema),
    new_symbol: Type.String(),
    payable_date: PayableDateSchema,
    process_date: ProcessDateSchema,
    rate: Type.Number(),
    record_date: Type.Optional(RecordDateSchema),
    source_cusip: Type.String(),
    source_isin: Type.Optional(IsinSchema),
    source_symbol: Type.String(),
  },
  {
    ref: 'rights_distribution',
    description: 'Rights distribution.',
    examples: [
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
  },
)

export type RightsDistribution = Static<typeof RightsDistributionSchema>

export const SpinOffSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    due_bill_redemption_date: Type.Optional(DueBillRedemptionDateSchema),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    new_cusip: Type.String(),
    new_isin: Type.Optional(IsinSchema),
    new_rate: Type.Number(),
    new_symbol: Type.String(),
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: Type.Optional(RecordDateSchema),
    source_cusip: Type.String(),
    source_isin: Type.Optional(IsinSchema),
    source_rate: Type.Number(),
    source_symbol: Type.String(),
  },
  {
    ref: 'spin_off',
    description: 'Spin-off.',
    examples: [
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
  },
)

export type SpinOff = Static<typeof SpinOffSchema>

export const StockAndCashMergerSchema = Type.Object(
  {
    acquiree_cusip: Type.String(),
    acquiree_isin: Type.Optional(IsinSchema),
    acquiree_rate: Type.Number(),
    acquiree_symbol: Type.String(),
    acquirer_cusip: Type.String(),
    acquirer_isin: Type.Optional(IsinSchema),
    acquirer_rate: Type.Number(),
    acquirer_symbol: Type.String(),
    cash_rate: Type.Number(),
    currency: Type.Optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
  },
  {
    ref: 'stock_and_cash_merger',
    description: 'Stock and cash merger.',
    examples: [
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
  },
)

export type StockAndCashMerger = Static<typeof StockAndCashMergerSchema>

export const StockDividendSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    cusip: Type.String(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: Type.Optional(IsinSchema),
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: Type.Number(),
    record_date: Type.Optional(RecordDateSchema),
    symbol: Type.String(),
  },
  {
    ref: 'stock_dividend',
    description: 'Stock dividend.',
    examples: [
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
  },
)

export type StockDividend = Static<typeof StockDividendSchema>

export const StockMergerSchema = Type.Object(
  {
    acquiree_cusip: Type.String(),
    acquiree_isin: Type.Optional(IsinSchema),
    acquiree_rate: Type.Number(),
    acquiree_symbol: Type.String(),
    acquirer_cusip: Type.String(),
    acquirer_isin: Type.Optional(IsinSchema),
    acquirer_rate: Type.Number(),
    acquirer_symbol: Type.String(),
    currency: Type.Optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
  },
  {
    ref: 'stock_merger',
    description: 'Stock merger.',
    examples: [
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
  },
)

export type StockMerger = Static<typeof StockMergerSchema>

export const UnitSplitSchema = Type.Object(
  {
    alternate_cusip: Type.String(),
    alternate_isin: Type.Optional(IsinSchema),
    alternate_rate: Type.Number(),
    alternate_symbol: Type.String(),
    currency: Type.Optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    new_cusip: Type.String(),
    new_isin: Type.Optional(IsinSchema),
    new_rate: Type.Number(),
    new_symbol: Type.String(),
    old_cusip: Type.String(),
    old_isin: Type.Optional(IsinSchema),
    old_rate: Type.Number(),
    old_symbol: Type.String(),
    payable_date: Type.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
  },
  {
    ref: 'unit_split',
    description: 'Unit split.',
    examples: [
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
  },
)

export type UnitSplit = Static<typeof UnitSplitSchema>

export const WorthlessRemovalSchema = Type.Object(
  {
    currency: Type.Optional(CurrencySchema),
    cusip: Type.String(),
    id: CaIdSchema,
    isin: Type.Optional(IsinSchema),
    process_date: ProcessDateSchema,
    symbol: Type.String(),
  },
  {
    ref: 'worthless_removal',
    description: 'Worthless removal.',
    examples: [
      {
        cusip: '078771300',
        id: '106c2149-ee04-4d2e-a943-98dbb4d21a3c',
        process_date: '2024-12-19',
        symbol: 'BLPH',
      },
    ],
  },
)

export type WorthlessRemoval = Static<typeof WorthlessRemovalSchema>

export const CorporateActionsSchema = Type.Object(
  {
    capital_gains_distributions: Type.Optional(Type.Array(CapitalGainsDistributionSchema)),
    cash_dividends: Type.Optional(Type.Array(CashDividendSchema)),
    cash_mergers: Type.Optional(Type.Array(CashMergerSchema)),
    forward_splits: Type.Optional(Type.Array(ForwardSplitSchema)),
    name_changes: Type.Optional(Type.Array(NameChangeSchema)),
    partial_calls: Type.Optional(Type.Array(PartialCallSchema)),
    redemptions: Type.Optional(Type.Array(RedemptionSchema)),
    reorganizations: Type.Optional(Type.Array(ReorganizationSchema)),
    reverse_splits: Type.Optional(Type.Array(ReverseSplitSchema)),
    rights_distributions: Type.Optional(Type.Array(RightsDistributionSchema)),
    spin_offs: Type.Optional(Type.Array(SpinOffSchema)),
    stock_and_cash_mergers: Type.Optional(Type.Array(StockAndCashMergerSchema)),
    stock_dividends: Type.Optional(Type.Array(StockDividendSchema)),
    stock_mergers: Type.Optional(Type.Array(StockMergerSchema)),
    unit_splits: Type.Optional(Type.Array(UnitSplitSchema)),
    worthless_removals: Type.Optional(Type.Array(WorthlessRemovalSchema)),
  },
  { ref: 'corporate_actions' },
)

export type CorporateActions = Static<typeof CorporateActionsSchema>

export const NextPageTokenSchema = Type.Union([
  Type.String({ ref: 'next_page_token', description: 'Pagination token for the next page.' }),
  Type.Null(),
])

export type NextPageToken = Static<typeof NextPageTokenSchema>

export const CorporateActionsRespSchema = Type.Object(
  { corporate_actions: CorporateActionsSchema, next_page_token: NextPageTokenSchema },
  { ref: 'corporate_actions_resp' },
)

export type CorporateActionsResp = Static<typeof CorporateActionsRespSchema>

export const TimestampSchema = Type.String({
  ref: 'timestamp',
  format: 'date-time',
  description: 'Timestamp in RFC-3339 format with nanosecond precision.',
})

export type Timestamp = Static<typeof TimestampSchema>

export const CryptoBarSchema = Type.Object(
  {
    c: Type.Number({ description: 'Closing price.' }),
    h: Type.Number({ description: 'High price.' }),
    l: Type.Number({ description: 'Low price.' }),
    n: Type.Integer({ description: 'Trade count in the bar.' }),
    o: Type.Number({ description: 'Opening price.' }),
    t: TimestampSchema,
    v: Type.Number({ description: 'Bar volume.' }),
    vw: Type.Number({ description: 'Volume weighted average price.' }),
  },
  {
    ref: 'crypto_bar',
    description: 'OHLC aggregate of all the trades in a given interval.',
    examples: [
      {
        c: 29003,
        h: 29003,
        l: 28999,
        n: 4,
        o: 28999,
        t: '2022-05-27T10:18:00Z',
        v: 0.01,
        vw: 29001,
      },
    ],
  },
)

export type CryptoBar = Static<typeof CryptoBarSchema>

export const CryptoBarsRespSchema = Type.Object(
  {
    bars: Type.Record(Type.String(), Type.Array(CryptoBarSchema)),
    next_page_token: NextPageTokenSchema,
  },
  { ref: 'crypto_bars_resp' },
)

export type CryptoBarsResp = Static<typeof CryptoBarsRespSchema>

export const CryptoHistoricalLocSchema = Type.Union(
  [
    Type.Literal('us'),
    Type.Literal('us-1'),
    Type.Literal('us-2'),
    Type.Literal('eu-1'),
    Type.Literal('bs-1'),
  ],
  {
    ref: 'crypto_historical_loc',
    description: 'Crypto location from where the historical market data is retrieved.',
  },
)

export type CryptoHistoricalLoc = Static<typeof CryptoHistoricalLocSchema>

export const CryptoLatestBarsRespSchema = Type.Object(
  { bars: Type.Record(Type.String(), CryptoBarSchema) },
  { ref: 'crypto_latest_bars_resp' },
)

export type CryptoLatestBarsResp = Static<typeof CryptoLatestBarsRespSchema>

export const CryptoLatestLocSchema = Type.Union(
  [
    Type.Literal('us'),
    Type.Literal('us-1'),
    Type.Literal('us-2'),
    Type.Literal('eu-1'),
    Type.Literal('bs-1'),
  ],
  {
    ref: 'crypto_latest_loc',
    description: 'Crypto location from where the latest market data is retrieved.',
  },
)

export type CryptoLatestLoc = Static<typeof CryptoLatestLocSchema>

export const CryptoOrderbookEntrySchema = Type.Object(
  { p: Type.Number({ description: 'Price.' }), s: Type.Number({ description: 'Size.' }) },
  {
    ref: 'crypto_orderbook_entry',
    description: 'A single entry in a crypto orderbook.',
    examples: [{ p: 20846, s: 0.1902 }],
  },
)

export type CryptoOrderbookEntry = Static<typeof CryptoOrderbookEntrySchema>

export const CryptoOrderbookSchema = Type.Object(
  {
    a: Type.Array(CryptoOrderbookEntrySchema),
    b: Type.Array(CryptoOrderbookEntrySchema),
    t: TimestampSchema,
  },
  {
    ref: 'crypto_orderbook',
    description: 'Snapshot of the orderbook.',
    examples: [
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
  },
)

export type CryptoOrderbook = Static<typeof CryptoOrderbookSchema>

export const CryptoLatestOrderbooksRespSchema = Type.Object(
  { orderbooks: Type.Record(Type.String(), CryptoOrderbookSchema) },
  { ref: 'crypto_latest_orderbooks_resp' },
)

export type CryptoLatestOrderbooksResp = Static<typeof CryptoLatestOrderbooksRespSchema>

export const CryptoQuoteSchema = Type.Object(
  {
    ap: Type.Number({ description: 'Ask price.' }),
    as: Type.Number({
      description: 'Ask size in the base asset (left side of the pair), with no lot multiplier.',
    }),
    bp: Type.Number({ description: 'Bid price.' }),
    bs: Type.Number({
      description: 'Bid size in the base asset (left side of the pair), with no lot multiplier.',
    }),
    t: TimestampSchema,
  },
  {
    ref: 'crypto_quote',
    description: 'The best bid and ask information for a given security.',
    examples: [{ ap: 29059, as: 3.252, bp: 29058, bs: 0.3544, t: '2022-05-26T11:47:18.44347136Z' }],
  },
)

export type CryptoQuote = Static<typeof CryptoQuoteSchema>

export const CryptoLatestQuotesRespSchema = Type.Object(
  { quotes: Type.Record(Type.String(), CryptoQuoteSchema) },
  { ref: 'crypto_latest_quotes_resp' },
)

export type CryptoLatestQuotesResp = Static<typeof CryptoLatestQuotesRespSchema>

export const CryptoTakerSideSchema = Type.Union(
  [Type.Literal('B'), Type.Literal('S'), Type.Literal('-')],
  {
    ref: 'crypto_taker_side',
    description: 'Taker side: B for buyer, S for seller, or - when the side is unknown.\n',
  },
)

export type CryptoTakerSide = Static<typeof CryptoTakerSideSchema>

export const CryptoTradeSchema = Type.Object(
  {
    i: Type.Integer({ description: 'Trade ID.' }),
    p: Type.Number({ description: 'Trade price.' }),
    s: Type.Number({ description: 'Trade size.' }),
    t: TimestampSchema,
    tks: CryptoTakerSideSchema,
  },
  {
    ref: 'crypto_trade',
    description: 'A crypto trade.',
    examples: [{ i: 31455277, p: 29798, s: 0.1209, t: '2022-05-18T12:00:05.225055Z', tks: 'S' }],
  },
)

export type CryptoTrade = Static<typeof CryptoTradeSchema>

export const CryptoLatestTradesRespSchema = Type.Object(
  { trades: Type.Record(Type.String(), CryptoTradeSchema) },
  { ref: 'crypto_latest_trades_resp' },
)

export type CryptoLatestTradesResp = Static<typeof CryptoLatestTradesRespSchema>

export const CryptoQuotesRespSchema = Type.Object(
  {
    next_page_token: NextPageTokenSchema,
    quotes: Type.Record(Type.String(), Type.Array(CryptoQuoteSchema)),
  },
  { ref: 'crypto_quotes_resp' },
)

export type CryptoQuotesResp = Static<typeof CryptoQuotesRespSchema>

export const CryptoSnapshotSchema = Type.Object(
  {
    dailyBar: Type.Optional(CryptoBarSchema),
    latestQuote: Type.Optional(CryptoQuoteSchema),
    latestTrade: Type.Optional(CryptoTradeSchema),
    minuteBar: Type.Optional(CryptoBarSchema),
    prevDailyBar: Type.Optional(CryptoBarSchema),
  },
  {
    ref: 'crypto_snapshot',
    description:
      'A snapshot provides the latest trade, latest quote, latest minute bar, latest daily bar and previous daily bar.\n',
  },
)

export type CryptoSnapshot = Static<typeof CryptoSnapshotSchema>

export const CryptoSnapshotsRespSchema = Type.Object(
  { snapshots: Type.Record(Type.String(), CryptoSnapshotSchema) },
  { ref: 'crypto_snapshots_resp' },
)

export type CryptoSnapshotsResp = Static<typeof CryptoSnapshotsRespSchema>

export const CryptoTradesRespSchema = Type.Object(
  {
    next_page_token: NextPageTokenSchema,
    trades: Type.Record(Type.String(), Type.Array(CryptoTradeSchema)),
  },
  { ref: 'crypto_trades_resp' },
)

export type CryptoTradesResp = Static<typeof CryptoTradesRespSchema>

export const DataQualitySchema = Type.Optional(
  Type.Union([Type.Literal('complete'), Type.Literal('all')], {
    ref: 'data_quality',
    description:
      'Controls which corporate actions are returned based on data quality.\n\n- `complete` (default): exclude corporate actions that are still missing required\n  fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed.\n  Already-processed corporate actions are always included, even if they would\n  otherwise be considered incomplete.\n- `all`: return matching corporate actions regardless of field completeness.\n',
    default: 'complete',
  }),
)

export type DataQuality = Static<typeof DataQualitySchema>

export const DateSchema = Type.String({
  ref: 'date',
  format: 'date',
  description: 'Date in RFC-3339.',
})

export type Date = Static<typeof DateSchema>

export const FixedIncomePriceSchema = Type.Object(
  {
    p: Type.Number({ description: 'Price' }),
    t: TimestampSchema,
    ytm: Type.Optional(Type.Number({ description: 'Yield to maturity.' })),
    ytw: Type.Optional(Type.Number({ description: 'Yield to worst.' })),
  },
  {
    ref: 'fixed_income_price',
    description: 'The price of the instrument as a percentage of its par value.',
    examples: [{ p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 }],
  },
)

export type FixedIncomePrice = Static<typeof FixedIncomePriceSchema>

export const FixedIncomeLatestPricesRespSchema = Type.Object(
  { prices: Type.Record(Type.String(), FixedIncomePriceSchema) },
  {
    ref: 'fixed_income_latest_prices_resp',
    description: 'Latest fixed-income prices keyed by ISIN.',
    examples: [
      {
        prices: {
          US912797KJ59: { p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 },
        },
      },
    ],
  },
)

export type FixedIncomeLatestPricesResp = Static<typeof FixedIncomeLatestPricesRespSchema>

export const FixedIncomeQuoteSchema = Type.Object(
  {
    ams: Type.Integer({ description: 'Best ask minimum trade size in par value.' }),
    ap: Type.Number({ description: 'Best ask price. 0 means there is no active ask.' }),
    as: Type.Integer({
      description: 'Best ask size in par value. 0 means there is no active ask.',
    }),
    aytm: Type.Number({ description: 'Best ask yield to maturity.' }),
    aytw: Type.Number({ description: 'Best ask yield to worst.' }),
    bms: Type.Integer({ description: 'Best bid minimum trade size in par value.' }),
    bp: Type.Number({ description: 'Best bid price. 0 means there is no active bid.' }),
    bs: Type.Integer({
      description: 'Best bid size in par value. 0 means there is no active bid.',
    }),
    bytm: Type.Number({ description: 'Best bid yield to maturity.' }),
    bytw: Type.Number({ description: 'Best bid yield to worst.' }),
    t: TimestampSchema,
  },
  {
    ref: 'fixed_income_quote',
    description:
      'The best bid and ask information for a given fixed income security. A value of 0 means there is no active bid or ask for that field.\n',
    examples: [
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
  },
)

export type FixedIncomeQuote = Static<typeof FixedIncomeQuoteSchema>

export const FixedIncomeLatestQuotesRespSchema = Type.Object(
  { quotes: Type.Record(Type.String(), FixedIncomeQuoteSchema) },
  {
    ref: 'fixed_income_latest_quotes_resp',
    description: 'Latest fixed-income best bid and ask quotes keyed by ISIN.',
    examples: [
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
  },
)

export type FixedIncomeLatestQuotesResp = Static<typeof FixedIncomeLatestQuotesRespSchema>

export const MarketTypeSchema = Type.Union([Type.Literal('stocks'), Type.Literal('crypto')], {
  ref: 'market_type',
  description: 'Market type (stocks or crypto).',
})

export type MarketType = Static<typeof MarketTypeSchema>

export const MostActiveSchema = Type.Object(
  {
    symbol: Type.String(),
    trade_count: Type.Integer({
      description: 'Cumulative trade count for the current trading day.',
    }),
    volume: Type.Integer({ description: 'Cumulative volume for the current trading day.' }),
  },
  {
    ref: 'most_active',
    description: 'A stock that is most active by either volume or trade count.',
    examples: [{ symbol: 'AAPL', trade_count: 639626, volume: 122709184 }],
  },
)

export type MostActive = Static<typeof MostActiveSchema>

export const MostActivesRespSchema = Type.Object(
  {
    last_updated: Type.String({
      description:
        'Time when the most actives were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
    }),
    most_actives: Type.Array(MostActiveSchema, {
      description: 'List of top N most active symbols.',
    }),
  },
  { ref: 'most_actives_resp' },
)

export type MostActivesResp = Static<typeof MostActivesRespSchema>

export const MoverSchema = Type.Object(
  {
    change: Type.Number({ description: 'Difference in change for the day.' }),
    percent_change: Type.Number({ description: 'Percentage difference change for the day.' }),
    price: Type.Number({ description: 'Current price of market moving asset.' }),
    symbol: Type.String({ description: 'Symbol of market moving asset.' }),
  },
  {
    ref: 'mover',
    description: 'A symbol whose price moved significantly.',
    examples: [{ change: 2.46, percent_change: 145.56, price: 4.15, symbol: 'AGRI' }],
  },
)

export type Mover = Static<typeof MoverSchema>

export const MoversRespSchema = Type.Object(
  {
    gainers: Type.Array(MoverSchema, { description: 'List of top N gainers.' }),
    last_updated: Type.String({
      description:
        'Time when the movers were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
    }),
    losers: Type.Array(MoverSchema, { description: 'List of top N losers.' }),
    market_type: MarketTypeSchema,
  },
  { ref: 'movers_resp', description: 'Contains list of market movers.' },
)

export type MoversResp = Static<typeof MoversRespSchema>

export const NewsImageSchema = Type.Object(
  {
    size: Type.Union([Type.Literal('thumb'), Type.Literal('small'), Type.Literal('large')], {
      description: 'Possible values for size are thumb, small and large.',
      examples: ['thumb'],
    }),
    url: Type.String({
      format: 'uri',
      minLength: 1,
      description: 'URL to image from news article.',
    }),
  },
  {
    ref: 'news_image',
    description:
      'A model representing images for a news article. Simply a URL to the image along with a size parameter suggesting the display size of the image.',
  },
)

export type NewsImage = Static<typeof NewsImageSchema>

export const NewsSchema = Type.Object(
  {
    author: Type.String({ description: 'Original author of news article (may be empty).' }),
    content: Type.String({
      description: 'Content of the news article (might contain HTML, may be empty).',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'Date article was created (RFC-3339).',
    }),
    headline: Type.String({ minLength: 1, description: 'Headline or title of the article.' }),
    id: Type.Integer({ description: 'News article ID.' }),
    images: Type.Array(NewsImageSchema, {
      uniqueItems: true,
      description: 'List of images (URLs) related to given article (may be empty).',
    }),
    source: Type.String({ minLength: 1, description: 'Source from which the news originated.' }),
    summary: Type.String({
      description:
        'Summary text for the article (may be first sentence of content or may be empty).',
    }),
    symbols: Type.Array(Type.String(), { description: 'List of related or mentioned symbols.' }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date article was updated (RFC-3339).',
    }),
    url: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', description: 'URL of article (if applicable).' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'news', description: 'Model representing a news article.' },
)

export type News = Static<typeof NewsSchema>

export const NewsRespSchema = Type.Object(
  { news: Type.Array(NewsSchema), next_page_token: NextPageTokenSchema },
  { ref: 'news_resp' },
)

export type NewsResp = Static<typeof NewsRespSchema>

export const OptionBarSchema = Type.Object(
  {
    c: Type.Number({ description: 'Closing price.' }),
    h: Type.Number({ description: 'High price.' }),
    l: Type.Number({ description: 'Low price.' }),
    n: Type.Integer({ description: 'Trade count in the bar.' }),
    o: Type.Number({ description: 'Opening price.' }),
    t: TimestampSchema,
    v: Type.Integer({ description: 'Bar volume.' }),
    vw: Type.Number({ description: 'Volume weighted average price.' }),
  },
  {
    ref: 'option_bar',
    description: 'OHLC aggregate of all the trades in a given interval.',
    examples: [
      {
        c: 0.23,
        h: 0.28,
        l: 0.23,
        n: 26,
        o: 0.28,
        t: '2024-01-18T05:00:00Z',
        v: 224,
        vw: 0.245045,
      },
    ],
  },
)

export type OptionBar = Static<typeof OptionBarSchema>

export const OptionBarsRespSchema = Type.Object(
  {
    bars: Type.Record(Type.String(), Type.Array(OptionBarSchema)),
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
  },
  { ref: 'option_bars_resp' },
)

export type OptionBarsResp = Static<typeof OptionBarsRespSchema>

export const OptionConditionsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'option_conditions',
  examples: [
    {
      a: 'SLAN - Single Leg Auction Non ISO',
      e: 'SLFT - Single Leg Floor Trade',
      g: 'MLAT - Multi Leg Auction',
    },
  ],
})

export type OptionConditions = Static<typeof OptionConditionsSchema>

export const OptionExchangesSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'option_exchanges',
  examples: [{ A: 'NYSE American Options', Q: 'Nasdaq Options' }],
})

export type OptionExchanges = Static<typeof OptionExchangesSchema>

export const OptionFeedSchema = Type.Optional(
  Type.Union([Type.Literal('opra'), Type.Literal('indicative')], {
    ref: 'option_feed',
    default: 'opra',
  }),
)

export type OptionFeed = Static<typeof OptionFeedSchema>

export const OptionGreeksSchema = Type.Object(
  {
    delta: Type.Number(),
    gamma: Type.Number(),
    rho: Type.Number(),
    theta: Type.Number(),
    vega: Type.Number(),
  },
  {
    ref: 'option_greeks',
    description: 'The greeks for the contract calculated using the Black-Scholes model.',
  },
)

export type OptionGreeks = Static<typeof OptionGreeksSchema>

export const OptionQuoteSchema = Type.Object(
  {
    ap: Type.Number({ description: 'Ask price.' }),
    as: Type.Integer({ description: 'Ask size.' }),
    ax: Type.String({ description: 'Ask exchange.' }),
    bp: Type.Number({ description: 'Bid price.' }),
    bs: Type.Integer({ description: 'Bid size.' }),
    bx: Type.String({ description: 'Bid exchange.' }),
    c: Type.String({ description: 'Quote condition.' }),
    t: TimestampSchema,
  },
  {
    ref: 'option_quote',
    description: 'The best bid and ask information for a given option.\n',
    examples: [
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
  },
)

export type OptionQuote = Static<typeof OptionQuoteSchema>

export const OptionLatestQuotesRespSchema = Type.Object(
  { quotes: Type.Record(Type.String(), OptionQuoteSchema) },
  { ref: 'option_latest_quotes_resp' },
)

export type OptionLatestQuotesResp = Static<typeof OptionLatestQuotesRespSchema>

export const OptionTradeSchema = Type.Object(
  {
    c: Type.String({ description: 'Trade condition.' }),
    p: Type.Number({ description: 'Trade price.' }),
    s: Type.Integer({ description: 'Trade size.' }),
    t: TimestampSchema,
    x: Type.String(),
  },
  {
    ref: 'option_trade',
    description: 'An option trade.',
    examples: [{ c: 'I', p: 0.37, s: 1, t: '2024-01-18T15:03:44.56339456Z', x: 'B' }],
  },
)

export type OptionTrade = Static<typeof OptionTradeSchema>

export const OptionLatestTradesRespSchema = Type.Object(
  { trades: Type.Record(Type.String(), OptionTradeSchema) },
  { ref: 'option_latest_trades_resp' },
)

export type OptionLatestTradesResp = Static<typeof OptionLatestTradesRespSchema>

export const OptionSnapshotSchema = Type.Object(
  {
    dailyBar: Type.Optional(OptionBarSchema),
    greeks: Type.Optional(OptionGreeksSchema),
    impliedVolatility: Type.Optional(
      Type.Number({ description: 'Implied volatility calculated using the Black-Scholes model.' }),
    ),
    latestQuote: Type.Optional(OptionQuoteSchema),
    latestTrade: Type.Optional(OptionTradeSchema),
    minuteBar: Type.Optional(OptionBarSchema),
    prevDailyBar: Type.Optional(OptionBarSchema),
  },
  { ref: 'option_snapshot', description: 'A snapshot provides the latest trade and latest quote.' },
)

export type OptionSnapshot = Static<typeof OptionSnapshotSchema>

export const OptionSnapshotsRespSchema = Type.Object(
  {
    next_page_token: NextPageTokenSchema,
    snapshots: Type.Record(Type.String(), OptionSnapshotSchema),
  },
  { ref: 'option_snapshots_resp' },
)

export type OptionSnapshotsResp = Static<typeof OptionSnapshotsRespSchema>

export const OptionTradesRespSchema = Type.Object(
  {
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
    trades: Type.Record(Type.String(), Type.Array(OptionTradeSchema)),
  },
  { ref: 'option_trades_resp' },
)

export type OptionTradesResp = Static<typeof OptionTradesRespSchema>

export const RegionSchema = Type.Optional(
  Type.Union([Type.Literal('us'), Type.Literal('non_us'), Type.Literal('all')], {
    ref: 'region',
    description:
      'The region to filter corporate actions by.\n\n- `us`: only US corporate actions\n- `non_us`: only non-US corporate actions\n- `all`: both US and non-US corporate actions\n',
    default: 'us',
  }),
)

export type Region = Static<typeof RegionSchema>

export const SortSchema = Type.Optional(
  Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
    ref: 'sort',
    description: 'Sort data in ascending or descending order.',
    default: 'asc',
  }),
)

export type Sort = Static<typeof SortSchema>

export const StockAdjustmentSchema = Type.Union(
  [
    Type.Literal('raw'),
    Type.Literal('split'),
    Type.Literal('dividend'),
    Type.Literal('spin-off'),
    Type.Literal('all'),
  ],
  { ref: 'stock_adjustment', description: 'One adjustment applied to historical stock bars.' },
)

export type StockAdjustment = Static<typeof StockAdjustmentSchema>

export const StockAuctionSchema = Type.Object(
  {
    c: Type.String({
      description:
        'The condition flag indicating that this is an auction. See `v2/stocks/meta/conditions/trade` for more details.\n',
    }),
    p: Type.Number({ description: 'Auction price.' }),
    s: Type.Optional(Type.Integer({ description: 'Auction trade size.' })),
    t: TimestampSchema,
    x: Type.String({
      description: 'Exchange code. See `v2/stocks/meta/exchanges` for more details.',
    }),
  },
  {
    ref: 'stock_auction',
    description: 'An auction\n',
    examples: [{ c: 'O', p: 135, t: '2022-10-13T13:30:01.688322951Z', x: 'Q' }],
  },
)

export type StockAuction = Static<typeof StockAuctionSchema>

export const StockAuctionFeedSchema = Type.Optional(
  Type.String({ ref: 'stock_auction_feed', default: 'sip' }),
)

export type StockAuctionFeed = Static<typeof StockAuctionFeedSchema>

export const StockDailyAuctionsSchema = Type.Object(
  {
    c: Type.Array(StockAuctionSchema, {
      description:
        'Closing auctions. Every price / exchange / condition triplet is only shown once, with its earliest timestamp.',
    }),
    d: DateSchema,
    o: Type.Array(StockAuctionSchema, { description: 'Opening auctions.' }),
  },
  {
    ref: 'stock_daily_auctions',
    description: 'Opening and closing auction prices for a given day.\n',
  },
)

export type StockDailyAuctions = Static<typeof StockDailyAuctionsSchema>

export const StockAuctionsRespSchema = Type.Object(
  {
    auctions: Type.Record(Type.String(), Type.Array(StockDailyAuctionsSchema)),
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
  },
  { ref: 'stock_auctions_resp' },
)

export type StockAuctionsResp = Static<typeof StockAuctionsRespSchema>

export const StockAuctionsRespSingleSchema = Type.Object(
  {
    auctions: Type.Array(StockDailyAuctionsSchema),
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
    symbol: Type.String(),
  },
  { ref: 'stock_auctions_resp_single' },
)

export type StockAuctionsRespSingle = Static<typeof StockAuctionsRespSingleSchema>

export const StockBarSchema = Type.Object(
  {
    c: Type.Number({ description: 'Closing price.' }),
    h: Type.Number({ description: 'High price.' }),
    l: Type.Number({ description: 'Low price.' }),
    n: Type.Integer({ description: 'Trade count in the bar.' }),
    o: Type.Number({ description: 'Opening price.' }),
    t: TimestampSchema,
    v: Type.Integer({ description: 'Bar volume.' }),
    vw: Type.Number({ description: 'Volume weighted average price.' }),
  },
  {
    ref: 'stock_bar',
    description: 'OHLC aggregate of all the trades in a given interval.\n',
    examples: [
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
  },
)

export type StockBar = Static<typeof StockBarSchema>

export const StockBarsRespSchema = Type.Object(
  {
    bars: Type.Record(Type.String(), Type.Array(StockBarSchema)),
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
  },
  { ref: 'stock_bars_resp' },
)

export type StockBarsResp = Static<typeof StockBarsRespSchema>

export const StockBarsRespSingleSchema = Type.Object(
  {
    bars: Type.Array(StockBarSchema),
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
    symbol: Type.String(),
  },
  { ref: 'stock_bars_resp_single' },
)

export type StockBarsRespSingle = Static<typeof StockBarsRespSingleSchema>

export const StockConditionsSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'stock_conditions',
  examples: [{ '@': 'Regular Sale', A: 'Acquisition', B: 'Bunched Trade' }],
})

export type StockConditions = Static<typeof StockConditionsSchema>

export const StockExchangesSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'stock_exchanges',
  examples: [{ N: 'New York Stock Exchange', V: 'IEX' }],
})

export type StockExchanges = Static<typeof StockExchangesSchema>

export const StockHistoricalFeedSchema = Type.Optional(
  Type.Union(
    [Type.Literal('iex'), Type.Literal('otc'), Type.Literal('sip'), Type.Literal('boats')],
    { ref: 'stock_historical_feed', default: 'sip' },
  ),
)

export type StockHistoricalFeed = Static<typeof StockHistoricalFeedSchema>

export const StockLatestBarsRespSchema = Type.Object(
  { bars: Type.Record(Type.String(), StockBarSchema), currency: Type.Optional(Type.String()) },
  { ref: 'stock_latest_bars_resp' },
)

export type StockLatestBarsResp = Static<typeof StockLatestBarsRespSchema>

export const StockLatestBarsRespSingleSchema = Type.Object(
  { bar: StockBarSchema, currency: Type.Optional(Type.String()), symbol: Type.String() },
  { ref: 'stock_latest_bars_resp_single' },
)

export type StockLatestBarsRespSingle = Static<typeof StockLatestBarsRespSingleSchema>

export const StockLatestFeedSchema = Type.Union(
  [
    Type.Literal('delayed_sip'),
    Type.Literal('iex'),
    Type.Literal('otc'),
    Type.Literal('sip'),
    Type.Literal('boats'),
    Type.Literal('overnight'),
  ],
  { ref: 'stock_latest_feed' },
)

export type StockLatestFeed = Static<typeof StockLatestFeedSchema>

export const StockTapeSchema = Type.Union(
  [Type.Literal('A'), Type.Literal('B'), Type.Literal('C'), Type.Literal('N'), Type.Literal('O')],
  {
    ref: 'stock_tape',
    description:
      '- A: New York Stock Exchange\n- B: NYSE Arca, Bats, IEX and other regional exchanges\n- C: NASDAQ\n- N: Overnight\n- O: OTC\n',
  },
)

export type StockTape = Static<typeof StockTapeSchema>

export const StockQuoteSchema = Type.Object(
  {
    ap: Type.Number({ description: 'Ask price. 0 means the security has no active ask.' }),
    as: Type.Integer({ description: 'Ask size in shares (round lots prior to November 3, 2025).' }),
    ax: Type.String({
      description: 'Ask exchange. See `v2/stocks/meta/exchanges` for more details.',
    }),
    bp: Type.Number({ description: 'Bid price. 0 means the security has no active bid.' }),
    bs: Type.Integer({ description: 'Bid size in shares (round lots prior to November 3, 2025).' }),
    bx: Type.String({
      description: 'Bid exchange. See `v2/stocks/meta/exchanges` for more details.',
    }),
    c: Type.Array(Type.String(), {
      description:
        'Condition flags. See `v2/stocks/meta/conditions/quote` for more details. If the array contains one flag, it applies to both the bid and ask. If the array contains two flags, the first one applies to the bid and the second one to the ask.\n',
    }),
    t: TimestampSchema,
    z: StockTapeSchema,
  },
  {
    ref: 'stock_quote',
    description: 'The best bid and ask information for a given security.',
    examples: [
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
  },
)

export type StockQuote = Static<typeof StockQuoteSchema>

export const StockLatestQuotesRespSchema = Type.Object(
  { currency: Type.Optional(Type.String()), quotes: Type.Record(Type.String(), StockQuoteSchema) },
  { ref: 'stock_latest_quotes_resp' },
)

export type StockLatestQuotesResp = Static<typeof StockLatestQuotesRespSchema>

export const StockLatestQuotesRespSingleSchema = Type.Object(
  { currency: Type.Optional(Type.String()), quote: StockQuoteSchema, symbol: Type.String() },
  { ref: 'stock_latest_quotes_resp_single' },
)

export type StockLatestQuotesRespSingle = Static<typeof StockLatestQuotesRespSingleSchema>

export const StockTradeUpdateSchema = Type.Union(
  [Type.Literal('canceled'), Type.Literal('incorrect'), Type.Literal('corrected')],
  {
    ref: 'stock_trade_update',
    description:
      "Update to the trade. This field is optional, if it's missing, the trade is valid. Otherwise, it can have these values:\n - canceled: indicates that the trade has been canceled\n - incorrect: indicates that the trade has been corrected and the given trade is no longer valid\n - corrected: indicates that this trade is the correction of a previous (incorrect) trade\n",
  },
)

export type StockTradeUpdate = Static<typeof StockTradeUpdateSchema>

export const StockTradeSchema = Type.Object(
  {
    c: Type.Array(Type.String(), {
      description: 'Condition flags. See `v2/stocks/meta/conditions/trade` for more details.',
    }),
    i: Type.Integer({ description: 'Trade ID sent by the exchange.' }),
    p: Type.Number({ description: 'Trade price.' }),
    s: Type.Integer({ description: 'Trade size.' }),
    t: TimestampSchema,
    u: Type.Optional(StockTradeUpdateSchema),
    x: Type.String({
      description: 'Exchange code. See `v2/stocks/meta/exchanges` for more details.',
    }),
    z: StockTapeSchema,
  },
  {
    ref: 'stock_trade',
    description: 'A stock trade.',
    examples: [
      {
        c: ['@', 'T'],
        i: 1,
        p: 178.26,
        s: 246,
        t: '2022-01-03T09:00:00.086175744Z',
        x: 'P',
        z: 'C',
      },
    ],
  },
)

export type StockTrade = Static<typeof StockTradeSchema>

export const StockLatestTradesRespSchema = Type.Object(
  { currency: Type.Optional(Type.String()), trades: Type.Record(Type.String(), StockTradeSchema) },
  { ref: 'stock_latest_trades_resp' },
)

export type StockLatestTradesResp = Static<typeof StockLatestTradesRespSchema>

export const StockLatestTradesRespSingleSchema = Type.Object(
  { currency: Type.Optional(Type.String()), symbol: Type.String(), trade: StockTradeSchema },
  { ref: 'stock_latest_trades_resp_single' },
)

export type StockLatestTradesRespSingle = Static<typeof StockLatestTradesRespSingleSchema>

export const StockQuotesRespSchema = Type.Object(
  {
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
    quotes: Type.Record(Type.String(), Type.Array(StockQuoteSchema)),
  },
  { ref: 'stock_quotes_resp' },
)

export type StockQuotesResp = Static<typeof StockQuotesRespSchema>

export const StockQuotesRespSingleSchema = Type.Object(
  {
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
    quotes: Type.Array(StockQuoteSchema),
    symbol: Type.String(),
  },
  { ref: 'stock_quotes_resp_single' },
)

export type StockQuotesRespSingle = Static<typeof StockQuotesRespSingleSchema>

export const StockSnapshotSchema = Type.Object(
  {
    dailyBar: Type.Optional(StockBarSchema),
    latestQuote: Type.Optional(StockQuoteSchema),
    latestTrade: Type.Optional(StockTradeSchema),
    minuteBar: Type.Optional(StockBarSchema),
    prevDailyBar: Type.Optional(StockBarSchema),
  },
  {
    ref: 'stock_snapshot',
    description:
      'A snapshot provides the latest trade, latest quote, latest minute bar, current daily bar and previous daily bar.\n',
  },
)

export type StockSnapshot = Static<typeof StockSnapshotSchema>

export const StockSnapshotsRespSchema = Type.Record(Type.String(), StockSnapshotSchema, {
  ref: 'stock_snapshots_resp',
})

export type StockSnapshotsResp = Static<typeof StockSnapshotsRespSchema>

export const StockSnapshotsRespSingleSchema = Type.Intersect(
  [
    StockSnapshotSchema,
    Type.Object({ currency: Type.Optional(Type.String()), symbol: Type.Optional(Type.String()) }),
  ],
  { ref: 'stock_snapshots_resp_single' },
)

export type StockSnapshotsRespSingle = Static<typeof StockSnapshotsRespSingleSchema>

export const StockTradesRespSchema = Type.Object(
  {
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
    trades: Type.Record(Type.String(), Type.Array(StockTradeSchema)),
  },
  { ref: 'stock_trades_resp' },
)

export type StockTradesResp = Static<typeof StockTradesRespSchema>

export const StockTradesRespSingleSchema = Type.Object(
  {
    currency: Type.Optional(Type.String()),
    next_page_token: NextPageTokenSchema,
    symbol: Type.String(),
    trades: Type.Array(StockTradeSchema),
  },
  { ref: 'stock_trades_resp_single' },
)

export type StockTradesRespSingle = Static<typeof StockTradesRespSingleSchema>

export const StockV3BarSchema = Type.Object(
  {
    c: Type.String({
      description: 'Price of the last trade in the bar, in the native quotation currency.',
    }),
    h: Type.String({
      description: 'Highest trade price in the bar, in the native quotation currency.',
    }),
    l: Type.String({
      description: 'Lowest trade price in the bar, in the native quotation currency.',
    }),
    n: Type.String({ description: 'Number of trades in the bar.' }),
    o: Type.String({
      description: 'Price of the first trade in the bar, in the native quotation currency.',
    }),
    t: TimestampSchema,
    v: Type.String({ description: 'Number of shares traded in the bar.' }),
    vw: Type.String({
      description:
        'Volume-weighted average price of the trades in the bar, in the native quotation currency.',
    }),
  },
  {
    ref: 'stock_v3_bar',
    description:
      'OHLC aggregate of trades in an interval.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nBars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
    examples: [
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
  },
)

export type StockV3Bar = Static<typeof StockV3BarSchema>

export const StockV3BarsRespSchema = Type.Object(
  {
    bars: Type.Record(Type.String(), Type.Array(StockV3BarSchema), {
      description: 'Bars keyed by symbol (`TICKER:MIC`).',
    }),
    next_page_token: NextPageTokenSchema,
  },
  { ref: 'stock_v3_bars_resp' },
)

export type StockV3BarsResp = Static<typeof StockV3BarsRespSchema>

export const StockV3HistoricalFeedSchema = Type.Union(
  [
    Type.Literal('euroctp'),
    Type.Literal('xetr'),
    Type.Literal('xhkg'),
    Type.Literal('xlon'),
    Type.Literal('xsau'),
  ],
  { ref: 'stock_v3_historical_feed' },
)

export type StockV3HistoricalFeed = Static<typeof StockV3HistoricalFeedSchema>

export const StockV3LatestBarsRespSchema = Type.Object(
  {
    bars: Type.Record(Type.String(), StockV3BarSchema, {
      description: 'The latest minute bars keyed by symbol (`TICKER:MIC`).',
    }),
  },
  { ref: 'stock_v3_latest_bars_resp' },
)

export type StockV3LatestBarsResp = Static<typeof StockV3LatestBarsRespSchema>

export const StockV3LatestFeedSchema = Type.Union(
  [
    Type.Literal('euroctp'),
    Type.Literal('xetr'),
    Type.Literal('xhkg'),
    Type.Literal('xlon'),
    Type.Literal('xsau'),
  ],
  { ref: 'stock_v3_latest_feed' },
)

export type StockV3LatestFeed = Static<typeof StockV3LatestFeedSchema>

export const StockV3QuoteSchema = Type.Object(
  {
    ap: Type.String({ description: 'Best ask price, in the native quotation currency.' }),
    as: Type.String({ description: 'Number of shares available at the best ask price.' }),
    bp: Type.String({ description: 'Best bid price, in the native quotation currency.' }),
    bs: Type.String({ description: 'Number of shares available at the best bid price.' }),
    t: TimestampSchema,
  },
  {
    ref: 'stock_v3_quote',
    description: 'The best bid and offer (BBO) for the symbol.\n',
    examples: [
      { ap: '57.84', as: '260', bp: '57.82', bs: '520', t: '2026-09-24T13:30:00.041325568Z' },
    ],
  },
)

export type StockV3Quote = Static<typeof StockV3QuoteSchema>

export const StockV3LatestQuotesRespSchema = Type.Object(
  {
    quotes: Type.Record(Type.String(), StockV3QuoteSchema, {
      description: 'The latest quotes keyed by symbol (`TICKER:MIC`).',
    }),
  },
  { ref: 'stock_v3_latest_quotes_resp' },
)

export type StockV3LatestQuotesResp = Static<typeof StockV3LatestQuotesRespSchema>

export const StockV3TradeSchema = Type.Object(
  {
    i: Type.Optional(
      Type.String({ description: 'Trade ID. Omitted when the venue does not publish one.' }),
    ),
    m: Type.String({
      description:
        'MIC of the execution venue that published the print. It can differ from the listing MIC in the symbol.',
    }),
    p: Type.String({ description: 'Trade price, in the native quotation currency.' }),
    s: Type.String({ description: 'Number of shares traded.' }),
    t: TimestampSchema,
  },
  {
    ref: 'stock_v3_trade',
    description:
      'A trade print published by an execution venue.\nTrades may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
    examples: [
      { i: '1', m: 'XETR', p: '57.84', s: '120', t: '2026-09-24T13:30:00.086175744Z' },
      { m: 'CEUX', p: '57.84', s: '45', t: '2026-09-24T13:30:01.244839680Z' },
    ],
  },
)

export type StockV3Trade = Static<typeof StockV3TradeSchema>

export const StockV3LatestTradesRespSchema = Type.Object(
  {
    trades: Type.Record(Type.String(), StockV3TradeSchema, {
      description: 'The latest trades keyed by symbol (`TICKER:MIC`).',
    }),
  },
  { ref: 'stock_v3_latest_trades_resp' },
)

export type StockV3LatestTradesResp = Static<typeof StockV3LatestTradesRespSchema>

export const StockV3QuotesRespSchema = Type.Object(
  {
    next_page_token: NextPageTokenSchema,
    quotes: Type.Record(Type.String(), Type.Array(StockV3QuoteSchema), {
      description: 'Quotes keyed by symbol (`TICKER:MIC`).',
    }),
  },
  { ref: 'stock_v3_quotes_resp' },
)

export type StockV3QuotesResp = Static<typeof StockV3QuotesRespSchema>

export const StockV3SnapshotSchema = Type.Object(
  {
    daily_bar: Type.Optional(StockV3BarSchema),
    latest_quote: Type.Optional(StockV3QuoteSchema),
    latest_trade: Type.Optional(StockV3TradeSchema),
    minute_bar: Type.Optional(StockV3BarSchema),
    prev_daily_bar: Type.Optional(StockV3BarSchema),
  },
  {
    ref: 'stock_v3_snapshot',
    description:
      'The latest trade, latest quote, minute bar, current daily bar, and previous daily bar for one symbol.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nTrades and bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  },
)

export type StockV3Snapshot = Static<typeof StockV3SnapshotSchema>

export const StockV3SnapshotsRespSchema = Type.Object(
  {
    snapshots: Type.Record(Type.String(), StockV3SnapshotSchema, {
      description: 'Snapshots keyed by symbol (`TICKER:MIC`).',
    }),
  },
  { ref: 'stock_v3_snapshots_resp' },
)

export type StockV3SnapshotsResp = Static<typeof StockV3SnapshotsRespSchema>

export const StockV3TradesRespSchema = Type.Object(
  {
    next_page_token: NextPageTokenSchema,
    trades: Type.Record(Type.String(), Type.Array(StockV3TradeSchema), {
      description: 'Trades keyed by symbol (`TICKER:MIC`).',
    }),
  },
  { ref: 'stock_v3_trades_resp' },
)

export type StockV3TradesResp = Static<typeof StockV3TradesRespSchema>

export const CasCusipsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CasDataQualityParamsSchema = resolver(toStandardSchemaV1(DataQualitySchema))
export const CasEndParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const CasEventsLastEventIdParamsSchema = resolver(toStandardSchemaV1(EventIdSchema))
export const CasEventsRegionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('us'), Type.Literal('non_us')], {
        default: 'all',
      }),
    ),
  ),
)
export const CasEventsSinceParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const CasEventsSinceIdParamsSchema = resolver(toStandardSchemaV1(EventIdSchema))
export const CasEventsTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(CorporateActionEventTypeSchema)),
)
export const CasEventsUntilParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const CasEventsUntilIdParamsSchema = resolver(toStandardSchemaV1(EventIdSchema))
export const CasIdsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CasLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const CasRegionParamsSchema = resolver(toStandardSchemaV1(RegionSchema))
export const CasStartParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const CasSymbolsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CasTypesParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CryptoHistoricalLocParamsSchema = resolver(
  toStandardSchemaV1(CryptoHistoricalLocSchema),
)
export const CryptoLatestLocParamsSchema = resolver(toStandardSchemaV1(CryptoLatestLocSchema))
export const CryptoSymbolsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EndParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const EndUserIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const IsinsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 10000,
          () => 'must be <= 10000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const MostActivesByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('volume'), Type.Literal('trades')], { default: 'volume' }),
    ),
  ),
)
export const MostActivesTopParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const MoversMarketTypeParamsSchema = resolver(toStandardSchemaV1(MarketTypeSchema))
export const MoversTopParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 50,
          () => 'must be <= 50',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const NewsSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' })),
  ),
)
export const OptionFeedParamsSchema = resolver(toStandardSchemaV1(OptionFeedSchema))
export const OptionSnapshotLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OptionSymbolsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionUnderlyingSymbolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionUpdatedSinceParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const PageTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SortParamsSchema = resolver(
  toStandardSchemaV1(Type.Intersect([SortSchema, Type.String()])),
)
export const StartParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date-time' })))
export const StockAdjustmentParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Array(StockAdjustmentSchema, { minItems: 1, default: ['raw'] })),
  ),
)
export const StockAsofParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StockAuctionFeedParamsSchema = resolver(toStandardSchemaV1(StockAuctionFeedSchema))
export const StockCurrencyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StockHistoricalFeedParamsSchema = resolver(
  toStandardSchemaV1(StockHistoricalFeedSchema),
)
export const StockLatestFeedParamsSchema = resolver(toStandardSchemaV1(StockLatestFeedSchema))
export const StockSymbolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StockSymbolsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StockV3EndParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
  ),
)
export const StockV3HistoricalFeedParamsSchema = resolver(
  toStandardSchemaV1(StockV3HistoricalFeedSchema),
)
export const StockV3LatestFeedParamsSchema = resolver(toStandardSchemaV1(StockV3LatestFeedSchema))
export const StockV3PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 10000,
          () => 'must be <= 10000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const StockV3SortParamsSchema = resolver(
  toStandardSchemaV1(Type.Intersect([SortSchema, Type.String()])),
)
export const StockV3StartParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.String({ format: 'date-time' }), Type.String({ format: 'date' })]),
  ),
)
export const StockV3SymbolsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SymbolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimeframeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TradeSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)

export const RatelimitLimitHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RatelimitRemainingHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const RatelimitResetHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))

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
