import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiBadRequestErrorResponseBodySchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error code', examples: [400] }),
  message: z.string().meta({ description: 'Error message', examples: ['Invalid request'] }),
  status: z.string().meta({ description: 'Error status', examples: ['error'] }),
})

export type ApiBadRequestErrorResponseBody = z.infer<typeof ApiBadRequestErrorResponseBodySchema>

export const ApiForbiddenErrorResponseBodySchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error code', examples: [403] }),
  message: z
    .string()
    .meta({
      description: 'Error message',
      examples: ['API key lacks permissions for the requested resource'],
    }),
  status: z.string().meta({ description: 'Error status', examples: ['error'] }),
})

export type ApiForbiddenErrorResponseBody = z.infer<typeof ApiForbiddenErrorResponseBodySchema>

export const ApiInternalServerErrorResponseBodySchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error code', examples: [500] }),
  message: z.string().meta({ description: 'Error message', examples: ['Internal server error'] }),
  status: z.string().meta({ description: 'Error status', examples: ['error'] }),
})

export type ApiInternalServerErrorResponseBody = z.infer<
  typeof ApiInternalServerErrorResponseBodySchema
>

export const ApiNotFoundErrorResponseBodySchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error code', examples: [404] }),
  message: z
    .string()
    .meta({
      description: 'Error message',
      examples: ['symbol or figi parameter is missing or invalid'],
    }),
  status: z.string().meta({ description: 'Error status', examples: ['error'] }),
})

export type ApiNotFoundErrorResponseBody = z.infer<typeof ApiNotFoundErrorResponseBodySchema>

export const ApiParameterTooLongErrorResponseBodySchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error code', examples: [414] }),
  message: z
    .string()
    .meta({
      description: 'Error message',
      examples: ['Input parameter array exceeds the allowed length'],
    }),
  status: z.string().meta({ description: 'Error status', examples: ['error'] }),
})

export type ApiParameterTooLongErrorResponseBody = z.infer<
  typeof ApiParameterTooLongErrorResponseBodySchema
>

export const ApiTooManyRequestsErrorResponseBodySchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error code', examples: [429] }),
  message: z
    .string()
    .meta({
      description: 'Error message',
      examples: [
        'You have run out of API credits for the current minute. 1000 API credits were used, with the current limit being 987. Wait for the next minute or consider upgrading your plan at https://twelvedata.com/pricing',
      ],
    }),
  status: z.string().meta({ description: 'Error status', examples: ['error'] }),
})

export type ApiTooManyRequestsErrorResponseBody = z.infer<
  typeof ApiTooManyRequestsErrorResponseBodySchema
>

export const ApiUnauthorizedErrorResponseBodySchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error code', examples: [401] }),
  message: z
    .string()
    .meta({
      description: 'Error message',
      examples: ['apikey parameter is incorrect or not specified'],
    }),
  status: z.string().meta({ description: 'Error status', examples: ['error'] }),
})

export type ApiUnauthorizedErrorResponseBody = z.infer<
  typeof ApiUnauthorizedErrorResponseBodySchema
>

export const AssetsInfoCurrentAssetsReceivablesSchema = z
  .object({
    total_receivables: z
      .number()
      .meta({ description: 'Total receivables', examples: [60985000000] })
      .exactOptional(),
    accounts_receivable: z
      .number()
      .meta({ description: 'Accounts receivable', examples: [29508000000] })
      .exactOptional(),
    gross_accounts_receivable: z
      .number()
      .meta({ description: 'Gross accounts receivable', examples: [29508000000] })
      .exactOptional(),
    allowance_for_doubtful_accounts_receivable: z
      .number()
      .meta({ description: 'Allowance for doubtful accounts receivable', examples: [29508000000] })
      .exactOptional(),
    receivables_adjustments_allowances: z
      .number()
      .meta({ description: 'Receivables adjustments allowances', examples: [29508000000] })
      .exactOptional(),
    other_receivables: z
      .number()
      .meta({ description: 'Other receivables', examples: [31477000000] })
      .exactOptional(),
    due_from_related_parties_current: z
      .number()
      .meta({ description: 'Due from related parties current', examples: [31477000000] })
      .exactOptional(),
    taxes_receivable: z
      .number()
      .meta({ description: 'Taxes receivable', examples: [31477000000] })
      .exactOptional(),
    accrued_interest_receivable: z
      .number()
      .meta({ description: 'Accrued interest receivable', examples: [31477000000] })
      .exactOptional(),
    notes_receivable: z
      .number()
      .meta({ description: 'Notes receivable', examples: [31477000000] })
      .exactOptional(),
    loans_receivable: z
      .number()
      .meta({ description: 'Loans receivable', examples: [31477000000] })
      .exactOptional(),
  })
  .meta({ description: 'Receivables information' })

export type AssetsInfoCurrentAssetsReceivables = z.infer<
  typeof AssetsInfoCurrentAssetsReceivablesSchema
>

export const AssetsInfoCurrentAssetsInventorySchema = z
  .object({
    total_inventory: z
      .number()
      .meta({ description: 'Total inventory', examples: [6331000000] })
      .exactOptional(),
    inventories_adjustments_allowances: z
      .number()
      .meta({ description: 'Inventories adjustments allowances', examples: [6331000000] })
      .exactOptional(),
    other_inventories: z
      .number()
      .meta({ description: 'Other inventories', examples: [6331000000] })
      .exactOptional(),
    finished_goods: z
      .number()
      .meta({ description: 'Finished goods', examples: [6331000000] })
      .exactOptional(),
    work_in_process: z
      .number()
      .meta({ description: 'Work in process', examples: [6331000000] })
      .exactOptional(),
    raw_materials: z
      .number()
      .meta({ description: 'Raw materials', examples: [6331000000] })
      .exactOptional(),
  })
  .meta({ description: 'Inventory information' })

export type AssetsInfoCurrentAssetsInventory = z.infer<
  typeof AssetsInfoCurrentAssetsInventorySchema
>

export const AssetsInfoCurrentAssetsSchema = z
  .object({
    total_current_assets: z
      .number()
      .meta({ description: 'Total current assets', examples: [143566000000] })
      .exactOptional(),
    cash_cash_equivalents_and_short_term_investments: z
      .number()
      .meta({
        description: 'Cash cash equivalents and short term investments',
        examples: [61555000000],
      })
      .exactOptional(),
    cash_and_cash_equivalents: z
      .number()
      .meta({ description: 'Cash and cash equivalents', examples: [29965000000] })
      .exactOptional(),
    cash_equivalents: z
      .number()
      .meta({ description: 'Cash equivalents', examples: [1606000000] })
      .exactOptional(),
    cash_financial: z
      .number()
      .meta({ description: 'Cash financial', examples: [28359000000] })
      .exactOptional(),
    other_short_term_investments: z
      .number()
      .meta({ description: 'Other short term investments', examples: [31590000000] })
      .exactOptional(),
    restricted_cash: z
      .number()
      .meta({ description: 'Restricted cash', examples: [31590000000] })
      .exactOptional(),
    receivables: AssetsInfoCurrentAssetsReceivablesSchema.exactOptional(),
    inventory: AssetsInfoCurrentAssetsInventorySchema.exactOptional(),
    prepaid_assets: z
      .number()
      .meta({ description: 'Prepaid assets', examples: [14695000000] })
      .exactOptional(),
    current_deferred_assets: z
      .number()
      .meta({ description: 'Current deferred assets', examples: [14695000000] })
      .exactOptional(),
    current_deferred_taxes_assets: z
      .number()
      .meta({ description: 'Current deferred taxes assets', examples: [14695000000] })
      .exactOptional(),
    assets_held_for_sale_current: z
      .number()
      .meta({ description: 'Assets held for sale current', examples: [14695000000] })
      .exactOptional(),
    hedging_assets_current: z
      .number()
      .meta({ description: 'Hedging assets current', examples: [14695000000] })
      .exactOptional(),
    other_current_assets: z
      .number()
      .meta({ description: 'Other current assets', examples: [14695000000] })
      .exactOptional(),
  })
  .meta({ description: 'Current assets information' })

export type AssetsInfoCurrentAssets = z.infer<typeof AssetsInfoCurrentAssetsSchema>

export const AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema = z
  .object({
    goodwill: z
      .number()
      .meta({ description: 'Goodwill', examples: [100544000000] })
      .exactOptional(),
    other_intangible_assets: z
      .number()
      .meta({ description: 'Other intangible assets', examples: [100544000000] })
      .exactOptional(),
    total_goodwill_and_intangible_assets: z
      .number()
      .meta({ description: 'Total goodwill and intangible assets', examples: [100544000000] })
      .exactOptional(),
  })
  .meta({ description: 'Goodwill and other intangible assets information' })

export type AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssets = z.infer<
  typeof AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema
>

export const AssetsInfoNonCurrentAssetsSchema = z
  .object({
    total_non_current_assets: z
      .number()
      .meta({ description: 'Total non current assets', examples: [209017000000] })
      .exactOptional(),
    financial_assets: z
      .number()
      .meta({ description: 'Financial assets', examples: [209017000000] })
      .exactOptional(),
    investments_and_advances: z
      .number()
      .meta({ description: 'Investments and advances', examples: [100544000000] })
      .exactOptional(),
    other_investments: z
      .number()
      .meta({ description: 'Other investments', examples: [100544000000] })
      .exactOptional(),
    investment_in_financial_assets: z
      .number()
      .meta({ description: 'Investment in financial assets', examples: [100544000000] })
      .exactOptional(),
    held_to_maturity_securities: z
      .number()
      .meta({ description: 'Held to maturity securities', examples: [100544000000] })
      .exactOptional(),
    available_for_sale_securities: z
      .number()
      .meta({ description: 'Available for sale securities', examples: [100544000000] })
      .exactOptional(),
    financial_assets_designated_as_fair_value_through_profit_or_loss_total: z
      .number()
      .meta({
        description: 'Financial assets designated as fair value through profit or loss total',
        examples: [100544000000],
      })
      .exactOptional(),
    trading_securities: z
      .number()
      .meta({ description: 'Trading securities', examples: [100544000000] })
      .exactOptional(),
    long_term_equity_investment: z
      .number()
      .meta({ description: 'Long term equity investment', examples: [100544000000] })
      .exactOptional(),
    investments_in_joint_ventures_at_cost: z
      .number()
      .meta({ description: 'Investments in joint ventures at cost', examples: [100544000000] })
      .exactOptional(),
    investments_in_other_ventures_under_equity_method: z
      .number()
      .meta({
        description: 'Investments in other ventures under equity method',
        examples: [100544000000],
      })
      .exactOptional(),
    investments_in_associates_at_cost: z
      .number()
      .meta({ description: 'Investments in associates at cost', examples: [100544000000] })
      .exactOptional(),
    investments_in_subsidiaries_at_cost: z
      .number()
      .meta({ description: 'Investments in subsidiaries at cost', examples: [100544000000] })
      .exactOptional(),
    investment_properties: z
      .number()
      .meta({ description: 'Investment properties', examples: [100544000000] })
      .exactOptional(),
    goodwill_and_other_intangible_assets:
      AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema.exactOptional(),
    net_ppe: z
      .number()
      .meta({ description: 'Net ppe', examples: [54376000000] })
      .exactOptional(),
    gross_ppe: z
      .number()
      .meta({ description: 'Gross ppe', examples: [125260000000] })
      .exactOptional(),
    accumulated_depreciation: z
      .number()
      .meta({ description: 'Accumulated depreciation', examples: [-70884000000] })
      .exactOptional(),
    leases: z
      .number()
      .meta({ description: 'Leases', examples: [12839000000] })
      .exactOptional(),
    construction_in_progress: z
      .number()
      .meta({ description: 'Construction in progress', examples: [12839000000] })
      .exactOptional(),
    other_properties: z
      .number()
      .meta({ description: 'Other properties', examples: [10661000000] })
      .exactOptional(),
    machinery_furniture_equipment: z
      .number()
      .meta({ description: 'Machinery furniture equipment', examples: [78314000000] })
      .exactOptional(),
    buildings_and_improvements: z
      .number()
      .meta({ description: 'Buildings and improvements', examples: [12839000000] })
      .exactOptional(),
    land_and_improvements: z
      .number()
      .meta({ description: 'Land and improvements', examples: [23446000000] })
      .exactOptional(),
    properties: z
      .number()
      .meta({ description: 'Properties', examples: [0] })
      .exactOptional(),
    non_current_accounts_receivable: z
      .number()
      .meta({ description: 'Non current accounts receivable', examples: [12839000000] })
      .exactOptional(),
    non_current_note_receivables: z
      .number()
      .meta({ description: 'Non current note receivables', examples: [12839000000] })
      .exactOptional(),
    due_from_related_parties_non_current: z
      .number()
      .meta({ description: 'Due from related parties non current', examples: [12839000000] })
      .exactOptional(),
    non_current_prepaid_assets: z
      .number()
      .meta({ description: 'Non current prepaid assets', examples: [12839000000] })
      .exactOptional(),
    non_current_deferred_assets: z
      .number()
      .meta({ description: 'Non current deferred assets', examples: [17852000000] })
      .exactOptional(),
    non_current_deferred_taxes_assets: z
      .number()
      .meta({ description: 'Non current deferred taxes assets', examples: [17852000000] })
      .exactOptional(),
    defined_pension_benefit: z
      .number()
      .meta({ description: 'Defined pension benefit', examples: [12839000000] })
      .exactOptional(),
    other_non_current_assets: z
      .number()
      .meta({ description: 'Other non current assets', examples: [36245000000] })
      .exactOptional(),
  })
  .meta({ description: 'Non-current assets information' })

export type AssetsInfoNonCurrentAssets = z.infer<typeof AssetsInfoNonCurrentAssetsSchema>

export const AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema = z
  .object({
    total_payables_and_accrued_expenses: z
      .number()
      .meta({ description: 'Total payables and accrued expenses', examples: [71430000000] })
      .exactOptional(),
    accounts_payable: z
      .number()
      .meta({ description: 'Accounts payable', examples: [62611000000] })
      .exactOptional(),
    current_accrued_expenses: z
      .number()
      .meta({ description: 'Current accrued expenses', examples: [9822000000] })
      .exactOptional(),
    interest_payable: z
      .number()
      .meta({ description: 'Interest payable', examples: [9822000000] })
      .exactOptional(),
    payables: z
      .number()
      .meta({ description: 'Payables', examples: [71430000000] })
      .exactOptional(),
    other_payable: z
      .number()
      .meta({ description: 'Other payable', examples: [9822000000] })
      .exactOptional(),
    due_to_related_parties_current: z
      .number()
      .meta({ description: 'Due to related parties current', examples: [9822000000] })
      .exactOptional(),
    dividends_payable: z
      .number()
      .meta({ description: 'Dividends payable', examples: [9822000000] })
      .exactOptional(),
    total_tax_payable: z
      .number()
      .meta({ description: 'Total tax payable', examples: [8819000000] })
      .exactOptional(),
    income_tax_payable: z
      .number()
      .meta({ description: 'Income tax payable', examples: [8819000000] })
      .exactOptional(),
  })
  .meta({ description: 'Payables and accrued expenses information' })

export type AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpenses = z.infer<
  typeof AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema
>

export const AssetsInfoLiabilitiesCurrentLiabilitiesSchema = z
  .object({
    total_current_liabilities: z
      .number()
      .meta({ description: 'Total current liabilities', examples: [145308000000] })
      .exactOptional(),
    current_debt_and_capital_lease_obligation: z
      .number()
      .meta({ description: 'Current debt and capital lease obligation', examples: [17382000000] })
      .exactOptional(),
    current_debt: z
      .number()
      .meta({ description: 'Current debt', examples: [15807000000] })
      .exactOptional(),
    current_capital_lease_obligation: z
      .number()
      .meta({ description: 'Current capital lease obligation', examples: [1575000000] })
      .exactOptional(),
    other_current_borrowings: z
      .number()
      .meta({ description: 'Other current borrowings', examples: [9822000000] })
      .exactOptional(),
    line_of_credit: z
      .number()
      .meta({ description: 'Line of credit', examples: [9822000000] })
      .exactOptional(),
    commercial_paper: z
      .number()
      .meta({ description: 'Commercial paper', examples: [5985000000] })
      .exactOptional(),
    current_notes_payable: z
      .number()
      .meta({ description: 'Current notes payable', examples: [9822000000] })
      .exactOptional(),
    current_provisions: z
      .number()
      .meta({ description: 'Current provisions', examples: [9822000000] })
      .exactOptional(),
    payables_and_accrued_expenses:
      AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema.exactOptional(),
    pension_and_other_post_retirement_benefit_plans_current: z
      .number()
      .meta({
        description: 'Pension and other post retirement benefit plans current',
        examples: [8061000000],
      })
      .exactOptional(),
    employee_benefits: z
      .number()
      .meta({ description: 'Employee benefits', examples: [8061000000] })
      .exactOptional(),
    current_deferred_liabilities: z
      .number()
      .meta({ description: 'Current deferred liabilities', examples: [8061000000] })
      .exactOptional(),
    current_deferred_revenue: z
      .number()
      .meta({ description: 'Current deferred revenue', examples: [8061000000] })
      .exactOptional(),
    current_deferred_taxes_liabilities: z
      .number()
      .meta({ description: 'Current deferred taxes liabilities', examples: [8061000000] })
      .exactOptional(),
    other_current_liabilities: z
      .number()
      .meta({ description: 'Other current liabilities', examples: [48435000000] })
      .exactOptional(),
    liabilities_held_for_sale_non_current: z
      .number()
      .meta({ description: 'Liabilities held for sale non current', examples: [48435000000] })
      .exactOptional(),
  })
  .meta({ description: 'Current liabilities information' })

export type AssetsInfoLiabilitiesCurrentLiabilities = z.infer<
  typeof AssetsInfoLiabilitiesCurrentLiabilitiesSchema
>

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema =
  z
    .object({
      total_long_term_debt_and_capital_lease_obligation: z
        .number()
        .meta({
          description: 'Total long term debt and capital lease obligation',
          examples: [106548000000],
        })
        .exactOptional(),
      long_term_debt: z
        .number()
        .meta({ description: 'Long term debt', examples: [95281000000] })
        .exactOptional(),
      long_term_capital_lease_obligation: z
        .number()
        .meta({ description: 'Long term capital lease obligation', examples: [11267000000] })
        .exactOptional(),
    })
    .meta({ description: 'Long term debt and capital lease obligation information' })

export type AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligation =
  z.infer<
    typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema
  >

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema = z
  .object({
    total_non_current_liabilities_net_minority_interest: z
      .number()
      .meta({
        description: 'Total non current liabilities net minority interest',
        examples: [145129000000],
      })
      .exactOptional(),
    long_term_debt_and_capital_lease_obligation:
      AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema.exactOptional(),
    long_term_provisions: z
      .number()
      .meta({ description: 'Long term provisions', examples: [15457000000] })
      .exactOptional(),
    non_current_pension_and_other_postretirement_benefit_plans: z
      .number()
      .meta({
        description: 'Non current pension and other postretirement benefit plans',
        examples: [15457000000],
      })
      .exactOptional(),
    non_current_accrued_expenses: z
      .number()
      .meta({ description: 'Non current accrued expenses', examples: [15457000000] })
      .exactOptional(),
    due_to_related_parties_non_current: z
      .number()
      .meta({ description: 'Due to related parties non current', examples: [15457000000] })
      .exactOptional(),
    trade_and_other_payables_non_current: z
      .number()
      .meta({ description: 'Trade and other payables non current', examples: [15457000000] })
      .exactOptional(),
    non_current_deferred_liabilities: z
      .number()
      .meta({ description: 'Non current deferred liabilities', examples: [15457000000] })
      .exactOptional(),
    non_current_deferred_revenue: z
      .number()
      .meta({ description: 'Non current deferred revenue', examples: [15457000000] })
      .exactOptional(),
    non_current_deferred_taxes_liabilities: z
      .number()
      .meta({ description: 'Non current deferred taxes liabilities', examples: [15457000000] })
      .exactOptional(),
    other_non_current_liabilities: z
      .number()
      .meta({ description: 'Other non current liabilities', examples: [23124000000] })
      .exactOptional(),
    preferred_securities_outside_stock_equity: z
      .number()
      .meta({ description: 'Preferred securities outside stock equity', examples: [15457000000] })
      .exactOptional(),
    derivative_product_liabilities: z
      .number()
      .meta({ description: 'Derivative product liabilities', examples: [15457000000] })
      .exactOptional(),
    capital_lease_obligations: z
      .number()
      .meta({ description: 'Capital lease obligations', examples: [12842000000] })
      .exactOptional(),
    restricted_common_stock: z
      .number()
      .meta({ description: 'Restricted common stock', examples: [12842000000] })
      .exactOptional(),
  })
  .meta({ description: 'Non-current liabilities information' })

export type AssetsInfoLiabilitiesNonCurrentLiabilities = z.infer<
  typeof AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema
>

export const EquityInfoCapitalStockSchema = z
  .object({
    common_stock: z
      .number()
      .meta({ description: 'Common stock', examples: [73812000000] })
      .exactOptional(),
    preferred_stock: z
      .number()
      .meta({ description: 'Preferred stock', examples: [73812000000] })
      .exactOptional(),
    total_partnership_capital: z
      .number()
      .meta({ description: 'Total partnership capital', examples: [73812000000] })
      .exactOptional(),
    general_partnership_capital: z
      .number()
      .meta({ description: 'General partnership capital', examples: [73812000000] })
      .exactOptional(),
    limited_partnership_capital: z
      .number()
      .meta({ description: 'Limited partnership capital', examples: [73812000000] })
      .exactOptional(),
    capital_stock: z
      .number()
      .meta({ description: 'Capital stock', examples: [73812000000] })
      .exactOptional(),
    other_capital_stock: z
      .number()
      .meta({ description: 'Other capital stock', examples: [73812000000] })
      .exactOptional(),
    additional_paid_in_capital: z
      .number()
      .meta({ description: 'Additional paid in capital', examples: [73812000000] })
      .exactOptional(),
    retained_earnings: z
      .number()
      .meta({ description: 'Retained earnings', examples: [-214000000] })
      .exactOptional(),
    treasury_stock: z
      .number()
      .meta({ description: 'Treasury stock', examples: [73812000000] })
      .exactOptional(),
    treasury_shares_number: z
      .number()
      .meta({ description: 'Treasury shares number', examples: [0] })
      .exactOptional(),
    ordinary_shares_number: z
      .number()
      .meta({ description: 'Ordinary shares number', examples: [15550061000] })
      .exactOptional(),
    preferred_shares_number: z
      .number()
      .meta({ description: 'Preferred shares number', examples: [73812000000] })
      .exactOptional(),
    share_issued: z
      .number()
      .meta({ description: 'Share issued', examples: [15550061000] })
      .exactOptional(),
  })
  .meta({ description: 'Capital stock information' })

export type EquityInfoCapitalStock = z.infer<typeof EquityInfoCapitalStockSchema>

export const EquityInfoEquityAdjustmentsSchema = z
  .object({
    gains_losses_not_affecting_retained_earnings: z
      .number()
      .meta({
        description: 'Gains losses not affecting retained earnings',
        examples: [-11452000000],
      })
      .exactOptional(),
    other_equity_adjustments: z
      .number()
      .meta({ description: 'Other equity adjustments', examples: [-11452000000] })
      .exactOptional(),
    fixed_assets_revaluation_reserve: z
      .number()
      .meta({ description: 'Fixed assets revaluation reserve', examples: [11452000000] })
      .exactOptional(),
    foreign_currency_translation_adjustments: z
      .number()
      .meta({ description: 'Foreign currency translation adjustments', examples: [11452000000] })
      .exactOptional(),
    minimum_pension_liabilities: z
      .number()
      .meta({ description: 'Minimum pension liabilities', examples: [11452000000] })
      .exactOptional(),
    unrealized_gain_loss: z
      .number()
      .meta({ description: 'Unrealized gain loss', examples: [11452000000] })
      .exactOptional(),
  })
  .meta({ description: 'Equity adjustments information' })

export type EquityInfoEquityAdjustments = z.infer<typeof EquityInfoEquityAdjustmentsSchema>

export const EquityInfoSchema = z
  .object({
    total_equity_gross_minority_interest: z
      .number()
      .meta({ description: 'Total equity gross minority interest', examples: [62146000000] })
      .exactOptional(),
    stockholders_equity: z
      .number()
      .meta({ description: 'Stockholders equity', examples: [62146000000] })
      .exactOptional(),
    common_stock_equity: z
      .number()
      .meta({ description: 'Common stock equity', examples: [62146000000] })
      .exactOptional(),
    preferred_stock_equity: z
      .number()
      .meta({ description: 'Preferred stock equity', examples: [62146000000] })
      .exactOptional(),
    other_equity_interest: z
      .number()
      .meta({ description: 'Other equity interest', examples: [62146000000] })
      .exactOptional(),
    minority_interest: z
      .number()
      .meta({ description: 'Minority interest', examples: [62146000000] })
      .exactOptional(),
    total_capitalization: z
      .number()
      .meta({ description: 'Total capitalization', examples: [157427000000] })
      .exactOptional(),
    net_tangible_assets: z
      .number()
      .meta({ description: 'Net tangible assets', examples: [62146000000] })
      .exactOptional(),
    tangible_book_value: z
      .number()
      .meta({ description: 'Tangible book value', examples: [62146000000] })
      .exactOptional(),
    invested_capital: z
      .number()
      .meta({ description: 'Invested capital', examples: [173234000000] })
      .exactOptional(),
    working_capital: z
      .number()
      .meta({ description: 'Working capital', examples: [-1742000000] })
      .exactOptional(),
    capital_stock: EquityInfoCapitalStockSchema.exactOptional(),
    equity_adjustments: EquityInfoEquityAdjustmentsSchema.exactOptional(),
    net_debt: z
      .number()
      .meta({ description: 'Net debt', examples: [81123000000] })
      .exactOptional(),
    total_debt: z
      .number()
      .meta({ description: 'Total debt', examples: [123930000000] })
      .exactOptional(),
  })
  .meta({ description: 'EquityInfo represents equity information' })

export type EquityInfo = z.infer<typeof EquityInfoSchema>

export const AssetsInfoLiabilitiesSchema = z
  .object({
    total_liabilities_net_minority_interest: z
      .number()
      .meta({ description: 'Total liabilities net minority interest', examples: [290437000000] })
      .exactOptional(),
    current_liabilities: AssetsInfoLiabilitiesCurrentLiabilitiesSchema.exactOptional(),
    non_current_liabilities: AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema.exactOptional(),
    equity: EquityInfoSchema.exactOptional(),
  })
  .meta({ description: 'Liabilities information' })

export type AssetsInfoLiabilities = z.infer<typeof AssetsInfoLiabilitiesSchema>

export const AssetsInfoSchema = z
  .object({
    total_assets: z
      .number()
      .meta({ description: 'Total assets', examples: [352583000000] })
      .exactOptional(),
    current_assets: AssetsInfoCurrentAssetsSchema.exactOptional(),
    non_current_assets: AssetsInfoNonCurrentAssetsSchema.exactOptional(),
    liabilities: AssetsInfoLiabilitiesSchema.exactOptional(),
  })
  .meta({ description: 'AssetsInfo represents assets information in the balance sheet' })

export type AssetsInfo = z.infer<typeof AssetsInfoSchema>

export const BalanceSheetConsolidatedItemSchema = z
  .object({
    fiscal_date: z
      .string()
      .meta({ description: 'Date of fiscal period ending', examples: ['2023-09-30'] }),
    assets: AssetsInfoSchema.exactOptional(),
  })
  .meta({ description: 'Balance sheet for a specific fiscal date' })

export type BalanceSheetConsolidatedItem = z.infer<typeof BalanceSheetConsolidatedItemSchema>

export const BondsResponseItemAccessSchema = z
  .object({
    global: z.string().meta({ description: 'Level of access to the symbol', examples: ['Basic'] }),
    plan: z
      .string()
      .meta({ description: 'The individual plan name for the symbol', examples: ['Basic'] }),
    plan_business: z
      .string()
      .meta({ description: 'The business plan name for the symbol', examples: ['Basic'] }),
  })
  .meta({
    description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
  })

export type BondsResponseItemAccess = z.infer<typeof BondsResponseItemAccessSchema>

export const BondResponseItemSchema = z
  .object({
    symbol: z.string().meta({ description: 'Bond symbol', examples: ['US2Y'] }),
    name: z
      .string()
      .meta({ description: 'Full name of the bond', examples: ['US Treasury Yield 2 Years'] }),
    country: z
      .string()
      .meta({ description: 'Country where the bond is located', examples: ['United States'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the bond according to the ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where the bond is traded', examples: ['NYSE'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNYS'],
      }),
    type: z.string().meta({ description: 'Type of the bond', examples: ['Bond'] }),
    access: BondsResponseItemAccessSchema.exactOptional(),
  })
  .meta({ description: 'BondResponseItem represents details of a bond' })

export type BondResponseItem = z.infer<typeof BondResponseItemSchema>

export const CashFlowDataCashFlowFromOperatingActivitiesSchema = z
  .object({
    net_income_from_continuing_operations: z
      .number()
      .meta({ description: 'Net income from continuing operations', examples: [96995000000] })
      .exactOptional(),
    operating_cash_flow: z
      .number()
      .meta({ description: 'Operating cash flow', examples: [110543000000] })
      .exactOptional(),
    cash_flow_from_continuing_operating_activities: z
      .number()
      .meta({
        description: 'Cash flow from continuing operating activities',
        examples: [110543000000],
      })
      .exactOptional(),
    cash_from_discontinued_operating_activities: z
      .number()
      .meta({
        description: 'Cash from discontinued operating activities',
        examples: [108488000000],
      })
      .exactOptional(),
    cash_flow_from_discontinued_operation: z
      .number()
      .meta({ description: 'Cash flow from discontinued operation', examples: [108488000000] })
      .exactOptional(),
    free_cash_flow: z
      .number()
      .meta({ description: 'Free cash flow', examples: [99584000000] })
      .exactOptional(),
    cash_flows_from_used_in_operating_activities_direct: z
      .number()
      .meta({
        description: 'Cash flows from used in operating activities direct',
        examples: [108488000000],
      })
      .exactOptional(),
    taxes_refund_paid: z
      .number()
      .meta({ description: 'Taxes refund paid', examples: [108488000000] })
      .exactOptional(),
    taxes_refund_paid_direct: z
      .number()
      .meta({ description: 'Taxes refund paid direct', examples: [108488000000] })
      .exactOptional(),
    interest_received: z
      .number()
      .meta({ description: 'Interest received', examples: [108488000000] })
      .exactOptional(),
    interest_received_direct: z
      .number()
      .meta({ description: 'Interest received direct', examples: [108488000000] })
      .exactOptional(),
    interest_paid: z
      .number()
      .meta({ description: 'Interest paid', examples: [108488000000] })
      .exactOptional(),
    interest_paid_direct: z
      .number()
      .meta({ description: 'Interest paid direct', examples: [108488000000] })
      .exactOptional(),
    dividend_received: z
      .number()
      .meta({ description: 'Dividend received', examples: [108488000000] })
      .exactOptional(),
    dividend_received_direct: z
      .number()
      .meta({ description: 'Dividend received direct', examples: [108488000000] })
      .exactOptional(),
    dividend_paid: z
      .number()
      .meta({ description: 'Dividend paid', examples: [108488000000] })
      .exactOptional(),
    dividend_paid_direct: z
      .number()
      .meta({ description: 'Dividend paid direct', examples: [108488000000] })
      .exactOptional(),
    change_in_working_capital: z
      .number()
      .meta({ description: 'Change in working capital', examples: [-6577000000] })
      .exactOptional(),
    change_in_other_working_capital: z
      .number()
      .meta({ description: 'Change in other working capital', examples: [108488000000] })
      .exactOptional(),
    change_in_receivables: z
      .number()
      .meta({ description: 'Change in receivables', examples: [-417000000] })
      .exactOptional(),
    changes_in_account_receivables: z
      .number()
      .meta({ description: 'Changes in account receivables', examples: [-1688000000] })
      .exactOptional(),
    change_in_payables_and_accrued_expense: z
      .number()
      .meta({ description: 'Change in payables and accrued expense', examples: [-1889000000] })
      .exactOptional(),
    change_in_accrued_expense: z
      .number()
      .meta({ description: 'Change in accrued expense', examples: [108488000000] })
      .exactOptional(),
    change_in_payable: z
      .number()
      .meta({ description: 'Change in payable', examples: [-1889000000] })
      .exactOptional(),
    change_in_dividend_payable: z
      .number()
      .meta({ description: 'Change in dividend payable', examples: [108488000000] })
      .exactOptional(),
    change_in_account_payable: z
      .number()
      .meta({ description: 'Change in account payable', examples: [-1889000000] })
      .exactOptional(),
    change_in_tax_payable: z
      .number()
      .meta({ description: 'Change in tax payable', examples: [108488000000] })
      .exactOptional(),
    change_in_income_tax_payable: z
      .number()
      .meta({ description: 'Change in income tax payable', examples: [108488000000] })
      .exactOptional(),
    change_in_interest_payable: z
      .number()
      .meta({ description: 'Change in interest payable', examples: [108488000000] })
      .exactOptional(),
    change_in_other_current_liabilities: z
      .number()
      .meta({ description: 'Change in other current liabilities', examples: [3031000000] })
      .exactOptional(),
    change_in_other_current_assets: z
      .number()
      .meta({ description: 'Change in other current assets', examples: [-5684000000] })
      .exactOptional(),
    change_in_inventory: z
      .number()
      .meta({ description: 'Change in inventory', examples: [-1618000000] })
      .exactOptional(),
    change_in_prepaid_assets: z
      .number()
      .meta({ description: 'Change in prepaid assets', examples: [108488000000] })
      .exactOptional(),
    other_non_cash_items: z
      .number()
      .meta({ description: 'Other non cash items', examples: [-2227000000] })
      .exactOptional(),
    excess_tax_benefit_from_stock_based_compensation: z
      .number()
      .meta({
        description: 'Excess tax benefit from stock based compensation',
        examples: [108488000000],
      })
      .exactOptional(),
    stock_based_compensation: z
      .number()
      .meta({ description: 'Stock based compensation', examples: [10833000000] })
      .exactOptional(),
    unrealized_gain_loss_on_investment_securities: z
      .number()
      .meta({
        description: 'Unrealized gain loss on investment securities',
        examples: [108488000000],
      })
      .exactOptional(),
    provision_and_write_off_of_assets: z
      .number()
      .meta({ description: 'Provision and write off of assets', examples: [108488000000] })
      .exactOptional(),
    asset_impairment_charge: z
      .number()
      .meta({ description: 'Asset impairment charge', examples: [108488000000] })
      .exactOptional(),
    amortization_of_securities: z
      .number()
      .meta({ description: 'Amortization of securities', examples: [108488000000] })
      .exactOptional(),
    deferred_tax: z
      .number()
      .meta({ description: 'Deferred tax', examples: [108488000000] })
      .exactOptional(),
    deferred_income_tax: z
      .number()
      .meta({ description: 'Deferred income tax', examples: [108488000000] })
      .exactOptional(),
    depreciation_amortization_depletion: z
      .number()
      .meta({ description: 'Depreciation amortization depletion', examples: [11519000000] })
      .exactOptional(),
    depletion: z
      .number()
      .meta({ description: 'Depletion', examples: [108488000000] })
      .exactOptional(),
    depreciation_and_amortization: z
      .number()
      .meta({ description: 'Depreciation and amortization', examples: [11519000000] })
      .exactOptional(),
    amortization_cash_flow: z
      .number()
      .meta({ description: 'Amortization cash flow', examples: [108488000000] })
      .exactOptional(),
    amortization_of_intangibles: z
      .number()
      .meta({ description: 'Amortization of intangibles', examples: [108488000000] })
      .exactOptional(),
    depreciation: z
      .number()
      .meta({ description: 'Depreciation', examples: [108488000000] })
      .exactOptional(),
    operating_gains_losses: z
      .number()
      .meta({ description: 'Operating gains losses', examples: [108488000000] })
      .exactOptional(),
    pension_and_employee_benefit_expense: z
      .number()
      .meta({ description: 'Pension and employee benefit expense', examples: [108488000000] })
      .exactOptional(),
    earnings_losses_from_equity_investments: z
      .number()
      .meta({ description: 'Earnings losses from equity investments', examples: [108488000000] })
      .exactOptional(),
    gain_loss_on_investment_securities: z
      .number()
      .meta({ description: 'Gain loss on investment securities', examples: [108488000000] })
      .exactOptional(),
    net_foreign_currency_exchange_gain_loss: z
      .number()
      .meta({ description: 'Net foreign currency exchange gain loss', examples: [108488000000] })
      .exactOptional(),
    gain_loss_on_sale_of_ppe: z
      .number()
      .meta({ description: 'Gain loss on sale of ppe', examples: [108488000000] })
      .exactOptional(),
    gain_loss_on_sale_of_business: z
      .number()
      .meta({ description: 'Gain loss on sale of business', examples: [108488000000] })
      .exactOptional(),
  })
  .meta({ description: 'Cash flow from operating activities' })

export type CashFlowDataCashFlowFromOperatingActivities = z.infer<
  typeof CashFlowDataCashFlowFromOperatingActivitiesSchema
>

export const CashFlowDataCashFlowFromInvestingActivitiesSchema = z
  .object({
    investing_cash_flow: z
      .number()
      .meta({ description: 'Investing cash flow', examples: [3705000000] })
      .exactOptional(),
    cash_flow_from_continuing_investing_activities: z
      .number()
      .meta({
        description: 'Cash flow from continuing investing activities',
        examples: [3705000000],
      })
      .exactOptional(),
    cash_from_discontinued_investing_activities: z
      .number()
      .meta({
        description: 'Cash from discontinued investing activities',
        examples: [108488000000],
      })
      .exactOptional(),
    net_other_investing_changes: z
      .number()
      .meta({ description: 'Net other investing changes', examples: [-1337000000] })
      .exactOptional(),
    interest_received_cfi: z
      .number()
      .meta({ description: 'Interest received cfi', examples: [108488000000] })
      .exactOptional(),
    dividends_received_cfi: z
      .number()
      .meta({ description: 'Dividends received cfi', examples: [108488000000] })
      .exactOptional(),
    net_investment_purchase_and_sale: z
      .number()
      .meta({ description: 'Net investment purchase and sale', examples: [16001000000] })
      .exactOptional(),
    sale_of_investment: z
      .number()
      .meta({ description: 'Sale of investment', examples: [45514000000] })
      .exactOptional(),
    purchase_of_investment: z
      .number()
      .meta({ description: 'Purchase of investment', examples: [-29513000000] })
      .exactOptional(),
    net_investment_properties_purchase_and_sale: z
      .number()
      .meta({
        description: 'Net investment properties purchase and sale',
        examples: [108488000000],
      })
      .exactOptional(),
    sale_of_investment_properties: z
      .number()
      .meta({ description: 'Sale of investment properties', examples: [108488000000] })
      .exactOptional(),
    purchase_of_investment_properties: z
      .number()
      .meta({ description: 'Purchase of investment properties', examples: [108488000000] })
      .exactOptional(),
    net_business_purchase_and_sale: z
      .number()
      .meta({ description: 'Net business purchase and sale', examples: [108488000000] })
      .exactOptional(),
    sale_of_business: z
      .number()
      .meta({ description: 'Sale of business', examples: [108488000000] })
      .exactOptional(),
    purchase_of_business: z
      .number()
      .meta({ description: 'Purchase of business', examples: [108488000000] })
      .exactOptional(),
    net_intangibles_purchase_and_sale: z
      .number()
      .meta({ description: 'Net intangibles purchase and sale', examples: [108488000000] })
      .exactOptional(),
    sale_of_intangibles: z
      .number()
      .meta({ description: 'Sale of intangibles', examples: [108488000000] })
      .exactOptional(),
    purchase_of_intangibles: z
      .number()
      .meta({ description: 'Purchase of intangibles', examples: [108488000000] })
      .exactOptional(),
    net_ppe_purchase_and_sale: z
      .number()
      .meta({ description: 'Net ppe purchase and sale', examples: [-10959000000] })
      .exactOptional(),
    sale_of_ppe: z
      .number()
      .meta({ description: 'Sale of ppe', examples: [108488000000] })
      .exactOptional(),
    purchase_of_ppe: z
      .number()
      .meta({ description: 'Purchase of ppe', examples: [-10959000000] })
      .exactOptional(),
    capital_expenditure_reported: z
      .number()
      .meta({ description: 'Capital expenditure reported', examples: [108488000000] })
      .exactOptional(),
    capital_expenditure: z
      .number()
      .meta({ description: 'Capital expenditure', examples: [-10959000000] })
      .exactOptional(),
  })
  .meta({ description: 'Cash flow from investing activities' })

export type CashFlowDataCashFlowFromInvestingActivities = z.infer<
  typeof CashFlowDataCashFlowFromInvestingActivitiesSchema
>

export const CashFlowDataCashFlowFromFinancingActivitiesSchema = z
  .object({
    financing_cash_flow: z
      .number()
      .meta({ description: 'Financing cash flow', examples: [-108488000000] })
      .exactOptional(),
    cash_flow_from_continuing_financing_activities: z
      .number()
      .meta({
        description: 'Cash flow from continuing financing activities',
        examples: [-108488000000],
      })
      .exactOptional(),
    cash_from_discontinued_financing_activities: z
      .number()
      .meta({
        description: 'Cash from discontinued financing activities',
        examples: [108488000000],
      })
      .exactOptional(),
    net_other_financing_charges: z
      .number()
      .meta({ description: 'Net other financing charges', examples: [-6012000000] })
      .exactOptional(),
    interest_paid_cff: z
      .number()
      .meta({ description: 'Interest paid cff', examples: [108488000000] })
      .exactOptional(),
    proceeds_from_stock_option_exercised: z
      .number()
      .meta({ description: 'Proceeds from stock option exercised', examples: [108488000000] })
      .exactOptional(),
    cash_dividends_paid: z
      .number()
      .meta({ description: 'Cash dividends paid', examples: [-15025000000] })
      .exactOptional(),
    preferred_stock_dividend_paid: z
      .number()
      .meta({ description: 'Preferred stock dividend paid', examples: [108488000000] })
      .exactOptional(),
    common_stock_dividend_paid: z
      .number()
      .meta({ description: 'Common stock dividend paid', examples: [-15025000000] })
      .exactOptional(),
    net_preferred_stock_issuance: z
      .number()
      .meta({ description: 'Net preferred stock issuance', examples: [108488000000] })
      .exactOptional(),
    preferred_stock_payments: z
      .number()
      .meta({ description: 'Preferred stock payments', examples: [108488000000] })
      .exactOptional(),
    preferred_stock_issuance: z
      .number()
      .meta({ description: 'Preferred stock issuance', examples: [108488000000] })
      .exactOptional(),
    net_common_stock_issuance: z
      .number()
      .meta({ description: 'Net common stock issuance', examples: [-77550000000] })
      .exactOptional(),
    common_stock_payments: z
      .number()
      .meta({ description: 'Common stock payments', examples: [-77550000000] })
      .exactOptional(),
    common_stock_issuance: z
      .number()
      .meta({ description: 'Common stock issuance', examples: [108488000000] })
      .exactOptional(),
    repurchase_of_capital_stock: z
      .number()
      .meta({ description: 'Repurchase of capital stock', examples: [-77550000000] })
      .exactOptional(),
    net_issuance_payments_of_debt: z
      .number()
      .meta({ description: 'Net issuance payments of debt', examples: [-9901000000] })
      .exactOptional(),
    net_short_term_debt_issuance: z
      .number()
      .meta({ description: 'Net short term debt issuance', examples: [-3978000000] })
      .exactOptional(),
    short_term_debt_payments: z
      .number()
      .meta({ description: 'Short term debt payments', examples: [108488000000] })
      .exactOptional(),
    short_term_debt_issuance: z
      .number()
      .meta({ description: 'Short term debt issuance', examples: [108488000000] })
      .exactOptional(),
    net_long_term_debt_issuance: z
      .number()
      .meta({ description: 'Net long term debt issuance', examples: [-5923000000] })
      .exactOptional(),
    long_term_debt_payments: z
      .number()
      .meta({ description: 'Long term debt payments', examples: [-11151000000] })
      .exactOptional(),
    long_term_debt_issuance: z
      .number()
      .meta({ description: 'Long term debt issuance', examples: [5228000000] })
      .exactOptional(),
    issuance_of_debt: z
      .number()
      .meta({ description: 'Issuance of debt', examples: [5228000000] })
      .exactOptional(),
    repayment_of_debt: z
      .number()
      .meta({ description: 'Repayment of debt', examples: [-11151000000] })
      .exactOptional(),
    issuance_of_capital_stock: z
      .number()
      .meta({ description: 'Issuance of capital stock', examples: [108488000000] })
      .exactOptional(),
  })
  .meta({ description: 'Cash flow from financing activities' })

export type CashFlowDataCashFlowFromFinancingActivities = z.infer<
  typeof CashFlowDataCashFlowFromFinancingActivitiesSchema
>

export const CashFlowDataSupplementalDataSchema = z
  .object({
    interest_paid_supplemental_data: z
      .number()
      .meta({ description: 'Interest paid supplemental data', examples: [3803000000] })
      .exactOptional(),
    income_tax_paid_supplemental_data: z
      .number()
      .meta({ description: 'Income tax paid supplemental data', examples: [18679000000] })
      .exactOptional(),
  })
  .meta({ description: 'Supplemental data' })

export type CashFlowDataSupplementalData = z.infer<typeof CashFlowDataSupplementalDataSchema>

export const CashFlowDataForeignAndDomesticSalesSchema = z
  .object({
    foreign_sales: z
      .number()
      .meta({ description: 'Foreign sales', examples: [108488000000] })
      .exactOptional(),
    domestic_sales: z
      .number()
      .meta({ description: 'Domestic sales', examples: [108488000000] })
      .exactOptional(),
    adjusted_geography_segment_data: z
      .number()
      .meta({ description: 'Adjusted geography segment data', examples: [108488000000] })
      .exactOptional(),
  })
  .meta({ description: 'Foreign and domestic sales' })

export type CashFlowDataForeignAndDomesticSales = z.infer<
  typeof CashFlowDataForeignAndDomesticSalesSchema
>

export const CashFlowDataCashPositionSchema = z
  .object({
    beginning_cash_position: z
      .number()
      .meta({ description: 'Beginning cash position', examples: [24977000000] })
      .exactOptional(),
    end_cash_position: z
      .number()
      .meta({ description: 'End cash position', examples: [30737000000] })
      .exactOptional(),
    changes_in_cash: z
      .number()
      .meta({ description: 'Changes in cash', examples: [5760000000] })
      .exactOptional(),
    other_cash_adjustment_outside_change_in_cash: z
      .number()
      .meta({
        description: 'Other cash adjustment outside change in cash',
        examples: [108488000000],
      })
      .exactOptional(),
    other_cash_adjustment_inside_change_in_cash: z
      .number()
      .meta({
        description: 'Other cash adjustment inside change in cash',
        examples: [108488000000],
      })
      .exactOptional(),
    effect_of_exchange_rate_changes: z
      .number()
      .meta({ description: 'Effect of exchange rate changes', examples: [108488000000] })
      .exactOptional(),
  })
  .meta({ description: 'Cash position' })

export type CashFlowDataCashPosition = z.infer<typeof CashFlowDataCashPositionSchema>

export const CashFlowDataDirectMethodCashFlowSchema = z
  .object({
    classes_of_cash_receipts_from_operating_activities: z
      .number()
      .meta({
        description: 'Classes of cash receipts from operating activities',
        examples: [108488000000],
      })
      .exactOptional(),
    other_cash_receipts_from_operating_activities: z
      .number()
      .meta({
        description: 'Other cash receipts from operating activities',
        examples: [108488000000],
      })
      .exactOptional(),
    receipts_from_government_grants: z
      .number()
      .meta({ description: 'Receipts from government grants', examples: [108488000000] })
      .exactOptional(),
    receipts_from_customers: z
      .number()
      .meta({ description: 'Receipts from customers', examples: [108488000000] })
      .exactOptional(),
    classes_of_cash_payments: z
      .number()
      .meta({ description: 'Classes of cash payments', examples: [108488000000] })
      .exactOptional(),
    other_cash_payments_from_operating_activities: z
      .number()
      .meta({
        description: 'Other cash payments from operating activities',
        examples: [108488000000],
      })
      .exactOptional(),
    payments_on_behalf_of_employees: z
      .number()
      .meta({ description: 'Payments on behalf of employees', examples: [108488000000] })
      .exactOptional(),
    payments_to_suppliers_for_goods_and_services: z
      .number()
      .meta({
        description: 'Payments to suppliers for goods and services',
        examples: [108488000000],
      })
      .exactOptional(),
  })
  .meta({ description: 'Direct method cash flow' })

export type CashFlowDataDirectMethodCashFlow = z.infer<
  typeof CashFlowDataDirectMethodCashFlowSchema
>

export const CashFlowDataSchema = z
  .object({
    fiscal_date: z
      .string()
      .meta({ description: 'Date of fiscal period ending', examples: ['2023-09-30'] }),
    year: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Year of the cash flow statement', examples: [2024] })
      .exactOptional(),
    cash_flow_from_operating_activities:
      CashFlowDataCashFlowFromOperatingActivitiesSchema.exactOptional(),
    cash_flow_from_investing_activities:
      CashFlowDataCashFlowFromInvestingActivitiesSchema.exactOptional(),
    cash_flow_from_financing_activities:
      CashFlowDataCashFlowFromFinancingActivitiesSchema.exactOptional(),
    supplemental_data: CashFlowDataSupplementalDataSchema.exactOptional(),
    foreign_and_domestic_sales: CashFlowDataForeignAndDomesticSalesSchema.exactOptional(),
    cash_position: CashFlowDataCashPositionSchema.exactOptional(),
    direct_method_cash_flow: CashFlowDataDirectMethodCashFlowSchema.exactOptional(),
  })
  .meta({ description: 'CashFlowData represents cash flow data for a specific fiscal date' })

export type CashFlowData = z.infer<typeof CashFlowDataSchema>

export const CashFlowStructOperatingActivitiesSchema = z
  .object({
    net_income: z
      .number()
      .meta({
        description: 'Returns net income (NI). Calculated as sales minus cost of goods sold',
        examples: [34630000000],
      })
      .exactOptional(),
    depreciation: z
      .number()
      .meta({
        description: 'Represents depreciation and amortization measure',
        examples: [2697000000],
      })
      .exactOptional(),
    deferred_taxes: z
      .number()
      .meta({
        description:
          'Stands for taxes that are owed but are not due to be paid until a future date',
        examples: [682000000],
      })
      .exactOptional(),
    stock_based_compensation: z
      .number()
      .meta({
        description:
          'Refers to share-based compensation as the way of paying employees, executives, and directors of a company with equity in the business',
        examples: [2265000000],
      })
      .exactOptional(),
    other_non_cash_items: z
      .number()
      .meta({ description: 'Represents other non-cash items', examples: [167000000] })
      .exactOptional(),
    accounts_receivable: z
      .number()
      .meta({
        description:
          'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
        examples: [-13746000000],
      })
      .exactOptional(),
    accounts_payable: z
      .number()
      .meta({
        description:
          'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
        examples: [19813000000],
      })
      .exactOptional(),
    other_assets_liabilities: z
      .number()
      .meta({
        description:
          'Represents cumulative changes in inventory, other current assets, other current liabilities, and other working capital',
        examples: [458000000],
      })
      .exactOptional(),
    operating_cash_flow: z
      .number()
      .meta({
        description:
          "Returns operating cash flow (OCF) measure representing a total amount of cash generated by company's normal business operations",
        examples: [46966000000],
      })
      .exactOptional(),
  })
  .meta({ description: 'Operating activities section' })

export type CashFlowStructOperatingActivities = z.infer<
  typeof CashFlowStructOperatingActivitiesSchema
>

export const CashFlowStructInvestingActivitiesSchema = z
  .object({
    capital_expenditures: z
      .number()
      .meta({
        description:
          'Capital expenditures (CapEx) are funds used by a company to acquire, upgrade, and maintain physical assets (PPE)',
        examples: [-2803000000],
      })
      .exactOptional(),
    net_intangibles: z
      .number()
      .meta({ description: 'Represents purchase of a not physical asset', examples: [0] })
      .exactOptional(),
    net_acquisitions: z
      .number()
      .meta({ description: 'Refers to net amount of business purchase and sale', examples: [0] })
      .exactOptional(),
    purchase_of_investments: z
      .number()
      .meta({
        description:
          'Represents how much money has been used in making investments, including purchases of physical assets, investments in securities',
        examples: [-34913000000],
      })
      .exactOptional(),
    sale_of_investments: z
      .number()
      .meta({
        description:
          'Represents how much money has been generated from the sale of securities or assets',
        examples: [21984000000],
      })
      .exactOptional(),
    other_investing_activity: z
      .number()
      .meta({ description: 'Represents other investing activity', examples: [-374000000] })
      .exactOptional(),
    investing_cash_flow: z
      .number()
      .meta({
        description: 'Returns total amount of cash flow used in investments',
        examples: [-16106000000],
      })
      .exactOptional(),
  })
  .meta({ description: 'Investing activities section' })

export type CashFlowStructInvestingActivities = z.infer<
  typeof CashFlowStructInvestingActivitiesSchema
>

export const CashFlowStructFinancingActivitiesSchema = z
  .object({
    long_term_debt_issuance: z
      .number()
      .meta({
        description:
          'Refers to the issuance of any financial obligations that extend beyond a 12 months period',
        examples: [0],
      })
      .exactOptional(),
    long_term_debt_payments: z
      .number()
      .meta({
        description:
          'Refers to the payments of any financial obligations that extend beyond a 12 months period',
        examples: [0],
      })
      .exactOptional(),
    short_term_debt_issuance: z
      .number()
      .meta({
        description:
          'Refers to the issuance of any financial obligations that are expected to be paid off within a year',
        examples: [-1000000000],
      })
      .exactOptional(),
    common_stock_issuance: z
      .number()
      .meta({
        description:
          'Represents a transaction whereby a company issues its own shares to the marketplace',
        examples: [0],
      })
      .exactOptional(),
    common_stock_repurchase: z
      .number()
      .meta({
        description:
          'Represents a transaction whereby a company buys back its own shares from the marketplace',
        examples: [-20478000000],
      })
      .exactOptional(),
    common_dividends: z
      .number()
      .meta({
        description:
          'Returns value of payment doled out by a company to its stockholders in the form of periodic distributions of cash',
        examples: [-3732000000],
      })
      .exactOptional(),
    other_financing_charges: z
      .number()
      .meta({ description: 'Represents other financing charges', examples: [-2949000000] })
      .exactOptional(),
    financing_cash_flow: z
      .number()
      .meta({
        description:
          'Returns cash flow from financing activities (CFF), which shows the net flows of cash that are used to fund the company',
        examples: [-28159000000],
      })
      .exactOptional(),
  })
  .meta({ description: 'Financing activities section' })

export type CashFlowStructFinancingActivities = z.infer<
  typeof CashFlowStructFinancingActivitiesSchema
>

export const CashFlowStructSchema = z.object({
  fiscal_date: z
    .string()
    .meta({ description: 'Date of fiscal period ending', examples: ['2021-12-31'] }),
  quarter: z
    .string()
    .meta({ description: 'Fiscal quarter. Visible when `&period=quarterly`', examples: ['1'] })
    .exactOptional(),
  year: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Fiscal year', examples: [2022] })
    .exactOptional(),
  operating_activities: CashFlowStructOperatingActivitiesSchema.exactOptional(),
  investing_activities: CashFlowStructInvestingActivitiesSchema.exactOptional(),
  financing_activities: CashFlowStructFinancingActivitiesSchema.exactOptional(),
  end_cash_position: z
    .number()
    .meta({
      description:
        'Returns the amount of cash a company has when adding the change in cash and beginning cash balance for the current fiscal period',
      examples: [38630000000],
    })
    .exactOptional(),
  income_tax_paid: z
    .number()
    .meta({
      description: 'Refers to supplemental data about income tax paid',
      examples: [5235000000],
    })
    .exactOptional(),
  interest_paid: z
    .number()
    .meta({ description: 'Refers to supplemental data about interest paid', examples: [531000000] })
    .exactOptional(),
  free_cash_flow: z
    .number()
    .meta({
      description:
        'Represents the cash a company generates after accounting for cash outflows to support operations and maintain its capital assets',
      examples: [49769000000],
    })
    .exactOptional(),
})

export type CashFlowStruct = z.infer<typeof CashFlowStructSchema>

export const CommoditiesResponseItemSchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description: 'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
        examples: ['XAU/USD'],
      }),
    name: z.string().meta({ description: 'Full name of the instrument', examples: ['Gold Spot'] }),
    category: z
      .string()
      .meta({ description: 'Category of commodity', examples: ['Precious Metal'] }),
    description: z.string().meta({ description: 'Short description of the commodity' }),
  })
  .meta({ description: 'CommoditiesResponseItem represents details of a commodity' })

export type CommoditiesResponseItem = z.infer<typeof CommoditiesResponseItemSchema>

export const CountryResponseItemSchema = z
  .object({
    iso2: z
      .string()
      .meta({ description: 'Two-letter country code defined in ISO 3166', examples: ['US'] }),
    iso3: z
      .string()
      .meta({ description: 'Three-letter country code defined in ISO 3166', examples: ['USA'] }),
    numeric: z
      .string()
      .meta({ description: 'Numeric country code defined in ISO 3166', examples: ['840'] }),
    name: z.string().meta({ description: 'The full name of country', examples: ['United States'] }),
    official_name: z
      .string()
      .meta({ description: 'Official name of country', examples: ['United States of America'] }),
    capital: z.string().meta({ description: 'Capital of country', examples: ['Washington D.C.'] }),
    currency: z.string().meta({ description: 'Currency of country', examples: ['USD'] }),
  })
  .meta({ description: 'CountryResponseItem represents details of a country' })

export type CountryResponseItem = z.infer<typeof CountryResponseItemSchema>

export const CrossListingsItemSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker symbol of instrument', examples: ['NVDA'] }),
    name: z.string().meta({ description: 'Name of symbol', examples: ['NVIDIA Corp'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      }),
  })
  .meta({ description: 'Represents details of a cross listing' })

export type CrossListingsItem = z.infer<typeof CrossListingsItemSchema>

export const CrossListingsResultSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of cross listings found', examples: [4] }),
    list: z.array(CrossListingsItemSchema).meta({
      description: 'List of cross listings',
      examples: [
        [
          { exchange: 'NASDAQ', mic_code: 'XNGS', name: 'NVIDIA Corporation', symbol: 'NVDA' },
          { exchange: 'VSE', mic_code: 'XWBO', name: 'NVIDIA Corporation', symbol: 'NVDA' },
          { exchange: 'BVS', mic_code: 'XSGO', name: 'NVIDIA Corporation', symbol: 'NVDACL' },
          { exchange: 'BVS', mic_code: 'XSGO', name: 'NVIDIA Corporation', symbol: 'NVDA' },
        ],
      ],
    }),
  })
  .meta({ description: 'Represents the result of cross listings' })

export type CrossListingsResult = z.infer<typeof CrossListingsResultSchema>

export const CrossMetaSchema = z
  .object({
    base_instrument: z
      .string()
      .meta({ description: 'Base instrument symbol', examples: ['JPY/USD'] }),
    base_currency: z.string().meta({ description: 'Base currency' }),
    base_exchange: z
      .string()
      .meta({ description: 'Base exchange', examples: ['PHYSICAL CURRENCY'] }),
    interval: z
      .string()
      .meta({
        description: 'Interval between two consecutive points in time series',
        examples: ['1min'],
      }),
    quote_instrument: z
      .string()
      .meta({ description: 'Quote instrument symbol', examples: ['BTC/USD'] }),
    quote_currency: z.string().meta({ description: 'Quote currency' }),
    quote_exchange: z.string().meta({ description: 'Quote exchange', examples: ['Coinbase Pro'] }),
  })
  .meta({ description: 'Json object with request general information' })

export type CrossMeta = z.infer<typeof CrossMetaSchema>

export const CryptocurrencyExchangesResponseItemSchema = z.object({
  name: z.string().meta({ description: 'Name of cryptocurrency exchange', examples: ['Binance'] }),
})

export type CryptocurrencyExchangesResponseItem = z.infer<
  typeof CryptocurrencyExchangesResponseItemSchema
>

export const CryptocurrencyResponseItemSchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description: 'Cryptocurrency pair codes with slash(/) delimiter',
        examples: ['BTC/USD'],
      }),
    available_exchanges: z
      .array(z.string())
      .meta({
        description: 'List of exchanges where the cryptocurrency is available',
        examples: [
          ['ABCC', 'Allcoin', 'BTC-Alpha', 'BTCTurk', 'Bibox', 'n.exchange', 'p2pb2b', 'xBTCe'],
        ],
      }),
    currency_base: z
      .string()
      .meta({ description: 'Base currency of the cryptocurrency pair', examples: ['Bitcoin'] }),
    currency_quote: z
      .string()
      .meta({ description: 'Quote currency of the cryptocurrency pair', examples: ['US Dollar'] }),
  })
  .meta({ description: 'CryptocurrencyResponseItem represents details of a cryptocurrency' })

export type CryptocurrencyResponseItem = z.infer<typeof CryptocurrencyResponseItemSchema>

export const DirectHolderItemSchema = z.object({
  entity_name: z
    .string()
    .meta({
      description: 'Refers to the legal name of the institution',
      examples: ['Public Investment Fund (Investment Company)'],
    }),
  date_reported: z
    .string()
    .meta({ description: 'Refers to date reported', examples: ['2025-03-13'] })
    .exactOptional(),
  shares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Refers to the number of shares owned', examples: [53600000] })
    .exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Total value of shares owned, calculated by multiplying `shares` by the current price',
      examples: [43148000000],
    })
    .exactOptional(),
  percent_held: z
    .number()
    .meta({
      description:
        'Represents the percentage of shares outstanding that are owned by the financial institution',
      examples: [0],
    })
    .exactOptional(),
})

export type DirectHolderItem = z.infer<typeof DirectHolderItemSchema>

export const DividendsCalendarItemSchema = z
  .object({
    symbol: z
      .string()
      .meta({ description: 'Ticker symbol of instrument', examples: ['MSFT'] })
      .exactOptional(),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      })
      .exactOptional(),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] })
      .exactOptional(),
    ex_date: z.string().meta({ description: 'Stands for the ex date', examples: ['2024-02-14'] }),
    amount: z.number().meta({ description: 'Dividend payment amount', examples: [0.75] }),
  })
  .meta({ description: 'DividendsCalendarItem represents details of a dividend' })

export type DividendsCalendarItem = z.infer<typeof DividendsCalendarItemSchema>

export const ETFsListResponseItemSchema = z.object({
  symbol: z.string().meta({ description: 'Instrument symbol (ticker)', examples: ['IVV'] }),
  name: z
    .string()
    .meta({ description: 'Full name of the fund', examples: ['iShares Core S&P 500 ETF'] }),
  country: z
    .string()
    .meta({ description: 'Country of fund incorporation', examples: ['United States'] }),
  mic_code: z
    .string()
    .meta({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
  fund_family: z
    .string()
    .meta({ description: 'Investment company that manages the fund', examples: ['iShares'] }),
  fund_type: z.string().meta({ description: 'Type of fund', examples: ['Large Blend'] }),
})

export type ETFsListResponseItem = z.infer<typeof ETFsListResponseItemSchema>

export const EarningsItemSchema = z.object({
  date: z.string().meta({ description: 'Date of earning release', examples: ['2020-04-30'] }),
  time: z
    .string()
    .meta({
      description:
        'Time of earning release, can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
      examples: ['After Hours'],
    })
    .exactOptional(),
  eps_estimate: z
    .number()
    .meta({ description: 'Analyst estimate of the future company earning', examples: [2.09] })
    .exactOptional(),
  eps_actual: z
    .number()
    .meta({ description: 'Actual value of reported earning', examples: [2.55] })
    .exactOptional(),
  difference: z
    .number()
    .meta({ description: 'Delta between `eps_actual` and `eps_estimate`', examples: [0.46] })
    .exactOptional(),
  surprise_prc: z
    .number()
    .meta({
      description: 'Surprise in the percentage of the `eps_actual` related to `eps_estimate`',
      examples: [22.01],
    })
    .exactOptional(),
})

export type EarningsItem = z.infer<typeof EarningsItemSchema>

export const EdgarFilingFileSchema = z
  .object({
    name: z.string().meta({ description: 'File name', examples: ['primary_doc.html'] }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'File size', examples: [2980] })
      .exactOptional(),
    type: z.string().meta({ description: 'File type', examples: ['144'] }),
    url: z
      .string()
      .meta({
        description: 'File full url',
        examples: [
          'https://www.sec.gov/Archives/edgar/data/1711463/000197185724000581/primary_doc.xml',
        ],
      }),
  })
  .meta({ description: 'Filing file object' })

export type EdgarFilingFile = z.infer<typeof EdgarFilingFileSchema>

export const EdgarFilingValueSchema = z
  .object({
    cik: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'CIK code', examples: [1711463] }),
    filed_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Filing date in UNIX timestamp', examples: [1726617600] }),
    files: z.array(EdgarFilingFileSchema).meta({ description: 'Filing files' }).exactOptional(),
    filing_url: z
      .string()
      .meta({
        description: 'Full URL of the filing',
        examples: [
          'https://www.sec.gov/Archives/edgar/data/1711463/0001971857-24-000581-index.htm',
        ],
      }),
    form_type: z.string().meta({ description: 'Filing form type', examples: ['144'] }),
    ticker: z
      .array(z.string())
      .meta({ description: 'Ticker symbols associated with the filing', examples: [['AAPL']] }),
  })
  .meta({ description: 'Filing value object' })

export type EdgarFilingValue = z.infer<typeof EdgarFilingValueSchema>

export const EtfResponseItemAccessSchema = z
  .object({
    global: z.string().meta({ description: 'Level of access to the symbol', examples: ['Basic'] }),
    plan: z
      .string()
      .meta({ description: 'The individual plan name for the symbol', examples: ['Basic'] }),
    plan_business: z
      .string()
      .meta({ description: 'The business plan name for the symbol', examples: ['Basic'] }),
  })
  .meta({
    description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
  })

export type EtfResponseItemAccess = z.infer<typeof EtfResponseItemAccessSchema>

export const EtfResponseItemSchema = z
  .object({
    symbol: z.string().meta({ description: 'Instrument symbol (ticker)', examples: ['SPY'] }),
    name: z
      .string()
      .meta({ description: 'Full name of the ETF', examples: ['SPDR S&P 500 ETF Trust'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the ETF according to the ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where the ETF is traded', examples: ['NYSE'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['ARCX'],
      }),
    country: z
      .string()
      .meta({ description: 'Country where the ETF is located', examples: ['United States'] }),
    figi_code: z
      .string()
      .meta({
        description: 'Financial instrument global identifier (FIGI)',
        examples: ['BBG000BDTF76'],
      }),
    cfi_code: z
      .string()
      .meta({ description: 'Classification of Financial Instruments (CFI)', examples: ['CECILU'] }),
    isin: z
      .string()
      .meta({
        description:
          'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
        examples: ['US78462F1030'],
      }),
    cusip: z
      .string()
      .meta({
        description:
          'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
        examples: ['037833100'],
      }),
    access: EtfResponseItemAccessSchema.exactOptional(),
  })
  .meta({ description: 'EtfResponseItem represents details of an ETF' })

export type EtfResponseItem = z.infer<typeof EtfResponseItemSchema>

export const ExchangeScheduleSessionSchema = z
  .object({
    open_time: z
      .string()
      .meta({ description: 'Opening time of the session', examples: ['04:00:00'] }),
    close_time: z
      .string()
      .meta({ description: 'Closing time of the session', examples: ['09:30:00'] }),
    session_name: z.string().meta({ description: 'Name of the session', examples: ['Pre market'] }),
    session_type: z.string().meta({ description: 'Type of the session', examples: ['pre'] }),
  })
  .meta({ description: 'ExchangeScheduleSession represents a trading session' })

export type ExchangeScheduleSession = z.infer<typeof ExchangeScheduleSessionSchema>

export const ExchangeScheduleResponseItemSchema = z
  .object({
    title: z
      .string()
      .meta({
        description: 'Official name of exchange',
        examples: ['NASDAQ/NGS (Global Select Market)'],
      }),
    name: z.string().meta({ description: 'Name of exchange', examples: ['NASDAQ'] }),
    code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNYS'],
      }),
    country: z
      .string()
      .meta({
        description: 'Country to which stock exchange belongs to',
        examples: ['United States'],
      }),
    time_zone: z
      .string()
      .meta({ description: 'Time zone where exchange is located', examples: ['America/New_York'] }),
    sessions: z
      .array(ExchangeScheduleSessionSchema)
      .meta({ description: 'Exchange trading hours' }),
  })
  .meta({ description: 'ExchangeScheduleResponseItem represents details of an exchange schedule' })

export type ExchangeScheduleResponseItem = z.infer<typeof ExchangeScheduleResponseItemSchema>

export const ExchangesResponseItemAccessSchema = z
  .object({
    global: z.string().meta({ description: 'Level of access to the symbol', examples: ['Pro'] }),
    plan: z
      .string()
      .meta({ description: 'The individual plan name for the symbol', examples: ['Pro'] }),
    plan_business: z
      .string()
      .meta({ description: 'The business plan name for the symbol', examples: ['Venture'] }),
  })
  .meta({
    description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
  })

export type ExchangesResponseItemAccess = z.infer<typeof ExchangesResponseItemAccessSchema>

export const ExchangesResponseItemSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'Title of exchange', examples: ['Argentinian Stock Exchange'] }),
    name: z.string().meta({ description: 'Name of exchange', examples: ['BCBA'] }),
    code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XBUE'],
      }),
    country: z
      .string()
      .meta({ description: 'Country to which stock exchange belongs to', examples: ['Argentina'] }),
    timezone: z
      .string()
      .meta({
        description: 'Time zone where exchange is located',
        examples: ['America/Argentina/Buenos_Aires'],
      }),
    access: ExchangesResponseItemAccessSchema.exactOptional(),
  })
  .meta({ description: 'ExchangesResponseItem represents details of an exchange' })

export type ExchangesResponseItem = z.infer<typeof ExchangesResponseItemSchema>

export const ForexResponseItemSchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description: 'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
        examples: ['EUR/USD'],
      }),
    currency_group: z
      .string()
      .meta({
        description:
          'Group to which currency pair belongs to, could be: Major, Minor, Exotic and Exotic-Cross',
        examples: ['Major'],
      }),
    currency_base: z
      .string()
      .meta({
        description: 'Base currency name according to ISO 4217 standard',
        examples: ['EUR'],
      }),
    currency_quote: z
      .string()
      .meta({
        description: 'Quote currency name according to ISO 4217 standard',
        examples: ['USD'],
      }),
  })
  .meta({ description: 'ForexResponseItem represents details of a forex pair' })

export type ForexResponseItem = z.infer<typeof ForexResponseItemSchema>

export const FundHolderItemSchema = z.object({
  entity_name: z
    .string()
    .meta({
      description: 'Refers to the legal name of the institution',
      examples: ['VANGUARD INDEX FUNDS-Vanguard Total Stock Market Index Fund'],
    }),
  date_reported: z
    .string()
    .meta({ description: 'Refers to date reported', examples: ['2025-09-30'] })
    .exactOptional(),
  shares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Refers to the number of shares owned', examples: [467135722] })
    .exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Total value of shares owned, calculated by multiplying `shares` by the current price',
      examples: [129695568698],
    })
    .exactOptional(),
  percent_held: z
    .number()
    .meta({
      description:
        'Represents the percentage of shares outstanding that are owned by the financial institution',
      examples: [0.031600002],
    })
    .exactOptional(),
})

export type FundHolderItem = z.infer<typeof FundHolderItemSchema>

export const FundResponseItemSchema = z
  .object({
    symbol: z.string().meta({ description: 'Instrument symbol (ticker)', examples: ['DIVI'] }),
    name: z
      .string()
      .meta({
        description: 'Full name of the fund',
        examples: ['AdvisorShares Athena High Dividend ETF'],
      }),
    country: z
      .string()
      .meta({ description: 'Country where the fund is located', examples: ['United States'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the fund according to the ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where the fund is traded', examples: ['NYSE'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['ARCX'],
      }),
    type: z.string().meta({ description: 'Type of the fund', examples: ['ETF'] }),
    figi_code: z
      .string()
      .meta({
        description: 'Financial instrument global identifier (FIGI)',
        examples: ['BBG00161BCW4'],
      }),
    cfi_code: z
      .string()
      .meta({ description: 'Classification of Financial Instruments (CFI)', examples: ['CECILU'] }),
    isin: z
      .string()
      .meta({
        description:
          'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
        examples: ['GB00B65TLW28'],
      }),
    cusip: z
      .string()
      .meta({
        description:
          'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
        examples: ['35473P108'],
      }),
    access: EtfResponseItemAccessSchema.exactOptional(),
  })
  .meta({ description: 'FundResponseItem represents details of a fund' })

export type FundResponseItem = z.infer<typeof FundResponseItemSchema>

export const GetAssetsResponseItemSchema = z.object({
  code: z.string().meta({ description: 'Currency code', examples: ['AUD'] }),
  description: z
    .string()
    .meta({ description: 'Description of the asset', examples: ['Australian Dollar'] })
    .exactOptional(),
  icon: z
    .string()
    .meta({ description: 'Icon of the asset', examples: ['https://twelvedata.com/icons/AUD.svg'] })
    .exactOptional(),
  mic_code: z
    .string()
    .meta({
      description: 'Market identifier code, e.g. DIGITAL_CURRENCY, PHYSICAL_CURRENCY, etc.',
      examples: ['PHYSICAL_CURRENCY'],
    }),
  symbol: z
    .string()
    .meta({ description: 'Currency symbol', examples: ['A$'] })
    .exactOptional(),
})

export type GetAssetsResponseItem = z.infer<typeof GetAssetsResponseItemSchema>

export const IncomeStatementBlockOperatingExpenseSchema = z
  .object({
    research_and_development: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Refers to research & development (R&D) expenses',
        examples: [6306000000],
      })
      .exactOptional(),
    selling_general_and_administrative: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Refers to selling, general and administrative (SG&A) expenses',
        examples: [6449000000],
      })
      .exactOptional(),
    other_operating_expenses: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Refers to other operating expenses', examples: [0] })
      .exactOptional(),
  })
  .meta({ description: 'Operating expense details' })

export type IncomeStatementBlockOperatingExpense = z.infer<
  typeof IncomeStatementBlockOperatingExpenseSchema
>

export const IncomeStatementBlockNonOperatingInterestSchema = z
  .object({
    income: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Refers to non-operating interest income', examples: [650000000] })
      .exactOptional(),
    expense: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Refers to non-operating interest expense', examples: [694000000] })
      .exactOptional(),
  })
  .meta({ description: 'Non-operating interest details' })

export type IncomeStatementBlockNonOperatingInterest = z.infer<
  typeof IncomeStatementBlockNonOperatingInterestSchema
>

export const IncomeStatementBlockSchema = z.object({
  fiscal_date: z
    .string()
    .meta({ description: 'Date of fiscal period ending', examples: ['2021-12-31'] }),
  quarter: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Fiscal quarter. Visible when `&period=quarterly`', examples: [1] })
    .exactOptional(),
  year: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Fiscal year', examples: [2022] })
    .exactOptional(),
  sales: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Refers to total reported revenue', examples: [123945000000] })
    .exactOptional(),
  cost_of_goods: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Refers to cost of revenue', examples: [69702000000] })
    .exactOptional(),
  gross_profit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Refers to net gross profit: `sales` - `cost_of_goods`',
      examples: [54243000000],
    })
    .exactOptional(),
  operating_expense: IncomeStatementBlockOperatingExpenseSchema.exactOptional(),
  operating_income: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Refers to net operating income: `gross_profit` - `research_and_development` - `selling_general_and_administrative`',
      examples: [41488000000],
    })
    .exactOptional(),
  non_operating_interest: IncomeStatementBlockNonOperatingInterestSchema.exactOptional(),
  other_income_expense: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Refers to other incomes or expenses', examples: [-203000000] })
    .exactOptional(),
  pretax_income: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Refers to earnings before tax: `operating_income` + `net_non_operating_interest` - `other_income_expense`',
      examples: [41241000000],
    })
    .exactOptional(),
  income_tax: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Refers to a tax provision', examples: [6611000000] })
    .exactOptional(),
  net_income: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Refers to net income: `pretax_income` - `income_tax`',
      examples: [34630000000],
    })
    .exactOptional(),
  eps_basic: z
    .number()
    .meta({ description: 'Refers to earnings per share (EPS)', examples: [2.11] })
    .exactOptional(),
  eps_diluted: z
    .number()
    .meta({ description: 'Refers to diluted earnings per share (EPS)', examples: [2.1] })
    .exactOptional(),
  basic_shares_outstanding: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Refers for the shares outstanding held by all its shareholders',
      examples: [16391724000],
    })
    .exactOptional(),
  diluted_shares_outstanding: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Refers to the total number of shares a company would have if all dilutive securities were exercised and converted into shares',
      examples: [16391724000],
    })
    .exactOptional(),
  ebit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Refers to earnings before interest and taxes (EBIT) measure',
      examples: [41488000000],
    })
    .exactOptional(),
  ebitda: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure',
      examples: [44632000000],
    })
    .exactOptional(),
  net_income_continuous_operations: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Refers to the after-tax earnings that a business has generated from its operational activities',
      examples: [0],
    })
    .exactOptional(),
  minority_interests: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Refers to amount of minority interests paid out', examples: [0] })
    .exactOptional(),
  preferred_stock_dividends: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        "Refers to dividend that is allocated to and paid on a company's preferred shares",
      examples: [0],
    })
    .exactOptional(),
})

export type IncomeStatementBlock = z.infer<typeof IncomeStatementBlockSchema>

export const IncomeStatementItemRevenueSchema = z
  .object({
    total_revenue: z
      .number()
      .meta({ description: 'Total revenue', examples: [383285000000] })
      .exactOptional(),
    operating_revenue: z
      .number()
      .meta({ description: 'Operating revenue', examples: [383285000000] })
      .exactOptional(),
  })
  .meta({ description: 'Revenue information' })

export type IncomeStatementItemRevenue = z.infer<typeof IncomeStatementItemRevenueSchema>

export const IncomeStatementItemGrossProfitCostOfRevenueSchema = z
  .object({
    cost_of_revenue_value: z
      .number()
      .meta({ description: 'Cost of revenue value', examples: [214137000000] })
      .exactOptional(),
    excise_taxes: z
      .number()
      .meta({ description: 'Excise taxes', examples: [214137000000] })
      .exactOptional(),
    reconciled_cost_of_revenue: z
      .number()
      .meta({ description: 'Reconciled cost of revenue', examples: [214137000000] })
      .exactOptional(),
  })
  .meta({ description: 'Cost of revenue information' })

export type IncomeStatementItemGrossProfitCostOfRevenue = z.infer<
  typeof IncomeStatementItemGrossProfitCostOfRevenueSchema
>

export const IncomeStatementItemGrossProfitSchema = z
  .object({
    gross_profit_value: z
      .number()
      .meta({ description: 'Gross profit value', examples: [169148000000] })
      .exactOptional(),
    cost_of_revenue: IncomeStatementItemGrossProfitCostOfRevenueSchema.exactOptional(),
  })
  .meta({ description: 'Gross profit information' })

export type IncomeStatementItemGrossProfit = z.infer<typeof IncomeStatementItemGrossProfitSchema>

export const IncomeStatementItemOperatingIncomeSchema = z
  .object({
    operating_income_value: z
      .number()
      .meta({ description: 'Operating income value', examples: [114301000000] })
      .exactOptional(),
    total_operating_income_as_reported: z
      .number()
      .meta({ description: 'Total operating income as reported', examples: [114301000000] })
      .exactOptional(),
    operating_expense: z
      .number()
      .meta({ description: 'Operating expense', examples: [54847000000] })
      .exactOptional(),
    other_operating_expenses: z
      .number()
      .meta({ description: 'Other operating expenses', examples: [114301000000] })
      .exactOptional(),
    total_expenses: z
      .number()
      .meta({ description: 'Total expenses', examples: [268984000000] })
      .exactOptional(),
  })
  .meta({ description: 'Operating income information' })

export type IncomeStatementItemOperatingIncome = z.infer<
  typeof IncomeStatementItemOperatingIncomeSchema
>

export const IncomeStatementItemNetIncomeSchema = z
  .object({
    net_income_value: z
      .number()
      .meta({ description: 'Net income value', examples: [96995000000] })
      .exactOptional(),
    net_income_common_stockholders: z
      .number()
      .meta({ description: 'Net income common stockholders', examples: [96995000000] })
      .exactOptional(),
    net_income_including_noncontrolling_interests: z
      .number()
      .meta({
        description: 'Net income including noncontrolling interests',
        examples: [96995000000],
      })
      .exactOptional(),
    net_income_from_tax_loss_carryforward: z
      .number()
      .meta({ description: 'Net income from tax loss carryforward', examples: [96995000000] })
      .exactOptional(),
    net_income_extraordinary: z
      .number()
      .meta({ description: 'Net income extraordinary', examples: [96995000000] })
      .exactOptional(),
    net_income_discontinuous_operations: z
      .number()
      .meta({ description: 'Net income discontinuous operations', examples: [96995000000] })
      .exactOptional(),
    net_income_continuous_operations: z
      .number()
      .meta({ description: 'Net income continuous operations', examples: [96995000000] })
      .exactOptional(),
    net_income_from_continuing_operation_net_minority_interest: z
      .number()
      .meta({
        description: 'Net income from continuing operation net minority interest',
        examples: [96995000000],
      })
      .exactOptional(),
    net_income_from_continuing_and_discontinued_operation: z
      .number()
      .meta({
        description: 'Net income from continuing and discontinued operation',
        examples: [96995000000],
      })
      .exactOptional(),
    normalized_income: z
      .number()
      .meta({ description: 'Normalized income', examples: [96995000000] })
      .exactOptional(),
    minority_interests: z
      .number()
      .meta({ description: 'Minority interests', examples: [96995000000] })
      .exactOptional(),
  })
  .meta({ description: 'Net income information' })

export type IncomeStatementItemNetIncome = z.infer<typeof IncomeStatementItemNetIncomeSchema>

export const IncomeStatementItemEarningsPerShareSchema = z
  .object({
    diluted_eps: z
      .number()
      .meta({ description: 'Diluted EPS', examples: [6.13] })
      .exactOptional(),
    basic_eps: z
      .number()
      .meta({ description: 'Basic EPS', examples: [6.16] })
      .exactOptional(),
    continuing_and_discontinued_diluted_eps: z
      .number()
      .meta({ description: 'Continuing and discontinued diluted EPS', examples: [6.16] })
      .exactOptional(),
    continuing_and_discontinued_basic_eps: z
      .number()
      .meta({ description: 'Continuing and discontinued basic EPS', examples: [6.16] })
      .exactOptional(),
    normalized_diluted_eps: z
      .number()
      .meta({ description: 'Normalized diluted EPS', examples: [6.16] })
      .exactOptional(),
    normalized_basic_eps: z
      .number()
      .meta({ description: 'Normalized basic EPS', examples: [6.16] })
      .exactOptional(),
    reported_normalized_diluted_eps: z
      .number()
      .meta({ description: 'Reported normalized diluted EPS', examples: [6.16] })
      .exactOptional(),
    reported_normalized_basic_eps: z
      .number()
      .meta({ description: 'Reported normalized basic EPS', examples: [6.16] })
      .exactOptional(),
    diluted_eps_other_gains_losses: z
      .number()
      .meta({ description: 'Diluted EPS other gains losses', examples: [6.16] })
      .exactOptional(),
    tax_loss_carryforward_diluted_eps: z
      .number()
      .meta({ description: 'Tax loss carryforward diluted EPS', examples: [6.16] })
      .exactOptional(),
    diluted_accounting_change: z
      .number()
      .meta({ description: 'Diluted accounting change', examples: [6.16] })
      .exactOptional(),
    diluted_extraordinary: z
      .number()
      .meta({ description: 'Diluted extraordinary', examples: [6.16] })
      .exactOptional(),
    diluted_discontinuous_operations: z
      .number()
      .meta({ description: 'Diluted discontinuous operations', examples: [6.16] })
      .exactOptional(),
    diluted_continuous_operations: z
      .number()
      .meta({ description: 'Diluted continuous operations', examples: [6.16] })
      .exactOptional(),
    basic_eps_other_gains_losses: z
      .number()
      .meta({ description: 'Basic EPS other gains losses', examples: [6.16] })
      .exactOptional(),
    tax_loss_carryforward_basic_eps: z
      .number()
      .meta({ description: 'Tax loss carryforward basic EPS', examples: [6.16] })
      .exactOptional(),
    basic_accounting_change: z
      .number()
      .meta({ description: 'Basic accounting change', examples: [6.16] })
      .exactOptional(),
    basic_extraordinary: z
      .number()
      .meta({ description: 'Basic extraordinary', examples: [6.16] })
      .exactOptional(),
    basic_discontinuous_operations: z
      .number()
      .meta({ description: 'Basic discontinuous operations', examples: [6.16] })
      .exactOptional(),
    basic_continuous_operations: z
      .number()
      .meta({ description: 'Basic continuous operations', examples: [6.16] })
      .exactOptional(),
    diluted_ni_avail_to_common_stockholders: z
      .number()
      .meta({ description: 'Diluted NI available to common stockholders', examples: [96995000000] })
      .exactOptional(),
    average_dilution_earnings: z
      .number()
      .meta({ description: 'Average dilution earnings', examples: [96995000000] })
      .exactOptional(),
  })
  .meta({ description: 'Earnings per share information' })

export type IncomeStatementItemEarningsPerShare = z.infer<
  typeof IncomeStatementItemEarningsPerShareSchema
>

export const IncomeStatementItemExpensesSchema = z
  .object({
    total_expenses: z
      .number()
      .meta({ description: 'Total expenses', examples: [268984000000] })
      .exactOptional(),
    selling_general_and_administration_expense: z
      .number()
      .meta({ description: 'Selling general and administration expense', examples: [24932000000] })
      .exactOptional(),
    selling_and_marketing_expense: z
      .number()
      .meta({ description: 'Selling and marketing expense', examples: [24932000000] })
      .exactOptional(),
    general_and_administrative_expense: z
      .number()
      .meta({ description: 'General and administrative expense', examples: [24932000000] })
      .exactOptional(),
    other_general_and_administrative_expense: z
      .number()
      .meta({ description: 'Other general and administrative expense', examples: [24932000000] })
      .exactOptional(),
    depreciation_amortization_depletion_income_statement: z
      .number()
      .meta({
        description: 'Depreciation amortization depletion income statement',
        examples: [29915000000],
      })
      .exactOptional(),
    research_and_development_expense: z
      .number()
      .meta({ description: 'Research and development expense', examples: [29915000000] })
      .exactOptional(),
    insurance_and_claims_expense: z
      .number()
      .meta({ description: 'Insurance and claims expense', examples: [29915000000] })
      .exactOptional(),
    rent_and_landing_fees: z
      .number()
      .meta({ description: 'Rent and landing fees', examples: [29915000000] })
      .exactOptional(),
    salaries_and_wages_expense: z
      .number()
      .meta({ description: 'Salaries and wages expense', examples: [29915000000] })
      .exactOptional(),
    rent_expense_supplemental: z
      .number()
      .meta({ description: 'Rent expense supplemental', examples: [29915000000] })
      .exactOptional(),
    provision_for_doubtful_accounts: z
      .number()
      .meta({ description: 'Provision for doubtful accounts', examples: [29915000000] })
      .exactOptional(),
  })
  .meta({ description: 'Expenses information' })

export type IncomeStatementItemExpenses = z.infer<typeof IncomeStatementItemExpensesSchema>

export const IncomeStatementItemInterestIncomeAndExpenseSchema = z
  .object({
    interest_income: z
      .number()
      .meta({ description: 'Interest income', examples: [3750000000] })
      .exactOptional(),
    interest_expense: z
      .number()
      .meta({ description: 'Interest expense', examples: [3933000000] })
      .exactOptional(),
    net_interest_income: z
      .number()
      .meta({ description: 'Net interest income', examples: [-183000000] })
      .exactOptional(),
    net_non_operating_interest_income_expense: z
      .number()
      .meta({ description: 'Net non operating interest income expense', examples: [-183000000] })
      .exactOptional(),
    interest_expense_non_operating: z
      .number()
      .meta({ description: 'Interest expense non operating', examples: [3933000000] })
      .exactOptional(),
    interest_income_non_operating: z
      .number()
      .meta({ description: 'Interest income non operating', examples: [3750000000] })
      .exactOptional(),
  })
  .meta({ description: 'Interest income and expense information' })

export type IncomeStatementItemInterestIncomeAndExpense = z.infer<
  typeof IncomeStatementItemInterestIncomeAndExpenseSchema
>

export const IncomeStatementItemOtherIncomeAndExpensesSchema = z
  .object({
    other_income_expense: z
      .number()
      .meta({ description: 'Other income expense', examples: [-382000000] })
      .exactOptional(),
    other_non_operating_income_expenses: z
      .number()
      .meta({ description: 'Other non operating income expenses', examples: [-382000000] })
      .exactOptional(),
    special_income_charges: z
      .number()
      .meta({ description: 'Special income charges', examples: [382000000] })
      .exactOptional(),
    gain_on_sale_of_ppe: z
      .number()
      .meta({ description: 'Gain on sale of PPE', examples: [382000000] })
      .exactOptional(),
    gain_on_sale_of_business: z
      .number()
      .meta({ description: 'Gain on sale of business', examples: [382000000] })
      .exactOptional(),
    gain_on_sale_of_security: z
      .number()
      .meta({ description: 'Gain on sale of security', examples: [382000000] })
      .exactOptional(),
    other_special_charges: z
      .number()
      .meta({ description: 'Other special charges', examples: [382000000] })
      .exactOptional(),
    write_off: z
      .number()
      .meta({ description: 'Write off', examples: [382000000] })
      .exactOptional(),
    impairment_of_capital_assets: z
      .number()
      .meta({ description: 'Impairment of capital assets', examples: [382000000] })
      .exactOptional(),
    restructuring_and_merger_acquisition: z
      .number()
      .meta({ description: 'Restructuring and merger acquisition', examples: [382000000] })
      .exactOptional(),
    securities_amortization: z
      .number()
      .meta({ description: 'Securities amortization', examples: [382000000] })
      .exactOptional(),
    earnings_from_equity_interest: z
      .number()
      .meta({ description: 'Earnings from equity interest', examples: [382000000] })
      .exactOptional(),
    earnings_from_equity_interest_net_of_tax: z
      .number()
      .meta({ description: 'Earnings from equity interest net of tax', examples: [382000000] })
      .exactOptional(),
    total_other_finance_cost: z
      .number()
      .meta({ description: 'Total other finance cost', examples: [382000000] })
      .exactOptional(),
  })
  .meta({ description: 'Other income and expenses information' })

export type IncomeStatementItemOtherIncomeAndExpenses = z.infer<
  typeof IncomeStatementItemOtherIncomeAndExpensesSchema
>

export const IncomeStatementItemTaxesSchema = z
  .object({
    tax_provision: z
      .number()
      .meta({ description: 'Tax provision', examples: [16741000000] })
      .exactOptional(),
    tax_effect_of_unusual_items: z
      .number()
      .meta({ description: 'Tax effect of unusual items', examples: [0] })
      .exactOptional(),
    tax_rate_for_calculations: z
      .number()
      .meta({ description: 'Tax rate for calculations', examples: [0.147] })
      .exactOptional(),
    other_taxes: z
      .number()
      .meta({ description: 'Other taxes', examples: [0] })
      .exactOptional(),
  })
  .meta({ description: 'Taxes information' })

export type IncomeStatementItemTaxes = z.infer<typeof IncomeStatementItemTaxesSchema>

export const IncomeStatementItemDepreciationAndAmortizationSchema = z
  .object({
    depreciation_amortization_depletion: z
      .number()
      .meta({ description: 'Depreciation amortization depletion', examples: [129188000000] })
      .exactOptional(),
    amortization_of_intangibles: z
      .number()
      .meta({ description: 'Amortization of intangibles', examples: [129188000000] })
      .exactOptional(),
    depreciation: z
      .number()
      .meta({ description: 'Depreciation', examples: [129188000000] })
      .exactOptional(),
    amortization: z
      .number()
      .meta({ description: 'Amortization', examples: [129188000000] })
      .exactOptional(),
    depletion: z
      .number()
      .meta({ description: 'Depletion', examples: [129188000000] })
      .exactOptional(),
    depreciation_and_amortization_in_income_statement: z
      .number()
      .meta({
        description: 'Depreciation and amortization in income statement',
        examples: [129188000000],
      })
      .exactOptional(),
  })
  .meta({ description: 'Depreciation and amortization information' })

export type IncomeStatementItemDepreciationAndAmortization = z.infer<
  typeof IncomeStatementItemDepreciationAndAmortizationSchema
>

export const IncomeStatementItemEbitdaSchema = z
  .object({
    ebitda_value: z
      .number()
      .meta({ description: 'EBITDA value', examples: [129188000000] })
      .exactOptional(),
    normalized_ebitda_value: z
      .number()
      .meta({ description: 'Normalized EBITDA value', examples: [129188000000] })
      .exactOptional(),
    ebit_value: z
      .number()
      .meta({ description: 'EBIT value', examples: [117669000000] })
      .exactOptional(),
  })
  .meta({ description: 'EBITDA information' })

export type IncomeStatementItemEbitda = z.infer<typeof IncomeStatementItemEbitdaSchema>

export const IncomeStatementItemDividendsAndSharesSchema = z
  .object({
    dividend_per_share: z
      .number()
      .meta({ description: 'Dividend per share', examples: [15812547000] })
      .exactOptional(),
    diluted_average_shares: z
      .number()
      .meta({ description: 'Diluted average shares', examples: [15812547000] })
      .exactOptional(),
    basic_average_shares: z
      .number()
      .meta({ description: 'Basic average shares', examples: [15744231000] })
      .exactOptional(),
    preferred_stock_dividends: z
      .number()
      .meta({ description: 'Preferred stock dividends', examples: [15744231000] })
      .exactOptional(),
    other_under_preferred_stock_dividend: z
      .number()
      .meta({ description: 'Other under preferred stock dividend', examples: [15744231000] })
      .exactOptional(),
  })
  .meta({ description: 'Dividends and shares information' })

export type IncomeStatementItemDividendsAndShares = z.infer<
  typeof IncomeStatementItemDividendsAndSharesSchema
>

export const IncomeStatementItemUnusualItemsSchema = z
  .object({
    total_unusual_items: z
      .number()
      .meta({ description: 'Total unusual items', examples: [11519000000] })
      .exactOptional(),
    total_unusual_items_excluding_goodwill: z
      .number()
      .meta({ description: 'Total unusual items excluding goodwill', examples: [11519000000] })
      .exactOptional(),
  })
  .meta({ description: 'Unusual items information' })

export type IncomeStatementItemUnusualItems = z.infer<typeof IncomeStatementItemUnusualItemsSchema>

export const IncomeStatementItemDepreciationSchema = z
  .object({
    reconciled_depreciation: z
      .number()
      .meta({ description: 'Reconciled depreciation', examples: [11519000000] })
      .exactOptional(),
  })
  .meta({ description: 'Depreciation information' })

export type IncomeStatementItemDepreciation = z.infer<typeof IncomeStatementItemDepreciationSchema>

export const IncomeStatementItemPretaxIncomeSchema = z
  .object({
    pretax_income_value: z
      .number()
      .meta({ description: 'Pretax income value', examples: [113736000000] })
      .exactOptional(),
  })
  .meta({ description: 'Pretax income information' })

export type IncomeStatementItemPretaxIncome = z.infer<typeof IncomeStatementItemPretaxIncomeSchema>

export const IncomeStatementItemSpecialIncomeChargesSchema = z
  .object({
    special_income_charges_value: z
      .number()
      .meta({ description: 'Special income charges value', examples: [113736000000] })
      .exactOptional(),
  })
  .meta({ description: 'Special income charges information' })

export type IncomeStatementItemSpecialIncomeCharges = z.infer<
  typeof IncomeStatementItemSpecialIncomeChargesSchema
>

export const IncomeStatementItemSchema = z
  .object({
    fiscal_date: z
      .string()
      .meta({ description: 'Date of fiscal period ending', examples: ['2023-09-30'] }),
    year: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Fiscal year', examples: [2022] }),
    revenue: IncomeStatementItemRevenueSchema.exactOptional(),
    gross_profit: IncomeStatementItemGrossProfitSchema.exactOptional(),
    operating_income: IncomeStatementItemOperatingIncomeSchema.exactOptional(),
    net_income: IncomeStatementItemNetIncomeSchema.exactOptional(),
    earnings_per_share: IncomeStatementItemEarningsPerShareSchema.exactOptional(),
    expenses: IncomeStatementItemExpensesSchema.exactOptional(),
    interest_income_and_expense: IncomeStatementItemInterestIncomeAndExpenseSchema.exactOptional(),
    other_income_and_expenses: IncomeStatementItemOtherIncomeAndExpensesSchema.exactOptional(),
    taxes: IncomeStatementItemTaxesSchema.exactOptional(),
    depreciation_and_amortization:
      IncomeStatementItemDepreciationAndAmortizationSchema.exactOptional(),
    ebitda: IncomeStatementItemEbitdaSchema.exactOptional(),
    dividends_and_shares: IncomeStatementItemDividendsAndSharesSchema.exactOptional(),
    unusual_items: IncomeStatementItemUnusualItemsSchema.exactOptional(),
    depreciation: IncomeStatementItemDepreciationSchema.exactOptional(),
    pretax_income: IncomeStatementItemPretaxIncomeSchema.exactOptional(),
    special_income_charges: IncomeStatementItemSpecialIncomeChargesSchema.exactOptional(),
  })
  .meta({ description: 'IncomeStatementItem represents a single income statement record' })

export type IncomeStatementItem = z.infer<typeof IncomeStatementItemSchema>

export const IndexSchema = z
  .object({
    country: z.string().exactOptional(),
    currency: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    name: z.string().exactOptional(),
    symbol: z.string().exactOptional(),
  })
  .meta({ description: 'Indices info' })

export type Index = z.infer<typeof IndexSchema>

export const InstitutionalHolderItemSchema = z.object({
  entity_name: z
    .string()
    .meta({
      description: 'Refers to the legal name of the institution',
      examples: ['Vanguard Group Inc'],
    }),
  date_reported: z
    .string()
    .meta({ description: 'Refers to date reported', examples: ['2025-09-30'] })
    .exactOptional(),
  shares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Refers to the number of shares owned', examples: [1399427162] })
    .exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Total value of shares owned, calculated by multiplying `shares` by the current price',
      examples: [388536977757],
    })
    .exactOptional(),
  percent_held: z
    .number()
    .meta({
      description:
        'Represents the percentage of shares outstanding that are owned by the financial institution',
      examples: [0.0947],
    })
    .exactOptional(),
})

export type InstitutionalHolderItem = z.infer<typeof InstitutionalHolderItemSchema>

export const LastChangeResponseItemSchema = z.object({
  symbol: z.string().meta({ description: 'Ticker of the company', examples: ['AAPL'] }),
  mic_code: z
    .string()
    .meta({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
  last_change: z
    .string()
    .meta({
      description: 'The date and time of last changes, in `2006-01-02 15:04:05` format',
      examples: ['2023-10-14 12:22:48'],
    }),
})

export type LastChangeResponseItem = z.infer<typeof LastChangeResponseItemSchema>

export const MarketMoversResponseValueSchema = z.object({
  symbol: z.string().meta({ description: 'The exchange symbol ticker', examples: ['BSET'] }),
  name: z
    .string()
    .meta({
      description: 'The official name of the instrument',
      examples: ['Bassett Furniture Industries Inc'],
    }),
  exchange: z
    .string()
    .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] })
    .exactOptional(),
  mic_code: z
    .string()
    .meta({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    })
    .exactOptional(),
  datetime: z
    .string()
    .meta({
      description: 'The last updated datetime timestamp',
      examples: ['2023-10-01 12:00:00Z'],
    }),
  last: z
    .number()
    .meta({ description: 'The latest available price for the symbol today', examples: [17.25] }),
  high: z.number().meta({ description: 'The highest price for the symbol today', examples: [18] }),
  low: z.number().meta({ description: 'The lowest price for the symbol today', examples: [16.5] }),
  volume: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The trading volume of the symbol today', examples: [108297] }),
  change: z
    .number()
    .meta({ description: 'The value of the change since the previous day', examples: [3.31] }),
  percent_change: z
    .number()
    .meta({ description: 'The percentage change since the previous day', examples: [23.74462] }),
})

export type MarketMoversResponseValue = z.infer<typeof MarketMoversResponseValueSchema>

export const MarketMoversResponseBodySchema = z.object({
  values: z.array(MarketMoversResponseValueSchema).meta({ description: 'Market movers list' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type MarketMoversResponseBody = z.infer<typeof MarketMoversResponseBodySchema>

export const MarketStateResponseItemSchema = z.object({
  name: z.string().meta({ description: 'The full name of exchange', examples: ['NYSE'] }),
  code: z
    .string()
    .meta({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNYS'],
    }),
  country: z
    .string()
    .meta({ description: 'Country where the exchange is located', examples: ['United States'] }),
  is_market_open: z
    .boolean()
    .meta({ description: 'Indicates if the market is currently open', examples: [true] }),
  time_after_open: z
    .string()
    .meta({
      description:
        'Time after market opening in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
      examples: ['02:39:03'],
    }),
  time_to_open: z
    .string()
    .meta({
      description:
        'Time to market opening in <code>HH:MM:SS</code> format; if currently open - returns <code>00:00:00</code>',
      examples: ['00:00:00'],
    }),
  time_to_close: z
    .string()
    .meta({
      description:
        'Time to market closing in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
      examples: ['05:20:57'],
    }),
})

export type MarketStateResponseItem = z.infer<typeof MarketStateResponseItemSchema>

export const MoneyMarketFundsListResponseListItemSchema = z.object({
  symbol: z
    .string()
    .meta({ description: 'Fund symbol (ISIN or ticker)', examples: ['IE00BK8M8M59'] }),
  name: z
    .string()
    .meta({
      description: 'Fund name',
      examples: ['BlackRock ICS Sterling Liquid Environmentally Aware Fund'],
    }),
  currency: z
    .string()
    .meta({ description: 'Currency in which the fund is denominated', examples: ['GBP'] })
    .exactOptional(),
  share_class: z
    .string()
    .meta({ description: 'Share class', examples: ['Premier Dis'] })
    .exactOptional(),
  fund_family: z
    .string()
    .meta({
      description: 'Investment company family that manages the fund',
      examples: ['BlackRock ICS'],
    })
    .exactOptional(),
  fund_type: z
    .string()
    .meta({ description: 'Type of fund', examples: ['Short-Term Variable NAV'] })
    .exactOptional(),
  regulatory_structure: z
    .string()
    .meta({ description: 'Regulatory structure', examples: ['UCITS'] })
    .exactOptional(),
  domicile: z
    .string()
    .meta({ description: 'Country of fund domicile (ISO 3166-1 alpha-2 code)', examples: ['IE'] })
    .exactOptional(),
  issuing_company: z
    .string()
    .meta({
      description: 'Company that issues the fund',
      examples: ['BlackRock Asset Management Ireland Limited'],
    })
    .exactOptional(),
})

export type MoneyMarketFundsListResponseListItem = z.infer<
  typeof MoneyMarketFundsListResponseListItemSchema
>

export const MoneyMarketFundsWorldResponseItemSummarySchema = z
  .object({
    symbol: z
      .string()
      .meta({ description: 'Fund symbol (ISIN or ticker)', examples: ['0P0001JPU9'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Fund name',
        examples: ['BlackRock Institutional Cash Series Euro Ultra Short Bond Fund J (Acc) Shares'],
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Currency in which the fund is denominated', examples: ['EUR'] })
      .exactOptional(),
    share_class: z
      .string()
      .meta({ description: 'Share class', examples: ['Class J Acc'] })
      .exactOptional(),
    fund_type: z
      .string()
      .meta({ description: 'Type of fund', examples: ['Standard Variable NAV'] })
      .exactOptional(),
    total_fund_size_millions: z
      .number()
      .meta({ description: 'Total fund size in millions', examples: [6698.38961] })
      .exactOptional(),
    daily_factor: z
      .number()
      .meta({ description: 'Daily distribution factor', examples: [0] })
      .exactOptional(),
    daily_liquidity_pct_nav: z
      .number()
      .meta({ description: 'Daily liquid assets as a percentage of NAV', examples: [14.79] })
      .exactOptional(),
    weekly_liquidity_pct_nav: z
      .number()
      .meta({ description: 'Weekly liquid assets as a percentage of NAV', examples: [21.27] })
      .exactOptional(),
    wam_days: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Weighted average maturity in days', examples: [75] })
      .exactOptional(),
    wal_days: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Weighted average life in days', examples: [233] })
      .exactOptional(),
    daily_netflows: z
      .number()
      .meta({ description: 'Daily net flows', examples: [-1589284.92] })
      .exactOptional(),
    as_of_date: z
      .string()
      .meta({ description: 'Date the snapshot data is as of', examples: ['2026-05-26'] })
      .exactOptional(),
    fund_overview: z
      .string()
      .meta({
        description: 'Fund overview text',
        examples: [
          'The Fund aims to generate income and a reasonable degree of liquidity consistent with low volatility of capital through a portfolio of high credit quality fixed income securities and money market instruments. The investment manager takes into account environmental, social and governance criteria when selecting investments.',
        ],
      })
      .exactOptional(),
    nav: z.number().meta({ description: 'Net asset value' }).exactOptional(),
    yield_1m: z
      .number()
      .meta({ description: '1-month yield', examples: [0.0023] })
      .exactOptional(),
    yield_3m: z
      .number()
      .meta({ description: '3-month yield', examples: [0.0062] })
      .exactOptional(),
    yield_6m: z
      .number()
      .meta({ description: '6-month yield', examples: [0.0114] })
      .exactOptional(),
    yield_1y: z
      .number()
      .meta({ description: '1-year yield', examples: [0.0226] })
      .exactOptional(),
  })
  .meta({ description: 'Fund identity and screener metrics' })

export type MoneyMarketFundsWorldResponseItemSummary = z.infer<
  typeof MoneyMarketFundsWorldResponseItemSummarySchema
>

export const MoneyMarketFundsWorldResponseItemSchema = z.object({
  summary: MoneyMarketFundsWorldResponseItemSummarySchema,
  key_facts: z
    .record(z.string(), z.object({}))
    .meta({
      description: 'Key facts about the fund. Contents vary by fund and source document.',
      examples: [
        {
          '1_day_yield': 0.026,
          bloomberg_ticker: 'CP4',
          comparator_benchmark_1: '3 month ESTR Compounded in Arrears (EUR)',
          daily_distribution_factor: 0,
          dealing_frequency: 'Daily, forward pricing basis',
          dealing_settlement: 'Trade Date + 1 day',
          domicile: 'IE',
          fiscal_year_end: '30-Sept',
          fitch_rating: 'NR',
          fund_inception: '30-Sept-2006',
          fund_type: 'Standard Variable NAV',
          issuing_company: 'BlackRock Asset Management Ireland Limited',
          management_fee: 0.0006,
          minimum_initial_investment: 750000000,
          moodys_fund_rating: '-',
          net_assets_of_fund: 6557245391.01,
          ongoing_charge: 0.0006,
          performance_start_date: '2020-04-17',
          regulatory_structure: 'UCITS',
          sdr_classification: 'ESG Overseas',
          sedol: 'BL0BM03',
          sfdr_classification: 'Article 8',
          sp_fund_rating: 'AAf',
          trading_deadline: '2:00 PM (IST)',
          weighted_average_life: 260,
          weighted_average_maturity: 100,
        },
      ],
    })
    .exactOptional(),
  risk_indicator: z
    .record(z.string(), z.object({}))
    .meta({
      description: 'Risk indicator details. Contents vary by fund and source document.',
      examples: [{ label: 'Lower Risk', scale_max: 7, value: 1 }],
    })
    .exactOptional(),
  key_risks: z
    .array(z.string())
    .meta({
      description: 'Key risks of the fund. Contents vary by fund and source document.',
      examples: [
        [
          'Money Market Fund Structure Risk',
          'Interest Rate Risk',
          'Credit Risk',
          'ESG Risk',
          'Counterparty Risk',
          'Capital at Risk',
        ],
      ],
    })
    .exactOptional(),
})

export type MoneyMarketFundsWorldResponseItem = z.infer<
  typeof MoneyMarketFundsWorldResponseItemSchema
>

export const MutualFundsListResponseListItemSchema = z.object({
  symbol: z.string().meta({ description: 'Fund symbol ticker', examples: ['0P0001LCQ3'] }),
  name: z.string().meta({ description: 'Fund name', examples: ['JNL Small Cap Index Fund (I)'] }),
  country: z
    .string()
    .meta({ description: 'Country of fund incorporation', examples: ['United States'] }),
  fund_family: z
    .string()
    .meta({
      description: 'Investment company that manages the fund',
      examples: ['Jackson National'],
    }),
  fund_type: z.string().meta({ description: 'Type of fund', examples: ['Small Blend'] }),
  performance_rating: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Performance rating from `0` to `5`', examples: [2] })
    .exactOptional(),
  risk_rating: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Risk rating from `0` to `5`', examples: [4] })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'Currency code in which the fund is denominated', examples: ['USD'] }),
  exchange: z
    .string()
    .meta({ description: 'Exchange name where the fund is listed', examples: ['OTC'] }),
  mic_code: z
    .string()
    .meta({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['OTCM'],
    }),
})

export type MutualFundsListResponseListItem = z.infer<typeof MutualFundsListResponseListItemSchema>

export const OptionSideSchema = z.object({
  ask: z.number().exactOptional(),
  bid: z.number().exactOptional(),
  change: z.number().exactOptional(),
  contract_name: z.string().exactOptional(),
  implied_volatility: z.number().exactOptional(),
  in_the_money: z.boolean().exactOptional(),
  last_price: z.number().exactOptional(),
  last_trade_date: z.string().exactOptional(),
  open_interest: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  option_id: z.string().exactOptional(),
  percent_change: z.number().exactOptional(),
  strike: z.number().exactOptional(),
  volume: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type OptionSide = z.infer<typeof OptionSideSchema>

export const PressReleaseSchema = z.object({
  id: z
    .string()
    .meta({ description: 'Press release unique identifier', examples: ['20251201SF35699'] }),
  datetime: z
    .string()
    .meta({
      description: 'Press release date in ISO 8601 format',
      examples: ['2021-11-12T11:21:00+01:00'],
    }),
  title: z
    .string()
    .meta({
      description: 'Press release title',
      examples: [
        'NVIDIA and Synopsys Announce Strategic Partnership to Revolutionize Engineering and Design',
      ],
    }),
  body: z
    .string()
    .meta({
      description: 'Press release body in html format',
      examples: [
        '&lt;b&gt;Key Highlights&lt;/b&gt;&lt;ul&gt;&lt;li&gt;Multi-year collaboration spans NVIDIA CUDA accelerated computing, agentic and physical AI, and Omniverse digital twins to achieve simulation speed and scale previously unattainable through traditional CPU computing – opening new market opportunities across engineering.&lt;/li&gt;&lt;li&gt;To further adoption of GPU-accelerated engineering solutions, the companies will collaborate in engineering and marketing activities.&lt;/li&gt;&lt;li&gt;NVIDIA invested $2 billion in Synopsys common stock.&lt;/li&gt;&lt;/ul&gt;...',
      ],
    }),
  style: z
    .string()
    .meta({
      description: 'Custom style applied to the release',
      examples: ['/* Style Definitions */ ...'],
    })
    .exactOptional(),
  language: z
    .array(z.string())
    .meta({ description: 'Press release language codes', examples: [['en', 'en-US']] })
    .exactOptional(),
})

export type PressRelease = z.infer<typeof PressReleaseSchema>

export const PressReleasePaginationSchema = z
  .object({
    current_page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Current page number', examples: [1] }),
    per_page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of press releases per page', examples: [10] }),
  })
  .meta({
    description:
      'PressReleasePagination describes the page a press releases response was taken from. It is both the\nupstream wire shape and the documented response block, so the two cannot drift apart.',
  })

export type PressReleasePagination = z.infer<typeof PressReleasePaginationSchema>

export const GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema =
  z.object({
    sector: z
      .string()
      .meta({ description: 'Sector category of a fund exposure', examples: ['Industrials'] })
      .exactOptional(),
    weight: z
      .number()
      .meta({ description: 'Weight of a fund exposure in a sector', examples: [0.1742] })
      .exactOptional(),
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInner = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema = z
  .object({
    cash: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in cash',
        examples: [0.0043],
      })
      .exactOptional(),
    stocks: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in stocks',
        examples: [0.9956],
      })
      .exactOptional(),
    preferred_stocks: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in preferred stocks',
        examples: [0],
      })
      .exactOptional(),
    convertables: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in convertable securities',
        examples: [0],
      })
      .exactOptional(),
    bonds: z
      .number()
      .meta({ description: 'Percentage of overall portfolio composition in bond', examples: [0] })
      .exactOptional(),
    others: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in other forms of holding',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Asset allocation of the fund by different asset classes and their respective weights',
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocation = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema = z.object({
  symbol: z
    .string()
    .meta({ description: 'Symbol ticker of a holding instrument', examples: ['BBWI'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of a holding instrument', examples: ['Bath & Body Works Inc'] })
    .exactOptional(),
  exchange: z
    .string()
    .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] })
    .exactOptional(),
  mic_code: z
    .string()
    .meta({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    })
    .exactOptional(),
  weight: z
    .number()
    .meta({
      description: 'Weight of a holding instrument in overall portfolio composition',
      examples: [0.00624],
    })
    .exactOptional(),
})

export type GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInner = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema =
  z
    .object({
      fund: z
        .number()
        .meta({ description: 'Average maturity of bond holding of a fund' })
        .exactOptional(),
      category: z
        .number()
        .meta({
          description: 'Average maturity of bond holding of funds in the same category',
          examples: [1.97],
        })
        .exactOptional(),
    })
    .meta({ description: 'Average maturity of bond holdings for the fund and its category' })

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturity =
  z.infer<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema =
  z
    .object({
      fund: z
        .number()
        .meta({ description: 'Average duration of bond holding of a fund' })
        .exactOptional(),
      category: z
        .number()
        .meta({
          description: 'Average duration of bond holding of funds in the same category',
          examples: [1.64],
        })
        .exactOptional(),
    })
    .meta({ description: 'Average duration of bond holdings for the fund and its category' })

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDuration =
  z.infer<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema =
  z.object({
    grade: z
      .string()
      .meta({
        description: 'Rating of bond holding of a fund from AAA to below B',
        examples: ['U.S. Government'],
      })
      .exactOptional(),
    weight: z
      .number()
      .meta({ description: 'Weight of bond holding in fund portfolio', examples: [0] })
      .exactOptional(),
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInner =
  z.infer<
    typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema
  >

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema = z
  .object({
    average_maturity:
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema.exactOptional(),
    average_duration:
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema.exactOptional(),
    credit_quality: z
      .array(
        GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema,
      )
      .meta({
        description:
          'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Breakdown of the fund’s bond holdings by maturity, duration, and credit quality',
  })

export type GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdown = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema
>

export const ResponseMutualFundWorldCompositionSchema = z
  .object({
    major_market_sectors: z
      .array(GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema)
      .meta({
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      })
      .exactOptional(),
    asset_allocation:
      GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema.exactOptional(),
    top_holdings: z
      .array(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema)
      .meta({
        description:
          'Top holdings of the fund with their respective weights in the overall portfolio composition',
      })
      .exactOptional(),
    bond_breakdown:
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema.exactOptional(),
  })
  .meta({ description: 'Mutual fund composition' })

export type ResponseMutualFundWorldComposition = z.infer<
  typeof ResponseMutualFundWorldCompositionSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema =
  z.object({
    period: z
      .string()
      .meta({ description: 'Period of trailing returns', examples: ['ytd'] })
      .exactOptional(),
    share_class_return: z
      .number()
      .meta({ description: 'Fund returns (%) generated over a given period', examples: [-0.02986] })
      .exactOptional(),
    category_return: z
      .number()
      .meta({
        description: 'Same category average returns (%) generated over a given period',
        examples: [0.2019],
      })
      .exactOptional(),
    rank_in_category: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Rank of a fund in category by total returns', examples: [76] })
      .exactOptional(),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInner = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema =
  z.object({
    year: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Year of total returns', examples: [2024] })
      .exactOptional(),
    share_class_return: z
      .number()
      .meta({
        description: 'Fund total returns (%) generated over a given year',
        examples: [0.08546],
      })
      .exactOptional(),
    category_return: z
      .number()
      .meta({
        description: 'Same category average total returns (%) generated over a given year',
        examples: [0.1119],
      })
      .exactOptional(),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInner = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema =
  z.object({
    year: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Year of a fund quarter return', examples: [2024] })
      .exactOptional(),
    q1: z
      .number()
      .meta({ description: 'Total return (%) of a fund in the first quarter', examples: [0.02358] })
      .exactOptional(),
    q2: z
      .number()
      .meta({
        description: 'Total return (%) of a fund in the second quarter',
        examples: [-0.03071],
      })
      .exactOptional(),
    q3: z
      .number()
      .meta({ description: 'Total return (%) of a fund in the third quarter', examples: [0.10099] })
      .exactOptional(),
    q4: z
      .number()
      .meta({
        description: 'Total return (%) of a fund in the fourth quarter',
        examples: [-0.00629],
      })
      .exactOptional(),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInner = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema =
  z.object({
    period: z
      .string()
      .meta({ description: 'Period of a load adjusted return', examples: ['1_year'] })
      .exactOptional(),
    return: z
      .number()
      .meta({
        description:
          "Actual return (%) an investor sees after accounting for fees and sales charges are deducted from a mutual fund's performance",
        examples: [0.06139],
      })
      .exactOptional(),
  })

export type GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInner = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema
>

export const ResponseMutualFundWorldPerformanceSchema = z
  .object({
    trailing_returns: z
      .array(GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema)
      .meta({ description: 'Trailing returns of the fund' })
      .exactOptional(),
    annual_total_returns: z
      .array(GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema)
      .meta({ description: 'Annual total returns of the fund' })
      .exactOptional(),
    quarterly_total_returns: z
      .array(GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema)
      .meta({ description: 'Quarterly total returns of the fund' })
      .exactOptional(),
    load_adjusted_return: z
      .array(GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema)
      .meta({ description: 'Load adjusted return of the fund' })
      .exactOptional(),
  })
  .meta({ description: 'Detailed performance of a mutual fund' })

export type ResponseMutualFundWorldPerformance = z.infer<
  typeof ResponseMutualFundWorldPerformanceSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema = z
  .object({
    expense_ratio_gross: z
      .number()
      .meta({ description: 'Cost of investing in a mutual fund', examples: [0.0022] })
      .exactOptional(),
    expense_ratio_net: z
      .number()
      .meta({
        description:
          "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
        examples: [0.001],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Costs associated with investing in the mutual fund, including gross and net expense ratios',
  })

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpenses = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema = z
  .object({
    initial_investment: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Investment minimum', examples: [0] })
      .exactOptional(),
    additional_investment: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Minimum amount of additional investment', examples: [0] })
      .exactOptional(),
    initial_ira_investment: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Investment minimum for IRA' })
      .exactOptional(),
    additional_ira_investment: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Minimum amount of additional investment for IRA' })
      .exactOptional(),
  })
  .meta({
    description:
      'Minimum investment amounts required to purchase or add to the mutual fund, including IRA minimums',
  })

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimums = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema = z
  .object({
    nav: z
      .number()
      .meta({ description: 'Net Asset Value: fund value minus liabilities', examples: [10.09] })
      .exactOptional(),
    '12_month_low': z
      .number()
      .meta({
        description: 'Lowest price of the fund over the last year',
        examples: [9.630000114441],
      })
      .exactOptional(),
    '12_month_high': z
      .number()
      .meta({
        description: 'Highest price of the fund over the last year',
        examples: [12.10000038147],
      })
      .exactOptional(),
    last_month: z
      .number()
      .meta({ description: 'Fund price at the end of the last month', examples: [11.050000190735] })
      .exactOptional(),
  })
  .meta({ description: 'Pricing information for the mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricing = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema
>

export const ResponseMutualFundWorldPurchaseInfoSchema = z
  .object({
    expenses: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema.exactOptional(),
    minimums: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema.exactOptional(),
    pricing: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema.exactOptional(),
    brokerages: z
      .array(z.string())
      .meta({
        description: 'List of brokerages where mutual fund can be purchased',
        examples: [[]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Purchase information for the mutual fund' })

export type ResponseMutualFundWorldPurchaseInfo = z.infer<
  typeof ResponseMutualFundWorldPurchaseInfoSchema
>

export const ResponseMutualFundWorldRatingsSchema = z
  .object({
    performance_rating: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Performance rating from 0 to 5', examples: [2] })
      .exactOptional(),
    risk_rating: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Risk rating from 0 to 5', examples: [4] })
      .exactOptional(),
    return_rating: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Return rating from 0 to 5', examples: [0] })
      .exactOptional(),
  })
  .meta({ description: 'Ratings of a mutual fund' })

export type ResponseMutualFundWorldRatings = z.infer<typeof ResponseMutualFundWorldRatingsSchema>

export const GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema = z.object({
  period: z
    .string()
    .meta({ description: 'Period of a measure', examples: ['3_year'] })
    .exactOptional(),
  alpha: z
    .number()
    .meta({ description: 'Alpha score of a fund', examples: [-9.12] })
    .exactOptional(),
  alpha_category: z
    .number()
    .meta({ description: "Average alpha score of a fund's category", examples: [-0.0939] })
    .exactOptional(),
  beta: z
    .number()
    .meta({ description: 'Beta score of a fund', examples: [1] })
    .exactOptional(),
  beta_category: z
    .number()
    .meta({ description: "Average beta score of a fund's category", examples: [0.0126] })
    .exactOptional(),
  mean_annual_return: z
    .number()
    .meta({ description: 'Mean annual return of a fund', examples: [0.45] })
    .exactOptional(),
  mean_annual_return_category: z
    .number()
    .meta({ description: "Average mean annual return of a fund's category", examples: [0.0117] })
    .exactOptional(),
  r_squared: z
    .number()
    .meta({ description: 'R-squared metric of a fund', examples: [69] })
    .exactOptional(),
  r_squared_category: z
    .number()
    .meta({ description: "Average r-squared metric of a fund's category", examples: [0.8309] })
    .exactOptional(),
  std: z
    .number()
    .meta({ description: 'Standard deviation of a fund', examples: [23.15] })
    .exactOptional(),
  std_category: z
    .number()
    .meta({ description: "Average standard deviation of a fund's category", examples: [0.2554] })
    .exactOptional(),
  sharpe_ratio: z
    .number()
    .meta({ description: 'Sharpe ratio of a fund', examples: [0.04] })
    .exactOptional(),
  sharpe_ratio_category: z
    .number()
    .meta({ description: "Average sharpe ratio of a fund's category", examples: [0.005] })
    .exactOptional(),
  treynor_ratio: z
    .number()
    .meta({ description: 'Treynor ratio of a fund', examples: [-1.41] })
    .exactOptional(),
  treynor_ratio_category: z
    .number()
    .meta({ description: "Average treynor ratio of a fund's category", examples: [0.0806] })
    .exactOptional(),
})

export type GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInner = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema = z
  .object({
    price_to_earnings: z
      .number()
      .meta({ description: 'Fund price to earnings metric', examples: [0.05695] })
      .exactOptional(),
    price_to_earnings_category: z
      .number()
      .meta({
        description: 'Average price to earnings metric of funds in the same category',
        examples: [20.63],
      })
      .exactOptional(),
    price_to_book: z
      .number()
      .meta({ description: 'Fund price to book metric', examples: [0.55626] })
      .exactOptional(),
    price_to_book_category: z
      .number()
      .meta({
        description: 'Average price to book metric of funds in the same category',
        examples: [2.87],
      })
      .exactOptional(),
    price_to_sales: z
      .number()
      .meta({ description: 'Fund price to sales metric', examples: [0.97803] })
      .exactOptional(),
    price_to_sales_category: z
      .number()
      .meta({
        description: 'Average price to sales metric of funds in the same category',
        examples: [1.34],
      })
      .exactOptional(),
    price_to_cashflow: z
      .number()
      .meta({ description: 'Fund price to cashflow metric', examples: [0.10564] })
      .exactOptional(),
    price_to_cashflow_category: z
      .number()
      .meta({
        description: 'Average price to cashflow metric of funds in the same category',
        examples: [11.81],
      })
      .exactOptional(),
    median_market_capitalization: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Median market capitalization of a fund', examples: [2965] })
      .exactOptional(),
    median_market_capitalization_category: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Median market capitalization of funds in the same category',
        examples: [4925],
      })
      .exactOptional(),
    '3_year_earnings_growth': z
      .number()
      .meta({ description: 'Earnings growth over the last three years', examples: [16.32] })
      .exactOptional(),
    '3_year_earnings_growths_category': z
      .number()
      .meta({
        description: 'Earnings growth over the last three years of funds in the same category',
        examples: [10.55],
      })
      .exactOptional(),
  })
  .meta({ description: 'Valuation ratios and metrics of the fund and its category' })

export type GetMutualFundsWorld200ResponseMutualFundRiskValuationMetrics = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema
>

export const ResponseMutualFundWorldRiskSchema = z
  .object({
    volatility_measures: z
      .array(GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema)
      .meta({ description: 'Volatility statistics of the fund' })
      .exactOptional(),
    valuation_metrics:
      GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema.exactOptional(),
  })
  .meta({
    description:
      'Risk and volatility statistics of the fund and its category over different periods',
  })

export type ResponseMutualFundWorldRisk = z.infer<typeof ResponseMutualFundWorldRiskSchema>

export const GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Manager name', examples: ['John Doe'] })
    .exactOptional(),
  tenure_since: z
    .string()
    .meta({ description: 'Manager tenuring date', examples: ['2018-01-01'] })
    .exactOptional(),
})

export type GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInner = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema
>

export const ResponseMutualFundWorldSummarySchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description: 'All available fund types segmented by country',
        examples: ['0P0001LCQ3'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Fund name', examples: ['JNL Small Cap Index Fund (I)'] })
      .exactOptional(),
    fund_family: z
      .string()
      .meta({
        description: 'Investment company that manages the fund',
        examples: ['Jackson National'],
      })
      .exactOptional(),
    fund_type: z
      .string()
      .meta({ description: 'Type of the fund', examples: ['Small Blend'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Currency of fund price', examples: ['USD'] })
      .exactOptional(),
    share_class_inception_date: z
      .string()
      .meta({
        description:
          'The date from which the fund started operations and the returns are calculated',
        examples: ['2021-04-26'],
      })
      .exactOptional(),
    ytd_return: z
      .number()
      .meta({
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
        examples: [-0.02986],
      })
      .exactOptional(),
    expense_ratio_net: z
      .number()
      .meta({
        description:
          "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
        examples: [0.001],
      })
      .exactOptional(),
    yield: z
      .number()
      .meta({
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
        examples: [0],
      })
      .exactOptional(),
    nav: z
      .number()
      .meta({ description: 'Net Asset Value: fund value minus liabilities', examples: [10.09] })
      .exactOptional(),
    min_investment: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Investment minimum', examples: [0] })
      .exactOptional(),
    turnover_rate: z
      .number()
      .meta({
        description:
          'Percentage rate at which mutual fund replaces its holdings on investment every year',
        examples: [0.32],
      })
      .exactOptional(),
    net_assets: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Total assets of a fund minus its total liabilities',
        examples: [2400762112],
      })
      .exactOptional(),
    overview: z
      .string()
      .meta({
        description: 'Description of the fund',
        examples: ['The fund invests, normally, at least 80% of its assets in the stocks...'],
      })
      .exactOptional(),
    people: z
      .array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema)
      .meta({ description: 'Information about the fund’s managers' })
      .exactOptional(),
  })
  .meta({ description: 'A brief summary of a mutual fund' })

export type ResponseMutualFundWorldSummary = z.infer<typeof ResponseMutualFundWorldSummarySchema>

export const GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema = z
  .object({
    environmental: z
      .number()
      .meta({ description: 'ESG environmental score', examples: [3.73] })
      .exactOptional(),
    social: z
      .number()
      .meta({ description: 'ESG social score', examples: [10.44] })
      .exactOptional(),
    governance: z
      .number()
      .meta({ description: 'ESG governance score', examples: [7.86] })
      .exactOptional(),
  })
  .meta({ description: 'Corporate ESG pillars' })

export type GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillars = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema
>

export const ResponseMutualFundWorldSustainabilitySchema = z
  .object({
    score: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
        examples: [22],
      })
      .exactOptional(),
    corporate_esg_pillars:
      GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema.exactOptional(),
    sustainable_investment: z
      .boolean()
      .meta({
        description:
          'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
        examples: [false],
      })
      .exactOptional(),
    corporate_aum: z
      .number()
      .meta({
        description: 'Percentage of AUM used to calculate sustainability score',
        examples: [0.99486],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Sustainability score and ESG (Environmental, Social, Governance) metrics for the fund',
  })

export type ResponseMutualFundWorldSustainability = z.infer<
  typeof ResponseMutualFundWorldSustainabilitySchema
>

export const ResponseSanctionItemListSchema = z.object({
  name: z.string().meta({ description: 'The sanction list name', examples: ['SDN List'] }),
  published_at: z
    .string()
    .meta({
      description: 'The sanction published date in the current sanctions list',
      examples: ['2024-10-30'],
    })
    .exactOptional(),
})

export type ResponseSanctionItemList = z.infer<typeof ResponseSanctionItemListSchema>

export const ResponseSanctionItemSchema = z.object({
  source: z.string().meta({ description: 'The sanction source', examples: ['ofac'] }),
  program: z.string().meta({ description: 'The sanction program', examples: ['RUSSIA-EO14024'] }),
  notes: z.string().meta({ description: 'Notes for the sanction', examples: ['Block'] }),
  lists: z.array(ResponseSanctionItemListSchema).meta({ description: 'Sanction lists' }),
})

export type ResponseSanctionItem = z.infer<typeof ResponseSanctionItemSchema>

export const ResponseSanctionedEntitiySchema = z.object({
  symbol: z
    .string()
    .meta({ description: 'The instrument symbol ticker', examples: ['LOKESHMACH'] }),
  name: z.string().meta({ description: 'The instrument name', examples: ['Lokesh Machines Ltd.'] }),
  mic_code: z
    .string()
    .meta({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['NSE'],
    }),
  country: z.string().meta({ description: 'Country name', examples: ['India'] }),
  sanction: ResponseSanctionItemSchema,
})

export type ResponseSanctionedEntitiy = z.infer<typeof ResponseSanctionedEntitiySchema>

export const SplitsCalendarResponseItemSchema = z
  .object({
    date: z.string().meta({ description: 'Stands for the split date', examples: ['1987-06-16'] }),
    symbol: z
      .string()
      .meta({ description: 'Ticker of the company', examples: ['AAPL'] })
      .exactOptional(),
    mic_code: z
      .string()
      .meta({
        description: 'Market Identifier Code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      })
      .exactOptional(),
    exchange: z
      .string()
      .meta({ description: 'Exchange name where the company is listed', examples: ['NASDAQ'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Specification of the split event', examples: ['2-for-1 split'] }),
    ratio: z
      .number()
      .meta({
        description:
          "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
        examples: [0.5],
      }),
    from_factor: z.number().meta({ description: 'From factor of the split', examples: [2] }),
    to_factor: z.number().meta({ description: 'To factor of the split', examples: [1] }),
  })
  .meta({ description: 'List of stock splits' })

export type SplitsCalendarResponseItem = z.infer<typeof SplitsCalendarResponseItemSchema>

export const StockExchangeSchema = z
  .object({ country: z.string().exactOptional(), name: z.string().exactOptional() })
  .meta({ description: 'Stock info' })

export type StockExchange = z.infer<typeof StockExchangeSchema>

export const StocksResponseItemSchema = z
  .object({
    symbol: z.string().meta({ description: 'Instrument symbol (ticker)', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Full name of instrument', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the instrument according to the ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      }),
    country: z
      .string()
      .meta({ description: 'Country where exchange is located', examples: ['United States'] }),
    type: z.string().meta({ description: 'Common issue type', examples: ['Common Stock'] }),
    figi_code: z
      .string()
      .meta({
        description: 'Financial instrument global identifier (FIGI)',
        examples: ['BBG000B9Y5X2'],
      }),
    cfi_code: z
      .string()
      .meta({ description: 'Classification of Financial Instruments (CFI)', examples: ['ESVUFR'] }),
    isin: z
      .string()
      .meta({
        description:
          'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
        examples: ['US0378331005'],
      }),
    cusip: z
      .string()
      .meta({
        description:
          'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
        examples: ['037833100'],
      }),
    access: EtfResponseItemAccessSchema.exactOptional(),
  })
  .meta({ description: 'StocksResponseItem represents details of a stock instrument' })

export type StocksResponseItem = z.infer<typeof StocksResponseItemSchema>

export const SymbolSearchResponseItemAccessSchema = z
  .object({
    global: z.string().meta({ description: 'Level of access to the symbol', examples: ['Basic'] }),
    plan: z
      .string()
      .meta({ description: 'The individual plan name for the symbol', examples: ['Basic'] }),
    plan_business: z
      .string()
      .meta({ description: 'The business plan name for the symbol', examples: ['Basic'] }),
  })
  .meta({
    description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)',
  })

export type SymbolSearchResponseItemAccess = z.infer<typeof SymbolSearchResponseItemAccessSchema>

export const SymbolSearchResponseItemSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker symbol of instrument', examples: ['AA'] }),
    instrument_name: z.string().meta({ description: 'Name of exchange', examples: ['Alcoa Corp'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NYSE'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNYS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Time zone where exchange is located', examples: ['America/New_York'] }),
    instrument_type: z
      .string()
      .meta({ description: 'Type of instrument', examples: ['Common Stock'] }),
    country: z
      .string()
      .meta({
        description: 'Country to which stock exchange belongs to',
        examples: ['United States'],
      }),
    currency: z
      .string()
      .meta({ description: 'Currency in which the instrument is traded', examples: ['USD'] }),
    access: SymbolSearchResponseItemAccessSchema.exactOptional(),
  })
  .meta({ description: 'SymbolSearchResponseItem represents details of a symbol search result' })

export type SymbolSearchResponseItem = z.infer<typeof SymbolSearchResponseItemSchema>

export const TechnicalIndicatorsResponseMacdOutputValueSchema = z
  .object({
    default_color: z
      .string()
      .meta({
        description: 'Suggested color for displaying returns hex color code',
        examples: ['#FF0000'],
      })
      .exactOptional(),
    display: z
      .enum(['line', 'histogram', 'candle', 'points'])
      .meta({ description: 'How output value should be rendered', examples: ['line'] })
      .exactOptional(),
    min_range: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'If output value has minimum bound', examples: [0] })
      .exactOptional(),
    max_range: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'If output value has maximum bound', examples: [5] })
      .exactOptional(),
  })
  .meta({
    description:
      'Output parameter name. Example values: <code>ad</code>, <code>add</code>, <code>adxr</code>, <code>aroonosc</code>,  <code>macd</code>, <code>macd_signal</code>, <code>macd_hist</code>, etc',
  })

export type TechnicalIndicatorsResponseMacdOutputValue = z.infer<
  typeof TechnicalIndicatorsResponseMacdOutputValueSchema
>

export const TechnicalIndicatorsResponseMacdOutputValuesSchema = z
  .object({ parameter_name: TechnicalIndicatorsResponseMacdOutputValueSchema.exactOptional() })
  .meta({ description: 'An array of output values' })

export type TechnicalIndicatorsResponseMacdOutputValues = z.infer<
  typeof TechnicalIndicatorsResponseMacdOutputValuesSchema
>

export const TechnicalIndicatorsResponseMacdParameterSchema = z
  .object({
    default: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Specifies parameter value set by default', examples: [12] })
      .exactOptional(),
    max_range: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'If the parameter has upper bound in order to ensure correct calculation',
        examples: [1],
      })
      .exactOptional(),
    min_range: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'If the parameter has lower bound in order to ensure correct calculation',
        examples: [1],
      })
      .exactOptional(),
    range: z
      .array(z.string())
      .meta({
        description: 'An array of available parameter values',
        examples: [['open', 'high', 'low', 'close']],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type of parameter might be <code>string</code>, <code>int</code>, <code>float</code> or <code>array</code>',
        examples: ['int'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Input parameter name. Example values: <code>series_type</code>, <code>fast_period</code>, <code>slow_period</code>, <code>time_period</code>, <code>signal_period</code>',
  })

export type TechnicalIndicatorsResponseMacdParameter = z.infer<
  typeof TechnicalIndicatorsResponseMacdParameterSchema
>

export const TechnicalIndicatorsResponseMacdParametersSchema = z
  .object({ parameter_name: TechnicalIndicatorsResponseMacdParameterSchema.exactOptional() })
  .meta({ description: 'An array of input parameters for the indicator' })

export type TechnicalIndicatorsResponseMacdParameters = z.infer<
  typeof TechnicalIndicatorsResponseMacdParametersSchema
>

export const TechnicalIndicatorsResponseMacdTintingSchema = z
  .object({
    display: z
      .string()
      .meta({ description: 'How the tinting should be rendered', examples: ['fill'] })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'Hex color code for the tinting', examples: ['#FF0000'] })
      .exactOptional(),
    transparency: z
      .number()
      .meta({
        description: 'Transparency level, float value from <code>0</code> to <code>1</code>',
        examples: [0.5],
      })
      .exactOptional(),
    lower_bound: z
      .object({})
      .meta({
        description: 'Lower bound of tinting, can be a number or a return parameter name',
        examples: ['0'],
      })
      .exactOptional(),
    upper_bound: z
      .object({})
      .meta({
        description: 'Upper bound of tinting, can be a number or a return parameter name',
        examples: ['macd'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An array of tinting values used for proper indicator coloring' })

export type TechnicalIndicatorsResponseMacdTinting = z.infer<
  typeof TechnicalIndicatorsResponseMacdTintingSchema
>

export const TimeSeriesCrossItemSchema = z
  .object({
    datetime: z
      .string()
      .meta({
        description:
          'Datetime at local exchange time referring to when the bar with specified interval was opened',
        examples: ['2025-02-28 14:30:00'],
      }),
    open: z
      .string()
      .meta({
        description: 'Price at the opening of the current bar',
        examples: ['0.0000081115665'],
      }),
    high: z
      .string()
      .meta({
        description: 'Highest price which occurred during the current bar',
        examples: ['0.0000081273069'],
      }),
    low: z
      .string()
      .meta({
        description: 'Lowest price which occurred during the current bar',
        examples: ['0.0000081088287'],
      }),
    close: z
      .string()
      .meta({ description: 'Close price at the end of the bar', examples: ['0.0000081268066'] }),
  })
  .meta({ description: 'TimeSeriesCrossItem represents a single data point in the time series' })

export type TimeSeriesCrossItem = z.infer<typeof TimeSeriesCrossItemSchema>

export const TimeSeriesItemSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime at local exchange time referring to when the bar with specified interval was opened.',
      examples: ['2021-09-16 15:59:00'],
    }),
  open: z
    .string()
    .meta({ description: 'Price at the opening of current bar', examples: ['148.73500'] }),
  high: z
    .string()
    .meta({
      description: 'Highest price which occurred during the current bar.',
      examples: ['148.86000'],
    }),
  low: z
    .string()
    .meta({
      description: 'Lowest price which occurred during the current bar.',
      examples: ['148.73000'],
    }),
  close: z
    .string()
    .meta({ description: 'Close price at the end of the bar.', examples: ['148.85001'] }),
  volume: z
    .string()
    .meta({
      description: 'Trading volume which occurred during the current bar',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type TimeSeriesItem = z.infer<typeof TimeSeriesItemSchema>

export const GetTimeSeriesAd200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['AD - Chaikin A/D Line'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAd200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAd200ResponseMetaIndicatorSchema
>

export const TimeSeriesIndicatorMetaSchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description: 'The ticker symbol of an instrument for which data was requested.',
        examples: ['AAPL'],
      })
      .exactOptional(),
    interval: z
      .string()
      .meta({ description: 'The time gap between consecutive data points.', examples: ['1min'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency of a traded instrument.', examples: ['USD'] })
      .exactOptional(),
    exchange_timezone: z
      .string()
      .meta({
        description: 'The timezone of the exchange where the instrument is traded.',
        examples: ['America/New_York'],
      })
      .exactOptional(),
    exchange: z
      .string()
      .meta({
        description: 'The exchange name where the instrument is traded.',
        examples: ['NASDAQ'],
      })
      .exactOptional(),
    mic_code: z
      .string()
      .meta({
        description:
          'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
        examples: ['XNAS'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The asset class to which the instrument belongs.',
        examples: ['Common Stock'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Common metadata fields for time series indicator responses' })

export type TimeSeriesIndicatorMeta = z.infer<typeof TimeSeriesIndicatorMetaSchema>

export const GetTimeSeriesAd200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAd200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAd200ResponseMeta = z.infer<typeof GetTimeSeriesAd200ResponseMetaSchema>

export const GetTimeSeriesAd200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ad: z.string().meta({ description: 'AD value', examples: ['2262629.83773'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAd200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAd200ResponseValuesInnerSchema
>

export const GetTimeSeriesAd200ResponseSchema = z.object({
  meta: GetTimeSeriesAd200ResponseMetaSchema,
  values: z.array(GetTimeSeriesAd200ResponseValuesInnerSchema),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAd200Response = z.infer<typeof GetTimeSeriesAd200ResponseSchema>

export const GetTimeSeriesAdd200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ADD - Arithmetic Addition'],
      }),
    series_type_1: z
      .string()
      .meta({
        description: 'Price type used as the first part of technical indicator',
        examples: ['open'],
      }),
    series_type_2: z
      .string()
      .meta({
        description: 'Price type used as the second part of technical indicator',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAdd200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAdd200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdd200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAdd200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAdd200ResponseMeta = z.infer<typeof GetTimeSeriesAdd200ResponseMetaSchema>

export const GetTimeSeriesAdd200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  add: z.string().meta({ description: 'Add value', examples: ['402.10798'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAdd200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAdd200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdd200ResponseSchema = z.object({
  meta: GetTimeSeriesAdd200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesAdd200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAdd200Response = z.infer<typeof GetTimeSeriesAdd200ResponseSchema>

export const GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ADOSC - Chaikin A/D Oscillator'],
      }),
    fast_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods for fast moving average', examples: [12] }),
    slow_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods for slow moving average', examples: [26] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAdOsc200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdOsc200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAdOsc200ResponseMeta = z.infer<
  typeof GetTimeSeriesAdOsc200ResponseMetaSchema
>

export const GetTimeSeriesAdOsc200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  adosc: z.string().meta({ description: 'Adosc value', examples: ['-233315.15185'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAdOsc200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAdOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdOsc200ResponseSchema = z.object({
  meta: GetTimeSeriesAdOsc200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesAdOsc200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAdOsc200Response = z.infer<typeof GetTimeSeriesAdOsc200ResponseSchema>

export const GetTimeSeriesAdx200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ADX - Average Directional Index'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [14] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAdx200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAdx200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdx200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAdx200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAdx200ResponseMeta = z.infer<typeof GetTimeSeriesAdx200ResponseMetaSchema>

export const GetTimeSeriesAdx200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  adx: z.string().meta({ description: 'ADX value', examples: ['49.22897'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAdx200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAdx200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdx200ResponseSchema = z.object({
  meta: GetTimeSeriesAdx200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesAdx200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAdx200Response = z.infer<typeof GetTimeSeriesAdx200ResponseSchema>

export const GetTimeSeriesAdxr200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ADXR - Average Directional Movement Index Rating'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [14] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAdxr200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAdxr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAdxr200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAdxr200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAdxr200ResponseMeta = z.infer<
  typeof GetTimeSeriesAdxr200ResponseMetaSchema
>

export const GetTimeSeriesAdxr200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  adxr: z.string().meta({ description: 'Adxr value', examples: ['37.43665'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAdxr200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAdxr200ResponseValuesInnerSchema
>

export const GetTimeSeriesAdxr200ResponseSchema = z.object({
  meta: GetTimeSeriesAdxr200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesAdxr200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAdxr200Response = z.infer<typeof GetTimeSeriesAdxr200ResponseSchema>

export const GetAnalystRatingsLight200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({ description: 'Currency in which the instrument is traded', examples: ['USD'] }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where the instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      }),
    type: z.string().meta({ description: 'Type of the instrument', examples: ['Common Stock'] }),
  })
  .meta({ description: 'Meta information about the instrument' })

export type GetAnalystRatingsLight200ResponseMeta = z.infer<
  typeof GetAnalystRatingsLight200ResponseMetaSchema
>

export const GetAnalystRatingsLight200ResponseRatingsInnerSchema = z.object({
  date: z
    .string()
    .meta({ description: 'Date when the rating was released', examples: ['2022-08-19'] }),
  firm: z.string().meta({ description: 'Firm that issued the ranking', examples: ['Keybanc'] }),
  rating_change: z
    .string()
    .meta({
      description:
        'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates` or `Reiterates`',
      examples: ['Maintains'],
    })
    .exactOptional(),
  rating_current: z
    .string()
    .meta({ description: "Current firm's ranking of the instrument", examples: ['Overweight'] })
    .exactOptional(),
  rating_prior: z
    .string()
    .meta({ description: "Prior firm's ranking of the instrument", examples: ['Overweight'] })
    .exactOptional(),
})

export type GetAnalystRatingsLight200ResponseRatingsInner = z.infer<
  typeof GetAnalystRatingsLight200ResponseRatingsInnerSchema
>

export const GetAnalystRatingsLight200ResponseSchema = z.object({
  meta: GetAnalystRatingsLight200ResponseMetaSchema,
  ratings: z
    .array(GetAnalystRatingsLight200ResponseRatingsInnerSchema)
    .meta({ description: 'List of analyst ratings' })
    .exactOptional(),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetAnalystRatingsLight200Response = z.infer<
  typeof GetAnalystRatingsLight200ResponseSchema
>

export const GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema = z.object({
  date: z
    .string()
    .meta({ description: 'Date when the rating was released', examples: ['2022-08-19'] }),
  firm: z.string().meta({ description: 'Firm that issued the ranking', examples: ['Keybanc'] }),
  analyst_name: z
    .string()
    .meta({ description: 'Name of an analyst', examples: ['Brandon Nispel'] })
    .exactOptional(),
  rating_change: z
    .string()
    .meta({
      description:
        'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates`, `Reiterates`, `Assumes`, or `Reinstates`',
      examples: ['Maintains'],
    })
    .exactOptional(),
  rating_current: z
    .string()
    .meta({ description: "Current firm's ranking of the instrument", examples: ['Overweight'] })
    .exactOptional(),
  rating_prior: z
    .string()
    .meta({ description: "Prior firm's ranking of the instrument", examples: ['Overweight'] })
    .exactOptional(),
  time: z
    .string()
    .meta({ description: 'Time when the rating was released or updated', examples: ['08:29:48'] })
    .exactOptional(),
  action_price_target: z
    .string()
    .meta({ description: 'Action that firm took towards target price', examples: ['Raises'] })
    .exactOptional(),
  price_target_current: z
    .number()
    .meta({ description: "Current firm's price target for the instrument", examples: [185.14] })
    .exactOptional(),
  price_target_prior: z
    .number()
    .meta({ description: "Prior firm's price target for the instrument", examples: [177.01] })
    .exactOptional(),
})

export type GetAnalystRatingsUsEquities200ResponseRatingsInner = z.infer<
  typeof GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema
>

export const GetAnalystRatingsUsEquities200ResponseSchema = z.object({
  meta: GetAnalystRatingsLight200ResponseMetaSchema,
  ratings: z
    .array(GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema)
    .meta({ description: 'List of analyst ratings' })
    .exactOptional(),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetAnalystRatingsUsEquities200Response = z.infer<
  typeof GetAnalystRatingsUsEquities200ResponseSchema
>

export const GetApiUsage200ResponseSchema = z.object({
  timestamp: z
    .string()
    .meta({ description: 'Current timestamp in UTC timezone', examples: ['2025-05-07 11:10:12'] }),
  current_usage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of requests made in last minute', examples: [3] }),
  plan_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Your personal API limit (requests/minute) depending on the plan',
      examples: [8],
    }),
  daily_usage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'API credits used today, counted from midnight UTC. Returned only on the Basic plan; paid plans have no daily limit.',
      examples: [120],
    })
    .exactOptional(),
  plan_daily_limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Daily cap of API credits. Returned only on the Basic plan, where it is 800; paid plans have no daily limit.',
      examples: [800],
    })
    .exactOptional(),
  plan_category: z
    .string()
    .meta({ description: 'Plan category name', examples: ['basic'] })
    .exactOptional(),
})

export type GetApiUsage200Response = z.infer<typeof GetApiUsage200ResponseSchema>

export const GetTimeSeriesApo200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['APO - Absolute Price Oscillator'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    fast_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods for fast moving average', examples: [12] }),
    slow_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods for slow moving average', examples: [26] }),
    ma_type: z.string().meta({ description: 'Type of moving average used', examples: ['SMA'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesApo200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesApo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesApo200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesApo200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesApo200ResponseMeta = z.infer<typeof GetTimeSeriesApo200ResponseMetaSchema>

export const GetTimeSeriesApo200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  apo: z.string().meta({ description: 'APO value', examples: ['-0.54508'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesApo200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesApo200ResponseValuesInnerSchema
>

export const GetTimeSeriesApo200ResponseSchema = z.object({
  meta: GetTimeSeriesApo200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesApo200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesApo200Response = z.infer<typeof GetTimeSeriesApo200ResponseSchema>

export const GetTimeSeriesAroon200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['AROON - Aroon Indicator'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [14] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAroon200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAroon200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAroon200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAroon200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAroon200ResponseMeta = z.infer<
  typeof GetTimeSeriesAroon200ResponseMetaSchema
>

export const GetTimeSeriesAroon200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  aroon_down: z.string().meta({ description: 'Aroon down value', examples: ['92.85714'] }),
  aroon_up: z.string().meta({ description: 'Aroon up value', examples: ['0.0'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAroon200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAroon200ResponseValuesInnerSchema
>

export const GetTimeSeriesAroon200ResponseSchema = z.object({
  meta: GetTimeSeriesAroon200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesAroon200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAroon200Response = z.infer<typeof GetTimeSeriesAroon200ResponseSchema>

export const GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['AROONOSC - Aroon Oscillator'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [14] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAroonOsc200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAroonOsc200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAroonOsc200ResponseMeta = z.infer<
  typeof GetTimeSeriesAroonOsc200ResponseMetaSchema
>

export const GetTimeSeriesAroonOsc200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  aroonosc: z.string().meta({ description: 'Aroon oscillator value', examples: ['-92.85714'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAroonOsc200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAroonOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesAroonOsc200ResponseSchema = z.object({
  meta: GetTimeSeriesAroonOsc200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesAroonOsc200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAroonOsc200Response = z.infer<
  typeof GetTimeSeriesAroonOsc200ResponseSchema
>

export const GetTimeSeriesAtr200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ATR - Average True Range'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [14] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAtr200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAtr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAtr200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAtr200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAtr200ResponseMeta = z.infer<typeof GetTimeSeriesAtr200ResponseMetaSchema>

export const GetTimeSeriesAtr200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  atr: z.string().meta({ description: 'ATR value', examples: ['0.19828'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAtr200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAtr200ResponseValuesInnerSchema
>

export const GetTimeSeriesAtr200ResponseSchema = z.object({
  meta: GetTimeSeriesAtr200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesAtr200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAtr200Response = z.infer<typeof GetTimeSeriesAtr200ResponseSchema>

export const GetTimeSeriesAvg200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['AVG - Average'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAvg200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAvg200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAvg200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAvg200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAvg200ResponseMeta = z.infer<typeof GetTimeSeriesAvg200ResponseMetaSchema>

export const GetTimeSeriesAvg200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  avg: z.string().meta({ description: 'Avg value', examples: ['201.53871'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAvg200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAvg200ResponseValuesInnerSchema
>

export const GetTimeSeriesAvg200ResponseSchema = z.object({
  meta: GetTimeSeriesAvg200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesAvg200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAvg200Response = z.infer<typeof GetTimeSeriesAvg200ResponseSchema>

export const GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['AVGPRICE - Average Price'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesAvgPrice200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesAvgPrice200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesAvgPrice200ResponseMeta = z.infer<
  typeof GetTimeSeriesAvgPrice200ResponseMetaSchema
>

export const GetTimeSeriesAvgPrice200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  avgprice: z.string().meta({ description: 'Avgprice value', examples: ['201.02449'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesAvgPrice200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesAvgPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesAvgPrice200ResponseSchema = z.object({
  meta: GetTimeSeriesAvgPrice200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesAvgPrice200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesAvgPrice200Response = z.infer<
  typeof GetTimeSeriesAvgPrice200ResponseSchema
>

export const GetBalanceSheet200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the balance sheet according to the ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Exchange timezone', examples: ['America/New_York'] }),
    period: z
      .string()
      .meta({ description: 'Values can be annual or quarterly', examples: ['Quarterly'] }),
  })
  .meta({ description: 'Metadata about the balance sheet' })

export type GetBalanceSheet200ResponseMeta = z.infer<typeof GetBalanceSheet200ResponseMetaSchema>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema = z
  .object({
    cash: z
      .number()
      .meta({
        description: 'Cash includes currency, bank accounts, and undeposited checks',
        examples: [17305000000],
      })
      .exactOptional(),
    cash_equivalents: z
      .number()
      .meta({
        description:
          'Represents cash equivalents that have high credit quality and are highly liquid',
        examples: [17635000000],
      })
      .exactOptional(),
    cash_and_cash_equivalents: z
      .number()
      .meta({
        description:
          "Combined value of cash and cash equivalents when company doesn't report a breakdown",
        examples: [34940000000],
      })
      .exactOptional(),
    other_short_term_investments: z
      .number()
      .meta({ description: 'Represents other short term investments', examples: [27699000000] })
      .exactOptional(),
    accounts_receivable: z
      .number()
      .meta({
        description:
          'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
        examples: [26278000000],
      })
      .exactOptional(),
    other_receivables: z
      .number()
      .meta({ description: 'Represents other receivables', examples: [25228000000] })
      .exactOptional(),
    inventory: z
      .number()
      .meta({
        description:
          'Represents the goods available for sale and raw materials used to produce goods available for sale',
        examples: [6580000000],
      })
      .exactOptional(),
    prepaid_assets: z
      .number()
      .meta({
        description:
          'Represents expense that has already been paid for, but which has not yet been consumed',
        examples: [0],
      })
      .exactOptional(),
    restricted_cash: z
      .number()
      .meta({
        description:
          'Represents money that is held for a specific purpose and thus not available to the company for immediate or general business use',
        examples: [0],
      })
      .exactOptional(),
    assets_held_for_sale: z
      .number()
      .meta({ description: 'Represents assets which company plans to sell', examples: [0] })
      .exactOptional(),
    hedging_assets: z
      .number()
      .meta({ description: 'Represents money that is spent on hedging assets', examples: [0] })
      .exactOptional(),
    other_current_assets: z
      .number()
      .meta({ description: 'Represents other current assets', examples: [14111000000] })
      .exactOptional(),
    total_current_assets: z
      .number()
      .meta({ description: 'All current assets values in a total', examples: [134836000000] })
      .exactOptional(),
  })
  .meta({ description: 'Current assets section' })

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssets = z.infer<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema = z
  .object({
    properties: z
      .number()
      .meta({ description: 'Represents property owned', examples: [0] })
      .exactOptional(),
    land_and_improvements: z
      .number()
      .meta({ description: 'Represents land and improvements owned', examples: [20041000000] })
      .exactOptional(),
    machinery_furniture_equipment: z
      .number()
      .meta({
        description: 'Represents office equipment, furniture, and vehicles owned',
        examples: [78659000000],
      })
      .exactOptional(),
    construction_in_progress: z
      .number()
      .meta({
        description: 'Represents the cost of construction work, which is not yet completed',
        examples: [0],
      })
      .exactOptional(),
    leases: z
      .number()
      .meta({ description: 'Represents operating and financial leases', examples: [11023000000] })
      .exactOptional(),
    accumulated_depreciation: z
      .number()
      .meta({
        description: 'Represents the cumulative depreciation of an asset that has been recorded',
        examples: [-70283000000],
      })
      .exactOptional(),
    goodwill: z
      .number()
      .meta({
        description:
          'Represents the value of a brand name, solid customer base, good customer relations, good employee relations, and proprietary technology',
        examples: [0],
      })
      .exactOptional(),
    investment_properties: z
      .number()
      .meta({
        description:
          'Represents real estate property purchased with the intention of earning a return on the investment',
        examples: [0],
      })
      .exactOptional(),
    financial_assets: z
      .number()
      .meta({
        description:
          'Represents liquid asset that gets its value from a contractual right or ownership claim',
        examples: [0],
      })
      .exactOptional(),
    intangible_assets: z
      .number()
      .meta({
        description: 'Represents the patents, trademarks, and other intellectual properties',
        examples: [0],
      })
      .exactOptional(),
    investments_and_advances: z
      .number()
      .meta({
        description: 'Represents available for sale financial securities',
        examples: [127877000000],
      })
      .exactOptional(),
    other_non_current_assets: z
      .number()
      .meta({ description: 'Represents other long-term assets', examples: [48849000000] })
      .exactOptional(),
    total_non_current_assets: z
      .number()
      .meta({ description: 'All long-term assets values in total', examples: [216166000000] })
      .exactOptional(),
  })
  .meta({ description: 'Non-current assets section' })

export type GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssets = z.infer<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema = z
  .object({
    current_assets:
      GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema.exactOptional(),
    non_current_assets:
      GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema.exactOptional(),
    total_assets: z
      .number()
      .meta({
        description: 'The sum of total_current_assets + total_non_current_assets',
        examples: [351002000000],
      })
      .exactOptional(),
  })
  .meta({ description: 'Assets section of the balance sheet' })

export type GetBalanceSheet200ResponseBalanceSheetInnerAssets = z.infer<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema = z
  .object({
    accounts_payable: z
      .number()
      .meta({
        description:
          'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
        examples: [54763000000],
      })
      .exactOptional(),
    accrued_expenses: z
      .number()
      .meta({
        description:
          'Represents payments that a company is obligated to pay in the future for which goods and services have already been delivered',
        examples: [0],
      })
      .exactOptional(),
    short_term_debt: z
      .number()
      .meta({
        description: 'Represents current debt and capital lease obligations',
        examples: [15613000000],
      })
      .exactOptional(),
    deferred_revenue: z
      .number()
      .meta({
        description:
          'Represents advance payments a company receives for products or services that are to be delivered or performed in the future',
        examples: [7612000000],
      })
      .exactOptional(),
    tax_payable: z
      .number()
      .meta({
        description: 'Represents taxes due to the government within one year',
        examples: [0],
      })
      .exactOptional(),
    pensions: z
      .number()
      .meta({ description: 'Represents to pensions to be paid out', examples: [0] })
      .exactOptional(),
    other_current_liabilities: z
      .number()
      .meta({ description: 'Represents other current liabilities', examples: [47493000000] })
      .exactOptional(),
    total_current_liabilities: z
      .number()
      .meta({ description: 'Represents total current liabilities', examples: [125481000000] })
      .exactOptional(),
  })
  .meta({ description: 'Current liabilities section' })

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilities = z.infer<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema = z
  .object({
    long_term_provisions: z
      .number()
      .meta({
        description: 'Represents money set aside for employee benefits such as gratuity',
        examples: [0],
      })
      .exactOptional(),
    long_term_debt: z
      .number()
      .meta({
        description:
          'Represents amount of outstanding debt that has a maturity of 12 months or longer',
        examples: [109106000000],
      })
      .exactOptional(),
    provision_for_risks_and_charges: z
      .number()
      .meta({
        description: 'Represents funds set aside as assets to pay for anticipated future losses',
        examples: [24689000000],
      })
      .exactOptional(),
    deferred_liabilities: z
      .number()
      .meta({
        description:
          'Represents revenue producing activity for which revenue has not yet been recognized, and is not expected to be recognized in the next 12 months',
        examples: [0],
      })
      .exactOptional(),
    derivative_product_liabilities: z
      .number()
      .meta({
        description:
          'Represents the value of derivative financial instruments that a company has issued',
        examples: [0],
      })
      .exactOptional(),
    other_non_current_liabilities: z
      .number()
      .meta({ description: 'Represents other non-current liabilities', examples: [28636000000] })
      .exactOptional(),
    total_non_current_liabilities: z
      .number()
      .meta({ description: 'Represents total non-current liabilities', examples: [162431000000] })
      .exactOptional(),
  })
  .meta({ description: 'Non-current liabilities section' })

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilities = z.infer<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema = z
  .object({
    current_liabilities:
      GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema.exactOptional(),
    non_current_liabilities:
      GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema.exactOptional(),
    total_liabilities: z
      .number()
      .meta({
        description: 'The sum of total_current_liabilities + total_non_current_liabilities',
        examples: [287912000000],
      })
      .exactOptional(),
  })
  .meta({ description: 'Liabilities section of the balance sheet' })

export type GetBalanceSheet200ResponseBalanceSheetInnerLiabilities = z.infer<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema = z
  .object({
    common_stock: z
      .number()
      .meta({
        description:
          'Represents net worth of investors shares, which is equal to the total_assets - total_liabilities',
        examples: [57365000000],
      })
      .exactOptional(),
    retained_earnings: z
      .number()
      .meta({
        description: 'Refers to the profits earned minus dividends paid',
        examples: [5562000000],
      })
      .exactOptional(),
    other_shareholders_equity: z
      .number()
      .meta({
        description: 'Represents other not affecting retained earnings gains and looses',
        examples: [163000000],
      })
      .exactOptional(),
    total_shareholders_equity: z
      .number()
      .meta({
        description:
          "Represents the net worth of a company, which is the amount that would be returned to shareholders if a company's total assets were liquidated, and all of its debts were repaid",
        examples: [63090000000],
      })
      .exactOptional(),
    additional_paid_in_capital: z
      .number()
      .meta({
        description:
          'Represents the additional paid-in capital, which is the amount shareholders have invested in a company above the par value of its stock',
      })
      .exactOptional(),
    treasury_stock: z
      .number()
      .meta({
        description:
          'Represents the value of shares that have been repurchased by the company and are held in its treasury',
      })
      .exactOptional(),
    minority_interest: z
      .number()
      .meta({
        description:
          "Represents the portion of shareholders' equity that is attributable to minority shareholders in a subsidiary company",
      })
      .exactOptional(),
  })
  .meta({ description: "Shareholders' equity section of the balance sheet" })

export type GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquity = z.infer<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema
>

export const GetBalanceSheet200ResponseBalanceSheetInnerSchema = z.object({
  fiscal_date: z
    .string()
    .meta({ description: 'Date of fiscal period ending', examples: ['2021-09-30'] }),
  year: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Fiscal year', examples: [2022] })
    .exactOptional(),
  assets: GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema.exactOptional(),
  liabilities: GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema.exactOptional(),
  shareholders_equity:
    GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema.exactOptional(),
})

export type GetBalanceSheet200ResponseBalanceSheetInner = z.infer<
  typeof GetBalanceSheet200ResponseBalanceSheetInnerSchema
>

export const GetBalanceSheet200ResponseSchema = z.object({
  meta: GetBalanceSheet200ResponseMetaSchema,
  balance_sheet: z
    .array(GetBalanceSheet200ResponseBalanceSheetInnerSchema)
    .meta({ description: 'Array of balance sheet records' }),
})

export type GetBalanceSheet200Response = z.infer<typeof GetBalanceSheet200ResponseSchema>

export const GetBalanceSheetConsolidated200ResponseSchema = z.object({
  balance_sheet: z
    .array(BalanceSheetConsolidatedItemSchema)
    .meta({ description: 'Balance sheet data' }),
  status: z
    .string()
    .meta({ description: 'Response status', examples: ['ok'] })
    .exactOptional(),
})

export type GetBalanceSheetConsolidated200Response = z.infer<
  typeof GetBalanceSheetConsolidated200ResponseSchema
>

export const AdvancedRequestValueSchema = z.object({
  url: z
    .string()
    .meta({
      description: 'Requested url',
      examples: ['/time_series?symbol=AAPL&interval=1min&apikey=demo&outputsize=2'],
    })
    .exactOptional(),
})

export type AdvancedRequestValue = z.infer<typeof AdvancedRequestValueSchema>

export const Advanced200ResponseSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'HTTP status code', examples: [200] })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'Status of the request', examples: ['success'] })
    .exactOptional(),
  data: z
    .record(z.string(), z.object({}))
    .meta({
      description: 'Response data containing individual request results',
      examples: [
        {
          req_1: {
            response: {
              meta: {
                currency: 'USD',
                exchange: 'NASDAQ',
                exchange_timezone: 'America/New_York',
                interval: '1min',
                mic_code: 'XNGS',
                symbol: 'AAPL',
                type: 'Common Stock',
              },
              status: 'ok',
              values: [
                {
                  close: '248.6',
                  datetime: '2025-02-21 12:51:00',
                  high: '248.6',
                  low: '248.4',
                  open: '248.5',
                  volume: '22290',
                },
                {
                  close: '248.52',
                  datetime: '2025-02-21 12:50:00',
                  high: '248.59',
                  low: '248.43',
                  open: '248.52',
                  volume: '64085',
                },
              ],
            },
            status: 'success',
          },
          req_2: {
            response: { rate: 149.25999, symbol: 'USD/JPY', timestamp: 1740160260 },
            status: 'success',
          },
          req_3: {
            response: {
              amount: 18209.71933,
              rate: 149.25999,
              symbol: 'USD/JPY',
              timestamp: 1740160260,
            },
            status: 'success',
          },
        },
      ],
    })
    .exactOptional(),
})

export type Advanced200Response = z.infer<typeof Advanced200ResponseSchema>

export const GetTimeSeriesBBands200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['BBANDS - Bollinger Bands®'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [20] }),
    sd: z.number().meta({ description: 'Number of standard deviations', examples: [2] }),
    ma_type: z.string().meta({ description: 'Moving average type', examples: ['SMA'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesBBands200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesBBands200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBBands200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesBBands200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesBBands200ResponseMeta = z.infer<
  typeof GetTimeSeriesBBands200ResponseMetaSchema
>

export const GetTimeSeriesBBands200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  upper_band: z.string().meta({ description: 'Upper band value', examples: ['203.36511'] }),
  middle_band: z.string().meta({ description: 'Middle band value', examples: ['202.04999'] }),
  lower_band: z.string().meta({ description: 'Lower band value', examples: ['200.73486'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesBBands200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesBBands200ResponseValuesInnerSchema
>

export const GetTimeSeriesBBands200ResponseSchema = z.object({
  meta: GetTimeSeriesBBands200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesBBands200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesBBands200Response = z.infer<typeof GetTimeSeriesBBands200ResponseSchema>

export const GetTimeSeriesBeta200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['BETA - Beta'] }),
    series_type_1: z
      .string()
      .meta({
        description: 'Price type used as the first part of technical indicator',
        examples: ['open'],
      }),
    series_type_2: z
      .string()
      .meta({
        description: 'Price type used as the second part of technical indicator',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesBeta200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesBeta200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBeta200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesBeta200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesBeta200ResponseMeta = z.infer<
  typeof GetTimeSeriesBeta200ResponseMetaSchema
>

export const GetTimeSeriesBeta200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  beta: z.string().meta({ description: 'Beta value', examples: ['-0.05742'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesBeta200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesBeta200ResponseValuesInnerSchema
>

export const GetTimeSeriesBeta200ResponseSchema = z.object({
  meta: GetTimeSeriesBeta200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesBeta200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesBeta200Response = z.infer<typeof GetTimeSeriesBeta200ResponseSchema>

export const GetBonds200ResponseResultSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of matching instruments', examples: [6] }),
  list: z.array(BondResponseItemSchema).meta({ description: 'List of bonds' }),
})

export type GetBonds200ResponseResult = z.infer<typeof GetBonds200ResponseResultSchema>

export const GetBonds200ResponseSchema = z.object({
  result: GetBonds200ResponseResultSchema,
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetBonds200Response = z.infer<typeof GetBonds200ResponseSchema>

export const GetTimeSeriesBop200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['BOP - Balance of Power'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesBop200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesBop200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesBop200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesBop200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesBop200ResponseMeta = z.infer<typeof GetTimeSeriesBop200ResponseMetaSchema>

export const GetTimeSeriesBop200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  bop: z.string().meta({ description: 'Bop value', examples: ['0.27231'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesBop200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesBop200ResponseValuesInnerSchema
>

export const GetTimeSeriesBop200ResponseSchema = z.object({
  meta: GetTimeSeriesBop200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesBop200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesBop200Response = z.infer<typeof GetTimeSeriesBop200ResponseSchema>

export const GetCashFlow200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Symbol ticker of instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the cash flow data according to the ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Exchange timezone', examples: ['America/New_York'] }),
    period: z
      .string()
      .meta({
        description: 'Period of the cash flow data (Annual or Quarterly)',
        examples: ['Quarterly'],
      }),
  })
  .meta({ description: 'Meta information about the response' })

export type GetCashFlow200ResponseMeta = z.infer<typeof GetCashFlow200ResponseMetaSchema>

export const GetCashFlow200ResponseSchema = z.object({
  meta: GetCashFlow200ResponseMetaSchema,
  cash_flow: z.array(CashFlowStructSchema).meta({ description: 'Cash flow data' }),
})

export type GetCashFlow200Response = z.infer<typeof GetCashFlow200ResponseSchema>

export const GetCashFlowConsolidated200ResponseSchema = z.object({
  cash_flow: z.array(CashFlowDataSchema).meta({ description: 'Cash flow data' }),
  status: z
    .string()
    .meta({ description: 'Response status', examples: ['ok'] })
    .exactOptional(),
})

export type GetCashFlowConsolidated200Response = z.infer<
  typeof GetCashFlowConsolidated200ResponseSchema
>

export const GetTimeSeriesCci200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['CCI - Commodity Channel Index'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [20] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesCci200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesCci200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCci200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesCci200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesCci200ResponseMeta = z.infer<typeof GetTimeSeriesCci200ResponseMetaSchema>

export const GetTimeSeriesCci200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  cci: z.string().meta({ description: 'CCI value', examples: ['-122.30794'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesCci200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesCci200ResponseValuesInnerSchema
>

export const GetTimeSeriesCci200ResponseSchema = z.object({
  meta: GetTimeSeriesCci200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesCci200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesCci200Response = z.infer<typeof GetTimeSeriesCci200ResponseSchema>

export const GetTimeSeriesCeil200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['CEIL - CEIL'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesCeil200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesCeil200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCeil200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesCeil200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesCeil200ResponseMeta = z.infer<
  typeof GetTimeSeriesCeil200ResponseMetaSchema
>

export const GetTimeSeriesCeil200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ceil: z.string().meta({ description: 'Ceil value', examples: ['202.0'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesCeil200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesCeil200ResponseValuesInnerSchema
>

export const GetTimeSeriesCeil200ResponseSchema = z.object({
  meta: GetTimeSeriesCeil200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesCeil200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesCeil200Response = z.infer<typeof GetTimeSeriesCeil200ResponseSchema>

export const GetTimeSeriesCmo200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['CMO - Chande Momentum Oscillator'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesCmo200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesCmo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCmo200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesCmo200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesCmo200ResponseMeta = z.infer<typeof GetTimeSeriesCmo200ResponseMetaSchema>

export const GetTimeSeriesCmo200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  cmo: z.string().meta({ description: 'CMO value', examples: ['-71.24979'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesCmo200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesCmo200ResponseValuesInnerSchema
>

export const GetTimeSeriesCmo200ResponseSchema = z.object({
  meta: GetTimeSeriesCmo200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesCmo200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesCmo200Response = z.infer<typeof GetTimeSeriesCmo200ResponseSchema>

export const GetCommodities200ResponseSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Count', examples: [100] }),
  data: z.array(CommoditiesResponseItemSchema).meta({
    description: 'List of commodities',
    examples: [
      [
        {
          category: 'Energy Resource',
          description: 'Spot price per barrel of West Texas Intermediate crude oil.',
          name: 'Crude Oil WTI Spot',
          symbol: 'WTI/USD',
        },
        {
          category: 'Industrial Metal',
          description: 'Spot price per pound of copper.',
          name: 'Copper Spot',
          symbol: 'HG1',
        },
        {
          category: 'Precious Metal',
          description: 'Spot price per troy ounce of gold.',
          name: 'Gold Spot',
          symbol: 'XAU/USD',
        },
      ],
    ],
  }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetCommodities200Response = z.infer<typeof GetCommodities200ResponseSchema>

export const GetTimeSeriesCoppock200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['COPPOCK - Coppock Curve'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    wma_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods for weighted moving average', examples: [10] }),
    long_roc_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods for long term rate of change', examples: [14] }),
    short_roc_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods for short term rate of change', examples: [11] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesCoppock200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesCoppock200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCoppock200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesCoppock200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesCoppock200ResponseMeta = z.infer<
  typeof GetTimeSeriesCoppock200ResponseMetaSchema
>

export const GetTimeSeriesCoppock200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  coppock: z.string().meta({ description: 'Coppock value', examples: ['-1.37253'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesCoppock200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesCoppock200ResponseValuesInnerSchema
>

export const GetTimeSeriesCoppock200ResponseSchema = z.object({
  meta: GetTimeSeriesCoppock200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesCoppock200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesCoppock200Response = z.infer<typeof GetTimeSeriesCoppock200ResponseSchema>

export const GetTimeSeriesCorrel200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ["CORREL - Pearson's Correlation Coefficient"],
      }),
    series_type_1: z
      .string()
      .meta({
        description: 'Price type used as the first part of technical indicator',
        examples: ['open'],
      }),
    series_type_2: z
      .string()
      .meta({
        description: 'Price type used as the second part of technical indicator',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesCorrel200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesCorrel200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCorrel200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesCorrel200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesCorrel200ResponseMeta = z.infer<
  typeof GetTimeSeriesCorrel200ResponseMetaSchema
>

export const GetTimeSeriesCorrel200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  correl: z.string().meta({ description: 'Correl value', examples: ['0.93282'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesCorrel200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesCorrel200ResponseValuesInnerSchema
>

export const GetTimeSeriesCorrel200ResponseSchema = z.object({
  meta: GetTimeSeriesCorrel200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesCorrel200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesCorrel200Response = z.infer<typeof GetTimeSeriesCorrel200ResponseSchema>

export const GetCountries200ResponseSchema = z.object({
  data: z
    .array(CountryResponseItemSchema)
    .meta({ description: 'List of countries with their ISO codes, names, capital, and currency' }),
})

export type GetCountries200Response = z.infer<typeof GetCountries200ResponseSchema>

export const GetCrossListings200ResponseSchema = z.object({
  result: CrossListingsResultSchema.exactOptional(),
})

export type GetCrossListings200Response = z.infer<typeof GetCrossListings200ResponseSchema>

export const GetTimeSeriesCrsi200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['CRSI - ConnorsRSI'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    rsi_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of periods for RSI used to calculate price momentum',
        examples: [3],
      }),
    up_down_length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of periods for RSI used to calculate up/down trend',
        examples: [2],
      }),
    percent_rank_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods used to calculate PercentRank', examples: [100] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesCrsi200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesCrsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesCrsi200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesCrsi200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesCrsi200ResponseMeta = z.infer<
  typeof GetTimeSeriesCrsi200ResponseMetaSchema
>

export const GetTimeSeriesCrsi200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  crsi: z.string().meta({ description: 'crsi value', examples: ['74.76102'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesCrsi200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesCrsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesCrsi200ResponseSchema = z.object({
  meta: GetTimeSeriesCrsi200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesCrsi200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesCrsi200Response = z.infer<typeof GetTimeSeriesCrsi200ResponseSchema>

export const GetCryptocurrencies200ResponseSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Count', examples: [100] }),
  data: z.array(CryptocurrencyResponseItemSchema).meta({ description: 'List of cryptocurrencies' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetCryptocurrencies200Response = z.infer<typeof GetCryptocurrencies200ResponseSchema>

export const GetCryptocurrencyExchanges200ResponseSchema = z.object({
  data: z
    .array(CryptocurrencyExchangesResponseItemSchema)
    .meta({
      description: 'List of cryptocurrency exchanges',
      examples: [
        [{ name: 'Binance' }, { name: 'Coinbase Pro' }, { name: 'Kraken' }, { name: 'OKX' }],
      ],
    }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetCryptocurrencyExchanges200Response = z.infer<
  typeof GetCryptocurrencyExchanges200ResponseSchema
>

export const GetCurrencyConversion200ResponseSchema = z.object({
  symbol: z.string().meta({ description: 'Requested currency symbol', examples: ['USD/JPY'] }),
  rate: z
    .number()
    .meta({
      description: 'Real-time exchange rate for the corresponding symbol',
      examples: [105.12],
    }),
  amount: z
    .number()
    .meta({ description: 'Amount of converted currency', examples: [12824.64] })
    .exactOptional(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of the rate', examples: [1602714051] }),
})

export type GetCurrencyConversion200Response = z.infer<
  typeof GetCurrencyConversion200ResponseSchema
>

export const GetTimeSeriesDema200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['DEMA - Double Exponential Moving Average'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesDema200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesDema200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDema200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesDema200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesDema200ResponseMeta = z.infer<
  typeof GetTimeSeriesDema200ResponseMetaSchema
>

export const GetTimeSeriesDema200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  dema: z.string().meta({ description: 'Dema value', examples: ['200.93371'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesDema200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesDema200ResponseValuesInnerSchema
>

export const GetTimeSeriesDema200ResponseSchema = z.object({
  meta: GetTimeSeriesDema200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesDema200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesDema200Response = z.infer<typeof GetTimeSeriesDema200ResponseSchema>

export const GetDirectHolders200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker symbol of instrument', examples: ['7203'] }),
    name: z.string().meta({ description: 'Name of symbol', examples: ['Elm Co.'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the instrument according to the ISO 4217 standard',
        examples: ['SAR'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['Tadawul'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XSAU'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['Asia/Riyadh'] }),
  })
  .meta({ description: 'Meta information about the financial instrument' })

export type GetDirectHolders200ResponseMeta = z.infer<typeof GetDirectHolders200ResponseMetaSchema>

export const GetDirectHolders200ResponseSchema = z.object({
  meta: GetDirectHolders200ResponseMetaSchema,
  direct_holders: z
    .array(DirectHolderItemSchema)
    .meta({ description: 'List of direct holders for the financial instrument' }),
})

export type GetDirectHolders200Response = z.infer<typeof GetDirectHolders200ResponseSchema>

export const GetTimeSeriesDiv200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['DIV - Arithmetic Division'],
      }),
    series_type_1: z
      .string()
      .meta({
        description: 'Price type used as the first part of technical indicator',
        examples: ['open'],
      }),
    series_type_2: z
      .string()
      .meta({
        description: 'Price type used as the second part of technical indicator',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesDiv200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesDiv200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDiv200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesDiv200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesDiv200ResponseMeta = z.infer<typeof GetTimeSeriesDiv200ResponseMetaSchema>

export const GetTimeSeriesDiv200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  div: z.string().meta({ description: 'Div value', examples: ['1.00201'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesDiv200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesDiv200ResponseValuesInnerSchema
>

export const GetTimeSeriesDiv200ResponseSchema = z.object({
  meta: GetTimeSeriesDiv200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesDiv200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesDiv200Response = z.infer<typeof GetTimeSeriesDiv200ResponseSchema>

export const GetDividends200ResponseMetaSchema = z
  .object({
    symbol: z
      .string()
      .meta({ description: 'Ticker symbol of instrument', examples: ['AAPL'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of symbol', examples: ['Apple Inc'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Currency in which instrument is traded', examples: ['USD'] })
      .exactOptional(),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] })
      .exactOptional(),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      })
      .exactOptional(),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] })
      .exactOptional(),
  })
  .meta({ description: 'Json object with request general information' })

export type GetDividends200ResponseMeta = z.infer<typeof GetDividends200ResponseMetaSchema>

export const GetDividends200ResponseDividendsInnerSchema = z.object({
  ex_date: z.string().meta({ description: 'Stands for the ex date', examples: ['2021-08-06'] }),
  amount: z.number().meta({ description: 'Stands for the payment amount', examples: [0.22] }),
})

export type GetDividends200ResponseDividendsInner = z.infer<
  typeof GetDividends200ResponseDividendsInnerSchema
>

export const GetDividends200ResponseSchema = z.object({
  meta: GetDividends200ResponseMetaSchema,
  dividends: z
    .array(GetDividends200ResponseDividendsInnerSchema)
    .meta({ description: 'List of dividends' }),
})

export type GetDividends200Response = z.infer<typeof GetDividends200ResponseSchema>

export const GetTimeSeriesDpo200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['DPO - Detrended Price Oscillator'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [21] }),
    centered: z
      .boolean()
      .meta({
        description: 'Specifies if there should be a shift to match the current price',
        examples: [false],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesDpo200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesDpo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDpo200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesDpo200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesDpo200ResponseMeta = z.infer<typeof GetTimeSeriesDpo200ResponseMetaSchema>

export const GetTimeSeriesDpo200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-04-01'],
    }),
  dpo: z.string().meta({ description: 'DPO value', examples: ['-7.99619'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesDpo200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesDpo200ResponseValuesInnerSchema
>

export const GetTimeSeriesDpo200ResponseSchema = z.object({
  meta: GetTimeSeriesDpo200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesDpo200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesDpo200Response = z.infer<typeof GetTimeSeriesDpo200ResponseSchema>

export const GetTimeSeriesDx200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['DX - Directional Movement Index'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [14] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesDx200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesDx200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesDx200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesDx200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesDx200ResponseMeta = z.infer<typeof GetTimeSeriesDx200ResponseMetaSchema>

export const GetTimeSeriesDx200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  dx: z.string().meta({ description: 'dx value', examples: ['68.70803'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesDx200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesDx200ResponseValuesInnerSchema
>

export const GetTimeSeriesDx200ResponseSchema = z.object({
  meta: GetTimeSeriesDx200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesDx200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesDx200Response = z.infer<typeof GetTimeSeriesDx200ResponseSchema>

export const GetEarliestTimestamp200ResponseSchema = z.object({
  datetime: z
    .string()
    .meta({
      description: 'Earliest datetime, the format depends on interval',
      examples: ['1980-12-12'],
    }),
  unix_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Datetime converted to UNIX timestamp', examples: [345479400] }),
})

export type GetEarliestTimestamp200Response = z.infer<typeof GetEarliestTimestamp200ResponseSchema>

export const GetEarnings200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Symbol of the instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({ description: 'Currency in which the instrument is traded', examples: ['USD'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where the instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
  })
  .meta({ description: 'Metadata about the instrument' })

export type GetEarnings200ResponseMeta = z.infer<typeof GetEarnings200ResponseMetaSchema>

export const GetEarnings200ResponseSchema = z.object({
  meta: GetEarnings200ResponseMetaSchema,
  earnings: z.array(EarningsItemSchema).meta({ description: 'List of earnings data' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetEarnings200Response = z.infer<typeof GetEarnings200ResponseSchema>

export const GetEarningsCalendar200ResponseEarningsValueInnerSchema = z.object({
  symbol: z
    .string()
    .meta({ description: 'Instrument symbol (ticker)', examples: ['BR'] })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'Full name of instrument',
      examples: ['Broadridge Financial Solutions Inc'],
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description: 'Currency in which instrument is traded by ISO 4217 standard',
      examples: ['USD'],
    })
    .exactOptional(),
  exchange: z
    .string()
    .meta({ description: 'Exchange where instrument is traded', examples: ['NYSE'] })
    .exactOptional(),
  mic_code: z
    .string()
    .meta({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNYS'],
    })
    .exactOptional(),
  country: z
    .string()
    .meta({ description: 'Country where exchange is located', examples: ['United States'] })
    .exactOptional(),
  time: z
    .string()
    .meta({
      description:
        'Can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
      examples: ['Time Not Supplied'],
    })
    .exactOptional(),
  eps_estimate: z
    .number()
    .meta({ description: 'Analyst estimate of the future company earning', examples: [1.72] })
    .exactOptional(),
  eps_actual: z
    .number()
    .meta({ description: 'Actual value of reported earning', examples: [1.67] })
    .exactOptional(),
  difference: z
    .number()
    .meta({ description: 'Delta between `eps_actual` and `eps_estimate`', examples: [-0.05] })
    .exactOptional(),
  surprise_prc: z
    .number()
    .meta({
      description: 'Surprise in percentage of the `eps_actual` related to `eps_estimate`',
      examples: [-2.9],
    })
    .exactOptional(),
})

export type GetEarningsCalendar200ResponseEarningsValueInner = z.infer<
  typeof GetEarningsCalendar200ResponseEarningsValueInnerSchema
>

export const GetEarningsCalendar200ResponseSchema = z.object({
  earnings: z
    .record(z.string(), z.array(GetEarningsCalendar200ResponseEarningsValueInnerSchema))
    .meta({ description: 'Map of dates to earnings data' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetEarningsCalendar200Response = z.infer<typeof GetEarningsCalendar200ResponseSchema>

export const GetEarningsEstimate200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({ description: 'Currency in which the instrument is traded', examples: ['USD'] }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where the instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      }),
    type: z.string().meta({ description: 'Type of the instrument', examples: ['Common Stock'] }),
  })
  .meta({ description: 'Meta information about the symbol' })

export type GetEarningsEstimate200ResponseMeta = z.infer<
  typeof GetEarningsEstimate200ResponseMetaSchema
>

export const GetEarningsEstimate200ResponseEarningsEstimateInnerSchema = z.object({
  date: z.string().meta({ description: 'Date of the earnings estimate', examples: ['2022-09-30'] }),
  period: z
    .string()
    .meta({
      description:
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      examples: ['current_quarter'],
    }),
  number_of_analysts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of analysts that made the estimation', examples: [27] })
    .exactOptional(),
  avg_estimate: z
    .number()
    .meta({ description: 'Average estimation across analysts', examples: [1.26] })
    .exactOptional(),
  low_estimate: z
    .number()
    .meta({ description: 'Lowest estimation given by an analyst', examples: [1.13] })
    .exactOptional(),
  high_estimate: z
    .number()
    .meta({ description: 'Highest estimation given by an analyst', examples: [1.35] })
    .exactOptional(),
  year_ago_eps: z
    .number()
    .meta({
      description: "Average estimation of this period's earnings given a year ago",
      examples: [1.24],
    })
    .exactOptional(),
})

export type GetEarningsEstimate200ResponseEarningsEstimateInner = z.infer<
  typeof GetEarningsEstimate200ResponseEarningsEstimateInnerSchema
>

export const GetEarningsEstimate200ResponseSchema = z.object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  earnings_estimate: z
    .array(GetEarningsEstimate200ResponseEarningsEstimateInnerSchema)
    .meta({ description: 'List of earnings estimates' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetEarningsEstimate200Response = z.infer<typeof GetEarningsEstimate200ResponseSchema>

export const GetEdgarFilingsArchive200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker of the company', examples: ['AAPL'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange name where the company is listed', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market Identifier Code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      }),
    type: z.string().meta({ description: 'Issue type of the stock', examples: ['Common Stock'] }),
  })
  .meta({ description: 'Meta information about the company and listing' })

export type GetEdgarFilingsArchive200ResponseMeta = z.infer<
  typeof GetEdgarFilingsArchive200ResponseMetaSchema
>

export const GetEdgarFilingsArchive200ResponseSchema = z.object({
  meta: GetEdgarFilingsArchive200ResponseMetaSchema,
  values: z.array(EdgarFilingValueSchema).meta({ description: 'List of filings' }),
})

export type GetEdgarFilingsArchive200Response = z.infer<
  typeof GetEdgarFilingsArchive200ResponseSchema
>

export const GetTimeSeriesEma200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['EMA - Exponential Moving Average'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesEma200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesEma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesEma200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesEma200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesEma200ResponseMeta = z.infer<typeof GetTimeSeriesEma200ResponseMetaSchema>

export const GetTimeSeriesEma200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ema: z.string().meta({ description: 'EMA value', examples: ['201.38109'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesEma200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesEma200ResponseValuesInnerSchema
>

export const GetTimeSeriesEma200ResponseSchema = z.object({
  meta: GetTimeSeriesEma200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesEma200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesEma200Response = z.infer<typeof GetTimeSeriesEma200ResponseSchema>

export const GetEod200ResponseSchema = z.object({
  symbol: z.string().meta({ description: 'Symbol passed', examples: ['AAPL'] }),
  exchange: z
    .string()
    .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
  mic_code: z
    .string()
    .meta({
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({ description: 'Currency in which instrument is denominated', examples: ['USD'] })
    .exactOptional(),
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in defined timezone referring to when the bar with specified interval was opened',
      examples: ['2021-09-16'],
    }),
  close: z
    .string()
    .meta({ description: 'The most recent end of day close price', examples: ['148.79'] }),
})

export type GetEod200Response = z.infer<typeof GetEod200ResponseSchema>

export const GetEpsRevisions200ResponseEpsRevisionInnerSchema = z.object({
  date: z.string().meta({ description: 'Date of the EPS estimate', examples: ['2022-09-30'] }),
  period: z
    .string()
    .meta({
      description:
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      examples: ['current_quarter'],
    }),
  up_last_week: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of up revisions over the last 7 days', examples: [1] })
    .exactOptional(),
  up_last_month: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of up revisions over the last 30 days', examples: [5] })
    .exactOptional(),
  down_last_week: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of down revisions over the last 7 days', examples: [0] })
    .exactOptional(),
  down_last_month: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of down revisions over the last 30 days', examples: [0] })
    .exactOptional(),
})

export type GetEpsRevisions200ResponseEpsRevisionInner = z.infer<
  typeof GetEpsRevisions200ResponseEpsRevisionInnerSchema
>

export const GetEpsRevisions200ResponseSchema = z.object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  eps_revision: z
    .array(GetEpsRevisions200ResponseEpsRevisionInnerSchema)
    .meta({ description: 'EPS revision data' }),
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetEpsRevisions200Response = z.infer<typeof GetEpsRevisions200ResponseSchema>

export const GetEpsTrend200ResponseEpsTrendInnerSchema = z.object({
  date: z.string().meta({ description: 'Date of the estimation', examples: ['2022-09-30'] }),
  period: z
    .string()
    .meta({
      description:
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      examples: ['current_quarter'],
    }),
  current_estimate: z
    .number()
    .meta({ description: 'Actual EPS estimation for the period', examples: [1.26] })
    .exactOptional(),
  '7_days_ago': z
    .number()
    .meta({ description: 'EPS estimation value 7 days ago', examples: [1.26] })
    .exactOptional(),
  '30_days_ago': z
    .number()
    .meta({ description: 'EPS estimation value 30 days ago', examples: [1.31] })
    .exactOptional(),
  '60_days_ago': z
    .number()
    .meta({ description: 'EPS estimation value 60 days ago', examples: [1.32] })
    .exactOptional(),
  '90_days_ago': z
    .number()
    .meta({ description: 'EPS estimation value 90 days ago', examples: [1.33] })
    .exactOptional(),
})

export type GetEpsTrend200ResponseEpsTrendInner = z.infer<
  typeof GetEpsTrend200ResponseEpsTrendInnerSchema
>

export const GetEpsTrend200ResponseSchema = z.object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  eps_trend: z
    .array(GetEpsTrend200ResponseEpsTrendInnerSchema)
    .meta({ description: 'EPS trend data' }),
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetEpsTrend200Response = z.infer<typeof GetEpsTrend200ResponseSchema>

export const GetEtf200ResponseSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Count', examples: [100] }),
  data: z.array(EtfResponseItemSchema).meta({ description: 'List of ETFs' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetEtf200Response = z.infer<typeof GetEtf200ResponseSchema>

export const GetETFsFamily200ResponseSchema = z.object({
  result: z
    .record(z.string(), z.array(z.string()))
    .meta({
      description: 'List of fund families by country',
      examples: [
        {
          India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
          'United States': ['Aegon Asset Management UK PLC', 'Ampega Investment GmbH', 'Aviva SpA'],
        },
      ],
    }),
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetETFsFamily200Response = z.infer<typeof GetETFsFamily200ResponseSchema>

export const GetETFsList200ResponseResultSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of matching funds', examples: [1000] }),
  list: z.array(ETFsListResponseItemSchema).meta({ description: 'List of ETFs' }),
})

export type GetETFsList200ResponseResult = z.infer<typeof GetETFsList200ResponseResultSchema>

export const GetETFsList200ResponseSchema = z.object({
  result: GetETFsList200ResponseResultSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetETFsList200Response = z.infer<typeof GetETFsList200ResponseSchema>

export const GetETFsType200ResponseSchema = z.object({
  result: z
    .record(z.string(), z.array(z.string()))
    .meta({
      description: 'List of fund types by country',
      examples: [
        {
          Singapore: ['Property - Indirect Asia', 'Sector Equity Water'],
          'United States': ['Asia-Pacific ex-Japan Equity', 'EUR Flexible Allocation - Global'],
        },
      ],
    }),
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetETFsType200Response = z.infer<typeof GetETFsType200ResponseSchema>

export const GetETFsWorld200ResponseEtfSummarySchema = z
  .object({
    symbol: z
      .string()
      .meta({ description: 'All available fund types segmented by country', examples: ['IVV'] }),
    name: z.string().meta({ description: 'Fund name', examples: ['iShares Core S&P 500 ETF'] }),
    fund_family: z
      .string()
      .meta({ description: 'Investment company that manages the fund', examples: ['iShares'] })
      .exactOptional(),
    fund_type: z
      .string()
      .meta({ description: 'Type of the fund', examples: ['Large Blend'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Currency of fund price', examples: ['USD'] })
      .exactOptional(),
    share_class_inception_date: z
      .string()
      .meta({
        description:
          'The date from which the fund started operations and the returns are calculated',
        examples: ['2000-11-13'],
      })
      .exactOptional(),
    ytd_return: z
      .number()
      .meta({
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
        examples: [-0.0537],
      })
      .exactOptional(),
    expense_ratio_net: z
      .number()
      .meta({
        description:
          "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
        examples: [-0.004],
      })
      .exactOptional(),
    yield: z
      .number()
      .meta({
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
        examples: [0.0133],
      })
      .exactOptional(),
    nav: z
      .number()
      .meta({ description: 'Net Asset Value: fund value minus liabilities', examples: [413.24] })
      .exactOptional(),
    last_price: z
      .number()
      .meta({ description: 'Last price of the fund', examples: [413.24] })
      .exactOptional(),
    turnover_rate: z
      .number()
      .meta({
        description: 'Percentage rate at which ETF replaces its holdings on investment every year',
        examples: [0.04],
      })
      .exactOptional(),
    net_assets: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Total assets of a fund minus its total liabilities',
        examples: [753409982464],
      })
      .exactOptional(),
    overview: z
      .string()
      .meta({
        description: 'Description of the fund',
        examples: ["The investment seeks to track the performance of the Standard & Poor's 500..."],
      })
      .exactOptional(),
  })
  .meta({ description: 'A brief summary of a etf' })

export type GetETFsWorld200ResponseEtfSummary = z.infer<
  typeof GetETFsWorld200ResponseEtfSummarySchema
>

export const GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema = z.object({
  period: z
    .string()
    .meta({ description: 'Period of trailing returns', examples: ['ytd'] })
    .exactOptional(),
  share_class_return: z
    .number()
    .meta({ description: 'Fund returns (%) generated over a given period', examples: [-0.0751] })
    .exactOptional(),
  category_return: z
    .number()
    .meta({
      description: 'Same category average returns (%) generated over a given period',
      examples: [0.1484],
    })
    .exactOptional(),
})

export type GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInner = z.infer<
  typeof GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema
>

export const GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema = z.object({
  year: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Year of total returns', examples: [2021] })
    .exactOptional(),
  share_class_return: z
    .number()
    .meta({ description: 'Fund total returns (%) generated over a given year', examples: [0.2866] })
    .exactOptional(),
  category_return: z
    .number()
    .meta({
      description: 'Same category average total returns (%) generated over a given year',
      examples: [0],
    })
    .exactOptional(),
})

export type GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInner = z.infer<
  typeof GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema
>

export const GetETFsWorld200ResponseEtfPerformanceSchema = z
  .object({
    trailing_returns: z
      .array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema)
      .meta({
        description:
          'Performance returns of the fund and its category over various trailing time periods',
      })
      .exactOptional(),
    annual_total_returns: z
      .array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema)
      .meta({ description: 'Fund and category total returns (%) for each calendar year' })
      .exactOptional(),
  })
  .meta({ description: 'Detailed performance of a etf' })

export type GetETFsWorld200ResponseEtfPerformance = z.infer<
  typeof GetETFsWorld200ResponseEtfPerformanceSchema
>

export const GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema = z.object({
  period: z
    .string()
    .meta({ description: 'Period of a measure', examples: ['3_year'] })
    .exactOptional(),
  alpha: z
    .number()
    .meta({ description: 'Alpha score of a fund', examples: [-0.03] })
    .exactOptional(),
  alpha_category: z
    .number()
    .meta({ description: "Average alpha score of a fund's category", examples: [-0.02] })
    .exactOptional(),
  beta: z
    .number()
    .meta({ description: 'Beta score of a fund', examples: [1] })
    .exactOptional(),
  beta_category: z
    .number()
    .meta({ description: "Average beta score of a fund's category", examples: [0.01] })
    .exactOptional(),
  mean_annual_return: z
    .number()
    .meta({ description: 'Mean annual return of a fund', examples: [1.58] })
    .exactOptional(),
  mean_annual_return_category: z
    .number()
    .meta({ description: "Average mean annual return of a fund's category", examples: [0.01] })
    .exactOptional(),
  r_squared: z
    .number()
    .meta({ description: 'R-squared metric of a fund', examples: [100] })
    .exactOptional(),
  r_squared_category: z
    .number()
    .meta({ description: "Average r-squared metric of a fund's category", examples: [0.95] })
    .exactOptional(),
  std: z
    .number()
    .meta({ description: 'Standard deviation of a fund', examples: [18.52] })
    .exactOptional(),
  std_category: z
    .number()
    .meta({ description: "Average standard deviation of a fund's category", examples: [0.19] })
    .exactOptional(),
  sharpe_ratio: z
    .number()
    .meta({ description: 'Sharpe ratio of a fund', examples: [0.95] })
    .exactOptional(),
  sharpe_ratio_category: z
    .number()
    .meta({ description: "Average sharpe ratio of a fund's category", examples: [0.01] })
    .exactOptional(),
  treynor_ratio: z
    .number()
    .meta({ description: 'Treynor ratio of a fund', examples: [17.41] })
    .exactOptional(),
  treynor_ratio_category: z
    .number()
    .meta({ description: "Average treynor ratio of a fund's category", examples: [0.16] })
    .exactOptional(),
})

export type GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInner = z.infer<
  typeof GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema
>

export const GetETFsWorld200ResponseEtfRiskValuationMetricsSchema = z
  .object({
    price_to_earnings: z
      .number()
      .meta({ description: 'Fund price to earnings metric', examples: [26.46] })
      .exactOptional(),
    price_to_book: z
      .number()
      .meta({ description: 'Fund price to book metric', examples: [4.42] })
      .exactOptional(),
    price_to_sales: z
      .number()
      .meta({ description: 'Fund price to sales metric', examples: [2.96] })
      .exactOptional(),
    price_to_cashflow: z
      .number()
      .meta({ description: 'Fund price to cashflow metric', examples: [17.57] })
      .exactOptional(),
  })
  .meta({ description: 'Valuation ratios and metrics of the fund and its category' })

export type GetETFsWorld200ResponseEtfRiskValuationMetrics = z.infer<
  typeof GetETFsWorld200ResponseEtfRiskValuationMetricsSchema
>

export const GetETFsWorld200ResponseEtfRiskSchema = z
  .object({
    volatility_measures: z
      .array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema)
      .meta({
        description:
          'Risk and volatility statistics of the fund and its category over different periods',
      })
      .exactOptional(),
    valuation_metrics: GetETFsWorld200ResponseEtfRiskValuationMetricsSchema.exactOptional(),
  })
  .meta({ description: 'Risk metrics of a etf' })

export type GetETFsWorld200ResponseEtfRisk = z.infer<typeof GetETFsWorld200ResponseEtfRiskSchema>

export const GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema = z.object({
  sector: z
    .string()
    .meta({ description: 'Sector category of a fund exposure', examples: ['Technology'] })
    .exactOptional(),
  weight: z
    .number()
    .meta({ description: 'Weight of a fund exposure in a sector', examples: [0.2424] })
    .exactOptional(),
})

export type GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInner = z.infer<
  typeof GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema = z.object({
  country: z
    .string()
    .meta({ description: 'Country name', examples: ['United Kingdom'] })
    .exactOptional(),
  allocation: z
    .number()
    .meta({
      description: "Percentages of a fund's net assets distributed to securities of the country",
      examples: [0.9855],
    })
    .exactOptional(),
})

export type GetETFsWorld200ResponseEtfCompositionCountryAllocationInner = z.infer<
  typeof GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema = z
  .object({
    cash: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in cash',
        examples: [0.0004],
      })
      .exactOptional(),
    stocks: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in stocks',
        examples: [0.9996],
      })
      .exactOptional(),
    preferred_stocks: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in preferred stocks',
        examples: [0],
      })
      .exactOptional(),
    convertables: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in convertable securities',
        examples: [0],
      })
      .exactOptional(),
    bonds: z
      .number()
      .meta({ description: 'Percentage of overall portfolio composition in bond', examples: [0] })
      .exactOptional(),
    others: z
      .number()
      .meta({
        description: 'Percentage of overall portfolio composition in other forms of holding',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Asset allocation of a fund by different asset classes and their respective weights',
  })

export type GetETFsWorld200ResponseEtfCompositionAssetAllocation = z.infer<
  typeof GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema
>

export const GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema = z.object({
  symbol: z
    .string()
    .meta({ description: 'Symbol ticker of a holding instrument', examples: ['AAPL'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of a holding instrument', examples: ['Apple Inc'] })
    .exactOptional(),
  exchange: z
    .string()
    .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] })
    .exactOptional(),
  mic_code: z
    .string()
    .meta({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    })
    .exactOptional(),
  weight: z
    .number()
    .meta({
      description: 'Weight of a holding instrument in overall portfolio composition',
      examples: [0.0592],
    })
    .exactOptional(),
})

export type GetETFsWorld200ResponseEtfCompositionTopHoldingsInner = z.infer<
  typeof GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema = z
  .object({
    fund: z
      .number()
      .meta({ description: 'Average maturity of bond holding of a fund', examples: [6.65] })
      .exactOptional(),
    category: z
      .number()
      .meta({
        description: 'Average maturity of bond holding of funds in the same category',
        examples: [7.81],
      })
      .exactOptional(),
  })
  .meta({ description: 'Average credit rating of bond holding of a fund' })

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturity = z.infer<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema = z
  .object({
    fund: z
      .number()
      .meta({ description: 'Average duration of bond holding of a fund', examples: [5.72] })
      .exactOptional(),
    category: z
      .number()
      .meta({
        description: 'Average duration of bond holding of funds in the same category',
        examples: [5.64],
      })
      .exactOptional(),
  })
  .meta({ description: 'Average duration of bond holding of a fund' })

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDuration = z.infer<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema = z.object({
  grade: z
    .string()
    .meta({
      description: 'Rating of bond holding of a fund from AAA to below B',
      examples: ['AAA'],
    })
    .exactOptional(),
  weight: z
    .number()
    .meta({ description: 'Weight of bond holding in fund portfolio', examples: [0] })
    .exactOptional(),
})

export type GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInner = z.infer<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema
>

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema = z
  .object({
    average_maturity:
      GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema.exactOptional(),
    average_duration:
      GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema.exactOptional(),
    credit_quality: z
      .array(GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema)
      .meta({
        description:
          'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
      })
      .exactOptional(),
  })
  .meta({ description: 'Breakdown of the fund’s portfolio by bond holding characteristics' })

export type GetETFsWorld200ResponseEtfCompositionBondBreakdown = z.infer<
  typeof GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema
>

export const GetETFsWorld200ResponseEtfCompositionSchema = z
  .object({
    major_market_sectors: z
      .array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema)
      .meta({
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      })
      .exactOptional(),
    country_allocation: z
      .array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema)
      .meta({
        description: 'Breakdown of the fund’s portfolio by country and their respective weights',
      })
      .exactOptional(),
    asset_allocation: GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema.exactOptional(),
    top_holdings: z
      .array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema)
      .meta({
        description:
          'Top holdings of a fund with their respective weights in the overall portfolio composition',
      })
      .exactOptional(),
    bond_breakdown: GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema.exactOptional(),
  })
  .meta({ description: 'Composition of a etf' })

export type GetETFsWorld200ResponseEtfComposition = z.infer<
  typeof GetETFsWorld200ResponseEtfCompositionSchema
>

export const GetETFsWorld200ResponseEtfSchema = z
  .object({
    summary: GetETFsWorld200ResponseEtfSummarySchema.exactOptional(),
    performance: GetETFsWorld200ResponseEtfPerformanceSchema.exactOptional(),
    risk: GetETFsWorld200ResponseEtfRiskSchema.exactOptional(),
    composition: GetETFsWorld200ResponseEtfCompositionSchema.exactOptional(),
  })
  .meta({ description: 'Etf information' })

export type GetETFsWorld200ResponseEtf = z.infer<typeof GetETFsWorld200ResponseEtfSchema>

export const GetETFsWorld200ResponseSchema = z.object({
  etf: GetETFsWorld200ResponseEtfSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetETFsWorld200Response = z.infer<typeof GetETFsWorld200ResponseSchema>

export const GetETFsWorldComposition200ResponseEtfCompositionSchema = z
  .object({
    major_market_sectors: z
      .array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema)
      .meta({
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      })
      .exactOptional(),
    country_allocation: z
      .array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema)
      .meta({
        description: 'Breakdown of the fund’s portfolio by country and their respective weights',
      })
      .exactOptional(),
    asset_allocation: GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema.exactOptional(),
    top_holdings: z
      .array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema)
      .meta({
        description:
          'Top holdings of a fund with their respective weights in the overall portfolio composition',
      })
      .exactOptional(),
    bond_breakdown: GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema.exactOptional(),
  })
  .meta({ description: 'Composition of a etf' })

export type GetETFsWorldComposition200ResponseEtfComposition = z.infer<
  typeof GetETFsWorldComposition200ResponseEtfCompositionSchema
>

export const GetETFsWorldComposition200ResponseEtfSchema = z
  .object({ composition: GetETFsWorldComposition200ResponseEtfCompositionSchema.exactOptional() })
  .meta({ description: 'Etf information' })

export type GetETFsWorldComposition200ResponseEtf = z.infer<
  typeof GetETFsWorldComposition200ResponseEtfSchema
>

export const GetETFsWorldComposition200ResponseSchema = z.object({
  etf: GetETFsWorldComposition200ResponseEtfSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetETFsWorldComposition200Response = z.infer<
  typeof GetETFsWorldComposition200ResponseSchema
>

export const GetETFsWorldPerformance200ResponseEtfPerformanceSchema = z
  .object({
    trailing_returns: z
      .array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema)
      .meta({
        description:
          'Performance returns of the fund and its category over various trailing time periods',
      })
      .exactOptional(),
    annual_total_returns: z
      .array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema)
      .meta({ description: 'Fund and category total returns (%) for each calendar year' })
      .exactOptional(),
  })
  .meta({ description: 'Detailed performance of a etf' })

export type GetETFsWorldPerformance200ResponseEtfPerformance = z.infer<
  typeof GetETFsWorldPerformance200ResponseEtfPerformanceSchema
>

export const GetETFsWorldPerformance200ResponseEtfSchema = z
  .object({ performance: GetETFsWorldPerformance200ResponseEtfPerformanceSchema.exactOptional() })
  .meta({ description: 'Etf information' })

export type GetETFsWorldPerformance200ResponseEtf = z.infer<
  typeof GetETFsWorldPerformance200ResponseEtfSchema
>

export const GetETFsWorldPerformance200ResponseSchema = z.object({
  etf: GetETFsWorldPerformance200ResponseEtfSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetETFsWorldPerformance200Response = z.infer<
  typeof GetETFsWorldPerformance200ResponseSchema
>

export const GetETFsWorldRisk200ResponseEtfRiskSchema = z
  .object({
    volatility_measures: z
      .array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema)
      .meta({
        description:
          'Risk and volatility statistics of the fund and its category over different periods',
      })
      .exactOptional(),
    valuation_metrics: GetETFsWorld200ResponseEtfRiskValuationMetricsSchema.exactOptional(),
  })
  .meta({ description: 'Risk metrics of a etf' })

export type GetETFsWorldRisk200ResponseEtfRisk = z.infer<
  typeof GetETFsWorldRisk200ResponseEtfRiskSchema
>

export const GetETFsWorldRisk200ResponseEtfSchema = z
  .object({ risk: GetETFsWorldRisk200ResponseEtfRiskSchema.exactOptional() })
  .meta({ description: 'Etf information' })

export type GetETFsWorldRisk200ResponseEtf = z.infer<typeof GetETFsWorldRisk200ResponseEtfSchema>

export const GetETFsWorldRisk200ResponseSchema = z.object({
  etf: GetETFsWorldRisk200ResponseEtfSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetETFsWorldRisk200Response = z.infer<typeof GetETFsWorldRisk200ResponseSchema>

export const GetETFsWorldSummary200ResponseEtfSummarySchema = z
  .object({
    symbol: z
      .string()
      .meta({ description: 'All available fund types segmented by country', examples: ['IVV'] }),
    name: z.string().meta({ description: 'Fund name', examples: ['iShares Core S&P 500 ETF'] }),
    fund_family: z
      .string()
      .meta({ description: 'Investment company that manages the fund', examples: ['iShares'] })
      .exactOptional(),
    fund_type: z
      .string()
      .meta({ description: 'Type of the fund', examples: ['Large Blend'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Currency of fund price', examples: ['USD'] })
      .exactOptional(),
    share_class_inception_date: z
      .string()
      .meta({
        description:
          'The date from which the fund started operations and the returns are calculated',
        examples: ['2000-11-13'],
      })
      .exactOptional(),
    ytd_return: z
      .number()
      .meta({
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
        examples: [-0.0537],
      })
      .exactOptional(),
    expense_ratio_net: z
      .number()
      .meta({
        description:
          "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
        examples: [-0.004],
      })
      .exactOptional(),
    yield: z
      .number()
      .meta({
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
        examples: [0.0133],
      })
      .exactOptional(),
    nav: z
      .number()
      .meta({ description: 'Net Asset Value: fund value minus liabilities', examples: [413.24] })
      .exactOptional(),
    last_price: z
      .number()
      .meta({ description: 'Last price of the fund', examples: [413.24] })
      .exactOptional(),
    turnover_rate: z
      .number()
      .meta({
        description: 'Percentage rate at which ETF replaces its holdings on investment every year',
        examples: [0.04],
      })
      .exactOptional(),
    net_assets: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Total assets of a fund minus its total liabilities',
        examples: [753409982464],
      })
      .exactOptional(),
    overview: z
      .string()
      .meta({
        description: 'Description of the fund',
        examples: ["The investment seeks to track the performance of the Standard & Poor's 500..."],
      })
      .exactOptional(),
  })
  .meta({ description: 'A brief summary of a ETF' })

export type GetETFsWorldSummary200ResponseEtfSummary = z.infer<
  typeof GetETFsWorldSummary200ResponseEtfSummarySchema
>

export const GetETFsWorldSummary200ResponseEtfSchema = z
  .object({ summary: GetETFsWorldSummary200ResponseEtfSummarySchema.exactOptional() })
  .meta({ description: 'Etf information' })

export type GetETFsWorldSummary200ResponseEtf = z.infer<
  typeof GetETFsWorldSummary200ResponseEtfSchema
>

export const GetETFsWorldSummary200ResponseSchema = z.object({
  etf: GetETFsWorldSummary200ResponseEtfSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetETFsWorldSummary200Response = z.infer<typeof GetETFsWorldSummary200ResponseSchema>

export const GetExchangeRate200ResponseSchema = z.object({
  symbol: z.string().meta({ description: 'Requested currency symbol', examples: ['USD/JPY'] }),
  rate: z
    .number()
    .meta({
      description: 'Real-time exchange rate for the corresponding symbol',
      examples: [105.12],
    }),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of the rate', examples: [1602714051] }),
})

export type GetExchangeRate200Response = z.infer<typeof GetExchangeRate200ResponseSchema>

export const GetExchangeSchedule200ResponseSchema = z.object({
  data: z.array(ExchangeScheduleResponseItemSchema),
})

export type GetExchangeSchedule200Response = z.infer<typeof GetExchangeSchedule200ResponseSchema>

export const GetExchanges200ResponseSchema = z.object({
  data: z.array(ExchangesResponseItemSchema).meta({ description: 'List of exchanges' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetExchanges200Response = z.infer<typeof GetExchanges200ResponseSchema>

export const GetTimeSeriesExp200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['EXP - Exponential'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesExp200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesExp200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesExp200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesExp200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesExp200ResponseMeta = z.infer<typeof GetTimeSeriesExp200ResponseMetaSchema>

export const GetTimeSeriesExp200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  exp: z.string().meta({ description: 'Exp value', examples: ['2.0649375034375067e+87'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesExp200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesExp200ResponseValuesInnerSchema
>

export const GetTimeSeriesExp200ResponseSchema = z.object({
  meta: GetTimeSeriesExp200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesExp200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesExp200Response = z.infer<typeof GetTimeSeriesExp200ResponseSchema>

export const GetTimeSeriesFloor200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['FLOOR - FLOOR'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesFloor200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesFloor200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesFloor200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesFloor200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesFloor200ResponseMeta = z.infer<
  typeof GetTimeSeriesFloor200ResponseMetaSchema
>

export const GetTimeSeriesFloor200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  floor: z.string().meta({ description: 'Floor value', examples: ['201.0'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesFloor200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesFloor200ResponseValuesInnerSchema
>

export const GetTimeSeriesFloor200ResponseSchema = z.object({
  meta: GetTimeSeriesFloor200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesFloor200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesFloor200Response = z.infer<typeof GetTimeSeriesFloor200ResponseSchema>

export const GetForexPairs200ResponseSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Count', examples: [100] }),
  data: z.array(ForexResponseItemSchema).meta({ description: 'List of forex pairs' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetForexPairs200Response = z.infer<typeof GetForexPairs200ResponseSchema>

export const GetFundHolders200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of symbol', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the instrument according to the ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
  })
  .meta({ description: 'Meta information about the financial instrument' })

export type GetFundHolders200ResponseMeta = z.infer<typeof GetFundHolders200ResponseMetaSchema>

export const GetFundHolders200ResponseSchema = z.object({
  meta: GetFundHolders200ResponseMetaSchema,
  fund_holders: z
    .array(FundHolderItemSchema)
    .meta({ description: 'List of fund holders for the financial instrument' }),
})

export type GetFundHolders200Response = z.infer<typeof GetFundHolders200ResponseSchema>

export const GetFunds200ResponseResultSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of matching instruments', examples: [84799] }),
  list: z.array(FundResponseItemSchema).meta({ description: 'List of funds' }),
})

export type GetFunds200ResponseResult = z.infer<typeof GetFunds200ResponseResultSchema>

export const GetFunds200ResponseSchema = z.object({
  result: GetFunds200ResponseResultSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetFunds200Response = z.infer<typeof GetFunds200ResponseSchema>

export const GetGrowthEstimates200ResponseGrowthEstimatesSchema = z
  .object({
    current_quarter: z
      .number()
      .meta({
        description:
          'Estimated EPS growth for the current quarter vs a year ago, as a decimal (0.1 = 10%)',
        examples: [0.016],
      })
      .exactOptional(),
    next_quarter: z
      .number()
      .meta({
        description:
          'Estimated EPS growth for the next quarter vs a year ago, as a decimal (0.1 = 10%)',
        examples: [0.01],
      })
      .exactOptional(),
    current_year: z
      .number()
      .meta({
        description:
          'Estimated EPS growth for the current fiscal year vs a year ago, as a decimal (0.1 = 10%)',
        examples: [0.087],
      })
      .exactOptional(),
    next_year: z
      .number()
      .meta({
        description:
          'Estimated EPS growth for the next fiscal year vs a year ago, as a decimal (0.1 = 10%)',
        examples: [0.055999998],
      })
      .exactOptional(),
    next_5_years_pa: z
      .number()
      .meta({
        description:
          "Estimated annual EPS growth over the next 5 years, as a decimal (0.1 = 10%). Derived from consensus EPS estimates for the current and next fiscal year, converging to the company's historical 5-year growth; not a separate long-term analyst consensus. `null` if fewer than 3 analysts cover the company.",
        examples: [0.094799995],
      })
      .exactOptional(),
    past_5_years_pa: z
      .number()
      .meta({
        description: 'Annual EPS growth over the past 5 years, as a decimal (0.1 = 10%)',
        examples: [0.23867],
      })
      .exactOptional(),
  })
  .meta({ description: 'Growth estimates data' })

export type GetGrowthEstimates200ResponseGrowthEstimates = z.infer<
  typeof GetGrowthEstimates200ResponseGrowthEstimatesSchema
>

export const GetGrowthEstimates200ResponseSchema = z.object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  growth_estimates: GetGrowthEstimates200ResponseGrowthEstimatesSchema.exactOptional(),
  status: z.string().meta({ description: 'Status of the request', examples: ['ok'] }),
})

export type GetGrowthEstimates200Response = z.infer<typeof GetGrowthEstimates200ResponseSchema>

export const GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['HEIKINASHICANDLES - Heikin-Ashi Candles'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesHeikinashiCandles200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({
      indicator: GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesHeikinashiCandles200ResponseMeta = z.infer<
  typeof GetTimeSeriesHeikinashiCandles200ResponseMetaSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  heikinhighs: z.string().meta({ description: 'Heikin-Ashi highs value', examples: ['201.25599'] }),
  heikinopens: z.string().meta({ description: 'Heikin-Ashi opens value', examples: ['200.9825'] }),
  heikincloses: z
    .string()
    .meta({ description: 'Heikin-Ashi closes value', examples: ['201.02449'] }),
  heikinlows: z.string().meta({ description: 'Heikin-Ashi lows value', examples: ['200.85199'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesHeikinashiCandles200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema
>

export const GetTimeSeriesHeikinashiCandles200ResponseSchema = z.object({
  meta: GetTimeSeriesHeikinashiCandles200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesHeikinashiCandles200Response = z.infer<
  typeof GetTimeSeriesHeikinashiCandles200ResponseSchema
>

export const GetTimeSeriesHlc3200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['HLC3 - High, Low, Close Average Values'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesHlc3200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesHlc3200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHlc3200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesHlc3200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesHlc3200ResponseMeta = z.infer<
  typeof GetTimeSeriesHlc3200ResponseMetaSchema
>

export const GetTimeSeriesHlc3200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  hlc3: z.string().meta({ description: 'hlc3 value', examples: ['201.05266'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesHlc3200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesHlc3200ResponseValuesInnerSchema
>

export const GetTimeSeriesHlc3200ResponseSchema = z.object({
  meta: GetTimeSeriesHlc3200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesHlc3200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesHlc3200Response = z.infer<typeof GetTimeSeriesHlc3200ResponseSchema>

export const GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['HT_DCPERIOD - Hilbert Transform Dominant Cycle Period'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesHtDcPeriod200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesHtDcPeriod200ResponseMeta = z.infer<
  typeof GetTimeSeriesHtDcPeriod200ResponseMetaSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ht_dcperiod: z.string().meta({ description: 'ht_dcperiod value', examples: ['28.12565'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesHtDcPeriod200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtDcPeriod200ResponseSchema = z.object({
  meta: GetTimeSeriesHtDcPeriod200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesHtDcPeriod200Response = z.infer<
  typeof GetTimeSeriesHtDcPeriod200ResponseSchema
>

export const GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['HT_DCPHASE - Hilbert Transform Dominant Cycle Phase'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesHtDcPhase200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtDcPhase200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesHtDcPhase200ResponseMeta = z.infer<
  typeof GetTimeSeriesHtDcPhase200ResponseMetaSchema
>

export const GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ht_dcphase: z.string().meta({ description: 'HT_DCPHASE value', examples: ['-38.50975'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesHtDcPhase200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtDcPhase200ResponseSchema = z.object({
  meta: GetTimeSeriesHtDcPhase200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesHtDcPhase200Response = z.infer<
  typeof GetTimeSeriesHtDcPhase200ResponseSchema
>

export const GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['HT_PHASOR - Hilbert Transform Phasor Components'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesHtPhasor200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtPhasor200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesHtPhasor200ResponseMeta = z.infer<
  typeof GetTimeSeriesHtPhasor200ResponseMetaSchema
>

export const GetTimeSeriesHtPhasor200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  in_phase: z.string().meta({ description: 'In_phase value', examples: ['-0.56826'] }),
  quadrature: z.string().meta({ description: 'Quadrature value', examples: ['-0.43318'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesHtPhasor200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesHtPhasor200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtPhasor200ResponseSchema = z.object({
  meta: GetTimeSeriesHtPhasor200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesHtPhasor200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesHtPhasor200Response = z.infer<
  typeof GetTimeSeriesHtPhasor200ResponseSchema
>

export const GetTimeSeriesHtSine200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['HT_SINE - Hilbert Transform SineWave'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesHtSine200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesHtSine200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtSine200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesHtSine200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesHtSine200ResponseMeta = z.infer<
  typeof GetTimeSeriesHtSine200ResponseMetaSchema
>

export const GetTimeSeriesHtSine200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ht_sine: z.string().meta({ description: 'ht_sine value', examples: ['-0.62265'] }),
  ht_leadsine: z.string().meta({ description: 'ht_leadsine value', examples: ['0.11303'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesHtSine200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesHtSine200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtSine200ResponseSchema = z.object({
  meta: GetTimeSeriesHtSine200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesHtSine200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesHtSine200Response = z.infer<typeof GetTimeSeriesHtSine200ResponseSchema>

export const GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['HT_TRENDLINE - Hilbert Transform Instantaneous Trendline'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesHtTrendline200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtTrendline200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesHtTrendline200ResponseMeta = z.infer<
  typeof GetTimeSeriesHtTrendline200ResponseMetaSchema
>

export const GetTimeSeriesHtTrendline200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ht_trendline: z.string().meta({ description: 'HT_TRENDLINE value', examples: ['202.26597'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesHtTrendline200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesHtTrendline200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtTrendline200ResponseSchema = z.object({
  meta: GetTimeSeriesHtTrendline200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesHtTrendline200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesHtTrendline200Response = z.infer<
  typeof GetTimeSeriesHtTrendline200ResponseSchema
>

export const GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['HT_TRENDMODE - Hilbert Transform Trend vs Cycle Mode'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesHtTrendMode200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesHtTrendMode200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesHtTrendMode200ResponseMeta = z.infer<
  typeof GetTimeSeriesHtTrendMode200ResponseMetaSchema
>

export const GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ht_trendmode: z.string().meta({ description: 'ht_trendmode value', examples: ['0'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesHtTrendMode200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema
>

export const GetTimeSeriesHtTrendMode200ResponseSchema = z.object({
  meta: GetTimeSeriesHtTrendMode200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesHtTrendMode200Response = z.infer<
  typeof GetTimeSeriesHtTrendMode200ResponseSchema
>

export const GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ICHIMOKU - Ichimoku Kinkō Hyō'],
      }),
    conversion_line_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for generating the conversation line',
        examples: [9],
      }),
    base_line_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time period used for generating the base line', examples: [26] }),
    leading_span_b_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for generating the leading span B line',
        examples: [52],
      }),
    lagging_span_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for generating the lagging span line',
        examples: [26],
      }),
    include_ahead_span_period: z
      .boolean()
      .meta({ description: 'Indicates whether to include ahead span period', examples: [true] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesIchimoku200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesIchimoku200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesIchimoku200ResponseMeta = z.infer<
  typeof GetTimeSeriesIchimoku200ResponseMetaSchema
>

export const GetTimeSeriesIchimoku200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  tenkan_sen: z
    .string()
    .meta({ description: 'Tenkan-sen value', examples: ['200.33'] })
    .exactOptional(),
  kijun_sen: z
    .string()
    .meta({ description: 'Kijun-sen value', examples: ['201.42'] })
    .exactOptional(),
  senkou_span_a: z.string().meta({ description: 'Senkou span A value', examples: ['201.49'] }),
  senkou_span_b: z.string().meta({ description: 'Senkou span B value', examples: ['200.35501'] }),
  chikou_span: z
    .string()
    .meta({ description: 'Chikou span value', examples: ['199.95499'] })
    .exactOptional(),
})

export type GetTimeSeriesIchimoku200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesIchimoku200ResponseValuesInnerSchema
>

export const GetTimeSeriesIchimoku200ResponseSchema = z.object({
  meta: GetTimeSeriesIchimoku200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesIchimoku200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesIchimoku200Response = z.infer<
  typeof GetTimeSeriesIchimoku200ResponseSchema
>

export const GetIncomeStatement200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the instrument according to the ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where the instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Exchange timezone', examples: ['America/New_York'] }),
    period: z
      .string()
      .meta({
        description: 'Period of the income statement (Annual or Quarterly)',
        examples: ['Quarterly'],
      }),
  })
  .meta({ description: 'Meta information about the instrument' })

export type GetIncomeStatement200ResponseMeta = z.infer<
  typeof GetIncomeStatement200ResponseMetaSchema
>

export const GetIncomeStatement200ResponseSchema = z.object({
  meta: GetIncomeStatement200ResponseMetaSchema,
  income_statement: z
    .array(IncomeStatementBlockSchema)
    .meta({ description: 'Income statement data' })
    .exactOptional(),
})

export type GetIncomeStatement200Response = z.infer<typeof GetIncomeStatement200ResponseSchema>

export const GetIncomeStatementConsolidated200ResponseSchema = z.object({
  income_statement: z
    .array(IncomeStatementItemSchema)
    .meta({ description: 'Income statement data' })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'Response status', examples: ['ok'] })
    .exactOptional(),
})

export type GetIncomeStatementConsolidated200Response = z.infer<
  typeof GetIncomeStatementConsolidated200ResponseSchema
>

export const GetInsiderTransactions200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency of the instrument according to the ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
  })
  .meta({ description: 'Metadata about the instrument' })

export type GetInsiderTransactions200ResponseMeta = z.infer<
  typeof GetInsiderTransactions200ResponseMetaSchema
>

export const GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema = z.object({
  full_name: z
    .string()
    .meta({
      description:
        'Full name of an individual, including first name, middle name, last name, and suffix',
      examples: ['ADAMS KATHERINE L'],
    }),
  position: z
    .string()
    .meta({ description: 'Job position of insider', examples: ['General Counsel'] }),
  date_reported: z
    .string()
    .meta({ description: 'Date the transaction was reported', examples: ['2021-05-03'] }),
  is_direct: z
    .boolean()
    .meta({ description: '`true` if direct, `false` if indirect', examples: [true] })
    .exactOptional(),
  shares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'As per report the number of shares acquired or disposed of the transaction',
      examples: [17000],
    })
    .exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Represents the value of transaction, calculated as price multiplied by the volume',
      examples: [2257631],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Exact price or price range of the transaction if available',
      examples: ['Sale at price 132.57 - 133.93 per share.'],
    }),
})

export type GetInsiderTransactions200ResponseInsiderTransactionsInner = z.infer<
  typeof GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema
>

export const GetInsiderTransactions200ResponseSchema = z.object({
  meta: GetInsiderTransactions200ResponseMetaSchema,
  insider_transactions: z
    .array(GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema)
    .meta({ description: 'List of insider transactions' }),
})

export type GetInsiderTransactions200Response = z.infer<
  typeof GetInsiderTransactions200ResponseSchema
>

export const GetInstitutionalHolders200ResponseSchema = z.object({
  meta: GetFundHolders200ResponseMetaSchema,
  institutional_holders: z
    .array(InstitutionalHolderItemSchema)
    .meta({ description: 'List of institutional holders for the financial instrument' }),
})

export type GetInstitutionalHolders200Response = z.infer<
  typeof GetInstitutionalHolders200ResponseSchema
>

export const GetInstrumentType200ResponseSchema = z.object({
  result: z
    .array(z.string())
    .meta({
      description: 'List of instrument types available at Twelve Data API.',
      examples: [
        [
          'Agricultural Product',
          'American Depositary Receipt',
          'Bond',
          'Bond Fund',
          'Closed-end Fund',
          'Common Stock',
          'Depositary Receipt',
          'Digital Currency',
          'Energy Resource',
          'ETF',
          'Exchange-Traded Note',
          'Global Depositary Receipt',
          'Index',
          'Industrial Metal',
          'Limited Partnership',
          'Livestock',
          'Mutual Fund',
          'Physical Currency',
          'Precious Metal',
          'Preferred Stock',
          'REIT',
          'Right',
          'Structured Product',
          'Trust',
          'Unit',
          'Warrant',
        ],
      ],
    }),
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetInstrumentType200Response = z.infer<typeof GetInstrumentType200ResponseSchema>

export const GetIntervals200ResponseSchema = z.object({
  data: z
    .array(z.string())
    .meta({
      description: 'List of available intervals',
      examples: [
        [
          '1min',
          '5min',
          '15min',
          '30min',
          '45min',
          '1h',
          '2h',
          '4h',
          '8h',
          '1day',
          '1week',
          '1month',
        ],
      ],
    }),
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetIntervals200Response = z.infer<typeof GetIntervals200ResponseSchema>

export const GetIpoCalendar200ResponseValueInnerSchema = z.object({
  symbol: z.string().meta({ description: 'Ticker of the company', examples: ['DWACU'] }),
  name: z
    .string()
    .meta({ description: 'Name of the company', examples: ['Digital World Acquisition Corp.'] }),
  exchange: z
    .string()
    .meta({ description: 'Exchange name where the company is listed', examples: ['NASDAQ'] }),
  mic_code: z
    .string()
    .meta({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
  price_range_low: z
    .number()
    .meta({ description: 'The lower bound of stock price range if available', examples: [10] })
    .exactOptional(),
  price_range_high: z
    .number()
    .meta({ description: 'The upper bound of stock price range if available', examples: [10] })
    .exactOptional(),
  offer_price: z
    .number()
    .meta({ description: 'Initial offer price if available', examples: [0] })
    .exactOptional(),
  currency: z.string().meta({ description: 'Currency of the stock', examples: ['USD'] }),
  shares: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of shares, if available', examples: [0] })
    .exactOptional(),
})

export type GetIpoCalendar200ResponseValueInner = z.infer<
  typeof GetIpoCalendar200ResponseValueInnerSchema
>

export const GetTimeSeriesKama200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ["KAMA - Kaufman's Adaptive Moving Average"],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesKama200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesKama200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKama200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesKama200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesKama200ResponseMeta = z.infer<
  typeof GetTimeSeriesKama200ResponseMetaSchema
>

export const GetTimeSeriesKama200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  kama: z.string().meta({ description: 'Kama value', examples: ['201.06741'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesKama200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesKama200ResponseValuesInnerSchema
>

export const GetTimeSeriesKama200ResponseSchema = z.object({
  meta: GetTimeSeriesKama200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesKama200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesKama200Response = z.infer<typeof GetTimeSeriesKama200ResponseSchema>

export const GetTimeSeriesKeltner200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['KELTNER - Keltner Channels'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [20] }),
    atr_time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculating the Average True Range',
        examples: [10],
      }),
    multiplier: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: "The factor used to adjust the indicator's sensitivity",
        examples: [2],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    ma_type: z.string().meta({ description: 'The type of moving average used', examples: ['SMA'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesKeltner200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesKeltner200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKeltner200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesKeltner200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesKeltner200ResponseMeta = z.infer<
  typeof GetTimeSeriesKeltner200ResponseMetaSchema
>

export const GetTimeSeriesKeltner200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  upper_line: z.string().meta({ description: 'Upper line value', examples: ['202.25298'] }),
  middle_line: z.string().meta({ description: 'Middle line value', examples: ['201.80985'] }),
  lower_line: z.string().meta({ description: 'Lower line value', examples: ['201.36672'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesKeltner200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesKeltner200ResponseValuesInnerSchema
>

export const GetTimeSeriesKeltner200ResponseSchema = z.object({
  meta: GetTimeSeriesKeltner200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesKeltner200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesKeltner200Response = z.infer<typeof GetTimeSeriesKeltner200ResponseSchema>

export const GetKeyExecutives200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency code in which the instrument is denominated',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
  })
  .meta({ description: 'Meta information about the instrument' })

export type GetKeyExecutives200ResponseMeta = z.infer<typeof GetKeyExecutives200ResponseMetaSchema>

export const GetKeyExecutives200ResponseKeyExecutivesInnerSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'Full name of an executive, including first name, middle name, last name, and suffix',
      examples: ['Mr. Timothy D. Cook'],
    }),
  title: z.string().meta({ description: 'Refers to job title', examples: ['CEO & Director'] }),
  age: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Current age of an executive if available', examples: [59] })
    .exactOptional(),
  year_born: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Year of birth of an executive if available', examples: [1961] })
    .exactOptional(),
  pay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total salary of an executive if available', examples: [14769259] })
    .exactOptional(),
})

export type GetKeyExecutives200ResponseKeyExecutivesInner = z.infer<
  typeof GetKeyExecutives200ResponseKeyExecutivesInnerSchema
>

export const GetKeyExecutives200ResponseSchema = z.object({
  meta: GetKeyExecutives200ResponseMetaSchema,
  key_executives: z
    .array(GetKeyExecutives200ResponseKeyExecutivesInnerSchema)
    .meta({ description: 'List of key executives' })
    .exactOptional(),
})

export type GetKeyExecutives200Response = z.infer<typeof GetKeyExecutives200ResponseSchema>

export const GetTimeSeriesKst200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['KST - Know Sure Thing'],
      }),
    roc_period_1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period for the first Rate of Change calculation',
        examples: [10],
      }),
    roc_period_2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period for the second Rate of Change calculation',
        examples: [15],
      }),
    roc_period_3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period for the third Rate of Change calculation',
        examples: [20],
      }),
    roc_period_4: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period for the forth Rate of Change calculation',
        examples: [30],
      }),
    sma_period_1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time period for the first Simple Moving Average', examples: [10] }),
    sma_period_2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period for the second Simple Moving Average',
        examples: [10],
      }),
    sma_period_3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time period for the third Simple Moving Average', examples: [10] }),
    sma_period_4: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time period for the forth Simple Moving Average', examples: [15] }),
    signal_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time period used for generating the signal line', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesKst200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesKst200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesKst200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesKst200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesKst200ResponseMeta = z.infer<typeof GetTimeSeriesKst200ResponseMetaSchema>

export const GetTimeSeriesKst200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  kst: z.string().meta({ description: 'KST value', examples: ['-4.58644'] }),
  kst_signal: z.string().meta({ description: 'KST signal value', examples: ['-2.05236'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesKst200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesKst200ResponseValuesInnerSchema
>

export const GetTimeSeriesKst200ResponseSchema = z.object({
  meta: GetTimeSeriesKst200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesKst200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesKst200Response = z.infer<typeof GetTimeSeriesKst200ResponseSchema>

export const GetLastChanges200ResponsePaginationSchema = z
  .object({
    current_page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Current page number', examples: [1] }),
    per_page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Records per page', examples: [30] }),
  })
  .meta({ description: 'Pagination information' })

export type GetLastChanges200ResponsePagination = z.infer<
  typeof GetLastChanges200ResponsePaginationSchema
>

export const GetLastChanges200ResponseSchema = z.object({
  pagination: GetLastChanges200ResponsePaginationSchema,
  data: z
    .array(LastChangeResponseItemSchema)
    .meta({ description: 'Data contains the list of last changes' }),
})

export type GetLastChanges200Response = z.infer<typeof GetLastChanges200ResponseSchema>

export const GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['LINEARREG - Linear Regression'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesLinearReg200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearReg200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesLinearReg200ResponseMeta = z.infer<
  typeof GetTimeSeriesLinearReg200ResponseMetaSchema
>

export const GetTimeSeriesLinearReg200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  linearreg: z.string().meta({ description: 'linearreg value', examples: ['200.79327'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesLinearReg200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesLinearReg200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearReg200ResponseSchema = z.object({
  meta: GetTimeSeriesLinearReg200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesLinearReg200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesLinearReg200Response = z.infer<
  typeof GetTimeSeriesLinearReg200ResponseSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['LINEARREGANGLE - Linear Regression Angle'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesLinearRegAngle200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({
      indicator: GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesLinearRegAngle200ResponseMeta = z.infer<
  typeof GetTimeSeriesLinearRegAngle200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  linearregangle: z
    .string()
    .meta({ description: 'Linear regression angle value', examples: ['-8.79357'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesLinearRegAngle200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegAngle200ResponseSchema = z.object({
  meta: GetTimeSeriesLinearRegAngle200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesLinearRegAngle200Response = z.infer<
  typeof GetTimeSeriesLinearRegAngle200ResponseSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['LINEARREGINTERCEPT - Linear Regression Intercept'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesLinearRegIntercept200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({
      indicator: GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesLinearRegIntercept200ResponseMeta = z.infer<
  typeof GetTimeSeriesLinearRegIntercept200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  linearregintercept: z
    .string()
    .meta({ description: 'Linear Regression Intercept value', examples: ['202.03082'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesLinearRegIntercept200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegIntercept200ResponseSchema = z.object({
  meta: GetTimeSeriesLinearRegIntercept200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesLinearRegIntercept200Response = z.infer<
  typeof GetTimeSeriesLinearRegIntercept200ResponseSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['LINEARREGSLOPE - Linear Regression Slope'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesLinearRegSlope200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({
      indicator: GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesLinearRegSlope200ResponseMeta = z.infer<
  typeof GetTimeSeriesLinearRegSlope200ResponseMetaSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  linearregslope: z.string().meta({ description: 'linearregslope value', examples: ['-0.15469'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesLinearRegSlope200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema
>

export const GetTimeSeriesLinearRegSlope200ResponseSchema = z.object({
  meta: GetTimeSeriesLinearRegSlope200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesLinearRegSlope200Response = z.infer<
  typeof GetTimeSeriesLinearRegSlope200ResponseSchema
>

export const GetTimeSeriesLn200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['LN - Natural Logarithm to the base of constant e'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesLn200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesLn200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLn200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesLn200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesLn200ResponseMeta = z.infer<typeof GetTimeSeriesLn200ResponseMetaSchema>

export const GetTimeSeriesLn200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ln: z.string().meta({ description: 'Natural logarithm value', examples: ['5.30355'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesLn200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesLn200ResponseValuesInnerSchema
>

export const GetTimeSeriesLn200ResponseSchema = z.object({
  meta: GetTimeSeriesLn200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesLn200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesLn200Response = z.infer<typeof GetTimeSeriesLn200ResponseSchema>

export const GetTimeSeriesLog10200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['LOG10 - Logarithm to base 10'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesLog10200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesLog10200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesLog10200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesLog10200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesLog10200ResponseMeta = z.infer<
  typeof GetTimeSeriesLog10200ResponseMetaSchema
>

export const GetTimeSeriesLog10200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  log10: z.string().meta({ description: 'Log10 value', examples: ['2.3033'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesLog10200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesLog10200ResponseValuesInnerSchema
>

export const GetTimeSeriesLog10200ResponseSchema = z.object({
  meta: GetTimeSeriesLog10200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesLog10200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesLog10200Response = z.infer<typeof GetTimeSeriesLog10200ResponseSchema>

export const GetLogo200ResponseMetaSchema = z
  .object({
    symbol: z
      .string()
      .meta({ description: 'The ticker symbol of an instrument', examples: ['BTC/USD'] }),
    exchange: z
      .string()
      .meta({
        description: 'The exchange where the instrument is traded (for `crypto` only)',
        examples: ['Coinbase Pro'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Meta information about the instrument' })

export type GetLogo200ResponseMeta = z.infer<typeof GetLogo200ResponseMetaSchema>

export const GetLogo200ResponseSchema = z.object({
  meta: GetLogo200ResponseMetaSchema,
  url: z
    .string()
    .meta({
      description: 'Link to download the logo (for stocks only)',
      examples: ['https://api.twelvedata.com/logo/apple.com'],
    })
    .exactOptional(),
  logo_base: z
    .string()
    .meta({
      description: 'Link to download the base currency logo (for `forex` and `crypto` only)',
      examples: ['https://logo.twelvedata.com/crypto/btc.png'],
    })
    .exactOptional(),
  logo_quote: z
    .string()
    .meta({
      description: 'Link to download the quote currency logo (for `forex` and `crypto` only)',
      examples: ['https://logo.twelvedata.com/crypto/usd.png'],
    })
    .exactOptional(),
})

export type GetLogo200Response = z.infer<typeof GetLogo200ResponseSchema>

export const GetTimeSeriesMa200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['MA - Moving Average'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
    ma_type: z.string().meta({ description: 'The type of moving average used', examples: ['SMA'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMa200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMa200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMa200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMa200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMa200ResponseMeta = z.infer<typeof GetTimeSeriesMa200ResponseMetaSchema>

export const GetTimeSeriesMa200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ma: z.string().meta({ description: 'MA value', examples: ['201.41205'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMa200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMa200ResponseValuesInnerSchema
>

export const GetTimeSeriesMa200ResponseSchema = z.object({
  meta: GetTimeSeriesMa200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMa200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMa200Response = z.infer<typeof GetTimeSeriesMa200ResponseSchema>

export const GetTimeSeriesMacd200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MACD - Moving Average Convergence Divergence'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    fast_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Fast period value', examples: [12] }),
    slow_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Slow period value', examples: [26] }),
    signal_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Signal period value', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMacd200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMacd200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacd200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMacd200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMacd200ResponseMeta = z.infer<
  typeof GetTimeSeriesMacd200ResponseMetaSchema
>

export const GetTimeSeriesMacd200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  macd: z.string().meta({ description: 'MACD value', examples: ['-0.3998'] }),
  macd_signal: z.string().meta({ description: 'MACD signal line value', examples: ['-0.25279'] }),
  macd_hist: z.string().meta({ description: 'MACD histogram value', examples: ['-0.147'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMacd200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMacd200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacd200ResponseSchema = z.object({
  meta: GetTimeSeriesMacd200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMacd200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMacd200Response = z.infer<typeof GetTimeSeriesMacd200ResponseSchema>

export const GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MACD_SLOPE - Moving Average Convergence Divergence Regression Slope'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    fast_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The shorter time period for calculation', examples: [12] }),
    slow_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The longer time period for calculation', examples: [26] }),
    signal_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time period used for generating the signal line', examples: [9] }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMacdSlope200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacdSlope200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMacdSlope200ResponseMeta = z.infer<
  typeof GetTimeSeriesMacdSlope200ResponseMetaSchema
>

export const GetTimeSeriesMacdSlope200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  macd_slope: z.string().meta({ description: 'MACD slope value', examples: ['0.13358'] }),
  macd_signal_slope: z
    .string()
    .meta({ description: 'MACD signal slope value', examples: ['0.05345'] }),
  macd_hist_slope: z
    .string()
    .meta({ description: 'MACD histogram slope value', examples: ['0.08013'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMacdSlope200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMacdSlope200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacdSlope200ResponseSchema = z.object({
  meta: GetTimeSeriesMacdSlope200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMacdSlope200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMacdSlope200Response = z.infer<
  typeof GetTimeSeriesMacdSlope200ResponseSchema
>

export const GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MACDEXT - Moving Average Convergence Divergence Extended'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    fast_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The shorter time period for calculation', examples: [12] }),
    fast_ma_type: z
      .string()
      .meta({
        description: 'The type of fast moving average used in the calculation',
        examples: ['SMA'],
      }),
    slow_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The longer time period for calculation', examples: [26] }),
    slow_ma_type: z
      .string()
      .meta({
        description: 'The type of slow moving average used in the calculation',
        examples: ['SMA'],
      }),
    signal_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time period used for generating the signal line', examples: [9] }),
    signal_ma_type: z
      .string()
      .meta({
        description: 'The type of moving average used for generating the signal line',
        examples: ['SMA'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMacdExt200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMacdExt200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMacdExt200ResponseMeta = z.infer<
  typeof GetTimeSeriesMacdExt200ResponseMetaSchema
>

export const GetTimeSeriesMacdExt200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  macd: z.string().meta({ description: 'MACD value', examples: ['-0.54508'] }),
  macd_signal: z.string().meta({ description: 'MACD signal line value', examples: ['-0.25615'] }),
  macd_hist: z.string().meta({ description: 'MACD histogram value', examples: ['-0.28894'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMacdExt200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMacdExt200ResponseValuesInnerSchema
>

export const GetTimeSeriesMacdExt200ResponseSchema = z.object({
  meta: GetTimeSeriesMacdExt200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMacdExt200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMacdExt200Response = z.infer<typeof GetTimeSeriesMacdExt200ResponseSchema>

export const GetTimeSeriesMama200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MAMA - MESA Adaptive Moving Average'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    fast_limit: z
      .number()
      .meta({ description: 'The limit for the fast moving average', examples: [0.5] }),
    slow_limit: z
      .number()
      .meta({ description: 'The limit for the slow moving average', examples: [0.05] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMama200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMama200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMama200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMama200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMama200ResponseMeta = z.infer<
  typeof GetTimeSeriesMama200ResponseMetaSchema
>

export const GetTimeSeriesMama200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  mama: z.string().meta({ description: 'MAMA value', examples: ['201.38887'] }),
  fama: z.string().meta({ description: 'FAMA value', examples: ['202.05517'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMama200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMama200ResponseValuesInnerSchema
>

export const GetTimeSeriesMama200ResponseSchema = z.object({
  meta: GetTimeSeriesMama200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMama200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMama200Response = z.infer<typeof GetTimeSeriesMama200ResponseSchema>

export const GetMarketCap200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker of the company', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({
        description: 'Currency in which instrument is traded by ISO 4217 standard',
        examples: ['USD'],
      }),
    exchange: z
      .string()
      .meta({ description: 'Exchange name where the company is listed', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market Identifier Code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Exchange timezone', examples: ['America/New_York'] }),
  })
  .meta({ description: 'Meta information about the company' })

export type GetMarketCap200ResponseMeta = z.infer<typeof GetMarketCap200ResponseMetaSchema>

export const GetMarketCap200ResponseMarketCapInnerSchema = z.object({
  date: z.string().meta({ description: 'Market capitalization date', examples: ['2025-07-14'] }),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Market capitalization value', examples: [3115906555944] }),
})

export type GetMarketCap200ResponseMarketCapInner = z.infer<
  typeof GetMarketCap200ResponseMarketCapInnerSchema
>

export const GetMarketCap200ResponseSchema = z.object({
  meta: GetMarketCap200ResponseMetaSchema,
  market_cap: z.array(GetMarketCap200ResponseMarketCapInnerSchema).meta({
    description: 'Market capitalization values',
    examples: [
      [
        { date: '2025-07-14', value: 3115906555944 },
        { date: '2025-07-11', value: 3153843487457 },
        { date: '2025-07-10', value: 3172513237217 },
      ],
    ],
  }),
})

export type GetMarketCap200Response = z.infer<typeof GetMarketCap200ResponseSchema>

export const GetTimeSeriesMax200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MAX - Highest value over period'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMax200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMax200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMax200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMax200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMax200ResponseMeta = z.infer<typeof GetTimeSeriesMax200ResponseMetaSchema>

export const GetTimeSeriesMax200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  max: z.string().meta({ description: 'Max value', examples: ['202.05'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMax200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMax200ResponseValuesInnerSchema
>

export const GetTimeSeriesMax200ResponseSchema = z.object({
  meta: GetTimeSeriesMax200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMax200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMax200Response = z.infer<typeof GetTimeSeriesMax200ResponseSchema>

export const GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MAXINDEX - Index of highest value over period'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMaxIndex200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMaxIndex200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMaxIndex200ResponseMeta = z.infer<
  typeof GetTimeSeriesMaxIndex200ResponseMetaSchema
>

export const GetTimeSeriesMaxIndex200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  maxidx: z.string().meta({ description: 'maxidx value', examples: ['491'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMaxIndex200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMaxIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMaxIndex200ResponseSchema = z.object({
  meta: GetTimeSeriesMaxIndex200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMaxIndex200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMaxIndex200Response = z.infer<
  typeof GetTimeSeriesMaxIndex200ResponseSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MCGINLEY_DYNAMIC - McGinley Dynamic'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [14] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({
      indicator: GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMcGinleyDynamic200ResponseMeta = z.infer<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  mcginley_dynamic: z
    .string()
    .meta({ description: 'McGinley Dynamic value', examples: ['201.93983'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMcGinleyDynamic200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema
>

export const GetTimeSeriesMcGinleyDynamic200ResponseSchema = z.object({
  meta: GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMcGinleyDynamic200Response = z.infer<
  typeof GetTimeSeriesMcGinleyDynamic200ResponseSchema
>

export const GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MEDPRICE - Median Price'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMedPrice200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMedPrice200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMedPrice200ResponseMeta = z.infer<
  typeof GetTimeSeriesMedPrice200ResponseMetaSchema
>

export const GetTimeSeriesMedPrice200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  medprice: z.string().meta({ description: 'Medprice value', examples: ['201.05399'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMedPrice200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMedPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesMedPrice200ResponseSchema = z.object({
  meta: GetTimeSeriesMedPrice200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMedPrice200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMedPrice200Response = z.infer<
  typeof GetTimeSeriesMedPrice200ResponseSchema
>

export const GetTimeSeriesMfi200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MFI - Money Flow Index'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [14] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMfi200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMfi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMfi200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMfi200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMfi200ResponseMeta = z.infer<typeof GetTimeSeriesMfi200ResponseMetaSchema>

export const GetTimeSeriesMfi200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  mfi: z.string().meta({ description: 'MFI value', examples: ['22.68525'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMfi200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMfi200ResponseValuesInnerSchema
>

export const GetTimeSeriesMfi200ResponseSchema = z.object({
  meta: GetTimeSeriesMfi200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMfi200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMfi200Response = z.infer<typeof GetTimeSeriesMfi200ResponseSchema>

export const GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MIDPOINT - MidPoint over period'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMidPoint200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMidPoint200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMidPoint200ResponseMeta = z.infer<
  typeof GetTimeSeriesMidPoint200ResponseMetaSchema
>

export const GetTimeSeriesMidPoint200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  midpoint: z.string().meta({ description: 'Midpoint value', examples: ['201.4925'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMidPoint200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMidPoint200ResponseValuesInnerSchema
>

export const GetTimeSeriesMidPoint200ResponseSchema = z.object({
  meta: GetTimeSeriesMidPoint200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMidPoint200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMidPoint200Response = z.infer<
  typeof GetTimeSeriesMidPoint200ResponseSchema
>

export const GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MIDPRICE - Midpoint Price over period'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMidPrice200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMidPrice200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMidPrice200ResponseMeta = z.infer<
  typeof GetTimeSeriesMidPrice200ResponseMetaSchema
>

export const GetTimeSeriesMidPrice200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  midprice: z.string().meta({ description: 'Midprice value', examples: ['201.535'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMidPrice200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMidPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesMidPrice200ResponseSchema = z.object({
  meta: GetTimeSeriesMidPrice200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMidPrice200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMidPrice200Response = z.infer<
  typeof GetTimeSeriesMidPrice200ResponseSchema
>

export const GetTimeSeriesMin200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MIN - Lowest value over period'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMin200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMin200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMin200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMin200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMin200ResponseMeta = z.infer<typeof GetTimeSeriesMin200ResponseMetaSchema>

export const GetTimeSeriesMin200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  min: z.string().meta({ description: 'Min value', examples: ['200.935'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMin200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMin200ResponseValuesInnerSchema
>

export const GetTimeSeriesMin200ResponseSchema = z.object({
  meta: GetTimeSeriesMin200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMin200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMin200Response = z.infer<typeof GetTimeSeriesMin200ResponseSchema>

export const GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MININDEX - Index of lowest value over period'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMinIndex200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinIndex200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMinIndex200ResponseMeta = z.infer<
  typeof GetTimeSeriesMinIndex200ResponseMetaSchema
>

export const GetTimeSeriesMinIndex200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  minidx: z.string().meta({ description: 'Index of lowest value over period', examples: ['498'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMinIndex200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMinIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinIndex200ResponseSchema = z.object({
  meta: GetTimeSeriesMinIndex200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMinIndex200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMinIndex200Response = z.infer<
  typeof GetTimeSeriesMinIndex200ResponseSchema
>

export const GetTimeSeriesMinMax200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MINMAX - Lowest and highest values over period'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMinMax200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMinMax200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinMax200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMinMax200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMinMax200ResponseMeta = z.infer<
  typeof GetTimeSeriesMinMax200ResponseMetaSchema
>

export const GetTimeSeriesMinMax200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  min: z.string().meta({ description: 'Min value', examples: ['200.935'] }),
  max: z.string().meta({ description: 'Max value', examples: ['202.05'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMinMax200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMinMax200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinMax200ResponseSchema = z.object({
  meta: GetTimeSeriesMinMax200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMinMax200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMinMax200Response = z.infer<typeof GetTimeSeriesMinMax200ResponseSchema>

export const GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MINMAXINDEX - Indexes of lowest and highest values over period'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMinMaxIndex200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMinMaxIndex200ResponseMeta = z.infer<
  typeof GetTimeSeriesMinMaxIndex200ResponseMetaSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  minidx: z
    .string()
    .meta({
      description: 'Index of the lowest value over the specified period',
      examples: ['498'],
    }),
  maxidx: z
    .string()
    .meta({
      description: 'Index of the highest value over the specified period',
      examples: ['491'],
    }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMinMaxIndex200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinMaxIndex200ResponseSchema = z.object({
  meta: GetTimeSeriesMinMaxIndex200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMinMaxIndex200Response = z.infer<
  typeof GetTimeSeriesMinMaxIndex200ResponseSchema
>

export const GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MINUS_DI - Minus Directional Indicator'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMinusDI200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinusDI200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMinusDI200ResponseMeta = z.infer<
  typeof GetTimeSeriesMinusDI200ResponseMetaSchema
>

export const GetTimeSeriesMinusDI200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  minus_di: z.string().meta({ description: 'Minus_di value', examples: ['46.60579'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMinusDI200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMinusDI200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinusDI200ResponseSchema = z.object({
  meta: GetTimeSeriesMinusDI200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMinusDI200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMinusDI200Response = z.infer<typeof GetTimeSeriesMinusDI200ResponseSchema>

export const GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MINUS_DM - Minus Directional Movement'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMinusDM200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMinusDM200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMinusDM200ResponseMeta = z.infer<
  typeof GetTimeSeriesMinusDM200ResponseMetaSchema
>

export const GetTimeSeriesMinusDM200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  minus_dm: z
    .string()
    .meta({ description: 'Minus Directional Movement value', examples: ['0.96291'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMinusDM200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMinusDM200ResponseValuesInnerSchema
>

export const GetTimeSeriesMinusDM200ResponseSchema = z.object({
  meta: GetTimeSeriesMinusDM200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMinusDM200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMinusDM200Response = z.infer<typeof GetTimeSeriesMinusDM200ResponseSchema>

export const GetTimeSeriesMom200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['MOM - Momentum'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMom200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMom200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMom200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMom200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMom200ResponseMeta = z.infer<typeof GetTimeSeriesMom200ResponseMetaSchema>

export const GetTimeSeriesMom200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  mom: z.string().meta({ description: 'Mom value', examples: ['-1.14'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMom200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMom200ResponseValuesInnerSchema
>

export const GetTimeSeriesMom200ResponseSchema = z.object({
  meta: GetTimeSeriesMom200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMom200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMom200Response = z.infer<typeof GetTimeSeriesMom200ResponseSchema>

export const GetMoneyMarketFundsList200ResponseSchema = z.object({
  data: z
    .array(MoneyMarketFundsListResponseListItemSchema)
    .meta({ description: 'List of money market funds' }),
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of matching funds', examples: [168] }),
  page: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Current page number', examples: [1] }),
  page_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of records per page', examples: [100] }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetMoneyMarketFundsList200Response = z.infer<
  typeof GetMoneyMarketFundsList200ResponseSchema
>

export const GetMoneyMarketFundsWorld200ResponseSchema = z.object({
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
  money_market_fund: MoneyMarketFundsWorldResponseItemSchema,
})

export type GetMoneyMarketFundsWorld200Response = z.infer<
  typeof GetMoneyMarketFundsWorld200ResponseSchema
>

export const GetTimeSeriesMult200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['MULT - Arithmetic Multiply'],
      }),
    series_type_1: z
      .string()
      .meta({ description: 'Specifies the first price data type', examples: ['open'] }),
    series_type_2: z
      .string()
      .meta({ description: 'Specifies the second price data type', examples: ['close'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesMult200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesMult200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesMult200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesMult200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesMult200ResponseMeta = z.infer<
  typeof GetTimeSeriesMult200ResponseMetaSchema
>

export const GetTimeSeriesMult200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  mult: z.string().meta({ description: 'Mult value', examples: ['40422.66609'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesMult200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesMult200ResponseValuesInnerSchema
>

export const GetTimeSeriesMult200ResponseSchema = z.object({
  meta: GetTimeSeriesMult200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesMult200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesMult200Response = z.infer<typeof GetTimeSeriesMult200ResponseSchema>

export const GetMutualFundsFamily200ResponseSchema = z.object({
  result: z
    .record(z.string(), z.array(z.string()))
    .meta({
      description: 'List of fund families by country',
      examples: [
        {
          India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
          'United States': ['Aegon Asset Management UK PLC', 'Ampega Investment GmbH', 'Aviva SpA'],
        },
      ],
    }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetMutualFundsFamily200Response = z.infer<typeof GetMutualFundsFamily200ResponseSchema>

export const GetMutualFundsList200ResponseResultSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total number of matching funds', examples: [1000] }),
    list: z
      .array(MutualFundsListResponseListItemSchema)
      .meta({ description: 'List of mutual funds' }),
  })
  .meta({ description: 'Response result' })

export type GetMutualFundsList200ResponseResult = z.infer<
  typeof GetMutualFundsList200ResponseResultSchema
>

export const GetMutualFundsList200ResponseSchema = z.object({
  result: GetMutualFundsList200ResponseResultSchema.exactOptional(),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetMutualFundsList200Response = z.infer<typeof GetMutualFundsList200ResponseSchema>

export const GetMutualFundsType200ResponseSchema = z.object({
  result: z
    .record(z.string(), z.array(z.string()))
    .meta({
      description: 'List of fund types by country',
      examples: [
        {
          Singapore: [
            'Property - Indirect Asia',
            'Sector Equity Water',
            'SGD Bond',
            'Singapore Equity',
            'Taiwan Large-Cap Equity',
          ],
          'United States': [
            'Asia-Pacific ex-Japan Equity',
            'EUR Flexible Allocation - Global',
            'Euro Short Bond PP',
            'Large Blend',
            'Other Allocation',
          ],
        },
      ],
    }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetMutualFundsType200Response = z.infer<typeof GetMutualFundsType200ResponseSchema>

export const GetMutualFundsWorld200ResponseMutualFundSummarySchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description: 'All available fund types segmented by country',
        examples: ['0P0001LCQ3'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Fund name', examples: ['JNL Small Cap Index Fund (I)'] })
      .exactOptional(),
    fund_family: z
      .string()
      .meta({
        description: 'Investment company that manages the fund',
        examples: ['Jackson National'],
      })
      .exactOptional(),
    fund_type: z
      .string()
      .meta({ description: 'Type of the fund', examples: ['Small Blend'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Currency of fund price', examples: ['USD'] })
      .exactOptional(),
    share_class_inception_date: z
      .string()
      .meta({
        description:
          'The date from which the fund started operations and the returns are calculated',
        examples: ['2021-04-26'],
      })
      .exactOptional(),
    ytd_return: z
      .number()
      .meta({
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
        examples: [-0.02986],
      })
      .exactOptional(),
    expense_ratio_net: z
      .number()
      .meta({
        description:
          "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
        examples: [0.001],
      })
      .exactOptional(),
    yield: z
      .number()
      .meta({
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
        examples: [0],
      })
      .exactOptional(),
    nav: z
      .number()
      .meta({ description: 'Net Asset Value: fund value minus liabilities', examples: [10.09] })
      .exactOptional(),
    min_investment: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Investment minimum', examples: [0] })
      .exactOptional(),
    turnover_rate: z
      .number()
      .meta({
        description:
          'Percentage rate at which mutual fund replaces its holdings on investment every year',
        examples: [0.32],
      })
      .exactOptional(),
    net_assets: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Total assets of a fund minus its total liabilities',
        examples: [2400762112],
      })
      .exactOptional(),
    overview: z
      .string()
      .meta({
        description: 'Description of the fund',
        examples: ['The fund invests, normally, at least 80% of its assets in the stocks...'],
      })
      .exactOptional(),
    people: z
      .array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema)
      .meta({ description: 'Information about the fund’s managers' })
      .exactOptional(),
  })
  .meta({ description: 'A brief summary of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundSummary = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundSummarySchema
>

export const GetMutualFundsWorld200ResponseMutualFundPerformanceSchema = z
  .object({
    trailing_returns: z
      .array(GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema)
      .meta({ description: 'Trailing returns of the fund' })
      .exactOptional(),
    annual_total_returns: z
      .array(GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema)
      .meta({ description: 'Annual total returns of the fund' })
      .exactOptional(),
    quarterly_total_returns: z
      .array(GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema)
      .meta({ description: 'Quarterly total returns of the fund' })
      .exactOptional(),
    load_adjusted_return: z
      .array(GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema)
      .meta({ description: 'Load adjusted return of the fund' })
      .exactOptional(),
  })
  .meta({ description: 'Detailed performance of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundPerformance = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundPerformanceSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRiskSchema = z
  .object({
    volatility_measures: z
      .array(GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema)
      .meta({ description: 'Volatility statistics of the fund' })
      .exactOptional(),
    valuation_metrics:
      GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema.exactOptional(),
  })
  .meta({ description: 'Risk metrics of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundRisk = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundRiskSchema
>

export const GetMutualFundsWorld200ResponseMutualFundRatingsSchema = z
  .object({
    performance_rating: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Performance rating from 0 to 5', examples: [2] })
      .exactOptional(),
    risk_rating: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Risk rating from 0 to 5', examples: [4] })
      .exactOptional(),
    return_rating: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Return rating from 0 to 5', examples: [0] })
      .exactOptional(),
  })
  .meta({ description: 'Ratings of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundRatings = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundRatingsSchema
>

export const GetMutualFundsWorld200ResponseMutualFundCompositionSchema = z
  .object({
    major_market_sectors: z
      .array(GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema)
      .meta({
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      })
      .exactOptional(),
    asset_allocation:
      GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema.exactOptional(),
    top_holdings: z
      .array(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema)
      .meta({
        description:
          'Top holdings of the fund with their respective weights in the overall portfolio composition',
      })
      .exactOptional(),
    bond_breakdown:
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema.exactOptional(),
  })
  .meta({ description: 'Composition of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundComposition = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundCompositionSchema
>

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema = z
  .object({
    expenses: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema.exactOptional(),
    minimums: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema.exactOptional(),
    pricing: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema.exactOptional(),
    brokerages: z
      .array(z.string())
      .meta({
        description: 'List of brokerages where mutual fund can be purchased',
        examples: [[]],
      })
      .exactOptional(),
  })
  .meta({ description: 'Purchase information of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundPurchaseInfo = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema
>

export const GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema = z
  .object({
    score: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
        examples: [22],
      })
      .exactOptional(),
    corporate_esg_pillars:
      GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema.exactOptional(),
    sustainable_investment: z
      .boolean()
      .meta({
        description:
          'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
        examples: [false],
      })
      .exactOptional(),
    corporate_aum: z
      .number()
      .meta({
        description: 'Percentage of AUM used to calculate sustainability score',
        examples: [0.99486],
      })
      .exactOptional(),
  })
  .meta({ description: 'Sustainability information of a mutual fund' })

export type GetMutualFundsWorld200ResponseMutualFundSustainability = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema
>

export const GetMutualFundsWorld200ResponseMutualFundSchema = z
  .object({
    summary: GetMutualFundsWorld200ResponseMutualFundSummarySchema.exactOptional(),
    performance: GetMutualFundsWorld200ResponseMutualFundPerformanceSchema.exactOptional(),
    risk: GetMutualFundsWorld200ResponseMutualFundRiskSchema.exactOptional(),
    ratings: GetMutualFundsWorld200ResponseMutualFundRatingsSchema.exactOptional(),
    composition: GetMutualFundsWorld200ResponseMutualFundCompositionSchema.exactOptional(),
    purchase_info: GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema.exactOptional(),
    sustainability: GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema.exactOptional(),
  })
  .meta({ description: 'Mutual fund information' })

export type GetMutualFundsWorld200ResponseMutualFund = z.infer<
  typeof GetMutualFundsWorld200ResponseMutualFundSchema
>

export const GetMutualFundsWorld200ResponseSchema = z.object({
  mutual_fund: GetMutualFundsWorld200ResponseMutualFundSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetMutualFundsWorld200Response = z.infer<typeof GetMutualFundsWorld200ResponseSchema>

export const GetMutualFundsWorldComposition200ResponseMutualFundSchema = z
  .object({ composition: ResponseMutualFundWorldCompositionSchema.exactOptional() })
  .meta({ description: 'Mutual fund information' })

export type GetMutualFundsWorldComposition200ResponseMutualFund = z.infer<
  typeof GetMutualFundsWorldComposition200ResponseMutualFundSchema
>

export const GetMutualFundsWorldComposition200ResponseSchema = z.object({
  mutual_fund: GetMutualFundsWorldComposition200ResponseMutualFundSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetMutualFundsWorldComposition200Response = z.infer<
  typeof GetMutualFundsWorldComposition200ResponseSchema
>

export const GetMutualFundsWorldPerformance200ResponseMutualFundSchema = z
  .object({ performance: ResponseMutualFundWorldPerformanceSchema.exactOptional() })
  .meta({ description: 'Mutual fund information' })

export type GetMutualFundsWorldPerformance200ResponseMutualFund = z.infer<
  typeof GetMutualFundsWorldPerformance200ResponseMutualFundSchema
>

export const GetMutualFundsWorldPerformance200ResponseSchema = z.object({
  mutual_fund: GetMutualFundsWorldPerformance200ResponseMutualFundSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetMutualFundsWorldPerformance200Response = z.infer<
  typeof GetMutualFundsWorldPerformance200ResponseSchema
>

export const GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema = z
  .object({ purchase_info: ResponseMutualFundWorldPurchaseInfoSchema.exactOptional() })
  .meta({ description: 'Mutual fund information' })

export type GetMutualFundsWorldPurchaseInfo200ResponseMutualFund = z.infer<
  typeof GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema
>

export const GetMutualFundsWorldPurchaseInfo200ResponseSchema = z.object({
  mutual_fund: GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetMutualFundsWorldPurchaseInfo200Response = z.infer<
  typeof GetMutualFundsWorldPurchaseInfo200ResponseSchema
>

export const GetMutualFundsWorldRatings200ResponseMutualFundSchema = z
  .object({ ratings: ResponseMutualFundWorldRatingsSchema.exactOptional() })
  .meta({ description: 'Mutual fund information' })

export type GetMutualFundsWorldRatings200ResponseMutualFund = z.infer<
  typeof GetMutualFundsWorldRatings200ResponseMutualFundSchema
>

export const GetMutualFundsWorldRatings200ResponseSchema = z.object({
  mutual_fund: GetMutualFundsWorldRatings200ResponseMutualFundSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetMutualFundsWorldRatings200Response = z.infer<
  typeof GetMutualFundsWorldRatings200ResponseSchema
>

export const GetMutualFundsWorldRisk200ResponseMutualFundSchema = z
  .object({ risk: ResponseMutualFundWorldRiskSchema.exactOptional() })
  .meta({ description: 'Mutual fund information' })

export type GetMutualFundsWorldRisk200ResponseMutualFund = z.infer<
  typeof GetMutualFundsWorldRisk200ResponseMutualFundSchema
>

export const GetMutualFundsWorldRisk200ResponseSchema = z.object({
  mutual_fund: GetMutualFundsWorldRisk200ResponseMutualFundSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetMutualFundsWorldRisk200Response = z.infer<
  typeof GetMutualFundsWorldRisk200ResponseSchema
>

export const GetMutualFundsWorldSummary200ResponseMutualFundSchema = z
  .object({ summary: ResponseMutualFundWorldSummarySchema.exactOptional() })
  .meta({ description: 'Mutual fund information' })

export type GetMutualFundsWorldSummary200ResponseMutualFund = z.infer<
  typeof GetMutualFundsWorldSummary200ResponseMutualFundSchema
>

export const GetMutualFundsWorldSummary200ResponseSchema = z.object({
  mutual_fund: GetMutualFundsWorldSummary200ResponseMutualFundSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetMutualFundsWorldSummary200Response = z.infer<
  typeof GetMutualFundsWorldSummary200ResponseSchema
>

export const GetMutualFundsWorldSustainability200ResponseMutualFundSchema = z
  .object({ sustainability: ResponseMutualFundWorldSustainabilitySchema.exactOptional() })
  .meta({ description: 'Mutual fund information' })

export type GetMutualFundsWorldSustainability200ResponseMutualFund = z.infer<
  typeof GetMutualFundsWorldSustainability200ResponseMutualFundSchema
>

export const GetMutualFundsWorldSustainability200ResponseSchema = z.object({
  mutual_fund: GetMutualFundsWorldSustainability200ResponseMutualFundSchema,
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetMutualFundsWorldSustainability200Response = z.infer<
  typeof GetMutualFundsWorldSustainability200ResponseSchema
>

export const GetTimeSeriesNatr200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['NATR - Normalized Average True Range'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [14],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesNatr200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesNatr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesNatr200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesNatr200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesNatr200ResponseMeta = z.infer<
  typeof GetTimeSeriesNatr200ResponseMetaSchema
>

export const GetTimeSeriesNatr200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  natr: z.string().meta({ description: 'natr value', examples: ['0.09862'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesNatr200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesNatr200ResponseValuesInnerSchema
>

export const GetTimeSeriesNatr200ResponseSchema = z.object({
  meta: GetTimeSeriesNatr200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesNatr200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesNatr200Response = z.infer<typeof GetTimeSeriesNatr200ResponseSchema>

export const GetTimeSeriesObv200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['OBV - On Balance Volume'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesObv200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesObv200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesObv200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesObv200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesObv200ResponseMeta = z.infer<typeof GetTimeSeriesObv200ResponseMetaSchema>

export const GetTimeSeriesObv200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  obv: z.string().meta({ description: 'obv value', examples: ['540374.0'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesObv200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesObv200ResponseValuesInnerSchema
>

export const GetTimeSeriesObv200ResponseSchema = z.object({
  meta: GetTimeSeriesObv200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesObv200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesObv200Response = z.infer<typeof GetTimeSeriesObv200ResponseSchema>

export const GetTimeSeriesPercentB200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['PERCENT_B - %B Indicator'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [20],
      }),
    sd: z
      .number()
      .meta({ description: 'The standard deviation applied in the calculation', examples: [2] }),
    ma_type: z.string().meta({ description: 'The type of moving average used', examples: ['SMA'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesPercentB200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesPercentB200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPercentB200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesPercentB200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesPercentB200ResponseMeta = z.infer<
  typeof GetTimeSeriesPercentB200ResponseMetaSchema
>

export const GetTimeSeriesPercentB200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  percent_b: z.string().meta({ description: 'Percent_b value', examples: ['0.11981'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesPercentB200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesPercentB200ResponseValuesInnerSchema
>

export const GetTimeSeriesPercentB200ResponseSchema = z.object({
  meta: GetTimeSeriesPercentB200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesPercentB200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesPercentB200Response = z.infer<
  typeof GetTimeSeriesPercentB200ResponseSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['PIVOT_POINTS_HL - Pivot Points (High/Low)'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [10],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesPivotPointsHL200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({
      indicator: GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesPivotPointsHL200ResponseMeta = z.infer<
  typeof GetTimeSeriesPivotPointsHL200ResponseMetaSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  pivot_point_h: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '`1` if it is a high pivot point, otherwise `0`', examples: [1] }),
  pivot_point_l: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: '`1` if it is a low pivot point, otherwise `0`', examples: [0] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesPivotPointsHL200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema
>

export const GetTimeSeriesPivotPointsHL200ResponseSchema = z.object({
  meta: GetTimeSeriesPivotPointsHL200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesPivotPointsHL200Response = z.infer<
  typeof GetTimeSeriesPivotPointsHL200ResponseSchema
>

export const GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['PLUS_DI - Plus Directional Indicator'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesPlusDI200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPlusDI200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesPlusDI200ResponseMeta = z.infer<
  typeof GetTimeSeriesPlusDI200ResponseMetaSchema
>

export const GetTimeSeriesPlusDI200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  plus_di: z.string().meta({ description: 'plus_di value', examples: ['7.69578'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesPlusDI200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesPlusDI200ResponseValuesInnerSchema
>

export const GetTimeSeriesPlusDI200ResponseSchema = z.object({
  meta: GetTimeSeriesPlusDI200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesPlusDI200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesPlusDI200Response = z.infer<typeof GetTimeSeriesPlusDI200ResponseSchema>

export const GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['PLUS_DM - Plus Directional Movement'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesPlusDM200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPlusDM200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesPlusDM200ResponseMeta = z.infer<
  typeof GetTimeSeriesPlusDM200ResponseMetaSchema
>

export const GetTimeSeriesPlusDM200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  plus_dm: z.string().meta({ description: 'plus_dm value', examples: ['0.159'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesPlusDM200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesPlusDM200ResponseValuesInnerSchema
>

export const GetTimeSeriesPlusDM200ResponseSchema = z.object({
  meta: GetTimeSeriesPlusDM200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesPlusDM200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesPlusDM200Response = z.infer<typeof GetTimeSeriesPlusDM200ResponseSchema>

export const GetTimeSeriesPpo200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['PPO - Percentage Price Oscillator'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    fast_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The shorter time period for calculation', examples: [12] }),
    slow_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The longer time period for calculation', examples: [26] }),
    ma_type: z.string().meta({ description: 'The type of moving average used', examples: ['SMA'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesPpo200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesPpo200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesPpo200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesPpo200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesPpo200ResponseMeta = z.infer<typeof GetTimeSeriesPpo200ResponseMetaSchema>

export const GetTimeSeriesPpo200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ppo: z.string().meta({ description: 'PPO value', examples: ['-0.2696'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesPpo200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesPpo200ResponseValuesInnerSchema
>

export const GetTimeSeriesPpo200ResponseSchema = z.object({
  meta: GetTimeSeriesPpo200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesPpo200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesPpo200Response = z.infer<typeof GetTimeSeriesPpo200ResponseSchema>

export const PressReleasesListParameters200ResponseSchema = z.object({
  press_releases: z.array(PressReleaseSchema).meta({ description: 'List of press releases' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
  pagination: PressReleasePaginationSchema,
})

export type PressReleasesListParameters200Response = z.infer<
  typeof PressReleasesListParameters200ResponseSchema
>

export const GetPrice200ResponseSchema = z.object({
  price: z
    .string()
    .meta({ description: 'Real-time or the latest available price', examples: ['200.99001'] }),
})

export type GetPrice200Response = z.infer<typeof GetPrice200ResponseSchema>

export const GetPriceTarget200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({ description: 'Currency in which the instrument is traded', examples: ['USD'] }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where the instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      }),
    type: z.string().meta({ description: 'Type of the instrument', examples: ['Common Stock'] }),
  })
  .meta({ description: 'Meta information about the security' })

export type GetPriceTarget200ResponseMeta = z.infer<typeof GetPriceTarget200ResponseMetaSchema>

export const GetPriceTarget200ResponsePriceTargetSchema = z
  .object({
    high: z
      .number()
      .meta({ description: 'Highest price target given by an analyst', examples: [220] })
      .exactOptional(),
    median: z
      .number()
      .meta({ description: 'Median price target given across analysts', examples: [185] })
      .exactOptional(),
    low: z
      .number()
      .meta({ description: 'Lowest price target given by an analyst', examples: [136] })
      .exactOptional(),
    average: z
      .number()
      .meta({ description: 'Average price target given across analysts', examples: [184.01] })
      .exactOptional(),
    current: z
      .number()
      .meta({ description: 'Current price from of a security', examples: [169.5672] })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description: 'Currency in which the price targets values are quoted',
        examples: ['USD'],
      }),
  })
  .meta({ description: 'Price target information' })

export type GetPriceTarget200ResponsePriceTarget = z.infer<
  typeof GetPriceTarget200ResponsePriceTargetSchema
>

export const GetPriceTarget200ResponseSchema = z.object({
  meta: GetPriceTarget200ResponseMetaSchema,
  price_target: GetPriceTarget200ResponsePriceTargetSchema,
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetPriceTarget200Response = z.infer<typeof GetPriceTarget200ResponseSchema>

export const GetProfile200ResponseSchema = z.object({
  symbol: z.string().meta({ description: 'Ticker of the company', examples: ['AAPL'] }),
  name: z.string().meta({ description: 'Name of the company', examples: ['Apple Inc'] }),
  exchange: z
    .string()
    .meta({ description: 'Exchange name where the company is listed', examples: ['NASDAQ'] }),
  mic_code: z
    .string()
    .meta({
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      examples: ['XNAS'],
    }),
  sector: z
    .string()
    .meta({ description: 'Sector at which the company operates', examples: ['Technology'] })
    .exactOptional(),
  industry: z
    .string()
    .meta({ description: 'Industry at which company operates', examples: ['Consumer Electronics'] })
    .exactOptional(),
  employees: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of employees in the company', examples: [147000] })
    .exactOptional(),
  website: z
    .string()
    .meta({ description: 'Website of the company', examples: ['http://www.apple.com'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Description of the company activities',
      examples: [
        'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and...',
      ],
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'Issue type of the stock', examples: ['Common Stock'] })
    .exactOptional(),
  CEO: z
    .string()
    .meta({ description: 'Name of the CEO of the company', examples: ['Mr. Timothy D. Cook'] })
    .exactOptional(),
  address: z
    .string()
    .meta({
      description: 'Street address of the company if presented',
      examples: ['One Apple Park Way'],
    })
    .exactOptional(),
  address2: z
    .string()
    .meta({
      description: 'Secondary address of the company if presented',
      examples: ['Cupertino, CA 95014'],
    })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'City of the company if presented', examples: ['Cupertino'] })
    .exactOptional(),
  zip: z
    .string()
    .meta({ description: 'ZIP code of the company if presented', examples: ['95014'] })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'State of the company if presented', examples: ['CA'] })
    .exactOptional(),
  country: z
    .string()
    .meta({ description: 'Country of the company if presented', examples: ['US'] })
    .exactOptional(),
  phone: z
    .string()
    .meta({ description: 'Phone number of the company if presented', examples: ['408-996-1010'] })
    .exactOptional(),
})

export type GetProfile200Response = z.infer<typeof GetProfile200ResponseSchema>

export const GetQuote200ResponseFiftyTwoWeekSchema = z
  .object({
    low: z
      .string()
      .meta({ description: '52-week low price', examples: ['103.10000'] })
      .exactOptional(),
    high: z
      .string()
      .meta({ description: '52-week high price', examples: ['157.25999'] })
      .exactOptional(),
    low_change: z
      .string()
      .meta({ description: 'Current price - 52-week low', examples: ['45.75001'] })
      .exactOptional(),
    high_change: z
      .string()
      .meta({ description: 'Current price - 52-week high', examples: ['-8.40999'] })
      .exactOptional(),
    low_change_percent: z
      .string()
      .meta({ description: 'Percentage change from 52-week low', examples: ['44.37440'] })
      .exactOptional(),
    high_change_percent: z
      .string()
      .meta({ description: 'Percentage change from 52-week high', examples: ['-5.34782'] })
      .exactOptional(),
    range: z
      .string()
      .meta({
        description: 'Range between 52-week low and high',
        examples: ['103.099998 - 157.259995'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Collection of 52-week metrics' })

export type GetQuote200ResponseFiftyTwoWeek = z.infer<typeof GetQuote200ResponseFiftyTwoWeekSchema>

export const GetQuote200ResponseSchema = z.object({
  symbol: z.string().meta({ description: 'Symbol passed', examples: ['AAPL'] }),
  name: z.string().meta({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
  exchange: z
    .string()
    .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] })
    .exactOptional(),
  mic_code: z
    .string()
    .meta({
      description:
        'Market identifier code (MIC) under ISO 10383 standard. Available for stocks, ETFs, mutual funds, bonds',
      examples: ['XNAS'],
    })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'Currency in which the equity is denominated. Available for stocks, ETFs, mutual funds, bonds',
      examples: ['USD'],
    })
    .exactOptional(),
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in defined timezone referring to when the bar with specified interval was opened',
      examples: ['2021-09-16'],
    }),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Unix timestamp representing the opening candle of the specified interval',
      examples: [1631772000],
    }),
  last_quote_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unix timestamp of last minute candle', examples: [1631772000] })
    .exactOptional(),
  open: z
    .string()
    .meta({ description: 'Price at the opening of current bar', examples: ['148.44000'] }),
  high: z
    .string()
    .meta({
      description: 'Highest price which occurred during the current bar',
      examples: ['148.96840'],
    }),
  low: z
    .string()
    .meta({
      description: 'Lowest price which occurred during the current bar',
      examples: ['147.22099'],
    }),
  close: z
    .string()
    .meta({ description: 'Close price at the end of the bar', examples: ['148.85001'] }),
  volume: z
    .string()
    .meta({
      description: 'Trading volume during the bar. Available not for all instrument types',
      examples: ['67903927'],
    })
    .exactOptional(),
  previous_close: z
    .string()
    .meta({ description: 'Close price at the end of the previous bar', examples: ['149.09000'] }),
  change: z.string().meta({ description: 'Close - previous_close', examples: ['-0.23999'] }),
  percent_change: z
    .string()
    .meta({
      description: '(Close - previous_close) / previous_close * 100',
      examples: ['-0.16097'],
    }),
  average_volume: z
    .string()
    .meta({
      description: 'Average volume of the specified period. Available not for all instrument types',
      examples: ['83571571'],
    })
    .exactOptional(),
  rolling_1d_change: z
    .string()
    .meta({
      description:
        'Percent change in price between the current and the backward one, where period is 1 day. Available for crypto',
      examples: ['123.123'],
    })
    .exactOptional(),
  rolling_7d_change: z
    .string()
    .meta({
      description:
        'Percent change in price between the current and the backward one, where period is 7 days. Available for crypto',
      examples: ['123.123'],
    })
    .exactOptional(),
  rolling_change: z
    .string()
    .meta({
      description:
        'Percent change in price between the current and the backward one, where period specified in request param rolling_period. Available for crypto',
      examples: ['123.123'],
    })
    .exactOptional(),
  is_market_open: z
    .boolean()
    .meta({ description: 'True if market is open; false if closed', examples: [false] }),
  fifty_two_week: GetQuote200ResponseFiftyTwoWeekSchema,
  extended_change: z
    .string()
    .meta({
      description:
        'Diff between the regular close price and the latest extended price. Displayed only if prepost is true',
      examples: ['0.09'],
    })
    .exactOptional(),
  extended_percent_change: z
    .string()
    .meta({
      description:
        'Percent change in price between the regular close price and the latest extended price. Displayed only if prepost is true',
      examples: ['0.05'],
    })
    .exactOptional(),
  extended_price: z
    .string()
    .meta({
      description: 'Latest extended price. Displayed only if prepost is true',
      examples: ['125.22'],
    })
    .exactOptional(),
  extended_timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Unix timestamp of the last extended price. Displayed only if prepost is true',
      examples: [1649845281],
    })
    .exactOptional(),
})

export type GetQuote200Response = z.infer<typeof GetQuote200ResponseSchema>

export const GetRecommendations200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Symbol ticker of the instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({ description: 'Currency in which the instrument is traded', examples: ['USD'] }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where the instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNGS'],
      }),
    type: z.string().meta({ description: 'Type of the instrument', examples: ['Common Stock'] }),
  })
  .meta({ description: 'Metadata about the symbol' })

export type GetRecommendations200ResponseMeta = z.infer<
  typeof GetRecommendations200ResponseMetaSchema
>

export const GetRecommendations200ResponseTrendsCurrentMonthSchema = z
  .object({
    strong_buy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of analysts that give a strong buy recommendation',
        examples: [13],
      })
      .exactOptional(),
    buy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a buy recommendation', examples: [20] })
      .exactOptional(),
    hold: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a hold recommendation', examples: [8] })
      .exactOptional(),
    sell: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a sell recommendation', examples: [0] })
      .exactOptional(),
    strong_sell: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of analysts that give a strong sell recommendation',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({ description: 'Current month recommendations' })

export type GetRecommendations200ResponseTrendsCurrentMonth = z.infer<
  typeof GetRecommendations200ResponseTrendsCurrentMonthSchema
>

export const GetRecommendations200ResponseTrendsPreviousMonthSchema = z
  .object({
    strong_buy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of analysts that give a strong buy recommendation',
        examples: [13],
      })
      .exactOptional(),
    buy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a buy recommendation', examples: [20] })
      .exactOptional(),
    hold: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a hold recommendation', examples: [8] })
      .exactOptional(),
    sell: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a sell recommendation', examples: [0] })
      .exactOptional(),
    strong_sell: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of analysts that give a strong sell recommendation',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({ description: 'Previous month recommendations' })

export type GetRecommendations200ResponseTrendsPreviousMonth = z.infer<
  typeof GetRecommendations200ResponseTrendsPreviousMonthSchema
>

export const GetRecommendations200ResponseTrends2MonthsAgoSchema = z
  .object({
    strong_buy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of analysts that give a strong buy recommendation',
        examples: [13],
      })
      .exactOptional(),
    buy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a buy recommendation', examples: [20] })
      .exactOptional(),
    hold: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a hold recommendation', examples: [8] })
      .exactOptional(),
    sell: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a sell recommendation', examples: [0] })
      .exactOptional(),
    strong_sell: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of analysts that give a strong sell recommendation',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({ description: 'Two months ago recommendations' })

export type GetRecommendations200ResponseTrends2MonthsAgo = z.infer<
  typeof GetRecommendations200ResponseTrends2MonthsAgoSchema
>

export const GetRecommendations200ResponseTrends3MonthsAgoSchema = z
  .object({
    strong_buy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of analysts that give a strong buy recommendation',
        examples: [13],
      })
      .exactOptional(),
    buy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a buy recommendation', examples: [20] })
      .exactOptional(),
    hold: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a hold recommendation', examples: [8] })
      .exactOptional(),
    sell: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of analysts that give a sell recommendation', examples: [0] })
      .exactOptional(),
    strong_sell: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Number of analysts that give a strong sell recommendation',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({ description: 'Three months ago recommendations' })

export type GetRecommendations200ResponseTrends3MonthsAgo = z.infer<
  typeof GetRecommendations200ResponseTrends3MonthsAgoSchema
>

export const GetRecommendations200ResponseTrendsSchema = z
  .object({
    current_month: GetRecommendations200ResponseTrendsCurrentMonthSchema.exactOptional(),
    previous_month: GetRecommendations200ResponseTrendsPreviousMonthSchema.exactOptional(),
    '2_months_ago': GetRecommendations200ResponseTrends2MonthsAgoSchema.exactOptional(),
    '3_months_ago': GetRecommendations200ResponseTrends3MonthsAgoSchema.exactOptional(),
  })
  .meta({ description: 'Analyst recommendations trends' })

export type GetRecommendations200ResponseTrends = z.infer<
  typeof GetRecommendations200ResponseTrendsSchema
>

export const GetRecommendations200ResponseSchema = z.object({
  meta: GetRecommendations200ResponseMetaSchema,
  trends: GetRecommendations200ResponseTrendsSchema,
  rating: z
    .number()
    .meta({
      description:
        "Rating from 0 to 10 represents overall analysts' recommendation. 0 to 2 - strong sell, 2 to 4 - sell, 4 to 6 - hold, 6 to 8 - buy, 8 to 10 - strong buy.",
      examples: [8.2],
    })
    .exactOptional(),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetRecommendations200Response = z.infer<typeof GetRecommendations200ResponseSchema>

export const GetRevenueEstimate200ResponseRevenueEstimateInnerSchema = z.object({
  date: z
    .string()
    .meta({ description: 'Date of the estimate', examples: ['2022-09-30'] })
    .exactOptional(),
  period: z
    .string()
    .meta({
      description:
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
      examples: ['current_quarter'],
    })
    .exactOptional(),
  number_of_analysts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of analysts that made the estimation', examples: [24] })
    .exactOptional(),
  avg_estimate: z
    .number()
    .meta({ description: 'Average estimation across analysts', examples: [88631500000] })
    .exactOptional(),
  low_estimate: z
    .number()
    .meta({ description: 'Lowest estimation given by an analyst', examples: [85144300000] })
    .exactOptional(),
  high_estimate: z
    .number()
    .meta({ description: 'Highest estimation given by an analyst', examples: [92794900000] })
    .exactOptional(),
  year_ago_sales: z
    .number()
    .meta({
      description: 'Total revenue received a year ago relative to period',
      examples: [83360000000],
    })
    .exactOptional(),
  sales_growth: z
    .number()
    .meta({
      description: 'Estimated sales growth of the period in relation to year-ago sales in prc (%)',
      examples: [0.06],
    })
    .exactOptional(),
})

export type GetRevenueEstimate200ResponseRevenueEstimateInner = z.infer<
  typeof GetRevenueEstimate200ResponseRevenueEstimateInnerSchema
>

export const GetRevenueEstimate200ResponseSchema = z.object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  revenue_estimate: z
    .array(GetRevenueEstimate200ResponseRevenueEstimateInnerSchema)
    .meta({ description: 'Revenue estimate data' }),
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetRevenueEstimate200Response = z.infer<typeof GetRevenueEstimate200ResponseSchema>

export const GetTimeSeriesRoc200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['ROC - Rate of change'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The time period used for calculation', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesRoc200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesRoc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRoc200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesRoc200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesRoc200ResponseMeta = z.infer<typeof GetTimeSeriesRoc200ResponseMetaSchema>

export const GetTimeSeriesRoc200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  roc: z.string().meta({ description: 'roc value', examples: ['-0.56383'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesRoc200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesRoc200ResponseValuesInnerSchema
>

export const GetTimeSeriesRoc200ResponseSchema = z.object({
  meta: GetTimeSeriesRoc200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesRoc200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesRoc200Response = z.infer<typeof GetTimeSeriesRoc200ResponseSchema>

export const GetTimeSeriesRocp200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ROCP - Rate of change percentage'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesRocp200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesRocp200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocp200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesRocp200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesRocp200ResponseMeta = z.infer<
  typeof GetTimeSeriesRocp200ResponseMetaSchema
>

export const GetTimeSeriesRocp200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  rocp: z.string().meta({ description: 'ROCP value', examples: ['-0.00564'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesRocp200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesRocp200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocp200ResponseSchema = z.object({
  meta: GetTimeSeriesRocp200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesRocp200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesRocp200Response = z.infer<typeof GetTimeSeriesRocp200ResponseSchema>

export const GetTimeSeriesRocr200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ROCR - Rate of change ratio'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of periods to average over', examples: [9] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesRocr200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesRocr200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocr200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesRocr200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesRocr200ResponseMeta = z.infer<
  typeof GetTimeSeriesRocr200ResponseMetaSchema
>

export const GetTimeSeriesRocr200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  rocr: z.string().meta({ description: 'ROCR value', examples: ['0.99436'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesRocr200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesRocr200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocr200ResponseSchema = z.object({
  meta: GetTimeSeriesRocr200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesRocr200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesRocr200Response = z.infer<typeof GetTimeSeriesRocr200ResponseSchema>

export const GetTimeSeriesRocr100200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ROCR100 - Rate of change ratio 100 scale'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesRocr100200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesRocr100200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRocr100200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesRocr100200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesRocr100200ResponseMeta = z.infer<
  typeof GetTimeSeriesRocr100200ResponseMetaSchema
>

export const GetTimeSeriesRocr100200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  rocr100: z.string().meta({ description: 'rocr100 value', examples: ['99.43617'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesRocr100200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesRocr100200ResponseValuesInnerSchema
>

export const GetTimeSeriesRocr100200ResponseSchema = z.object({
  meta: GetTimeSeriesRocr100200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesRocr100200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesRocr100200Response = z.infer<typeof GetTimeSeriesRocr100200ResponseSchema>

export const GetTimeSeriesRsi200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['RSI - Relative Strength Index'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [14],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesRsi200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesRsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRsi200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesRsi200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesRsi200ResponseMeta = z.infer<typeof GetTimeSeriesRsi200ResponseMetaSchema>

export const GetTimeSeriesRsi200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  rsi: z.string().meta({ description: 'RSI value', examples: ['16.57887'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesRsi200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesRsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesRsi200ResponseSchema = z.object({
  meta: GetTimeSeriesRsi200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesRsi200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesRsi200Response = z.infer<typeof GetTimeSeriesRsi200ResponseSchema>

export const GetTimeSeriesRvol200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['RVOL - Relative Volume Indicator'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [14],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesRvol200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesRvol200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesRvol200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesRvol200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesRvol200ResponseMeta = z.infer<
  typeof GetTimeSeriesRvol200ResponseMetaSchema
>

export const GetTimeSeriesRvol200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  rvol: z.string().meta({ description: 'RVOL value', examples: ['2.9054'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesRvol200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesRvol200ResponseValuesInnerSchema
>

export const GetTimeSeriesRvol200ResponseSchema = z.object({
  meta: GetTimeSeriesRvol200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesRvol200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesRvol200Response = z.infer<typeof GetTimeSeriesRvol200ResponseSchema>

export const GetSourceSanctionedEntities200ResponseSchema = z.object({
  sanctions: z
    .array(ResponseSanctionedEntitiySchema)
    .meta({ description: 'List of sanctioned entities' }),
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Total number of sanctioned entities', examples: [143] }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetSourceSanctionedEntities200Response = z.infer<
  typeof GetSourceSanctionedEntities200ResponseSchema
>

export const GetTimeSeriesSar200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['SAR - Parabolic SAR'] }),
    acceleration: z
      .number()
      .meta({
        description: 'The acceleration factor used in the indicator calculation',
        examples: [0.02],
      }),
    maximum: z
      .number()
      .meta({
        description: 'The maximum value considered for the indicator calculation',
        examples: [0.2],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesSar200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesSar200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSar200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesSar200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesSar200ResponseMeta = z.infer<typeof GetTimeSeriesSar200ResponseMetaSchema>

export const GetTimeSeriesSar200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  sar: z.string().meta({ description: 'SAR value', examples: ['201.54365'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesSar200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesSar200ResponseValuesInnerSchema
>

export const GetTimeSeriesSar200ResponseSchema = z.object({
  meta: GetTimeSeriesSar200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesSar200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesSar200Response = z.infer<typeof GetTimeSeriesSar200ResponseSchema>

export const GetTimeSeriesSarExt200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['SAREXT - Parabolic SAR Extended'],
      }),
    start_value: z
      .number()
      .meta({ description: 'The initial value for the indicator calculation', examples: [0] }),
    offset_on_reverse: z
      .number()
      .meta({
        description: "The adjustment applied when the indicator's direction changes",
        examples: [0],
      }),
    acceleration_limit_long: z
      .number()
      .meta({ description: 'The maximum acceleration value for long positions', examples: [0.02] }),
    acceleration_long: z
      .number()
      .meta({ description: 'The acceleration value for long positions', examples: [0.02] }),
    acceleration_max_long: z
      .number()
      .meta({
        description: 'The highest allowed acceleration for long positions',
        examples: [0.2],
      }),
    acceleration_limit_short: z
      .number()
      .meta({
        description: 'The maximum acceleration value for short positions',
        examples: [0.02],
      }),
    acceleration_short: z
      .number()
      .meta({ description: 'The acceleration value for short positions', examples: [0.02] }),
    acceleration_max_short: z
      .number()
      .meta({
        description: 'The highest allowed acceleration for short positions',
        examples: [0.2],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesSarExt200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesSarExt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSarExt200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesSarExt200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesSarExt200ResponseMeta = z.infer<
  typeof GetTimeSeriesSarExt200ResponseMetaSchema
>

export const GetTimeSeriesSarExt200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-04-02'],
    }),
  sarext: z.string().meta({ description: 'SAREXT value', examples: ['214.059460'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesSarExt200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesSarExt200ResponseValuesInnerSchema
>

export const GetTimeSeriesSarExt200ResponseSchema = z.object({
  meta: GetTimeSeriesSarExt200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesSarExt200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesSarExt200Response = z.infer<typeof GetTimeSeriesSarExt200ResponseSchema>

export const GetTimeSeriesSma200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['SMA - Simple Moving Average'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesSma200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesSma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSma200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesSma200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesSma200ResponseMeta = z.infer<typeof GetTimeSeriesSma200ResponseMetaSchema>

export const GetTimeSeriesSma200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  sma: z.string().meta({ description: 'SMA value', examples: ['201.41205'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesSma200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesSma200ResponseValuesInnerSchema
>

export const GetTimeSeriesSma200ResponseSchema = z.object({
  meta: GetTimeSeriesSma200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesSma200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesSma200Response = z.infer<typeof GetTimeSeriesSma200ResponseSchema>

export const GetSplits200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Ticker symbol of instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the instrument', examples: ['Apple Inc'] }),
    currency: z
      .string()
      .meta({ description: 'Currency in which the instrument is denominated', examples: ['USD'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
  })
  .meta({ description: 'Metadata about the instrument' })

export type GetSplits200ResponseMeta = z.infer<typeof GetSplits200ResponseMetaSchema>

export const GetSplits200ResponseSplitsInnerSchema = z.object({
  date: z.string().meta({ description: 'Stands for the split date', examples: ['2020-08-31'] }),
  description: z
    .string()
    .meta({ description: 'Specification of the split event', examples: ['4-for-1 split'] }),
  ratio: z
    .number()
    .meta({
      description:
        "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
      examples: [0.25],
    }),
  from_factor: z.number().meta({ description: 'From factor of the split', examples: [4] }),
  to_factor: z.number().meta({ description: 'To factor of the split', examples: [1] }),
})

export type GetSplits200ResponseSplitsInner = z.infer<typeof GetSplits200ResponseSplitsInnerSchema>

export const GetSplits200ResponseSchema = z.object({
  meta: GetSplits200ResponseMetaSchema,
  splits: z
    .array(GetSplits200ResponseSplitsInnerSchema)
    .meta({ description: 'List of stock splits' }),
})

export type GetSplits200Response = z.infer<typeof GetSplits200ResponseSchema>

export const GetTimeSeriesSqrt200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['SQRT - Square Root'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesSqrt200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesSqrt200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSqrt200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesSqrt200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesSqrt200ResponseMeta = z.infer<
  typeof GetTimeSeriesSqrt200ResponseMetaSchema
>

export const GetTimeSeriesSqrt200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  sqrt: z.string().meta({ description: 'SQRT value', examples: ['14.17921'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesSqrt200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesSqrt200ResponseValuesInnerSchema
>

export const GetTimeSeriesSqrt200ResponseSchema = z.object({
  meta: GetTimeSeriesSqrt200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesSqrt200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesSqrt200Response = z.infer<typeof GetTimeSeriesSqrt200ResponseSchema>

export const GetStatistics200ResponseMetaSchema = z
  .object({
    symbol: z.string().meta({ description: 'Symbol ticker of instrument', examples: ['AAPL'] }),
    name: z.string().meta({ description: 'Name of the company', examples: ['Apple Inc'] }),
    currency: z.string().meta({ description: 'Currency of the instrument', examples: ['USD'] }),
    exchange: z
      .string()
      .meta({ description: 'Exchange where instrument is traded', examples: ['NASDAQ'] }),
    mic_code: z
      .string()
      .meta({
        description: 'Market identifier code (MIC) under ISO 10383 standard',
        examples: ['XNAS'],
      }),
    exchange_timezone: z
      .string()
      .meta({ description: 'Timezone of the exchange', examples: ['America/New_York'] }),
  })
  .meta({ description: 'Json object with request general information' })

export type GetStatistics200ResponseMeta = z.infer<typeof GetStatistics200ResponseMetaSchema>

export const GetStatistics200ResponseStatisticsValuationsMetricsSchema = z
  .object({
    market_capitalization: z
      .number()
      .meta({
        description: "Refers to the market value of the company's outstanding shares",
        examples: [2546807865344],
      })
      .exactOptional(),
    enterprise_value: z
      .number()
      .meta({
        description:
          'Refers to enterprise value (EV) of the company, often used as a more comprehensive alternative to market capitalization',
        examples: [2620597731328],
      })
      .exactOptional(),
    trailing_pe: z
      .number()
      .meta({
        description:
          'Refers to the trailing price-to-earnings (P/E). It is calculated by taking the current stock price and dividing it by the trailing earnings per share (EPS) for the past 12 months',
        examples: [30.162493],
      })
      .exactOptional(),
    forward_pe: z
      .number()
      .meta({
        description:
          'Refers to the forward price-to-earnings ratio. It is calculated by dividing the current share price by the estimated future earnings per share',
        examples: [26.982489],
      })
      .exactOptional(),
    peg_ratio: z
      .number()
      .meta({
        description:
          'The price/earnings to growth (PEG) ratio is a price-to-earnings ratio divided by the growth rate of the earnings',
        examples: [1.4],
      })
      .exactOptional(),
    price_to_sales_ttm: z
      .number()
      .meta({
        description:
          'The price-to-sales (P/S) ratio is a valuation ratio that compares the market capitalization to its revenues over the last 12 months',
        examples: [7.336227],
      })
      .exactOptional(),
    price_to_book_mrq: z
      .number()
      .meta({
        description:
          'The price-to-book (P/B) ratio is equal to the current share price divided by the book value of all shares (BVPS) over the last quarter',
        examples: [39.68831],
      })
      .exactOptional(),
    enterprise_to_revenue: z
      .number()
      .meta({
        description:
          'The enterprise value-to-revenue multiple (EV/R) is a measure that compares enterprise value to revenue',
        examples: [7.549],
      })
      .exactOptional(),
    enterprise_to_ebitda: z
      .number()
      .meta({
        description:
          'The enterprise value-to-ebitda multiple (EV/EBITDA) is a measure that compares enterprise value to EBITDA',
        examples: [23.623],
      })
      .exactOptional(),
  })
  .meta({ description: 'Valuation metrics of the company' })

export type GetStatistics200ResponseStatisticsValuationsMetrics = z.infer<
  typeof GetStatistics200ResponseStatisticsValuationsMetricsSchema
>

export const GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema = z
  .object({
    revenue_ttm: z
      .number()
      .meta({
        description: 'Refers to total revenue over the last 12 months',
        examples: [347155005440],
      })
      .exactOptional(),
    revenue_per_share_ttm: z
      .number()
      .meta({
        description: 'Refers to revenue per share over the last 12 months',
        examples: [20.61],
      })
      .exactOptional(),
    quarterly_revenue_growth: z
      .number()
      .meta({ description: 'Refers to quarterly revenue growth year over year', examples: [0.364] })
      .exactOptional(),
    gross_profit_ttm: z
      .number()
      .meta({
        description: 'Refers to gross profit over the last 12 months',
        examples: [104956000000],
      })
      .exactOptional(),
    ebitda: z
      .number()
      .meta({
        description:
          'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure; EBITDA is not calculated for banks',
        examples: [110934999040],
      })
      .exactOptional(),
    net_income_to_common_ttm: z
      .number()
      .meta({
        description: 'Refers to net income applicable to common shares over the last 12 months',
        examples: [86801997824],
      })
      .exactOptional(),
    diluted_eps_ttm: z
      .number()
      .meta({
        description: 'Refers to diluted EPS measure over the last 12 months',
        examples: [5.108],
      })
      .exactOptional(),
    quarterly_earnings_growth_yoy: z
      .number()
      .meta({
        description: 'Refers to quarterly earnings growth year over year',
        examples: [0.932],
      })
      .exactOptional(),
  })
  .meta({ description: 'Income statement information' })

export type GetStatistics200ResponseStatisticsFinancialsIncomeStatement = z.infer<
  typeof GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema
>

export const GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema = z
  .object({
    total_cash_mrq: z
      .number()
      .meta({
        description: 'Refers to total cash measure for the most recent quarter',
        examples: [61696000000],
      })
      .exactOptional(),
    total_cash_per_share_mrq: z
      .number()
      .meta({
        description: 'Refers to total cash per share measure for the most recent quarter',
        examples: [3.732],
      })
      .exactOptional(),
    total_debt_mrq: z
      .number()
      .meta({
        description: 'Refers to total debt measure for the most recent quarter',
        examples: [135491002368],
      })
      .exactOptional(),
    total_debt_to_equity_mrq: z
      .number()
      .meta({
        description: 'Refers to total debt to equity measure for the most recent quarter',
        examples: [210.782],
      })
      .exactOptional(),
    current_ratio_mrq: z
      .number()
      .meta({
        description:
          'Refers to current ratio (total assets / total liabilities) ratio for the most recent quarter',
        examples: [1.062],
      })
      .exactOptional(),
    book_value_per_share_mrq: z
      .number()
      .meta({
        description: 'Refers to book value per share (BVPS) ratio for the most recent quarter',
        examples: [3.882],
      })
      .exactOptional(),
  })
  .meta({ description: 'Balance sheet information' })

export type GetStatistics200ResponseStatisticsFinancialsBalanceSheet = z.infer<
  typeof GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema
>

export const GetStatistics200ResponseStatisticsFinancialsCashFlowSchema = z
  .object({
    operating_cash_flow_ttm: z
      .number()
      .meta({
        description: 'Refers to operating cash flow measure over the last 12 months',
        examples: [104414003200],
      })
      .exactOptional(),
    levered_free_cash_flow_ttm: z
      .number()
      .meta({
        description: 'Refers to levered free cash flow measure over the last 12 months',
        examples: [80625876992],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cash flow information' })

export type GetStatistics200ResponseStatisticsFinancialsCashFlow = z.infer<
  typeof GetStatistics200ResponseStatisticsFinancialsCashFlowSchema
>

export const GetStatistics200ResponseStatisticsFinancialsSchema = z
  .object({
    fiscal_year_ends: z
      .string()
      .meta({
        description: 'Refers to the completion of the last 12-month accounting period',
        examples: ['2020-09-26'],
      })
      .exactOptional(),
    most_recent_quarter: z
      .string()
      .meta({
        description:
          'The most recent quarter (MRQ) refers to the fiscal quarter that most recently ended',
        examples: ['2021-06-26'],
      })
      .exactOptional(),
    gross_margin: z
      .number()
      .meta({
        description:
          "The portion of a company's revenue left over after direct costs are subtracted",
        examples: [46.57807],
      })
      .exactOptional(),
    profit_margin: z
      .number()
      .meta({
        description:
          'Refers to gross profit margin. Calculated by dividing net income by sales revenue',
        examples: [0.25004],
      })
      .exactOptional(),
    operating_margin: z
      .number()
      .meta({
        description: 'Operating margin is calculated by dividing operating income by net sales',
        examples: [0.28788],
      })
      .exactOptional(),
    return_on_assets_ttm: z
      .number()
      .meta({
        description: 'Return on assets (ROA) is calculated by dividing net income by total assets',
        examples: [0.19302],
      })
      .exactOptional(),
    return_on_equity_ttm: z
      .number()
      .meta({
        description:
          "Return on equity (ROE) is calculated by dividing net income by average shareholders' equity",
        examples: [1.27125],
      })
      .exactOptional(),
    income_statement:
      GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema.exactOptional(),
    balance_sheet: GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema.exactOptional(),
    cash_flow: GetStatistics200ResponseStatisticsFinancialsCashFlowSchema.exactOptional(),
  })
  .meta({ description: 'Financial information of the company' })

export type GetStatistics200ResponseStatisticsFinancials = z.infer<
  typeof GetStatistics200ResponseStatisticsFinancialsSchema
>

export const GetStatistics200ResponseStatisticsStockStatisticsSchema = z
  .object({
    shares_outstanding: z
      .number()
      .meta({
        description: 'Refers for the shares outstanding currently held by all its shareholders',
        examples: [16530199552],
      })
      .exactOptional(),
    float_shares: z
      .number()
      .meta({
        description:
          'Refers to floating stock is the number of public shares a company has available for trading on the open market',
        examples: [16513305231],
      })
      .exactOptional(),
    avg_10_volume: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Refers to the average 10 days volume', examples: [72804757] })
      .exactOptional(),
    avg_90_volume: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Refers to the average 90 days volume', examples: [77013078] })
      .exactOptional(),
    shares_short: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Refers to the number of shares that have been shorted',
        examples: [93105968],
      })
      .exactOptional(),
    short_ratio: z
      .number()
      .meta({ description: 'Refers to short ratio measure', examples: [1.19] })
      .exactOptional(),
    short_percent_of_shares_outstanding: z
      .number()
      .meta({
        description:
          'Refers to the number of shorted shares divided by the number of shares outstanding',
        examples: [0.0056],
      })
      .exactOptional(),
    percent_held_by_insiders: z
      .number()
      .meta({
        description: 'Refers to the percentage of shares held by the company insiders',
        examples: [0.00071000005],
      })
      .exactOptional(),
    percent_held_by_institutions: z
      .number()
      .meta({
        description: 'Refers to the percentage of shares held by the institutions',
        examples: [0.58474],
      })
      .exactOptional(),
  })
  .meta({ description: 'Stock statistics of the company' })

export type GetStatistics200ResponseStatisticsStockStatistics = z.infer<
  typeof GetStatistics200ResponseStatisticsStockStatisticsSchema
>

export const GetStatistics200ResponseStatisticsStockPriceSummarySchema = z
  .object({
    fifty_two_week_low: z
      .number()
      .meta({
        description: 'Refers to the lowest price at which stock traded during a year',
        examples: [103.1],
      })
      .exactOptional(),
    fifty_two_week_high: z
      .number()
      .meta({
        description: 'Refers to the highest price at which stock traded during a year',
        examples: [157.26],
      })
      .exactOptional(),
    fifty_two_week_change: z
      .number()
      .meta({
        description: 'Refers to the change between lowest and highest prices during a year',
        examples: [0.375625],
      })
      .exactOptional(),
    beta: z
      .number()
      .meta({
        description:
          'Refers to beta measure relative to the primary benchmark (index) of the country',
        examples: [1.201965],
      })
      .exactOptional(),
    day_50_ma: z
      .number()
      .meta({ description: 'Refers to the 50-day simple moving average', examples: [148.96686] })
      .exactOptional(),
    day_200_ma: z
      .number()
      .meta({ description: 'Refers to the 200-day simple moving average', examples: [134.42506] })
      .exactOptional(),
  })
  .meta({ description: 'Stock price summary of the company' })

export type GetStatistics200ResponseStatisticsStockPriceSummary = z.infer<
  typeof GetStatistics200ResponseStatisticsStockPriceSummarySchema
>

export const GetStatistics200ResponseStatisticsDividendsAndSplitsSchema = z
  .object({
    forward_annual_dividend_rate: z
      .number()
      .meta({
        description:
          'Refers to the forward dividend yield estimation in the currency of instrument',
        examples: [0.88],
      })
      .exactOptional(),
    forward_annual_dividend_yield: z
      .number()
      .meta({
        description: 'Refers to the forward dividend yield percentage relative to stock price',
        examples: [0.0057],
      })
      .exactOptional(),
    trailing_annual_dividend_rate: z
      .number()
      .meta({
        description:
          'Refers to the trailing dividend yield rate in the currency of instrument over the last 12 months',
        examples: [0.835],
      })
      .exactOptional(),
    trailing_annual_dividend_yield: z
      .number()
      .meta({
        description: 'Refers to the trailing dividend yield percentage relative to stock price',
        examples: [0.0053832764],
      })
      .exactOptional(),
    '5_year_average_dividend_yield': z
      .number()
      .meta({ description: 'Refers to the average 5 years dividend yield', examples: [1.27] })
      .exactOptional(),
    payout_ratio: z
      .number()
      .meta({
        description:
          'Refers to payout ratio, showing the proportion of earnings a company pays its shareholders in the form of dividends',
        examples: [0.16309999],
      })
      .exactOptional(),
    dividend_frequency: z
      .string()
      .meta({
        description: 'Refers to how often a stock or fund pays dividends',
        examples: ['Quarterly'],
      })
      .exactOptional(),
    dividend_date: z
      .string()
      .meta({ description: 'Refers to the last dividend payout date', examples: ['2021-08-12'] })
      .exactOptional(),
    ex_dividend_date: z
      .string()
      .meta({ description: 'Refers to the last ex-dividend payout date', examples: ['2021-08-06'] })
      .exactOptional(),
    last_split_factor: z
      .string()
      .meta({ description: 'Specification of the last split event', examples: ['4-for-1 split'] })
      .exactOptional(),
    last_split_date: z
      .string()
      .meta({ description: 'Refers for the last split date', examples: ['2020-08-31'] })
      .exactOptional(),
  })
  .meta({ description: 'Dividends and splits information of the company' })

export type GetStatistics200ResponseStatisticsDividendsAndSplits = z.infer<
  typeof GetStatistics200ResponseStatisticsDividendsAndSplitsSchema
>

export const GetStatistics200ResponseStatisticsSchema = z
  .object({
    valuations_metrics: GetStatistics200ResponseStatisticsValuationsMetricsSchema.exactOptional(),
    financials: GetStatistics200ResponseStatisticsFinancialsSchema.exactOptional(),
    stock_statistics: GetStatistics200ResponseStatisticsStockStatisticsSchema.exactOptional(),
    stock_price_summary: GetStatistics200ResponseStatisticsStockPriceSummarySchema.exactOptional(),
    dividends_and_splits:
      GetStatistics200ResponseStatisticsDividendsAndSplitsSchema.exactOptional(),
  })
  .meta({ description: 'Statistics of the company' })

export type GetStatistics200ResponseStatistics = z.infer<
  typeof GetStatistics200ResponseStatisticsSchema
>

export const GetStatistics200ResponseSchema = z.object({
  meta: GetStatistics200ResponseMetaSchema,
  statistics: GetStatistics200ResponseStatisticsSchema,
})

export type GetStatistics200Response = z.infer<typeof GetStatistics200ResponseSchema>

export const GetTimeSeriesStdDev200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['STDDEV - Standard Deviation'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
    sd: z
      .number()
      .meta({ description: 'The standard deviation applied in the calculation', examples: [2] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesStdDev200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesStdDev200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStdDev200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesStdDev200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesStdDev200ResponseMeta = z.infer<
  typeof GetTimeSeriesStdDev200ResponseMetaSchema
>

export const GetTimeSeriesStdDev200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  stddev: z.string().meta({ description: 'Standard Deviation value', examples: ['0.86613'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesStdDev200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesStdDev200ResponseValuesInnerSchema
>

export const GetTimeSeriesStdDev200ResponseSchema = z.object({
  meta: GetTimeSeriesStdDev200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesStdDev200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesStdDev200Response = z.infer<typeof GetTimeSeriesStdDev200ResponseSchema>

export const GetTimeSeriesStoch200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['STOCH - Stochastic Oscillator'],
      }),
    fast_k_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period for the fast %K line in the Stochastic Oscillator',
        examples: [14],
      }),
    slow_k_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period for the slow %K line in the Stochastic Oscillator',
        examples: [1],
      }),
    slow_d_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period for the slow %D line in the Stochastic Oscillator',
        examples: [3],
      }),
    slow_kma_type: z
      .string()
      .meta({ description: 'The type of slow %K Moving Average used', examples: ['SMA'] }),
    slow_dma_type: z
      .string()
      .meta({ description: 'The type of slow Displaced Moving Average used', examples: ['SMA'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesStoch200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesStoch200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStoch200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesStoch200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesStoch200ResponseMeta = z.infer<
  typeof GetTimeSeriesStoch200ResponseMetaSchema
>

export const GetTimeSeriesStoch200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  slow_k: z.string().meta({ description: 'slow_k value', examples: ['11.35168'] }),
  slow_d: z.string().meta({ description: 'slow_d value', examples: ['7.5293'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesStoch200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesStoch200ResponseValuesInnerSchema
>

export const GetTimeSeriesStoch200ResponseSchema = z.object({
  meta: GetTimeSeriesStoch200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesStoch200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesStoch200Response = z.infer<typeof GetTimeSeriesStoch200ResponseSchema>

export const GetTimeSeriesStochF200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['STOCHF - Stochastic Fast'],
      }),
    fast_k_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The fast_k period used for calculation in the indicator',
        examples: [14],
      }),
    fast_d_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The fast_d period used for calculation in the indicator',
        examples: [3],
      }),
    fast_dma_type: z
      .string()
      .meta({ description: 'The type of fast Displaced Moving Average used', examples: ['SMA'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesStochF200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesStochF200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStochF200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesStochF200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesStochF200ResponseMeta = z.infer<
  typeof GetTimeSeriesStochF200ResponseMetaSchema
>

export const GetTimeSeriesStochF200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  fast_k: z.string().meta({ description: 'fast_k value', examples: ['11.35168'] }),
  fast_d: z.string().meta({ description: 'fast_d value', examples: ['7.5293'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesStochF200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesStochF200ResponseValuesInnerSchema
>

export const GetTimeSeriesStochF200ResponseSchema = z.object({
  meta: GetTimeSeriesStochF200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesStochF200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesStochF200Response = z.infer<typeof GetTimeSeriesStochF200ResponseSchema>

export const GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['STOCHRSI - Stochastic RSI'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    rsi_length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Length of period for calculating the RSI component', examples: [14] }),
    stoch_length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Period length for computing the stochastic oscillator of the RSI',
        examples: [14],
      }),
    k_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Period for smoothing the %K line', examples: [3] }),
    d_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Period for smoothing the %D line, which is a moving average of %K',
        examples: [3],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesStochRsi200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesStochRsi200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesStochRsi200ResponseMeta = z.infer<
  typeof GetTimeSeriesStochRsi200ResponseMetaSchema
>

export const GetTimeSeriesStochRsi200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  k: z.string().meta({ description: 'K value', examples: ['100.0'] }),
  d: z.string().meta({ description: 'D value', examples: ['33.33333'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesStochRsi200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesStochRsi200ResponseValuesInnerSchema
>

export const GetTimeSeriesStochRsi200ResponseSchema = z.object({
  meta: GetTimeSeriesStochRsi200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesStochRsi200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesStochRsi200Response = z.infer<
  typeof GetTimeSeriesStochRsi200ResponseSchema
>

export const GetStocks200ResponseSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Count', examples: [100] }),
  data: z.array(StocksResponseItemSchema).meta({ description: 'List of stock instruments' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetStocks200Response = z.infer<typeof GetStocks200ResponseSchema>

export const GetTimeSeriesSub200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['SUB - Arithmetic Subtraction'],
      }),
    series_type_1: z
      .string()
      .meta({
        description: 'First price data type on which technical indicator is calculated',
        examples: ['open'],
      }),
    series_type_2: z
      .string()
      .meta({
        description: 'Second price data type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesSub200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesSub200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSub200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesSub200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesSub200ResponseMeta = z.infer<typeof GetTimeSeriesSub200ResponseMetaSchema>

export const GetTimeSeriesSub200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  sub: z.string().meta({ description: 'SUB value', examples: ['0.404'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesSub200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesSub200ResponseValuesInnerSchema
>

export const GetTimeSeriesSub200ResponseSchema = z.object({
  meta: GetTimeSeriesSub200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesSub200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesSub200Response = z.infer<typeof GetTimeSeriesSub200ResponseSchema>

export const GetTimeSeriesSum200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['SUM - Summation'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesSum200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesSum200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSum200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesSum200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesSum200ResponseMeta = z.infer<typeof GetTimeSeriesSum200ResponseMetaSchema>

export const GetTimeSeriesSum200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  sum: z.string().meta({ description: 'Sum value', examples: ['1812.70842'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesSum200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesSum200ResponseValuesInnerSchema
>

export const GetTimeSeriesSum200ResponseSchema = z.object({
  meta: GetTimeSeriesSum200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesSum200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesSum200Response = z.infer<typeof GetTimeSeriesSum200ResponseSchema>

export const GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['SUPERTREND - SuperTrend Indicator'],
      }),
    period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The period used for calculation in the indicator', examples: [10] }),
    multiplier: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: "The factor used to adjust the indicator's sensitivity",
        examples: [3],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesSuperTrend200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSuperTrend200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesSuperTrend200ResponseMeta = z.infer<
  typeof GetTimeSeriesSuperTrend200ResponseMetaSchema
>

export const GetTimeSeriesSuperTrend200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  supertrend: z.string().meta({ description: 'SuperTrend value', examples: ['201.56432'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesSuperTrend200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesSuperTrend200ResponseValuesInnerSchema
>

export const GetTimeSeriesSuperTrend200ResponseSchema = z.object({
  meta: GetTimeSeriesSuperTrend200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesSuperTrend200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesSuperTrend200Response = z.infer<
  typeof GetTimeSeriesSuperTrend200ResponseSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['SUPERTREND_HEIKINASHICANDLES - SuperTrendHeikinAshiCandles Indicator'],
      }),
    period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The period used for calculation in the indicator', examples: [10] }),
    multiplier: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The multiplier used for calculation in the indicator', examples: [3] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({
      indicator:
        GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema.exactOptional(),
    }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMeta = z.infer<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  supertrend: z.string().meta({ description: 'SuperTrend value', examples: ['201.66713'] }),
  heikinhighs: z.string().meta({ description: 'Heikin-Ashi high values', examples: ['201.25599'] }),
  heikinopens: z.string().meta({ description: 'Heikin-Ashi open values', examples: ['200.9825'] }),
  heikincloses: z
    .string()
    .meta({ description: 'Heikin-Ashi close values', examples: ['201.02449'] }),
  heikinlows: z.string().meta({ description: 'Heikin-Ashi low values', examples: ['200.85199'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema
>

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema = z.object({
  meta: GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesSuperTrendHeikinAshiCandles200Response = z.infer<
  typeof GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema
>

export const GetSymbolSearch200ResponseSchema = z.object({
  data: z
    .array(SymbolSearchResponseItemSchema)
    .meta({ description: 'List of symbols matching the search criteria' }),
  status: z.string().meta({ description: 'Status of the response', examples: ['ok'] }),
})

export type GetSymbolSearch200Response = z.infer<typeof GetSymbolSearch200ResponseSchema>

export const GetTimeSeriesT3ma200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['T3MA - Triple Exponential Moving Average'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
    v_factor: z
      .number()
      .meta({
        description: "The factor used to adjust the indicator's volatility",
        examples: [0.7],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesT3ma200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesT3ma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesT3ma200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesT3ma200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesT3ma200ResponseMeta = z.infer<
  typeof GetTimeSeriesT3ma200ResponseMetaSchema
>

export const GetTimeSeriesT3ma200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  t3ma: z.string().meta({ description: 'T3MA value', examples: ['201.56277'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesT3ma200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesT3ma200ResponseValuesInnerSchema
>

export const GetTimeSeriesT3ma200ResponseSchema = z.object({
  meta: GetTimeSeriesT3ma200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesT3ma200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesT3ma200Response = z.infer<typeof GetTimeSeriesT3ma200ResponseSchema>

export const GetTaxInfo200ResponseMetaSchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description: 'The ticker symbol of an instrument for which data was requested',
        examples: ['SKYQ'],
      }),
    name: z.string().meta({ description: 'The instrument name', examples: ['Sky Quarry Inc.'] }),
    exchange: z
      .string()
      .meta({
        description: 'The exchange name where the instrument is traded',
        examples: ['NASDAQ'],
      }),
    mic_code: z
      .string()
      .meta({
        description:
          'The Market Identifier Code (MIC) of the exchange where the instrument is traded',
        examples: ['XNCM'],
      }),
    country: z
      .string()
      .meta({ description: 'The instrument country name', examples: ['United States'] }),
  })
  .meta({ description: 'Metadata about the requested instrument' })

export type GetTaxInfo200ResponseMeta = z.infer<typeof GetTaxInfo200ResponseMetaSchema>

export const GetTaxInfo200ResponseDataSchema = z
  .object({
    tax_indicator: z
      .string()
      .meta({
        description:
          'The instrument tax indicator, can be `null`, `us_1446f`, `spanish_ftt`, `uk_stamp_duty`, `hk_stamp_duty`, `french_ftt` or `italian_ftt`',
        examples: ['us_1446f'],
      }),
  })
  .meta({
    description: 'Tax information data containing the tax indicator for the requested instrument',
  })

export type GetTaxInfo200ResponseData = z.infer<typeof GetTaxInfo200ResponseDataSchema>

export const GetTaxInfo200ResponseSchema = z.object({
  meta: GetTaxInfo200ResponseMetaSchema,
  data: GetTaxInfo200ResponseDataSchema,
  status: z
    .string()
    .meta({ description: 'The status of the request, e.g., `ok`, `error`', examples: ['ok'] }),
})

export type GetTaxInfo200Response = z.infer<typeof GetTaxInfo200ResponseSchema>

export const GetTechnicalIndicators200ResponseDataValueSchema = z.object({
  enable: z
    .boolean()
    .meta({
      description:
        'If the indicator is tested, approved and is recommended for use returns <code>true</code>, otherwise returns <code>false</code>',
      examples: [true],
    }),
  full_name: z
    .string()
    .meta({
      description: 'Full indicator name',
      examples: ['Moving Average Convergence Divergence'],
    }),
  description: z
    .string()
    .meta({
      description: 'Brief description of the indicator',
      examples: ['Moving Average Convergence Divergence(MACD) is ...'],
    }),
  type: z
    .string()
    .meta({
      description: 'Group to which indicator belongs to',
      examples: ['Momentum Indicators'],
    }),
  overlay: z
    .boolean()
    .meta({
      description:
        'If indicator should be plotted over price bars returns <code>true</code>, otherwise returns <code>false</code>',
      examples: [false],
    }),
  output_values: TechnicalIndicatorsResponseMacdOutputValuesSchema.exactOptional(),
  parameters: TechnicalIndicatorsResponseMacdParametersSchema.exactOptional(),
  tinting: TechnicalIndicatorsResponseMacdTintingSchema.exactOptional(),
})

export type GetTechnicalIndicators200ResponseDataValue = z.infer<
  typeof GetTechnicalIndicators200ResponseDataValueSchema
>

export const GetTechnicalIndicators200ResponseSchema = z.object({
  data: z
    .record(z.string(), GetTechnicalIndicators200ResponseDataValueSchema)
    .meta({ description: 'Map of technical indicators available at Twelve Data API' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTechnicalIndicators200Response = z.infer<
  typeof GetTechnicalIndicators200ResponseSchema
>

export const GetTimeSeriesTema200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['TEMA - Triple Exponential Moving Average'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesTema200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesTema200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTema200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesTema200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesTema200ResponseMeta = z.infer<
  typeof GetTimeSeriesTema200ResponseMetaSchema
>

export const GetTimeSeriesTema200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  tema: z.string().meta({ description: 'TEMA value', examples: ['200.83136'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesTema200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesTema200ResponseValuesInnerSchema
>

export const GetTimeSeriesTema200ResponseSchema = z.object({
  meta: GetTimeSeriesTema200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesTema200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesTema200Response = z.infer<typeof GetTimeSeriesTema200ResponseSchema>

export const GetTimeSeries200ResponseMetaSchema = z
  .object({
    symbol: z
      .string()
      .meta({
        description: 'The ticker symbol of an instrument for which data was requested.',
        examples: ['AAPL'],
      }),
    interval: z
      .string()
      .meta({ description: 'The time gap between consecutive data points.', examples: ['1min'] }),
    currency: z
      .string()
      .meta({ description: 'The currency of a traded instrument.', examples: ['USD'] })
      .exactOptional(),
    exchange_timezone: z
      .string()
      .meta({
        description: 'The timezone of the exchange where the instrument is traded.',
        examples: ['America/New_York'],
      })
      .exactOptional(),
    exchange: z
      .string()
      .meta({
        description: 'The exchange name where the instrument is traded.',
        examples: ['NASDAQ'],
      })
      .exactOptional(),
    mic_code: z
      .string()
      .meta({
        description:
          'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
        examples: ['XNAS'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The asset class to which the instrument belongs.',
        examples: ['Common Stock'],
      }),
  })
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeries200ResponseMeta = z.infer<typeof GetTimeSeries200ResponseMetaSchema>

export const GetTimeSeries200ResponseSchema = z.object({
  meta: GetTimeSeries200ResponseMetaSchema,
  values: z.array(TimeSeriesItemSchema).meta({ description: 'List of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeries200Response = z.infer<typeof GetTimeSeries200ResponseSchema>

export const GetTimeSeriesCross200ResponseSchema = z.object({
  meta: CrossMetaSchema,
  values: z
    .array(TimeSeriesCrossItemSchema)
    .meta({ description: 'Array of time series data points' }),
})

export type GetTimeSeriesCross200Response = z.infer<typeof GetTimeSeriesCross200ResponseSchema>

export const GetTimeSeriesTRange200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['TRANGE - True Range'] }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesTRange200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesTRange200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTRange200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesTRange200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'json object with request general information' })

export type GetTimeSeriesTRange200ResponseMeta = z.infer<
  typeof GetTimeSeriesTRange200ResponseMetaSchema
>

export const GetTimeSeriesTRange200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  trange: z.string().meta({ description: 'trange value', examples: ['0.404'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesTRange200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesTRange200ResponseValuesInnerSchema
>

export const GetTimeSeriesTRange200ResponseSchema = z.object({
  meta: GetTimeSeriesTRange200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesTRange200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesTRange200Response = z.infer<typeof GetTimeSeriesTRange200ResponseSchema>

export const GetTimeSeriesTrima200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['TRIMA - Triangular Moving Average'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesTrima200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesTrima200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTrima200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesTrima200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesTrima200ResponseMeta = z.infer<
  typeof GetTimeSeriesTrima200ResponseMetaSchema
>

export const GetTimeSeriesTrima200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  trima: z.string().meta({ description: 'TRIMA value', examples: ['201.36415'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesTrima200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesTrima200ResponseValuesInnerSchema
>

export const GetTimeSeriesTrima200ResponseSchema = z.object({
  meta: GetTimeSeriesTrima200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesTrima200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesTrima200Response = z.infer<typeof GetTimeSeriesTrima200ResponseSchema>

export const GetTimeSeriesTsf200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['TSF - Time Series Forecast'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesTsf200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesTsf200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTsf200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesTsf200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesTsf200ResponseMeta = z.infer<typeof GetTimeSeriesTsf200ResponseMetaSchema>

export const GetTimeSeriesTsf200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  tsf: z.string().meta({ description: 'TSF value', examples: ['200.63858'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesTsf200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesTsf200ResponseValuesInnerSchema
>

export const GetTimeSeriesTsf200ResponseSchema = z.object({
  meta: GetTimeSeriesTsf200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesTsf200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesTsf200Response = z.infer<typeof GetTimeSeriesTsf200ResponseSchema>

export const GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['TYPPRICE - Typical Price'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesTypPrice200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesTypPrice200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesTypPrice200ResponseMeta = z.infer<
  typeof GetTimeSeriesTypPrice200ResponseMetaSchema
>

export const GetTimeSeriesTypPrice200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  typprice: z.string().meta({ description: 'typprice value', examples: ['201.05266'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesTypPrice200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesTypPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesTypPrice200ResponseSchema = z.object({
  meta: GetTimeSeriesTypPrice200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesTypPrice200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesTypPrice200Response = z.infer<
  typeof GetTimeSeriesTypPrice200ResponseSchema
>

export const GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['ULTOSC - Ultimate Oscillator'],
      }),
    time_period_1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The first time period used for calculation in the indicator',
        examples: [7],
      }),
    time_period_2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The second time period used for calculation in the indicator',
        examples: [14],
      }),
    time_period_3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The third time period used for calculation in the indicator',
        examples: [28],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesUltOsc200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesUltOsc200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesUltOsc200ResponseMeta = z.infer<
  typeof GetTimeSeriesUltOsc200ResponseMetaSchema
>

export const GetTimeSeriesUltOsc200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  ultosc: z.string().meta({ description: 'Ultimate Oscillator value', examples: ['25.17927'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesUltOsc200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesUltOsc200ResponseValuesInnerSchema
>

export const GetTimeSeriesUltOsc200ResponseSchema = z.object({
  meta: GetTimeSeriesUltOsc200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesUltOsc200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesUltOsc200Response = z.infer<typeof GetTimeSeriesUltOsc200ResponseSchema>

export const GetTimeSeriesVar200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['VAR - Variance'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesVar200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesVar200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesVar200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesVar200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesVar200ResponseMeta = z.infer<typeof GetTimeSeriesVar200ResponseMetaSchema>

export const GetTimeSeriesVar200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  var: z.string().meta({ description: 'VAR value', examples: ['0.18755'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesVar200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesVar200ResponseValuesInnerSchema
>

export const GetTimeSeriesVar200ResponseSchema = z.object({
  meta: GetTimeSeriesVar200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesVar200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesVar200Response = z.infer<typeof GetTimeSeriesVar200ResponseSchema>

export const GetTimeSeriesVwap200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['VWAP - Volume Weighted Average Price'],
      }),
    sd_time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Standard deviation time period' })
      .exactOptional(),
    sd: z.number().meta({ description: 'Standard deviation value' }).exactOptional(),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesVwap200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesVwap200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesVwap200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesVwap200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesVwap200ResponseMeta = z.infer<
  typeof GetTimeSeriesVwap200ResponseMetaSchema
>

export const GetTimeSeriesVwap200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  vwap_lower: z
    .string()
    .meta({ description: 'VWAP lower value', examples: ['201.05266'] })
    .exactOptional(),
  vwap: z.string().meta({ description: 'VWAP value', examples: ['201.05266'] }),
  vwap_upper: z
    .string()
    .meta({ description: 'VWAP upper value', examples: ['201.05266'] })
    .exactOptional(),
})

export type GetTimeSeriesVwap200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesVwap200ResponseValuesInnerSchema
>

export const GetTimeSeriesVwap200ResponseSchema = z.object({
  meta: GetTimeSeriesVwap200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesVwap200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesVwap200Response = z.infer<typeof GetTimeSeriesVwap200ResponseSchema>

export const GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['WCLPRICE - Weighted Close Price'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesWclPrice200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWclPrice200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesWclPrice200ResponseMeta = z.infer<
  typeof GetTimeSeriesWclPrice200ResponseMetaSchema
>

export const GetTimeSeriesWclPrice200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  wclprice: z.string().meta({ description: 'wclprice value', examples: ['201.052'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesWclPrice200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesWclPrice200ResponseValuesInnerSchema
>

export const GetTimeSeriesWclPrice200ResponseSchema = z.object({
  meta: GetTimeSeriesWclPrice200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesWclPrice200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesWclPrice200Response = z.infer<
  typeof GetTimeSeriesWclPrice200ResponseSchema
>

export const GetTimeSeriesWillR200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['WILLR - Williams %R'] }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesWillR200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesWillR200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWillR200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesWillR200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesWillR200ResponseMeta = z.infer<
  typeof GetTimeSeriesWillR200ResponseMetaSchema
>

export const GetTimeSeriesWillR200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  willr: z.string().meta({ description: 'Williams %R value', examples: ['-84.8916'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesWillR200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesWillR200ResponseValuesInnerSchema
>

export const GetTimeSeriesWillR200ResponseSchema = z.object({
  meta: GetTimeSeriesWillR200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesWillR200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesWillR200Response = z.infer<typeof GetTimeSeriesWillR200ResponseSchema>

export const GetTimeSeriesWma200ResponseMetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['WMA - Weighted Moving Average'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
    time_period: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The time period used for calculation in the indicator',
        examples: [9],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type GetTimeSeriesWma200ResponseMetaIndicator = z.infer<
  typeof GetTimeSeriesWma200ResponseMetaIndicatorSchema
>

export const GetTimeSeriesWma200ResponseMetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: GetTimeSeriesWma200ResponseMetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type GetTimeSeriesWma200ResponseMeta = z.infer<typeof GetTimeSeriesWma200ResponseMetaSchema>

export const GetTimeSeriesWma200ResponseValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2019-08-09 15:59:00'],
    }),
  wma: z.string().meta({ description: 'WMA value', examples: ['201.20579'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type GetTimeSeriesWma200ResponseValuesInner = z.infer<
  typeof GetTimeSeriesWma200ResponseValuesInnerSchema
>

export const GetTimeSeriesWma200ResponseSchema = z.object({
  meta: GetTimeSeriesWma200ResponseMetaSchema,
  values: z
    .array(GetTimeSeriesWma200ResponseValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type GetTimeSeriesWma200Response = z.infer<typeof GetTimeSeriesWma200ResponseSchema>

export const InlineObjectSchema = z.object({
  data: z
    .array(GetAssetsResponseItemSchema)
    .meta({ description: 'List of assets with their details' }),
})

export type InlineObject = z.infer<typeof InlineObjectSchema>

export const InlineObject1Schema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Count', examples: [100] }),
  data: z.array(IndexSchema).meta({ description: 'List of indices' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject1 = z.infer<typeof InlineObject1Schema>

export const InlineObject2ExpensesSchema = z.object({
  expense_ratio_gross: z.number().exactOptional(),
  expense_ratio_net: z.number().exactOptional(),
})

export type InlineObject2Expenses = z.infer<typeof InlineObject2ExpensesSchema>

export const InlineObject2MinimumsSchema = z.object({
  additional_investment: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  additional_ira_investment: z.object({}).exactOptional(),
  initial_investment: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  initial_ira_investment: z.object({}).exactOptional(),
})

export type InlineObject2Minimums = z.infer<typeof InlineObject2MinimumsSchema>

export const InlineObject2PricingSchema = z.object({
  '12_month_high': z.number().exactOptional(),
  '12_month_low': z.number().exactOptional(),
  last_month: z.number().exactOptional(),
  nav: z.number().exactOptional(),
})

export type InlineObject2Pricing = z.infer<typeof InlineObject2PricingSchema>

export const InlineObject2Schema = z.object({
  brokerages: z.array(z.string()).exactOptional(),
  expenses: InlineObject2ExpensesSchema.exactOptional(),
  minimums: InlineObject2MinimumsSchema.exactOptional(),
  pricing: InlineObject2PricingSchema.exactOptional(),
})

export type InlineObject2 = z.infer<typeof InlineObject2Schema>

export const InlineObject3Schema = z.object({
  performance_rating: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  return_rating: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  risk_rating: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type InlineObject3 = z.infer<typeof InlineObject3Schema>

export const InlineObject4Schema = z.object({
  corporate_aum: z.number().exactOptional(),
  corporate_esg_pillars: z.record(z.string(), z.number()).exactOptional(),
  score: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sustainable_investment: z.boolean().exactOptional(),
})

export type InlineObject4 = z.infer<typeof InlineObject4Schema>

export const InlineObject5Schema = z.object({
  calls: z.array(OptionSideSchema).exactOptional(),
  puts: z.array(OptionSideSchema).exactOptional(),
})

export type InlineObject5 = z.infer<typeof InlineObject5Schema>

export const InlineObject6Schema = z.object({ dates: z.array(z.string()).exactOptional() })

export type InlineObject6 = z.infer<typeof InlineObject6Schema>

export const InlineObject7Schema = z.object({
  data: z.array(StockExchangeSchema),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject7 = z.infer<typeof InlineObject7Schema>

export const InlineObject8MetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['ACOS - Arccosine'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['open'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type InlineObject8MetaIndicator = z.infer<typeof InlineObject8MetaIndicatorSchema>

export const InlineObject8MetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: InlineObject8MetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type InlineObject8Meta = z.infer<typeof InlineObject8MetaSchema>

export const InlineObject8ValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-30 02:08:00'],
    }),
  acos: z.string().meta({ description: 'ACOS value', examples: ['12.345'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type InlineObject8ValuesInner = z.infer<typeof InlineObject8ValuesInnerSchema>

export const InlineObject8Schema = z.object({
  meta: InlineObject8MetaSchema,
  values: z
    .array(InlineObject8ValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject8 = z.infer<typeof InlineObject8Schema>

export const InlineObject9MetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['ASIN - Arcsine'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type InlineObject9MetaIndicator = z.infer<typeof InlineObject9MetaIndicatorSchema>

export const InlineObject9MetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: InlineObject9MetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type InlineObject9Meta = z.infer<typeof InlineObject9MetaSchema>

export const InlineObject9ValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 16:05:00'],
    }),
  asin: z.string().meta({ description: 'ASIN value', examples: ['12.345'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type InlineObject9ValuesInner = z.infer<typeof InlineObject9ValuesInnerSchema>

export const InlineObject9Schema = z.object({
  meta: InlineObject9MetaSchema,
  values: z
    .array(InlineObject9ValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject9 = z.infer<typeof InlineObject9Schema>

export const InlineObject10MetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['ATAN - Arctan'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type InlineObject10MetaIndicator = z.infer<typeof InlineObject10MetaIndicatorSchema>

export const InlineObject10MetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: InlineObject10MetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type InlineObject10Meta = z.infer<typeof InlineObject10MetaSchema>

export const InlineObject10ValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 16:52:00'],
    }),
  atan: z.string().meta({ description: 'ATAN value', examples: ['1.57079'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type InlineObject10ValuesInner = z.infer<typeof InlineObject10ValuesInnerSchema>

export const InlineObject10Schema = z.object({
  meta: InlineObject10MetaSchema,
  values: z
    .array(InlineObject10ValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject10 = z.infer<typeof InlineObject10Schema>

export const InlineObject11MetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['COS - Cosine'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type InlineObject11MetaIndicator = z.infer<typeof InlineObject11MetaIndicatorSchema>

export const InlineObject11MetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: InlineObject11MetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type InlineObject11Meta = z.infer<typeof InlineObject11MetaSchema>

export const InlineObject11ValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 16:55:00'],
    }),
  cos: z.string().meta({ description: 'COS value', examples: ['-0.25043722'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type InlineObject11ValuesInner = z.infer<typeof InlineObject11ValuesInnerSchema>

export const InlineObject11Schema = z.object({
  meta: InlineObject11MetaSchema,
  values: z
    .array(InlineObject11ValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject11 = z.infer<typeof InlineObject11Schema>

export const InlineObject12MetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['COSH - Hyperbolic Cosine'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type InlineObject12MetaIndicator = z.infer<typeof InlineObject12MetaIndicatorSchema>

export const InlineObject12MetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: InlineObject12MetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type InlineObject12Meta = z.infer<typeof InlineObject12MetaSchema>

export const InlineObject12ValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 17:01:00'],
    }),
  cosh: z.string().meta({ description: 'COSH value', examples: ['+Inf'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type InlineObject12ValuesInner = z.infer<typeof InlineObject12ValuesInnerSchema>

export const InlineObject12Schema = z.object({
  meta: InlineObject12MetaSchema,
  values: z
    .array(InlineObject12ValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject12 = z.infer<typeof InlineObject12Schema>

export const InlineObject13MetaIndicatorSchema = z.object({
  ma_type: z.string().exactOptional(),
  max_period: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  min_period: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  periods: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  series_type: z.string().exactOptional(),
})

export type InlineObject13MetaIndicator = z.infer<typeof InlineObject13MetaIndicatorSchema>

export const InlineObject13MetaSchema = z.intersection(
  TimeSeriesIndicatorMetaSchema,
  z.object({ indicator: InlineObject13MetaIndicatorSchema.exactOptional() }),
)

export type InlineObject13Meta = z.infer<typeof InlineObject13MetaSchema>

export const InlineObject13ValuesInnerSchema = z.object({
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
  datetime: z.string().exactOptional(),
  mavp: z.string().exactOptional(),
})

export type InlineObject13ValuesInner = z.infer<typeof InlineObject13ValuesInnerSchema>

export const InlineObject13Schema = z.object({
  meta: InlineObject13MetaSchema.exactOptional(),
  values: z.array(InlineObject13ValuesInnerSchema).exactOptional(),
})

export type InlineObject13 = z.infer<typeof InlineObject13Schema>

export const InlineObject14MetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['SIN - Sine'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type InlineObject14MetaIndicator = z.infer<typeof InlineObject14MetaIndicatorSchema>

export const InlineObject14MetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: InlineObject14MetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type InlineObject14Meta = z.infer<typeof InlineObject14MetaSchema>

export const InlineObject14ValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 17:05:00'],
    }),
  sin: z.string().meta({ description: 'SIN value', examples: ['-0.87641625'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type InlineObject14ValuesInner = z.infer<typeof InlineObject14ValuesInnerSchema>

export const InlineObject14Schema = z.object({
  meta: InlineObject14MetaSchema,
  values: z
    .array(InlineObject14ValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject14 = z.infer<typeof InlineObject14Schema>

export const InlineObject15MetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['SINH - Hyperbolic Sine'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type InlineObject15MetaIndicator = z.infer<typeof InlineObject15MetaIndicatorSchema>

export const InlineObject15MetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: InlineObject15MetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type InlineObject15Meta = z.infer<typeof InlineObject15MetaSchema>

export const InlineObject15ValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 17:08:00'],
    }),
  sinh: z.string().meta({ description: 'SINH value', examples: ['+Inf'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type InlineObject15ValuesInner = z.infer<typeof InlineObject15ValuesInnerSchema>

export const InlineObject15Schema = z.object({
  meta: InlineObject15MetaSchema,
  values: z
    .array(InlineObject15ValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject15 = z.infer<typeof InlineObject15Schema>

export const InlineObject16MetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the technical indicator', examples: ['TAN - Tangent'] }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type InlineObject16MetaIndicator = z.infer<typeof InlineObject16MetaIndicatorSchema>

export const InlineObject16MetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: InlineObject16MetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type InlineObject16Meta = z.infer<typeof InlineObject16MetaSchema>

export const InlineObject16ValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 13:12:00'],
    }),
  tan: z.string().meta({ description: 'TAN value', examples: ['-1.29151'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type InlineObject16ValuesInner = z.infer<typeof InlineObject16ValuesInnerSchema>

export const InlineObject16Schema = z.object({
  meta: InlineObject16MetaSchema,
  values: z
    .array(InlineObject16ValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject16 = z.infer<typeof InlineObject16Schema>

export const InlineObject17MetaIndicatorSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Name of the technical indicator',
        examples: ['TANH - Hyperbolic Tangent'],
      }),
    series_type: z
      .string()
      .meta({
        description: 'Price type on which technical indicator is calculated',
        examples: ['close'],
      }),
  })
  .meta({ description: 'Technical indicator information' })

export type InlineObject17MetaIndicator = z.infer<typeof InlineObject17MetaIndicatorSchema>

export const InlineObject17MetaSchema = z
  .intersection(
    TimeSeriesIndicatorMetaSchema,
    z.object({ indicator: InlineObject17MetaIndicatorSchema.exactOptional() }),
  )
  .meta({ description: 'Json object with request general information' })

export type InlineObject17Meta = z.infer<typeof InlineObject17MetaSchema>

export const InlineObject17ValuesInnerSchema = z.object({
  datetime: z
    .string()
    .meta({
      description:
        'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
      examples: ['2025-05-29 13:16:00'],
    }),
  tanh: z.string().meta({ description: 'TANH value', examples: ['1'] }),
  open: z
    .string()
    .meta({
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73500'],
    })
    .exactOptional(),
  high: z
    .string()
    .meta({
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.86000'],
    })
    .exactOptional(),
  low: z
    .string()
    .meta({
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.73000'],
    })
    .exactOptional(),
  close: z
    .string()
    .meta({
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
      examples: ['148.85001'],
    })
    .exactOptional(),
  volume: z
    .string()
    .meta({
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
      examples: ['624277'],
    })
    .exactOptional(),
})

export type InlineObject17ValuesInner = z.infer<typeof InlineObject17ValuesInnerSchema>

export const InlineObject17Schema = z.object({
  meta: InlineObject17MetaSchema,
  values: z
    .array(InlineObject17ValuesInnerSchema)
    .meta({ description: 'Array of time series data points' }),
  status: z.string().meta({ description: 'Response status', examples: ['ok'] }),
})

export type InlineObject17 = z.infer<typeof InlineObject17Schema>

export const IntervalEnumSchema = z.enum([
  '1min',
  '5min',
  '15min',
  '30min',
  '45min',
  '1h',
  '2h',
  '4h',
  '8h',
  '1day',
  '1week',
  '1month',
])

export type IntervalEnum = z.infer<typeof IntervalEnumSchema>

export const TypeEnumSchema = z.enum([
  'American Depositary Receipt',
  'Bond',
  'Bond Fund',
  'Closed-end Fund',
  'Common Stock',
  'Depositary Receipt',
  'Digital Currency',
  'ETF',
  'Exchange-Traded Note',
  'Global Depositary Receipt',
  'Limited Partnership',
  'Mutual Fund',
  'Physical Currency',
  'Preferred Stock',
  'REIT',
  'Right',
  'Structured Product',
  'Trust',
  'Unit',
  'Warrant',
])

export type TypeEnum = z.infer<typeof TypeEnumSchema>

export const OrderEnumSchema = z.enum(['asc', 'desc']).default('desc')

export type OrderEnum = z.infer<typeof OrderEnumSchema>

export const FormatEnumSchema = z.enum(['JSON', 'CSV']).default('JSON')

export type FormatEnum = z.infer<typeof FormatEnumSchema>

export const AdjustEnumSchema = z.enum(['all', 'splits', 'dividends', 'none']).default('splits')

export type AdjustEnum = z.infer<typeof AdjustEnumSchema>

export const SeriesTypeEnumSchema = z
  .enum(['close', 'open', 'high', 'low', 'volume'])
  .default('open')

export type SeriesTypeEnum = z.infer<typeof SeriesTypeEnumSchema>

export const RatingChangeEnumSchema = z.enum([
  'Maintains',
  'Upgrade',
  'Downgrade',
  'Initiates',
  'Reiterates',
])

export type RatingChangeEnum = z.infer<typeof RatingChangeEnumSchema>

export const MaTypeEnumSchema = z
  .enum(['SMA', 'EMA', 'WMA', 'DEMA', 'TEMA', 'TRIMA', 'KAMA', 'MAMA', 'T3MA'])
  .default('SMA')

export type MaTypeEnum = z.infer<typeof MaTypeEnumSchema>

export const PeriodEnumSchema = z.enum(['annual', 'quarterly']).default('annual')

export type PeriodEnum = z.infer<typeof PeriodEnumSchema>

export const RangeEnumSchema = z
  .enum(['last', 'next', '1m', '3m', '6m', 'ytd', '1y', '2y', '5y', 'full'])
  .default('last')

export type RangeEnum = z.infer<typeof RangeEnumSchema>

export const PeriodEarningsEnumSchema = z.enum(['latest', 'next'])

export type PeriodEarningsEnum = z.infer<typeof PeriodEarningsEnumSchema>

export const EndpointEnumSchema = z.enum([
  'price_target',
  'recommendations',
  'statistics',
  'insider_transactions',
  'profile',
  'mutual_funds_world_summary',
  'mutual_funds_world',
  'institutional_holders',
  'analyst_rating',
  'income_statement',
  'income_statement_quarterly',
  'cash_flow',
  'cash_flow_quarterly',
  'balance_sheet',
  'balance_sheet_quarterly',
  'mutual_funds_list',
  'mutual_funds_world_sustainability',
  'mutual_funds_world_summary',
  'mutual_funds_world_risk',
  'mutual_funds_world_purchase_info',
  'mutual_funds_world_composition',
  'mutual_funds_world_performance',
  'mutual_funds_world',
  'etfs_list',
  'etfs_world',
  'etfs_world_summary',
  'etfs_world_performance',
  'etfs_world_risk',
  'etfs_world_composition',
  'dividends',
  'splits',
  'money_market_funds_world',
])

export type EndpointEnum = z.infer<typeof EndpointEnumSchema>

export const MarketEnumSchema = z.enum(['stocks', 'etf', 'mutual_funds', 'forex', 'crypto'])

export type MarketEnum = z.infer<typeof MarketEnumSchema>

export const DirectionEnumSchema = z.enum(['gainers', 'losers']).default('gainers')

export type DirectionEnum = z.infer<typeof DirectionEnumSchema>

export const FormatMoneyMarketFundsListEnumSchema = z.enum(['json', 'csv']).default('json')

export type FormatMoneyMarketFundsListEnum = z.infer<typeof FormatMoneyMarketFundsListEnumSchema>

export const SourceEnumSchema = z.enum(['ofac', 'uk', 'eu', 'au'])

export type SourceEnum = z.infer<typeof SourceEnumSchema>

export const RangeSplitsEnumSchema = z
  .enum(['last', '1m', '3m', '6m', 'ytd', '1y', '2y', '5y', 'full'])
  .default('last')

export type RangeSplitsEnum = z.infer<typeof RangeSplitsEnumSchema>

export const SeriesTypeStochrsiEnumSchema = z
  .enum(['open', 'high', 'low', 'close'])
  .default('close')

export type SeriesTypeStochrsiEnum = z.infer<typeof SeriesTypeStochrsiEnumSchema>

export const AuthorizationHeaderSecurityScheme = {
  description: 'Enter the token with the `apikey ` prefix, e.g. "apikey abcde12345".',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const QueryParameterSecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiBadRequestErrorResponseResponse = {
  content: { 'application/json': { schema: ApiBadRequestErrorResponseBodySchema } },
  description: '',
}
export const ApiForbiddenErrorResponseResponse = {
  content: { 'application/json': { schema: ApiForbiddenErrorResponseBodySchema } },
  description: '',
}
export const ApiInternalServerErrorResponseResponse = {
  content: { 'application/json': { schema: ApiInternalServerErrorResponseBodySchema } },
  description: '',
}
export const ApiNotFoundErrorResponseResponse = {
  content: { 'application/json': { schema: ApiNotFoundErrorResponseBodySchema } },
  description: '',
}
export const ApiParameterTooLongErrorResponseResponse = {
  content: { 'application/json': { schema: ApiParameterTooLongErrorResponseBodySchema } },
  description: '',
}
export const ApiTooManyRequestsErrorResponseResponse = {
  content: { 'application/json': { schema: ApiTooManyRequestsErrorResponseBodySchema } },
  description: '',
}
export const ApiUnauthorizedErrorResponseResponse = {
  content: { 'application/json': { schema: ApiUnauthorizedErrorResponseBodySchema } },
  description: '',
}
export const ApiUsageResponseResponse = {
  content: { 'application/json': { schema: GetApiUsage200ResponseSchema } },
  description: '',
}
export const BatchResponseResponse = {
  content: { 'application/json': { schema: Advanced200ResponseSchema } },
  description: '',
}
export const BondsResponseResponse = {
  content: { 'application/json': { schema: GetBonds200ResponseSchema } },
  description: '',
}
export const CommoditiesResponseResponse = {
  content: { 'application/json': { schema: GetCommodities200ResponseSchema } },
  description: '',
}
export const CrossListingsResponseResponse = {
  content: { 'application/json': { schema: GetCrossListings200ResponseSchema } },
  description: '',
}
export const CryptocurrenciesResponseResponse = {
  content: { 'application/json': { schema: GetCryptocurrencies200ResponseSchema } },
  description: '',
}
export const CryptocurrencyExchangesResponseResponse = {
  content: { 'application/json': { schema: GetCryptocurrencyExchanges200ResponseSchema } },
  description: '',
}
export const CurrencyConversionResponseResponse = {
  content: { 'application/json': { schema: GetCurrencyConversion200ResponseSchema } },
  description: '',
}
export const ETFsFamilyResponseResponse = {
  content: { 'application/json': { schema: GetETFsFamily200ResponseSchema } },
  description: '',
}
export const ETFsListResponseResponse = {
  content: { 'application/json': { schema: GetETFsList200ResponseSchema } },
  description: '',
}
export const ETFsTypeResponseResponse = {
  content: { 'application/json': { schema: GetETFsType200ResponseSchema } },
  description: '',
}
export const EarliestTimestampResponseResponse = {
  content: { 'application/json': { schema: GetEarliestTimestamp200ResponseSchema } },
  description: '',
}
export const EarningsCalendarResponseResponse = {
  content: { 'application/json': { schema: GetEarningsCalendar200ResponseSchema } },
  description: '',
}
export const EarningsResponseResponse = {
  content: { 'application/json': { schema: GetEarnings200ResponseSchema } },
  description: '',
}
export const EodResponseResponse = {
  content: { 'application/json': { schema: GetEod200ResponseSchema } },
  description: '',
}
export const EtfResponseResponse = {
  content: { 'application/json': { schema: GetEtf200ResponseSchema } },
  description: '',
}
export const ExchangeRateResponseResponse = {
  content: { 'application/json': { schema: GetExchangeRate200ResponseSchema } },
  description: '',
}
export const ExchangeScheduleResponseResponse = {
  content: { 'application/json': { schema: GetExchangeSchedule200ResponseSchema } },
  description: '',
}
export const ExchangesResponseResponse = {
  content: { 'application/json': { schema: GetExchanges200ResponseSchema } },
  description: '',
}
export const ForexResponseResponse = {
  content: { 'application/json': { schema: GetForexPairs200ResponseSchema } },
  description: '',
}
export const FundsResponseResponse = {
  content: { 'application/json': { schema: GetFunds200ResponseSchema } },
  description: '',
}
export const GetAssetsResponseResponse = {
  content: { 'application/json': { schema: InlineObjectSchema } },
  description: '',
}
export const GetCountriesResponseResponse = {
  content: { 'application/json': { schema: GetCountries200ResponseSchema } },
  description: '',
}
export const GetInstrumentTypeResponseResponse = {
  content: { 'application/json': { schema: GetInstrumentType200ResponseSchema } },
  description: '',
}
export const IndicesResponseResponse = {
  content: { 'application/json': { schema: InlineObject1Schema } },
  description: '',
}
export const IntervalsResponseResponse = {
  content: { 'application/json': { schema: GetIntervals200ResponseSchema } },
  description: '',
}
export const MarketMoversResponseValueResponse = {
  content: {},
  description: '',
  headers: {
    volume: {
      description: 'The trading volume of the symbol today',
      schema: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [108297] }),
    },
    symbol: {
      description: 'The exchange symbol ticker',
      schema: z.string().meta({ examples: ['BSET'] }),
    },
    datetime: {
      description: 'The last updated datetime timestamp',
      schema: z.string().meta({ examples: ['2023-10-01 12:00:00Z'] }),
    },
    high: {
      description: 'The highest price for the symbol today',
      schema: z.number().meta({ examples: [18] }),
    },
    mic_code: {
      description: 'Market identifier code (MIC) under ISO 10383 standard',
      schema: z.string().meta({ examples: ['XNAS'] }),
    },
    last: {
      description: 'The latest available price for the symbol today',
      schema: z.number().meta({ examples: [17.25] }),
    },
    low: {
      description: 'The lowest price for the symbol today',
      schema: z.number().meta({ examples: [16.5] }),
    },
    change: {
      description: 'The value of the change since the previous day',
      schema: z.number().meta({ examples: [3.31] }),
    },
    name: {
      description: 'The official name of the instrument',
      schema: z.string().meta({ examples: ['Bassett Furniture Industries Inc'] }),
    },
    exchange: {
      description: 'Exchange where instrument is traded',
      schema: z.string().meta({ examples: ['NASDAQ'] }),
    },
    percent_change: {
      description: 'The percentage change since the previous day',
      schema: z.number().meta({ examples: [23.74462] }),
    },
  },
}
export const MarketStateResponseResponse = {
  content: { 'application/json': { schema: z.array(MarketStateResponseItemSchema) } },
  description: '',
}
export const MoneyMarketFundsListResponseResponse = {
  content: { 'application/json': { schema: GetMoneyMarketFundsList200ResponseSchema } },
  description: '',
}
export const MoneyMarketFundsWorldResponseResponse = {
  content: { 'application/json': { schema: GetMoneyMarketFundsWorld200ResponseSchema } },
  description: '',
}
export const MutualFundsFamilyResponseResponse = {
  content: { 'application/json': { schema: GetMutualFundsFamily200ResponseSchema } },
  description: '',
}
export const MutualFundsListResponseResponse = {
  content: { 'application/json': { schema: GetMutualFundsList200ResponseSchema } },
  description: '',
}
export const MutualFundsTypeResponseResponse = {
  content: { 'application/json': { schema: GetMutualFundsType200ResponseSchema } },
  description: '',
}
export const PressReleasesListParametersResponseResponse = {
  content: { 'application/json': { schema: PressReleasesListParameters200ResponseSchema } },
  description: '',
}
export const PriceResponseResponse = {
  content: { 'application/json': { schema: GetPrice200ResponseSchema } },
  description: '',
}
export const QuoteResponseResponse = {
  content: { 'application/json': { schema: GetQuote200ResponseSchema } },
  description: '',
}
export const ResponseAnalystRatingsLightResponse = {
  content: { 'application/json': { schema: GetAnalystRatingsLight200ResponseSchema } },
  description: '',
}
export const ResponseAnalystRatingsUsEquitiesResponse = {
  content: { 'application/json': { schema: GetAnalystRatingsUsEquities200ResponseSchema } },
  description: '',
}
export const ResponseBalanceSheetResponse = {
  content: { 'application/json': { schema: GetBalanceSheet200ResponseSchema } },
  description: '',
}
export const ResponseBalanceSheetConsolidatedResponse = {
  content: { 'application/json': { schema: GetBalanceSheetConsolidated200ResponseSchema } },
  description: '',
}
export const ResponseCashFlowResponse = {
  content: { 'application/json': { schema: GetCashFlow200ResponseSchema } },
  description: '',
}
export const ResponseCashFlowConsolidatedResponse = {
  content: { 'application/json': { schema: GetCashFlowConsolidated200ResponseSchema } },
  description: '',
}
export const ResponseDirectHoldersResponse = {
  content: { 'application/json': { schema: GetDirectHolders200ResponseSchema } },
  description: '',
}
export const ResponseDividendsResponse = {
  content: { 'application/json': { schema: GetDividends200ResponseSchema } },
  description: '',
}
export const ResponseDividendsCalendarResponse = {
  content: { 'application/json': { schema: z.array(DividendsCalendarItemSchema) } },
  description: '',
}
export const ResponseETFsWorldResponse = {
  content: { 'application/json': { schema: GetETFsWorld200ResponseSchema } },
  description: '',
}
export const ResponseETFsWorldCompositionResponse = {
  content: { 'application/json': { schema: GetETFsWorldComposition200ResponseSchema } },
  description: '',
}
export const ResponseETFsWorldPerformanceResponse = {
  content: { 'application/json': { schema: GetETFsWorldPerformance200ResponseSchema } },
  description: '',
}
export const ResponseETFsWorldPurchaseInfoResponse = {
  content: { 'application/json': { schema: InlineObject2Schema } },
  description: '',
}
export const ResponseETFsWorldRatingsResponse = {
  content: { 'application/json': { schema: InlineObject3Schema } },
  description: '',
}
export const ResponseETFsWorldRiskResponse = {
  content: { 'application/json': { schema: GetETFsWorldRisk200ResponseSchema } },
  description: '',
}
export const ResponseETFsWorldSummaryResponse = {
  content: { 'application/json': { schema: GetETFsWorldSummary200ResponseSchema } },
  description: '',
}
export const ResponseETFsWorldSustainabilityResponse = {
  content: { 'application/json': { schema: InlineObject4Schema } },
  description: '',
}
export const ResponseEarningsEstimatesResponse = {
  content: { 'application/json': { schema: GetEarningsEstimate200ResponseSchema } },
  description: '',
}
export const ResponseEdgarFilingsArchiveResponse = {
  content: { 'application/json': { schema: GetEdgarFilingsArchive200ResponseSchema } },
  description: '',
}
export const ResponseEpsRevisionsResponse = {
  content: { 'application/json': { schema: GetEpsRevisions200ResponseSchema } },
  description: '',
}
export const ResponseEpsTrendResponse = {
  content: { 'application/json': { schema: GetEpsTrend200ResponseSchema } },
  description: '',
}
export const ResponseFundHoldersResponse = {
  content: { 'application/json': { schema: GetFundHolders200ResponseSchema } },
  description: '',
}
export const ResponseGrowthEstimatesResponse = {
  content: { 'application/json': { schema: GetGrowthEstimates200ResponseSchema } },
  description: '',
}
export const ResponseIncomeStatementResponse = {
  content: { 'application/json': { schema: GetIncomeStatement200ResponseSchema } },
  description: '',
}
export const ResponseIncomeStatementConsolidatedResponse = {
  content: { 'application/json': { schema: GetIncomeStatementConsolidated200ResponseSchema } },
  description: '',
}
export const ResponseInsiderTransactionsResponse = {
  content: { 'application/json': { schema: GetInsiderTransactions200ResponseSchema } },
  description: '',
}
export const ResponseInstitutionalHoldersResponse = {
  content: { 'application/json': { schema: GetInstitutionalHolders200ResponseSchema } },
  description: '',
}
export const ResponseIpoCalendarResponse = {
  content: {
    'application/json': {
      schema: z.record(z.string(), z.array(GetIpoCalendar200ResponseValueInnerSchema)),
    },
  },
  description: '',
}
export const ResponseKeyExecutivesResponse = {
  content: { 'application/json': { schema: GetKeyExecutives200ResponseSchema } },
  description: '',
}
export const ResponseLastChangesResponse = {
  content: { 'application/json': { schema: GetLastChanges200ResponseSchema } },
  description: '',
}
export const ResponseLogoResponse = {
  content: { 'application/json': { schema: GetLogo200ResponseSchema } },
  description: '',
}
export const ResponseMarketCapResponse = {
  content: { 'application/json': { schema: GetMarketCap200ResponseSchema } },
  description: '',
}
export const ResponseMarketMoversResponse = {
  content: { 'application/json': { schema: MarketMoversResponseBodySchema } },
  description: '',
}
export const ResponseMutualFundsWorldResponse = {
  content: { 'application/json': { schema: GetMutualFundsWorld200ResponseSchema } },
  description: '',
}
export const ResponseMutualFundsWorldCompositionResponse = {
  content: { 'application/json': { schema: GetMutualFundsWorldComposition200ResponseSchema } },
  description: '',
}
export const ResponseMutualFundsWorldPerformanceResponse = {
  content: { 'application/json': { schema: GetMutualFundsWorldPerformance200ResponseSchema } },
  description: '',
}
export const ResponseMutualFundsWorldPurchaseInfoResponse = {
  content: { 'application/json': { schema: GetMutualFundsWorldPurchaseInfo200ResponseSchema } },
  description: '',
}
export const ResponseMutualFundsWorldRatingsResponse = {
  content: { 'application/json': { schema: GetMutualFundsWorldRatings200ResponseSchema } },
  description: '',
}
export const ResponseMutualFundsWorldRiskResponse = {
  content: { 'application/json': { schema: GetMutualFundsWorldRisk200ResponseSchema } },
  description: '',
}
export const ResponseMutualFundsWorldSummaryResponse = {
  content: { 'application/json': { schema: GetMutualFundsWorldSummary200ResponseSchema } },
  description: '',
}
export const ResponseMutualFundsWorldSustainabilityResponse = {
  content: { 'application/json': { schema: GetMutualFundsWorldSustainability200ResponseSchema } },
  description: '',
}
export const ResponseOptionsChainResponse = {
  content: { 'application/json': { schema: InlineObject5Schema } },
  description: '',
}
export const ResponseOptionsExpirationResponse = {
  content: { 'application/json': { schema: InlineObject6Schema } },
  description: '',
}
export const ResponsePriceTargetResponse = {
  content: { 'application/json': { schema: GetPriceTarget200ResponseSchema } },
  description: '',
}
export const ResponseProfileResponse = {
  content: { 'application/json': { schema: GetProfile200ResponseSchema } },
  description: '',
}
export const ResponseRecommendationsResponse = {
  content: { 'application/json': { schema: GetRecommendations200ResponseSchema } },
  description: '',
}
export const ResponseRevenueEstimateResponse = {
  content: { 'application/json': { schema: GetRevenueEstimate200ResponseSchema } },
  description: '',
}
export const ResponseSourceSanctionedEntitiesResponse = {
  content: { 'application/json': { schema: GetSourceSanctionedEntities200ResponseSchema } },
  description: '',
}
export const ResponseSplitsResponse = {
  content: { 'application/json': { schema: GetSplits200ResponseSchema } },
  description: '',
}
export const ResponseSplitsCalendarResponse = {
  content: { 'application/json': { schema: z.array(SplitsCalendarResponseItemSchema) } },
  description: '',
}
export const ResponseStatisticsResponse = {
  content: { 'application/json': { schema: GetStatistics200ResponseSchema } },
  description: '',
}
export const ResponseTaxInfoResponse = {
  content: { 'application/json': { schema: GetTaxInfo200ResponseSchema } },
  description: '',
}
export const StockExchangesResponseResponse = {
  content: { 'application/json': { schema: InlineObject7Schema } },
  description: '',
}
export const StocksResponseResponse = {
  content: { 'application/json': { schema: GetStocks200ResponseSchema } },
  description: '',
}
export const SymbolSearchResponseResponse = {
  content: { 'application/json': { schema: GetSymbolSearch200ResponseSchema } },
  description: '',
}
export const TechnicalIndicatorsResponseResponse = {
  content: { 'application/json': { schema: GetTechnicalIndicators200ResponseSchema } },
  description: '',
}
export const TimeSeriesCrossResponseResponse = {
  content: { 'application/json': { schema: GetTimeSeriesCross200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseResponse = {
  content: { 'application/json': { schema: GetTimeSeries200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAcosResponse = {
  content: { 'application/json': { schema: InlineObject8Schema } },
  description: '',
}
export const TimeSeriesResponseAdResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAd200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAdOscResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAdOsc200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAddResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAdd200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAdxResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAdx200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAdxrResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAdxr200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseApoResponse = {
  content: { 'application/json': { schema: GetTimeSeriesApo200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAroonResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAroon200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAroonOscResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAroonOsc200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAsinResponse = {
  content: { 'application/json': { schema: InlineObject9Schema } },
  description: '',
}
export const TimeSeriesResponseAtanResponse = {
  content: { 'application/json': { schema: InlineObject10Schema } },
  description: '',
}
export const TimeSeriesResponseAtrResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAtr200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAvgResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAvg200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseAvgPriceResponse = {
  content: { 'application/json': { schema: GetTimeSeriesAvgPrice200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseBBandsResponse = {
  content: { 'application/json': { schema: GetTimeSeriesBBands200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseBetaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesBeta200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseBopResponse = {
  content: { 'application/json': { schema: GetTimeSeriesBop200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseCciResponse = {
  content: { 'application/json': { schema: GetTimeSeriesCci200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseCeilResponse = {
  content: { 'application/json': { schema: GetTimeSeriesCeil200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseCmoResponse = {
  content: { 'application/json': { schema: GetTimeSeriesCmo200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseCoppockResponse = {
  content: { 'application/json': { schema: GetTimeSeriesCoppock200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseCorrelResponse = {
  content: { 'application/json': { schema: GetTimeSeriesCorrel200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseCosResponse = {
  content: { 'application/json': { schema: InlineObject11Schema } },
  description: '',
}
export const TimeSeriesResponseCoshResponse = {
  content: { 'application/json': { schema: InlineObject12Schema } },
  description: '',
}
export const TimeSeriesResponseCrsiResponse = {
  content: { 'application/json': { schema: GetTimeSeriesCrsi200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseDemaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesDema200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseDivResponse = {
  content: { 'application/json': { schema: GetTimeSeriesDiv200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseDpoResponse = {
  content: { 'application/json': { schema: GetTimeSeriesDpo200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseDxResponse = {
  content: { 'application/json': { schema: GetTimeSeriesDx200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseEmaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesEma200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseExpResponse = {
  content: { 'application/json': { schema: GetTimeSeriesExp200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseFloorResponse = {
  content: { 'application/json': { schema: GetTimeSeriesFloor200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseHeikinashiCandlesResponse = {
  content: { 'application/json': { schema: GetTimeSeriesHeikinashiCandles200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseHlc3Response = {
  content: { 'application/json': { schema: GetTimeSeriesHlc3200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseHtDcPeriodResponse = {
  content: { 'application/json': { schema: GetTimeSeriesHtDcPeriod200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseHtDcPhaseResponse = {
  content: { 'application/json': { schema: GetTimeSeriesHtDcPhase200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseHtPhasorResponse = {
  content: { 'application/json': { schema: GetTimeSeriesHtPhasor200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseHtSineResponse = {
  content: { 'application/json': { schema: GetTimeSeriesHtSine200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseHtTrendModeResponse = {
  content: { 'application/json': { schema: GetTimeSeriesHtTrendMode200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseHtTrendlineResponse = {
  content: { 'application/json': { schema: GetTimeSeriesHtTrendline200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseIchimokuResponse = {
  content: { 'application/json': { schema: GetTimeSeriesIchimoku200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseKamaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesKama200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseKeltnerResponse = {
  content: { 'application/json': { schema: GetTimeSeriesKeltner200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseKstResponse = {
  content: { 'application/json': { schema: GetTimeSeriesKst200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseLinearRegResponse = {
  content: { 'application/json': { schema: GetTimeSeriesLinearReg200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseLinearRegAngleResponse = {
  content: { 'application/json': { schema: GetTimeSeriesLinearRegAngle200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseLinearRegInterceptResponse = {
  content: { 'application/json': { schema: GetTimeSeriesLinearRegIntercept200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseLinearRegSlopeResponse = {
  content: { 'application/json': { schema: GetTimeSeriesLinearRegSlope200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseLnResponse = {
  content: { 'application/json': { schema: GetTimeSeriesLn200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseLog10Response = {
  content: { 'application/json': { schema: GetTimeSeriesLog10200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMa200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMaVpResponse = {
  content: { 'application/json': { schema: InlineObject13Schema } },
  description: '',
}
export const TimeSeriesResponseMacdResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMacd200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMacdExtResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMacdExt200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMacdSlopeResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMacdSlope200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMamaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMama200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMaxResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMax200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMaxIndexResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMaxIndex200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMcGinleyDynamicResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMcGinleyDynamic200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMedPriceResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMedPrice200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMfiResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMfi200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMidPointResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMidPoint200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMidPriceResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMidPrice200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMinResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMin200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMinIndexResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMinIndex200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMinMaxResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMinMax200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMinMaxIndexResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMinMaxIndex200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMinusDIResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMinusDI200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMinusDMResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMinusDM200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMomResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMom200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseMultResponse = {
  content: { 'application/json': { schema: GetTimeSeriesMult200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseNatrResponse = {
  content: { 'application/json': { schema: GetTimeSeriesNatr200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseObvResponse = {
  content: { 'application/json': { schema: GetTimeSeriesObv200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponsePercentBResponse = {
  content: { 'application/json': { schema: GetTimeSeriesPercentB200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponsePivotPointsHLResponse = {
  content: { 'application/json': { schema: GetTimeSeriesPivotPointsHL200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponsePlusDIResponse = {
  content: { 'application/json': { schema: GetTimeSeriesPlusDI200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponsePlusDMResponse = {
  content: { 'application/json': { schema: GetTimeSeriesPlusDM200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponsePpoResponse = {
  content: { 'application/json': { schema: GetTimeSeriesPpo200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseRocResponse = {
  content: { 'application/json': { schema: GetTimeSeriesRoc200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseRocpResponse = {
  content: { 'application/json': { schema: GetTimeSeriesRocp200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseRocrResponse = {
  content: { 'application/json': { schema: GetTimeSeriesRocr200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseRocr100Response = {
  content: { 'application/json': { schema: GetTimeSeriesRocr100200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseRsiResponse = {
  content: { 'application/json': { schema: GetTimeSeriesRsi200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseRvolResponse = {
  content: { 'application/json': { schema: GetTimeSeriesRvol200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseSarResponse = {
  content: { 'application/json': { schema: GetTimeSeriesSar200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseSarExtResponse = {
  content: { 'application/json': { schema: GetTimeSeriesSarExt200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseSinResponse = {
  content: { 'application/json': { schema: InlineObject14Schema } },
  description: '',
}
export const TimeSeriesResponseSinhResponse = {
  content: { 'application/json': { schema: InlineObject15Schema } },
  description: '',
}
export const TimeSeriesResponseSmaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesSma200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseSqrtResponse = {
  content: { 'application/json': { schema: GetTimeSeriesSqrt200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseStdDevResponse = {
  content: { 'application/json': { schema: GetTimeSeriesStdDev200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseStochResponse = {
  content: { 'application/json': { schema: GetTimeSeriesStoch200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseStochFResponse = {
  content: { 'application/json': { schema: GetTimeSeriesStochF200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseStochRsiResponse = {
  content: { 'application/json': { schema: GetTimeSeriesStochRsi200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseSubResponse = {
  content: { 'application/json': { schema: GetTimeSeriesSub200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseSumResponse = {
  content: { 'application/json': { schema: GetTimeSeriesSum200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseSuperTrendResponse = {
  content: { 'application/json': { schema: GetTimeSeriesSuperTrend200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseSuperTrendHeikinAshiCandlesResponse = {
  content: {
    'application/json': { schema: GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema },
  },
  description: '',
}
export const TimeSeriesResponseT3maResponse = {
  content: { 'application/json': { schema: GetTimeSeriesT3ma200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseTRangeResponse = {
  content: { 'application/json': { schema: GetTimeSeriesTRange200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseTanResponse = {
  content: { 'application/json': { schema: InlineObject16Schema } },
  description: '',
}
export const TimeSeriesResponseTanhResponse = {
  content: { 'application/json': { schema: InlineObject17Schema } },
  description: '',
}
export const TimeSeriesResponseTemaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesTema200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseTrimaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesTrima200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseTsfResponse = {
  content: { 'application/json': { schema: GetTimeSeriesTsf200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseTypPriceResponse = {
  content: { 'application/json': { schema: GetTimeSeriesTypPrice200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseUltOscResponse = {
  content: { 'application/json': { schema: GetTimeSeriesUltOsc200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseVarResponse = {
  content: { 'application/json': { schema: GetTimeSeriesVar200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseVwapResponse = {
  content: { 'application/json': { schema: GetTimeSeriesVwap200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseWclPriceResponse = {
  content: { 'application/json': { schema: GetTimeSeriesWclPrice200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseWillRResponse = {
  content: { 'application/json': { schema: GetTimeSeriesWillR200ResponseSchema } },
  description: '',
}
export const TimeSeriesResponseWmaResponse = {
  content: { 'application/json': { schema: GetTimeSeriesWma200ResponseSchema } },
  description: '',
}

export const getAdHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAd200ResponseSchema,
})

export const getAddHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type_1: SeriesTypeEnumSchema.exactOptional(),
    series_type_2: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAdd200ResponseSchema,
})

export const getAdoscHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    fast_period: z.coerce.bigint().pipe(z.int64()).default(12n).exactOptional(),
    slow_period: z.coerce.bigint().pipe(z.int64()).default(26n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAdOsc200ResponseSchema,
})

export const getAdxHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAdx200ResponseSchema,
})

export const getAdxrHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAdxr200ResponseSchema,
})

export const getAnalystRatingsLightHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    rating_change: RatingChangeEnumSchema.exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetAnalystRatingsLight200ResponseSchema,
})

export const getAnalystRatingsUsEquitiesHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    rating_change: RatingChangeEnumSchema.exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
  }),
  response: GetAnalystRatingsUsEquities200ResponseSchema,
})

export const getApiUsageHandler = defineHandler({
  query: z.object({
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    timezone: z.string().default('UTC').exactOptional(),
  }),
  response: GetApiUsage200ResponseSchema,
})

export const getApoHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    fast_period: z.coerce.bigint().pipe(z.int64()).default(12n).exactOptional(),
    slow_period: z.coerce.bigint().pipe(z.int64()).default(26n).exactOptional(),
    ma_type: MaTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesApo200ResponseSchema,
})

export const getAroonHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAroon200ResponseSchema,
})

export const getAroonoscHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAroonOsc200ResponseSchema,
})

export const getAtrHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAtr200ResponseSchema,
})

export const getAvgHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAvg200ResponseSchema,
})

export const getAvgpriceHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesAvgPrice200ResponseSchema,
})

export const getBalanceSheetHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    period: PeriodEnumSchema.exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
  }),
  response: GetBalanceSheet200ResponseSchema,
})

export const getBalanceSheetConsolidatedHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    period: PeriodEnumSchema.exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
  }),
  response: GetBalanceSheetConsolidated200ResponseSchema,
})

export const postBatchHandler = defineHandler({
  json: z.record(z.string(), AdvancedRequestValueSchema),
  response: Advanced200ResponseSchema,
})

export const getBbandsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
    sd: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(2)
      .exactOptional(),
    ma_type: MaTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesBBands200ResponseSchema,
})

export const getBetaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type_1: SeriesTypeEnumSchema.exactOptional(),
    series_type_2: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesBeta200ResponseSchema,
})

export const getBondsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    show_plan: z.stringbool().default(false).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: GetBonds200ResponseSchema,
})

export const getBopHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesBop200ResponseSchema,
})

export const getCashFlowHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    period: PeriodEnumSchema.exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
  }),
  response: GetCashFlow200ResponseSchema,
})

export const getCashFlowConsolidatedHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    period: PeriodEnumSchema.exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
  }),
  response: GetCashFlowConsolidated200ResponseSchema,
})

export const getCciHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesCci200ResponseSchema,
})

export const getCeilHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesCeil200ResponseSchema,
})

export const getCmoHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesCmo200ResponseSchema,
})

export const getCommoditiesHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    category: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: GetCommodities200ResponseSchema,
})

export const getCoppockHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    wma_period: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    long_roc_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    short_roc_period: z.coerce.bigint().pipe(z.int64()).default(11n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesCoppock200ResponseSchema,
})

export const getCorrelHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type_1: SeriesTypeEnumSchema.exactOptional(),
    series_type_2: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesCorrel200ResponseSchema,
})

export const getCountriesHandler = defineHandler({ response: GetCountries200ResponseSchema })

export const getCrossListingsHandler = defineHandler({
  query: z.object({
    symbol: z.string(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetCrossListings200ResponseSchema,
})

export const getCrsiHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    rsi_period: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
    up_down_length: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
    percent_rank_period: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesCrsi200ResponseSchema,
})

export const getCryptocurrenciesHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    currency_base: z.string().exactOptional(),
    currency_quote: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: GetCryptocurrencies200ResponseSchema,
})

export const getCryptocurrencyExchangesHandler = defineHandler({
  query: z.object({
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
  }),
  response: GetCryptocurrencyExchanges200ResponseSchema,
})

export const getCurrencyConversionHandler = defineHandler({
  query: z.object({
    symbol: z.string(),
    amount: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    date: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    timezone: z.string().exactOptional(),
  }),
  response: GetCurrencyConversion200ResponseSchema,
})

export const getDemaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesDema200ResponseSchema,
})

export const getDirectHoldersHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetDirectHolders200ResponseSchema,
})

export const getDivHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type_1: SeriesTypeEnumSchema.exactOptional(),
    series_type_2: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesDiv200ResponseSchema,
})

export const getDividendsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    range: RangeEnumSchema.exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    adjust: z.stringbool().default(true).exactOptional(),
  }),
  response: GetDividends200ResponseSchema,
})

export const getDividendsCalendarHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
  }),
  response: z.array(DividendsCalendarItemSchema),
})

export const getDpoHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    centered: z.stringbool().default(false).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesDpo200ResponseSchema,
})

export const getDxHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesDx200ResponseSchema,
})

export const getEarliestTimestampHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
  }),
  response: GetEarliestTimestamp200ResponseSchema,
})

export const getEarningsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    period: PeriodEarningsEnumSchema.exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
  }),
  response: GetEarnings200ResponseSchema,
})

export const getEarningsCalendarHandler = defineHandler({
  query: z.object({
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
  }),
  response: GetEarningsCalendar200ResponseSchema,
})

export const getEarningsEstimateHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
  }),
  response: GetEarningsEstimate200ResponseSchema,
})

export const getEdgarFilingsArchiveHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    form_type: z.string().exactOptional(),
    filled_from: z.string().exactOptional(),
    filled_to: z.string().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
  }),
  response: GetEdgarFilingsArchive200ResponseSchema,
})

export const getEmaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesEma200ResponseSchema,
})

export const getEodHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    date: z.string().exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetEod200ResponseSchema,
})

export const getEpsRevisionsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
  }),
  response: GetEpsRevisions200ResponseSchema,
})

export const getEpsTrendHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
  }),
  response: GetEpsTrend200ResponseSchema,
})

export const getEtfsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    cik: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    show_plan: z.stringbool().default(false).exactOptional(),
    include_delisted: z.stringbool().default(false).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: GetEtf200ResponseSchema,
})

export const getEtfsFamilyHandler = defineHandler({
  query: z.object({ country: z.string().exactOptional(), fund_family: z.string().exactOptional() }),
  response: GetETFsFamily200ResponseSchema,
})

export const getEtfsListHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    cik: z.string().exactOptional(),
    country: z.string().exactOptional(),
    fund_family: z.string().exactOptional(),
    fund_type: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(50n).exactOptional(),
  }),
  response: GetETFsList200ResponseSchema,
})

export const getEtfsTypeHandler = defineHandler({
  query: z.object({ country: z.string().exactOptional(), fund_type: z.string().exactOptional() }),
  response: GetETFsType200ResponseSchema,
})

export const getEtfsWorldHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetETFsWorld200ResponseSchema,
})

export const getEtfsWorldCompositionHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetETFsWorldComposition200ResponseSchema,
})

export const getEtfsWorldPerformanceHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetETFsWorldPerformance200ResponseSchema,
})

export const getEtfsWorldRiskHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetETFsWorldRisk200ResponseSchema,
})

export const getEtfsWorldSummaryHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetETFsWorldSummary200ResponseSchema,
})

export const getExchangeRateHandler = defineHandler({
  query: z.object({
    symbol: z.string(),
    date: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    timezone: z.string().exactOptional(),
  }),
  response: GetExchangeRate200ResponseSchema,
})

export const getExchangeScheduleHandler = defineHandler({
  query: z.object({
    mic_name: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    date: z.string().exactOptional(),
  }),
  response: GetExchangeSchedule200ResponseSchema,
})

export const getExchangesHandler = defineHandler({
  query: z.object({
    type: TypeEnumSchema.exactOptional(),
    name: z.string().exactOptional(),
    code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    show_plan: z.stringbool().default(false).exactOptional(),
  }),
  response: GetExchanges200ResponseSchema,
})

export const getExpHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesExp200ResponseSchema,
})

export const getFloorHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesFloor200ResponseSchema,
})

export const getForexPairsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    currency_base: z.string().exactOptional(),
    currency_quote: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: GetForexPairs200ResponseSchema,
})

export const getFundHoldersHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetFundHolders200ResponseSchema,
})

export const getFundsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    cik: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    show_plan: z.stringbool().default(false).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: GetFunds200ResponseSchema,
})

export const getGrowthEstimatesHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
  }),
  response: GetGrowthEstimates200ResponseSchema,
})

export const getHeikinashicandlesHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesHeikinashiCandles200ResponseSchema,
})

export const getHlc3Handler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesHlc3200ResponseSchema,
})

export const getHtDcperiodHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesHtDcPeriod200ResponseSchema,
})

export const getHtDcphaseHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesHtDcPhase200ResponseSchema,
})

export const getHtPhasorHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesHtPhasor200ResponseSchema,
})

export const getHtSineHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesHtSine200ResponseSchema,
})

export const getHtTrendlineHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesHtTrendline200ResponseSchema,
})

export const getHtTrendmodeHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesHtTrendMode200ResponseSchema,
})

export const getIchimokuHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    conversion_line_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    base_line_period: z.coerce.bigint().pipe(z.int64()).default(26n).exactOptional(),
    leading_span_b_period: z.coerce.bigint().pipe(z.int64()).default(52n).exactOptional(),
    lagging_span_period: z.coerce.bigint().pipe(z.int64()).default(26n).exactOptional(),
    include_ahead_span_period: z.stringbool().default(true).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesIchimoku200ResponseSchema,
})

export const getIncomeStatementHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    period: PeriodEnumSchema.exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
  }),
  response: GetIncomeStatement200ResponseSchema,
})

export const getIncomeStatementConsolidatedHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    period: PeriodEnumSchema.exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(6n).exactOptional(),
  }),
  response: GetIncomeStatementConsolidated200ResponseSchema,
})

export const getInsiderTransactionsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetInsiderTransactions200ResponseSchema,
})

export const getInstitutionalHoldersHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetInstitutionalHolders200ResponseSchema,
})

export const getInstrumentTypeHandler = defineHandler({
  response: GetInstrumentType200ResponseSchema,
})

export const getIntervalsHandler = defineHandler({ response: GetIntervals200ResponseSchema })

export const getIpoCalendarHandler = defineHandler({
  query: z.object({
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
  }),
  response: z.record(z.string(), z.array(GetIpoCalendar200ResponseValueInnerSchema)),
})

export const getKamaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesKama200ResponseSchema,
})

export const getKeltnerHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
    atr_time_period: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    multiplier: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    ma_type: MaTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesKeltner200ResponseSchema,
})

export const getKeyExecutivesHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetKeyExecutives200ResponseSchema,
})

export const getKstHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    roc_period_1: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    roc_period_2: z.coerce.bigint().pipe(z.int64()).default(15n).exactOptional(),
    roc_period_3: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
    roc_period_4: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    sma_period_1: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    sma_period_2: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    sma_period_3: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    sma_period_4: z.coerce.bigint().pipe(z.int64()).default(15n).exactOptional(),
    signal_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesKst200ResponseSchema,
})

export const getLastChangeEndpointHandler = defineHandler({
  param: z.object({ endpoint: EndpointEnumSchema }),
  query: z.object({
    start_date: z.string().exactOptional(),
    symbol: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
  }),
  response: GetLastChanges200ResponseSchema,
})

export const getLinearregHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesLinearReg200ResponseSchema,
})

export const getLinearregangleHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesLinearRegAngle200ResponseSchema,
})

export const getLinearreginterceptHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesLinearRegIntercept200ResponseSchema,
})

export const getLinearregslopeHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesLinearRegSlope200ResponseSchema,
})

export const getLnHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesLn200ResponseSchema,
})

export const getLog10Handler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesLog10200ResponseSchema,
})

export const getLogoHandler = defineHandler({
  query: z.object({
    symbol: z.string(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetLogo200ResponseSchema,
})

export const getMaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    ma_type: MaTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMa200ResponseSchema,
})

export const getMacdHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    fast_period: z.coerce.bigint().pipe(z.int64()).default(12n).exactOptional(),
    slow_period: z.coerce.bigint().pipe(z.int64()).default(26n).exactOptional(),
    signal_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMacd200ResponseSchema,
})

export const getMacdSlopeHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    fast_period: z.coerce.bigint().pipe(z.int64()).default(12n).exactOptional(),
    slow_period: z.coerce.bigint().pipe(z.int64()).default(26n).exactOptional(),
    signal_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMacdSlope200ResponseSchema,
})

export const getMacdextHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    fast_period: z.coerce.bigint().pipe(z.int64()).default(12n).exactOptional(),
    fast_ma_type: MaTypeEnumSchema.exactOptional(),
    slow_period: z.coerce.bigint().pipe(z.int64()).default(26n).exactOptional(),
    slow_ma_type: MaTypeEnumSchema.exactOptional(),
    signal_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    signal_ma_type: MaTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMacdExt200ResponseSchema,
})

export const getMamaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    fast_limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.5)
      .exactOptional(),
    slow_limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.05)
      .exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMama200ResponseSchema,
})

export const getMarketCapHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
  }),
  response: GetMarketCap200ResponseSchema,
})

export const getMarketMoversMarketHandler = defineHandler({
  param: z.object({ market: MarketEnumSchema }),
  query: z.object({
    direction: DirectionEnumSchema.exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(30n).exactOptional(),
    country: z.string().default('USA').exactOptional(),
    price_greater_than: z.string().exactOptional(),
    dp: z.string().default('5').exactOptional(),
  }),
  response: MarketMoversResponseBodySchema,
})

export const getMarketStateHandler = defineHandler({
  query: z.object({
    exchange: z.string().exactOptional(),
    code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: z.array(MarketStateResponseItemSchema),
})

export const getMaxHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMax200ResponseSchema,
})

export const getMaxindexHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMaxIndex200ResponseSchema,
})

export const getMcginleyDynamicHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMcGinleyDynamic200ResponseSchema,
})

export const getMedpriceHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMedPrice200ResponseSchema,
})

export const getMfiHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMfi200ResponseSchema,
})

export const getMidpointHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMidPoint200ResponseSchema,
})

export const getMidpriceHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMidPrice200ResponseSchema,
})

export const getMinHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMin200ResponseSchema,
})

export const getMinindexHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMinIndex200ResponseSchema,
})

export const getMinmaxHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMinMax200ResponseSchema,
})

export const getMinmaxindexHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMinMaxIndex200ResponseSchema,
})

export const getMinusDiHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMinusDI200ResponseSchema,
})

export const getMinusDmHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMinusDM200ResponseSchema,
})

export const getMomHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMom200ResponseSchema,
})

export const getMoneyMarketFundsListHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    format: FormatMoneyMarketFundsListEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
  }),
  response: GetMoneyMarketFundsList200ResponseSchema,
})

export const getMoneyMarketFundsWorldHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetMoneyMarketFundsWorld200ResponseSchema,
})

export const getMultHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type_1: SeriesTypeEnumSchema.exactOptional(),
    series_type_2: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesMult200ResponseSchema,
})

export const getMutualFundsFamilyHandler = defineHandler({
  query: z.object({ fund_family: z.string().exactOptional(), country: z.string().exactOptional() }),
  response: GetMutualFundsFamily200ResponseSchema,
})

export const getMutualFundsListHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    cik: z.string().exactOptional(),
    country: z.string().exactOptional(),
    fund_family: z.string().exactOptional(),
    fund_type: z.string().exactOptional(),
    performance_rating: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    risk_rating: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
  }),
  response: GetMutualFundsList200ResponseSchema,
})

export const getMutualFundsTypeHandler = defineHandler({
  query: z.object({ fund_type: z.string().exactOptional(), country: z.string().exactOptional() }),
  response: GetMutualFundsType200ResponseSchema,
})

export const getMutualFundsWorldHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetMutualFundsWorld200ResponseSchema,
})

export const getMutualFundsWorldCompositionHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetMutualFundsWorldComposition200ResponseSchema,
})

export const getMutualFundsWorldPerformanceHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetMutualFundsWorldPerformance200ResponseSchema,
})

export const getMutualFundsWorldPurchaseInfoHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetMutualFundsWorldPurchaseInfo200ResponseSchema,
})

export const getMutualFundsWorldRatingsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetMutualFundsWorldRatings200ResponseSchema,
})

export const getMutualFundsWorldRiskHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetMutualFundsWorldRisk200ResponseSchema,
})

export const getMutualFundsWorldSummaryHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetMutualFundsWorldSummary200ResponseSchema,
})

export const getMutualFundsWorldSustainabilityHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetMutualFundsWorldSustainability200ResponseSchema,
})

export const getNatrHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesNatr200ResponseSchema,
})

export const getObvHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesObv200ResponseSchema,
})

export const getPercentBHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    sd: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(2)
      .exactOptional(),
    ma_type: MaTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesPercentB200ResponseSchema,
})

export const getPivotPointsHlHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesPivotPointsHL200ResponseSchema,
})

export const getPlusDiHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesPlusDI200ResponseSchema,
})

export const getPlusDmHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesPlusDM200ResponseSchema,
})

export const getPpoHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    fast_period: z.coerce.bigint().pipe(z.int64()).default(12n).exactOptional(),
    slow_period: z.coerce.bigint().pipe(z.int64()).default(26n).exactOptional(),
    ma_type: MaTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesPpo200ResponseSchema,
})

export const getPressReleasesHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    timezone: z.string().exactOptional(),
    language: z.string().exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(2n).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
  }),
  response: PressReleasesListParameters200ResponseSchema,
})

export const getPriceHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetPrice200ResponseSchema,
})

export const getPriceTargetHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
  }),
  response: GetPriceTarget200ResponseSchema,
})

export const getProfileHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetProfile200ResponseSchema,
})

export const getQuoteHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema.exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    volume_time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    eod: z.stringbool().default(false).exactOptional(),
    rolling_period: z.coerce.bigint().pipe(z.int64()).default(24n).exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
  }),
  response: GetQuote200ResponseSchema,
})

export const getRecommendationsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
  }),
  response: GetRecommendations200ResponseSchema,
})

export const getRevenueEstimateHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    country: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
  }),
  response: GetRevenueEstimate200ResponseSchema,
})

export const getRocHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesRoc200ResponseSchema,
})

export const getRocpHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesRocp200ResponseSchema,
})

export const getRocrHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesRocr200ResponseSchema,
})

export const getRocr100Handler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesRocr100200ResponseSchema,
})

export const getRsiHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesRsi200ResponseSchema,
})

export const getRvolHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesRvol200ResponseSchema,
})

export const getSanctionsSourceHandler = defineHandler({
  param: z.object({ source: SourceEnumSchema }),
  response: GetSourceSanctionedEntities200ResponseSchema,
})

export const getSarHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    acceleration: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.02)
      .exactOptional(),
    maximum: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.2)
      .exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesSar200ResponseSchema,
})

export const getSarextHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    start_value: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    offset_on_reverse: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    acceleration_limit_long: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.02)
      .exactOptional(),
    acceleration_long: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.02)
      .exactOptional(),
    acceleration_max_long: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.2)
      .exactOptional(),
    acceleration_limit_short: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.02)
      .exactOptional(),
    acceleration_short: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.02)
      .exactOptional(),
    acceleration_max_short: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.2)
      .exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesSarExt200ResponseSchema,
})

export const getSmaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesSma200ResponseSchema,
})

export const getSplitsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    range: RangeSplitsEnumSchema.exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
  }),
  response: GetSplits200ResponseSchema,
})

export const getSplitsCalendarHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).default(100n).exactOptional(),
    page: z.string().default('1').exactOptional(),
  }),
  response: z.array(SplitsCalendarResponseItemSchema),
})

export const getSqrtHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesSqrt200ResponseSchema,
})

export const getStatisticsHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: GetStatistics200ResponseSchema,
})

export const getStddevHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    sd: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(2)
      .exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesStdDev200ResponseSchema,
})

export const getStochHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    fast_k_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    slow_k_period: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    slow_d_period: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
    slow_kma_type: MaTypeEnumSchema.exactOptional(),
    slow_dma_type: MaTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesStoch200ResponseSchema,
})

export const getStochfHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    fast_k_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    fast_d_period: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
    fast_dma_type: MaTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesStochF200ResponseSchema,
})

export const getStochrsiHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeStochrsiEnumSchema.exactOptional(),
    rsi_length: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    stoch_length: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    k_period: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
    slow_kma_type: z.string().exactOptional(),
    d_period: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
    slow_dma_type: z.string().exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesStochRsi200ResponseSchema,
})

export const getStocksHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    cik: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    show_plan: z.stringbool().default(false).exactOptional(),
    include_delisted: z.stringbool().default(false).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: GetStocks200ResponseSchema,
})

export const getSubHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type_1: SeriesTypeEnumSchema.exactOptional(),
    series_type_2: SeriesTypeEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesSub200ResponseSchema,
})

export const getSumHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesSum200ResponseSchema,
})

export const getSupertrendHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    period: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    multiplier: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesSuperTrend200ResponseSchema,
})

export const getSupertrendHeikinashicandlesHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    period: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    multiplier: z.coerce.bigint().pipe(z.int64()).default(3n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema,
})

export const getSymbolSearchHandler = defineHandler({
  query: z.object({
    symbol: z.string(),
    outputsize: z.coerce.bigint().pipe(z.int64().max(120n)).default(30n).exactOptional(),
    show_plan: z.stringbool().default(false).exactOptional(),
  }),
  response: GetSymbolSearch200ResponseSchema,
})

export const getT3maHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    v_factor: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0.7)
      .exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesT3ma200ResponseSchema,
})

export const getTaxInfoHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
  }),
  response: GetTaxInfo200ResponseSchema,
})

export const getTechnicalIndicatorsHandler = defineHandler({
  response: GetTechnicalIndicators200ResponseSchema,
})

export const getTemaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesTema200ResponseSchema,
})

export const getTimeSeriesHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
  }),
  response: GetTimeSeries200ResponseSchema,
})

export const getTimeSeriesCrossHandler = defineHandler({
  query: z.object({
    base: z.string(),
    base_type: z.string().exactOptional(),
    base_exchange: z.string().exactOptional(),
    base_mic_code: z.string().exactOptional(),
    quote: z.string(),
    quote_type: z.string().exactOptional(),
    quote_exchange: z.string().exactOptional(),
    quote_mic_code: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    adjust: z.stringbool().default(true).exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(5n).exactOptional(),
    timezone: z.string().exactOptional(),
  }),
  response: GetTimeSeriesCross200ResponseSchema,
})

export const getTrangeHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesTRange200ResponseSchema,
})

export const getTrimaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesTrima200ResponseSchema,
})

export const getTsfHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesTsf200ResponseSchema,
})

export const getTyppriceHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesTypPrice200ResponseSchema,
})

export const getUltoscHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period_1: z.coerce.bigint().pipe(z.int64()).default(7n).exactOptional(),
    time_period_2: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    time_period_3: z.coerce.bigint().pipe(z.int64()).default(28n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesUltOsc200ResponseSchema,
})

export const getVarHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesVar200ResponseSchema,
})

export const getVwapHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    sd_time_period: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    sd: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesVwap200ResponseSchema,
})

export const getWclpriceHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesWclPrice200ResponseSchema,
})

export const getWillrHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(14n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesWillR200ResponseSchema,
})

export const getWmaHandler = defineHandler({
  query: z.object({
    symbol: z.string().exactOptional(),
    isin: z.string().exactOptional(),
    figi: z.string().exactOptional(),
    cusip: z.string().exactOptional(),
    interval: IntervalEnumSchema,
    outputsize: z.coerce.bigint().pipe(z.int64()).default(30n).exactOptional(),
    exchange: z.string().exactOptional(),
    mic_code: z.string().exactOptional(),
    country: z.string().exactOptional(),
    type: TypeEnumSchema.exactOptional(),
    timezone: z.string().default('Exchange').exactOptional(),
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    date: z.string().exactOptional(),
    order: OrderEnumSchema.exactOptional(),
    prepost: z.stringbool().default(false).exactOptional(),
    format: FormatEnumSchema.exactOptional(),
    delimiter: z.string().default(';').exactOptional(),
    dp: z.coerce.bigint().pipe(z.int64()).default(-1n).exactOptional(),
    previous_close: z.stringbool().default(false).exactOptional(),
    adjust: AdjustEnumSchema.exactOptional(),
    series_type: SeriesTypeEnumSchema.exactOptional(),
    time_period: z.coerce.bigint().pipe(z.int64()).default(9n).exactOptional(),
    include_ohlc: z.stringbool().default(false).exactOptional(),
  }),
  response: GetTimeSeriesWma200ResponseSchema,
})
