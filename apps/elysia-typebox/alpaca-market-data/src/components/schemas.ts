import { t } from 'elysia'

export const CaIdSchema = t.String({
  format: 'uuid',
  description: 'The internal Alpaca identifier of the corporate action.',
})

export const ProcessDateSchema = t.Date({
  description: 'The date when the corporate action is processed by Alpaca.',
})

export const CaEventBaseSchema = t.Object(
  { id: CaIdSchema, process_date: ProcessDateSchema },
  {
    description:
      'Common fields present on every `ca` payload regardless of `event_type`.\nNot meant to be referenced directly by clients -- it exists so each\nper-type payload schema (`ca_event_cash_dividend`, `ca_event_forward_split`,\n...) can `allOf`-compose it instead of restating `id` and `process_date`.\nThis makes the "always present" invariant structural (guaranteed by the\nschema) rather than emergent from repetition, and matches the "Common `ca`\nfields" section of the event-streaming Corporate Actions SSE design doc.\n',
  },
)

export const CurrencySchema = t.String({
  description:
    'The ISO 4217 currency code associated with the corporate action.\nEmpty value can mean USD, non-applicable (e.g. for name changes) or unknown\n(can change later to a valid currency).\n',
})

export const ExDateSchema = t.Date({
  description: 'The ex-date marks the cutoff point for shareholders to be credited.',
})

export const IsinSchema = t.String({
  description:
    'International Securities Identification Number (ISIN) as defined by ISO 6166.\nMay be empty for US corporate actions.\n',
})

export const PayableDateSchema = t.Date({
  description: 'The date when the corporate action benefit is paid or distributed.',
})

export const RecordDateSchema = t.Date({
  description: 'The date shareholders must own shares to receive the benefit.',
})

export const CaEventCapitalGainsDistributionSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      cusip: t.String({ description: 'CUSIP of the security.' }),
      ex_date: ExDateSchema,
      isin: t.Optional(IsinSchema),
      long_term_rate: t.Optional(
        t.String({
          examples: ['1.4372'],
          description: 'Long-term capital-gains payment per share, as a decimal string.',
        }),
      ),
      payable_date: t.Optional(PayableDateSchema),
      record_date: t.Optional(RecordDateSchema),
      short_term_rate: t.Optional(
        t.String({
          examples: ['0.1051'],
          description: 'Short-term capital-gains payment per share, as a decimal string.',
        }),
      ),
      symbol: t.String({ description: 'Ticker paying the distribution.' }),
    }),
  ],
  {
    description:
      'Capital-gains distribution payload delivered when\n`event_type == capital_gains_distribution_corporateaction_event`. Every\ndecimal field is emitted as a JSON string to preserve precision on the\nwire. At least one of `long_term_rate` / `short_term_rate` is present;\ncombined distributions carry both.\n',
  },
)

export const CaEventCashDividendSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      cusip: t.String({ description: 'CUSIP of the security.' }),
      due_bill_off_date: t.Optional(t.Date({ description: 'End of the due-bill period.' })),
      due_bill_on_date: t.Optional(t.Date({ description: 'Start of the due-bill period.' })),
      ex_date: ExDateSchema,
      foreign: t.Boolean({ description: '`true` if the issuer is not US-based.' }),
      isin: t.Optional(IsinSchema),
      payable_date: t.Optional(PayableDateSchema),
      rate: t.String({
        examples: ['0.24'],
        description: 'Cash paid per share, as a decimal string.',
      }),
      record_date: t.Optional(RecordDateSchema),
      special: t.Boolean({
        description:
          "`true` if this is a one-off dividend outside the issuer's regular\ndistribution schedule.\n",
      }),
      sub_type: t.Optional(
        t.UnionEnum(['interest', 'return_of_capital'], {
          description: 'Optional sub-classification of the dividend.',
          default: undefined,
        }),
      ),
      symbol: t.String({ description: 'Ticker paying the dividend.' }),
    }),
  ],
  {
    description:
      'Cash dividend payload delivered when\n`event_type == cash_dividend_corporateaction_event`. Corresponds to\n`cash_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const EffectiveDateSchema = t.Date({
  description: 'The effective date marks the cutoff point for shareholders to be credited.',
})

export const CaEventCashMergerSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      acquiree_cusip: t.String({ description: 'CUSIP of the company being bought.' }),
      acquiree_isin: t.Optional(IsinSchema),
      acquiree_symbol: t.String({
        description: 'Ticker being bought (will disappear after the merger).',
      }),
      acquirer_cusip: t.Optional(t.String({ description: "Buyer's CUSIP." })),
      acquirer_isin: t.Optional(IsinSchema),
      acquirer_symbol: t.Optional(
        t.String({ description: "Buyer's ticker (the surviving company)." }),
      ),
      currency: t.Optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      payable_date: t.Optional(PayableDateSchema),
      rate: t.String({
        examples: ['42.50'],
        description: 'Cash paid per share of the acquired company, as a decimal string.',
      }),
    }),
  ],
  {
    description:
      'Cash merger payload delivered when\n`event_type == cash_merger_corporateaction_event`. Corresponds to\n`cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventEquityPartialCallSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      cusip: t.Optional(t.String({ description: 'CUSIP of the security.' })),
      dividend_rate: t.Optional(
        t.String({
          examples: ['0.05'],
          description: 'Dividend rate associated with the called shares, as a decimal string.',
        }),
      ),
      isin: t.Optional(IsinSchema),
      lottery_date: t.Optional(t.Date({ description: 'When the lottery drawing happens.' })),
      lottery_type: t.Optional(
        t.UnionEnum(['original', 'supplemental'], {
          description: 'How called shares were allocated among holders.',
          default: undefined,
        }),
      ),
      payable_date: t.Optional(PayableDateSchema),
      price: t.Optional(
        t.String({
          examples: ['15.00'],
          description: 'Price paid per called share, as a decimal string.',
        }),
      ),
      record_date: t.Optional(RecordDateSchema),
      results_publication_date: t.Optional(
        t.Date({ description: 'When the lottery results are published.' }),
      ),
      symbol: t.String({ description: 'Ticker being partially called.' }),
    }),
  ],
  {
    description:
      'Partial redemption of an equity issue where the issuer calls back only a\nfraction of outstanding shares -- typically allocated to holders via a\nlottery. Delivered when\n`event_type == equity_partial_call_corporateaction_event`. Corresponds to\n`partial_calls` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const DueBillRedemptionDateSchema = t.Date({
  description: 'The date when due bill obligations are redeemed.',
})

export const CaEventForwardSplitSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      cusip: t.String({ description: 'CUSIP of the security.' }),
      due_bill_redemption_date: t.Optional(DueBillRedemptionDateSchema),
      ex_date: ExDateSchema,
      isin: t.Optional(IsinSchema),
      new_rate: t.String({
        examples: ['4'],
        description: 'Shares after the split, as a decimal string.',
      }),
      old_rate: t.String({
        examples: ['1'],
        description: 'Shares before the split, as a decimal string.',
      }),
      payable_date: t.Optional(PayableDateSchema),
      record_date: t.Optional(RecordDateSchema),
      symbol: t.String({ description: 'Ticker being split.' }),
    }),
  ],
  {
    description:
      'Forward stock split payload delivered when\n`event_type == forward_split_corporateaction_event`. Corresponds to\n`forward_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventNameChangeSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      new_cusip: t.String({ description: 'CUSIP after the change.' }),
      new_isin: t.Optional(IsinSchema),
      new_symbol: t.String({ description: 'Ticker after the change.' }),
      old_cusip: t.String({ description: 'CUSIP before the change.' }),
      old_isin: t.Optional(IsinSchema),
      old_symbol: t.String({ description: 'Ticker before the change.' }),
    }),
  ],
  {
    description:
      'Name/ticker change payload delivered when\n`event_type == name_change_corporateaction_event`. Corresponds to\n`name_changes` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  },
)

export const CaEventRedemptionSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      cusip: t.String({ description: 'CUSIP of the security.' }),
      isin: t.Optional(IsinSchema),
      payable_date: t.Optional(PayableDateSchema),
      rate: t.String({
        examples: ['25.00'],
        description: 'Cash paid per share, as a decimal string.',
      }),
      symbol: t.String({ description: 'Ticker being redeemed.' }),
    }),
  ],
  {
    description:
      'Full redemption payload delivered when\n`event_type == redemption_corporateaction_event`. Corresponds to\n`redemptions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventReorganizationStockMovementSchema = t.Object(
  {
    cusip: t.String({ description: 'Replacement CUSIP.' }),
    isin: t.Optional(IsinSchema),
    new_rate: t.String({
      examples: ['1'],
      description: 'Replacement shares delivered per `source_rate`, as a decimal string.',
    }),
    source_rate: t.String({
      examples: ['10'],
      description: 'Source shares required for each `new_rate`, as a decimal string.',
    }),
    symbol: t.String({ description: 'Replacement ticker.' }),
  },
  {
    additionalProperties: false,
    description:
      'A single replacement-security leg of a\n[`ca_event_reorganization`](#/components/schemas/ca_event_reorganization)\npayload. All decimal fields are emitted as JSON strings to preserve\nprecision on the wire.\n',
  },
)

export const CaEventReorganizationSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      cash_rate: t.Optional(
        t.String({
          examples: ['5.00'],
          description: 'Cash paid per source share, as a decimal string.',
        }),
      ),
      currency: t.Optional(CurrencySchema),
      cusip: t.String({ description: 'CUSIP of the original security.' }),
      effective_date: EffectiveDateSchema,
      isin: t.Optional(IsinSchema),
      payable_date: t.Optional(PayableDateSchema),
      stock_movements: t.Optional(
        t.Array(CaEventReorganizationStockMovementSchema, {
          description: 'One entry per replacement security delivered to holders.',
        }),
      ),
      symbol: t.String({ description: 'Ticker undergoing the reorganization.' }),
    }),
  ],
  {
    description:
      'General-purpose corporate restructuring (e.g. Chapter 11 emergence) where\nexisting holders receive a mix of cash and/or one or more replacement\nsecurities. Each entry in `stock_movements` describes a separate\nshare-class distribution. Delivered when\n`event_type == reorganization_corporateaction_event`. Corresponds to\n`reorganizations` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventReverseSplitSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      ex_date: ExDateSchema,
      new_cusip: t.String({ description: 'CUSIP after the split.' }),
      new_isin: t.Optional(IsinSchema),
      new_rate: t.String({
        examples: ['1'],
        description: 'Shares after the split, as a decimal string.',
      }),
      new_symbol: t.Optional(
        t.String({
          description:
            'Ticker after the split when the issuer also changes symbol (e.g. with\na "D" suffix). Omitted when the ticker doesn\'t change.\n',
        }),
      ),
      old_cusip: t.String({ description: 'CUSIP before the split.' }),
      old_isin: t.Optional(IsinSchema),
      old_rate: t.String({
        examples: ['10'],
        description: 'Shares before the split, as a decimal string.',
      }),
      payable_date: t.Optional(PayableDateSchema),
      record_date: t.Optional(RecordDateSchema),
      symbol: t.String({ description: 'Ticker being split.' }),
    }),
  ],
  {
    description:
      'Reverse stock split payload delivered when\n`event_type == reverse_split_corporateaction_event`. Corresponds to\n`reverse_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const ExpirationDateSchema = t.Date()

export const CaEventRightsDistributionSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      ex_date: ExDateSchema,
      expiration_date: t.Optional(ExpirationDateSchema),
      new_cusip: t.String({ description: 'CUSIP of the new right.' }),
      new_isin: t.Optional(IsinSchema),
      new_symbol: t.String({ description: 'Ticker of the new right/warrant.' }),
      payable_date: PayableDateSchema,
      rate: t.String({
        examples: ['0.25'],
        description: 'Rights given per share you own, as a decimal string.',
      }),
      record_date: t.Optional(RecordDateSchema),
      source_cusip: t.String({ description: 'CUSIP of the underlying ticker.' }),
      source_isin: t.Optional(IsinSchema),
      source_symbol: t.String({ description: 'Ticker whose holders receive the rights.' }),
    }),
  ],
  {
    description:
      'Rights distribution payload delivered when\n`event_type == rights_distribution_corporateaction_event`. Corresponds to\n`rights_distributions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventSpinOffSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      due_bill_redemption_date: t.Optional(DueBillRedemptionDateSchema),
      ex_date: ExDateSchema,
      new_cusip: t.String({ description: 'CUSIP of the new spin-off company.' }),
      new_isin: t.Optional(IsinSchema),
      new_rate: t.String({
        examples: ['0.5'],
        description:
          'New-company shares distributed per `source_rate` parent shares, as a decimal string.',
      }),
      new_symbol: t.String({ description: 'Ticker of the new spin-off company.' }),
      payable_date: t.Optional(PayableDateSchema),
      record_date: t.Optional(RecordDateSchema),
      source_cusip: t.String({ description: 'Parent CUSIP.' }),
      source_isin: t.Optional(IsinSchema),
      source_rate: t.String({
        examples: ['1'],
        description: 'Parent shares required per ratio unit, as a decimal string.',
      }),
      source_symbol: t.String({ description: "Parent company's ticker." }),
    }),
  ],
  {
    description:
      'Spin-off payload delivered when\n`event_type == spin_off_corporateaction_event`. Corresponds to\n`spin_offs` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventStockAndCashMergerSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      acquiree_cusip: t.String({ description: 'CUSIP of the company being bought.' }),
      acquiree_isin: t.Optional(IsinSchema),
      acquiree_rate: t.String({
        examples: ['1'],
        description: 'Bought-side ratio, as a decimal string.',
      }),
      acquiree_symbol: t.String({ description: 'Ticker being bought (will disappear).' }),
      acquirer_cusip: t.String({ description: "Buyer's CUSIP." }),
      acquirer_isin: t.Optional(IsinSchema),
      acquirer_rate: t.String({
        examples: ['0.5'],
        description: 'Buyer shares given per unit ratio, as a decimal string.',
      }),
      acquirer_symbol: t.String({ description: "Buyer's ticker (the surviving company)." }),
      cash_rate: t.String({
        examples: ['10.00'],
        description: 'Extra cash paid per share of the acquired company, as a decimal string.',
      }),
      currency: t.Optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      payable_date: t.Optional(PayableDateSchema),
    }),
  ],
  {
    description:
      'Merger paying a mix of stock and cash. Delivered when\n`event_type == stock_and_cash_merger_corporateaction_event`. Corresponds\nto `stock_and_cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventStockDividendSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      cusip: t.String({ description: 'CUSIP of the security.' }),
      ex_date: ExDateSchema,
      isin: t.Optional(IsinSchema),
      payable_date: t.Optional(PayableDateSchema),
      rate: t.String({
        examples: ['0.05'],
        description: 'Extra shares received per share held, as a decimal string.',
      }),
      record_date: t.Optional(RecordDateSchema),
      symbol: t.String({ description: 'Ticker paying the stock dividend.' }),
    }),
  ],
  {
    description:
      'Stock dividend payload delivered when\n`event_type == stock_dividend_corporateaction_event`. Corresponds to\n`stock_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventStockMergerSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      acquiree_cusip: t.String({ description: 'CUSIP of the company being bought.' }),
      acquiree_isin: t.Optional(IsinSchema),
      acquiree_rate: t.String({
        examples: ['1'],
        description: 'Bought-side ratio, as a decimal string.',
      }),
      acquiree_symbol: t.String({ description: 'Ticker being bought (will disappear).' }),
      acquirer_cusip: t.String({ description: "Buyer's CUSIP." }),
      acquirer_isin: t.Optional(IsinSchema),
      acquirer_rate: t.String({
        examples: ['0.75'],
        description: 'Buyer-side ratio, as a decimal string.',
      }),
      acquirer_symbol: t.String({ description: "Buyer's ticker (the surviving company)." }),
      currency: t.Optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      payable_date: t.Optional(PayableDateSchema),
    }),
  ],
  {
    description:
      'All-stock merger payload delivered when\n`event_type == stock_merger_corporateaction_event`. Corresponds to\n`stock_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventUnitSplitSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      alternate_cusip: t.String({ description: 'CUSIP of the secondary leg.' }),
      alternate_isin: t.Optional(IsinSchema),
      alternate_rate: t.String({
        examples: ['1'],
        description: 'Secondary-leg shares delivered per unit, as a decimal string.',
      }),
      alternate_symbol: t.String({
        description: 'Ticker of the secondary leg (usually a warrant).',
      }),
      currency: t.Optional(CurrencySchema),
      effective_date: EffectiveDateSchema,
      new_cusip: t.String({ description: 'CUSIP of the primary leg.' }),
      new_isin: t.Optional(IsinSchema),
      new_rate: t.String({
        examples: ['1'],
        description: 'Primary-leg shares delivered per unit, as a decimal string.',
      }),
      new_symbol: t.String({
        description: 'Ticker of the primary leg (usually the common share).',
      }),
      old_cusip: t.String({ description: 'CUSIP of the unit.' }),
      old_isin: t.Optional(IsinSchema),
      old_rate: t.String({
        examples: ['1'],
        description: 'Units per ratio unit, as a decimal string.',
      }),
      old_symbol: t.String({ description: 'Ticker of the unit being split.' }),
      payable_date: t.Optional(PayableDateSchema),
    }),
  ],
  {
    description:
      'Unit split payload delivered when\n`event_type == unit_split_corporateaction_event`. Corresponds to\n`unit_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  },
)

export const CaEventWorthlessRemovalSchema = t.Intersect(
  [
    CaEventBaseSchema,
    t.Object({
      currency: t.Optional(CurrencySchema),
      cusip: t.String({ description: 'CUSIP of the security.' }),
      isin: t.Optional(IsinSchema),
      symbol: t.String({ description: 'Ticker being removed.' }),
    }),
  ],
  {
    description:
      'Worthless removal payload delivered when\n`event_type == worthless_removal_corporateaction_event`. Corresponds to\n`worthless_removals` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  },
)

export const CapitalGainsDistributionSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    cusip: t.String(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: t.Optional(IsinSchema),
    long_term_rate: t.Optional(
      t.Number({ format: 'double', description: 'Long-term capital-gain payment per share.' }),
    ),
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: t.Optional(RecordDateSchema),
    short_term_rate: t.Optional(
      t.Number({ format: 'double', description: 'Short-term capital-gain payment per share.' }),
    ),
    symbol: t.String(),
  },
  {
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
    description:
      'Capital gains distribution paid by a fund. A single event may carry a long-term\nleg (`long_term_rate`), a short-term leg (`short_term_rate`), or both when\ncombined. At least one of the two rates is always present.\n',
  },
)

export const CashDividendSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    cusip: t.String(),
    due_bill_off_date: t.Optional(t.Date()),
    due_bill_on_date: t.Optional(t.Date()),
    ex_date: ExDateSchema,
    foreign: t.Boolean(),
    id: CaIdSchema,
    isin: t.Optional(IsinSchema),
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: t.Number({ format: 'double' }),
    record_date: t.Optional(RecordDateSchema),
    special: t.Boolean(),
    sub_type: t.Optional(
      t.UnionEnum(['interest', 'return_of_capital'], {
        description: 'Sub-type of the cash dividend.',
        default: undefined,
      }),
    ),
    symbol: t.String(),
  },
  {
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
    description: 'Cash dividend.',
  },
)

export const CashMergerSchema = t.Object(
  {
    acquiree_cusip: t.String(),
    acquiree_isin: t.Optional(IsinSchema),
    acquiree_symbol: t.String(),
    acquirer_cusip: t.Optional(t.String()),
    acquirer_isin: t.Optional(IsinSchema),
    acquirer_symbol: t.Optional(t.String()),
    currency: t.Optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: t.Number({ format: 'double' }),
  },
  {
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
    description: 'Cash merger.',
  },
)

export const CorporateActionEventActionSchema = t.UnionEnum(['insert', 'update', 'delete'], {
  description:
    'Kind of mutation that produced this event on the upstream corporate actions\nstore:\n\n- `insert`: a new corporate action was created.\n- `update`: an existing corporate action was modified (e.g. a date or rate\n  correction). `ca.id` matches the original event.\n- `delete`: a previously published corporate action was removed. `ca.id`\n  matches the original event; subsequent events for the same id (if any)\n  will be new inserts.\n',
  default: undefined,
})

export const EventIdSchema = t.String({
  pattern:
    '^(?=(?:^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$))[\\s\\S]*?(?:^[0-7][0-9A-HJKMNP-TV-Z]{25}$)',
  examples: ['01J9RPMV5TKB8WX3M4F1KZ7QH2'],
  description:
    'Lexically sortable, monotonically increasing 26-character\n[ULID](https://github.com/ulid/spec) (Crockford Base32, uppercase) that\nidentifies a single SSE emission. Unique per message -- an `update` or\n`delete` for the same underlying corporate action carries a fresh\n`event_id`. Because ULIDs sort in emission order, they can be used as\nresume cursors via `since_id`, `until_id`, or the standard `Last-Event-Id`\nreconnect header.\n',
})

export const CorporateActionEventRegionSchema = t.UnionEnum(['us', 'non_us'], {
  description:
    'Envelope-level classification derived from `metadata.global` on the upstream\ncorporate-action record. This is the only field the SSE `region` filter\ninspects on each event.\n\n- `us`: US-listed / US-regulated corporate action.\n- `non_us`: everything else.\n',
  default: undefined,
})

export const CorporateActionEventBaseSchema = t.Object(
  {
    action: CorporateActionEventActionSchema,
    at: t.Date({
      examples: ['2026-03-20T12:24:58.807230Z'],
      description: 'RFC-3339 timestamp when the streaming service emitted this event.',
    }),
    event_id: EventIdSchema,
    region: CorporateActionEventRegionSchema,
  },
  {
    description:
      "Common envelope fields shared by every variant of\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\nThis schema is not meant to be used directly by clients -- it exists so each\nper-`event_type` `oneOf` branch can `allOf`-compose the envelope basics\n(`event_id`, `at`, `action`, `region`) alongside its narrowed `event_type` /\n`ca` pair. Keeping these in one place is what makes the envelope's\n`discriminator` play nicely with strict OpenAPI validators.\n",
  },
)

export const CorporateActionEventCapitalGainsDistributionSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventCapitalGainsDistributionSchema,
      event_type: t.Literal('capital_gains_distribution_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\ncapital_gains_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventCashDividendSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventCashDividendSchema,
      event_type: t.Literal('cash_dividend_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\ncash_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventCashMergerSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventCashMergerSchema,
      event_type: t.Literal('cash_merger_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\ncash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventEquityPartialCallSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventEquityPartialCallSchema,
      event_type: t.Literal('equity_partial_call_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nequity_partial_call_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventForwardSplitSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventForwardSplitSchema,
      event_type: t.Literal('forward_split_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nforward_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventNameChangeSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventNameChangeSchema,
      event_type: t.Literal('name_change_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nname_change_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventRedemptionSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventRedemptionSchema,
      event_type: t.Literal('redemption_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nredemption_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventReorganizationSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventReorganizationSchema,
      event_type: t.Literal('reorganization_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nreorganization_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventReverseSplitSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventReverseSplitSchema,
      event_type: t.Literal('reverse_split_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nreverse_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventRightsDistributionSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventRightsDistributionSchema,
      event_type: t.Literal('rights_distribution_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nrights_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventSpinOffSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({ ca: CaEventSpinOffSchema, event_type: t.Literal('spin_off_corporateaction_event') }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nspin_off_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventStockAndCashMergerSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventStockAndCashMergerSchema,
      event_type: t.Literal('stock_and_cash_merger_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nstock_and_cash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventStockDividendSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventStockDividendSchema,
      event_type: t.Literal('stock_dividend_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nstock_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventStockMergerSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventStockMergerSchema,
      event_type: t.Literal('stock_merger_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nstock_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventUnitSplitSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventUnitSplitSchema,
      event_type: t.Literal('unit_split_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nunit_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventWorthlessRemovalSchema = t.Intersect(
  [
    CorporateActionEventBaseSchema,
    t.Object({
      ca: CaEventWorthlessRemovalSchema,
      event_type: t.Literal('worthless_removal_corporateaction_event'),
    }),
  ],
  {
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nworthless_removal_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  },
)

export const CorporateActionEventSchema = t.Union(
  [
    CorporateActionEventCapitalGainsDistributionSchema,
    CorporateActionEventCashDividendSchema,
    CorporateActionEventCashMergerSchema,
    CorporateActionEventEquityPartialCallSchema,
    CorporateActionEventForwardSplitSchema,
    CorporateActionEventNameChangeSchema,
    CorporateActionEventRedemptionSchema,
    CorporateActionEventReorganizationSchema,
    CorporateActionEventReverseSplitSchema,
    CorporateActionEventRightsDistributionSchema,
    CorporateActionEventSpinOffSchema,
    CorporateActionEventStockAndCashMergerSchema,
    CorporateActionEventStockDividendSchema,
    CorporateActionEventStockMergerSchema,
    CorporateActionEventUnitSplitSchema,
    CorporateActionEventWorthlessRemovalSchema,
  ],
  {
    description:
      'A single corporate-action mutation delivered over the\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n\nEvery event uses the same envelope. The `event_type` field selects which of\nthe 15 per-type schemas populates `ca`; see\n[`corporate_action_event_type`](#/components/schemas/corporate_action_event_type)\nfor the full mapping and follow the link on each row to the per-type `ca`\npayload schema.\n\nOptional fields (including `currency` and, on most CA types, `isin`) are\nomitted from the JSON when empty; `null` is never emitted.\n',
  },
)

export const CorporateActionEventTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Discriminator that determines the shape of the `ca` field on a\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\n\nEach value corresponds to a per-type payload schema:\n\n| `event_type` | `ca` schema |\n| --- | --- |\n| `capital_gains_distribution_corporateaction_event` | [`ca_event_capital_gains_distribution`](#/components/schemas/ca_event_capital_gains_distribution) |\n| `cash_dividend_corporateaction_event` | [`ca_event_cash_dividend`](#/components/schemas/ca_event_cash_dividend) |\n| `cash_merger_corporateaction_event` | [`ca_event_cash_merger`](#/components/schemas/ca_event_cash_merger) |\n| `equity_partial_call_corporateaction_event` | [`ca_event_equity_partial_call`](#/components/schemas/ca_event_equity_partial_call) |\n| `forward_split_corporateaction_event` | [`ca_event_forward_split`](#/components/schemas/ca_event_forward_split) |\n| `name_change_corporateaction_event` | [`ca_event_name_change`](#/components/schemas/ca_event_name_change) |\n| `redemption_corporateaction_event` | [`ca_event_redemption`](#/components/schemas/ca_event_redemption) |\n| `reorganization_corporateaction_event` | [`ca_event_reorganization`](#/components/schemas/ca_event_reorganization) |\n| `reverse_split_corporateaction_event` | [`ca_event_reverse_split`](#/components/schemas/ca_event_reverse_split) |\n| `rights_distribution_corporateaction_event` | [`ca_event_rights_distribution`](#/components/schemas/ca_event_rights_distribution) |\n| `spin_off_corporateaction_event` | [`ca_event_spin_off`](#/components/schemas/ca_event_spin_off) |\n| `stock_and_cash_merger_corporateaction_event` | [`ca_event_stock_and_cash_merger`](#/components/schemas/ca_event_stock_and_cash_merger) |\n| `stock_dividend_corporateaction_event` | [`ca_event_stock_dividend`](#/components/schemas/ca_event_stock_dividend) |\n| `stock_merger_corporateaction_event` | [`ca_event_stock_merger`](#/components/schemas/ca_event_stock_merger) |\n| `unit_split_corporateaction_event` | [`ca_event_unit_split`](#/components/schemas/ca_event_unit_split) |\n| `worthless_removal_corporateaction_event` | [`ca_event_worthless_removal`](#/components/schemas/ca_event_worthless_removal) |\n',
    default: undefined,
  },
)

export const ForwardSplitSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    cusip: t.String(),
    due_bill_redemption_date: t.Optional(DueBillRedemptionDateSchema),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: t.Optional(IsinSchema),
    new_rate: t.Number({ format: 'double' }),
    old_rate: t.Number({ format: 'double' }),
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: t.Optional(RecordDateSchema),
    symbol: t.String(),
  },
  {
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
    description: 'Forward split.',
  },
)

export const NameChangeSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    id: CaIdSchema,
    new_cusip: t.String(),
    new_isin: t.Optional(IsinSchema),
    new_symbol: t.String(),
    old_cusip: t.String(),
    old_isin: t.Optional(IsinSchema),
    old_symbol: t.String(),
    process_date: ProcessDateSchema,
  },
  {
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
    description: 'Name change.',
  },
)

export const PartialCallSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    cusip: t.Optional(t.String()),
    dividend_rate: t.Optional(t.Number({ format: 'double' })),
    id: CaIdSchema,
    isin: t.Optional(IsinSchema),
    lottery_date: t.Optional(t.Date()),
    lottery_type: t.Optional(
      t.UnionEnum(['original', 'supplemental'], {
        description: 'The type of lottery for the partial call.',
        default: undefined,
      }),
    ),
    payable_date: t.Optional(PayableDateSchema),
    price: t.Optional(t.Number({ format: 'double' })),
    process_date: ProcessDateSchema,
    record_date: t.Optional(RecordDateSchema),
    results_publication_date: t.Optional(t.Date()),
    symbol: t.String(),
  },
  { description: 'Partial call.' },
)

export const RedemptionSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    cusip: t.String(),
    id: CaIdSchema,
    isin: t.Optional(IsinSchema),
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: t.Number({ format: 'double' }),
    symbol: t.String(),
  },
  {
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
    description: 'Redemption.',
  },
)

export const ReorganizationStockMovementSchema = t.Object(
  {
    cusip: t.String(),
    isin: t.Optional(t.String()),
    new_rate: t.Number({ format: 'double' }),
    source_rate: t.Number({ format: 'double' }),
    symbol: t.String(),
  },
  { description: 'A stock allocation leg in a reorganization.' },
)

export const ReorganizationSchema = t.Object(
  {
    cash_rate: t.Optional(t.Number({ format: 'double' })),
    currency: t.Optional(CurrencySchema),
    cusip: t.String(),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    isin: t.Optional(t.String()),
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    stock_movements: t.Optional(t.Array(ReorganizationStockMovementSchema)),
    symbol: t.String(),
  },
  { description: 'Reorganization (cash and/or multiple stock allocations).' },
)

export const ReverseSplitSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    new_cusip: t.String(),
    new_isin: t.Optional(IsinSchema),
    new_rate: t.Number({ format: 'double' }),
    new_symbol: t.Optional(
      t.String({
        description:
          'The post-split ticker. Empty when the reverse split does not change the\nticker (the most common case); only populated when the issuer assigns a\ndifferent symbol after the split.\n',
      }),
    ),
    old_cusip: t.String(),
    old_isin: t.Optional(IsinSchema),
    old_rate: t.Number({ format: 'double' }),
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: t.Optional(RecordDateSchema),
    symbol: t.String(),
  },
  {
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
    description: 'Reverse split.',
  },
)

export const RightsDistributionSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    ex_date: ExDateSchema,
    expiration_date: t.Optional(ExpirationDateSchema),
    id: CaIdSchema,
    new_cusip: t.String(),
    new_isin: t.Optional(IsinSchema),
    new_symbol: t.String(),
    payable_date: PayableDateSchema,
    process_date: ProcessDateSchema,
    rate: t.Number({ format: 'double' }),
    record_date: t.Optional(RecordDateSchema),
    source_cusip: t.String(),
    source_isin: t.Optional(IsinSchema),
    source_symbol: t.String(),
  },
  {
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
    description: 'Rights distribution.',
  },
)

export const SpinOffSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    due_bill_redemption_date: t.Optional(DueBillRedemptionDateSchema),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    new_cusip: t.String(),
    new_isin: t.Optional(IsinSchema),
    new_rate: t.Number({ format: 'double' }),
    new_symbol: t.String(),
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    record_date: t.Optional(RecordDateSchema),
    source_cusip: t.String(),
    source_isin: t.Optional(IsinSchema),
    source_rate: t.Number({ format: 'double' }),
    source_symbol: t.String(),
  },
  {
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
    description: 'Spin-off.',
  },
)

export const StockAndCashMergerSchema = t.Object(
  {
    acquiree_cusip: t.String(),
    acquiree_isin: t.Optional(IsinSchema),
    acquiree_rate: t.Number({ format: 'double' }),
    acquiree_symbol: t.String(),
    acquirer_cusip: t.String(),
    acquirer_isin: t.Optional(IsinSchema),
    acquirer_rate: t.Number({ format: 'double' }),
    acquirer_symbol: t.String(),
    cash_rate: t.Number({ format: 'double' }),
    currency: t.Optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
  },
  {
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
    description: 'Stock and cash merger.',
  },
)

export const StockDividendSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    cusip: t.String(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: t.Optional(IsinSchema),
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
    rate: t.Number({ format: 'double' }),
    record_date: t.Optional(RecordDateSchema),
    symbol: t.String(),
  },
  {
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
    description: 'Stock dividend.',
  },
)

export const StockMergerSchema = t.Object(
  {
    acquiree_cusip: t.String(),
    acquiree_isin: t.Optional(IsinSchema),
    acquiree_rate: t.Number({ format: 'double' }),
    acquiree_symbol: t.String(),
    acquirer_cusip: t.String(),
    acquirer_isin: t.Optional(IsinSchema),
    acquirer_rate: t.Number({ format: 'double' }),
    acquirer_symbol: t.String(),
    currency: t.Optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
  },
  {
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
    description: 'Stock merger.',
  },
)

export const UnitSplitSchema = t.Object(
  {
    alternate_cusip: t.String(),
    alternate_isin: t.Optional(IsinSchema),
    alternate_rate: t.Number({ format: 'double' }),
    alternate_symbol: t.String(),
    currency: t.Optional(CurrencySchema),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    new_cusip: t.String(),
    new_isin: t.Optional(IsinSchema),
    new_rate: t.Number({ format: 'double' }),
    new_symbol: t.String(),
    old_cusip: t.String(),
    old_isin: t.Optional(IsinSchema),
    old_rate: t.Number({ format: 'double' }),
    old_symbol: t.String(),
    payable_date: t.Optional(PayableDateSchema),
    process_date: ProcessDateSchema,
  },
  {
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
    description: 'Unit split.',
  },
)

export const WorthlessRemovalSchema = t.Object(
  {
    currency: t.Optional(CurrencySchema),
    cusip: t.String(),
    id: CaIdSchema,
    isin: t.Optional(IsinSchema),
    process_date: ProcessDateSchema,
    symbol: t.String(),
  },
  {
    examples: [
      {
        cusip: '078771300',
        id: '106c2149-ee04-4d2e-a943-98dbb4d21a3c',
        process_date: '2024-12-19',
        symbol: 'BLPH',
      },
    ],
    description: 'Worthless removal.',
  },
)

export const CorporateActionsSchema = t.Object({
  capital_gains_distributions: t.Optional(t.Array(CapitalGainsDistributionSchema)),
  cash_dividends: t.Optional(t.Array(CashDividendSchema)),
  cash_mergers: t.Optional(t.Array(CashMergerSchema)),
  forward_splits: t.Optional(t.Array(ForwardSplitSchema)),
  name_changes: t.Optional(t.Array(NameChangeSchema)),
  partial_calls: t.Optional(t.Array(PartialCallSchema)),
  redemptions: t.Optional(t.Array(RedemptionSchema)),
  reorganizations: t.Optional(t.Array(ReorganizationSchema)),
  reverse_splits: t.Optional(t.Array(ReverseSplitSchema)),
  rights_distributions: t.Optional(t.Array(RightsDistributionSchema)),
  spin_offs: t.Optional(t.Array(SpinOffSchema)),
  stock_and_cash_mergers: t.Optional(t.Array(StockAndCashMergerSchema)),
  stock_dividends: t.Optional(t.Array(StockDividendSchema)),
  stock_mergers: t.Optional(t.Array(StockMergerSchema)),
  unit_splits: t.Optional(t.Array(UnitSplitSchema)),
  worthless_removals: t.Optional(t.Array(WorthlessRemovalSchema)),
})

export const NextPageTokenSchema = t.Union([
  t.String({ description: 'Pagination token for the next page.' }),
  t.Null(),
])

export const CorporateActionsRespSchema = t.Object({
  corporate_actions: CorporateActionsSchema,
  next_page_token: NextPageTokenSchema,
})

export const TimestampSchema = t.Date({
  description: 'Timestamp in RFC-3339 format with nanosecond precision.',
})

export const CryptoBarSchema = t.Object(
  {
    c: t.Number({ format: 'double', description: 'Closing price.' }),
    h: t.Number({ format: 'double', description: 'High price.' }),
    l: t.Number({ format: 'double', description: 'Low price.' }),
    n: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Trade count in the bar.',
    }),
    o: t.Number({ format: 'double', description: 'Opening price.' }),
    t: TimestampSchema,
    v: t.Number({ format: 'double', description: 'Bar volume.' }),
    vw: t.Number({ format: 'double', description: 'Volume weighted average price.' }),
  },
  {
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
    description: 'OHLC aggregate of all the trades in a given interval.',
  },
)

export const CryptoBarsRespSchema = t.Object({
  bars: t.Record(t.String(), t.Array(CryptoBarSchema)),
  next_page_token: NextPageTokenSchema,
})

export const CryptoHistoricalLocSchema = t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
  description: 'Crypto location from where the historical market data is retrieved.',
  default: undefined,
})

export const CryptoLatestBarsRespSchema = t.Object({ bars: t.Record(t.String(), CryptoBarSchema) })

export const CryptoLatestLocSchema = t.UnionEnum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'], {
  description: 'Crypto location from where the latest market data is retrieved.',
  default: undefined,
})

export const CryptoOrderbookEntrySchema = t.Object(
  {
    p: t.Number({ format: 'double', description: 'Price.' }),
    s: t.Number({ format: 'double', description: 'Size.' }),
  },
  { examples: [{ p: 20846, s: 0.1902 }], description: 'A single entry in a crypto orderbook.' },
)

export const CryptoOrderbookSchema = t.Object(
  {
    a: t.Array(CryptoOrderbookEntrySchema),
    b: t.Array(CryptoOrderbookEntrySchema),
    t: TimestampSchema,
  },
  {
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
    description: 'Snapshot of the orderbook.',
  },
)

export const CryptoLatestOrderbooksRespSchema = t.Object({
  orderbooks: t.Record(t.String(), CryptoOrderbookSchema),
})

export const CryptoQuoteSchema = t.Object(
  {
    ap: t.Number({ format: 'double', description: 'Ask price.' }),
    as: t.Number({
      format: 'double',
      description: 'Ask size in the base asset (left side of the pair), with no lot multiplier.',
    }),
    bp: t.Number({ format: 'double', description: 'Bid price.' }),
    bs: t.Number({
      format: 'double',
      description: 'Bid size in the base asset (left side of the pair), with no lot multiplier.',
    }),
    t: TimestampSchema,
  },
  {
    examples: [{ ap: 29059, as: 3.252, bp: 29058, bs: 0.3544, t: '2022-05-26T11:47:18.44347136Z' }],
    description: 'The best bid and ask information for a given security.',
  },
)

export const CryptoLatestQuotesRespSchema = t.Object({
  quotes: t.Record(t.String(), CryptoQuoteSchema),
})

export const CryptoTakerSideSchema = t.UnionEnum(['B', 'S', '-'], {
  description: 'Taker side: B for buyer, S for seller, or - when the side is unknown.\n',
  default: undefined,
})

export const CryptoTradeSchema = t.Object(
  {
    i: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Trade ID.' }),
    p: t.Number({ format: 'double', description: 'Trade price.' }),
    s: t.Number({ format: 'double', description: 'Trade size.' }),
    t: TimestampSchema,
    tks: CryptoTakerSideSchema,
  },
  {
    examples: [{ i: 31455277, p: 29798, s: 0.1209, t: '2022-05-18T12:00:05.225055Z', tks: 'S' }],
    description: 'A crypto trade.',
  },
)

export const CryptoLatestTradesRespSchema = t.Object({
  trades: t.Record(t.String(), CryptoTradeSchema),
})

export const CryptoQuotesRespSchema = t.Object({
  next_page_token: NextPageTokenSchema,
  quotes: t.Record(t.String(), t.Array(CryptoQuoteSchema)),
})

export const CryptoSnapshotSchema = t.Object(
  {
    dailyBar: t.Optional(CryptoBarSchema),
    latestQuote: t.Optional(CryptoQuoteSchema),
    latestTrade: t.Optional(CryptoTradeSchema),
    minuteBar: t.Optional(CryptoBarSchema),
    prevDailyBar: t.Optional(CryptoBarSchema),
  },
  {
    description:
      'A snapshot provides the latest trade, latest quote, latest minute bar, latest daily bar and previous daily bar.\n',
  },
)

export const CryptoSnapshotsRespSchema = t.Object({
  snapshots: t.Record(t.String(), CryptoSnapshotSchema),
})

export const CryptoTradesRespSchema = t.Object({
  next_page_token: NextPageTokenSchema,
  trades: t.Record(t.String(), t.Array(CryptoTradeSchema)),
})

export const DataQualitySchema = t.UnionEnum(['complete', 'all'], {
  description:
    'Controls which corporate actions are returned based on data quality.\n\n- `complete` (default): exclude corporate actions that are still missing required\n  fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed.\n  Already-processed corporate actions are always included, even if they would\n  otherwise be considered incomplete.\n- `all`: return matching corporate actions regardless of field completeness.\n',
  default: 'complete',
})

export const DateSchema = t.Date({ description: 'Date in RFC-3339.' })

export const FixedIncomePriceSchema = t.Object(
  {
    p: t.Number({ format: 'double', description: 'Price' }),
    t: TimestampSchema,
    ytm: t.Optional(t.Number({ format: 'double', description: 'Yield to maturity.' })),
    ytw: t.Optional(t.Number({ format: 'double', description: 'Yield to worst.' })),
  },
  {
    examples: [{ p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 }],
    description: 'The price of the instrument as a percentage of its par value.',
  },
)

export const FixedIncomeLatestPricesRespSchema = t.Object(
  { prices: t.Record(t.String(), FixedIncomePriceSchema) },
  {
    examples: [
      {
        prices: {
          US912797KJ59: { p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 },
        },
      },
    ],
    description: 'Latest fixed-income prices keyed by ISIN.',
  },
)

export const FixedIncomeQuoteSchema = t.Object(
  {
    ams: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Best ask minimum trade size in par value.',
    }),
    ap: t.Number({
      format: 'double',
      description: 'Best ask price. 0 means there is no active ask.',
    }),
    as: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Best ask size in par value. 0 means there is no active ask.',
    }),
    aytm: t.Number({ format: 'double', description: 'Best ask yield to maturity.' }),
    aytw: t.Number({ format: 'double', description: 'Best ask yield to worst.' }),
    bms: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Best bid minimum trade size in par value.',
    }),
    bp: t.Number({
      format: 'double',
      description: 'Best bid price. 0 means there is no active bid.',
    }),
    bs: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Best bid size in par value. 0 means there is no active bid.',
    }),
    bytm: t.Number({ format: 'double', description: 'Best bid yield to maturity.' }),
    bytw: t.Number({ format: 'double', description: 'Best bid yield to worst.' }),
    t: TimestampSchema,
  },
  {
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
    description:
      'The best bid and ask information for a given fixed income security. A value of 0 means there is no active bid or ask for that field.\n',
  },
)

export const FixedIncomeLatestQuotesRespSchema = t.Object(
  { quotes: t.Record(t.String(), FixedIncomeQuoteSchema) },
  {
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
    description: 'Latest fixed-income best bid and ask quotes keyed by ISIN.',
  },
)

export const MarketTypeSchema = t.UnionEnum(['stocks', 'crypto'], {
  description: 'Market type (stocks or crypto).',
  default: undefined,
})

export const MostActiveSchema = t.Object(
  {
    symbol: t.String(),
    trade_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Cumulative trade count for the current trading day.',
    }),
    volume: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Cumulative volume for the current trading day.',
    }),
  },
  {
    examples: [{ symbol: 'AAPL', trade_count: 639626, volume: 122709184 }],
    description: 'A stock that is most active by either volume or trade count.',
  },
)

export const MostActivesRespSchema = t.Object({
  last_updated: t.String({
    description:
      'Time when the most actives were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
  }),
  most_actives: t.Array(MostActiveSchema, { description: 'List of top N most active symbols.' }),
})

export const MoverSchema = t.Object(
  {
    change: t.Number({ format: 'double', description: 'Difference in change for the day.' }),
    percent_change: t.Number({
      format: 'double',
      description: 'Percentage difference change for the day.',
    }),
    price: t.Number({ format: 'double', description: 'Current price of market moving asset.' }),
    symbol: t.String({ description: 'Symbol of market moving asset.' }),
  },
  {
    examples: [{ change: 2.46, percent_change: 145.56, price: 4.15, symbol: 'AGRI' }],
    title: 'Mover',
    description: 'A symbol whose price moved significantly.',
  },
)

export const MoversRespSchema = t.Object(
  {
    gainers: t.Array(MoverSchema, { description: 'List of top N gainers.' }),
    last_updated: t.String({
      description:
        'Time when the movers were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
    }),
    losers: t.Array(MoverSchema, { description: 'List of top N losers.' }),
    market_type: MarketTypeSchema,
  },
  { description: 'Contains list of market movers.' },
)

export const NewsImageSchema = t.Object(
  {
    size: t.UnionEnum(['thumb', 'small', 'large'], {
      examples: ['thumb'],
      description: 'Possible values for size are thumb, small and large.',
      default: undefined,
    }),
    url: t.String({ format: 'uri', minLength: 1, description: 'URL to image from news article.' }),
  },
  {
    description:
      'A model representing images for a news article. Simply a URL to the image along with a size parameter suggesting the display size of the image.',
  },
)

export const NewsSchema = t.Object(
  {
    author: t.String({ description: 'Original author of news article (may be empty).' }),
    content: t.String({
      description: 'Content of the news article (might contain HTML, may be empty).',
    }),
    created_at: t.Date({ description: 'Date article was created (RFC-3339).' }),
    headline: t.String({ minLength: 1, description: 'Headline or title of the article.' }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'News article ID.' }),
    images: t.Array(NewsImageSchema, {
      uniqueItems: true,
      description: 'List of images (URLs) related to given article (may be empty).',
    }),
    source: t.String({ minLength: 1, description: 'Source from which the news originated.' }),
    summary: t.String({
      description:
        'Summary text for the article (may be first sentence of content or may be empty).',
    }),
    symbols: t.Array(t.String(), { description: 'List of related or mentioned symbols.' }),
    updated_at: t.Date({ description: 'Date article was updated (RFC-3339).' }),
    url: t.Optional(
      t.Union([
        t.String({ format: 'uri', description: 'URL of article (if applicable).' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Model representing a news article.' },
)

export const NewsRespSchema = t.Object({
  news: t.Array(NewsSchema),
  next_page_token: NextPageTokenSchema,
})

export const OptionBarSchema = t.Object(
  {
    c: t.Number({ format: 'double', description: 'Closing price.' }),
    h: t.Number({ format: 'double', description: 'High price.' }),
    l: t.Number({ format: 'double', description: 'Low price.' }),
    n: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Trade count in the bar.',
    }),
    o: t.Number({ format: 'double', description: 'Opening price.' }),
    t: TimestampSchema,
    v: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Bar volume.' }),
    vw: t.Number({ format: 'double', description: 'Volume weighted average price.' }),
  },
  {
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
    description: 'OHLC aggregate of all the trades in a given interval.',
  },
)

export const OptionBarsRespSchema = t.Object({
  bars: t.Record(t.String(), t.Array(OptionBarSchema)),
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
})

export const OptionConditionsSchema = t.Record(t.String(), t.String(), {
  examples: [
    {
      a: 'SLAN - Single Leg Auction Non ISO',
      e: 'SLFT - Single Leg Floor Trade',
      g: 'MLAT - Multi Leg Auction',
    },
  ],
})

export const OptionExchangesSchema = t.Record(t.String(), t.String(), {
  examples: [{ A: 'NYSE American Options', Q: 'Nasdaq Options' }],
})

export const OptionFeedSchema = t.UnionEnum(['opra', 'indicative'], { default: 'opra' })

export const OptionGreeksSchema = t.Object(
  {
    delta: t.Number({ format: 'double' }),
    gamma: t.Number({ format: 'double' }),
    rho: t.Number({ format: 'double' }),
    theta: t.Number({ format: 'double' }),
    vega: t.Number({ format: 'double' }),
  },
  { description: 'The greeks for the contract calculated using the Black-Scholes model.' },
)

export const OptionQuoteSchema = t.Object(
  {
    ap: t.Number({ format: 'double', description: 'Ask price.' }),
    as: t.Integer({ format: 'uint32', maximum: 9007199254740991, description: 'Ask size.' }),
    ax: t.String({ description: 'Ask exchange.' }),
    bp: t.Number({ format: 'double', description: 'Bid price.' }),
    bs: t.Integer({ format: 'uint32', maximum: 9007199254740991, description: 'Bid size.' }),
    bx: t.String({ description: 'Bid exchange.' }),
    c: t.String({ description: 'Quote condition.' }),
    t: TimestampSchema,
  },
  {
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
    description: 'The best bid and ask information for a given option.\n',
  },
)

export const OptionLatestQuotesRespSchema = t.Object({
  quotes: t.Record(t.String(), OptionQuoteSchema),
})

export const OptionTradeSchema = t.Object(
  {
    c: t.String({ description: 'Trade condition.' }),
    p: t.Number({ format: 'double', description: 'Trade price.' }),
    s: t.Integer({ format: 'uint32', maximum: 9007199254740991, description: 'Trade size.' }),
    t: TimestampSchema,
    x: t.String(),
  },
  {
    examples: [{ c: 'I', p: 0.37, s: 1, t: '2024-01-18T15:03:44.56339456Z', x: 'B' }],
    description: 'An option trade.',
  },
)

export const OptionLatestTradesRespSchema = t.Object({
  trades: t.Record(t.String(), OptionTradeSchema),
})

export const OptionSnapshotSchema = t.Object(
  {
    dailyBar: t.Optional(OptionBarSchema),
    greeks: t.Optional(OptionGreeksSchema),
    impliedVolatility: t.Optional(
      t.Number({
        format: 'double',
        description: 'Implied volatility calculated using the Black-Scholes model.',
      }),
    ),
    latestQuote: t.Optional(OptionQuoteSchema),
    latestTrade: t.Optional(OptionTradeSchema),
    minuteBar: t.Optional(OptionBarSchema),
    prevDailyBar: t.Optional(OptionBarSchema),
  },
  { description: 'A snapshot provides the latest trade and latest quote.' },
)

export const OptionSnapshotsRespSchema = t.Object({
  next_page_token: NextPageTokenSchema,
  snapshots: t.Record(t.String(), OptionSnapshotSchema),
})

export const OptionTradesRespSchema = t.Object({
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
  trades: t.Record(t.String(), t.Array(OptionTradeSchema)),
})

export const RegionSchema = t.UnionEnum(['us', 'non_us', 'all'], {
  description:
    'The region to filter corporate actions by.\n\n- `us`: only US corporate actions\n- `non_us`: only non-US corporate actions\n- `all`: both US and non-US corporate actions\n',
  default: 'us',
})

export const SortSchema = t.UnionEnum(['asc', 'desc'], {
  description: 'Sort data in ascending or descending order.',
  default: 'asc',
})

export const StockAdjustmentSchema = t.UnionEnum(['raw', 'split', 'dividend', 'spin-off', 'all'], {
  description: 'One adjustment applied to historical stock bars.',
  default: undefined,
})

export const StockAuctionSchema = t.Object(
  {
    c: t.String({
      description:
        'The condition flag indicating that this is an auction. See `v2/stocks/meta/conditions/trade` for more details.\n',
    }),
    p: t.Number({ format: 'double', description: 'Auction price.' }),
    s: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Auction trade size.' }),
    ),
    t: TimestampSchema,
    x: t.String({ description: 'Exchange code. See `v2/stocks/meta/exchanges` for more details.' }),
  },
  {
    examples: [{ c: 'O', p: 135, t: '2022-10-13T13:30:01.688322951Z', x: 'Q' }],
    description: 'An auction\n',
  },
)

export const StockAuctionFeedSchema = t.String({ default: 'sip' })

export const StockDailyAuctionsSchema = t.Object(
  {
    c: t.Array(StockAuctionSchema, {
      description:
        'Closing auctions. Every price / exchange / condition triplet is only shown once, with its earliest timestamp.',
    }),
    d: DateSchema,
    o: t.Array(StockAuctionSchema, { description: 'Opening auctions.' }),
  },
  { description: 'Opening and closing auction prices for a given day.\n' },
)

export const StockAuctionsRespSchema = t.Object({
  auctions: t.Record(t.String(), t.Array(StockDailyAuctionsSchema)),
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
})

export const StockAuctionsRespSingleSchema = t.Object({
  auctions: t.Array(StockDailyAuctionsSchema),
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
  symbol: t.String(),
})

export const StockBarSchema = t.Object(
  {
    c: t.Number({ format: 'double', description: 'Closing price.' }),
    h: t.Number({ format: 'double', description: 'High price.' }),
    l: t.Number({ format: 'double', description: 'Low price.' }),
    n: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Trade count in the bar.',
    }),
    o: t.Number({ format: 'double', description: 'Opening price.' }),
    t: TimestampSchema,
    v: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Bar volume.' }),
    vw: t.Number({ format: 'double', description: 'Volume weighted average price.' }),
  },
  {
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
    description: 'OHLC aggregate of all the trades in a given interval.\n',
  },
)

export const StockBarsRespSchema = t.Object({
  bars: t.Record(t.String(), t.Array(StockBarSchema)),
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
})

export const StockBarsRespSingleSchema = t.Object({
  bars: t.Array(StockBarSchema),
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
  symbol: t.String(),
})

export const StockConditionsSchema = t.Record(t.String(), t.String(), {
  examples: [{ '@': 'Regular Sale', A: 'Acquisition', B: 'Bunched Trade' }],
})

export const StockExchangesSchema = t.Record(t.String(), t.String(), {
  examples: [{ N: 'New York Stock Exchange', V: 'IEX' }],
})

export const StockHistoricalFeedSchema = t.UnionEnum(['iex', 'otc', 'sip', 'boats'], {
  default: 'sip',
})

export const StockLatestBarsRespSchema = t.Object({
  bars: t.Record(t.String(), StockBarSchema),
  currency: t.Optional(t.String()),
})

export const StockLatestBarsRespSingleSchema = t.Object({
  bar: StockBarSchema,
  currency: t.Optional(t.String()),
  symbol: t.String(),
})

export const StockLatestFeedSchema = t.UnionEnum(
  ['delayed_sip', 'iex', 'otc', 'sip', 'boats', 'overnight'],
  { default: undefined },
)

export const StockTapeSchema = t.UnionEnum(['A', 'B', 'C', 'N', 'O'], {
  description:
    '- A: New York Stock Exchange\n- B: NYSE Arca, Bats, IEX and other regional exchanges\n- C: NASDAQ\n- N: Overnight\n- O: OTC\n',
  default: undefined,
})

export const StockQuoteSchema = t.Object(
  {
    ap: t.Number({
      format: 'double',
      description: 'Ask price. 0 means the security has no active ask.',
    }),
    as: t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Ask size in shares (round lots prior to November 3, 2025).',
    }),
    ax: t.String({ description: 'Ask exchange. See `v2/stocks/meta/exchanges` for more details.' }),
    bp: t.Number({
      format: 'double',
      description: 'Bid price. 0 means the security has no active bid.',
    }),
    bs: t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'Bid size in shares (round lots prior to November 3, 2025).',
    }),
    bx: t.String({ description: 'Bid exchange. See `v2/stocks/meta/exchanges` for more details.' }),
    c: t.Array(t.String(), {
      description:
        'Condition flags. See `v2/stocks/meta/conditions/quote` for more details. If the array contains one flag, it applies to both the bid and ask. If the array contains two flags, the first one applies to the bid and the second one to the ask.\n',
    }),
    t: TimestampSchema,
    z: StockTapeSchema,
  },
  {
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
    description: 'The best bid and ask information for a given security.',
  },
)

export const StockLatestQuotesRespSchema = t.Object({
  currency: t.Optional(t.String()),
  quotes: t.Record(t.String(), StockQuoteSchema),
})

export const StockLatestQuotesRespSingleSchema = t.Object({
  currency: t.Optional(t.String()),
  quote: StockQuoteSchema,
  symbol: t.String(),
})

export const StockTradeUpdateSchema = t.UnionEnum(['canceled', 'incorrect', 'corrected'], {
  description:
    "Update to the trade. This field is optional, if it's missing, the trade is valid. Otherwise, it can have these values:\n - canceled: indicates that the trade has been canceled\n - incorrect: indicates that the trade has been corrected and the given trade is no longer valid\n - corrected: indicates that this trade is the correction of a previous (incorrect) trade\n",
  default: undefined,
})

export const StockTradeSchema = t.Object(
  {
    c: t.Array(t.String(), {
      description: 'Condition flags. See `v2/stocks/meta/conditions/trade` for more details.',
    }),
    i: t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      description: 'Trade ID sent by the exchange.',
    }),
    p: t.Number({ format: 'double', description: 'Trade price.' }),
    s: t.Integer({ format: 'uint32', maximum: 9007199254740991, description: 'Trade size.' }),
    t: TimestampSchema,
    u: t.Optional(StockTradeUpdateSchema),
    x: t.String({ description: 'Exchange code. See `v2/stocks/meta/exchanges` for more details.' }),
    z: StockTapeSchema,
  },
  {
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
    description: 'A stock trade.',
  },
)

export const StockLatestTradesRespSchema = t.Object({
  currency: t.Optional(t.String()),
  trades: t.Record(t.String(), StockTradeSchema),
})

export const StockLatestTradesRespSingleSchema = t.Object({
  currency: t.Optional(t.String()),
  symbol: t.String(),
  trade: StockTradeSchema,
})

export const StockQuotesRespSchema = t.Object({
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
  quotes: t.Record(t.String(), t.Array(StockQuoteSchema)),
})

export const StockQuotesRespSingleSchema = t.Object({
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
  quotes: t.Array(StockQuoteSchema),
  symbol: t.String(),
})

export const StockSnapshotSchema = t.Object(
  {
    dailyBar: t.Optional(StockBarSchema),
    latestQuote: t.Optional(StockQuoteSchema),
    latestTrade: t.Optional(StockTradeSchema),
    minuteBar: t.Optional(StockBarSchema),
    prevDailyBar: t.Optional(StockBarSchema),
  },
  {
    description:
      'A snapshot provides the latest trade, latest quote, latest minute bar, current daily bar and previous daily bar.\n',
  },
)

export const StockSnapshotsRespSchema = t.Record(t.String(), StockSnapshotSchema)

export const StockSnapshotsRespSingleSchema = t.Intersect([
  StockSnapshotSchema,
  t.Object({ currency: t.Optional(t.String()), symbol: t.Optional(t.String()) }),
])

export const StockTradesRespSchema = t.Object({
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
  trades: t.Record(t.String(), t.Array(StockTradeSchema)),
})

export const StockTradesRespSingleSchema = t.Object({
  currency: t.Optional(t.String()),
  next_page_token: NextPageTokenSchema,
  symbol: t.String(),
  trades: t.Array(StockTradeSchema),
})

export const StockV3BarSchema = t.Object(
  {
    c: t.String({
      description: 'Price of the last trade in the bar, in the native quotation currency.',
    }),
    h: t.String({
      description: 'Highest trade price in the bar, in the native quotation currency.',
    }),
    l: t.String({
      description: 'Lowest trade price in the bar, in the native quotation currency.',
    }),
    n: t.String({ description: 'Number of trades in the bar.' }),
    o: t.String({
      description: 'Price of the first trade in the bar, in the native quotation currency.',
    }),
    t: TimestampSchema,
    v: t.String({ description: 'Number of shares traded in the bar.' }),
    vw: t.String({
      description:
        'Volume-weighted average price of the trades in the bar, in the native quotation currency.',
    }),
  },
  {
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
    description:
      'OHLC aggregate of trades in an interval.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nBars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  },
)

export const StockV3BarsRespSchema = t.Object({
  bars: t.Record(t.String(), t.Array(StockV3BarSchema), {
    description: 'Bars keyed by symbol (`TICKER:MIC`).',
  }),
  next_page_token: NextPageTokenSchema,
})

export const StockV3HistoricalFeedSchema = t.UnionEnum(
  ['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'],
  { default: undefined },
)

export const StockV3LatestBarsRespSchema = t.Object({
  bars: t.Record(t.String(), StockV3BarSchema, {
    description: 'The latest minute bars keyed by symbol (`TICKER:MIC`).',
  }),
})

export const StockV3LatestFeedSchema = t.UnionEnum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'], {
  default: undefined,
})

export const StockV3QuoteSchema = t.Object(
  {
    ap: t.String({ description: 'Best ask price, in the native quotation currency.' }),
    as: t.String({ description: 'Number of shares available at the best ask price.' }),
    bp: t.String({ description: 'Best bid price, in the native quotation currency.' }),
    bs: t.String({ description: 'Number of shares available at the best bid price.' }),
    t: TimestampSchema,
  },
  {
    examples: [
      { ap: '57.84', as: '260', bp: '57.82', bs: '520', t: '2026-09-24T13:30:00.041325568Z' },
    ],
    description: 'The best bid and offer (BBO) for the symbol.\n',
  },
)

export const StockV3LatestQuotesRespSchema = t.Object({
  quotes: t.Record(t.String(), StockV3QuoteSchema, {
    description: 'The latest quotes keyed by symbol (`TICKER:MIC`).',
  }),
})

export const StockV3TradeSchema = t.Object(
  {
    i: t.Optional(
      t.String({ description: 'Trade ID. Omitted when the venue does not publish one.' }),
    ),
    m: t.String({
      description:
        'MIC of the execution venue that published the print. It can differ from the listing MIC in the symbol.',
    }),
    p: t.String({ description: 'Trade price, in the native quotation currency.' }),
    s: t.String({ description: 'Number of shares traded.' }),
    t: TimestampSchema,
  },
  {
    examples: [
      { i: '1', m: 'XETR', p: '57.84', s: '120', t: '2026-09-24T13:30:00.086175744Z' },
      { m: 'CEUX', p: '57.84', s: '45', t: '2026-09-24T13:30:01.244839680Z' },
    ],
    description:
      'A trade print published by an execution venue.\nTrades may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  },
)

export const StockV3LatestTradesRespSchema = t.Object({
  trades: t.Record(t.String(), StockV3TradeSchema, {
    description: 'The latest trades keyed by symbol (`TICKER:MIC`).',
  }),
})

export const StockV3QuotesRespSchema = t.Object({
  next_page_token: NextPageTokenSchema,
  quotes: t.Record(t.String(), t.Array(StockV3QuoteSchema), {
    description: 'Quotes keyed by symbol (`TICKER:MIC`).',
  }),
})

export const StockV3SnapshotSchema = t.Object(
  {
    daily_bar: t.Optional(StockV3BarSchema),
    latest_quote: t.Optional(StockV3QuoteSchema),
    latest_trade: t.Optional(StockV3TradeSchema),
    minute_bar: t.Optional(StockV3BarSchema),
    prev_daily_bar: t.Optional(StockV3BarSchema),
  },
  {
    description:
      'The latest trade, latest quote, minute bar, current daily bar, and previous daily bar for one symbol.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nTrades and bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  },
)

export const StockV3SnapshotsRespSchema = t.Object({
  snapshots: t.Record(t.String(), StockV3SnapshotSchema, {
    description: 'Snapshots keyed by symbol (`TICKER:MIC`).',
  }),
})

export const StockV3TradesRespSchema = t.Object({
  next_page_token: NextPageTokenSchema,
  trades: t.Record(t.String(), t.Array(StockV3TradeSchema), {
    description: 'Trades keyed by symbol (`TICKER:MIC`).',
  }),
})
