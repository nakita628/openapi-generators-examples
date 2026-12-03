import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CaIdSchema = type('string.uuid').describe(
  'The internal Alpaca identifier of the corporate action.',
)

export type CaId = typeof CaIdSchema.infer

export const ProcessDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The date when the corporate action is processed by Alpaca.')

export type ProcessDate = typeof ProcessDateSchema.infer

export const CaEventBaseSchema = type({ id: CaIdSchema, process_date: ProcessDateSchema }).describe(
  'Common fields present on every `ca` payload regardless of `event_type`.\nNot meant to be referenced directly by clients -- it exists so each\nper-type payload schema (`ca_event_cash_dividend`, `ca_event_forward_split`,\n...) can `allOf`-compose it instead of restating `id` and `process_date`.\nThis makes the "always present" invariant structural (guaranteed by the\nschema) rather than emergent from repetition, and matches the "Common `ca`\nfields" section of the event-streaming Corporate Actions SSE design doc.\n',
)

export type CaEventBase = typeof CaEventBaseSchema.infer

export const CurrencySchema = type('string').describe(
  'The ISO 4217 currency code associated with the corporate action.\nEmpty value can mean USD, non-applicable (e.g. for name changes) or unknown\n(can change later to a valid currency).\n',
)

export type Currency = typeof CurrencySchema.infer

export const ExDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The ex-date marks the cutoff point for shareholders to be credited.')

export type ExDate = typeof ExDateSchema.infer

export const IsinSchema = type('string').describe(
  'International Securities Identification Number (ISIN) as defined by ISO 6166.\nMay be empty for US corporate actions.\n',
)

export type Isin = typeof IsinSchema.infer

export const PayableDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The date when the corporate action benefit is paid or distributed.')

export type PayableDate = typeof PayableDateSchema.infer

export const RecordDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The date shareholders must own shares to receive the benefit.')

export type RecordDate = typeof RecordDateSchema.infer

export const CaEventCapitalGainsDistributionSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      cusip: type('string').describe('CUSIP of the security.'),
      ex_date: ExDateSchema,
      'isin?': IsinSchema,
      'long_term_rate?': type('string').describe(
        'Long-term capital-gains payment per share, as a decimal string.',
      ),
      'payable_date?': PayableDateSchema,
      'record_date?': RecordDateSchema,
      'short_term_rate?': type('string').describe(
        'Short-term capital-gains payment per share, as a decimal string.',
      ),
      symbol: type('string').describe('Ticker paying the distribution.'),
    }),
  )
  .describe(
    'Capital-gains distribution payload delivered when\n`event_type == capital_gains_distribution_corporateaction_event`. Every\ndecimal field is emitted as a JSON string to preserve precision on the\nwire. At least one of `long_term_rate` / `short_term_rate` is present;\ncombined distributions carry both.\n',
  )

export type CaEventCapitalGainsDistribution = typeof CaEventCapitalGainsDistributionSchema.infer

export const CaEventCashDividendSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      cusip: type('string').describe('CUSIP of the security.'),
      'due_bill_off_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('End of the due-bill period.'),
      'due_bill_on_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Start of the due-bill period.'),
      ex_date: ExDateSchema,
      foreign: type('boolean').describe('`true` if the issuer is not US-based.'),
      'isin?': IsinSchema,
      'payable_date?': PayableDateSchema,
      rate: type('string').describe('Cash paid per share, as a decimal string.'),
      'record_date?': RecordDateSchema,
      special: type('boolean').describe(
        "`true` if this is a one-off dividend outside the issuer's regular\ndistribution schedule.\n",
      ),
      'sub_type?': type("'interest' | 'return_of_capital'").describe(
        'Optional sub-classification of the dividend.',
      ),
      symbol: type('string').describe('Ticker paying the dividend.'),
    }),
  )
  .describe(
    'Cash dividend payload delivered when\n`event_type == cash_dividend_corporateaction_event`. Corresponds to\n`cash_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventCashDividend = typeof CaEventCashDividendSchema.infer

export const EffectiveDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The effective date marks the cutoff point for shareholders to be credited.')

export type EffectiveDate = typeof EffectiveDateSchema.infer

export const CaEventCashMergerSchema = type(CaEventBaseSchema)
  .and(
    type({
      acquiree_cusip: type('string').describe('CUSIP of the company being bought.'),
      'acquiree_isin?': IsinSchema,
      acquiree_symbol: type('string').describe(
        'Ticker being bought (will disappear after the merger).',
      ),
      'acquirer_cusip?': type('string').describe("Buyer's CUSIP."),
      'acquirer_isin?': IsinSchema,
      'acquirer_symbol?': type('string').describe("Buyer's ticker (the surviving company)."),
      'currency?': CurrencySchema,
      effective_date: EffectiveDateSchema,
      'payable_date?': PayableDateSchema,
      rate: type('string').describe(
        'Cash paid per share of the acquired company, as a decimal string.',
      ),
    }),
  )
  .describe(
    'Cash merger payload delivered when\n`event_type == cash_merger_corporateaction_event`. Corresponds to\n`cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventCashMerger = typeof CaEventCashMergerSchema.infer

export const CaEventEquityPartialCallSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      'cusip?': type('string').describe('CUSIP of the security.'),
      'dividend_rate?': type('string').describe(
        'Dividend rate associated with the called shares, as a decimal string.',
      ),
      'isin?': IsinSchema,
      'lottery_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('When the lottery drawing happens.'),
      'lottery_type?': type("'original' | 'supplemental'").describe(
        'How called shares were allocated among holders.',
      ),
      'payable_date?': PayableDateSchema,
      'price?': type('string').describe('Price paid per called share, as a decimal string.'),
      'record_date?': RecordDateSchema,
      'results_publication_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('When the lottery results are published.'),
      symbol: type('string').describe('Ticker being partially called.'),
    }),
  )
  .describe(
    'Partial redemption of an equity issue where the issuer calls back only a\nfraction of outstanding shares -- typically allocated to holders via a\nlottery. Delivered when\n`event_type == equity_partial_call_corporateaction_event`. Corresponds to\n`partial_calls` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventEquityPartialCall = typeof CaEventEquityPartialCallSchema.infer

export const DueBillRedemptionDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('The date when due bill obligations are redeemed.')

export type DueBillRedemptionDate = typeof DueBillRedemptionDateSchema.infer

export const CaEventForwardSplitSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      cusip: type('string').describe('CUSIP of the security.'),
      'due_bill_redemption_date?': DueBillRedemptionDateSchema,
      ex_date: ExDateSchema,
      'isin?': IsinSchema,
      new_rate: type('string').describe('Shares after the split, as a decimal string.'),
      old_rate: type('string').describe('Shares before the split, as a decimal string.'),
      'payable_date?': PayableDateSchema,
      'record_date?': RecordDateSchema,
      symbol: type('string').describe('Ticker being split.'),
    }),
  )
  .describe(
    'Forward stock split payload delivered when\n`event_type == forward_split_corporateaction_event`. Corresponds to\n`forward_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventForwardSplit = typeof CaEventForwardSplitSchema.infer

export const CaEventNameChangeSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      new_cusip: type('string').describe('CUSIP after the change.'),
      'new_isin?': IsinSchema,
      new_symbol: type('string').describe('Ticker after the change.'),
      old_cusip: type('string').describe('CUSIP before the change.'),
      'old_isin?': IsinSchema,
      old_symbol: type('string').describe('Ticker before the change.'),
    }),
  )
  .describe(
    'Name/ticker change payload delivered when\n`event_type == name_change_corporateaction_event`. Corresponds to\n`name_changes` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  )

export type CaEventNameChange = typeof CaEventNameChangeSchema.infer

export const CaEventRedemptionSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      cusip: type('string').describe('CUSIP of the security.'),
      'isin?': IsinSchema,
      'payable_date?': PayableDateSchema,
      rate: type('string').describe('Cash paid per share, as a decimal string.'),
      symbol: type('string').describe('Ticker being redeemed.'),
    }),
  )
  .describe(
    'Full redemption payload delivered when\n`event_type == redemption_corporateaction_event`. Corresponds to\n`redemptions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventRedemption = typeof CaEventRedemptionSchema.infer

export const CaEventReorganizationStockMovementSchema = type({
  cusip: type('string').describe('Replacement CUSIP.'),
  'isin?': IsinSchema,
  new_rate: type('string').describe(
    'Replacement shares delivered per `source_rate`, as a decimal string.',
  ),
  source_rate: type('string').describe(
    'Source shares required for each `new_rate`, as a decimal string.',
  ),
  symbol: type('string').describe('Replacement ticker.'),
  '+': 'reject',
}).describe(
  'A single replacement-security leg of a\n[`ca_event_reorganization`](#/components/schemas/ca_event_reorganization)\npayload. All decimal fields are emitted as JSON strings to preserve\nprecision on the wire.\n',
)

export type CaEventReorganizationStockMovement =
  typeof CaEventReorganizationStockMovementSchema.infer

export const CaEventReorganizationSchema = type(CaEventBaseSchema)
  .and(
    type({
      'cash_rate?': type('string').describe('Cash paid per source share, as a decimal string.'),
      'currency?': CurrencySchema,
      cusip: type('string').describe('CUSIP of the original security.'),
      effective_date: EffectiveDateSchema,
      'isin?': IsinSchema,
      'payable_date?': PayableDateSchema,
      'stock_movements?': type(CaEventReorganizationStockMovementSchema)
        .array()
        .describe('One entry per replacement security delivered to holders.'),
      symbol: type('string').describe('Ticker undergoing the reorganization.'),
    }),
  )
  .describe(
    'General-purpose corporate restructuring (e.g. Chapter 11 emergence) where\nexisting holders receive a mix of cash and/or one or more replacement\nsecurities. Each entry in `stock_movements` describes a separate\nshare-class distribution. Delivered when\n`event_type == reorganization_corporateaction_event`. Corresponds to\n`reorganizations` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventReorganization = typeof CaEventReorganizationSchema.infer

export const CaEventReverseSplitSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      ex_date: ExDateSchema,
      new_cusip: type('string').describe('CUSIP after the split.'),
      'new_isin?': IsinSchema,
      new_rate: type('string').describe('Shares after the split, as a decimal string.'),
      'new_symbol?': type('string').describe(
        'Ticker after the split when the issuer also changes symbol (e.g. with\na "D" suffix). Omitted when the ticker doesn\'t change.\n',
      ),
      old_cusip: type('string').describe('CUSIP before the split.'),
      'old_isin?': IsinSchema,
      old_rate: type('string').describe('Shares before the split, as a decimal string.'),
      'payable_date?': PayableDateSchema,
      'record_date?': RecordDateSchema,
      symbol: type('string').describe('Ticker being split.'),
    }),
  )
  .describe(
    'Reverse stock split payload delivered when\n`event_type == reverse_split_corporateaction_event`. Corresponds to\n`reverse_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventReverseSplit = typeof CaEventReverseSplitSchema.infer

export const ExpirationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)

export type ExpirationDate = typeof ExpirationDateSchema.infer

export const CaEventRightsDistributionSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      ex_date: ExDateSchema,
      'expiration_date?': ExpirationDateSchema,
      new_cusip: type('string').describe('CUSIP of the new right.'),
      'new_isin?': IsinSchema,
      new_symbol: type('string').describe('Ticker of the new right/warrant.'),
      payable_date: PayableDateSchema,
      rate: type('string').describe('Rights given per share you own, as a decimal string.'),
      'record_date?': RecordDateSchema,
      source_cusip: type('string').describe('CUSIP of the underlying ticker.'),
      'source_isin?': IsinSchema,
      source_symbol: type('string').describe('Ticker whose holders receive the rights.'),
    }),
  )
  .describe(
    'Rights distribution payload delivered when\n`event_type == rights_distribution_corporateaction_event`. Corresponds to\n`rights_distributions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventRightsDistribution = typeof CaEventRightsDistributionSchema.infer

export const CaEventSpinOffSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      'due_bill_redemption_date?': DueBillRedemptionDateSchema,
      ex_date: ExDateSchema,
      new_cusip: type('string').describe('CUSIP of the new spin-off company.'),
      'new_isin?': IsinSchema,
      new_rate: type('string').describe(
        'New-company shares distributed per `source_rate` parent shares, as a decimal string.',
      ),
      new_symbol: type('string').describe('Ticker of the new spin-off company.'),
      'payable_date?': PayableDateSchema,
      'record_date?': RecordDateSchema,
      source_cusip: type('string').describe('Parent CUSIP.'),
      'source_isin?': IsinSchema,
      source_rate: type('string').describe(
        'Parent shares required per ratio unit, as a decimal string.',
      ),
      source_symbol: type('string').describe("Parent company's ticker."),
    }),
  )
  .describe(
    'Spin-off payload delivered when\n`event_type == spin_off_corporateaction_event`. Corresponds to\n`spin_offs` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventSpinOff = typeof CaEventSpinOffSchema.infer

export const CaEventStockAndCashMergerSchema = type(CaEventBaseSchema)
  .and(
    type({
      acquiree_cusip: type('string').describe('CUSIP of the company being bought.'),
      'acquiree_isin?': IsinSchema,
      acquiree_rate: type('string').describe('Bought-side ratio, as a decimal string.'),
      acquiree_symbol: type('string').describe('Ticker being bought (will disappear).'),
      acquirer_cusip: type('string').describe("Buyer's CUSIP."),
      'acquirer_isin?': IsinSchema,
      acquirer_rate: type('string').describe(
        'Buyer shares given per unit ratio, as a decimal string.',
      ),
      acquirer_symbol: type('string').describe("Buyer's ticker (the surviving company)."),
      cash_rate: type('string').describe(
        'Extra cash paid per share of the acquired company, as a decimal string.',
      ),
      'currency?': CurrencySchema,
      effective_date: EffectiveDateSchema,
      'payable_date?': PayableDateSchema,
    }),
  )
  .describe(
    'Merger paying a mix of stock and cash. Delivered when\n`event_type == stock_and_cash_merger_corporateaction_event`. Corresponds\nto `stock_and_cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventStockAndCashMerger = typeof CaEventStockAndCashMergerSchema.infer

export const CaEventStockDividendSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      cusip: type('string').describe('CUSIP of the security.'),
      ex_date: ExDateSchema,
      'isin?': IsinSchema,
      'payable_date?': PayableDateSchema,
      rate: type('string').describe('Extra shares received per share held, as a decimal string.'),
      'record_date?': RecordDateSchema,
      symbol: type('string').describe('Ticker paying the stock dividend.'),
    }),
  )
  .describe(
    'Stock dividend payload delivered when\n`event_type == stock_dividend_corporateaction_event`. Corresponds to\n`stock_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventStockDividend = typeof CaEventStockDividendSchema.infer

export const CaEventStockMergerSchema = type(CaEventBaseSchema)
  .and(
    type({
      acquiree_cusip: type('string').describe('CUSIP of the company being bought.'),
      'acquiree_isin?': IsinSchema,
      acquiree_rate: type('string').describe('Bought-side ratio, as a decimal string.'),
      acquiree_symbol: type('string').describe('Ticker being bought (will disappear).'),
      acquirer_cusip: type('string').describe("Buyer's CUSIP."),
      'acquirer_isin?': IsinSchema,
      acquirer_rate: type('string').describe('Buyer-side ratio, as a decimal string.'),
      acquirer_symbol: type('string').describe("Buyer's ticker (the surviving company)."),
      'currency?': CurrencySchema,
      effective_date: EffectiveDateSchema,
      'payable_date?': PayableDateSchema,
    }),
  )
  .describe(
    'All-stock merger payload delivered when\n`event_type == stock_merger_corporateaction_event`. Corresponds to\n`stock_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventStockMerger = typeof CaEventStockMergerSchema.infer

export const CaEventUnitSplitSchema = type(CaEventBaseSchema)
  .and(
    type({
      alternate_cusip: type('string').describe('CUSIP of the secondary leg.'),
      'alternate_isin?': IsinSchema,
      alternate_rate: type('string').describe(
        'Secondary-leg shares delivered per unit, as a decimal string.',
      ),
      alternate_symbol: type('string').describe('Ticker of the secondary leg (usually a warrant).'),
      'currency?': CurrencySchema,
      effective_date: EffectiveDateSchema,
      new_cusip: type('string').describe('CUSIP of the primary leg.'),
      'new_isin?': IsinSchema,
      new_rate: type('string').describe(
        'Primary-leg shares delivered per unit, as a decimal string.',
      ),
      new_symbol: type('string').describe('Ticker of the primary leg (usually the common share).'),
      old_cusip: type('string').describe('CUSIP of the unit.'),
      'old_isin?': IsinSchema,
      old_rate: type('string').describe('Units per ratio unit, as a decimal string.'),
      old_symbol: type('string').describe('Ticker of the unit being split.'),
      'payable_date?': PayableDateSchema,
    }),
  )
  .describe(
    'Unit split payload delivered when\n`event_type == unit_split_corporateaction_event`. Corresponds to\n`unit_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  )

export type CaEventUnitSplit = typeof CaEventUnitSplitSchema.infer

export const CaEventWorthlessRemovalSchema = type(CaEventBaseSchema)
  .and(
    type({
      'currency?': CurrencySchema,
      cusip: type('string').describe('CUSIP of the security.'),
      'isin?': IsinSchema,
      symbol: type('string').describe('Ticker being removed.'),
    }),
  )
  .describe(
    'Worthless removal payload delivered when\n`event_type == worthless_removal_corporateaction_event`. Corresponds to\n`worthless_removals` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  )

export type CaEventWorthlessRemoval = typeof CaEventWorthlessRemovalSchema.infer

export const CapitalGainsDistributionSchema = type({
  'currency?': CurrencySchema,
  cusip: 'string',
  ex_date: ExDateSchema,
  id: CaIdSchema,
  'isin?': IsinSchema,
  'long_term_rate?': type('number').describe('Long-term capital-gain payment per share.'),
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
  'record_date?': RecordDateSchema,
  'short_term_rate?': type('number').describe('Short-term capital-gain payment per share.'),
  symbol: 'string',
}).describe(
  'Capital gains distribution paid by a fund. A single event may carry a long-term\nleg (`long_term_rate`), a short-term leg (`short_term_rate`), or both when\ncombined. At least one of the two rates is always present.\n',
)

export type CapitalGainsDistribution = typeof CapitalGainsDistributionSchema.infer

export const CashDividendSchema = type({
  'currency?': CurrencySchema,
  cusip: 'string',
  'due_bill_off_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'due_bill_on_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  ex_date: ExDateSchema,
  foreign: 'boolean',
  id: CaIdSchema,
  'isin?': IsinSchema,
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
  rate: 'number',
  'record_date?': RecordDateSchema,
  special: 'boolean',
  'sub_type?': type("'interest' | 'return_of_capital'").describe('Sub-type of the cash dividend.'),
  symbol: 'string',
}).describe('Cash dividend.')

export type CashDividend = typeof CashDividendSchema.infer

export const CashMergerSchema = type({
  acquiree_cusip: 'string',
  'acquiree_isin?': IsinSchema,
  acquiree_symbol: 'string',
  'acquirer_cusip?': 'string',
  'acquirer_isin?': IsinSchema,
  'acquirer_symbol?': 'string',
  'currency?': CurrencySchema,
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
  rate: 'number',
}).describe('Cash merger.')

export type CashMerger = typeof CashMergerSchema.infer

export const CorporateActionEventActionSchema = type("'insert' | 'update' | 'delete'").describe(
  'Kind of mutation that produced this event on the upstream corporate actions\nstore:\n\n- `insert`: a new corporate action was created.\n- `update`: an existing corporate action was modified (e.g. a date or rate\n  correction). `ca.id` matches the original event.\n- `delete`: a previously published corporate action was removed. `ca.id`\n  matches the original event; subsequent events for the same id (if any)\n  will be new inserts.\n',
)

export type CorporateActionEventAction = typeof CorporateActionEventActionSchema.infer

export const EventIdSchema = type(/^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/)
  .and(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/)
  .describe(
    'Lexically sortable, monotonically increasing 26-character\n[ULID](https://github.com/ulid/spec) (Crockford Base32, uppercase) that\nidentifies a single SSE emission. Unique per message -- an `update` or\n`delete` for the same underlying corporate action carries a fresh\n`event_id`. Because ULIDs sort in emission order, they can be used as\nresume cursors via `since_id`, `until_id`, or the standard `Last-Event-Id`\nreconnect header.\n',
  )

export type EventId = typeof EventIdSchema.infer

export const CorporateActionEventRegionSchema = type("'us' | 'non_us'").describe(
  'Envelope-level classification derived from `metadata.global` on the upstream\ncorporate-action record. This is the only field the SSE `region` filter\ninspects on each event.\n\n- `us`: US-listed / US-regulated corporate action.\n- `non_us`: everything else.\n',
)

export type CorporateActionEventRegion = typeof CorporateActionEventRegionSchema.infer

export const CorporateActionEventBaseSchema = type({
  action: CorporateActionEventActionSchema,
  at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('RFC-3339 timestamp when the streaming service emitted this event.'),
  event_id: EventIdSchema,
  region: CorporateActionEventRegionSchema,
}).describe(
  "Common envelope fields shared by every variant of\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\nThis schema is not meant to be used directly by clients -- it exists so each\nper-`event_type` `oneOf` branch can `allOf`-compose the envelope basics\n(`event_id`, `at`, `action`, `region`) alongside its narrowed `event_type` /\n`ca` pair. Keeping these in one place is what makes the envelope's\n`discriminator` play nicely with strict OpenAPI validators.\n",
)

export type CorporateActionEventBase = typeof CorporateActionEventBaseSchema.infer

export const CorporateActionEventCapitalGainsDistributionSchema = type(
  CorporateActionEventBaseSchema,
)
  .and(
    type({
      ca: CaEventCapitalGainsDistributionSchema,
      event_type: "'capital_gains_distribution_corporateaction_event'",
    }),
  )
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\ncapital_gains_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventCapitalGainsDistribution =
  typeof CorporateActionEventCapitalGainsDistributionSchema.infer

export const CorporateActionEventCashDividendSchema = type(CorporateActionEventBaseSchema)
  .and(type({ ca: CaEventCashDividendSchema, event_type: "'cash_dividend_corporateaction_event'" }))
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\ncash_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventCashDividend = typeof CorporateActionEventCashDividendSchema.infer

export const CorporateActionEventCashMergerSchema = type(CorporateActionEventBaseSchema)
  .and(type({ ca: CaEventCashMergerSchema, event_type: "'cash_merger_corporateaction_event'" }))
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\ncash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventCashMerger = typeof CorporateActionEventCashMergerSchema.infer

export const CorporateActionEventEquityPartialCallSchema = type(CorporateActionEventBaseSchema)
  .and(
    type({
      ca: CaEventEquityPartialCallSchema,
      event_type: "'equity_partial_call_corporateaction_event'",
    }),
  )
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nequity_partial_call_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventEquityPartialCall =
  typeof CorporateActionEventEquityPartialCallSchema.infer

export const CorporateActionEventForwardSplitSchema = type(CorporateActionEventBaseSchema)
  .and(type({ ca: CaEventForwardSplitSchema, event_type: "'forward_split_corporateaction_event'" }))
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nforward_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventForwardSplit = typeof CorporateActionEventForwardSplitSchema.infer

export const CorporateActionEventNameChangeSchema = type(CorporateActionEventBaseSchema)
  .and(type({ ca: CaEventNameChangeSchema, event_type: "'name_change_corporateaction_event'" }))
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nname_change_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventNameChange = typeof CorporateActionEventNameChangeSchema.infer

export const CorporateActionEventRedemptionSchema = type(CorporateActionEventBaseSchema)
  .and(type({ ca: CaEventRedemptionSchema, event_type: "'redemption_corporateaction_event'" }))
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nredemption_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventRedemption = typeof CorporateActionEventRedemptionSchema.infer

export const CorporateActionEventReorganizationSchema = type(CorporateActionEventBaseSchema)
  .and(
    type({ ca: CaEventReorganizationSchema, event_type: "'reorganization_corporateaction_event'" }),
  )
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nreorganization_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventReorganization =
  typeof CorporateActionEventReorganizationSchema.infer

export const CorporateActionEventReverseSplitSchema = type(CorporateActionEventBaseSchema)
  .and(type({ ca: CaEventReverseSplitSchema, event_type: "'reverse_split_corporateaction_event'" }))
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nreverse_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventReverseSplit = typeof CorporateActionEventReverseSplitSchema.infer

export const CorporateActionEventRightsDistributionSchema = type(CorporateActionEventBaseSchema)
  .and(
    type({
      ca: CaEventRightsDistributionSchema,
      event_type: "'rights_distribution_corporateaction_event'",
    }),
  )
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nrights_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventRightsDistribution =
  typeof CorporateActionEventRightsDistributionSchema.infer

export const CorporateActionEventSpinOffSchema = type(CorporateActionEventBaseSchema)
  .and(type({ ca: CaEventSpinOffSchema, event_type: "'spin_off_corporateaction_event'" }))
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nspin_off_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventSpinOff = typeof CorporateActionEventSpinOffSchema.infer

export const CorporateActionEventStockAndCashMergerSchema = type(CorporateActionEventBaseSchema)
  .and(
    type({
      ca: CaEventStockAndCashMergerSchema,
      event_type: "'stock_and_cash_merger_corporateaction_event'",
    }),
  )
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nstock_and_cash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventStockAndCashMerger =
  typeof CorporateActionEventStockAndCashMergerSchema.infer

export const CorporateActionEventStockDividendSchema = type(CorporateActionEventBaseSchema)
  .and(
    type({ ca: CaEventStockDividendSchema, event_type: "'stock_dividend_corporateaction_event'" }),
  )
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nstock_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventStockDividend = typeof CorporateActionEventStockDividendSchema.infer

export const CorporateActionEventStockMergerSchema = type(CorporateActionEventBaseSchema)
  .and(type({ ca: CaEventStockMergerSchema, event_type: "'stock_merger_corporateaction_event'" }))
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nstock_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventStockMerger = typeof CorporateActionEventStockMergerSchema.infer

export const CorporateActionEventUnitSplitSchema = type(CorporateActionEventBaseSchema)
  .and(type({ ca: CaEventUnitSplitSchema, event_type: "'unit_split_corporateaction_event'" }))
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nunit_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventUnitSplit = typeof CorporateActionEventUnitSplitSchema.infer

export const CorporateActionEventWorthlessRemovalSchema = type(CorporateActionEventBaseSchema)
  .and(
    type({
      ca: CaEventWorthlessRemovalSchema,
      event_type: "'worthless_removal_corporateaction_event'",
    }),
  )
  .describe(
    '`corporate_action_event` envelope specialized to `event_type ==\nworthless_removal_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  )

export type CorporateActionEventWorthlessRemoval =
  typeof CorporateActionEventWorthlessRemovalSchema.infer

export const CorporateActionEventSchema = type(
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
                              type(CorporateActionEventCapitalGainsDistributionSchema).and({
                                event_type: "'capital_gains_distribution_corporateaction_event'",
                              }),
                            ).or(
                              type(CorporateActionEventCashDividendSchema).and({
                                event_type: "'cash_dividend_corporateaction_event'",
                              }),
                            ),
                          ).or(
                            type(CorporateActionEventCashMergerSchema).and({
                              event_type: "'cash_merger_corporateaction_event'",
                            }),
                          ),
                        ).or(
                          type(CorporateActionEventEquityPartialCallSchema).and({
                            event_type: "'equity_partial_call_corporateaction_event'",
                          }),
                        ),
                      ).or(
                        type(CorporateActionEventForwardSplitSchema).and({
                          event_type: "'forward_split_corporateaction_event'",
                        }),
                      ),
                    ).or(
                      type(CorporateActionEventNameChangeSchema).and({
                        event_type: "'name_change_corporateaction_event'",
                      }),
                    ),
                  ).or(
                    type(CorporateActionEventRedemptionSchema).and({
                      event_type: "'redemption_corporateaction_event'",
                    }),
                  ),
                ).or(
                  type(CorporateActionEventReorganizationSchema).and({
                    event_type: "'reorganization_corporateaction_event'",
                  }),
                ),
              ).or(
                type(CorporateActionEventReverseSplitSchema).and({
                  event_type: "'reverse_split_corporateaction_event'",
                }),
              ),
            ).or(
              type(CorporateActionEventRightsDistributionSchema).and({
                event_type: "'rights_distribution_corporateaction_event'",
              }),
            ),
          ).or(
            type(CorporateActionEventSpinOffSchema).and({
              event_type: "'spin_off_corporateaction_event'",
            }),
          ),
        ).or(
          type(CorporateActionEventStockAndCashMergerSchema).and({
            event_type: "'stock_and_cash_merger_corporateaction_event'",
          }),
        ),
      ).or(
        type(CorporateActionEventStockDividendSchema).and({
          event_type: "'stock_dividend_corporateaction_event'",
        }),
      ),
    ).or(
      type(CorporateActionEventStockMergerSchema).and({
        event_type: "'stock_merger_corporateaction_event'",
      }),
    ),
  ).or(
    type(CorporateActionEventUnitSplitSchema).and({
      event_type: "'unit_split_corporateaction_event'",
    }),
  ),
)
  .or(
    type(CorporateActionEventWorthlessRemovalSchema).and({
      event_type: "'worthless_removal_corporateaction_event'",
    }),
  )
  .describe(
    'A single corporate-action mutation delivered over the\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n\nEvery event uses the same envelope. The `event_type` field selects which of\nthe 15 per-type schemas populates `ca`; see\n[`corporate_action_event_type`](#/components/schemas/corporate_action_event_type)\nfor the full mapping and follow the link on each row to the per-type `ca`\npayload schema.\n\nOptional fields (including `currency` and, on most CA types, `isin`) are\nomitted from the JSON when empty; `null` is never emitted.\n',
  )

export type CorporateActionEvent = typeof CorporateActionEventSchema.infer

export const CorporateActionEventTypeSchema = type(
  "'capital_gains_distribution_corporateaction_event' | 'cash_dividend_corporateaction_event' | 'cash_merger_corporateaction_event' | 'equity_partial_call_corporateaction_event' | 'forward_split_corporateaction_event' | 'name_change_corporateaction_event' | 'redemption_corporateaction_event' | 'reorganization_corporateaction_event' | 'reverse_split_corporateaction_event' | 'rights_distribution_corporateaction_event' | 'spin_off_corporateaction_event' | 'stock_and_cash_merger_corporateaction_event' | 'stock_dividend_corporateaction_event' | 'stock_merger_corporateaction_event' | 'unit_split_corporateaction_event' | 'worthless_removal_corporateaction_event'",
).describe(
  'Discriminator that determines the shape of the `ca` field on a\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\n\nEach value corresponds to a per-type payload schema:\n\n| `event_type` | `ca` schema |\n| --- | --- |\n| `capital_gains_distribution_corporateaction_event` | [`ca_event_capital_gains_distribution`](#/components/schemas/ca_event_capital_gains_distribution) |\n| `cash_dividend_corporateaction_event` | [`ca_event_cash_dividend`](#/components/schemas/ca_event_cash_dividend) |\n| `cash_merger_corporateaction_event` | [`ca_event_cash_merger`](#/components/schemas/ca_event_cash_merger) |\n| `equity_partial_call_corporateaction_event` | [`ca_event_equity_partial_call`](#/components/schemas/ca_event_equity_partial_call) |\n| `forward_split_corporateaction_event` | [`ca_event_forward_split`](#/components/schemas/ca_event_forward_split) |\n| `name_change_corporateaction_event` | [`ca_event_name_change`](#/components/schemas/ca_event_name_change) |\n| `redemption_corporateaction_event` | [`ca_event_redemption`](#/components/schemas/ca_event_redemption) |\n| `reorganization_corporateaction_event` | [`ca_event_reorganization`](#/components/schemas/ca_event_reorganization) |\n| `reverse_split_corporateaction_event` | [`ca_event_reverse_split`](#/components/schemas/ca_event_reverse_split) |\n| `rights_distribution_corporateaction_event` | [`ca_event_rights_distribution`](#/components/schemas/ca_event_rights_distribution) |\n| `spin_off_corporateaction_event` | [`ca_event_spin_off`](#/components/schemas/ca_event_spin_off) |\n| `stock_and_cash_merger_corporateaction_event` | [`ca_event_stock_and_cash_merger`](#/components/schemas/ca_event_stock_and_cash_merger) |\n| `stock_dividend_corporateaction_event` | [`ca_event_stock_dividend`](#/components/schemas/ca_event_stock_dividend) |\n| `stock_merger_corporateaction_event` | [`ca_event_stock_merger`](#/components/schemas/ca_event_stock_merger) |\n| `unit_split_corporateaction_event` | [`ca_event_unit_split`](#/components/schemas/ca_event_unit_split) |\n| `worthless_removal_corporateaction_event` | [`ca_event_worthless_removal`](#/components/schemas/ca_event_worthless_removal) |\n',
)

export type CorporateActionEventType = typeof CorporateActionEventTypeSchema.infer

export const ForwardSplitSchema = type({
  'currency?': CurrencySchema,
  cusip: 'string',
  'due_bill_redemption_date?': DueBillRedemptionDateSchema,
  ex_date: ExDateSchema,
  id: CaIdSchema,
  'isin?': IsinSchema,
  new_rate: 'number',
  old_rate: 'number',
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
  'record_date?': RecordDateSchema,
  symbol: 'string',
}).describe('Forward split.')

export type ForwardSplit = typeof ForwardSplitSchema.infer

export const NameChangeSchema = type({
  'currency?': CurrencySchema,
  id: CaIdSchema,
  new_cusip: 'string',
  'new_isin?': IsinSchema,
  new_symbol: 'string',
  old_cusip: 'string',
  'old_isin?': IsinSchema,
  old_symbol: 'string',
  process_date: ProcessDateSchema,
}).describe('Name change.')

export type NameChange = typeof NameChangeSchema.infer

export const PartialCallSchema = type({
  'currency?': CurrencySchema,
  'cusip?': 'string',
  'dividend_rate?': 'number',
  id: CaIdSchema,
  'isin?': IsinSchema,
  'lottery_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'lottery_type?': type("'original' | 'supplemental'").describe(
    'The type of lottery for the partial call.',
  ),
  'payable_date?': PayableDateSchema,
  'price?': 'number',
  process_date: ProcessDateSchema,
  'record_date?': RecordDateSchema,
  'results_publication_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  symbol: 'string',
}).describe('Partial call.')

export type PartialCall = typeof PartialCallSchema.infer

export const RedemptionSchema = type({
  'currency?': CurrencySchema,
  cusip: 'string',
  id: CaIdSchema,
  'isin?': IsinSchema,
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
  rate: 'number',
  symbol: 'string',
}).describe('Redemption.')

export type Redemption = typeof RedemptionSchema.infer

export const ReorganizationStockMovementSchema = type({
  cusip: 'string',
  'isin?': 'string',
  new_rate: 'number',
  source_rate: 'number',
  symbol: 'string',
}).describe('A stock allocation leg in a reorganization.')

export type ReorganizationStockMovement = typeof ReorganizationStockMovementSchema.infer

export const ReorganizationSchema = type({
  'cash_rate?': 'number',
  'currency?': CurrencySchema,
  cusip: 'string',
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  'isin?': 'string',
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
  'stock_movements?': type(ReorganizationStockMovementSchema).array(),
  symbol: 'string',
}).describe('Reorganization (cash and/or multiple stock allocations).')

export type Reorganization = typeof ReorganizationSchema.infer

export const ReverseSplitSchema = type({
  'currency?': CurrencySchema,
  ex_date: ExDateSchema,
  id: CaIdSchema,
  new_cusip: 'string',
  'new_isin?': IsinSchema,
  new_rate: 'number',
  'new_symbol?': type('string').describe(
    'The post-split ticker. Empty when the reverse split does not change the\nticker (the most common case); only populated when the issuer assigns a\ndifferent symbol after the split.\n',
  ),
  old_cusip: 'string',
  'old_isin?': IsinSchema,
  old_rate: 'number',
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
  'record_date?': RecordDateSchema,
  symbol: 'string',
}).describe('Reverse split.')

export type ReverseSplit = typeof ReverseSplitSchema.infer

export const RightsDistributionSchema = type({
  'currency?': CurrencySchema,
  ex_date: ExDateSchema,
  'expiration_date?': ExpirationDateSchema,
  id: CaIdSchema,
  new_cusip: 'string',
  'new_isin?': IsinSchema,
  new_symbol: 'string',
  payable_date: PayableDateSchema,
  process_date: ProcessDateSchema,
  rate: 'number',
  'record_date?': RecordDateSchema,
  source_cusip: 'string',
  'source_isin?': IsinSchema,
  source_symbol: 'string',
}).describe('Rights distribution.')

export type RightsDistribution = typeof RightsDistributionSchema.infer

export const SpinOffSchema = type({
  'currency?': CurrencySchema,
  'due_bill_redemption_date?': DueBillRedemptionDateSchema,
  ex_date: ExDateSchema,
  id: CaIdSchema,
  new_cusip: 'string',
  'new_isin?': IsinSchema,
  new_rate: 'number',
  new_symbol: 'string',
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
  'record_date?': RecordDateSchema,
  source_cusip: 'string',
  'source_isin?': IsinSchema,
  source_rate: 'number',
  source_symbol: 'string',
}).describe('Spin-off.')

export type SpinOff = typeof SpinOffSchema.infer

export const StockAndCashMergerSchema = type({
  acquiree_cusip: 'string',
  'acquiree_isin?': IsinSchema,
  acquiree_rate: 'number',
  acquiree_symbol: 'string',
  acquirer_cusip: 'string',
  'acquirer_isin?': IsinSchema,
  acquirer_rate: 'number',
  acquirer_symbol: 'string',
  cash_rate: 'number',
  'currency?': CurrencySchema,
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
}).describe('Stock and cash merger.')

export type StockAndCashMerger = typeof StockAndCashMergerSchema.infer

export const StockDividendSchema = type({
  'currency?': CurrencySchema,
  cusip: 'string',
  ex_date: ExDateSchema,
  id: CaIdSchema,
  'isin?': IsinSchema,
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
  rate: 'number',
  'record_date?': RecordDateSchema,
  symbol: 'string',
}).describe('Stock dividend.')

export type StockDividend = typeof StockDividendSchema.infer

export const StockMergerSchema = type({
  acquiree_cusip: 'string',
  'acquiree_isin?': IsinSchema,
  acquiree_rate: 'number',
  acquiree_symbol: 'string',
  acquirer_cusip: 'string',
  'acquirer_isin?': IsinSchema,
  acquirer_rate: 'number',
  acquirer_symbol: 'string',
  'currency?': CurrencySchema,
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
}).describe('Stock merger.')

export type StockMerger = typeof StockMergerSchema.infer

export const UnitSplitSchema = type({
  alternate_cusip: 'string',
  'alternate_isin?': IsinSchema,
  alternate_rate: 'number',
  alternate_symbol: 'string',
  'currency?': CurrencySchema,
  effective_date: EffectiveDateSchema,
  id: CaIdSchema,
  new_cusip: 'string',
  'new_isin?': IsinSchema,
  new_rate: 'number',
  new_symbol: 'string',
  old_cusip: 'string',
  'old_isin?': IsinSchema,
  old_rate: 'number',
  old_symbol: 'string',
  'payable_date?': PayableDateSchema,
  process_date: ProcessDateSchema,
}).describe('Unit split.')

export type UnitSplit = typeof UnitSplitSchema.infer

export const WorthlessRemovalSchema = type({
  'currency?': CurrencySchema,
  cusip: 'string',
  id: CaIdSchema,
  'isin?': IsinSchema,
  process_date: ProcessDateSchema,
  symbol: 'string',
}).describe('Worthless removal.')

export type WorthlessRemoval = typeof WorthlessRemovalSchema.infer

export const CorporateActionsSchema = type({
  'capital_gains_distributions?': type(CapitalGainsDistributionSchema).array(),
  'cash_dividends?': type(CashDividendSchema).array(),
  'cash_mergers?': type(CashMergerSchema).array(),
  'forward_splits?': type(ForwardSplitSchema).array(),
  'name_changes?': type(NameChangeSchema).array(),
  'partial_calls?': type(PartialCallSchema).array(),
  'redemptions?': type(RedemptionSchema).array(),
  'reorganizations?': type(ReorganizationSchema).array(),
  'reverse_splits?': type(ReverseSplitSchema).array(),
  'rights_distributions?': type(RightsDistributionSchema).array(),
  'spin_offs?': type(SpinOffSchema).array(),
  'stock_and_cash_mergers?': type(StockAndCashMergerSchema).array(),
  'stock_dividends?': type(StockDividendSchema).array(),
  'stock_mergers?': type(StockMergerSchema).array(),
  'unit_splits?': type(UnitSplitSchema).array(),
  'worthless_removals?': type(WorthlessRemovalSchema).array(),
})

export type CorporateActions = typeof CorporateActionsSchema.infer

export const NextPageTokenSchema = type('string | null').describe(
  'Pagination token for the next page.',
)

export type NextPageToken = typeof NextPageTokenSchema.infer

export const CorporateActionsRespSchema = type({
  corporate_actions: CorporateActionsSchema,
  next_page_token: NextPageTokenSchema,
})

export type CorporateActionsResp = typeof CorporateActionsRespSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Timestamp in RFC-3339 format with nanosecond precision.')

export type Timestamp = typeof TimestampSchema.infer

export const CryptoBarSchema = type({
  c: type('number').describe('Closing price.'),
  h: type('number').describe('High price.'),
  l: type('number').describe('Low price.'),
  n: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade count in the bar.'),
  o: type('number').describe('Opening price.'),
  t: TimestampSchema,
  v: type('number').describe('Bar volume.'),
  vw: type('number').describe('Volume weighted average price.'),
}).describe('OHLC aggregate of all the trades in a given interval.')

export type CryptoBar = typeof CryptoBarSchema.infer

export const CryptoBarsRespSchema = type({
  bars: type({ '[string]': type(CryptoBarSchema).array() }),
  next_page_token: NextPageTokenSchema,
})

export type CryptoBarsResp = typeof CryptoBarsRespSchema.infer

export const CryptoHistoricalLocSchema = type("'us' | 'us-1' | 'us-2' | 'eu-1' | 'bs-1'").describe(
  'Crypto location from where the historical market data is retrieved.',
)

export type CryptoHistoricalLoc = typeof CryptoHistoricalLocSchema.infer

export const CryptoLatestBarsRespSchema = type({ bars: type({ '[string]': CryptoBarSchema }) })

export type CryptoLatestBarsResp = typeof CryptoLatestBarsRespSchema.infer

export const CryptoLatestLocSchema = type("'us' | 'us-1' | 'us-2' | 'eu-1' | 'bs-1'").describe(
  'Crypto location from where the latest market data is retrieved.',
)

export type CryptoLatestLoc = typeof CryptoLatestLocSchema.infer

export const CryptoOrderbookEntrySchema = type({
  p: type('number').describe('Price.'),
  s: type('number').describe('Size.'),
}).describe('A single entry in a crypto orderbook.')

export type CryptoOrderbookEntry = typeof CryptoOrderbookEntrySchema.infer

export const CryptoOrderbookSchema = type({
  a: type(CryptoOrderbookEntrySchema).array(),
  b: type(CryptoOrderbookEntrySchema).array(),
  t: TimestampSchema,
}).describe('Snapshot of the orderbook.')

export type CryptoOrderbook = typeof CryptoOrderbookSchema.infer

export const CryptoLatestOrderbooksRespSchema = type({
  orderbooks: type({ '[string]': CryptoOrderbookSchema }),
})

export type CryptoLatestOrderbooksResp = typeof CryptoLatestOrderbooksRespSchema.infer

export const CryptoQuoteSchema = type({
  ap: type('number').describe('Ask price.'),
  as: type('number').describe(
    'Ask size in the base asset (left side of the pair), with no lot multiplier.',
  ),
  bp: type('number').describe('Bid price.'),
  bs: type('number').describe(
    'Bid size in the base asset (left side of the pair), with no lot multiplier.',
  ),
  t: TimestampSchema,
}).describe('The best bid and ask information for a given security.')

export type CryptoQuote = typeof CryptoQuoteSchema.infer

export const CryptoLatestQuotesRespSchema = type({
  quotes: type({ '[string]': CryptoQuoteSchema }),
})

export type CryptoLatestQuotesResp = typeof CryptoLatestQuotesRespSchema.infer

export const CryptoTakerSideSchema = type("'B' | 'S' | '-'").describe(
  'Taker side: B for buyer, S for seller, or - when the side is unknown.\n',
)

export type CryptoTakerSide = typeof CryptoTakerSideSchema.infer

export const CryptoTradeSchema = type({
  i: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade ID.'),
  p: type('number').describe('Trade price.'),
  s: type('number').describe('Trade size.'),
  t: TimestampSchema,
  tks: CryptoTakerSideSchema,
}).describe('A crypto trade.')

export type CryptoTrade = typeof CryptoTradeSchema.infer

export const CryptoLatestTradesRespSchema = type({
  trades: type({ '[string]': CryptoTradeSchema }),
})

export type CryptoLatestTradesResp = typeof CryptoLatestTradesRespSchema.infer

export const CryptoQuotesRespSchema = type({
  next_page_token: NextPageTokenSchema,
  quotes: type({ '[string]': type(CryptoQuoteSchema).array() }),
})

export type CryptoQuotesResp = typeof CryptoQuotesRespSchema.infer

export const CryptoSnapshotSchema = type({
  'dailyBar?': CryptoBarSchema,
  'latestQuote?': CryptoQuoteSchema,
  'latestTrade?': CryptoTradeSchema,
  'minuteBar?': CryptoBarSchema,
  'prevDailyBar?': CryptoBarSchema,
}).describe(
  'A snapshot provides the latest trade, latest quote, latest minute bar, latest daily bar and previous daily bar.\n',
)

export type CryptoSnapshot = typeof CryptoSnapshotSchema.infer

export const CryptoSnapshotsRespSchema = type({
  snapshots: type({ '[string]': CryptoSnapshotSchema }),
})

export type CryptoSnapshotsResp = typeof CryptoSnapshotsRespSchema.infer

export const CryptoTradesRespSchema = type({
  next_page_token: NextPageTokenSchema,
  trades: type({ '[string]': type(CryptoTradeSchema).array() }),
})

export type CryptoTradesResp = typeof CryptoTradesRespSchema.infer

export const DataQualitySchema = type("'complete' | 'all'").describe(
  'Controls which corporate actions are returned based on data quality.\n\n- `complete` (default): exclude corporate actions that are still missing required\n  fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed.\n  Already-processed corporate actions are always included, even if they would\n  otherwise be considered incomplete.\n- `all`: return matching corporate actions regardless of field completeness.\n',
)

export type DataQuality = typeof DataQualitySchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date in RFC-3339.')

export type Date = typeof DateSchema.infer

export const FixedIncomePriceSchema = type({
  p: type('number').describe('Price'),
  t: TimestampSchema,
  'ytm?': type('number').describe('Yield to maturity.'),
  'ytw?': type('number').describe('Yield to worst.'),
}).describe('The price of the instrument as a percentage of its par value.')

export type FixedIncomePrice = typeof FixedIncomePriceSchema.infer

export const FixedIncomeLatestPricesRespSchema = type({
  prices: type({ '[string]': FixedIncomePriceSchema }),
}).describe('Latest fixed-income prices keyed by ISIN.')

export type FixedIncomeLatestPricesResp = typeof FixedIncomeLatestPricesRespSchema.infer

export const FixedIncomeQuoteSchema = type({
  ams: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Best ask minimum trade size in par value.'),
  ap: type('number').describe('Best ask price. 0 means there is no active ask.'),
  as: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Best ask size in par value. 0 means there is no active ask.'),
  aytm: type('number').describe('Best ask yield to maturity.'),
  aytw: type('number').describe('Best ask yield to worst.'),
  bms: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Best bid minimum trade size in par value.'),
  bp: type('number').describe('Best bid price. 0 means there is no active bid.'),
  bs: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Best bid size in par value. 0 means there is no active bid.'),
  bytm: type('number').describe('Best bid yield to maturity.'),
  bytw: type('number').describe('Best bid yield to worst.'),
  t: TimestampSchema,
}).describe(
  'The best bid and ask information for a given fixed income security. A value of 0 means there is no active bid or ask for that field.\n',
)

export type FixedIncomeQuote = typeof FixedIncomeQuoteSchema.infer

export const FixedIncomeLatestQuotesRespSchema = type({
  quotes: type({ '[string]': FixedIncomeQuoteSchema }),
}).describe('Latest fixed-income best bid and ask quotes keyed by ISIN.')

export type FixedIncomeLatestQuotesResp = typeof FixedIncomeLatestQuotesRespSchema.infer

export const MarketTypeSchema = type("'stocks' | 'crypto'").describe(
  'Market type (stocks or crypto).',
)

export type MarketType = typeof MarketTypeSchema.infer

export const MostActiveSchema = type({
  symbol: 'string',
  trade_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Cumulative trade count for the current trading day.'),
  volume: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Cumulative volume for the current trading day.'),
}).describe('A stock that is most active by either volume or trade count.')

export type MostActive = typeof MostActiveSchema.infer

export const MostActivesRespSchema = type({
  last_updated: type('string').describe(
    'Time when the most actives were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
  ),
  most_actives: type(MostActiveSchema).array().describe('List of top N most active symbols.'),
})

export type MostActivesResp = typeof MostActivesRespSchema.infer

export const MoverSchema = type({
  change: type('number').describe('Difference in change for the day.'),
  percent_change: type('number').describe('Percentage difference change for the day.'),
  price: type('number').describe('Current price of market moving asset.'),
  symbol: type('string').describe('Symbol of market moving asset.'),
}).describe('A symbol whose price moved significantly.')

export type Mover = typeof MoverSchema.infer

export const MoversRespSchema = type({
  gainers: type(MoverSchema).array().describe('List of top N gainers.'),
  last_updated: type('string').describe(
    'Time when the movers were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
  ),
  losers: type(MoverSchema).array().describe('List of top N losers.'),
  market_type: MarketTypeSchema,
}).describe('Contains list of market movers.')

export type MoversResp = typeof MoversRespSchema.infer

export const NewsImageSchema = type({
  size: type("'thumb' | 'small' | 'large'").describe(
    'Possible values for size are thumb, small and large.',
  ),
  url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('URL to image from news article.'),
}).describe(
  'A model representing images for a news article. Simply a URL to the image along with a size parameter suggesting the display size of the image.',
)

export type NewsImage = typeof NewsImageSchema.infer

export const NewsSchema = type({
  author: type('string').describe('Original author of news article (may be empty).'),
  content: type('string').describe(
    'Content of the news article (might contain HTML, may be empty).',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date article was created (RFC-3339).'),
  headline: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Headline or title of the article.'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('News article ID.'),
  images: type(NewsImageSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('List of images (URLs) related to given article (may be empty).'),
  source: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Source from which the news originated.'),
  summary: type('string').describe(
    'Summary text for the article (may be first sentence of content or may be empty).',
  ),
  symbols: type('string[]').describe('List of related or mentioned symbols.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date article was updated (RFC-3339).'),
  'url?': type('string.url | null').describe('URL of article (if applicable).'),
}).describe('Model representing a news article.')

export type News = typeof NewsSchema.infer

export const NewsRespSchema = type({
  news: type(NewsSchema).array(),
  next_page_token: NextPageTokenSchema,
})

export type NewsResp = typeof NewsRespSchema.infer

export const OptionBarSchema = type({
  c: type('number').describe('Closing price.'),
  h: type('number').describe('High price.'),
  l: type('number').describe('Low price.'),
  n: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade count in the bar.'),
  o: type('number').describe('Opening price.'),
  t: TimestampSchema,
  v: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Bar volume.'),
  vw: type('number').describe('Volume weighted average price.'),
}).describe('OHLC aggregate of all the trades in a given interval.')

export type OptionBar = typeof OptionBarSchema.infer

export const OptionBarsRespSchema = type({
  bars: type({ '[string]': type(OptionBarSchema).array() }),
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
})

export type OptionBarsResp = typeof OptionBarsRespSchema.infer

export const OptionConditionsSchema = type({ '[string]': 'string' })

export type OptionConditions = typeof OptionConditionsSchema.infer

export const OptionExchangesSchema = type({ '[string]': 'string' })

export type OptionExchanges = typeof OptionExchangesSchema.infer

export const OptionFeedSchema = type("'opra' | 'indicative'")

export type OptionFeed = typeof OptionFeedSchema.infer

export const OptionGreeksSchema = type({
  delta: 'number',
  gamma: 'number',
  rho: 'number',
  theta: 'number',
  vega: 'number',
}).describe('The greeks for the contract calculated using the Black-Scholes model.')

export type OptionGreeks = typeof OptionGreeksSchema.infer

export const OptionQuoteSchema = type({
  ap: type('number').describe('Ask price.'),
  as: type('number.integer >= 0 & number.integer <= 4294967295').describe('Ask size.'),
  ax: type('string').describe('Ask exchange.'),
  bp: type('number').describe('Bid price.'),
  bs: type('number.integer >= 0 & number.integer <= 4294967295').describe('Bid size.'),
  bx: type('string').describe('Bid exchange.'),
  c: type('string').describe('Quote condition.'),
  t: TimestampSchema,
}).describe('The best bid and ask information for a given option.\n')

export type OptionQuote = typeof OptionQuoteSchema.infer

export const OptionLatestQuotesRespSchema = type({
  quotes: type({ '[string]': OptionQuoteSchema }),
})

export type OptionLatestQuotesResp = typeof OptionLatestQuotesRespSchema.infer

export const OptionTradeSchema = type({
  c: type('string').describe('Trade condition.'),
  p: type('number').describe('Trade price.'),
  s: type('number.integer >= 0 & number.integer <= 4294967295').describe('Trade size.'),
  t: TimestampSchema,
  x: 'string',
}).describe('An option trade.')

export type OptionTrade = typeof OptionTradeSchema.infer

export const OptionLatestTradesRespSchema = type({
  trades: type({ '[string]': OptionTradeSchema }),
})

export type OptionLatestTradesResp = typeof OptionLatestTradesRespSchema.infer

export const OptionSnapshotSchema = type({
  'dailyBar?': OptionBarSchema,
  'greeks?': OptionGreeksSchema,
  'impliedVolatility?': type('number').describe(
    'Implied volatility calculated using the Black-Scholes model.',
  ),
  'latestQuote?': OptionQuoteSchema,
  'latestTrade?': OptionTradeSchema,
  'minuteBar?': OptionBarSchema,
  'prevDailyBar?': OptionBarSchema,
}).describe('A snapshot provides the latest trade and latest quote.')

export type OptionSnapshot = typeof OptionSnapshotSchema.infer

export const OptionSnapshotsRespSchema = type({
  next_page_token: NextPageTokenSchema,
  snapshots: type({ '[string]': OptionSnapshotSchema }),
})

export type OptionSnapshotsResp = typeof OptionSnapshotsRespSchema.infer

export const OptionTradesRespSchema = type({
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
  trades: type({ '[string]': type(OptionTradeSchema).array() }),
})

export type OptionTradesResp = typeof OptionTradesRespSchema.infer

export const RegionSchema = type("'us' | 'non_us' | 'all'").describe(
  'The region to filter corporate actions by.\n\n- `us`: only US corporate actions\n- `non_us`: only non-US corporate actions\n- `all`: both US and non-US corporate actions\n',
)

export type Region = typeof RegionSchema.infer

export const SortSchema = type("'asc' | 'desc'").describe(
  'Sort data in ascending or descending order.',
)

export type Sort = typeof SortSchema.infer

export const StockAdjustmentSchema = type(
  "'raw' | 'split' | 'dividend' | 'spin-off' | 'all'",
).describe('One adjustment applied to historical stock bars.')

export type StockAdjustment = typeof StockAdjustmentSchema.infer

export const StockAuctionSchema = type({
  c: type('string').describe(
    'The condition flag indicating that this is an auction. See `v2/stocks/meta/conditions/trade` for more details.\n',
  ),
  p: type('number').describe('Auction price.'),
  's?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Auction trade size.'),
  t: TimestampSchema,
  x: type('string').describe('Exchange code. See `v2/stocks/meta/exchanges` for more details.'),
}).describe('An auction\n')

export type StockAuction = typeof StockAuctionSchema.infer

export const StockAuctionFeedSchema = type('string')

export type StockAuctionFeed = typeof StockAuctionFeedSchema.infer

export const StockDailyAuctionsSchema = type({
  c: type(StockAuctionSchema)
    .array()
    .describe(
      'Closing auctions. Every price / exchange / condition triplet is only shown once, with its earliest timestamp.',
    ),
  d: DateSchema,
  o: type(StockAuctionSchema).array().describe('Opening auctions.'),
}).describe('Opening and closing auction prices for a given day.\n')

export type StockDailyAuctions = typeof StockDailyAuctionsSchema.infer

export const StockAuctionsRespSchema = type({
  auctions: type({ '[string]': type(StockDailyAuctionsSchema).array() }),
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
})

export type StockAuctionsResp = typeof StockAuctionsRespSchema.infer

export const StockAuctionsRespSingleSchema = type({
  auctions: type(StockDailyAuctionsSchema).array(),
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
  symbol: 'string',
})

export type StockAuctionsRespSingle = typeof StockAuctionsRespSingleSchema.infer

export const StockBarSchema = type({
  c: type('number').describe('Closing price.'),
  h: type('number').describe('High price.'),
  l: type('number').describe('Low price.'),
  n: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade count in the bar.'),
  o: type('number').describe('Opening price.'),
  t: TimestampSchema,
  v: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Bar volume.'),
  vw: type('number').describe('Volume weighted average price.'),
}).describe('OHLC aggregate of all the trades in a given interval.\n')

export type StockBar = typeof StockBarSchema.infer

export const StockBarsRespSchema = type({
  bars: type({ '[string]': type(StockBarSchema).array() }),
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
})

export type StockBarsResp = typeof StockBarsRespSchema.infer

export const StockBarsRespSingleSchema = type({
  bars: type(StockBarSchema).array(),
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
  symbol: 'string',
})

export type StockBarsRespSingle = typeof StockBarsRespSingleSchema.infer

export const StockConditionsSchema = type({ '[string]': 'string' })

export type StockConditions = typeof StockConditionsSchema.infer

export const StockExchangesSchema = type({ '[string]': 'string' })

export type StockExchanges = typeof StockExchangesSchema.infer

export const StockHistoricalFeedSchema = type("'iex' | 'otc' | 'sip' | 'boats'")

export type StockHistoricalFeed = typeof StockHistoricalFeedSchema.infer

export const StockLatestBarsRespSchema = type({
  bars: type({ '[string]': StockBarSchema }),
  'currency?': 'string',
})

export type StockLatestBarsResp = typeof StockLatestBarsRespSchema.infer

export const StockLatestBarsRespSingleSchema = type({
  bar: StockBarSchema,
  'currency?': 'string',
  symbol: 'string',
})

export type StockLatestBarsRespSingle = typeof StockLatestBarsRespSingleSchema.infer

export const StockLatestFeedSchema = type(
  "'delayed_sip' | 'iex' | 'otc' | 'sip' | 'boats' | 'overnight'",
)

export type StockLatestFeed = typeof StockLatestFeedSchema.infer

export const StockTapeSchema = type("'A' | 'B' | 'C' | 'N' | 'O'").describe(
  '- A: New York Stock Exchange\n- B: NYSE Arca, Bats, IEX and other regional exchanges\n- C: NASDAQ\n- N: Overnight\n- O: OTC\n',
)

export type StockTape = typeof StockTapeSchema.infer

export const StockQuoteSchema = type({
  ap: type('number').describe('Ask price. 0 means the security has no active ask.'),
  as: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Ask size in shares (round lots prior to November 3, 2025).',
  ),
  ax: type('string').describe('Ask exchange. See `v2/stocks/meta/exchanges` for more details.'),
  bp: type('number').describe('Bid price. 0 means the security has no active bid.'),
  bs: type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'Bid size in shares (round lots prior to November 3, 2025).',
  ),
  bx: type('string').describe('Bid exchange. See `v2/stocks/meta/exchanges` for more details.'),
  c: type('string[]').describe(
    'Condition flags. See `v2/stocks/meta/conditions/quote` for more details. If the array contains one flag, it applies to both the bid and ask. If the array contains two flags, the first one applies to the bid and the second one to the ask.\n',
  ),
  t: TimestampSchema,
  z: StockTapeSchema,
}).describe('The best bid and ask information for a given security.')

export type StockQuote = typeof StockQuoteSchema.infer

export const StockLatestQuotesRespSchema = type({
  'currency?': 'string',
  quotes: type({ '[string]': StockQuoteSchema }),
})

export type StockLatestQuotesResp = typeof StockLatestQuotesRespSchema.infer

export const StockLatestQuotesRespSingleSchema = type({
  'currency?': 'string',
  quote: StockQuoteSchema,
  symbol: 'string',
})

export type StockLatestQuotesRespSingle = typeof StockLatestQuotesRespSingleSchema.infer

export const StockTradeUpdateSchema = type("'canceled' | 'incorrect' | 'corrected'").describe(
  "Update to the trade. This field is optional, if it's missing, the trade is valid. Otherwise, it can have these values:\n - canceled: indicates that the trade has been canceled\n - incorrect: indicates that the trade has been corrected and the given trade is no longer valid\n - corrected: indicates that this trade is the correction of a previous (incorrect) trade\n",
)

export type StockTradeUpdate = typeof StockTradeUpdateSchema.infer

export const StockTradeSchema = type({
  c: type('string[]').describe(
    'Condition flags. See `v2/stocks/meta/conditions/trade` for more details.',
  ),
  i: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Trade ID sent by the exchange.'),
  p: type('number').describe('Trade price.'),
  s: type('number.integer >= 0 & number.integer <= 4294967295').describe('Trade size.'),
  t: TimestampSchema,
  'u?': StockTradeUpdateSchema,
  x: type('string').describe('Exchange code. See `v2/stocks/meta/exchanges` for more details.'),
  z: StockTapeSchema,
}).describe('A stock trade.')

export type StockTrade = typeof StockTradeSchema.infer

export const StockLatestTradesRespSchema = type({
  'currency?': 'string',
  trades: type({ '[string]': StockTradeSchema }),
})

export type StockLatestTradesResp = typeof StockLatestTradesRespSchema.infer

export const StockLatestTradesRespSingleSchema = type({
  'currency?': 'string',
  symbol: 'string',
  trade: StockTradeSchema,
})

export type StockLatestTradesRespSingle = typeof StockLatestTradesRespSingleSchema.infer

export const StockQuotesRespSchema = type({
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
  quotes: type({ '[string]': type(StockQuoteSchema).array() }),
})

export type StockQuotesResp = typeof StockQuotesRespSchema.infer

export const StockQuotesRespSingleSchema = type({
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
  quotes: type(StockQuoteSchema).array(),
  symbol: 'string',
})

export type StockQuotesRespSingle = typeof StockQuotesRespSingleSchema.infer

export const StockSnapshotSchema = type({
  'dailyBar?': StockBarSchema,
  'latestQuote?': StockQuoteSchema,
  'latestTrade?': StockTradeSchema,
  'minuteBar?': StockBarSchema,
  'prevDailyBar?': StockBarSchema,
}).describe(
  'A snapshot provides the latest trade, latest quote, latest minute bar, current daily bar and previous daily bar.\n',
)

export type StockSnapshot = typeof StockSnapshotSchema.infer

export const StockSnapshotsRespSchema = type({ '[string]': StockSnapshotSchema })

export type StockSnapshotsResp = typeof StockSnapshotsRespSchema.infer

export const StockSnapshotsRespSingleSchema = type(StockSnapshotSchema).and(
  type({ 'currency?': 'string', 'symbol?': 'string' }),
)

export type StockSnapshotsRespSingle = typeof StockSnapshotsRespSingleSchema.infer

export const StockTradesRespSchema = type({
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
  trades: type({ '[string]': type(StockTradeSchema).array() }),
})

export type StockTradesResp = typeof StockTradesRespSchema.infer

export const StockTradesRespSingleSchema = type({
  'currency?': 'string',
  next_page_token: NextPageTokenSchema,
  symbol: 'string',
  trades: type(StockTradeSchema).array(),
})

export type StockTradesRespSingle = typeof StockTradesRespSingleSchema.infer

export const StockV3BarSchema = type({
  c: type('string').describe(
    'Price of the last trade in the bar, in the native quotation currency.',
  ),
  h: type('string').describe('Highest trade price in the bar, in the native quotation currency.'),
  l: type('string').describe('Lowest trade price in the bar, in the native quotation currency.'),
  n: type('string').describe('Number of trades in the bar.'),
  o: type('string').describe(
    'Price of the first trade in the bar, in the native quotation currency.',
  ),
  t: TimestampSchema,
  v: type('string').describe('Number of shares traded in the bar.'),
  vw: type('string').describe(
    'Volume-weighted average price of the trades in the bar, in the native quotation currency.',
  ),
}).describe(
  'OHLC aggregate of trades in an interval.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nBars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
)

export type StockV3Bar = typeof StockV3BarSchema.infer

export const StockV3BarsRespSchema = type({
  bars: type({ '[string]': type(StockV3BarSchema).array() }).describe(
    'Bars keyed by symbol (`TICKER:MIC`).',
  ),
  next_page_token: NextPageTokenSchema,
})

export type StockV3BarsResp = typeof StockV3BarsRespSchema.infer

export const StockV3HistoricalFeedSchema = type("'euroctp' | 'xetr' | 'xhkg' | 'xlon' | 'xsau'")

export type StockV3HistoricalFeed = typeof StockV3HistoricalFeedSchema.infer

export const StockV3LatestBarsRespSchema = type({
  bars: type({ '[string]': StockV3BarSchema }).describe(
    'The latest minute bars keyed by symbol (`TICKER:MIC`).',
  ),
})

export type StockV3LatestBarsResp = typeof StockV3LatestBarsRespSchema.infer

export const StockV3LatestFeedSchema = type("'euroctp' | 'xetr' | 'xhkg' | 'xlon' | 'xsau'")

export type StockV3LatestFeed = typeof StockV3LatestFeedSchema.infer

export const StockV3QuoteSchema = type({
  ap: type('string').describe('Best ask price, in the native quotation currency.'),
  as: type('string').describe('Number of shares available at the best ask price.'),
  bp: type('string').describe('Best bid price, in the native quotation currency.'),
  bs: type('string').describe('Number of shares available at the best bid price.'),
  t: TimestampSchema,
}).describe('The best bid and offer (BBO) for the symbol.\n')

export type StockV3Quote = typeof StockV3QuoteSchema.infer

export const StockV3LatestQuotesRespSchema = type({
  quotes: type({ '[string]': StockV3QuoteSchema }).describe(
    'The latest quotes keyed by symbol (`TICKER:MIC`).',
  ),
})

export type StockV3LatestQuotesResp = typeof StockV3LatestQuotesRespSchema.infer

export const StockV3TradeSchema = type({
  'i?': type('string').describe('Trade ID. Omitted when the venue does not publish one.'),
  m: type('string').describe(
    'MIC of the execution venue that published the print. It can differ from the listing MIC in the symbol.',
  ),
  p: type('string').describe('Trade price, in the native quotation currency.'),
  s: type('string').describe('Number of shares traded.'),
  t: TimestampSchema,
}).describe(
  'A trade print published by an execution venue.\nTrades may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
)

export type StockV3Trade = typeof StockV3TradeSchema.infer

export const StockV3LatestTradesRespSchema = type({
  trades: type({ '[string]': StockV3TradeSchema }).describe(
    'The latest trades keyed by symbol (`TICKER:MIC`).',
  ),
})

export type StockV3LatestTradesResp = typeof StockV3LatestTradesRespSchema.infer

export const StockV3QuotesRespSchema = type({
  next_page_token: NextPageTokenSchema,
  quotes: type({ '[string]': type(StockV3QuoteSchema).array() }).describe(
    'Quotes keyed by symbol (`TICKER:MIC`).',
  ),
})

export type StockV3QuotesResp = typeof StockV3QuotesRespSchema.infer

export const StockV3SnapshotSchema = type({
  'daily_bar?': StockV3BarSchema,
  'latest_quote?': StockV3QuoteSchema,
  'latest_trade?': StockV3TradeSchema,
  'minute_bar?': StockV3BarSchema,
  'prev_daily_bar?': StockV3BarSchema,
}).describe(
  'The latest trade, latest quote, minute bar, current daily bar, and previous daily bar for one symbol.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nTrades and bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
)

export type StockV3Snapshot = typeof StockV3SnapshotSchema.infer

export const StockV3SnapshotsRespSchema = type({
  snapshots: type({ '[string]': StockV3SnapshotSchema }).describe(
    'Snapshots keyed by symbol (`TICKER:MIC`).',
  ),
})

export type StockV3SnapshotsResp = typeof StockV3SnapshotsRespSchema.infer

export const StockV3TradesRespSchema = type({
  next_page_token: NextPageTokenSchema,
  trades: type({ '[string]': type(StockV3TradeSchema).array() }).describe(
    'Trades keyed by symbol (`TICKER:MIC`).',
  ),
})

export type StockV3TradesResp = typeof StockV3TradesRespSchema.infer

export const CasCusipsParamsSchema = type('string')
export const CasDataQualityParamsSchema = DataQualitySchema
export const CasEndParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const CasEventsLastEventIdParamsSchema = EventIdSchema
export const CasEventsRegionParamsSchema = type("'all' | 'us' | 'non_us'")
export const CasEventsSinceParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const CasEventsSinceIdParamsSchema = EventIdSchema
export const CasEventsTypeParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(CorporateActionEventTypeSchema).array(),
  ),
)
export const CasEventsUntilParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const CasEventsUntilIdParamsSchema = EventIdSchema
export const CasIdsParamsSchema = type('string')
export const CasLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const CasRegionParamsSchema = RegionSchema
export const CasStartParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const CasSymbolsParamsSchema = type('string')
export const CasTypesParamsSchema = type('string')
export const CryptoHistoricalLocParamsSchema = CryptoHistoricalLocSchema
export const CryptoLatestLocParamsSchema = CryptoLatestLocSchema
export const CryptoSymbolsParamsSchema = type('string')
export const EndParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const EndUserIdParamsSchema = type('string.uuid')
export const IsinsParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 10000')
export const MostActivesByParamsSchema = type("'volume' | 'trades'")
export const MostActivesTopParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  )
export const MoversMarketTypeParamsSchema = MarketTypeSchema
export const MoversTopParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
  )
export const NewsSortParamsSchema = type("'asc' | 'desc'")
export const OptionFeedParamsSchema = OptionFeedSchema
export const OptionSnapshotLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const OptionSymbolsParamsSchema = type('string')
export const OptionUnderlyingSymbolParamsSchema = type('string')
export const OptionUpdatedSinceParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const PageTokenParamsSchema = type('string')
export const SortParamsSchema = type(SortSchema).and('string')
export const StartParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const StockAdjustmentParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(type(StockAdjustmentSchema).array()).and(type('unknown[] >= 1')),
  ),
)
export const StockAsofParamsSchema = type('string')
export const StockAuctionFeedParamsSchema = StockAuctionFeedSchema
export const StockCurrencyParamsSchema = type('string')
export const StockHistoricalFeedParamsSchema = StockHistoricalFeedSchema
export const StockLatestFeedParamsSchema = StockLatestFeedSchema
export const StockSymbolParamsSchema = type('string')
export const StockSymbolsParamsSchema = type('string')
export const StockV3EndParamsSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).or(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const StockV3HistoricalFeedParamsSchema = StockV3HistoricalFeedSchema
export const StockV3LatestFeedParamsSchema = StockV3LatestFeedSchema
export const StockV3PageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 10000')
export const StockV3SortParamsSchema = type(SortSchema).and('string')
export const StockV3StartParamsSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).or(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const StockV3SymbolsParamsSchema = type('string')
export const SymbolParamsSchema = type('string')
export const TimeframeParamsSchema = type('string')
export const TradeSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')

export const RatelimitLimitHeaderSchema = type('number.integer')
export const RatelimitRemainingHeaderSchema = type('number.integer')
export const RatelimitResetHeaderSchema = type('number.integer')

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
  query: {
    '~standard': type({
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CorporateActionEventTypeSchema).array(),
      ),
      'region?': "'all' | 'us' | 'non_us'",
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': EventIdSchema,
      'until_id?': EventIdSchema,
    })['~standard'],
  },
  header: { '~standard': type({ 'last-event-id?': EventIdSchema })['~standard'] },
})

export const getV1beta1FixedIncomeLatestPricesHandler = defineHandler({
  query: { '~standard': type({ isins: 'string' })['~standard'] },
  response: { '~standard': FixedIncomeLatestPricesRespSchema['~standard'] },
})

export const getV1beta1FixedIncomeLatestQuotesHandler = defineHandler({
  query: {
    '~standard': type({
      isins: 'string',
      'trade_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': FixedIncomeLatestQuotesRespSchema['~standard'] },
})

export const getV1beta1LogosSymbolHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'placeholder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getV1beta1NewsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sort?': "'asc' | 'desc'",
      'symbols?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'include_content?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_contentless?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': NewsRespSchema['~standard'] },
})

export const getV1beta1OptionsBarsHandler = defineHandler({
  query: {
    '~standard': type({
      symbols: 'string',
      timeframe: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  response: { '~standard': OptionBarsRespSchema['~standard'] },
})

export const getV1beta1OptionsMetaConditionsTicktypeHandler = defineHandler({
  param: { '~standard': type({ ticktype: "'trade' | 'quote'" })['~standard'] },
  response: { '~standard': OptionConditionsSchema['~standard'] },
})

export const getV1beta1OptionsMetaExchangesHandler = defineHandler({
  response: { '~standard': OptionExchangesSchema['~standard'] },
})

export const getV1beta1OptionsQuotesLatestHandler = defineHandler({
  query: { '~standard': type({ symbols: 'string', 'feed?': OptionFeedSchema })['~standard'] },
  response: { '~standard': OptionLatestQuotesRespSchema['~standard'] },
})

export const getV1beta1OptionsSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      symbols: 'string',
      'feed?': OptionFeedSchema,
      'updated_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': OptionSnapshotsRespSchema['~standard'] },
})

export const getV1beta1OptionsSnapshotsUnderlyingSymbolHandler = defineHandler({
  param: { '~standard': type({ underlying_symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'feed?': OptionFeedSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'updated_since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'page_token?': 'string',
      'type?': "'call' | 'put'",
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
    })['~standard'],
  },
  response: { '~standard': OptionSnapshotsRespSchema['~standard'] },
})

export const getV1beta1OptionsTradesHandler = defineHandler({
  query: {
    '~standard': type({
      symbols: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  response: { '~standard': OptionTradesRespSchema['~standard'] },
})

export const getV1beta1OptionsTradesLatestHandler = defineHandler({
  query: { '~standard': type({ symbols: 'string', 'feed?': OptionFeedSchema })['~standard'] },
  response: { '~standard': OptionLatestTradesRespSchema['~standard'] },
})

export const getV1beta1ScreenerMarketTypeMoversHandler = defineHandler({
  param: { '~standard': type({ market_type: MarketTypeSchema })['~standard'] },
  query: {
    '~standard': type({
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
    })['~standard'],
  },
  response: { '~standard': MoversRespSchema['~standard'] },
})

export const getV1beta1ScreenerStocksMostActivesHandler = defineHandler({
  query: {
    '~standard': type({
      'by?': "'volume' | 'trades'",
      'top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': MostActivesRespSchema['~standard'] },
})

export const getV1beta3CryptoLocBarsHandler = defineHandler({
  param: { '~standard': type({ loc: CryptoHistoricalLocSchema })['~standard'] },
  query: {
    '~standard': type({
      symbols: 'string',
      timeframe: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  response: { '~standard': CryptoBarsRespSchema['~standard'] },
})

export const getV1beta3CryptoLocLatestBarsHandler = defineHandler({
  param: { '~standard': type({ loc: CryptoLatestLocSchema })['~standard'] },
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': CryptoLatestBarsRespSchema['~standard'] },
})

export const getV1beta3CryptoLocLatestOrderbooksHandler = defineHandler({
  param: { '~standard': type({ loc: CryptoLatestLocSchema })['~standard'] },
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': CryptoLatestOrderbooksRespSchema['~standard'] },
})

export const getV1beta3CryptoLocLatestQuotesHandler = defineHandler({
  param: { '~standard': type({ loc: CryptoLatestLocSchema })['~standard'] },
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': CryptoLatestQuotesRespSchema['~standard'] },
})

export const getV1beta3CryptoLocLatestTradesHandler = defineHandler({
  param: { '~standard': type({ loc: CryptoLatestLocSchema })['~standard'] },
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': CryptoLatestTradesRespSchema['~standard'] },
})

export const getV1beta3CryptoLocQuotesHandler = defineHandler({
  param: { '~standard': type({ loc: CryptoHistoricalLocSchema })['~standard'] },
  query: {
    '~standard': type({
      symbols: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  response: { '~standard': CryptoQuotesRespSchema['~standard'] },
})

export const getV1beta3CryptoLocSnapshotsHandler = defineHandler({
  param: { '~standard': type({ loc: CryptoLatestLocSchema })['~standard'] },
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': CryptoSnapshotsRespSchema['~standard'] },
})

export const getV1beta3CryptoLocTradesHandler = defineHandler({
  param: { '~standard': type({ loc: CryptoHistoricalLocSchema })['~standard'] },
  query: {
    '~standard': type({
      symbols: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  response: { '~standard': CryptoTradesRespSchema['~standard'] },
})

export const getV1CorporateActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'symbols?': 'string',
      'cusips?': 'string',
      'types?': 'string',
      'region?': RegionSchema,
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ids?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'data_quality?': DataQualitySchema,
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  response: { '~standard': CorporateActionsRespSchema['~standard'] },
})

export const getV2StocksSymbolAuctionsHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'asof?': 'string',
      'feed?': StockAuctionFeedSchema,
      'currency?': 'string',
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockAuctionsRespSingleSchema['~standard'] },
})

export const getV2StocksSymbolBarsHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({
      timeframe: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'adjustment?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StockAdjustmentSchema).array()).and(type('unknown[] >= 1')),
      ),
      'asof?': 'string',
      'feed?': StockHistoricalFeedSchema,
      'currency?': 'string',
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockBarsRespSingleSchema['~standard'] },
})

export const getV2StocksSymbolBarsLatestHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'feed?': StockLatestFeedSchema, 'currency?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockLatestBarsRespSingleSchema['~standard'] },
})

export const getV2StocksSymbolQuotesHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'asof?': 'string',
      'feed?': StockHistoricalFeedSchema,
      'currency?': 'string',
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockQuotesRespSingleSchema['~standard'] },
})

export const getV2StocksSymbolQuotesLatestHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'feed?': StockLatestFeedSchema, 'currency?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockLatestQuotesRespSingleSchema['~standard'] },
})

export const getV2StocksSymbolSnapshotHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'feed?': StockLatestFeedSchema, 'currency?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockSnapshotsRespSingleSchema['~standard'] },
})

export const getV2StocksSymbolTradesHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'asof?': 'string',
      'feed?': StockHistoricalFeedSchema,
      'currency?': 'string',
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockTradesRespSingleSchema['~standard'] },
})

export const getV2StocksSymbolTradesLatestHandler = defineHandler({
  param: { '~standard': type({ symbol: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'feed?': StockLatestFeedSchema, 'currency?': 'string' })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockLatestTradesRespSingleSchema['~standard'] },
})

export const getV2StocksAuctionsHandler = defineHandler({
  query: {
    '~standard': type({
      symbols: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'asof?': 'string',
      'feed?': StockAuctionFeedSchema,
      'currency?': 'string',
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockAuctionsRespSchema['~standard'] },
})

export const getV2StocksBarsHandler = defineHandler({
  query: {
    '~standard': type({
      symbols: 'string',
      timeframe: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'adjustment?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StockAdjustmentSchema).array()).and(type('unknown[] >= 1')),
      ),
      'asof?': 'string',
      'feed?': StockHistoricalFeedSchema,
      'currency?': 'string',
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockBarsRespSchema['~standard'] },
})

export const getV2StocksBarsLatestHandler = defineHandler({
  query: {
    '~standard': type({ symbols: 'string', 'feed?': StockLatestFeedSchema, 'currency?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockLatestBarsRespSchema['~standard'] },
})

export const getV2StocksMetaConditionsTicktypeHandler = defineHandler({
  param: { '~standard': type({ ticktype: "'trade' | 'quote'" })['~standard'] },
  query: { '~standard': type({ tape: "'A' | 'B' | 'C'" })['~standard'] },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockConditionsSchema['~standard'] },
})

export const getV2StocksMetaExchangesHandler = defineHandler({
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockExchangesSchema['~standard'] },
})

export const getV2StocksQuotesHandler = defineHandler({
  query: {
    '~standard': type({
      symbols: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'asof?': 'string',
      'feed?': StockHistoricalFeedSchema,
      'currency?': 'string',
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockQuotesRespSchema['~standard'] },
})

export const getV2StocksQuotesLatestHandler = defineHandler({
  query: {
    '~standard': type({ symbols: 'string', 'feed?': StockLatestFeedSchema, 'currency?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockLatestQuotesRespSchema['~standard'] },
})

export const getV2StocksSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({ symbols: 'string', 'feed?': StockLatestFeedSchema, 'currency?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockSnapshotsRespSchema['~standard'] },
})

export const getV2StocksTradesHandler = defineHandler({
  query: {
    '~standard': type({
      symbols: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'asof?': 'string',
      'feed?': StockHistoricalFeedSchema,
      'currency?': 'string',
      'page_token?': 'string',
      'sort?': type(SortSchema).and('string'),
    })['~standard'],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockTradesRespSchema['~standard'] },
})

export const getV2StocksTradesLatestHandler = defineHandler({
  query: {
    '~standard': type({ symbols: 'string', 'feed?': StockLatestFeedSchema, 'currency?': 'string' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'end-user-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': StockLatestTradesRespSchema['~standard'] },
})

export const getV3StocksFeedBarsHandler = defineHandler({
  param: { '~standard': type({ feed: StockV3HistoricalFeedSchema })['~standard'] },
  query: {
    '~standard': type({
      symbols: 'string',
      timeframe: 'string',
      start: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'end?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'sort?': type(SortSchema).and('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': StockV3BarsRespSchema['~standard'] },
})

export const getV3StocksFeedLatestBarsHandler = defineHandler({
  param: { '~standard': type({ feed: StockV3LatestFeedSchema })['~standard'] },
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': StockV3LatestBarsRespSchema['~standard'] },
})

export const getV3StocksFeedLatestQuotesHandler = defineHandler({
  param: { '~standard': type({ feed: StockV3LatestFeedSchema })['~standard'] },
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': StockV3LatestQuotesRespSchema['~standard'] },
})

export const getV3StocksFeedLatestTradesHandler = defineHandler({
  param: { '~standard': type({ feed: StockV3LatestFeedSchema })['~standard'] },
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': StockV3LatestTradesRespSchema['~standard'] },
})

export const getV3StocksFeedQuotesHandler = defineHandler({
  param: { '~standard': type({ feed: StockV3HistoricalFeedSchema })['~standard'] },
  query: {
    '~standard': type({
      symbols: 'string',
      start: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'end?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'sort?': type(SortSchema).and('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': StockV3QuotesRespSchema['~standard'] },
})

export const getV3StocksFeedSnapshotsHandler = defineHandler({
  param: { '~standard': type({ feed: StockV3LatestFeedSchema })['~standard'] },
  query: { '~standard': type({ symbols: 'string' })['~standard'] },
  response: { '~standard': StockV3SnapshotsRespSchema['~standard'] },
})

export const getV3StocksFeedTradesHandler = defineHandler({
  param: { '~standard': type({ feed: StockV3HistoricalFeedSchema })['~standard'] },
  query: {
    '~standard': type({
      symbols: 'string',
      start: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'end?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      'sort?': type(SortSchema).and('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': StockV3TradesRespSchema['~standard'] },
})
