import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CaIdSchema = z
  .uuid()
  .meta({ description: 'The internal Alpaca identifier of the corporate action.' })

export type CaId = z.infer<typeof CaIdSchema>

export const ProcessDateSchema = z.iso
  .date()
  .meta({ description: 'The date when the corporate action is processed by Alpaca.' })

export type ProcessDate = z.infer<typeof ProcessDateSchema>

export const CaEventBaseSchema = z
  .object({ id: CaIdSchema, process_date: ProcessDateSchema })
  .meta({
    description:
      'Common fields present on every `ca` payload regardless of `event_type`.\nNot meant to be referenced directly by clients -- it exists so each\nper-type payload schema (`ca_event_cash_dividend`, `ca_event_forward_split`,\n...) can `allOf`-compose it instead of restating `id` and `process_date`.\nThis makes the "always present" invariant structural (guaranteed by the\nschema) rather than emergent from repetition, and matches the "Common `ca`\nfields" section of the event-streaming Corporate Actions SSE design doc.\n',
  })

export type CaEventBase = z.infer<typeof CaEventBaseSchema>

export const CurrencySchema = z
  .string()
  .meta({
    description:
      'The ISO 4217 currency code associated with the corporate action.\nEmpty value can mean USD, non-applicable (e.g. for name changes) or unknown\n(can change later to a valid currency).\n',
  })

export type Currency = z.infer<typeof CurrencySchema>

export const ExDateSchema = z.iso
  .date()
  .meta({ description: 'The ex-date marks the cutoff point for shareholders to be credited.' })

export type ExDate = z.infer<typeof ExDateSchema>

export const IsinSchema = z
  .string()
  .meta({
    description:
      'International Securities Identification Number (ISIN) as defined by ISO 6166.\nMay be empty for US corporate actions.\n',
  })

export type Isin = z.infer<typeof IsinSchema>

export const PayableDateSchema = z.iso
  .date()
  .meta({ description: 'The date when the corporate action benefit is paid or distributed.' })

export type PayableDate = z.infer<typeof PayableDateSchema>

export const RecordDateSchema = z.iso
  .date()
  .meta({ description: 'The date shareholders must own shares to receive the benefit.' })

export type RecordDate = z.infer<typeof RecordDateSchema>

export const CaEventCapitalGainsDistributionSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      cusip: z.string().meta({ description: 'CUSIP of the security.' }),
      ex_date: ExDateSchema,
      isin: IsinSchema.exactOptional(),
      long_term_rate: z
        .string()
        .meta({
          description: 'Long-term capital-gains payment per share, as a decimal string.',
          examples: ['1.4372'],
        })
        .exactOptional(),
      payable_date: PayableDateSchema.exactOptional(),
      record_date: RecordDateSchema.exactOptional(),
      short_term_rate: z
        .string()
        .meta({
          description: 'Short-term capital-gains payment per share, as a decimal string.',
          examples: ['0.1051'],
        })
        .exactOptional(),
      symbol: z.string().meta({ description: 'Ticker paying the distribution.' }),
    }),
  )
  .meta({
    description:
      'Capital-gains distribution payload delivered when\n`event_type == capital_gains_distribution_corporateaction_event`. Every\ndecimal field is emitted as a JSON string to preserve precision on the\nwire. At least one of `long_term_rate` / `short_term_rate` is present;\ncombined distributions carry both.\n',
  })

export type CaEventCapitalGainsDistribution = z.infer<typeof CaEventCapitalGainsDistributionSchema>

export const CaEventCashDividendSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      cusip: z.string().meta({ description: 'CUSIP of the security.' }),
      due_bill_off_date: z.iso
        .date()
        .meta({ description: 'End of the due-bill period.' })
        .exactOptional(),
      due_bill_on_date: z.iso
        .date()
        .meta({ description: 'Start of the due-bill period.' })
        .exactOptional(),
      ex_date: ExDateSchema,
      foreign: z.boolean().meta({ description: '`true` if the issuer is not US-based.' }),
      isin: IsinSchema.exactOptional(),
      payable_date: PayableDateSchema.exactOptional(),
      rate: z
        .string()
        .meta({ description: 'Cash paid per share, as a decimal string.', examples: ['0.24'] }),
      record_date: RecordDateSchema.exactOptional(),
      special: z
        .boolean()
        .meta({
          description:
            "`true` if this is a one-off dividend outside the issuer's regular\ndistribution schedule.\n",
        }),
      sub_type: z
        .enum(['interest', 'return_of_capital'])
        .meta({ description: 'Optional sub-classification of the dividend.' })
        .exactOptional(),
      symbol: z.string().meta({ description: 'Ticker paying the dividend.' }),
    }),
  )
  .meta({
    description:
      'Cash dividend payload delivered when\n`event_type == cash_dividend_corporateaction_event`. Corresponds to\n`cash_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventCashDividend = z.infer<typeof CaEventCashDividendSchema>

export const EffectiveDateSchema = z.iso
  .date()
  .meta({
    description: 'The effective date marks the cutoff point for shareholders to be credited.',
  })

export type EffectiveDate = z.infer<typeof EffectiveDateSchema>

export const CaEventCashMergerSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      acquiree_cusip: z.string().meta({ description: 'CUSIP of the company being bought.' }),
      acquiree_isin: IsinSchema.exactOptional(),
      acquiree_symbol: z
        .string()
        .meta({ description: 'Ticker being bought (will disappear after the merger).' }),
      acquirer_cusip: z.string().meta({ description: "Buyer's CUSIP." }).exactOptional(),
      acquirer_isin: IsinSchema.exactOptional(),
      acquirer_symbol: z
        .string()
        .meta({ description: "Buyer's ticker (the surviving company)." })
        .exactOptional(),
      currency: CurrencySchema.exactOptional(),
      effective_date: EffectiveDateSchema,
      payable_date: PayableDateSchema.exactOptional(),
      rate: z
        .string()
        .meta({
          description: 'Cash paid per share of the acquired company, as a decimal string.',
          examples: ['42.50'],
        }),
    }),
  )
  .meta({
    description:
      'Cash merger payload delivered when\n`event_type == cash_merger_corporateaction_event`. Corresponds to\n`cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventCashMerger = z.infer<typeof CaEventCashMergerSchema>

export const CaEventEquityPartialCallSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      cusip: z.string().meta({ description: 'CUSIP of the security.' }).exactOptional(),
      dividend_rate: z
        .string()
        .meta({
          description: 'Dividend rate associated with the called shares, as a decimal string.',
          examples: ['0.05'],
        })
        .exactOptional(),
      isin: IsinSchema.exactOptional(),
      lottery_date: z.iso
        .date()
        .meta({ description: 'When the lottery drawing happens.' })
        .exactOptional(),
      lottery_type: z
        .enum(['original', 'supplemental'])
        .meta({ description: 'How called shares were allocated among holders.' })
        .exactOptional(),
      payable_date: PayableDateSchema.exactOptional(),
      price: z
        .string()
        .meta({
          description: 'Price paid per called share, as a decimal string.',
          examples: ['15.00'],
        })
        .exactOptional(),
      record_date: RecordDateSchema.exactOptional(),
      results_publication_date: z.iso
        .date()
        .meta({ description: 'When the lottery results are published.' })
        .exactOptional(),
      symbol: z.string().meta({ description: 'Ticker being partially called.' }),
    }),
  )
  .meta({
    description:
      'Partial redemption of an equity issue where the issuer calls back only a\nfraction of outstanding shares -- typically allocated to holders via a\nlottery. Delivered when\n`event_type == equity_partial_call_corporateaction_event`. Corresponds to\n`partial_calls` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventEquityPartialCall = z.infer<typeof CaEventEquityPartialCallSchema>

export const DueBillRedemptionDateSchema = z.iso
  .date()
  .meta({ description: 'The date when due bill obligations are redeemed.' })

export type DueBillRedemptionDate = z.infer<typeof DueBillRedemptionDateSchema>

export const CaEventForwardSplitSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      cusip: z.string().meta({ description: 'CUSIP of the security.' }),
      due_bill_redemption_date: DueBillRedemptionDateSchema.exactOptional(),
      ex_date: ExDateSchema,
      isin: IsinSchema.exactOptional(),
      new_rate: z
        .string()
        .meta({ description: 'Shares after the split, as a decimal string.', examples: ['4'] }),
      old_rate: z
        .string()
        .meta({ description: 'Shares before the split, as a decimal string.', examples: ['1'] }),
      payable_date: PayableDateSchema.exactOptional(),
      record_date: RecordDateSchema.exactOptional(),
      symbol: z.string().meta({ description: 'Ticker being split.' }),
    }),
  )
  .meta({
    description:
      'Forward stock split payload delivered when\n`event_type == forward_split_corporateaction_event`. Corresponds to\n`forward_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventForwardSplit = z.infer<typeof CaEventForwardSplitSchema>

export const CaEventNameChangeSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      new_cusip: z.string().meta({ description: 'CUSIP after the change.' }),
      new_isin: IsinSchema.exactOptional(),
      new_symbol: z.string().meta({ description: 'Ticker after the change.' }),
      old_cusip: z.string().meta({ description: 'CUSIP before the change.' }),
      old_isin: IsinSchema.exactOptional(),
      old_symbol: z.string().meta({ description: 'Ticker before the change.' }),
    }),
  )
  .meta({
    description:
      'Name/ticker change payload delivered when\n`event_type == name_change_corporateaction_event`. Corresponds to\n`name_changes` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  })

export type CaEventNameChange = z.infer<typeof CaEventNameChangeSchema>

export const CaEventRedemptionSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      cusip: z.string().meta({ description: 'CUSIP of the security.' }),
      isin: IsinSchema.exactOptional(),
      payable_date: PayableDateSchema.exactOptional(),
      rate: z
        .string()
        .meta({ description: 'Cash paid per share, as a decimal string.', examples: ['25.00'] }),
      symbol: z.string().meta({ description: 'Ticker being redeemed.' }),
    }),
  )
  .meta({
    description:
      'Full redemption payload delivered when\n`event_type == redemption_corporateaction_event`. Corresponds to\n`redemptions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventRedemption = z.infer<typeof CaEventRedemptionSchema>

export const CaEventReorganizationStockMovementSchema = z
  .strictObject({
    cusip: z.string().meta({ description: 'Replacement CUSIP.' }),
    isin: IsinSchema.exactOptional(),
    new_rate: z
      .string()
      .meta({
        description: 'Replacement shares delivered per `source_rate`, as a decimal string.',
        examples: ['1'],
      }),
    source_rate: z
      .string()
      .meta({
        description: 'Source shares required for each `new_rate`, as a decimal string.',
        examples: ['10'],
      }),
    symbol: z.string().meta({ description: 'Replacement ticker.' }),
  })
  .meta({
    description:
      'A single replacement-security leg of a\n[`ca_event_reorganization`](#/components/schemas/ca_event_reorganization)\npayload. All decimal fields are emitted as JSON strings to preserve\nprecision on the wire.\n',
  })

export type CaEventReorganizationStockMovement = z.infer<
  typeof CaEventReorganizationStockMovementSchema
>

export const CaEventReorganizationSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      cash_rate: z
        .string()
        .meta({
          description: 'Cash paid per source share, as a decimal string.',
          examples: ['5.00'],
        })
        .exactOptional(),
      currency: CurrencySchema.exactOptional(),
      cusip: z.string().meta({ description: 'CUSIP of the original security.' }),
      effective_date: EffectiveDateSchema,
      isin: IsinSchema.exactOptional(),
      payable_date: PayableDateSchema.exactOptional(),
      stock_movements: z
        .array(CaEventReorganizationStockMovementSchema)
        .meta({ description: 'One entry per replacement security delivered to holders.' })
        .exactOptional(),
      symbol: z.string().meta({ description: 'Ticker undergoing the reorganization.' }),
    }),
  )
  .meta({
    description:
      'General-purpose corporate restructuring (e.g. Chapter 11 emergence) where\nexisting holders receive a mix of cash and/or one or more replacement\nsecurities. Each entry in `stock_movements` describes a separate\nshare-class distribution. Delivered when\n`event_type == reorganization_corporateaction_event`. Corresponds to\n`reorganizations` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventReorganization = z.infer<typeof CaEventReorganizationSchema>

export const CaEventReverseSplitSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      ex_date: ExDateSchema,
      new_cusip: z.string().meta({ description: 'CUSIP after the split.' }),
      new_isin: IsinSchema.exactOptional(),
      new_rate: z
        .string()
        .meta({ description: 'Shares after the split, as a decimal string.', examples: ['1'] }),
      new_symbol: z
        .string()
        .meta({
          description:
            'Ticker after the split when the issuer also changes symbol (e.g. with\na "D" suffix). Omitted when the ticker doesn\'t change.\n',
        })
        .exactOptional(),
      old_cusip: z.string().meta({ description: 'CUSIP before the split.' }),
      old_isin: IsinSchema.exactOptional(),
      old_rate: z
        .string()
        .meta({ description: 'Shares before the split, as a decimal string.', examples: ['10'] }),
      payable_date: PayableDateSchema.exactOptional(),
      record_date: RecordDateSchema.exactOptional(),
      symbol: z.string().meta({ description: 'Ticker being split.' }),
    }),
  )
  .meta({
    description:
      'Reverse stock split payload delivered when\n`event_type == reverse_split_corporateaction_event`. Corresponds to\n`reverse_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventReverseSplit = z.infer<typeof CaEventReverseSplitSchema>

export const ExpirationDateSchema = z.iso.date()

export type ExpirationDate = z.infer<typeof ExpirationDateSchema>

export const CaEventRightsDistributionSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      ex_date: ExDateSchema,
      expiration_date: ExpirationDateSchema.exactOptional(),
      new_cusip: z.string().meta({ description: 'CUSIP of the new right.' }),
      new_isin: IsinSchema.exactOptional(),
      new_symbol: z.string().meta({ description: 'Ticker of the new right/warrant.' }),
      payable_date: PayableDateSchema,
      rate: z
        .string()
        .meta({
          description: 'Rights given per share you own, as a decimal string.',
          examples: ['0.25'],
        }),
      record_date: RecordDateSchema.exactOptional(),
      source_cusip: z.string().meta({ description: 'CUSIP of the underlying ticker.' }),
      source_isin: IsinSchema.exactOptional(),
      source_symbol: z.string().meta({ description: 'Ticker whose holders receive the rights.' }),
    }),
  )
  .meta({
    description:
      'Rights distribution payload delivered when\n`event_type == rights_distribution_corporateaction_event`. Corresponds to\n`rights_distributions` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventRightsDistribution = z.infer<typeof CaEventRightsDistributionSchema>

export const CaEventSpinOffSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      due_bill_redemption_date: DueBillRedemptionDateSchema.exactOptional(),
      ex_date: ExDateSchema,
      new_cusip: z.string().meta({ description: 'CUSIP of the new spin-off company.' }),
      new_isin: IsinSchema.exactOptional(),
      new_rate: z
        .string()
        .meta({
          description:
            'New-company shares distributed per `source_rate` parent shares, as a decimal string.',
          examples: ['0.5'],
        }),
      new_symbol: z.string().meta({ description: 'Ticker of the new spin-off company.' }),
      payable_date: PayableDateSchema.exactOptional(),
      record_date: RecordDateSchema.exactOptional(),
      source_cusip: z.string().meta({ description: 'Parent CUSIP.' }),
      source_isin: IsinSchema.exactOptional(),
      source_rate: z
        .string()
        .meta({
          description: 'Parent shares required per ratio unit, as a decimal string.',
          examples: ['1'],
        }),
      source_symbol: z.string().meta({ description: "Parent company's ticker." }),
    }),
  )
  .meta({
    description:
      'Spin-off payload delivered when\n`event_type == spin_off_corporateaction_event`. Corresponds to\n`spin_offs` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventSpinOff = z.infer<typeof CaEventSpinOffSchema>

export const CaEventStockAndCashMergerSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      acquiree_cusip: z.string().meta({ description: 'CUSIP of the company being bought.' }),
      acquiree_isin: IsinSchema.exactOptional(),
      acquiree_rate: z
        .string()
        .meta({ description: 'Bought-side ratio, as a decimal string.', examples: ['1'] }),
      acquiree_symbol: z.string().meta({ description: 'Ticker being bought (will disappear).' }),
      acquirer_cusip: z.string().meta({ description: "Buyer's CUSIP." }),
      acquirer_isin: IsinSchema.exactOptional(),
      acquirer_rate: z
        .string()
        .meta({
          description: 'Buyer shares given per unit ratio, as a decimal string.',
          examples: ['0.5'],
        }),
      acquirer_symbol: z.string().meta({ description: "Buyer's ticker (the surviving company)." }),
      cash_rate: z
        .string()
        .meta({
          description: 'Extra cash paid per share of the acquired company, as a decimal string.',
          examples: ['10.00'],
        }),
      currency: CurrencySchema.exactOptional(),
      effective_date: EffectiveDateSchema,
      payable_date: PayableDateSchema.exactOptional(),
    }),
  )
  .meta({
    description:
      'Merger paying a mix of stock and cash. Delivered when\n`event_type == stock_and_cash_merger_corporateaction_event`. Corresponds\nto `stock_and_cash_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventStockAndCashMerger = z.infer<typeof CaEventStockAndCashMergerSchema>

export const CaEventStockDividendSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      cusip: z.string().meta({ description: 'CUSIP of the security.' }),
      ex_date: ExDateSchema,
      isin: IsinSchema.exactOptional(),
      payable_date: PayableDateSchema.exactOptional(),
      rate: z
        .string()
        .meta({
          description: 'Extra shares received per share held, as a decimal string.',
          examples: ['0.05'],
        }),
      record_date: RecordDateSchema.exactOptional(),
      symbol: z.string().meta({ description: 'Ticker paying the stock dividend.' }),
    }),
  )
  .meta({
    description:
      'Stock dividend payload delivered when\n`event_type == stock_dividend_corporateaction_event`. Corresponds to\n`stock_dividends` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventStockDividend = z.infer<typeof CaEventStockDividendSchema>

export const CaEventStockMergerSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      acquiree_cusip: z.string().meta({ description: 'CUSIP of the company being bought.' }),
      acquiree_isin: IsinSchema.exactOptional(),
      acquiree_rate: z
        .string()
        .meta({ description: 'Bought-side ratio, as a decimal string.', examples: ['1'] }),
      acquiree_symbol: z.string().meta({ description: 'Ticker being bought (will disappear).' }),
      acquirer_cusip: z.string().meta({ description: "Buyer's CUSIP." }),
      acquirer_isin: IsinSchema.exactOptional(),
      acquirer_rate: z
        .string()
        .meta({ description: 'Buyer-side ratio, as a decimal string.', examples: ['0.75'] }),
      acquirer_symbol: z.string().meta({ description: "Buyer's ticker (the surviving company)." }),
      currency: CurrencySchema.exactOptional(),
      effective_date: EffectiveDateSchema,
      payable_date: PayableDateSchema.exactOptional(),
    }),
  )
  .meta({
    description:
      'All-stock merger payload delivered when\n`event_type == stock_merger_corporateaction_event`. Corresponds to\n`stock_mergers` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventStockMerger = z.infer<typeof CaEventStockMergerSchema>

export const CaEventUnitSplitSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      alternate_cusip: z.string().meta({ description: 'CUSIP of the secondary leg.' }),
      alternate_isin: IsinSchema.exactOptional(),
      alternate_rate: z
        .string()
        .meta({
          description: 'Secondary-leg shares delivered per unit, as a decimal string.',
          examples: ['1'],
        }),
      alternate_symbol: z
        .string()
        .meta({ description: 'Ticker of the secondary leg (usually a warrant).' }),
      currency: CurrencySchema.exactOptional(),
      effective_date: EffectiveDateSchema,
      new_cusip: z.string().meta({ description: 'CUSIP of the primary leg.' }),
      new_isin: IsinSchema.exactOptional(),
      new_rate: z
        .string()
        .meta({
          description: 'Primary-leg shares delivered per unit, as a decimal string.',
          examples: ['1'],
        }),
      new_symbol: z
        .string()
        .meta({ description: 'Ticker of the primary leg (usually the common share).' }),
      old_cusip: z.string().meta({ description: 'CUSIP of the unit.' }),
      old_isin: IsinSchema.exactOptional(),
      old_rate: z
        .string()
        .meta({ description: 'Units per ratio unit, as a decimal string.', examples: ['1'] }),
      old_symbol: z.string().meta({ description: 'Ticker of the unit being split.' }),
      payable_date: PayableDateSchema.exactOptional(),
    }),
  )
  .meta({
    description:
      'Unit split payload delivered when\n`event_type == unit_split_corporateaction_event`. Corresponds to\n`unit_splits` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response, but\nevery decimal field is emitted as a JSON string to preserve precision on\nthe wire.\n',
  })

export type CaEventUnitSplit = z.infer<typeof CaEventUnitSplitSchema>

export const CaEventWorthlessRemovalSchema = z
  .intersection(
    CaEventBaseSchema,
    z.object({
      currency: CurrencySchema.exactOptional(),
      cusip: z.string().meta({ description: 'CUSIP of the security.' }),
      isin: IsinSchema.exactOptional(),
      symbol: z.string().meta({ description: 'Ticker being removed.' }),
    }),
  )
  .meta({
    description:
      'Worthless removal payload delivered when\n`event_type == worthless_removal_corporateaction_event`. Corresponds to\n`worthless_removals` on the REST\n[`GET /v1/corporate-actions`](#operation/CorporateActions) response.\n',
  })

export type CaEventWorthlessRemoval = z.infer<typeof CaEventWorthlessRemovalSchema>

export const CapitalGainsDistributionSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    cusip: z.string(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: IsinSchema.exactOptional(),
    long_term_rate: z
      .number()
      .meta({ description: 'Long-term capital-gain payment per share.' })
      .exactOptional(),
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
    record_date: RecordDateSchema.exactOptional(),
    short_term_rate: z
      .number()
      .meta({ description: 'Short-term capital-gain payment per share.' })
      .exactOptional(),
    symbol: z.string(),
  })
  .meta({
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
  })

export type CapitalGainsDistribution = z.infer<typeof CapitalGainsDistributionSchema>

export const CashDividendSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    cusip: z.string(),
    due_bill_off_date: z.iso.date().exactOptional(),
    due_bill_on_date: z.iso.date().exactOptional(),
    ex_date: ExDateSchema,
    foreign: z.boolean(),
    id: CaIdSchema,
    isin: IsinSchema.exactOptional(),
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
    rate: z.number(),
    record_date: RecordDateSchema.exactOptional(),
    special: z.boolean(),
    sub_type: z
      .enum(['interest', 'return_of_capital'])
      .meta({ description: 'Sub-type of the cash dividend.' })
      .exactOptional(),
    symbol: z.string(),
  })
  .meta({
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
  })

export type CashDividend = z.infer<typeof CashDividendSchema>

export const CashMergerSchema = z
  .object({
    acquiree_cusip: z.string(),
    acquiree_isin: IsinSchema.exactOptional(),
    acquiree_symbol: z.string(),
    acquirer_cusip: z.string().exactOptional(),
    acquirer_isin: IsinSchema.exactOptional(),
    acquirer_symbol: z.string().exactOptional(),
    currency: CurrencySchema.exactOptional(),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
    rate: z.number(),
  })
  .meta({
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
  })

export type CashMerger = z.infer<typeof CashMergerSchema>

export const CorporateActionEventActionSchema = z
  .enum(['insert', 'update', 'delete'])
  .meta({
    description:
      'Kind of mutation that produced this event on the upstream corporate actions\nstore:\n\n- `insert`: a new corporate action was created.\n- `update`: an existing corporate action was modified (e.g. a date or rate\n  correction). `ca.id` matches the original event.\n- `delete`: a previously published corporate action was removed. `ca.id`\n  matches the original event; subsequent events for the same id (if any)\n  will be new inserts.\n',
  })

export type CorporateActionEventAction = z.infer<typeof CorporateActionEventActionSchema>

export const EventIdSchema = z
  .ulid()
  .regex(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/)
  .meta({
    description:
      'Lexically sortable, monotonically increasing 26-character\n[ULID](https://github.com/ulid/spec) (Crockford Base32, uppercase) that\nidentifies a single SSE emission. Unique per message -- an `update` or\n`delete` for the same underlying corporate action carries a fresh\n`event_id`. Because ULIDs sort in emission order, they can be used as\nresume cursors via `since_id`, `until_id`, or the standard `Last-Event-Id`\nreconnect header.\n',
    examples: ['01J9RPMV5TKB8WX3M4F1KZ7QH2'],
  })

export type EventId = z.infer<typeof EventIdSchema>

export const CorporateActionEventRegionSchema = z
  .enum(['us', 'non_us'])
  .meta({
    description:
      'Envelope-level classification derived from `metadata.global` on the upstream\ncorporate-action record. This is the only field the SSE `region` filter\ninspects on each event.\n\n- `us`: US-listed / US-regulated corporate action.\n- `non_us`: everything else.\n',
  })

export type CorporateActionEventRegion = z.infer<typeof CorporateActionEventRegionSchema>

export const CorporateActionEventBaseSchema = z
  .object({
    action: CorporateActionEventActionSchema,
    at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'RFC-3339 timestamp when the streaming service emitted this event.',
        examples: ['2026-03-20T12:24:58.807230Z'],
      }),
    event_id: EventIdSchema,
    region: CorporateActionEventRegionSchema,
  })
  .meta({
    description:
      "Common envelope fields shared by every variant of\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\nThis schema is not meant to be used directly by clients -- it exists so each\nper-`event_type` `oneOf` branch can `allOf`-compose the envelope basics\n(`event_id`, `at`, `action`, `region`) alongside its narrowed `event_type` /\n`ca` pair. Keeping these in one place is what makes the envelope's\n`discriminator` play nicely with strict OpenAPI validators.\n",
  })

export type CorporateActionEventBase = z.infer<typeof CorporateActionEventBaseSchema>

export const CorporateActionEventCapitalGainsDistributionSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventCapitalGainsDistributionSchema,
      event_type: z.literal('capital_gains_distribution_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\ncapital_gains_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventCapitalGainsDistribution = z.infer<
  typeof CorporateActionEventCapitalGainsDistributionSchema
>

export const CorporateActionEventCashDividendSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventCashDividendSchema,
      event_type: z.literal('cash_dividend_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\ncash_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventCashDividend = z.infer<
  typeof CorporateActionEventCashDividendSchema
>

export const CorporateActionEventCashMergerSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventCashMergerSchema,
      event_type: z.literal('cash_merger_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\ncash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventCashMerger = z.infer<typeof CorporateActionEventCashMergerSchema>

export const CorporateActionEventEquityPartialCallSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventEquityPartialCallSchema,
      event_type: z.literal('equity_partial_call_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nequity_partial_call_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventEquityPartialCall = z.infer<
  typeof CorporateActionEventEquityPartialCallSchema
>

export const CorporateActionEventForwardSplitSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventForwardSplitSchema,
      event_type: z.literal('forward_split_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nforward_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventForwardSplit = z.infer<
  typeof CorporateActionEventForwardSplitSchema
>

export const CorporateActionEventNameChangeSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventNameChangeSchema,
      event_type: z.literal('name_change_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nname_change_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventNameChange = z.infer<typeof CorporateActionEventNameChangeSchema>

export const CorporateActionEventRedemptionSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventRedemptionSchema,
      event_type: z.literal('redemption_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nredemption_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventRedemption = z.infer<typeof CorporateActionEventRedemptionSchema>

export const CorporateActionEventReorganizationSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventReorganizationSchema,
      event_type: z.literal('reorganization_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nreorganization_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventReorganization = z.infer<
  typeof CorporateActionEventReorganizationSchema
>

export const CorporateActionEventReverseSplitSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventReverseSplitSchema,
      event_type: z.literal('reverse_split_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nreverse_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventReverseSplit = z.infer<
  typeof CorporateActionEventReverseSplitSchema
>

export const CorporateActionEventRightsDistributionSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventRightsDistributionSchema,
      event_type: z.literal('rights_distribution_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nrights_distribution_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventRightsDistribution = z.infer<
  typeof CorporateActionEventRightsDistributionSchema
>

export const CorporateActionEventSpinOffSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({ ca: CaEventSpinOffSchema, event_type: z.literal('spin_off_corporateaction_event') }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nspin_off_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventSpinOff = z.infer<typeof CorporateActionEventSpinOffSchema>

export const CorporateActionEventStockAndCashMergerSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventStockAndCashMergerSchema,
      event_type: z.literal('stock_and_cash_merger_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nstock_and_cash_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventStockAndCashMerger = z.infer<
  typeof CorporateActionEventStockAndCashMergerSchema
>

export const CorporateActionEventStockDividendSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventStockDividendSchema,
      event_type: z.literal('stock_dividend_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nstock_dividend_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventStockDividend = z.infer<
  typeof CorporateActionEventStockDividendSchema
>

export const CorporateActionEventStockMergerSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventStockMergerSchema,
      event_type: z.literal('stock_merger_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nstock_merger_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventStockMerger = z.infer<typeof CorporateActionEventStockMergerSchema>

export const CorporateActionEventUnitSplitSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventUnitSplitSchema,
      event_type: z.literal('unit_split_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nunit_split_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventUnitSplit = z.infer<typeof CorporateActionEventUnitSplitSchema>

export const CorporateActionEventWorthlessRemovalSchema = z
  .intersection(
    CorporateActionEventBaseSchema,
    z.object({
      ca: CaEventWorthlessRemovalSchema,
      event_type: z.literal('worthless_removal_corporateaction_event'),
    }),
  )
  .meta({
    description:
      '`corporate_action_event` envelope specialized to `event_type ==\nworthless_removal_corporateaction_event`. Emitted through\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n',
  })

export type CorporateActionEventWorthlessRemoval = z.infer<
  typeof CorporateActionEventWorthlessRemovalSchema
>

export const CorporateActionEventSchema = z
  .xor([
    z.intersection(
      CorporateActionEventCapitalGainsDistributionSchema,
      z.object({ event_type: z.literal('capital_gains_distribution_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventCashDividendSchema,
      z.object({ event_type: z.literal('cash_dividend_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventCashMergerSchema,
      z.object({ event_type: z.literal('cash_merger_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventEquityPartialCallSchema,
      z.object({ event_type: z.literal('equity_partial_call_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventForwardSplitSchema,
      z.object({ event_type: z.literal('forward_split_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventNameChangeSchema,
      z.object({ event_type: z.literal('name_change_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventRedemptionSchema,
      z.object({ event_type: z.literal('redemption_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventReorganizationSchema,
      z.object({ event_type: z.literal('reorganization_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventReverseSplitSchema,
      z.object({ event_type: z.literal('reverse_split_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventRightsDistributionSchema,
      z.object({ event_type: z.literal('rights_distribution_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventSpinOffSchema,
      z.object({ event_type: z.literal('spin_off_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventStockAndCashMergerSchema,
      z.object({ event_type: z.literal('stock_and_cash_merger_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventStockDividendSchema,
      z.object({ event_type: z.literal('stock_dividend_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventStockMergerSchema,
      z.object({ event_type: z.literal('stock_merger_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventUnitSplitSchema,
      z.object({ event_type: z.literal('unit_split_corporateaction_event') }),
    ),
    z.intersection(
      CorporateActionEventWorthlessRemovalSchema,
      z.object({ event_type: z.literal('worthless_removal_corporateaction_event') }),
    ),
  ])
  .meta({
    description:
      'A single corporate-action mutation delivered over the\n[Corporate Actions Events Stream](#operation/SubscribeToCorporateActionsEventsSSE).\n\nEvery event uses the same envelope. The `event_type` field selects which of\nthe 15 per-type schemas populates `ca`; see\n[`corporate_action_event_type`](#/components/schemas/corporate_action_event_type)\nfor the full mapping and follow the link on each row to the per-type `ca`\npayload schema.\n\nOptional fields (including `currency` and, on most CA types, `isin`) are\nomitted from the JSON when empty; `null` is never emitted.\n',
  })

export type CorporateActionEvent = z.infer<typeof CorporateActionEventSchema>

export const CorporateActionEventTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Discriminator that determines the shape of the `ca` field on a\n[`corporate_action_event`](#/components/schemas/corporate_action_event).\n\nEach value corresponds to a per-type payload schema:\n\n| `event_type` | `ca` schema |\n| --- | --- |\n| `capital_gains_distribution_corporateaction_event` | [`ca_event_capital_gains_distribution`](#/components/schemas/ca_event_capital_gains_distribution) |\n| `cash_dividend_corporateaction_event` | [`ca_event_cash_dividend`](#/components/schemas/ca_event_cash_dividend) |\n| `cash_merger_corporateaction_event` | [`ca_event_cash_merger`](#/components/schemas/ca_event_cash_merger) |\n| `equity_partial_call_corporateaction_event` | [`ca_event_equity_partial_call`](#/components/schemas/ca_event_equity_partial_call) |\n| `forward_split_corporateaction_event` | [`ca_event_forward_split`](#/components/schemas/ca_event_forward_split) |\n| `name_change_corporateaction_event` | [`ca_event_name_change`](#/components/schemas/ca_event_name_change) |\n| `redemption_corporateaction_event` | [`ca_event_redemption`](#/components/schemas/ca_event_redemption) |\n| `reorganization_corporateaction_event` | [`ca_event_reorganization`](#/components/schemas/ca_event_reorganization) |\n| `reverse_split_corporateaction_event` | [`ca_event_reverse_split`](#/components/schemas/ca_event_reverse_split) |\n| `rights_distribution_corporateaction_event` | [`ca_event_rights_distribution`](#/components/schemas/ca_event_rights_distribution) |\n| `spin_off_corporateaction_event` | [`ca_event_spin_off`](#/components/schemas/ca_event_spin_off) |\n| `stock_and_cash_merger_corporateaction_event` | [`ca_event_stock_and_cash_merger`](#/components/schemas/ca_event_stock_and_cash_merger) |\n| `stock_dividend_corporateaction_event` | [`ca_event_stock_dividend`](#/components/schemas/ca_event_stock_dividend) |\n| `stock_merger_corporateaction_event` | [`ca_event_stock_merger`](#/components/schemas/ca_event_stock_merger) |\n| `unit_split_corporateaction_event` | [`ca_event_unit_split`](#/components/schemas/ca_event_unit_split) |\n| `worthless_removal_corporateaction_event` | [`ca_event_worthless_removal`](#/components/schemas/ca_event_worthless_removal) |\n',
  })

export type CorporateActionEventType = z.infer<typeof CorporateActionEventTypeSchema>

export const ForwardSplitSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    cusip: z.string(),
    due_bill_redemption_date: DueBillRedemptionDateSchema.exactOptional(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: IsinSchema.exactOptional(),
    new_rate: z.number(),
    old_rate: z.number(),
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
    record_date: RecordDateSchema.exactOptional(),
    symbol: z.string(),
  })
  .meta({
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
  })

export type ForwardSplit = z.infer<typeof ForwardSplitSchema>

export const NameChangeSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    id: CaIdSchema,
    new_cusip: z.string(),
    new_isin: IsinSchema.exactOptional(),
    new_symbol: z.string(),
    old_cusip: z.string(),
    old_isin: IsinSchema.exactOptional(),
    old_symbol: z.string(),
    process_date: ProcessDateSchema,
  })
  .meta({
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
  })

export type NameChange = z.infer<typeof NameChangeSchema>

export const PartialCallSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    cusip: z.string().exactOptional(),
    dividend_rate: z.number().exactOptional(),
    id: CaIdSchema,
    isin: IsinSchema.exactOptional(),
    lottery_date: z.iso.date().exactOptional(),
    lottery_type: z
      .enum(['original', 'supplemental'])
      .meta({ description: 'The type of lottery for the partial call.' })
      .exactOptional(),
    payable_date: PayableDateSchema.exactOptional(),
    price: z.number().exactOptional(),
    process_date: ProcessDateSchema,
    record_date: RecordDateSchema.exactOptional(),
    results_publication_date: z.iso.date().exactOptional(),
    symbol: z.string(),
  })
  .meta({ description: 'Partial call.' })

export type PartialCall = z.infer<typeof PartialCallSchema>

export const RedemptionSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    cusip: z.string(),
    id: CaIdSchema,
    isin: IsinSchema.exactOptional(),
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
    rate: z.number(),
    symbol: z.string(),
  })
  .meta({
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
  })

export type Redemption = z.infer<typeof RedemptionSchema>

export const ReorganizationStockMovementSchema = z
  .object({
    cusip: z.string(),
    isin: z.string().exactOptional(),
    new_rate: z.number(),
    source_rate: z.number(),
    symbol: z.string(),
  })
  .meta({ description: 'A stock allocation leg in a reorganization.' })

export type ReorganizationStockMovement = z.infer<typeof ReorganizationStockMovementSchema>

export const ReorganizationSchema = z
  .object({
    cash_rate: z.number().exactOptional(),
    currency: CurrencySchema.exactOptional(),
    cusip: z.string(),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    isin: z.string().exactOptional(),
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
    stock_movements: z.array(ReorganizationStockMovementSchema).exactOptional(),
    symbol: z.string(),
  })
  .meta({ description: 'Reorganization (cash and/or multiple stock allocations).' })

export type Reorganization = z.infer<typeof ReorganizationSchema>

export const ReverseSplitSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    new_cusip: z.string(),
    new_isin: IsinSchema.exactOptional(),
    new_rate: z.number(),
    new_symbol: z
      .string()
      .meta({
        description:
          'The post-split ticker. Empty when the reverse split does not change the\nticker (the most common case); only populated when the issuer assigns a\ndifferent symbol after the split.\n',
      })
      .exactOptional(),
    old_cusip: z.string(),
    old_isin: IsinSchema.exactOptional(),
    old_rate: z.number(),
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
    record_date: RecordDateSchema.exactOptional(),
    symbol: z.string(),
  })
  .meta({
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
  })

export type ReverseSplit = z.infer<typeof ReverseSplitSchema>

export const RightsDistributionSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    ex_date: ExDateSchema,
    expiration_date: ExpirationDateSchema.exactOptional(),
    id: CaIdSchema,
    new_cusip: z.string(),
    new_isin: IsinSchema.exactOptional(),
    new_symbol: z.string(),
    payable_date: PayableDateSchema,
    process_date: ProcessDateSchema,
    rate: z.number(),
    record_date: RecordDateSchema.exactOptional(),
    source_cusip: z.string(),
    source_isin: IsinSchema.exactOptional(),
    source_symbol: z.string(),
  })
  .meta({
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
  })

export type RightsDistribution = z.infer<typeof RightsDistributionSchema>

export const SpinOffSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    due_bill_redemption_date: DueBillRedemptionDateSchema.exactOptional(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    new_cusip: z.string(),
    new_isin: IsinSchema.exactOptional(),
    new_rate: z.number(),
    new_symbol: z.string(),
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
    record_date: RecordDateSchema.exactOptional(),
    source_cusip: z.string(),
    source_isin: IsinSchema.exactOptional(),
    source_rate: z.number(),
    source_symbol: z.string(),
  })
  .meta({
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
  })

export type SpinOff = z.infer<typeof SpinOffSchema>

export const StockAndCashMergerSchema = z
  .object({
    acquiree_cusip: z.string(),
    acquiree_isin: IsinSchema.exactOptional(),
    acquiree_rate: z.number(),
    acquiree_symbol: z.string(),
    acquirer_cusip: z.string(),
    acquirer_isin: IsinSchema.exactOptional(),
    acquirer_rate: z.number(),
    acquirer_symbol: z.string(),
    cash_rate: z.number(),
    currency: CurrencySchema.exactOptional(),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
  })
  .meta({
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
  })

export type StockAndCashMerger = z.infer<typeof StockAndCashMergerSchema>

export const StockDividendSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    cusip: z.string(),
    ex_date: ExDateSchema,
    id: CaIdSchema,
    isin: IsinSchema.exactOptional(),
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
    rate: z.number(),
    record_date: RecordDateSchema.exactOptional(),
    symbol: z.string(),
  })
  .meta({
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
  })

export type StockDividend = z.infer<typeof StockDividendSchema>

export const StockMergerSchema = z
  .object({
    acquiree_cusip: z.string(),
    acquiree_isin: IsinSchema.exactOptional(),
    acquiree_rate: z.number(),
    acquiree_symbol: z.string(),
    acquirer_cusip: z.string(),
    acquirer_isin: IsinSchema.exactOptional(),
    acquirer_rate: z.number(),
    acquirer_symbol: z.string(),
    currency: CurrencySchema.exactOptional(),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
  })
  .meta({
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
  })

export type StockMerger = z.infer<typeof StockMergerSchema>

export const UnitSplitSchema = z
  .object({
    alternate_cusip: z.string(),
    alternate_isin: IsinSchema.exactOptional(),
    alternate_rate: z.number(),
    alternate_symbol: z.string(),
    currency: CurrencySchema.exactOptional(),
    effective_date: EffectiveDateSchema,
    id: CaIdSchema,
    new_cusip: z.string(),
    new_isin: IsinSchema.exactOptional(),
    new_rate: z.number(),
    new_symbol: z.string(),
    old_cusip: z.string(),
    old_isin: IsinSchema.exactOptional(),
    old_rate: z.number(),
    old_symbol: z.string(),
    payable_date: PayableDateSchema.exactOptional(),
    process_date: ProcessDateSchema,
  })
  .meta({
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
  })

export type UnitSplit = z.infer<typeof UnitSplitSchema>

export const WorthlessRemovalSchema = z
  .object({
    currency: CurrencySchema.exactOptional(),
    cusip: z.string(),
    id: CaIdSchema,
    isin: IsinSchema.exactOptional(),
    process_date: ProcessDateSchema,
    symbol: z.string(),
  })
  .meta({
    description: 'Worthless removal.',
    examples: [
      {
        cusip: '078771300',
        id: '106c2149-ee04-4d2e-a943-98dbb4d21a3c',
        process_date: '2024-12-19',
        symbol: 'BLPH',
      },
    ],
  })

export type WorthlessRemoval = z.infer<typeof WorthlessRemovalSchema>

export const CorporateActionsSchema = z.object({
  capital_gains_distributions: z.array(CapitalGainsDistributionSchema).exactOptional(),
  cash_dividends: z.array(CashDividendSchema).exactOptional(),
  cash_mergers: z.array(CashMergerSchema).exactOptional(),
  forward_splits: z.array(ForwardSplitSchema).exactOptional(),
  name_changes: z.array(NameChangeSchema).exactOptional(),
  partial_calls: z.array(PartialCallSchema).exactOptional(),
  redemptions: z.array(RedemptionSchema).exactOptional(),
  reorganizations: z.array(ReorganizationSchema).exactOptional(),
  reverse_splits: z.array(ReverseSplitSchema).exactOptional(),
  rights_distributions: z.array(RightsDistributionSchema).exactOptional(),
  spin_offs: z.array(SpinOffSchema).exactOptional(),
  stock_and_cash_mergers: z.array(StockAndCashMergerSchema).exactOptional(),
  stock_dividends: z.array(StockDividendSchema).exactOptional(),
  stock_mergers: z.array(StockMergerSchema).exactOptional(),
  unit_splits: z.array(UnitSplitSchema).exactOptional(),
  worthless_removals: z.array(WorthlessRemovalSchema).exactOptional(),
})

export type CorporateActions = z.infer<typeof CorporateActionsSchema>

export const NextPageTokenSchema = z
  .string()
  .nullable()
  .meta({ description: 'Pagination token for the next page.' })

export type NextPageToken = z.infer<typeof NextPageTokenSchema>

export const CorporateActionsRespSchema = z.object({
  corporate_actions: CorporateActionsSchema,
  next_page_token: NextPageTokenSchema,
})

export type CorporateActionsResp = z.infer<typeof CorporateActionsRespSchema>

export const TimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'Timestamp in RFC-3339 format with nanosecond precision.' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const CryptoBarSchema = z
  .object({
    c: z.number().meta({ description: 'Closing price.' }),
    h: z.number().meta({ description: 'High price.' }),
    l: z.number().meta({ description: 'Low price.' }),
    n: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Trade count in the bar.' }),
    o: z.number().meta({ description: 'Opening price.' }),
    t: TimestampSchema,
    v: z.number().meta({ description: 'Bar volume.' }),
    vw: z.number().meta({ description: 'Volume weighted average price.' }),
  })
  .meta({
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
  })

export type CryptoBar = z.infer<typeof CryptoBarSchema>

export const CryptoBarsRespSchema = z.object({
  bars: z.record(z.string(), z.array(CryptoBarSchema)),
  next_page_token: NextPageTokenSchema,
})

export type CryptoBarsResp = z.infer<typeof CryptoBarsRespSchema>

export const CryptoHistoricalLocSchema = z
  .enum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'])
  .meta({ description: 'Crypto location from where the historical market data is retrieved.' })

export type CryptoHistoricalLoc = z.infer<typeof CryptoHistoricalLocSchema>

export const CryptoLatestBarsRespSchema = z.object({ bars: z.record(z.string(), CryptoBarSchema) })

export type CryptoLatestBarsResp = z.infer<typeof CryptoLatestBarsRespSchema>

export const CryptoLatestLocSchema = z
  .enum(['us', 'us-1', 'us-2', 'eu-1', 'bs-1'])
  .meta({ description: 'Crypto location from where the latest market data is retrieved.' })

export type CryptoLatestLoc = z.infer<typeof CryptoLatestLocSchema>

export const CryptoOrderbookEntrySchema = z
  .object({
    p: z.number().meta({ description: 'Price.' }),
    s: z.number().meta({ description: 'Size.' }),
  })
  .meta({
    description: 'A single entry in a crypto orderbook.',
    examples: [{ p: 20846, s: 0.1902 }],
  })

export type CryptoOrderbookEntry = z.infer<typeof CryptoOrderbookEntrySchema>

export const CryptoOrderbookSchema = z
  .object({
    a: z.array(CryptoOrderbookEntrySchema),
    b: z.array(CryptoOrderbookEntrySchema),
    t: TimestampSchema,
  })
  .meta({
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
  })

export type CryptoOrderbook = z.infer<typeof CryptoOrderbookSchema>

export const CryptoLatestOrderbooksRespSchema = z.object({
  orderbooks: z.record(z.string(), CryptoOrderbookSchema),
})

export type CryptoLatestOrderbooksResp = z.infer<typeof CryptoLatestOrderbooksRespSchema>

export const CryptoQuoteSchema = z
  .object({
    ap: z.number().meta({ description: 'Ask price.' }),
    as: z
      .number()
      .meta({
        description: 'Ask size in the base asset (left side of the pair), with no lot multiplier.',
      }),
    bp: z.number().meta({ description: 'Bid price.' }),
    bs: z
      .number()
      .meta({
        description: 'Bid size in the base asset (left side of the pair), with no lot multiplier.',
      }),
    t: TimestampSchema,
  })
  .meta({
    description: 'The best bid and ask information for a given security.',
    examples: [{ ap: 29059, as: 3.252, bp: 29058, bs: 0.3544, t: '2022-05-26T11:47:18.44347136Z' }],
  })

export type CryptoQuote = z.infer<typeof CryptoQuoteSchema>

export const CryptoLatestQuotesRespSchema = z.object({
  quotes: z.record(z.string(), CryptoQuoteSchema),
})

export type CryptoLatestQuotesResp = z.infer<typeof CryptoLatestQuotesRespSchema>

export const CryptoTakerSideSchema = z
  .enum(['B', 'S', '-'])
  .meta({ description: 'Taker side: B for buyer, S for seller, or - when the side is unknown.\n' })

export type CryptoTakerSide = z.infer<typeof CryptoTakerSideSchema>

export const CryptoTradeSchema = z
  .object({
    i: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Trade ID.' }),
    p: z.number().meta({ description: 'Trade price.' }),
    s: z.number().meta({ description: 'Trade size.' }),
    t: TimestampSchema,
    tks: CryptoTakerSideSchema,
  })
  .meta({
    description: 'A crypto trade.',
    examples: [{ i: 31455277, p: 29798, s: 0.1209, t: '2022-05-18T12:00:05.225055Z', tks: 'S' }],
  })

export type CryptoTrade = z.infer<typeof CryptoTradeSchema>

export const CryptoLatestTradesRespSchema = z.object({
  trades: z.record(z.string(), CryptoTradeSchema),
})

export type CryptoLatestTradesResp = z.infer<typeof CryptoLatestTradesRespSchema>

export const CryptoQuotesRespSchema = z.object({
  next_page_token: NextPageTokenSchema,
  quotes: z.record(z.string(), z.array(CryptoQuoteSchema)),
})

export type CryptoQuotesResp = z.infer<typeof CryptoQuotesRespSchema>

export const CryptoSnapshotSchema = z
  .object({
    dailyBar: CryptoBarSchema.exactOptional(),
    latestQuote: CryptoQuoteSchema.exactOptional(),
    latestTrade: CryptoTradeSchema.exactOptional(),
    minuteBar: CryptoBarSchema.exactOptional(),
    prevDailyBar: CryptoBarSchema.exactOptional(),
  })
  .meta({
    description:
      'A snapshot provides the latest trade, latest quote, latest minute bar, latest daily bar and previous daily bar.\n',
  })

export type CryptoSnapshot = z.infer<typeof CryptoSnapshotSchema>

export const CryptoSnapshotsRespSchema = z.object({
  snapshots: z.record(z.string(), CryptoSnapshotSchema),
})

export type CryptoSnapshotsResp = z.infer<typeof CryptoSnapshotsRespSchema>

export const CryptoTradesRespSchema = z.object({
  next_page_token: NextPageTokenSchema,
  trades: z.record(z.string(), z.array(CryptoTradeSchema)),
})

export type CryptoTradesResp = z.infer<typeof CryptoTradesRespSchema>

export const DataQualitySchema = z
  .enum(['complete', 'all'])
  .default('complete')
  .meta({
    description:
      'Controls which corporate actions are returned based on data quality.\n\n- `complete` (default): exclude corporate actions that are still missing required\n  fields (for example, ex-date or CUSIP/ISIN) and have not yet been processed.\n  Already-processed corporate actions are always included, even if they would\n  otherwise be considered incomplete.\n- `all`: return matching corporate actions regardless of field completeness.\n',
  })

export type DataQuality = z.infer<typeof DataQualitySchema>

export const DateSchema = z.iso.date().meta({ description: 'Date in RFC-3339.' })

export type Date = z.infer<typeof DateSchema>

export const FixedIncomePriceSchema = z
  .object({
    p: z.number().meta({ description: 'Price' }),
    t: TimestampSchema,
    ytm: z.number().meta({ description: 'Yield to maturity.' }).exactOptional(),
    ytw: z.number().meta({ description: 'Yield to worst.' }).exactOptional(),
  })
  .meta({
    description: 'The price of the instrument as a percentage of its par value.',
    examples: [{ p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 }],
  })

export type FixedIncomePrice = z.infer<typeof FixedIncomePriceSchema>

export const FixedIncomeLatestPricesRespSchema = z
  .object({ prices: z.record(z.string(), FixedIncomePriceSchema) })
  .meta({
    description: 'Latest fixed-income prices keyed by ISIN.',
    examples: [
      {
        prices: {
          US912797KJ59: { p: 99.6459, t: '2025-02-14T20:58:00.648Z', ytm: 4.249, ytw: 4.249 },
        },
      },
    ],
  })

export type FixedIncomeLatestPricesResp = z.infer<typeof FixedIncomeLatestPricesRespSchema>

export const FixedIncomeQuoteSchema = z
  .object({
    ams: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Best ask minimum trade size in par value.' }),
    ap: z.number().meta({ description: 'Best ask price. 0 means there is no active ask.' }),
    as: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Best ask size in par value. 0 means there is no active ask.' }),
    aytm: z.number().meta({ description: 'Best ask yield to maturity.' }),
    aytw: z.number().meta({ description: 'Best ask yield to worst.' }),
    bms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Best bid minimum trade size in par value.' }),
    bp: z.number().meta({ description: 'Best bid price. 0 means there is no active bid.' }),
    bs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Best bid size in par value. 0 means there is no active bid.' }),
    bytm: z.number().meta({ description: 'Best bid yield to maturity.' }),
    bytw: z.number().meta({ description: 'Best bid yield to worst.' }),
    t: TimestampSchema,
  })
  .meta({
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
  })

export type FixedIncomeQuote = z.infer<typeof FixedIncomeQuoteSchema>

export const FixedIncomeLatestQuotesRespSchema = z
  .object({ quotes: z.record(z.string(), FixedIncomeQuoteSchema) })
  .meta({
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
  })

export type FixedIncomeLatestQuotesResp = z.infer<typeof FixedIncomeLatestQuotesRespSchema>

export const MarketTypeSchema = z
  .enum(['stocks', 'crypto'])
  .meta({ description: 'Market type (stocks or crypto).' })

export type MarketType = z.infer<typeof MarketTypeSchema>

export const MostActiveSchema = z
  .object({
    symbol: z.string(),
    trade_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Cumulative trade count for the current trading day.' }),
    volume: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Cumulative volume for the current trading day.' }),
  })
  .meta({
    description: 'A stock that is most active by either volume or trade count.',
    examples: [{ symbol: 'AAPL', trade_count: 639626, volume: 122709184 }],
  })

export type MostActive = z.infer<typeof MostActiveSchema>

export const MostActivesRespSchema = z.object({
  last_updated: z
    .string()
    .meta({
      description:
        'Time when the most actives were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
    }),
  most_actives: z
    .array(MostActiveSchema)
    .meta({ description: 'List of top N most active symbols.' }),
})

export type MostActivesResp = z.infer<typeof MostActivesRespSchema>

export const MoverSchema = z
  .object({
    change: z.number().meta({ description: 'Difference in change for the day.' }),
    percent_change: z.number().meta({ description: 'Percentage difference change for the day.' }),
    price: z.number().meta({ description: 'Current price of market moving asset.' }),
    symbol: z.string().meta({ description: 'Symbol of market moving asset.' }),
  })
  .meta({
    description: 'A symbol whose price moved significantly.',
    examples: [{ change: 2.46, percent_change: 145.56, price: 4.15, symbol: 'AGRI' }],
  })

export type Mover = z.infer<typeof MoverSchema>

export const MoversRespSchema = z
  .object({
    gainers: z.array(MoverSchema).meta({ description: 'List of top N gainers.' }),
    last_updated: z
      .string()
      .meta({
        description:
          'Time when the movers were last computed. Formatted as a RFC-3339 date-time with nanosecond precision.\n',
      }),
    losers: z.array(MoverSchema).meta({ description: 'List of top N losers.' }),
    market_type: MarketTypeSchema,
  })
  .meta({ description: 'Contains list of market movers.' })

export type MoversResp = z.infer<typeof MoversRespSchema>

export const NewsImageSchema = z
  .object({
    size: z
      .enum(['thumb', 'small', 'large'])
      .meta({
        description: 'Possible values for size are thumb, small and large.',
        examples: ['thumb'],
      }),
    url: z.url().min(1).meta({ description: 'URL to image from news article.' }),
  })
  .meta({
    description:
      'A model representing images for a news article. Simply a URL to the image along with a size parameter suggesting the display size of the image.',
  })

export type NewsImage = z.infer<typeof NewsImageSchema>

export const NewsSchema = z
  .object({
    author: z.string().meta({ description: 'Original author of news article (may be empty).' }),
    content: z
      .string()
      .meta({ description: 'Content of the news article (might contain HTML, may be empty).' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date article was created (RFC-3339).' }),
    headline: z.string().min(1).meta({ description: 'Headline or title of the article.' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'News article ID.' }),
    images: z
      .array(NewsImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of images (URLs) related to given article (may be empty).' }),
    source: z.string().min(1).meta({ description: 'Source from which the news originated.' }),
    summary: z
      .string()
      .meta({
        description:
          'Summary text for the article (may be first sentence of content or may be empty).',
      }),
    symbols: z.array(z.string()).meta({ description: 'List of related or mentioned symbols.' }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date article was updated (RFC-3339).' }),
    url: z
      .url()
      .nullable()
      .meta({ description: 'URL of article (if applicable).' })
      .exactOptional(),
  })
  .meta({ description: 'Model representing a news article.' })

export type News = z.infer<typeof NewsSchema>

export const NewsRespSchema = z.object({
  news: z.array(NewsSchema),
  next_page_token: NextPageTokenSchema,
})

export type NewsResp = z.infer<typeof NewsRespSchema>

export const OptionBarSchema = z
  .object({
    c: z.number().meta({ description: 'Closing price.' }),
    h: z.number().meta({ description: 'High price.' }),
    l: z.number().meta({ description: 'Low price.' }),
    n: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Trade count in the bar.' }),
    o: z.number().meta({ description: 'Opening price.' }),
    t: TimestampSchema,
    v: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Bar volume.' }),
    vw: z.number().meta({ description: 'Volume weighted average price.' }),
  })
  .meta({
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
  })

export type OptionBar = z.infer<typeof OptionBarSchema>

export const OptionBarsRespSchema = z.object({
  bars: z.record(z.string(), z.array(OptionBarSchema)),
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
})

export type OptionBarsResp = z.infer<typeof OptionBarsRespSchema>

export const OptionConditionsSchema = z
  .record(z.string(), z.string())
  .meta({
    examples: [
      {
        a: 'SLAN - Single Leg Auction Non ISO',
        e: 'SLFT - Single Leg Floor Trade',
        g: 'MLAT - Multi Leg Auction',
      },
    ],
  })

export type OptionConditions = z.infer<typeof OptionConditionsSchema>

export const OptionExchangesSchema = z
  .record(z.string(), z.string())
  .meta({ examples: [{ A: 'NYSE American Options', Q: 'Nasdaq Options' }] })

export type OptionExchanges = z.infer<typeof OptionExchangesSchema>

export const OptionFeedSchema = z.enum(['opra', 'indicative']).default('opra')

export type OptionFeed = z.infer<typeof OptionFeedSchema>

export const OptionGreeksSchema = z
  .object({
    delta: z.number(),
    gamma: z.number(),
    rho: z.number(),
    theta: z.number(),
    vega: z.number(),
  })
  .meta({ description: 'The greeks for the contract calculated using the Black-Scholes model.' })

export type OptionGreeks = z.infer<typeof OptionGreeksSchema>

export const OptionQuoteSchema = z
  .object({
    ap: z.number().meta({ description: 'Ask price.' }),
    as: z.uint32().meta({ description: 'Ask size.' }),
    ax: z.string().meta({ description: 'Ask exchange.' }),
    bp: z.number().meta({ description: 'Bid price.' }),
    bs: z.uint32().meta({ description: 'Bid size.' }),
    bx: z.string().meta({ description: 'Bid exchange.' }),
    c: z.string().meta({ description: 'Quote condition.' }),
    t: TimestampSchema,
  })
  .meta({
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
  })

export type OptionQuote = z.infer<typeof OptionQuoteSchema>

export const OptionLatestQuotesRespSchema = z.object({
  quotes: z.record(z.string(), OptionQuoteSchema),
})

export type OptionLatestQuotesResp = z.infer<typeof OptionLatestQuotesRespSchema>

export const OptionTradeSchema = z
  .object({
    c: z.string().meta({ description: 'Trade condition.' }),
    p: z.number().meta({ description: 'Trade price.' }),
    s: z.uint32().meta({ description: 'Trade size.' }),
    t: TimestampSchema,
    x: z.string(),
  })
  .meta({
    description: 'An option trade.',
    examples: [{ c: 'I', p: 0.37, s: 1, t: '2024-01-18T15:03:44.56339456Z', x: 'B' }],
  })

export type OptionTrade = z.infer<typeof OptionTradeSchema>

export const OptionLatestTradesRespSchema = z.object({
  trades: z.record(z.string(), OptionTradeSchema),
})

export type OptionLatestTradesResp = z.infer<typeof OptionLatestTradesRespSchema>

export const OptionSnapshotSchema = z
  .object({
    dailyBar: OptionBarSchema.exactOptional(),
    greeks: OptionGreeksSchema.exactOptional(),
    impliedVolatility: z
      .number()
      .meta({ description: 'Implied volatility calculated using the Black-Scholes model.' })
      .exactOptional(),
    latestQuote: OptionQuoteSchema.exactOptional(),
    latestTrade: OptionTradeSchema.exactOptional(),
    minuteBar: OptionBarSchema.exactOptional(),
    prevDailyBar: OptionBarSchema.exactOptional(),
  })
  .meta({ description: 'A snapshot provides the latest trade and latest quote.' })

export type OptionSnapshot = z.infer<typeof OptionSnapshotSchema>

export const OptionSnapshotsRespSchema = z.object({
  next_page_token: NextPageTokenSchema,
  snapshots: z.record(z.string(), OptionSnapshotSchema),
})

export type OptionSnapshotsResp = z.infer<typeof OptionSnapshotsRespSchema>

export const OptionTradesRespSchema = z.object({
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
  trades: z.record(z.string(), z.array(OptionTradeSchema)),
})

export type OptionTradesResp = z.infer<typeof OptionTradesRespSchema>

export const RegionSchema = z
  .enum(['us', 'non_us', 'all'])
  .default('us')
  .meta({
    description:
      'The region to filter corporate actions by.\n\n- `us`: only US corporate actions\n- `non_us`: only non-US corporate actions\n- `all`: both US and non-US corporate actions\n',
  })

export type Region = z.infer<typeof RegionSchema>

export const SortSchema = z
  .enum(['asc', 'desc'])
  .default('asc')
  .meta({ description: 'Sort data in ascending or descending order.' })

export type Sort = z.infer<typeof SortSchema>

export const StockAdjustmentSchema = z
  .enum(['raw', 'split', 'dividend', 'spin-off', 'all'])
  .meta({ description: 'One adjustment applied to historical stock bars.' })

export type StockAdjustment = z.infer<typeof StockAdjustmentSchema>

export const StockAuctionSchema = z
  .object({
    c: z
      .string()
      .meta({
        description:
          'The condition flag indicating that this is an auction. See `v2/stocks/meta/conditions/trade` for more details.\n',
      }),
    p: z.number().meta({ description: 'Auction price.' }),
    s: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Auction trade size.' })
      .exactOptional(),
    t: TimestampSchema,
    x: z
      .string()
      .meta({ description: 'Exchange code. See `v2/stocks/meta/exchanges` for more details.' }),
  })
  .meta({
    description: 'An auction\n',
    examples: [{ c: 'O', p: 135, t: '2022-10-13T13:30:01.688322951Z', x: 'Q' }],
  })

export type StockAuction = z.infer<typeof StockAuctionSchema>

export const StockAuctionFeedSchema = z.string().default('sip')

export type StockAuctionFeed = z.infer<typeof StockAuctionFeedSchema>

export const StockDailyAuctionsSchema = z
  .object({
    c: z
      .array(StockAuctionSchema)
      .meta({
        description:
          'Closing auctions. Every price / exchange / condition triplet is only shown once, with its earliest timestamp.',
      }),
    d: DateSchema,
    o: z.array(StockAuctionSchema).meta({ description: 'Opening auctions.' }),
  })
  .meta({ description: 'Opening and closing auction prices for a given day.\n' })

export type StockDailyAuctions = z.infer<typeof StockDailyAuctionsSchema>

export const StockAuctionsRespSchema = z.object({
  auctions: z.record(z.string(), z.array(StockDailyAuctionsSchema)),
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
})

export type StockAuctionsResp = z.infer<typeof StockAuctionsRespSchema>

export const StockAuctionsRespSingleSchema = z.object({
  auctions: z.array(StockDailyAuctionsSchema),
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
  symbol: z.string(),
})

export type StockAuctionsRespSingle = z.infer<typeof StockAuctionsRespSingleSchema>

export const StockBarSchema = z
  .object({
    c: z.number().meta({ description: 'Closing price.' }),
    h: z.number().meta({ description: 'High price.' }),
    l: z.number().meta({ description: 'Low price.' }),
    n: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Trade count in the bar.' }),
    o: z.number().meta({ description: 'Opening price.' }),
    t: TimestampSchema,
    v: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Bar volume.' }),
    vw: z.number().meta({ description: 'Volume weighted average price.' }),
  })
  .meta({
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
  })

export type StockBar = z.infer<typeof StockBarSchema>

export const StockBarsRespSchema = z.object({
  bars: z.record(z.string(), z.array(StockBarSchema)),
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
})

export type StockBarsResp = z.infer<typeof StockBarsRespSchema>

export const StockBarsRespSingleSchema = z.object({
  bars: z.array(StockBarSchema),
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
  symbol: z.string(),
})

export type StockBarsRespSingle = z.infer<typeof StockBarsRespSingleSchema>

export const StockConditionsSchema = z
  .record(z.string(), z.string())
  .meta({ examples: [{ '@': 'Regular Sale', A: 'Acquisition', B: 'Bunched Trade' }] })

export type StockConditions = z.infer<typeof StockConditionsSchema>

export const StockExchangesSchema = z
  .record(z.string(), z.string())
  .meta({ examples: [{ N: 'New York Stock Exchange', V: 'IEX' }] })

export type StockExchanges = z.infer<typeof StockExchangesSchema>

export const StockHistoricalFeedSchema = z.enum(['iex', 'otc', 'sip', 'boats']).default('sip')

export type StockHistoricalFeed = z.infer<typeof StockHistoricalFeedSchema>

export const StockLatestBarsRespSchema = z.object({
  bars: z.record(z.string(), StockBarSchema),
  currency: z.string().exactOptional(),
})

export type StockLatestBarsResp = z.infer<typeof StockLatestBarsRespSchema>

export const StockLatestBarsRespSingleSchema = z.object({
  bar: StockBarSchema,
  currency: z.string().exactOptional(),
  symbol: z.string(),
})

export type StockLatestBarsRespSingle = z.infer<typeof StockLatestBarsRespSingleSchema>

export const StockLatestFeedSchema = z.enum([
  'delayed_sip',
  'iex',
  'otc',
  'sip',
  'boats',
  'overnight',
])

export type StockLatestFeed = z.infer<typeof StockLatestFeedSchema>

export const StockTapeSchema = z
  .enum(['A', 'B', 'C', 'N', 'O'])
  .meta({
    description:
      '- A: New York Stock Exchange\n- B: NYSE Arca, Bats, IEX and other regional exchanges\n- C: NASDAQ\n- N: Overnight\n- O: OTC\n',
  })

export type StockTape = z.infer<typeof StockTapeSchema>

export const StockQuoteSchema = z
  .object({
    ap: z.number().meta({ description: 'Ask price. 0 means the security has no active ask.' }),
    as: z
      .uint32()
      .meta({ description: 'Ask size in shares (round lots prior to November 3, 2025).' }),
    ax: z
      .string()
      .meta({ description: 'Ask exchange. See `v2/stocks/meta/exchanges` for more details.' }),
    bp: z.number().meta({ description: 'Bid price. 0 means the security has no active bid.' }),
    bs: z
      .uint32()
      .meta({ description: 'Bid size in shares (round lots prior to November 3, 2025).' }),
    bx: z
      .string()
      .meta({ description: 'Bid exchange. See `v2/stocks/meta/exchanges` for more details.' }),
    c: z
      .array(z.string())
      .meta({
        description:
          'Condition flags. See `v2/stocks/meta/conditions/quote` for more details. If the array contains one flag, it applies to both the bid and ask. If the array contains two flags, the first one applies to the bid and the second one to the ask.\n',
      }),
    t: TimestampSchema,
    z: StockTapeSchema,
  })
  .meta({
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
  })

export type StockQuote = z.infer<typeof StockQuoteSchema>

export const StockLatestQuotesRespSchema = z.object({
  currency: z.string().exactOptional(),
  quotes: z.record(z.string(), StockQuoteSchema),
})

export type StockLatestQuotesResp = z.infer<typeof StockLatestQuotesRespSchema>

export const StockLatestQuotesRespSingleSchema = z.object({
  currency: z.string().exactOptional(),
  quote: StockQuoteSchema,
  symbol: z.string(),
})

export type StockLatestQuotesRespSingle = z.infer<typeof StockLatestQuotesRespSingleSchema>

export const StockTradeUpdateSchema = z
  .enum(['canceled', 'incorrect', 'corrected'])
  .meta({
    description:
      "Update to the trade. This field is optional, if it's missing, the trade is valid. Otherwise, it can have these values:\n - canceled: indicates that the trade has been canceled\n - incorrect: indicates that the trade has been corrected and the given trade is no longer valid\n - corrected: indicates that this trade is the correction of a previous (incorrect) trade\n",
  })

export type StockTradeUpdate = z.infer<typeof StockTradeUpdateSchema>

export const StockTradeSchema = z
  .object({
    c: z
      .array(z.string())
      .meta({
        description: 'Condition flags. See `v2/stocks/meta/conditions/trade` for more details.',
      }),
    i: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Trade ID sent by the exchange.' }),
    p: z.number().meta({ description: 'Trade price.' }),
    s: z.uint32().meta({ description: 'Trade size.' }),
    t: TimestampSchema,
    u: StockTradeUpdateSchema.exactOptional(),
    x: z
      .string()
      .meta({ description: 'Exchange code. See `v2/stocks/meta/exchanges` for more details.' }),
    z: StockTapeSchema,
  })
  .meta({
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
  })

export type StockTrade = z.infer<typeof StockTradeSchema>

export const StockLatestTradesRespSchema = z.object({
  currency: z.string().exactOptional(),
  trades: z.record(z.string(), StockTradeSchema),
})

export type StockLatestTradesResp = z.infer<typeof StockLatestTradesRespSchema>

export const StockLatestTradesRespSingleSchema = z.object({
  currency: z.string().exactOptional(),
  symbol: z.string(),
  trade: StockTradeSchema,
})

export type StockLatestTradesRespSingle = z.infer<typeof StockLatestTradesRespSingleSchema>

export const StockQuotesRespSchema = z.object({
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
  quotes: z.record(z.string(), z.array(StockQuoteSchema)),
})

export type StockQuotesResp = z.infer<typeof StockQuotesRespSchema>

export const StockQuotesRespSingleSchema = z.object({
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
  quotes: z.array(StockQuoteSchema),
  symbol: z.string(),
})

export type StockQuotesRespSingle = z.infer<typeof StockQuotesRespSingleSchema>

export const StockSnapshotSchema = z
  .object({
    dailyBar: StockBarSchema.exactOptional(),
    latestQuote: StockQuoteSchema.exactOptional(),
    latestTrade: StockTradeSchema.exactOptional(),
    minuteBar: StockBarSchema.exactOptional(),
    prevDailyBar: StockBarSchema.exactOptional(),
  })
  .meta({
    description:
      'A snapshot provides the latest trade, latest quote, latest minute bar, current daily bar and previous daily bar.\n',
  })

export type StockSnapshot = z.infer<typeof StockSnapshotSchema>

export const StockSnapshotsRespSchema = z.record(z.string(), StockSnapshotSchema)

export type StockSnapshotsResp = z.infer<typeof StockSnapshotsRespSchema>

export const StockSnapshotsRespSingleSchema = z.intersection(
  StockSnapshotSchema,
  z.object({ currency: z.string().exactOptional(), symbol: z.string().exactOptional() }),
)

export type StockSnapshotsRespSingle = z.infer<typeof StockSnapshotsRespSingleSchema>

export const StockTradesRespSchema = z.object({
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
  trades: z.record(z.string(), z.array(StockTradeSchema)),
})

export type StockTradesResp = z.infer<typeof StockTradesRespSchema>

export const StockTradesRespSingleSchema = z.object({
  currency: z.string().exactOptional(),
  next_page_token: NextPageTokenSchema,
  symbol: z.string(),
  trades: z.array(StockTradeSchema),
})

export type StockTradesRespSingle = z.infer<typeof StockTradesRespSingleSchema>

export const StockV3BarSchema = z
  .object({
    c: z
      .string()
      .meta({
        description: 'Price of the last trade in the bar, in the native quotation currency.',
      }),
    h: z
      .string()
      .meta({ description: 'Highest trade price in the bar, in the native quotation currency.' }),
    l: z
      .string()
      .meta({ description: 'Lowest trade price in the bar, in the native quotation currency.' }),
    n: z.string().meta({ description: 'Number of trades in the bar.' }),
    o: z
      .string()
      .meta({
        description: 'Price of the first trade in the bar, in the native quotation currency.',
      }),
    t: TimestampSchema,
    v: z.string().meta({ description: 'Number of shares traded in the bar.' }),
    vw: z
      .string()
      .meta({
        description:
          'Volume-weighted average price of the trades in the bar, in the native quotation currency.',
      }),
  })
  .meta({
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
  })

export type StockV3Bar = z.infer<typeof StockV3BarSchema>

export const StockV3BarsRespSchema = z.object({
  bars: z
    .record(z.string(), z.array(StockV3BarSchema))
    .meta({ description: 'Bars keyed by symbol (`TICKER:MIC`).' }),
  next_page_token: NextPageTokenSchema,
})

export type StockV3BarsResp = z.infer<typeof StockV3BarsRespSchema>

export const StockV3HistoricalFeedSchema = z.enum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'])

export type StockV3HistoricalFeed = z.infer<typeof StockV3HistoricalFeedSchema>

export const StockV3LatestBarsRespSchema = z.object({
  bars: z
    .record(z.string(), StockV3BarSchema)
    .meta({ description: 'The latest minute bars keyed by symbol (`TICKER:MIC`).' }),
})

export type StockV3LatestBarsResp = z.infer<typeof StockV3LatestBarsRespSchema>

export const StockV3LatestFeedSchema = z.enum(['euroctp', 'xetr', 'xhkg', 'xlon', 'xsau'])

export type StockV3LatestFeed = z.infer<typeof StockV3LatestFeedSchema>

export const StockV3QuoteSchema = z
  .object({
    ap: z.string().meta({ description: 'Best ask price, in the native quotation currency.' }),
    as: z.string().meta({ description: 'Number of shares available at the best ask price.' }),
    bp: z.string().meta({ description: 'Best bid price, in the native quotation currency.' }),
    bs: z.string().meta({ description: 'Number of shares available at the best bid price.' }),
    t: TimestampSchema,
  })
  .meta({
    description: 'The best bid and offer (BBO) for the symbol.\n',
    examples: [
      { ap: '57.84', as: '260', bp: '57.82', bs: '520', t: '2026-09-24T13:30:00.041325568Z' },
    ],
  })

export type StockV3Quote = z.infer<typeof StockV3QuoteSchema>

export const StockV3LatestQuotesRespSchema = z.object({
  quotes: z
    .record(z.string(), StockV3QuoteSchema)
    .meta({ description: 'The latest quotes keyed by symbol (`TICKER:MIC`).' }),
})

export type StockV3LatestQuotesResp = z.infer<typeof StockV3LatestQuotesRespSchema>

export const StockV3TradeSchema = z
  .object({
    i: z
      .string()
      .meta({ description: 'Trade ID. Omitted when the venue does not publish one.' })
      .exactOptional(),
    m: z
      .string()
      .meta({
        description:
          'MIC of the execution venue that published the print. It can differ from the listing MIC in the symbol.',
      }),
    p: z.string().meta({ description: 'Trade price, in the native quotation currency.' }),
    s: z.string().meta({ description: 'Number of shares traded.' }),
    t: TimestampSchema,
  })
  .meta({
    description:
      'A trade print published by an execution venue.\nTrades may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
    examples: [
      { i: '1', m: 'XETR', p: '57.84', s: '120', t: '2026-09-24T13:30:00.086175744Z' },
      { m: 'CEUX', p: '57.84', s: '45', t: '2026-09-24T13:30:01.244839680Z' },
    ],
  })

export type StockV3Trade = z.infer<typeof StockV3TradeSchema>

export const StockV3LatestTradesRespSchema = z.object({
  trades: z
    .record(z.string(), StockV3TradeSchema)
    .meta({ description: 'The latest trades keyed by symbol (`TICKER:MIC`).' }),
})

export type StockV3LatestTradesResp = z.infer<typeof StockV3LatestTradesRespSchema>

export const StockV3QuotesRespSchema = z.object({
  next_page_token: NextPageTokenSchema,
  quotes: z
    .record(z.string(), z.array(StockV3QuoteSchema))
    .meta({ description: 'Quotes keyed by symbol (`TICKER:MIC`).' }),
})

export type StockV3QuotesResp = z.infer<typeof StockV3QuotesRespSchema>

export const StockV3SnapshotSchema = z
  .object({
    daily_bar: StockV3BarSchema.exactOptional(),
    latest_quote: StockV3QuoteSchema.exactOptional(),
    latest_trade: StockV3TradeSchema.exactOptional(),
    minute_bar: StockV3BarSchema.exactOptional(),
    prev_daily_bar: StockV3BarSchema.exactOptional(),
  })
  .meta({
    description:
      'The latest trade, latest quote, minute bar, current daily bar, and previous daily bar for one symbol.\nBars are not adjusted after splits or dividends. Symbol mapping is also not supported: in case of a name change the symbol active at the time must be used.\nTrades and bars may include prints that were later corrected or cancelled. Corrections and cancel/error events are not applied.\n',
  })

export type StockV3Snapshot = z.infer<typeof StockV3SnapshotSchema>

export const StockV3SnapshotsRespSchema = z.object({
  snapshots: z
    .record(z.string(), StockV3SnapshotSchema)
    .meta({ description: 'Snapshots keyed by symbol (`TICKER:MIC`).' }),
})

export type StockV3SnapshotsResp = z.infer<typeof StockV3SnapshotsRespSchema>

export const StockV3TradesRespSchema = z.object({
  next_page_token: NextPageTokenSchema,
  trades: z
    .record(z.string(), z.array(StockV3TradeSchema))
    .meta({ description: 'Trades keyed by symbol (`TICKER:MIC`).' }),
})

export type StockV3TradesResp = z.infer<typeof StockV3TradesRespSchema>

export const CasCusipsParamsSchema = z.string()
export const CasDataQualityParamsSchema = DataQualitySchema
export const CasEndParamsSchema = z.iso.date()
export const CasEventsLastEventIdParamsSchema = EventIdSchema
export const CasEventsRegionParamsSchema = z.enum(['all', 'us', 'non_us']).default('all')
export const CasEventsSinceParamsSchema = z.iso.datetime({ offset: true })
export const CasEventsSinceIdParamsSchema = EventIdSchema
export const CasEventsTypeParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(CorporateActionEventTypeSchema),
  ),
)
export const CasEventsUntilParamsSchema = z.iso.datetime({ offset: true })
export const CasEventsUntilIdParamsSchema = EventIdSchema
export const CasIdsParamsSchema = z.string()
export const CasLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  )
  .default(100)
export const CasRegionParamsSchema = RegionSchema
export const CasStartParamsSchema = z.iso.date()
export const CasSymbolsParamsSchema = z.string()
export const CasTypesParamsSchema = z.string()
export const CryptoHistoricalLocParamsSchema = CryptoHistoricalLocSchema
export const CryptoLatestLocParamsSchema = CryptoLatestLocSchema
export const CryptoSymbolsParamsSchema = z.string()
export const EndParamsSchema = z.iso.datetime({ offset: true })
export const EndUserIdParamsSchema = z.uuid()
export const IsinsParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(10000),
  )
  .default(1000)
export const MostActivesByParamsSchema = z.enum(['volume', 'trades']).default('volume')
export const MostActivesTopParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(100),
  )
  .default(10)
export const MoversMarketTypeParamsSchema = MarketTypeSchema
export const MoversTopParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(50),
  )
  .default(10)
export const NewsSortParamsSchema = z.enum(['asc', 'desc']).default('desc')
export const OptionFeedParamsSchema = OptionFeedSchema
export const OptionSnapshotLimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  )
  .default(100)
export const OptionSymbolsParamsSchema = z.string()
export const OptionUnderlyingSymbolParamsSchema = z.string()
export const OptionUpdatedSinceParamsSchema = z.iso.datetime({ offset: true })
export const PageTokenParamsSchema = z.string()
export const SortParamsSchema = z.intersection(SortSchema, z.string())
export const StartParamsSchema = z.iso.datetime({ offset: true })
export const StockAdjustmentParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StockAdjustmentSchema).min(1),
    )
    .default(['raw']),
)
export const StockAsofParamsSchema = z.string()
export const StockAuctionFeedParamsSchema = StockAuctionFeedSchema
export const StockCurrencyParamsSchema = z.string()
export const StockHistoricalFeedParamsSchema = StockHistoricalFeedSchema
export const StockLatestFeedParamsSchema = StockLatestFeedSchema
export const StockSymbolParamsSchema = z.string()
export const StockSymbolsParamsSchema = z.string()
export const StockV3EndParamsSchema = z.union([z.iso.datetime({ offset: true }), z.iso.date()])
export const StockV3HistoricalFeedParamsSchema = StockV3HistoricalFeedSchema
export const StockV3LatestFeedParamsSchema = StockV3LatestFeedSchema
export const StockV3PageSizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(10000),
  )
  .default(1000)
export const StockV3SortParamsSchema = z.intersection(SortSchema, z.string())
export const StockV3StartParamsSchema = z.union([z.iso.datetime({ offset: true }), z.iso.date()])
export const StockV3SymbolsParamsSchema = z.string()
export const SymbolParamsSchema = z.string()
export const TimeframeParamsSchema = z.string()
export const TradeSizeParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32(),
)

export const RatelimitLimitHeaderSchema = z.int()
export const RatelimitRemainingHeaderSchema = z.int()
export const RatelimitResetHeaderSchema = z.int()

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
  query: z.object({
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CorporateActionEventTypeSchema),
      )
      .exactOptional(),
    region: z.enum(['all', 'us', 'non_us']).default('all').exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: EventIdSchema.exactOptional(),
    until_id: EventIdSchema.exactOptional(),
  }),
  header: z.object({ 'last-event-id': EventIdSchema.exactOptional() }),
})

export const getV1beta1FixedIncomeLatestPricesHandler = defineHandler({
  query: z.object({ isins: z.string() }),
  response: FixedIncomeLatestPricesRespSchema,
})

export const getV1beta1FixedIncomeLatestQuotesHandler = defineHandler({
  query: z.object({
    isins: z.string(),
    trade_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: FixedIncomeLatestQuotesRespSchema,
})

export const getV1beta1LogosSymbolHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({ placeholder: z.stringbool().default(true).exactOptional() }),
})

export const getV1beta1NewsHandler = defineHandler({
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    symbols: z
      .string()
      .meta({ examples: ['AAPL,TSLA,BTCUSD'] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .exactOptional(),
    include_content: z.stringbool().exactOptional(),
    exclude_contentless: z.stringbool().exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: NewsRespSchema,
})

export const getV1beta1OptionsBarsHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    timeframe: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  response: OptionBarsRespSchema,
})

export const getV1beta1OptionsMetaConditionsTicktypeHandler = defineHandler({
  param: z.object({ ticktype: z.enum(['trade', 'quote']) }),
  response: OptionConditionsSchema,
})

export const getV1beta1OptionsMetaExchangesHandler = defineHandler({
  response: OptionExchangesSchema,
})

export const getV1beta1OptionsQuotesLatestHandler = defineHandler({
  query: z.object({ symbols: z.string(), feed: OptionFeedSchema.exactOptional() }),
  response: OptionLatestQuotesRespSchema,
})

export const getV1beta1OptionsSnapshotsHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    feed: OptionFeedSchema.exactOptional(),
    updated_since: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: OptionSnapshotsRespSchema,
})

export const getV1beta1OptionsSnapshotsUnderlyingSymbolHandler = defineHandler({
  param: z.object({ underlying_symbol: z.string() }),
  query: z.object({
    feed: OptionFeedSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    updated_since: z.iso.datetime({ offset: true }).exactOptional(),
    page_token: z.string().exactOptional(),
    type: z.enum(['call', 'put']).exactOptional(),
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
    expiration_date: z.iso.date().exactOptional(),
    expiration_date_gte: z.iso.date().exactOptional(),
    expiration_date_lte: z.iso.date().exactOptional(),
    root_symbol: z.string().exactOptional(),
  }),
  response: OptionSnapshotsRespSchema,
})

export const getV1beta1OptionsTradesHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  response: OptionTradesRespSchema,
})

export const getV1beta1OptionsTradesLatestHandler = defineHandler({
  query: z.object({ symbols: z.string(), feed: OptionFeedSchema.exactOptional() }),
  response: OptionLatestTradesRespSchema,
})

export const getV1beta1ScreenerMarketTypeMoversHandler = defineHandler({
  param: z.object({ market_type: MarketTypeSchema }),
  query: z.object({
    top: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(50),
      )
      .default(10)
      .exactOptional(),
  }),
  response: MoversRespSchema,
})

export const getV1beta1ScreenerStocksMostActivesHandler = defineHandler({
  query: z.object({
    by: z.enum(['volume', 'trades']).default('volume').exactOptional(),
    top: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
  }),
  response: MostActivesRespSchema,
})

export const getV1beta3CryptoLocBarsHandler = defineHandler({
  param: z.object({ loc: CryptoHistoricalLocSchema }),
  query: z.object({
    symbols: z.string(),
    timeframe: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  response: CryptoBarsRespSchema,
})

export const getV1beta3CryptoLocLatestBarsHandler = defineHandler({
  param: z.object({ loc: CryptoLatestLocSchema }),
  query: z.object({ symbols: z.string() }),
  response: CryptoLatestBarsRespSchema,
})

export const getV1beta3CryptoLocLatestOrderbooksHandler = defineHandler({
  param: z.object({ loc: CryptoLatestLocSchema }),
  query: z.object({ symbols: z.string() }),
  response: CryptoLatestOrderbooksRespSchema,
})

export const getV1beta3CryptoLocLatestQuotesHandler = defineHandler({
  param: z.object({ loc: CryptoLatestLocSchema }),
  query: z.object({ symbols: z.string() }),
  response: CryptoLatestQuotesRespSchema,
})

export const getV1beta3CryptoLocLatestTradesHandler = defineHandler({
  param: z.object({ loc: CryptoLatestLocSchema }),
  query: z.object({ symbols: z.string() }),
  response: CryptoLatestTradesRespSchema,
})

export const getV1beta3CryptoLocQuotesHandler = defineHandler({
  param: z.object({ loc: CryptoHistoricalLocSchema }),
  query: z.object({
    symbols: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  response: CryptoQuotesRespSchema,
})

export const getV1beta3CryptoLocSnapshotsHandler = defineHandler({
  param: z.object({ loc: CryptoLatestLocSchema }),
  query: z.object({ symbols: z.string() }),
  response: CryptoSnapshotsRespSchema,
})

export const getV1beta3CryptoLocTradesHandler = defineHandler({
  param: z.object({ loc: CryptoHistoricalLocSchema }),
  query: z.object({
    symbols: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  response: CryptoTradesRespSchema,
})

export const getV1CorporateActionsHandler = defineHandler({
  query: z.object({
    symbols: z.string().exactOptional(),
    cusips: z.string().exactOptional(),
    types: z.string().exactOptional(),
    region: RegionSchema.exactOptional(),
    start: z.iso.date().exactOptional(),
    end: z.iso.date().exactOptional(),
    ids: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    data_quality: DataQualitySchema.exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  response: CorporateActionsRespSchema,
})

export const getV2StocksSymbolAuctionsHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    asof: z.string().exactOptional(),
    feed: StockAuctionFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockAuctionsRespSingleSchema,
})

export const getV2StocksSymbolBarsHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({
    timeframe: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    adjustment: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StockAdjustmentSchema).min(1),
      )
      .default(['raw'])
      .exactOptional(),
    asof: z.string().exactOptional(),
    feed: StockHistoricalFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockBarsRespSingleSchema,
})

export const getV2StocksSymbolBarsLatestHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({
    feed: StockLatestFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockLatestBarsRespSingleSchema,
})

export const getV2StocksSymbolQuotesHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    asof: z.string().exactOptional(),
    feed: StockHistoricalFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockQuotesRespSingleSchema,
})

export const getV2StocksSymbolQuotesLatestHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({
    feed: StockLatestFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockLatestQuotesRespSingleSchema,
})

export const getV2StocksSymbolSnapshotHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({
    feed: StockLatestFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockSnapshotsRespSingleSchema,
})

export const getV2StocksSymbolTradesHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    asof: z.string().exactOptional(),
    feed: StockHistoricalFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockTradesRespSingleSchema,
})

export const getV2StocksSymbolTradesLatestHandler = defineHandler({
  param: z.object({ symbol: z.string() }),
  query: z.object({
    feed: StockLatestFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockLatestTradesRespSingleSchema,
})

export const getV2StocksAuctionsHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    asof: z.string().exactOptional(),
    feed: StockAuctionFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockAuctionsRespSchema,
})

export const getV2StocksBarsHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    timeframe: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    adjustment: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StockAdjustmentSchema).min(1),
      )
      .default(['raw'])
      .exactOptional(),
    asof: z.string().exactOptional(),
    feed: StockHistoricalFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockBarsRespSchema,
})

export const getV2StocksBarsLatestHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    feed: StockLatestFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockLatestBarsRespSchema,
})

export const getV2StocksMetaConditionsTicktypeHandler = defineHandler({
  param: z.object({ ticktype: z.enum(['trade', 'quote']) }),
  query: z.object({ tape: z.enum(['A', 'B', 'C']) }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockConditionsSchema,
})

export const getV2StocksMetaExchangesHandler = defineHandler({
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockExchangesSchema,
})

export const getV2StocksQuotesHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    asof: z.string().exactOptional(),
    feed: StockHistoricalFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockQuotesRespSchema,
})

export const getV2StocksQuotesLatestHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    feed: StockLatestFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockLatestQuotesRespSchema,
})

export const getV2StocksSnapshotsHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    feed: StockLatestFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockSnapshotsRespSchema,
})

export const getV2StocksTradesHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    asof: z.string().exactOptional(),
    feed: StockHistoricalFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
    page_token: z.string().exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockTradesRespSchema,
})

export const getV2StocksTradesLatestHandler = defineHandler({
  query: z.object({
    symbols: z.string(),
    feed: StockLatestFeedSchema.exactOptional(),
    currency: z.string().exactOptional(),
  }),
  header: z.object({ 'end-user-id': z.uuid().exactOptional() }),
  response: StockLatestTradesRespSchema,
})

export const getV3StocksFeedBarsHandler = defineHandler({
  param: z.object({ feed: StockV3HistoricalFeedSchema }),
  query: z.object({
    symbols: z.string(),
    timeframe: z.string(),
    start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
    end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: StockV3BarsRespSchema,
})

export const getV3StocksFeedLatestBarsHandler = defineHandler({
  param: z.object({ feed: StockV3LatestFeedSchema }),
  query: z.object({ symbols: z.string() }),
  response: StockV3LatestBarsRespSchema,
})

export const getV3StocksFeedLatestQuotesHandler = defineHandler({
  param: z.object({ feed: StockV3LatestFeedSchema }),
  query: z.object({ symbols: z.string() }),
  response: StockV3LatestQuotesRespSchema,
})

export const getV3StocksFeedLatestTradesHandler = defineHandler({
  param: z.object({ feed: StockV3LatestFeedSchema }),
  query: z.object({ symbols: z.string() }),
  response: StockV3LatestTradesRespSchema,
})

export const getV3StocksFeedQuotesHandler = defineHandler({
  param: z.object({ feed: StockV3HistoricalFeedSchema }),
  query: z.object({
    symbols: z.string(),
    start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
    end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: StockV3QuotesRespSchema,
})

export const getV3StocksFeedSnapshotsHandler = defineHandler({
  param: z.object({ feed: StockV3LatestFeedSchema }),
  query: z.object({ symbols: z.string() }),
  response: StockV3SnapshotsRespSchema,
})

export const getV3StocksFeedTradesHandler = defineHandler({
  param: z.object({ feed: StockV3HistoricalFeedSchema }),
  query: z.object({
    symbols: z.string(),
    start: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
    end: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    sort: z.intersection(SortSchema, z.string()).exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: StockV3TradesRespSchema,
})
