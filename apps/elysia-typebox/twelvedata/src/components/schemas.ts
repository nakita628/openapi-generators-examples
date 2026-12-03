import { t } from 'elysia'

export const ApiBadRequestErrorResponseBodySchema = t.Object({
  code: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [400],
    description: 'Error code',
  }),
  message: t.String({ examples: ['Invalid request'], description: 'Error message' }),
  status: t.String({ examples: ['error'], description: 'Error status' }),
})

export const ApiForbiddenErrorResponseBodySchema = t.Object({
  code: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [403],
    description: 'Error code',
  }),
  message: t.String({
    examples: ['API key lacks permissions for the requested resource'],
    description: 'Error message',
  }),
  status: t.String({ examples: ['error'], description: 'Error status' }),
})

export const ApiInternalServerErrorResponseBodySchema = t.Object({
  code: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [500],
    description: 'Error code',
  }),
  message: t.String({ examples: ['Internal server error'], description: 'Error message' }),
  status: t.String({ examples: ['error'], description: 'Error status' }),
})

export const ApiNotFoundErrorResponseBodySchema = t.Object({
  code: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [404],
    description: 'Error code',
  }),
  message: t.String({
    examples: ['symbol or figi parameter is missing or invalid'],
    description: 'Error message',
  }),
  status: t.String({ examples: ['error'], description: 'Error status' }),
})

export const ApiParameterTooLongErrorResponseBodySchema = t.Object({
  code: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [414],
    description: 'Error code',
  }),
  message: t.String({
    examples: ['Input parameter array exceeds the allowed length'],
    description: 'Error message',
  }),
  status: t.String({ examples: ['error'], description: 'Error status' }),
})

export const ApiTooManyRequestsErrorResponseBodySchema = t.Object({
  code: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [429],
    description: 'Error code',
  }),
  message: t.String({
    examples: [
      'You have run out of API credits for the current minute. 1000 API credits were used, with the current limit being 987. Wait for the next minute or consider upgrading your plan at https://twelvedata.com/pricing',
    ],
    description: 'Error message',
  }),
  status: t.String({ examples: ['error'], description: 'Error status' }),
})

export const ApiUnauthorizedErrorResponseBodySchema = t.Object({
  code: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [401],
    description: 'Error code',
  }),
  message: t.String({
    examples: ['apikey parameter is incorrect or not specified'],
    description: 'Error message',
  }),
  status: t.String({ examples: ['error'], description: 'Error status' }),
})

export const AssetsInfoCurrentAssetsReceivablesSchema = t.Object(
  {
    total_receivables: t.Optional(
      t.Number({ format: 'double', examples: [60985000000], description: 'Total receivables' }),
    ),
    accounts_receivable: t.Optional(
      t.Number({ format: 'double', examples: [29508000000], description: 'Accounts receivable' }),
    ),
    gross_accounts_receivable: t.Optional(
      t.Number({
        format: 'double',
        examples: [29508000000],
        description: 'Gross accounts receivable',
      }),
    ),
    allowance_for_doubtful_accounts_receivable: t.Optional(
      t.Number({
        format: 'double',
        examples: [29508000000],
        description: 'Allowance for doubtful accounts receivable',
      }),
    ),
    receivables_adjustments_allowances: t.Optional(
      t.Number({
        format: 'double',
        examples: [29508000000],
        description: 'Receivables adjustments allowances',
      }),
    ),
    other_receivables: t.Optional(
      t.Number({ format: 'double', examples: [31477000000], description: 'Other receivables' }),
    ),
    due_from_related_parties_current: t.Optional(
      t.Number({
        format: 'double',
        examples: [31477000000],
        description: 'Due from related parties current',
      }),
    ),
    taxes_receivable: t.Optional(
      t.Number({ format: 'double', examples: [31477000000], description: 'Taxes receivable' }),
    ),
    accrued_interest_receivable: t.Optional(
      t.Number({
        format: 'double',
        examples: [31477000000],
        description: 'Accrued interest receivable',
      }),
    ),
    notes_receivable: t.Optional(
      t.Number({ format: 'double', examples: [31477000000], description: 'Notes receivable' }),
    ),
    loans_receivable: t.Optional(
      t.Number({ format: 'double', examples: [31477000000], description: 'Loans receivable' }),
    ),
  },
  { description: 'Receivables information' },
)

export const AssetsInfoCurrentAssetsInventorySchema = t.Object(
  {
    total_inventory: t.Optional(
      t.Number({ format: 'double', examples: [6331000000], description: 'Total inventory' }),
    ),
    inventories_adjustments_allowances: t.Optional(
      t.Number({
        format: 'double',
        examples: [6331000000],
        description: 'Inventories adjustments allowances',
      }),
    ),
    other_inventories: t.Optional(
      t.Number({ format: 'double', examples: [6331000000], description: 'Other inventories' }),
    ),
    finished_goods: t.Optional(
      t.Number({ format: 'double', examples: [6331000000], description: 'Finished goods' }),
    ),
    work_in_process: t.Optional(
      t.Number({ format: 'double', examples: [6331000000], description: 'Work in process' }),
    ),
    raw_materials: t.Optional(
      t.Number({ format: 'double', examples: [6331000000], description: 'Raw materials' }),
    ),
  },
  { description: 'Inventory information' },
)

export const AssetsInfoCurrentAssetsSchema = t.Object(
  {
    total_current_assets: t.Optional(
      t.Number({ format: 'double', examples: [143566000000], description: 'Total current assets' }),
    ),
    cash_cash_equivalents_and_short_term_investments: t.Optional(
      t.Number({
        format: 'double',
        examples: [61555000000],
        description: 'Cash cash equivalents and short term investments',
      }),
    ),
    cash_and_cash_equivalents: t.Optional(
      t.Number({
        format: 'double',
        examples: [29965000000],
        description: 'Cash and cash equivalents',
      }),
    ),
    cash_equivalents: t.Optional(
      t.Number({ format: 'double', examples: [1606000000], description: 'Cash equivalents' }),
    ),
    cash_financial: t.Optional(
      t.Number({ format: 'double', examples: [28359000000], description: 'Cash financial' }),
    ),
    other_short_term_investments: t.Optional(
      t.Number({
        format: 'double',
        examples: [31590000000],
        description: 'Other short term investments',
      }),
    ),
    restricted_cash: t.Optional(
      t.Number({ format: 'double', examples: [31590000000], description: 'Restricted cash' }),
    ),
    receivables: t.Optional(AssetsInfoCurrentAssetsReceivablesSchema),
    inventory: t.Optional(AssetsInfoCurrentAssetsInventorySchema),
    prepaid_assets: t.Optional(
      t.Number({ format: 'double', examples: [14695000000], description: 'Prepaid assets' }),
    ),
    current_deferred_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [14695000000],
        description: 'Current deferred assets',
      }),
    ),
    current_deferred_taxes_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [14695000000],
        description: 'Current deferred taxes assets',
      }),
    ),
    assets_held_for_sale_current: t.Optional(
      t.Number({
        format: 'double',
        examples: [14695000000],
        description: 'Assets held for sale current',
      }),
    ),
    hedging_assets_current: t.Optional(
      t.Number({
        format: 'double',
        examples: [14695000000],
        description: 'Hedging assets current',
      }),
    ),
    other_current_assets: t.Optional(
      t.Number({ format: 'double', examples: [14695000000], description: 'Other current assets' }),
    ),
  },
  { description: 'Current assets information' },
)

export const AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema = t.Object(
  {
    goodwill: t.Optional(
      t.Number({ format: 'double', examples: [100544000000], description: 'Goodwill' }),
    ),
    other_intangible_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Other intangible assets',
      }),
    ),
    total_goodwill_and_intangible_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Total goodwill and intangible assets',
      }),
    ),
  },
  { description: 'Goodwill and other intangible assets information' },
)

export const AssetsInfoNonCurrentAssetsSchema = t.Object(
  {
    total_non_current_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [209017000000],
        description: 'Total non current assets',
      }),
    ),
    financial_assets: t.Optional(
      t.Number({ format: 'double', examples: [209017000000], description: 'Financial assets' }),
    ),
    investments_and_advances: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Investments and advances',
      }),
    ),
    other_investments: t.Optional(
      t.Number({ format: 'double', examples: [100544000000], description: 'Other investments' }),
    ),
    investment_in_financial_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Investment in financial assets',
      }),
    ),
    held_to_maturity_securities: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Held to maturity securities',
      }),
    ),
    available_for_sale_securities: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Available for sale securities',
      }),
    ),
    financial_assets_designated_as_fair_value_through_profit_or_loss_total: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Financial assets designated as fair value through profit or loss total',
      }),
    ),
    trading_securities: t.Optional(
      t.Number({ format: 'double', examples: [100544000000], description: 'Trading securities' }),
    ),
    long_term_equity_investment: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Long term equity investment',
      }),
    ),
    investments_in_joint_ventures_at_cost: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Investments in joint ventures at cost',
      }),
    ),
    investments_in_other_ventures_under_equity_method: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Investments in other ventures under equity method',
      }),
    ),
    investments_in_associates_at_cost: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Investments in associates at cost',
      }),
    ),
    investments_in_subsidiaries_at_cost: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Investments in subsidiaries at cost',
      }),
    ),
    investment_properties: t.Optional(
      t.Number({
        format: 'double',
        examples: [100544000000],
        description: 'Investment properties',
      }),
    ),
    goodwill_and_other_intangible_assets: t.Optional(
      AssetsInfoNonCurrentAssetsGoodwillAndOtherIntangibleAssetsSchema,
    ),
    net_ppe: t.Optional(
      t.Number({ format: 'double', examples: [54376000000], description: 'Net ppe' }),
    ),
    gross_ppe: t.Optional(
      t.Number({ format: 'double', examples: [125260000000], description: 'Gross ppe' }),
    ),
    accumulated_depreciation: t.Optional(
      t.Number({
        format: 'double',
        examples: [-70884000000],
        description: 'Accumulated depreciation',
      }),
    ),
    leases: t.Optional(
      t.Number({ format: 'double', examples: [12839000000], description: 'Leases' }),
    ),
    construction_in_progress: t.Optional(
      t.Number({
        format: 'double',
        examples: [12839000000],
        description: 'Construction in progress',
      }),
    ),
    other_properties: t.Optional(
      t.Number({ format: 'double', examples: [10661000000], description: 'Other properties' }),
    ),
    machinery_furniture_equipment: t.Optional(
      t.Number({
        format: 'double',
        examples: [78314000000],
        description: 'Machinery furniture equipment',
      }),
    ),
    buildings_and_improvements: t.Optional(
      t.Number({
        format: 'double',
        examples: [12839000000],
        description: 'Buildings and improvements',
      }),
    ),
    land_and_improvements: t.Optional(
      t.Number({ format: 'double', examples: [23446000000], description: 'Land and improvements' }),
    ),
    properties: t.Optional(
      t.Number({ format: 'double', examples: [0], description: 'Properties' }),
    ),
    non_current_accounts_receivable: t.Optional(
      t.Number({
        format: 'double',
        examples: [12839000000],
        description: 'Non current accounts receivable',
      }),
    ),
    non_current_note_receivables: t.Optional(
      t.Number({
        format: 'double',
        examples: [12839000000],
        description: 'Non current note receivables',
      }),
    ),
    due_from_related_parties_non_current: t.Optional(
      t.Number({
        format: 'double',
        examples: [12839000000],
        description: 'Due from related parties non current',
      }),
    ),
    non_current_prepaid_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [12839000000],
        description: 'Non current prepaid assets',
      }),
    ),
    non_current_deferred_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [17852000000],
        description: 'Non current deferred assets',
      }),
    ),
    non_current_deferred_taxes_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [17852000000],
        description: 'Non current deferred taxes assets',
      }),
    ),
    defined_pension_benefit: t.Optional(
      t.Number({
        format: 'double',
        examples: [12839000000],
        description: 'Defined pension benefit',
      }),
    ),
    other_non_current_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [36245000000],
        description: 'Other non current assets',
      }),
    ),
  },
  { description: 'Non-current assets information' },
)

export const AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema = t.Object(
  {
    total_payables_and_accrued_expenses: t.Optional(
      t.Number({
        format: 'double',
        examples: [71430000000],
        description: 'Total payables and accrued expenses',
      }),
    ),
    accounts_payable: t.Optional(
      t.Number({ format: 'double', examples: [62611000000], description: 'Accounts payable' }),
    ),
    current_accrued_expenses: t.Optional(
      t.Number({
        format: 'double',
        examples: [9822000000],
        description: 'Current accrued expenses',
      }),
    ),
    interest_payable: t.Optional(
      t.Number({ format: 'double', examples: [9822000000], description: 'Interest payable' }),
    ),
    payables: t.Optional(
      t.Number({ format: 'double', examples: [71430000000], description: 'Payables' }),
    ),
    other_payable: t.Optional(
      t.Number({ format: 'double', examples: [9822000000], description: 'Other payable' }),
    ),
    due_to_related_parties_current: t.Optional(
      t.Number({
        format: 'double',
        examples: [9822000000],
        description: 'Due to related parties current',
      }),
    ),
    dividends_payable: t.Optional(
      t.Number({ format: 'double', examples: [9822000000], description: 'Dividends payable' }),
    ),
    total_tax_payable: t.Optional(
      t.Number({ format: 'double', examples: [8819000000], description: 'Total tax payable' }),
    ),
    income_tax_payable: t.Optional(
      t.Number({ format: 'double', examples: [8819000000], description: 'Income tax payable' }),
    ),
  },
  { description: 'Payables and accrued expenses information' },
)

export const AssetsInfoLiabilitiesCurrentLiabilitiesSchema = t.Object(
  {
    total_current_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [145308000000],
        description: 'Total current liabilities',
      }),
    ),
    current_debt_and_capital_lease_obligation: t.Optional(
      t.Number({
        format: 'double',
        examples: [17382000000],
        description: 'Current debt and capital lease obligation',
      }),
    ),
    current_debt: t.Optional(
      t.Number({ format: 'double', examples: [15807000000], description: 'Current debt' }),
    ),
    current_capital_lease_obligation: t.Optional(
      t.Number({
        format: 'double',
        examples: [1575000000],
        description: 'Current capital lease obligation',
      }),
    ),
    other_current_borrowings: t.Optional(
      t.Number({
        format: 'double',
        examples: [9822000000],
        description: 'Other current borrowings',
      }),
    ),
    line_of_credit: t.Optional(
      t.Number({ format: 'double', examples: [9822000000], description: 'Line of credit' }),
    ),
    commercial_paper: t.Optional(
      t.Number({ format: 'double', examples: [5985000000], description: 'Commercial paper' }),
    ),
    current_notes_payable: t.Optional(
      t.Number({ format: 'double', examples: [9822000000], description: 'Current notes payable' }),
    ),
    current_provisions: t.Optional(
      t.Number({ format: 'double', examples: [9822000000], description: 'Current provisions' }),
    ),
    payables_and_accrued_expenses: t.Optional(
      AssetsInfoLiabilitiesCurrentLiabilitiesPayablesAndAccruedExpensesSchema,
    ),
    pension_and_other_post_retirement_benefit_plans_current: t.Optional(
      t.Number({
        format: 'double',
        examples: [8061000000],
        description: 'Pension and other post retirement benefit plans current',
      }),
    ),
    employee_benefits: t.Optional(
      t.Number({ format: 'double', examples: [8061000000], description: 'Employee benefits' }),
    ),
    current_deferred_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [8061000000],
        description: 'Current deferred liabilities',
      }),
    ),
    current_deferred_revenue: t.Optional(
      t.Number({
        format: 'double',
        examples: [8061000000],
        description: 'Current deferred revenue',
      }),
    ),
    current_deferred_taxes_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [8061000000],
        description: 'Current deferred taxes liabilities',
      }),
    ),
    other_current_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [48435000000],
        description: 'Other current liabilities',
      }),
    ),
    liabilities_held_for_sale_non_current: t.Optional(
      t.Number({
        format: 'double',
        examples: [48435000000],
        description: 'Liabilities held for sale non current',
      }),
    ),
  },
  { description: 'Current liabilities information' },
)

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema =
  t.Object(
    {
      total_long_term_debt_and_capital_lease_obligation: t.Optional(
        t.Number({
          format: 'double',
          examples: [106548000000],
          description: 'Total long term debt and capital lease obligation',
        }),
      ),
      long_term_debt: t.Optional(
        t.Number({ format: 'double', examples: [95281000000], description: 'Long term debt' }),
      ),
      long_term_capital_lease_obligation: t.Optional(
        t.Number({
          format: 'double',
          examples: [11267000000],
          description: 'Long term capital lease obligation',
        }),
      ),
    },
    { description: 'Long term debt and capital lease obligation information' },
  )

export const AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema = t.Object(
  {
    total_non_current_liabilities_net_minority_interest: t.Optional(
      t.Number({
        format: 'double',
        examples: [145129000000],
        description: 'Total non current liabilities net minority interest',
      }),
    ),
    long_term_debt_and_capital_lease_obligation: t.Optional(
      AssetsInfoLiabilitiesNonCurrentLiabilitiesLongTermDebtAndCapitalLeaseObligationSchema,
    ),
    long_term_provisions: t.Optional(
      t.Number({ format: 'double', examples: [15457000000], description: 'Long term provisions' }),
    ),
    non_current_pension_and_other_postretirement_benefit_plans: t.Optional(
      t.Number({
        format: 'double',
        examples: [15457000000],
        description: 'Non current pension and other postretirement benefit plans',
      }),
    ),
    non_current_accrued_expenses: t.Optional(
      t.Number({
        format: 'double',
        examples: [15457000000],
        description: 'Non current accrued expenses',
      }),
    ),
    due_to_related_parties_non_current: t.Optional(
      t.Number({
        format: 'double',
        examples: [15457000000],
        description: 'Due to related parties non current',
      }),
    ),
    trade_and_other_payables_non_current: t.Optional(
      t.Number({
        format: 'double',
        examples: [15457000000],
        description: 'Trade and other payables non current',
      }),
    ),
    non_current_deferred_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [15457000000],
        description: 'Non current deferred liabilities',
      }),
    ),
    non_current_deferred_revenue: t.Optional(
      t.Number({
        format: 'double',
        examples: [15457000000],
        description: 'Non current deferred revenue',
      }),
    ),
    non_current_deferred_taxes_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [15457000000],
        description: 'Non current deferred taxes liabilities',
      }),
    ),
    other_non_current_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [23124000000],
        description: 'Other non current liabilities',
      }),
    ),
    preferred_securities_outside_stock_equity: t.Optional(
      t.Number({
        format: 'double',
        examples: [15457000000],
        description: 'Preferred securities outside stock equity',
      }),
    ),
    derivative_product_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [15457000000],
        description: 'Derivative product liabilities',
      }),
    ),
    capital_lease_obligations: t.Optional(
      t.Number({
        format: 'double',
        examples: [12842000000],
        description: 'Capital lease obligations',
      }),
    ),
    restricted_common_stock: t.Optional(
      t.Number({
        format: 'double',
        examples: [12842000000],
        description: 'Restricted common stock',
      }),
    ),
  },
  { description: 'Non-current liabilities information' },
)

export const EquityInfoCapitalStockSchema = t.Object(
  {
    common_stock: t.Optional(
      t.Number({ format: 'double', examples: [73812000000], description: 'Common stock' }),
    ),
    preferred_stock: t.Optional(
      t.Number({ format: 'double', examples: [73812000000], description: 'Preferred stock' }),
    ),
    total_partnership_capital: t.Optional(
      t.Number({
        format: 'double',
        examples: [73812000000],
        description: 'Total partnership capital',
      }),
    ),
    general_partnership_capital: t.Optional(
      t.Number({
        format: 'double',
        examples: [73812000000],
        description: 'General partnership capital',
      }),
    ),
    limited_partnership_capital: t.Optional(
      t.Number({
        format: 'double',
        examples: [73812000000],
        description: 'Limited partnership capital',
      }),
    ),
    capital_stock: t.Optional(
      t.Number({ format: 'double', examples: [73812000000], description: 'Capital stock' }),
    ),
    other_capital_stock: t.Optional(
      t.Number({ format: 'double', examples: [73812000000], description: 'Other capital stock' }),
    ),
    additional_paid_in_capital: t.Optional(
      t.Number({
        format: 'double',
        examples: [73812000000],
        description: 'Additional paid in capital',
      }),
    ),
    retained_earnings: t.Optional(
      t.Number({ format: 'double', examples: [-214000000], description: 'Retained earnings' }),
    ),
    treasury_stock: t.Optional(
      t.Number({ format: 'double', examples: [73812000000], description: 'Treasury stock' }),
    ),
    treasury_shares_number: t.Optional(
      t.Number({ format: 'double', examples: [0], description: 'Treasury shares number' }),
    ),
    ordinary_shares_number: t.Optional(
      t.Number({
        format: 'double',
        examples: [15550061000],
        description: 'Ordinary shares number',
      }),
    ),
    preferred_shares_number: t.Optional(
      t.Number({
        format: 'double',
        examples: [73812000000],
        description: 'Preferred shares number',
      }),
    ),
    share_issued: t.Optional(
      t.Number({ format: 'double', examples: [15550061000], description: 'Share issued' }),
    ),
  },
  { description: 'Capital stock information' },
)

export const EquityInfoEquityAdjustmentsSchema = t.Object(
  {
    gains_losses_not_affecting_retained_earnings: t.Optional(
      t.Number({
        format: 'double',
        examples: [-11452000000],
        description: 'Gains losses not affecting retained earnings',
      }),
    ),
    other_equity_adjustments: t.Optional(
      t.Number({
        format: 'double',
        examples: [-11452000000],
        description: 'Other equity adjustments',
      }),
    ),
    fixed_assets_revaluation_reserve: t.Optional(
      t.Number({
        format: 'double',
        examples: [11452000000],
        description: 'Fixed assets revaluation reserve',
      }),
    ),
    foreign_currency_translation_adjustments: t.Optional(
      t.Number({
        format: 'double',
        examples: [11452000000],
        description: 'Foreign currency translation adjustments',
      }),
    ),
    minimum_pension_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [11452000000],
        description: 'Minimum pension liabilities',
      }),
    ),
    unrealized_gain_loss: t.Optional(
      t.Number({ format: 'double', examples: [11452000000], description: 'Unrealized gain loss' }),
    ),
  },
  { description: 'Equity adjustments information' },
)

export const EquityInfoSchema = t.Object(
  {
    total_equity_gross_minority_interest: t.Optional(
      t.Number({
        format: 'double',
        examples: [62146000000],
        description: 'Total equity gross minority interest',
      }),
    ),
    stockholders_equity: t.Optional(
      t.Number({ format: 'double', examples: [62146000000], description: 'Stockholders equity' }),
    ),
    common_stock_equity: t.Optional(
      t.Number({ format: 'double', examples: [62146000000], description: 'Common stock equity' }),
    ),
    preferred_stock_equity: t.Optional(
      t.Number({
        format: 'double',
        examples: [62146000000],
        description: 'Preferred stock equity',
      }),
    ),
    other_equity_interest: t.Optional(
      t.Number({ format: 'double', examples: [62146000000], description: 'Other equity interest' }),
    ),
    minority_interest: t.Optional(
      t.Number({ format: 'double', examples: [62146000000], description: 'Minority interest' }),
    ),
    total_capitalization: t.Optional(
      t.Number({ format: 'double', examples: [157427000000], description: 'Total capitalization' }),
    ),
    net_tangible_assets: t.Optional(
      t.Number({ format: 'double', examples: [62146000000], description: 'Net tangible assets' }),
    ),
    tangible_book_value: t.Optional(
      t.Number({ format: 'double', examples: [62146000000], description: 'Tangible book value' }),
    ),
    invested_capital: t.Optional(
      t.Number({ format: 'double', examples: [173234000000], description: 'Invested capital' }),
    ),
    working_capital: t.Optional(
      t.Number({ format: 'double', examples: [-1742000000], description: 'Working capital' }),
    ),
    capital_stock: t.Optional(EquityInfoCapitalStockSchema),
    equity_adjustments: t.Optional(EquityInfoEquityAdjustmentsSchema),
    net_debt: t.Optional(
      t.Number({ format: 'double', examples: [81123000000], description: 'Net debt' }),
    ),
    total_debt: t.Optional(
      t.Number({ format: 'double', examples: [123930000000], description: 'Total debt' }),
    ),
  },
  { description: 'EquityInfo represents equity information' },
)

export const AssetsInfoLiabilitiesSchema = t.Object(
  {
    total_liabilities_net_minority_interest: t.Optional(
      t.Number({
        format: 'double',
        examples: [290437000000],
        description: 'Total liabilities net minority interest',
      }),
    ),
    current_liabilities: t.Optional(AssetsInfoLiabilitiesCurrentLiabilitiesSchema),
    non_current_liabilities: t.Optional(AssetsInfoLiabilitiesNonCurrentLiabilitiesSchema),
    equity: t.Optional(EquityInfoSchema),
  },
  { description: 'Liabilities information' },
)

export const AssetsInfoSchema = t.Object(
  {
    total_assets: t.Optional(
      t.Number({ format: 'double', examples: [352583000000], description: 'Total assets' }),
    ),
    current_assets: t.Optional(AssetsInfoCurrentAssetsSchema),
    non_current_assets: t.Optional(AssetsInfoNonCurrentAssetsSchema),
    liabilities: t.Optional(AssetsInfoLiabilitiesSchema),
  },
  { description: 'AssetsInfo represents assets information in the balance sheet' },
)

export const BalanceSheetConsolidatedItemSchema = t.Object(
  {
    fiscal_date: t.String({
      examples: ['2023-09-30'],
      description: 'Date of fiscal period ending',
    }),
    assets: t.Optional(AssetsInfoSchema),
  },
  { description: 'Balance sheet for a specific fiscal date' },
)

export const BondsResponseItemAccessSchema = t.Object(
  {
    global: t.String({ examples: ['Basic'], description: 'Level of access to the symbol' }),
    plan: t.String({ examples: ['Basic'], description: 'The individual plan name for the symbol' }),
    plan_business: t.String({
      examples: ['Basic'],
      description: 'The business plan name for the symbol',
    }),
  },
  { description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)' },
)

export const BondResponseItemSchema = t.Object(
  {
    symbol: t.String({ examples: ['US2Y'], description: 'Bond symbol' }),
    name: t.String({
      examples: ['US Treasury Yield 2 Years'],
      description: 'Full name of the bond',
    }),
    country: t.String({
      examples: ['United States'],
      description: 'Country where the bond is located',
    }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency of the bond according to the ISO 4217 standard',
    }),
    exchange: t.String({ examples: ['NYSE'], description: 'Exchange where the bond is traded' }),
    mic_code: t.String({
      examples: ['XNYS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    type: t.String({ examples: ['Bond'], description: 'Type of the bond' }),
    access: t.Optional(BondsResponseItemAccessSchema),
  },
  { description: 'BondResponseItem represents details of a bond' },
)

export const CashFlowDataCashFlowFromOperatingActivitiesSchema = t.Object(
  {
    net_income_from_continuing_operations: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Net income from continuing operations',
      }),
    ),
    operating_cash_flow: t.Optional(
      t.Number({ format: 'double', examples: [110543000000], description: 'Operating cash flow' }),
    ),
    cash_flow_from_continuing_operating_activities: t.Optional(
      t.Number({
        format: 'double',
        examples: [110543000000],
        description: 'Cash flow from continuing operating activities',
      }),
    ),
    cash_from_discontinued_operating_activities: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Cash from discontinued operating activities',
      }),
    ),
    cash_flow_from_discontinued_operation: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Cash flow from discontinued operation',
      }),
    ),
    free_cash_flow: t.Optional(
      t.Number({ format: 'double', examples: [99584000000], description: 'Free cash flow' }),
    ),
    cash_flows_from_used_in_operating_activities_direct: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Cash flows from used in operating activities direct',
      }),
    ),
    taxes_refund_paid: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Taxes refund paid' }),
    ),
    taxes_refund_paid_direct: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Taxes refund paid direct',
      }),
    ),
    interest_received: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Interest received' }),
    ),
    interest_received_direct: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Interest received direct',
      }),
    ),
    interest_paid: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Interest paid' }),
    ),
    interest_paid_direct: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Interest paid direct' }),
    ),
    dividend_received: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Dividend received' }),
    ),
    dividend_received_direct: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Dividend received direct',
      }),
    ),
    dividend_paid: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Dividend paid' }),
    ),
    dividend_paid_direct: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Dividend paid direct' }),
    ),
    change_in_working_capital: t.Optional(
      t.Number({
        format: 'double',
        examples: [-6577000000],
        description: 'Change in working capital',
      }),
    ),
    change_in_other_working_capital: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Change in other working capital',
      }),
    ),
    change_in_receivables: t.Optional(
      t.Number({ format: 'double', examples: [-417000000], description: 'Change in receivables' }),
    ),
    changes_in_account_receivables: t.Optional(
      t.Number({
        format: 'double',
        examples: [-1688000000],
        description: 'Changes in account receivables',
      }),
    ),
    change_in_payables_and_accrued_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [-1889000000],
        description: 'Change in payables and accrued expense',
      }),
    ),
    change_in_accrued_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Change in accrued expense',
      }),
    ),
    change_in_payable: t.Optional(
      t.Number({ format: 'double', examples: [-1889000000], description: 'Change in payable' }),
    ),
    change_in_dividend_payable: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Change in dividend payable',
      }),
    ),
    change_in_account_payable: t.Optional(
      t.Number({
        format: 'double',
        examples: [-1889000000],
        description: 'Change in account payable',
      }),
    ),
    change_in_tax_payable: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Change in tax payable',
      }),
    ),
    change_in_income_tax_payable: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Change in income tax payable',
      }),
    ),
    change_in_interest_payable: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Change in interest payable',
      }),
    ),
    change_in_other_current_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [3031000000],
        description: 'Change in other current liabilities',
      }),
    ),
    change_in_other_current_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [-5684000000],
        description: 'Change in other current assets',
      }),
    ),
    change_in_inventory: t.Optional(
      t.Number({ format: 'double', examples: [-1618000000], description: 'Change in inventory' }),
    ),
    change_in_prepaid_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Change in prepaid assets',
      }),
    ),
    other_non_cash_items: t.Optional(
      t.Number({ format: 'double', examples: [-2227000000], description: 'Other non cash items' }),
    ),
    excess_tax_benefit_from_stock_based_compensation: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Excess tax benefit from stock based compensation',
      }),
    ),
    stock_based_compensation: t.Optional(
      t.Number({
        format: 'double',
        examples: [10833000000],
        description: 'Stock based compensation',
      }),
    ),
    unrealized_gain_loss_on_investment_securities: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Unrealized gain loss on investment securities',
      }),
    ),
    provision_and_write_off_of_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Provision and write off of assets',
      }),
    ),
    asset_impairment_charge: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Asset impairment charge',
      }),
    ),
    amortization_of_securities: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Amortization of securities',
      }),
    ),
    deferred_tax: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Deferred tax' }),
    ),
    deferred_income_tax: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Deferred income tax' }),
    ),
    depreciation_amortization_depletion: t.Optional(
      t.Number({
        format: 'double',
        examples: [11519000000],
        description: 'Depreciation amortization depletion',
      }),
    ),
    depletion: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Depletion' }),
    ),
    depreciation_and_amortization: t.Optional(
      t.Number({
        format: 'double',
        examples: [11519000000],
        description: 'Depreciation and amortization',
      }),
    ),
    amortization_cash_flow: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Amortization cash flow',
      }),
    ),
    amortization_of_intangibles: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Amortization of intangibles',
      }),
    ),
    depreciation: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Depreciation' }),
    ),
    operating_gains_losses: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Operating gains losses',
      }),
    ),
    pension_and_employee_benefit_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Pension and employee benefit expense',
      }),
    ),
    earnings_losses_from_equity_investments: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Earnings losses from equity investments',
      }),
    ),
    gain_loss_on_investment_securities: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Gain loss on investment securities',
      }),
    ),
    net_foreign_currency_exchange_gain_loss: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Net foreign currency exchange gain loss',
      }),
    ),
    gain_loss_on_sale_of_ppe: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Gain loss on sale of ppe',
      }),
    ),
    gain_loss_on_sale_of_business: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Gain loss on sale of business',
      }),
    ),
  },
  { description: 'Cash flow from operating activities' },
)

export const CashFlowDataCashFlowFromInvestingActivitiesSchema = t.Object(
  {
    investing_cash_flow: t.Optional(
      t.Number({ format: 'double', examples: [3705000000], description: 'Investing cash flow' }),
    ),
    cash_flow_from_continuing_investing_activities: t.Optional(
      t.Number({
        format: 'double',
        examples: [3705000000],
        description: 'Cash flow from continuing investing activities',
      }),
    ),
    cash_from_discontinued_investing_activities: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Cash from discontinued investing activities',
      }),
    ),
    net_other_investing_changes: t.Optional(
      t.Number({
        format: 'double',
        examples: [-1337000000],
        description: 'Net other investing changes',
      }),
    ),
    interest_received_cfi: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Interest received cfi',
      }),
    ),
    dividends_received_cfi: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Dividends received cfi',
      }),
    ),
    net_investment_purchase_and_sale: t.Optional(
      t.Number({
        format: 'double',
        examples: [16001000000],
        description: 'Net investment purchase and sale',
      }),
    ),
    sale_of_investment: t.Optional(
      t.Number({ format: 'double', examples: [45514000000], description: 'Sale of investment' }),
    ),
    purchase_of_investment: t.Optional(
      t.Number({
        format: 'double',
        examples: [-29513000000],
        description: 'Purchase of investment',
      }),
    ),
    net_investment_properties_purchase_and_sale: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Net investment properties purchase and sale',
      }),
    ),
    sale_of_investment_properties: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Sale of investment properties',
      }),
    ),
    purchase_of_investment_properties: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Purchase of investment properties',
      }),
    ),
    net_business_purchase_and_sale: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Net business purchase and sale',
      }),
    ),
    sale_of_business: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Sale of business' }),
    ),
    purchase_of_business: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Purchase of business' }),
    ),
    net_intangibles_purchase_and_sale: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Net intangibles purchase and sale',
      }),
    ),
    sale_of_intangibles: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Sale of intangibles' }),
    ),
    purchase_of_intangibles: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Purchase of intangibles',
      }),
    ),
    net_ppe_purchase_and_sale: t.Optional(
      t.Number({
        format: 'double',
        examples: [-10959000000],
        description: 'Net ppe purchase and sale',
      }),
    ),
    sale_of_ppe: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Sale of ppe' }),
    ),
    purchase_of_ppe: t.Optional(
      t.Number({ format: 'double', examples: [-10959000000], description: 'Purchase of ppe' }),
    ),
    capital_expenditure_reported: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Capital expenditure reported',
      }),
    ),
    capital_expenditure: t.Optional(
      t.Number({ format: 'double', examples: [-10959000000], description: 'Capital expenditure' }),
    ),
  },
  { description: 'Cash flow from investing activities' },
)

export const CashFlowDataCashFlowFromFinancingActivitiesSchema = t.Object(
  {
    financing_cash_flow: t.Optional(
      t.Number({ format: 'double', examples: [-108488000000], description: 'Financing cash flow' }),
    ),
    cash_flow_from_continuing_financing_activities: t.Optional(
      t.Number({
        format: 'double',
        examples: [-108488000000],
        description: 'Cash flow from continuing financing activities',
      }),
    ),
    cash_from_discontinued_financing_activities: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Cash from discontinued financing activities',
      }),
    ),
    net_other_financing_charges: t.Optional(
      t.Number({
        format: 'double',
        examples: [-6012000000],
        description: 'Net other financing charges',
      }),
    ),
    interest_paid_cff: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Interest paid cff' }),
    ),
    proceeds_from_stock_option_exercised: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Proceeds from stock option exercised',
      }),
    ),
    cash_dividends_paid: t.Optional(
      t.Number({ format: 'double', examples: [-15025000000], description: 'Cash dividends paid' }),
    ),
    preferred_stock_dividend_paid: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Preferred stock dividend paid',
      }),
    ),
    common_stock_dividend_paid: t.Optional(
      t.Number({
        format: 'double',
        examples: [-15025000000],
        description: 'Common stock dividend paid',
      }),
    ),
    net_preferred_stock_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Net preferred stock issuance',
      }),
    ),
    preferred_stock_payments: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Preferred stock payments',
      }),
    ),
    preferred_stock_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Preferred stock issuance',
      }),
    ),
    net_common_stock_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [-77550000000],
        description: 'Net common stock issuance',
      }),
    ),
    common_stock_payments: t.Optional(
      t.Number({
        format: 'double',
        examples: [-77550000000],
        description: 'Common stock payments',
      }),
    ),
    common_stock_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Common stock issuance',
      }),
    ),
    repurchase_of_capital_stock: t.Optional(
      t.Number({
        format: 'double',
        examples: [-77550000000],
        description: 'Repurchase of capital stock',
      }),
    ),
    net_issuance_payments_of_debt: t.Optional(
      t.Number({
        format: 'double',
        examples: [-9901000000],
        description: 'Net issuance payments of debt',
      }),
    ),
    net_short_term_debt_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [-3978000000],
        description: 'Net short term debt issuance',
      }),
    ),
    short_term_debt_payments: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Short term debt payments',
      }),
    ),
    short_term_debt_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Short term debt issuance',
      }),
    ),
    net_long_term_debt_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [-5923000000],
        description: 'Net long term debt issuance',
      }),
    ),
    long_term_debt_payments: t.Optional(
      t.Number({
        format: 'double',
        examples: [-11151000000],
        description: 'Long term debt payments',
      }),
    ),
    long_term_debt_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [5228000000],
        description: 'Long term debt issuance',
      }),
    ),
    issuance_of_debt: t.Optional(
      t.Number({ format: 'double', examples: [5228000000], description: 'Issuance of debt' }),
    ),
    repayment_of_debt: t.Optional(
      t.Number({ format: 'double', examples: [-11151000000], description: 'Repayment of debt' }),
    ),
    issuance_of_capital_stock: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Issuance of capital stock',
      }),
    ),
  },
  { description: 'Cash flow from financing activities' },
)

export const CashFlowDataSupplementalDataSchema = t.Object(
  {
    interest_paid_supplemental_data: t.Optional(
      t.Number({
        format: 'double',
        examples: [3803000000],
        description: 'Interest paid supplemental data',
      }),
    ),
    income_tax_paid_supplemental_data: t.Optional(
      t.Number({
        format: 'double',
        examples: [18679000000],
        description: 'Income tax paid supplemental data',
      }),
    ),
  },
  { description: 'Supplemental data' },
)

export const CashFlowDataForeignAndDomesticSalesSchema = t.Object(
  {
    foreign_sales: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Foreign sales' }),
    ),
    domestic_sales: t.Optional(
      t.Number({ format: 'double', examples: [108488000000], description: 'Domestic sales' }),
    ),
    adjusted_geography_segment_data: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Adjusted geography segment data',
      }),
    ),
  },
  { description: 'Foreign and domestic sales' },
)

export const CashFlowDataCashPositionSchema = t.Object(
  {
    beginning_cash_position: t.Optional(
      t.Number({
        format: 'double',
        examples: [24977000000],
        description: 'Beginning cash position',
      }),
    ),
    end_cash_position: t.Optional(
      t.Number({ format: 'double', examples: [30737000000], description: 'End cash position' }),
    ),
    changes_in_cash: t.Optional(
      t.Number({ format: 'double', examples: [5760000000], description: 'Changes in cash' }),
    ),
    other_cash_adjustment_outside_change_in_cash: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Other cash adjustment outside change in cash',
      }),
    ),
    other_cash_adjustment_inside_change_in_cash: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Other cash adjustment inside change in cash',
      }),
    ),
    effect_of_exchange_rate_changes: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Effect of exchange rate changes',
      }),
    ),
  },
  { description: 'Cash position' },
)

export const CashFlowDataDirectMethodCashFlowSchema = t.Object(
  {
    classes_of_cash_receipts_from_operating_activities: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Classes of cash receipts from operating activities',
      }),
    ),
    other_cash_receipts_from_operating_activities: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Other cash receipts from operating activities',
      }),
    ),
    receipts_from_government_grants: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Receipts from government grants',
      }),
    ),
    receipts_from_customers: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Receipts from customers',
      }),
    ),
    classes_of_cash_payments: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Classes of cash payments',
      }),
    ),
    other_cash_payments_from_operating_activities: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Other cash payments from operating activities',
      }),
    ),
    payments_on_behalf_of_employees: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Payments on behalf of employees',
      }),
    ),
    payments_to_suppliers_for_goods_and_services: t.Optional(
      t.Number({
        format: 'double',
        examples: [108488000000],
        description: 'Payments to suppliers for goods and services',
      }),
    ),
  },
  { description: 'Direct method cash flow' },
)

export const CashFlowDataSchema = t.Object(
  {
    fiscal_date: t.String({
      examples: ['2023-09-30'],
      description: 'Date of fiscal period ending',
    }),
    year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [2024],
        description: 'Year of the cash flow statement',
      }),
    ),
    cash_flow_from_operating_activities: t.Optional(
      CashFlowDataCashFlowFromOperatingActivitiesSchema,
    ),
    cash_flow_from_investing_activities: t.Optional(
      CashFlowDataCashFlowFromInvestingActivitiesSchema,
    ),
    cash_flow_from_financing_activities: t.Optional(
      CashFlowDataCashFlowFromFinancingActivitiesSchema,
    ),
    supplemental_data: t.Optional(CashFlowDataSupplementalDataSchema),
    foreign_and_domestic_sales: t.Optional(CashFlowDataForeignAndDomesticSalesSchema),
    cash_position: t.Optional(CashFlowDataCashPositionSchema),
    direct_method_cash_flow: t.Optional(CashFlowDataDirectMethodCashFlowSchema),
  },
  { description: 'CashFlowData represents cash flow data for a specific fiscal date' },
)

export const CashFlowStructOperatingActivitiesSchema = t.Object(
  {
    net_income: t.Optional(
      t.Number({
        format: 'double',
        examples: [34630000000],
        description: 'Returns net income (NI). Calculated as sales minus cost of goods sold',
      }),
    ),
    depreciation: t.Optional(
      t.Number({
        format: 'double',
        examples: [2697000000],
        description: 'Represents depreciation and amortization measure',
      }),
    ),
    deferred_taxes: t.Optional(
      t.Number({
        format: 'double',
        examples: [682000000],
        description:
          'Stands for taxes that are owed but are not due to be paid until a future date',
      }),
    ),
    stock_based_compensation: t.Optional(
      t.Number({
        format: 'double',
        examples: [2265000000],
        description:
          'Refers to share-based compensation as the way of paying employees, executives, and directors of a company with equity in the business',
      }),
    ),
    other_non_cash_items: t.Optional(
      t.Number({
        format: 'double',
        examples: [167000000],
        description: 'Represents other non-cash items',
      }),
    ),
    accounts_receivable: t.Optional(
      t.Number({
        format: 'double',
        examples: [-13746000000],
        description:
          'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
      }),
    ),
    accounts_payable: t.Optional(
      t.Number({
        format: 'double',
        examples: [19813000000],
        description:
          'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
      }),
    ),
    other_assets_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [458000000],
        description:
          'Represents cumulative changes in inventory, other current assets, other current liabilities, and other working capital',
      }),
    ),
    operating_cash_flow: t.Optional(
      t.Number({
        format: 'double',
        examples: [46966000000],
        description:
          "Returns operating cash flow (OCF) measure representing a total amount of cash generated by company's normal business operations",
      }),
    ),
  },
  { description: 'Operating activities section' },
)

export const CashFlowStructInvestingActivitiesSchema = t.Object(
  {
    capital_expenditures: t.Optional(
      t.Number({
        format: 'double',
        examples: [-2803000000],
        description:
          'Capital expenditures (CapEx) are funds used by a company to acquire, upgrade, and maintain physical assets (PPE)',
      }),
    ),
    net_intangibles: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Represents purchase of a not physical asset',
      }),
    ),
    net_acquisitions: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Refers to net amount of business purchase and sale',
      }),
    ),
    purchase_of_investments: t.Optional(
      t.Number({
        format: 'double',
        examples: [-34913000000],
        description:
          'Represents how much money has been used in making investments, including purchases of physical assets, investments in securities',
      }),
    ),
    sale_of_investments: t.Optional(
      t.Number({
        format: 'double',
        examples: [21984000000],
        description:
          'Represents how much money has been generated from the sale of securities or assets',
      }),
    ),
    other_investing_activity: t.Optional(
      t.Number({
        format: 'double',
        examples: [-374000000],
        description: 'Represents other investing activity',
      }),
    ),
    investing_cash_flow: t.Optional(
      t.Number({
        format: 'double',
        examples: [-16106000000],
        description: 'Returns total amount of cash flow used in investments',
      }),
    ),
  },
  { description: 'Investing activities section' },
)

export const CashFlowStructFinancingActivitiesSchema = t.Object(
  {
    long_term_debt_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          'Refers to the issuance of any financial obligations that extend beyond a 12 months period',
      }),
    ),
    long_term_debt_payments: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          'Refers to the payments of any financial obligations that extend beyond a 12 months period',
      }),
    ),
    short_term_debt_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [-1000000000],
        description:
          'Refers to the issuance of any financial obligations that are expected to be paid off within a year',
      }),
    ),
    common_stock_issuance: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          'Represents a transaction whereby a company issues its own shares to the marketplace',
      }),
    ),
    common_stock_repurchase: t.Optional(
      t.Number({
        format: 'double',
        examples: [-20478000000],
        description:
          'Represents a transaction whereby a company buys back its own shares from the marketplace',
      }),
    ),
    common_dividends: t.Optional(
      t.Number({
        format: 'double',
        examples: [-3732000000],
        description:
          'Returns value of payment doled out by a company to its stockholders in the form of periodic distributions of cash',
      }),
    ),
    other_financing_charges: t.Optional(
      t.Number({
        format: 'double',
        examples: [-2949000000],
        description: 'Represents other financing charges',
      }),
    ),
    financing_cash_flow: t.Optional(
      t.Number({
        format: 'double',
        examples: [-28159000000],
        description:
          'Returns cash flow from financing activities (CFF), which shows the net flows of cash that are used to fund the company',
      }),
    ),
  },
  { description: 'Financing activities section' },
)

export const CashFlowStructSchema = t.Object({
  fiscal_date: t.String({ examples: ['2021-12-31'], description: 'Date of fiscal period ending' }),
  quarter: t.Optional(
    t.String({ examples: ['1'], description: 'Fiscal quarter. Visible when `&period=quarterly`' }),
  ),
  year: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [2022],
      description: 'Fiscal year',
    }),
  ),
  operating_activities: t.Optional(CashFlowStructOperatingActivitiesSchema),
  investing_activities: t.Optional(CashFlowStructInvestingActivitiesSchema),
  financing_activities: t.Optional(CashFlowStructFinancingActivitiesSchema),
  end_cash_position: t.Optional(
    t.Number({
      format: 'double',
      examples: [38630000000],
      description:
        'Returns the amount of cash a company has when adding the change in cash and beginning cash balance for the current fiscal period',
    }),
  ),
  income_tax_paid: t.Optional(
    t.Number({
      format: 'double',
      examples: [5235000000],
      description: 'Refers to supplemental data about income tax paid',
    }),
  ),
  interest_paid: t.Optional(
    t.Number({
      format: 'double',
      examples: [531000000],
      description: 'Refers to supplemental data about interest paid',
    }),
  ),
  free_cash_flow: t.Optional(
    t.Number({
      format: 'double',
      examples: [49769000000],
      description:
        'Represents the cash a company generates after accounting for cash outflows to support operations and maintain its capital assets',
    }),
  ),
})

export const CommoditiesResponseItemSchema = t.Object(
  {
    symbol: t.String({
      examples: ['XAU/USD'],
      description: 'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
    }),
    name: t.String({ examples: ['Gold Spot'], description: 'Full name of the instrument' }),
    category: t.String({ examples: ['Precious Metal'], description: 'Category of commodity' }),
    description: t.String({ description: 'Short description of the commodity' }),
  },
  { description: 'CommoditiesResponseItem represents details of a commodity' },
)

export const CountryResponseItemSchema = t.Object(
  {
    iso2: t.String({
      examples: ['US'],
      description: 'Two-letter country code defined in ISO 3166',
    }),
    iso3: t.String({
      examples: ['USA'],
      description: 'Three-letter country code defined in ISO 3166',
    }),
    numeric: t.String({
      examples: ['840'],
      description: 'Numeric country code defined in ISO 3166',
    }),
    name: t.String({ examples: ['United States'], description: 'The full name of country' }),
    official_name: t.String({
      examples: ['United States of America'],
      description: 'Official name of country',
    }),
    capital: t.String({ examples: ['Washington D.C.'], description: 'Capital of country' }),
    currency: t.String({ examples: ['USD'], description: 'Currency of country' }),
  },
  { description: 'CountryResponseItem represents details of a country' },
)

export const CrossListingsItemSchema = t.Object(
  {
    symbol: t.String({ examples: ['NVDA'], description: 'Ticker symbol of instrument' }),
    name: t.String({ examples: ['NVIDIA Corp'], description: 'Name of symbol' }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNGS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
  },
  { description: 'Represents details of a cross listing' },
)

export const CrossListingsResultSchema = t.Object(
  {
    count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [4],
      description: 'Number of cross listings found',
    }),
    list: t.Array(CrossListingsItemSchema, {
      examples: [
        [
          { exchange: 'NASDAQ', mic_code: 'XNGS', name: 'NVIDIA Corporation', symbol: 'NVDA' },
          { exchange: 'VSE', mic_code: 'XWBO', name: 'NVIDIA Corporation', symbol: 'NVDA' },
          { exchange: 'BVS', mic_code: 'XSGO', name: 'NVIDIA Corporation', symbol: 'NVDACL' },
          { exchange: 'BVS', mic_code: 'XSGO', name: 'NVIDIA Corporation', symbol: 'NVDA' },
        ],
      ],
      description: 'List of cross listings',
    }),
  },
  { description: 'Represents the result of cross listings' },
)

export const CrossMetaSchema = t.Object(
  {
    base_instrument: t.String({ examples: ['JPY/USD'], description: 'Base instrument symbol' }),
    base_currency: t.String({ description: 'Base currency' }),
    base_exchange: t.String({ examples: ['PHYSICAL CURRENCY'], description: 'Base exchange' }),
    interval: t.String({
      examples: ['1min'],
      description: 'Interval between two consecutive points in time series',
    }),
    quote_instrument: t.String({ examples: ['BTC/USD'], description: 'Quote instrument symbol' }),
    quote_currency: t.String({ description: 'Quote currency' }),
    quote_exchange: t.String({ examples: ['Coinbase Pro'], description: 'Quote exchange' }),
  },
  { description: 'Json object with request general information' },
)

export const CryptocurrencyExchangesResponseItemSchema = t.Object({
  name: t.String({ examples: ['Binance'], description: 'Name of cryptocurrency exchange' }),
})

export const CryptocurrencyResponseItemSchema = t.Object(
  {
    symbol: t.String({
      examples: ['BTC/USD'],
      description: 'Cryptocurrency pair codes with slash(/) delimiter',
    }),
    available_exchanges: t.Array(t.String(), {
      examples: [
        ['ABCC', 'Allcoin', 'BTC-Alpha', 'BTCTurk', 'Bibox', 'n.exchange', 'p2pb2b', 'xBTCe'],
      ],
      description: 'List of exchanges where the cryptocurrency is available',
    }),
    currency_base: t.String({
      examples: ['Bitcoin'],
      description: 'Base currency of the cryptocurrency pair',
    }),
    currency_quote: t.String({
      examples: ['US Dollar'],
      description: 'Quote currency of the cryptocurrency pair',
    }),
  },
  { description: 'CryptocurrencyResponseItem represents details of a cryptocurrency' },
)

export const DirectHolderItemSchema = t.Object({
  entity_name: t.String({
    examples: ['Public Investment Fund (Investment Company)'],
    description: 'Refers to the legal name of the institution',
  }),
  date_reported: t.Optional(
    t.String({ examples: ['2025-03-13'], description: 'Refers to date reported' }),
  ),
  shares: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [53600000],
      description: 'Refers to the number of shares owned',
    }),
  ),
  value: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [43148000000],
      description:
        'Total value of shares owned, calculated by multiplying `shares` by the current price',
    }),
  ),
  percent_held: t.Optional(
    t.Number({
      format: 'double',
      examples: [0],
      description:
        'Represents the percentage of shares outstanding that are owned by the financial institution',
    }),
  ),
})

export const DividendsCalendarItemSchema = t.Object(
  {
    symbol: t.Optional(
      t.String({ examples: ['MSFT'], description: 'Ticker symbol of instrument' }),
    ),
    mic_code: t.Optional(
      t.String({
        examples: ['XNGS'],
        description: 'Market identifier code (MIC) under ISO 10383 standard',
      }),
    ),
    exchange: t.Optional(
      t.String({ examples: ['NASDAQ'], description: 'Exchange where instrument is traded' }),
    ),
    ex_date: t.String({ examples: ['2024-02-14'], description: 'Stands for the ex date' }),
    amount: t.Number({
      format: 'double',
      examples: [0.75],
      description: 'Dividend payment amount',
    }),
  },
  { description: 'DividendsCalendarItem represents details of a dividend' },
)

export const ETFsListResponseItemSchema = t.Object({
  symbol: t.String({ examples: ['IVV'], description: 'Instrument symbol (ticker)' }),
  name: t.String({ examples: ['iShares Core S&P 500 ETF'], description: 'Full name of the fund' }),
  country: t.String({ examples: ['United States'], description: 'Country of fund incorporation' }),
  mic_code: t.String({
    examples: ['XNAS'],
    description: 'Market identifier code (MIC) under ISO 10383 standard',
  }),
  fund_family: t.String({
    examples: ['iShares'],
    description: 'Investment company that manages the fund',
  }),
  fund_type: t.String({ examples: ['Large Blend'], description: 'Type of fund' }),
})

export const EarningsItemSchema = t.Object({
  date: t.String({ examples: ['2020-04-30'], description: 'Date of earning release' }),
  time: t.Optional(
    t.String({
      examples: ['After Hours'],
      description:
        'Time of earning release, can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
    }),
  ),
  eps_estimate: t.Optional(
    t.Number({
      format: 'double',
      examples: [2.09],
      description: 'Analyst estimate of the future company earning',
    }),
  ),
  eps_actual: t.Optional(
    t.Number({
      format: 'double',
      examples: [2.55],
      description: 'Actual value of reported earning',
    }),
  ),
  difference: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.46],
      description: 'Delta between `eps_actual` and `eps_estimate`',
    }),
  ),
  surprise_prc: t.Optional(
    t.Number({
      format: 'double',
      examples: [22.01],
      description: 'Surprise in the percentage of the `eps_actual` related to `eps_estimate`',
    }),
  ),
})

export const EdgarFilingFileSchema = t.Object(
  {
    name: t.String({ examples: ['primary_doc.html'], description: 'File name' }),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [2980],
        description: 'File size',
      }),
    ),
    type: t.String({ examples: ['144'], description: 'File type' }),
    url: t.String({
      examples: [
        'https://www.sec.gov/Archives/edgar/data/1711463/000197185724000581/primary_doc.xml',
      ],
      description: 'File full url',
    }),
  },
  { description: 'Filing file object' },
)

export const EdgarFilingValueSchema = t.Object(
  {
    cik: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1711463],
      description: 'CIK code',
    }),
    filed_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1726617600],
      description: 'Filing date in UNIX timestamp',
    }),
    files: t.Optional(t.Array(EdgarFilingFileSchema, { description: 'Filing files' })),
    filing_url: t.String({
      examples: ['https://www.sec.gov/Archives/edgar/data/1711463/0001971857-24-000581-index.htm'],
      description: 'Full URL of the filing',
    }),
    form_type: t.String({ examples: ['144'], description: 'Filing form type' }),
    ticker: t.Array(t.String(), {
      examples: [['AAPL']],
      description: 'Ticker symbols associated with the filing',
    }),
  },
  { description: 'Filing value object' },
)

export const EtfResponseItemAccessSchema = t.Object(
  {
    global: t.String({ examples: ['Basic'], description: 'Level of access to the symbol' }),
    plan: t.String({ examples: ['Basic'], description: 'The individual plan name for the symbol' }),
    plan_business: t.String({
      examples: ['Basic'],
      description: 'The business plan name for the symbol',
    }),
  },
  { description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)' },
)

export const EtfResponseItemSchema = t.Object(
  {
    symbol: t.String({ examples: ['SPY'], description: 'Instrument symbol (ticker)' }),
    name: t.String({ examples: ['SPDR S&P 500 ETF Trust'], description: 'Full name of the ETF' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency of the ETF according to the ISO 4217 standard',
    }),
    exchange: t.String({ examples: ['NYSE'], description: 'Exchange where the ETF is traded' }),
    mic_code: t.String({
      examples: ['ARCX'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    country: t.String({
      examples: ['United States'],
      description: 'Country where the ETF is located',
    }),
    figi_code: t.String({
      examples: ['BBG000BDTF76'],
      description: 'Financial instrument global identifier (FIGI)',
    }),
    cfi_code: t.String({
      examples: ['CECILU'],
      description: 'Classification of Financial Instruments (CFI)',
    }),
    isin: t.String({
      examples: ['US78462F1030'],
      description:
        'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
    }),
    cusip: t.String({
      examples: ['037833100'],
      description:
        'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
    }),
    access: t.Optional(EtfResponseItemAccessSchema),
  },
  { description: 'EtfResponseItem represents details of an ETF' },
)

export const ExchangeScheduleSessionSchema = t.Object(
  {
    open_time: t.String({ examples: ['04:00:00'], description: 'Opening time of the session' }),
    close_time: t.String({ examples: ['09:30:00'], description: 'Closing time of the session' }),
    session_name: t.String({ examples: ['Pre market'], description: 'Name of the session' }),
    session_type: t.String({ examples: ['pre'], description: 'Type of the session' }),
  },
  { description: 'ExchangeScheduleSession represents a trading session' },
)

export const ExchangeScheduleResponseItemSchema = t.Object(
  {
    title: t.String({
      examples: ['NASDAQ/NGS (Global Select Market)'],
      description: 'Official name of exchange',
    }),
    name: t.String({ examples: ['NASDAQ'], description: 'Name of exchange' }),
    code: t.String({
      examples: ['XNYS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    country: t.String({
      examples: ['United States'],
      description: 'Country to which stock exchange belongs to',
    }),
    time_zone: t.String({
      examples: ['America/New_York'],
      description: 'Time zone where exchange is located',
    }),
    sessions: t.Array(ExchangeScheduleSessionSchema, { description: 'Exchange trading hours' }),
  },
  { description: 'ExchangeScheduleResponseItem represents details of an exchange schedule' },
)

export const ExchangesResponseItemAccessSchema = t.Object(
  {
    global: t.String({ examples: ['Pro'], description: 'Level of access to the symbol' }),
    plan: t.String({ examples: ['Pro'], description: 'The individual plan name for the symbol' }),
    plan_business: t.String({
      examples: ['Venture'],
      description: 'The business plan name for the symbol',
    }),
  },
  { description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)' },
)

export const ExchangesResponseItemSchema = t.Object(
  {
    title: t.String({ examples: ['Argentinian Stock Exchange'], description: 'Title of exchange' }),
    name: t.String({ examples: ['BCBA'], description: 'Name of exchange' }),
    code: t.String({
      examples: ['XBUE'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    country: t.String({
      examples: ['Argentina'],
      description: 'Country to which stock exchange belongs to',
    }),
    timezone: t.String({
      examples: ['America/Argentina/Buenos_Aires'],
      description: 'Time zone where exchange is located',
    }),
    access: t.Optional(ExchangesResponseItemAccessSchema),
  },
  { description: 'ExchangesResponseItem represents details of an exchange' },
)

export const ForexResponseItemSchema = t.Object(
  {
    symbol: t.String({
      examples: ['EUR/USD'],
      description: 'Currency pair according to ISO 4217 standard codes with slash(/) delimiter',
    }),
    currency_group: t.String({
      examples: ['Major'],
      description:
        'Group to which currency pair belongs to, could be: Major, Minor, Exotic and Exotic-Cross',
    }),
    currency_base: t.String({
      examples: ['EUR'],
      description: 'Base currency name according to ISO 4217 standard',
    }),
    currency_quote: t.String({
      examples: ['USD'],
      description: 'Quote currency name according to ISO 4217 standard',
    }),
  },
  { description: 'ForexResponseItem represents details of a forex pair' },
)

export const FundHolderItemSchema = t.Object({
  entity_name: t.String({
    examples: ['VANGUARD INDEX FUNDS-Vanguard Total Stock Market Index Fund'],
    description: 'Refers to the legal name of the institution',
  }),
  date_reported: t.Optional(
    t.String({ examples: ['2025-09-30'], description: 'Refers to date reported' }),
  ),
  shares: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [467135722],
      description: 'Refers to the number of shares owned',
    }),
  ),
  value: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [129695568698],
      description:
        'Total value of shares owned, calculated by multiplying `shares` by the current price',
    }),
  ),
  percent_held: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.031600002],
      description:
        'Represents the percentage of shares outstanding that are owned by the financial institution',
    }),
  ),
})

export const FundResponseItemSchema = t.Object(
  {
    symbol: t.String({ examples: ['DIVI'], description: 'Instrument symbol (ticker)' }),
    name: t.String({
      examples: ['AdvisorShares Athena High Dividend ETF'],
      description: 'Full name of the fund',
    }),
    country: t.String({
      examples: ['United States'],
      description: 'Country where the fund is located',
    }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency of the fund according to the ISO 4217 standard',
    }),
    exchange: t.String({ examples: ['NYSE'], description: 'Exchange where the fund is traded' }),
    mic_code: t.String({
      examples: ['ARCX'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    type: t.String({ examples: ['ETF'], description: 'Type of the fund' }),
    figi_code: t.String({
      examples: ['BBG00161BCW4'],
      description: 'Financial instrument global identifier (FIGI)',
    }),
    cfi_code: t.String({
      examples: ['CECILU'],
      description: 'Classification of Financial Instruments (CFI)',
    }),
    isin: t.String({
      examples: ['GB00B65TLW28'],
      description:
        'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
    }),
    cusip: t.String({
      examples: ['35473P108'],
      description:
        'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
    }),
    access: t.Optional(EtfResponseItemAccessSchema),
  },
  { description: 'FundResponseItem represents details of a fund' },
)

export const GetAssetsResponseItemSchema = t.Object({
  code: t.String({ examples: ['AUD'], description: 'Currency code' }),
  description: t.Optional(
    t.String({ examples: ['Australian Dollar'], description: 'Description of the asset' }),
  ),
  icon: t.Optional(
    t.String({
      examples: ['https://twelvedata.com/icons/AUD.svg'],
      description: 'Icon of the asset',
    }),
  ),
  mic_code: t.String({
    examples: ['PHYSICAL_CURRENCY'],
    description: 'Market identifier code, e.g. DIGITAL_CURRENCY, PHYSICAL_CURRENCY, etc.',
  }),
  symbol: t.Optional(t.String({ examples: ['A$'], description: 'Currency symbol' })),
})

export const IncomeStatementBlockOperatingExpenseSchema = t.Object(
  {
    research_and_development: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [6306000000],
        description: 'Refers to research & development (R&D) expenses',
      }),
    ),
    selling_general_and_administrative: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [6449000000],
        description: 'Refers to selling, general and administrative (SG&A) expenses',
      }),
    ),
    other_operating_expenses: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Refers to other operating expenses',
      }),
    ),
  },
  { description: 'Operating expense details' },
)

export const IncomeStatementBlockNonOperatingInterestSchema = t.Object(
  {
    income: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [650000000],
        description: 'Refers to non-operating interest income',
      }),
    ),
    expense: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [694000000],
        description: 'Refers to non-operating interest expense',
      }),
    ),
  },
  { description: 'Non-operating interest details' },
)

export const IncomeStatementBlockSchema = t.Object({
  fiscal_date: t.String({ examples: ['2021-12-31'], description: 'Date of fiscal period ending' }),
  quarter: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1],
      description: 'Fiscal quarter. Visible when `&period=quarterly`',
    }),
  ),
  year: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [2022],
      description: 'Fiscal year',
    }),
  ),
  sales: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [123945000000],
      description: 'Refers to total reported revenue',
    }),
  ),
  cost_of_goods: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [69702000000],
      description: 'Refers to cost of revenue',
    }),
  ),
  gross_profit: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [54243000000],
      description: 'Refers to net gross profit: `sales` - `cost_of_goods`',
    }),
  ),
  operating_expense: t.Optional(IncomeStatementBlockOperatingExpenseSchema),
  operating_income: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [41488000000],
      description:
        'Refers to net operating income: `gross_profit` - `research_and_development` - `selling_general_and_administrative`',
    }),
  ),
  non_operating_interest: t.Optional(IncomeStatementBlockNonOperatingInterestSchema),
  other_income_expense: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [-203000000],
      description: 'Refers to other incomes or expenses',
    }),
  ),
  pretax_income: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [41241000000],
      description:
        'Refers to earnings before tax: `operating_income` + `net_non_operating_interest` - `other_income_expense`',
    }),
  ),
  income_tax: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [6611000000],
      description: 'Refers to a tax provision',
    }),
  ),
  net_income: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [34630000000],
      description: 'Refers to net income: `pretax_income` - `income_tax`',
    }),
  ),
  eps_basic: t.Optional(
    t.Number({
      format: 'double',
      examples: [2.11],
      description: 'Refers to earnings per share (EPS)',
    }),
  ),
  eps_diluted: t.Optional(
    t.Number({
      format: 'double',
      examples: [2.1],
      description: 'Refers to diluted earnings per share (EPS)',
    }),
  ),
  basic_shares_outstanding: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [16391724000],
      description: 'Refers for the shares outstanding held by all its shareholders',
    }),
  ),
  diluted_shares_outstanding: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [16391724000],
      description:
        'Refers to the total number of shares a company would have if all dilutive securities were exercised and converted into shares',
    }),
  ),
  ebit: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [41488000000],
      description: 'Refers to earnings before interest and taxes (EBIT) measure',
    }),
  ),
  ebitda: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [44632000000],
      description:
        'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure',
    }),
  ),
  net_income_continuous_operations: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [0],
      description:
        'Refers to the after-tax earnings that a business has generated from its operational activities',
    }),
  ),
  minority_interests: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [0],
      description: 'Refers to amount of minority interests paid out',
    }),
  ),
  preferred_stock_dividends: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [0],
      description:
        "Refers to dividend that is allocated to and paid on a company's preferred shares",
    }),
  ),
})

export const IncomeStatementItemRevenueSchema = t.Object(
  {
    total_revenue: t.Optional(
      t.Number({ format: 'double', examples: [383285000000], description: 'Total revenue' }),
    ),
    operating_revenue: t.Optional(
      t.Number({ format: 'double', examples: [383285000000], description: 'Operating revenue' }),
    ),
  },
  { description: 'Revenue information' },
)

export const IncomeStatementItemGrossProfitCostOfRevenueSchema = t.Object(
  {
    cost_of_revenue_value: t.Optional(
      t.Number({
        format: 'double',
        examples: [214137000000],
        description: 'Cost of revenue value',
      }),
    ),
    excise_taxes: t.Optional(
      t.Number({ format: 'double', examples: [214137000000], description: 'Excise taxes' }),
    ),
    reconciled_cost_of_revenue: t.Optional(
      t.Number({
        format: 'double',
        examples: [214137000000],
        description: 'Reconciled cost of revenue',
      }),
    ),
  },
  { description: 'Cost of revenue information' },
)

export const IncomeStatementItemGrossProfitSchema = t.Object(
  {
    gross_profit_value: t.Optional(
      t.Number({ format: 'double', examples: [169148000000], description: 'Gross profit value' }),
    ),
    cost_of_revenue: t.Optional(IncomeStatementItemGrossProfitCostOfRevenueSchema),
  },
  { description: 'Gross profit information' },
)

export const IncomeStatementItemOperatingIncomeSchema = t.Object(
  {
    operating_income_value: t.Optional(
      t.Number({
        format: 'double',
        examples: [114301000000],
        description: 'Operating income value',
      }),
    ),
    total_operating_income_as_reported: t.Optional(
      t.Number({
        format: 'double',
        examples: [114301000000],
        description: 'Total operating income as reported',
      }),
    ),
    operating_expense: t.Optional(
      t.Number({ format: 'double', examples: [54847000000], description: 'Operating expense' }),
    ),
    other_operating_expenses: t.Optional(
      t.Number({
        format: 'double',
        examples: [114301000000],
        description: 'Other operating expenses',
      }),
    ),
    total_expenses: t.Optional(
      t.Number({ format: 'double', examples: [268984000000], description: 'Total expenses' }),
    ),
  },
  { description: 'Operating income information' },
)

export const IncomeStatementItemNetIncomeSchema = t.Object(
  {
    net_income_value: t.Optional(
      t.Number({ format: 'double', examples: [96995000000], description: 'Net income value' }),
    ),
    net_income_common_stockholders: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Net income common stockholders',
      }),
    ),
    net_income_including_noncontrolling_interests: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Net income including noncontrolling interests',
      }),
    ),
    net_income_from_tax_loss_carryforward: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Net income from tax loss carryforward',
      }),
    ),
    net_income_extraordinary: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Net income extraordinary',
      }),
    ),
    net_income_discontinuous_operations: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Net income discontinuous operations',
      }),
    ),
    net_income_continuous_operations: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Net income continuous operations',
      }),
    ),
    net_income_from_continuing_operation_net_minority_interest: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Net income from continuing operation net minority interest',
      }),
    ),
    net_income_from_continuing_and_discontinued_operation: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Net income from continuing and discontinued operation',
      }),
    ),
    normalized_income: t.Optional(
      t.Number({ format: 'double', examples: [96995000000], description: 'Normalized income' }),
    ),
    minority_interests: t.Optional(
      t.Number({ format: 'double', examples: [96995000000], description: 'Minority interests' }),
    ),
  },
  { description: 'Net income information' },
)

export const IncomeStatementItemEarningsPerShareSchema = t.Object(
  {
    diluted_eps: t.Optional(
      t.Number({ format: 'double', examples: [6.13], description: 'Diluted EPS' }),
    ),
    basic_eps: t.Optional(
      t.Number({ format: 'double', examples: [6.16], description: 'Basic EPS' }),
    ),
    continuing_and_discontinued_diluted_eps: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Continuing and discontinued diluted EPS',
      }),
    ),
    continuing_and_discontinued_basic_eps: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Continuing and discontinued basic EPS',
      }),
    ),
    normalized_diluted_eps: t.Optional(
      t.Number({ format: 'double', examples: [6.16], description: 'Normalized diluted EPS' }),
    ),
    normalized_basic_eps: t.Optional(
      t.Number({ format: 'double', examples: [6.16], description: 'Normalized basic EPS' }),
    ),
    reported_normalized_diluted_eps: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Reported normalized diluted EPS',
      }),
    ),
    reported_normalized_basic_eps: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Reported normalized basic EPS',
      }),
    ),
    diluted_eps_other_gains_losses: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Diluted EPS other gains losses',
      }),
    ),
    tax_loss_carryforward_diluted_eps: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Tax loss carryforward diluted EPS',
      }),
    ),
    diluted_accounting_change: t.Optional(
      t.Number({ format: 'double', examples: [6.16], description: 'Diluted accounting change' }),
    ),
    diluted_extraordinary: t.Optional(
      t.Number({ format: 'double', examples: [6.16], description: 'Diluted extraordinary' }),
    ),
    diluted_discontinuous_operations: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Diluted discontinuous operations',
      }),
    ),
    diluted_continuous_operations: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Diluted continuous operations',
      }),
    ),
    basic_eps_other_gains_losses: t.Optional(
      t.Number({ format: 'double', examples: [6.16], description: 'Basic EPS other gains losses' }),
    ),
    tax_loss_carryforward_basic_eps: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Tax loss carryforward basic EPS',
      }),
    ),
    basic_accounting_change: t.Optional(
      t.Number({ format: 'double', examples: [6.16], description: 'Basic accounting change' }),
    ),
    basic_extraordinary: t.Optional(
      t.Number({ format: 'double', examples: [6.16], description: 'Basic extraordinary' }),
    ),
    basic_discontinuous_operations: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.16],
        description: 'Basic discontinuous operations',
      }),
    ),
    basic_continuous_operations: t.Optional(
      t.Number({ format: 'double', examples: [6.16], description: 'Basic continuous operations' }),
    ),
    diluted_ni_avail_to_common_stockholders: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Diluted NI available to common stockholders',
      }),
    ),
    average_dilution_earnings: t.Optional(
      t.Number({
        format: 'double',
        examples: [96995000000],
        description: 'Average dilution earnings',
      }),
    ),
  },
  { description: 'Earnings per share information' },
)

export const IncomeStatementItemExpensesSchema = t.Object(
  {
    total_expenses: t.Optional(
      t.Number({ format: 'double', examples: [268984000000], description: 'Total expenses' }),
    ),
    selling_general_and_administration_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [24932000000],
        description: 'Selling general and administration expense',
      }),
    ),
    selling_and_marketing_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [24932000000],
        description: 'Selling and marketing expense',
      }),
    ),
    general_and_administrative_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [24932000000],
        description: 'General and administrative expense',
      }),
    ),
    other_general_and_administrative_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [24932000000],
        description: 'Other general and administrative expense',
      }),
    ),
    depreciation_amortization_depletion_income_statement: t.Optional(
      t.Number({
        format: 'double',
        examples: [29915000000],
        description: 'Depreciation amortization depletion income statement',
      }),
    ),
    research_and_development_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [29915000000],
        description: 'Research and development expense',
      }),
    ),
    insurance_and_claims_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [29915000000],
        description: 'Insurance and claims expense',
      }),
    ),
    rent_and_landing_fees: t.Optional(
      t.Number({ format: 'double', examples: [29915000000], description: 'Rent and landing fees' }),
    ),
    salaries_and_wages_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [29915000000],
        description: 'Salaries and wages expense',
      }),
    ),
    rent_expense_supplemental: t.Optional(
      t.Number({
        format: 'double',
        examples: [29915000000],
        description: 'Rent expense supplemental',
      }),
    ),
    provision_for_doubtful_accounts: t.Optional(
      t.Number({
        format: 'double',
        examples: [29915000000],
        description: 'Provision for doubtful accounts',
      }),
    ),
  },
  { description: 'Expenses information' },
)

export const IncomeStatementItemInterestIncomeAndExpenseSchema = t.Object(
  {
    interest_income: t.Optional(
      t.Number({ format: 'double', examples: [3750000000], description: 'Interest income' }),
    ),
    interest_expense: t.Optional(
      t.Number({ format: 'double', examples: [3933000000], description: 'Interest expense' }),
    ),
    net_interest_income: t.Optional(
      t.Number({ format: 'double', examples: [-183000000], description: 'Net interest income' }),
    ),
    net_non_operating_interest_income_expense: t.Optional(
      t.Number({
        format: 'double',
        examples: [-183000000],
        description: 'Net non operating interest income expense',
      }),
    ),
    interest_expense_non_operating: t.Optional(
      t.Number({
        format: 'double',
        examples: [3933000000],
        description: 'Interest expense non operating',
      }),
    ),
    interest_income_non_operating: t.Optional(
      t.Number({
        format: 'double',
        examples: [3750000000],
        description: 'Interest income non operating',
      }),
    ),
  },
  { description: 'Interest income and expense information' },
)

export const IncomeStatementItemOtherIncomeAndExpensesSchema = t.Object(
  {
    other_income_expense: t.Optional(
      t.Number({ format: 'double', examples: [-382000000], description: 'Other income expense' }),
    ),
    other_non_operating_income_expenses: t.Optional(
      t.Number({
        format: 'double',
        examples: [-382000000],
        description: 'Other non operating income expenses',
      }),
    ),
    special_income_charges: t.Optional(
      t.Number({ format: 'double', examples: [382000000], description: 'Special income charges' }),
    ),
    gain_on_sale_of_ppe: t.Optional(
      t.Number({ format: 'double', examples: [382000000], description: 'Gain on sale of PPE' }),
    ),
    gain_on_sale_of_business: t.Optional(
      t.Number({
        format: 'double',
        examples: [382000000],
        description: 'Gain on sale of business',
      }),
    ),
    gain_on_sale_of_security: t.Optional(
      t.Number({
        format: 'double',
        examples: [382000000],
        description: 'Gain on sale of security',
      }),
    ),
    other_special_charges: t.Optional(
      t.Number({ format: 'double', examples: [382000000], description: 'Other special charges' }),
    ),
    write_off: t.Optional(
      t.Number({ format: 'double', examples: [382000000], description: 'Write off' }),
    ),
    impairment_of_capital_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [382000000],
        description: 'Impairment of capital assets',
      }),
    ),
    restructuring_and_merger_acquisition: t.Optional(
      t.Number({
        format: 'double',
        examples: [382000000],
        description: 'Restructuring and merger acquisition',
      }),
    ),
    securities_amortization: t.Optional(
      t.Number({ format: 'double', examples: [382000000], description: 'Securities amortization' }),
    ),
    earnings_from_equity_interest: t.Optional(
      t.Number({
        format: 'double',
        examples: [382000000],
        description: 'Earnings from equity interest',
      }),
    ),
    earnings_from_equity_interest_net_of_tax: t.Optional(
      t.Number({
        format: 'double',
        examples: [382000000],
        description: 'Earnings from equity interest net of tax',
      }),
    ),
    total_other_finance_cost: t.Optional(
      t.Number({
        format: 'double',
        examples: [382000000],
        description: 'Total other finance cost',
      }),
    ),
  },
  { description: 'Other income and expenses information' },
)

export const IncomeStatementItemTaxesSchema = t.Object(
  {
    tax_provision: t.Optional(
      t.Number({ format: 'double', examples: [16741000000], description: 'Tax provision' }),
    ),
    tax_effect_of_unusual_items: t.Optional(
      t.Number({ format: 'double', examples: [0], description: 'Tax effect of unusual items' }),
    ),
    tax_rate_for_calculations: t.Optional(
      t.Number({ format: 'double', examples: [0.147], description: 'Tax rate for calculations' }),
    ),
    other_taxes: t.Optional(
      t.Number({ format: 'double', examples: [0], description: 'Other taxes' }),
    ),
  },
  { description: 'Taxes information' },
)

export const IncomeStatementItemDepreciationAndAmortizationSchema = t.Object(
  {
    depreciation_amortization_depletion: t.Optional(
      t.Number({
        format: 'double',
        examples: [129188000000],
        description: 'Depreciation amortization depletion',
      }),
    ),
    amortization_of_intangibles: t.Optional(
      t.Number({
        format: 'double',
        examples: [129188000000],
        description: 'Amortization of intangibles',
      }),
    ),
    depreciation: t.Optional(
      t.Number({ format: 'double', examples: [129188000000], description: 'Depreciation' }),
    ),
    amortization: t.Optional(
      t.Number({ format: 'double', examples: [129188000000], description: 'Amortization' }),
    ),
    depletion: t.Optional(
      t.Number({ format: 'double', examples: [129188000000], description: 'Depletion' }),
    ),
    depreciation_and_amortization_in_income_statement: t.Optional(
      t.Number({
        format: 'double',
        examples: [129188000000],
        description: 'Depreciation and amortization in income statement',
      }),
    ),
  },
  { description: 'Depreciation and amortization information' },
)

export const IncomeStatementItemEbitdaSchema = t.Object(
  {
    ebitda_value: t.Optional(
      t.Number({ format: 'double', examples: [129188000000], description: 'EBITDA value' }),
    ),
    normalized_ebitda_value: t.Optional(
      t.Number({
        format: 'double',
        examples: [129188000000],
        description: 'Normalized EBITDA value',
      }),
    ),
    ebit_value: t.Optional(
      t.Number({ format: 'double', examples: [117669000000], description: 'EBIT value' }),
    ),
  },
  { description: 'EBITDA information' },
)

export const IncomeStatementItemDividendsAndSharesSchema = t.Object(
  {
    dividend_per_share: t.Optional(
      t.Number({ format: 'double', examples: [15812547000], description: 'Dividend per share' }),
    ),
    diluted_average_shares: t.Optional(
      t.Number({
        format: 'double',
        examples: [15812547000],
        description: 'Diluted average shares',
      }),
    ),
    basic_average_shares: t.Optional(
      t.Number({ format: 'double', examples: [15744231000], description: 'Basic average shares' }),
    ),
    preferred_stock_dividends: t.Optional(
      t.Number({
        format: 'double',
        examples: [15744231000],
        description: 'Preferred stock dividends',
      }),
    ),
    other_under_preferred_stock_dividend: t.Optional(
      t.Number({
        format: 'double',
        examples: [15744231000],
        description: 'Other under preferred stock dividend',
      }),
    ),
  },
  { description: 'Dividends and shares information' },
)

export const IncomeStatementItemUnusualItemsSchema = t.Object(
  {
    total_unusual_items: t.Optional(
      t.Number({ format: 'double', examples: [11519000000], description: 'Total unusual items' }),
    ),
    total_unusual_items_excluding_goodwill: t.Optional(
      t.Number({
        format: 'double',
        examples: [11519000000],
        description: 'Total unusual items excluding goodwill',
      }),
    ),
  },
  { description: 'Unusual items information' },
)

export const IncomeStatementItemDepreciationSchema = t.Object(
  {
    reconciled_depreciation: t.Optional(
      t.Number({
        format: 'double',
        examples: [11519000000],
        description: 'Reconciled depreciation',
      }),
    ),
  },
  { description: 'Depreciation information' },
)

export const IncomeStatementItemPretaxIncomeSchema = t.Object(
  {
    pretax_income_value: t.Optional(
      t.Number({ format: 'double', examples: [113736000000], description: 'Pretax income value' }),
    ),
  },
  { description: 'Pretax income information' },
)

export const IncomeStatementItemSpecialIncomeChargesSchema = t.Object(
  {
    special_income_charges_value: t.Optional(
      t.Number({
        format: 'double',
        examples: [113736000000],
        description: 'Special income charges value',
      }),
    ),
  },
  { description: 'Special income charges information' },
)

export const IncomeStatementItemSchema = t.Object(
  {
    fiscal_date: t.String({
      examples: ['2023-09-30'],
      description: 'Date of fiscal period ending',
    }),
    year: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [2022],
      description: 'Fiscal year',
    }),
    revenue: t.Optional(IncomeStatementItemRevenueSchema),
    gross_profit: t.Optional(IncomeStatementItemGrossProfitSchema),
    operating_income: t.Optional(IncomeStatementItemOperatingIncomeSchema),
    net_income: t.Optional(IncomeStatementItemNetIncomeSchema),
    earnings_per_share: t.Optional(IncomeStatementItemEarningsPerShareSchema),
    expenses: t.Optional(IncomeStatementItemExpensesSchema),
    interest_income_and_expense: t.Optional(IncomeStatementItemInterestIncomeAndExpenseSchema),
    other_income_and_expenses: t.Optional(IncomeStatementItemOtherIncomeAndExpensesSchema),
    taxes: t.Optional(IncomeStatementItemTaxesSchema),
    depreciation_and_amortization: t.Optional(IncomeStatementItemDepreciationAndAmortizationSchema),
    ebitda: t.Optional(IncomeStatementItemEbitdaSchema),
    dividends_and_shares: t.Optional(IncomeStatementItemDividendsAndSharesSchema),
    unusual_items: t.Optional(IncomeStatementItemUnusualItemsSchema),
    depreciation: t.Optional(IncomeStatementItemDepreciationSchema),
    pretax_income: t.Optional(IncomeStatementItemPretaxIncomeSchema),
    special_income_charges: t.Optional(IncomeStatementItemSpecialIncomeChargesSchema),
  },
  { description: 'IncomeStatementItem represents a single income statement record' },
)

export const IndexSchema = t.Object(
  {
    country: t.Optional(t.String()),
    currency: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    name: t.Optional(t.String()),
    symbol: t.Optional(t.String()),
  },
  { description: 'Indices info' },
)

export const InstitutionalHolderItemSchema = t.Object({
  entity_name: t.String({
    examples: ['Vanguard Group Inc'],
    description: 'Refers to the legal name of the institution',
  }),
  date_reported: t.Optional(
    t.String({ examples: ['2025-09-30'], description: 'Refers to date reported' }),
  ),
  shares: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1399427162],
      description: 'Refers to the number of shares owned',
    }),
  ),
  value: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [388536977757],
      description:
        'Total value of shares owned, calculated by multiplying `shares` by the current price',
    }),
  ),
  percent_held: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.0947],
      description:
        'Represents the percentage of shares outstanding that are owned by the financial institution',
    }),
  ),
})

export const LastChangeResponseItemSchema = t.Object({
  symbol: t.String({ examples: ['AAPL'], description: 'Ticker of the company' }),
  mic_code: t.String({
    examples: ['XNAS'],
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
  }),
  last_change: t.String({
    examples: ['2023-10-14 12:22:48'],
    description: 'The date and time of last changes, in `2006-01-02 15:04:05` format',
  }),
})

export const MarketMoversResponseValueSchema = t.Object({
  symbol: t.String({ examples: ['BSET'], description: 'The exchange symbol ticker' }),
  name: t.String({
    examples: ['Bassett Furniture Industries Inc'],
    description: 'The official name of the instrument',
  }),
  exchange: t.Optional(
    t.String({ examples: ['NASDAQ'], description: 'Exchange where instrument is traded' }),
  ),
  mic_code: t.Optional(
    t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
  ),
  datetime: t.String({
    examples: ['2023-10-01 12:00:00Z'],
    description: 'The last updated datetime timestamp',
  }),
  last: t.Number({
    format: 'double',
    examples: [17.25],
    description: 'The latest available price for the symbol today',
  }),
  high: t.Number({
    format: 'double',
    examples: [18],
    description: 'The highest price for the symbol today',
  }),
  low: t.Number({
    format: 'double',
    examples: [16.5],
    description: 'The lowest price for the symbol today',
  }),
  volume: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [108297],
    description: 'The trading volume of the symbol today',
  }),
  change: t.Number({
    format: 'double',
    examples: [3.31],
    description: 'The value of the change since the previous day',
  }),
  percent_change: t.Number({
    format: 'double',
    examples: [23.74462],
    description: 'The percentage change since the previous day',
  }),
})

export const MarketMoversResponseBodySchema = t.Object({
  values: t.Array(MarketMoversResponseValueSchema, { description: 'Market movers list' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const MarketStateResponseItemSchema = t.Object({
  name: t.String({ examples: ['NYSE'], description: 'The full name of exchange' }),
  code: t.String({
    examples: ['XNYS'],
    description: 'Market identifier code (MIC) under ISO 10383 standard',
  }),
  country: t.String({
    examples: ['United States'],
    description: 'Country where the exchange is located',
  }),
  is_market_open: t.Boolean({
    examples: [true],
    description: 'Indicates if the market is currently open',
  }),
  time_after_open: t.String({
    examples: ['02:39:03'],
    description:
      'Time after market opening in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
  }),
  time_to_open: t.String({
    examples: ['00:00:00'],
    description:
      'Time to market opening in <code>HH:MM:SS</code> format; if currently open - returns <code>00:00:00</code>',
  }),
  time_to_close: t.String({
    examples: ['05:20:57'],
    description:
      'Time to market closing in <code>HH:MM:SS</code> format; if currently closed - returns <code>00:00:00</code>',
  }),
})

export const MoneyMarketFundsListResponseListItemSchema = t.Object({
  symbol: t.String({ examples: ['IE00BK8M8M59'], description: 'Fund symbol (ISIN or ticker)' }),
  name: t.String({
    examples: ['BlackRock ICS Sterling Liquid Environmentally Aware Fund'],
    description: 'Fund name',
  }),
  currency: t.Optional(
    t.String({ examples: ['GBP'], description: 'Currency in which the fund is denominated' }),
  ),
  share_class: t.Optional(t.String({ examples: ['Premier Dis'], description: 'Share class' })),
  fund_family: t.Optional(
    t.String({
      examples: ['BlackRock ICS'],
      description: 'Investment company family that manages the fund',
    }),
  ),
  fund_type: t.Optional(
    t.String({ examples: ['Short-Term Variable NAV'], description: 'Type of fund' }),
  ),
  regulatory_structure: t.Optional(
    t.String({ examples: ['UCITS'], description: 'Regulatory structure' }),
  ),
  domicile: t.Optional(
    t.String({
      examples: ['IE'],
      description: 'Country of fund domicile (ISO 3166-1 alpha-2 code)',
    }),
  ),
  issuing_company: t.Optional(
    t.String({
      examples: ['BlackRock Asset Management Ireland Limited'],
      description: 'Company that issues the fund',
    }),
  ),
})

export const MoneyMarketFundsWorldResponseItemSummarySchema = t.Object(
  {
    symbol: t.Optional(
      t.String({ examples: ['0P0001JPU9'], description: 'Fund symbol (ISIN or ticker)' }),
    ),
    name: t.Optional(
      t.String({
        examples: ['BlackRock Institutional Cash Series Euro Ultra Short Bond Fund J (Acc) Shares'],
        description: 'Fund name',
      }),
    ),
    currency: t.Optional(
      t.String({ examples: ['EUR'], description: 'Currency in which the fund is denominated' }),
    ),
    share_class: t.Optional(t.String({ examples: ['Class J Acc'], description: 'Share class' })),
    fund_type: t.Optional(
      t.String({ examples: ['Standard Variable NAV'], description: 'Type of fund' }),
    ),
    total_fund_size_millions: t.Optional(
      t.Number({
        format: 'double',
        examples: [6698.38961],
        description: 'Total fund size in millions',
      }),
    ),
    daily_factor: t.Optional(
      t.Number({ format: 'double', examples: [0], description: 'Daily distribution factor' }),
    ),
    daily_liquidity_pct_nav: t.Optional(
      t.Number({
        format: 'double',
        examples: [14.79],
        description: 'Daily liquid assets as a percentage of NAV',
      }),
    ),
    weekly_liquidity_pct_nav: t.Optional(
      t.Number({
        format: 'double',
        examples: [21.27],
        description: 'Weekly liquid assets as a percentage of NAV',
      }),
    ),
    wam_days: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [75],
        description: 'Weighted average maturity in days',
      }),
    ),
    wal_days: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [233],
        description: 'Weighted average life in days',
      }),
    ),
    daily_netflows: t.Optional(
      t.Number({ format: 'double', examples: [-1589284.92], description: 'Daily net flows' }),
    ),
    as_of_date: t.Optional(
      t.String({ examples: ['2026-05-26'], description: 'Date the snapshot data is as of' }),
    ),
    fund_overview: t.Optional(
      t.String({
        examples: [
          'The Fund aims to generate income and a reasonable degree of liquidity consistent with low volatility of capital through a portfolio of high credit quality fixed income securities and money market instruments. The investment manager takes into account environmental, social and governance criteria when selecting investments.',
        ],
        description: 'Fund overview text',
      }),
    ),
    nav: t.Optional(t.Number({ format: 'double', description: 'Net asset value' })),
    yield_1m: t.Optional(
      t.Number({ format: 'double', examples: [0.0023], description: '1-month yield' }),
    ),
    yield_3m: t.Optional(
      t.Number({ format: 'double', examples: [0.0062], description: '3-month yield' }),
    ),
    yield_6m: t.Optional(
      t.Number({ format: 'double', examples: [0.0114], description: '6-month yield' }),
    ),
    yield_1y: t.Optional(
      t.Number({ format: 'double', examples: [0.0226], description: '1-year yield' }),
    ),
  },
  { description: 'Fund identity and screener metrics' },
)

export const MoneyMarketFundsWorldResponseItemSchema = t.Object({
  summary: MoneyMarketFundsWorldResponseItemSummarySchema,
  key_facts: t.Optional(
    t.Record(t.String(), t.Object({}), {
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
      description: 'Key facts about the fund. Contents vary by fund and source document.',
    }),
  ),
  risk_indicator: t.Optional(
    t.Record(t.String(), t.Object({}), {
      examples: [{ label: 'Lower Risk', scale_max: 7, value: 1 }],
      description: 'Risk indicator details. Contents vary by fund and source document.',
    }),
  ),
  key_risks: t.Optional(
    t.Array(t.String(), {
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
      description: 'Key risks of the fund. Contents vary by fund and source document.',
    }),
  ),
})

export const MutualFundsListResponseListItemSchema = t.Object({
  symbol: t.String({ examples: ['0P0001LCQ3'], description: 'Fund symbol ticker' }),
  name: t.String({ examples: ['JNL Small Cap Index Fund (I)'], description: 'Fund name' }),
  country: t.String({ examples: ['United States'], description: 'Country of fund incorporation' }),
  fund_family: t.String({
    examples: ['Jackson National'],
    description: 'Investment company that manages the fund',
  }),
  fund_type: t.String({ examples: ['Small Blend'], description: 'Type of fund' }),
  performance_rating: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [2],
      description: 'Performance rating from `0` to `5`',
    }),
  ),
  risk_rating: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [4],
      description: 'Risk rating from `0` to `5`',
    }),
  ),
  currency: t.String({
    examples: ['USD'],
    description: 'Currency code in which the fund is denominated',
  }),
  exchange: t.String({ examples: ['OTC'], description: 'Exchange name where the fund is listed' }),
  mic_code: t.String({
    examples: ['OTCM'],
    description: 'Market identifier code (MIC) under ISO 10383 standard',
  }),
})

export const OptionSideSchema = t.Object({
  ask: t.Optional(t.Number({ format: 'double' })),
  bid: t.Optional(t.Number({ format: 'double' })),
  change: t.Optional(t.Number({ format: 'double' })),
  contract_name: t.Optional(t.String()),
  implied_volatility: t.Optional(t.Number({ format: 'double' })),
  in_the_money: t.Optional(t.Boolean()),
  last_price: t.Optional(t.Number({ format: 'double' })),
  last_trade_date: t.Optional(t.String()),
  open_interest: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  option_id: t.Optional(t.String()),
  percent_change: t.Optional(t.Number({ format: 'double' })),
  strike: t.Optional(t.Number({ format: 'double' })),
  volume: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PressReleaseSchema = t.Object({
  id: t.String({ examples: ['20251201SF35699'], description: 'Press release unique identifier' }),
  datetime: t.String({
    examples: ['2021-11-12T11:21:00+01:00'],
    description: 'Press release date in ISO 8601 format',
  }),
  title: t.String({
    examples: [
      'NVIDIA and Synopsys Announce Strategic Partnership to Revolutionize Engineering and Design',
    ],
    description: 'Press release title',
  }),
  body: t.String({
    examples: [
      '&lt;b&gt;Key Highlights&lt;/b&gt;&lt;ul&gt;&lt;li&gt;Multi-year collaboration spans NVIDIA CUDA accelerated computing, agentic and physical AI, and Omniverse digital twins to achieve simulation speed and scale previously unattainable through traditional CPU computing – opening new market opportunities across engineering.&lt;/li&gt;&lt;li&gt;To further adoption of GPU-accelerated engineering solutions, the companies will collaborate in engineering and marketing activities.&lt;/li&gt;&lt;li&gt;NVIDIA invested $2 billion in Synopsys common stock.&lt;/li&gt;&lt;/ul&gt;...',
    ],
    description: 'Press release body in html format',
  }),
  style: t.Optional(
    t.String({
      examples: ['/* Style Definitions */ ...'],
      description: 'Custom style applied to the release',
    }),
  ),
  language: t.Optional(
    t.Array(t.String(), {
      examples: [['en', 'en-US']],
      description: 'Press release language codes',
    }),
  ),
})

export const PressReleasePaginationSchema = t.Object(
  {
    current_page: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1],
      description: 'Current page number',
    }),
    per_page: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'Number of press releases per page',
    }),
  },
  {
    description:
      'PressReleasePagination describes the page a press releases response was taken from. It is both the\nupstream wire shape and the documented response block, so the two cannot drift apart.',
  },
)

export const GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema =
  t.Object({
    sector: t.Optional(
      t.String({ examples: ['Industrials'], description: 'Sector category of a fund exposure' }),
    ),
    weight: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.1742],
        description: 'Weight of a fund exposure in a sector',
      }),
    ),
  })

export const GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema = t.Object(
  {
    cash: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.0043],
        description: 'Percentage of overall portfolio composition in cash',
      }),
    ),
    stocks: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.9956],
        description: 'Percentage of overall portfolio composition in stocks',
      }),
    ),
    preferred_stocks: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Percentage of overall portfolio composition in preferred stocks',
      }),
    ),
    convertables: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Percentage of overall portfolio composition in convertable securities',
      }),
    ),
    bonds: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Percentage of overall portfolio composition in bond',
      }),
    ),
    others: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Percentage of overall portfolio composition in other forms of holding',
      }),
    ),
  },
  {
    description:
      'Asset allocation of the fund by different asset classes and their respective weights',
  },
)

export const GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema = t.Object({
  symbol: t.Optional(
    t.String({ examples: ['BBWI'], description: 'Symbol ticker of a holding instrument' }),
  ),
  name: t.Optional(
    t.String({ examples: ['Bath & Body Works Inc'], description: 'Name of a holding instrument' }),
  ),
  exchange: t.Optional(
    t.String({ examples: ['NASDAQ'], description: 'Exchange where instrument is traded' }),
  ),
  mic_code: t.Optional(
    t.String({
      examples: ['XNAS'],
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    }),
  ),
  weight: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.00624],
      description: 'Weight of a holding instrument in overall portfolio composition',
    }),
  ),
})

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema =
  t.Object(
    {
      fund: t.Optional(
        t.Number({ format: 'double', description: 'Average maturity of bond holding of a fund' }),
      ),
      category: t.Optional(
        t.Number({
          format: 'double',
          examples: [1.97],
          description: 'Average maturity of bond holding of funds in the same category',
        }),
      ),
    },
    { description: 'Average maturity of bond holdings for the fund and its category' },
  )

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema =
  t.Object(
    {
      fund: t.Optional(
        t.Number({ format: 'double', description: 'Average duration of bond holding of a fund' }),
      ),
      category: t.Optional(
        t.Number({
          format: 'double',
          examples: [1.64],
          description: 'Average duration of bond holding of funds in the same category',
        }),
      ),
    },
    { description: 'Average duration of bond holdings for the fund and its category' },
  )

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema =
  t.Object({
    grade: t.Optional(
      t.String({
        examples: ['U.S. Government'],
        description: 'Rating of bond holding of a fund from AAA to below B',
      }),
    ),
    weight: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Weight of bond holding in fund portfolio',
      }),
    ),
  })

export const GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema = t.Object(
  {
    average_maturity: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageMaturitySchema,
    ),
    average_duration: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownAverageDurationSchema,
    ),
    credit_quality: t.Optional(
      t.Array(
        GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownCreditQualityInnerSchema,
        {
          description:
            'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
        },
      ),
    ),
  },
  {
    description: 'Breakdown of the fund’s bond holdings by maturity, duration, and credit quality',
  },
)

export const ResponseMutualFundWorldCompositionSchema = t.Object(
  {
    major_market_sectors: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema, {
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      }),
    ),
    asset_allocation: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
    ),
    top_holdings: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema, {
        description:
          'Top holdings of the fund with their respective weights in the overall portfolio composition',
      }),
    ),
    bond_breakdown: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
    ),
  },
  { description: 'Mutual fund composition' },
)

export const GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema =
  t.Object({
    period: t.Optional(t.String({ examples: ['ytd'], description: 'Period of trailing returns' })),
    share_class_return: t.Optional(
      t.Number({
        format: 'double',
        examples: [-0.02986],
        description: 'Fund returns (%) generated over a given period',
      }),
    ),
    category_return: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.2019],
        description: 'Same category average returns (%) generated over a given period',
      }),
    ),
    rank_in_category: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [76],
        description: 'Rank of a fund in category by total returns',
      }),
    ),
  })

export const GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema =
  t.Object({
    year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [2024],
        description: 'Year of total returns',
      }),
    ),
    share_class_return: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.08546],
        description: 'Fund total returns (%) generated over a given year',
      }),
    ),
    category_return: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.1119],
        description: 'Same category average total returns (%) generated over a given year',
      }),
    ),
  })

export const GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema =
  t.Object({
    year: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [2024],
        description: 'Year of a fund quarter return',
      }),
    ),
    q1: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.02358],
        description: 'Total return (%) of a fund in the first quarter',
      }),
    ),
    q2: t.Optional(
      t.Number({
        format: 'double',
        examples: [-0.03071],
        description: 'Total return (%) of a fund in the second quarter',
      }),
    ),
    q3: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.10099],
        description: 'Total return (%) of a fund in the third quarter',
      }),
    ),
    q4: t.Optional(
      t.Number({
        format: 'double',
        examples: [-0.00629],
        description: 'Total return (%) of a fund in the fourth quarter',
      }),
    ),
  })

export const GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema =
  t.Object({
    period: t.Optional(
      t.String({ examples: ['1_year'], description: 'Period of a load adjusted return' }),
    ),
    return: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.06139],
        description:
          "Actual return (%) an investor sees after accounting for fees and sales charges are deducted from a mutual fund's performance",
      }),
    ),
  })

export const ResponseMutualFundWorldPerformanceSchema = t.Object(
  {
    trailing_returns: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema, {
        description: 'Trailing returns of the fund',
      }),
    ),
    annual_total_returns: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema, {
        description: 'Annual total returns of the fund',
      }),
    ),
    quarterly_total_returns: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema, {
        description: 'Quarterly total returns of the fund',
      }),
    ),
    load_adjusted_return: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema, {
        description: 'Load adjusted return of the fund',
      }),
    ),
  },
  { description: 'Detailed performance of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema = t.Object(
  {
    expense_ratio_gross: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.0022],
        description: 'Cost of investing in a mutual fund',
      }),
    ),
    expense_ratio_net: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.001],
        description:
          "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
      }),
    ),
  },
  {
    description:
      'Costs associated with investing in the mutual fund, including gross and net expense ratios',
  },
)

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema = t.Object(
  {
    initial_investment: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Investment minimum',
      }),
    ),
    additional_investment: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Minimum amount of additional investment',
      }),
    ),
    initial_ira_investment: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Investment minimum for IRA',
      }),
    ),
    additional_ira_investment: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Minimum amount of additional investment for IRA',
      }),
    ),
  },
  {
    description:
      'Minimum investment amounts required to purchase or add to the mutual fund, including IRA minimums',
  },
)

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema = t.Object(
  {
    nav: t.Optional(
      t.Number({
        format: 'double',
        examples: [10.09],
        description: 'Net Asset Value: fund value minus liabilities',
      }),
    ),
    '12_month_low': t.Optional(
      t.Number({
        format: 'double',
        examples: [9.630000114441],
        description: 'Lowest price of the fund over the last year',
      }),
    ),
    '12_month_high': t.Optional(
      t.Number({
        format: 'double',
        examples: [12.10000038147],
        description: 'Highest price of the fund over the last year',
      }),
    ),
    last_month: t.Optional(
      t.Number({
        format: 'double',
        examples: [11.050000190735],
        description: 'Fund price at the end of the last month',
      }),
    ),
  },
  { description: 'Pricing information for the mutual fund' },
)

export const ResponseMutualFundWorldPurchaseInfoSchema = t.Object(
  {
    expenses: t.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema),
    minimums: t.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema),
    pricing: t.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema),
    brokerages: t.Optional(
      t.Array(t.String(), {
        examples: [[]],
        description: 'List of brokerages where mutual fund can be purchased',
      }),
    ),
  },
  { description: 'Purchase information for the mutual fund' },
)

export const ResponseMutualFundWorldRatingsSchema = t.Object(
  {
    performance_rating: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [2],
        description: 'Performance rating from 0 to 5',
      }),
    ),
    risk_rating: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [4],
        description: 'Risk rating from 0 to 5',
      }),
    ),
    return_rating: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Return rating from 0 to 5',
      }),
    ),
  },
  { description: 'Ratings of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema = t.Object({
  period: t.Optional(t.String({ examples: ['3_year'], description: 'Period of a measure' })),
  alpha: t.Optional(
    t.Number({ format: 'double', examples: [-9.12], description: 'Alpha score of a fund' }),
  ),
  alpha_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [-0.0939],
      description: "Average alpha score of a fund's category",
    }),
  ),
  beta: t.Optional(
    t.Number({ format: 'double', examples: [1], description: 'Beta score of a fund' }),
  ),
  beta_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.0126],
      description: "Average beta score of a fund's category",
    }),
  ),
  mean_annual_return: t.Optional(
    t.Number({ format: 'double', examples: [0.45], description: 'Mean annual return of a fund' }),
  ),
  mean_annual_return_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.0117],
      description: "Average mean annual return of a fund's category",
    }),
  ),
  r_squared: t.Optional(
    t.Number({ format: 'double', examples: [69], description: 'R-squared metric of a fund' }),
  ),
  r_squared_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.8309],
      description: "Average r-squared metric of a fund's category",
    }),
  ),
  std: t.Optional(
    t.Number({ format: 'double', examples: [23.15], description: 'Standard deviation of a fund' }),
  ),
  std_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.2554],
      description: "Average standard deviation of a fund's category",
    }),
  ),
  sharpe_ratio: t.Optional(
    t.Number({ format: 'double', examples: [0.04], description: 'Sharpe ratio of a fund' }),
  ),
  sharpe_ratio_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.005],
      description: "Average sharpe ratio of a fund's category",
    }),
  ),
  treynor_ratio: t.Optional(
    t.Number({ format: 'double', examples: [-1.41], description: 'Treynor ratio of a fund' }),
  ),
  treynor_ratio_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.0806],
      description: "Average treynor ratio of a fund's category",
    }),
  ),
})

export const GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema = t.Object(
  {
    price_to_earnings: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.05695],
        description: 'Fund price to earnings metric',
      }),
    ),
    price_to_earnings_category: t.Optional(
      t.Number({
        format: 'double',
        examples: [20.63],
        description: 'Average price to earnings metric of funds in the same category',
      }),
    ),
    price_to_book: t.Optional(
      t.Number({ format: 'double', examples: [0.55626], description: 'Fund price to book metric' }),
    ),
    price_to_book_category: t.Optional(
      t.Number({
        format: 'double',
        examples: [2.87],
        description: 'Average price to book metric of funds in the same category',
      }),
    ),
    price_to_sales: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.97803],
        description: 'Fund price to sales metric',
      }),
    ),
    price_to_sales_category: t.Optional(
      t.Number({
        format: 'double',
        examples: [1.34],
        description: 'Average price to sales metric of funds in the same category',
      }),
    ),
    price_to_cashflow: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.10564],
        description: 'Fund price to cashflow metric',
      }),
    ),
    price_to_cashflow_category: t.Optional(
      t.Number({
        format: 'double',
        examples: [11.81],
        description: 'Average price to cashflow metric of funds in the same category',
      }),
    ),
    median_market_capitalization: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [2965],
        description: 'Median market capitalization of a fund',
      }),
    ),
    median_market_capitalization_category: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [4925],
        description: 'Median market capitalization of funds in the same category',
      }),
    ),
    '3_year_earnings_growth': t.Optional(
      t.Number({
        format: 'double',
        examples: [16.32],
        description: 'Earnings growth over the last three years',
      }),
    ),
    '3_year_earnings_growths_category': t.Optional(
      t.Number({
        format: 'double',
        examples: [10.55],
        description: 'Earnings growth over the last three years of funds in the same category',
      }),
    ),
  },
  { description: 'Valuation ratios and metrics of the fund and its category' },
)

export const ResponseMutualFundWorldRiskSchema = t.Object(
  {
    volatility_measures: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema, {
        description: 'Volatility statistics of the fund',
      }),
    ),
    valuation_metrics: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
    ),
  },
  {
    description:
      'Risk and volatility statistics of the fund and its category over different periods',
  },
)

export const GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema = t.Object({
  name: t.Optional(t.String({ examples: ['John Doe'], description: 'Manager name' })),
  tenure_since: t.Optional(
    t.String({ examples: ['2018-01-01'], description: 'Manager tenuring date' }),
  ),
})

export const ResponseMutualFundWorldSummarySchema = t.Object(
  {
    symbol: t.Optional(
      t.String({
        examples: ['0P0001LCQ3'],
        description: 'All available fund types segmented by country',
      }),
    ),
    name: t.Optional(
      t.String({ examples: ['JNL Small Cap Index Fund (I)'], description: 'Fund name' }),
    ),
    fund_family: t.Optional(
      t.String({
        examples: ['Jackson National'],
        description: 'Investment company that manages the fund',
      }),
    ),
    fund_type: t.Optional(t.String({ examples: ['Small Blend'], description: 'Type of the fund' })),
    currency: t.Optional(t.String({ examples: ['USD'], description: 'Currency of fund price' })),
    share_class_inception_date: t.Optional(
      t.String({
        examples: ['2021-04-26'],
        description:
          'The date from which the fund started operations and the returns are calculated',
      }),
    ),
    ytd_return: t.Optional(
      t.Number({
        format: 'double',
        examples: [-0.02986],
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
      }),
    ),
    expense_ratio_net: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.001],
        description:
          "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
      }),
    ),
    yield: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
      }),
    ),
    nav: t.Optional(
      t.Number({
        format: 'double',
        examples: [10.09],
        description: 'Net Asset Value: fund value minus liabilities',
      }),
    ),
    min_investment: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Investment minimum',
      }),
    ),
    turnover_rate: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.32],
        description:
          'Percentage rate at which mutual fund replaces its holdings on investment every year',
      }),
    ),
    net_assets: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [2400762112],
        description: 'Total assets of a fund minus its total liabilities',
      }),
    ),
    overview: t.Optional(
      t.String({
        examples: ['The fund invests, normally, at least 80% of its assets in the stocks...'],
        description: 'Description of the fund',
      }),
    ),
    people: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema, {
        description: 'Information about the fund’s managers',
      }),
    ),
  },
  { description: 'A brief summary of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema =
  t.Object(
    {
      environmental: t.Optional(
        t.Number({ format: 'double', examples: [3.73], description: 'ESG environmental score' }),
      ),
      social: t.Optional(
        t.Number({ format: 'double', examples: [10.44], description: 'ESG social score' }),
      ),
      governance: t.Optional(
        t.Number({ format: 'double', examples: [7.86], description: 'ESG governance score' }),
      ),
    },
    { description: 'Corporate ESG pillars' },
  )

export const ResponseMutualFundWorldSustainabilitySchema = t.Object(
  {
    score: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [22],
        description:
          'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
      }),
    ),
    corporate_esg_pillars: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
    ),
    sustainable_investment: t.Optional(
      t.Boolean({
        examples: [false],
        description:
          'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
      }),
    ),
    corporate_aum: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.99486],
        description: 'Percentage of AUM used to calculate sustainability score',
      }),
    ),
  },
  {
    description:
      'Sustainability score and ESG (Environmental, Social, Governance) metrics for the fund',
  },
)

export const ResponseSanctionItemListSchema = t.Object({
  name: t.String({ examples: ['SDN List'], description: 'The sanction list name' }),
  published_at: t.Optional(
    t.String({
      examples: ['2024-10-30'],
      description: 'The sanction published date in the current sanctions list',
    }),
  ),
})

export const ResponseSanctionItemSchema = t.Object({
  source: t.String({ examples: ['ofac'], description: 'The sanction source' }),
  program: t.String({ examples: ['RUSSIA-EO14024'], description: 'The sanction program' }),
  notes: t.String({ examples: ['Block'], description: 'Notes for the sanction' }),
  lists: t.Array(ResponseSanctionItemListSchema, { description: 'Sanction lists' }),
})

export const ResponseSanctionedEntitiySchema = t.Object({
  symbol: t.String({ examples: ['LOKESHMACH'], description: 'The instrument symbol ticker' }),
  name: t.String({ examples: ['Lokesh Machines Ltd.'], description: 'The instrument name' }),
  mic_code: t.String({
    examples: ['NSE'],
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
  }),
  country: t.String({ examples: ['India'], description: 'Country name' }),
  sanction: ResponseSanctionItemSchema,
})

export const SplitsCalendarResponseItemSchema = t.Object(
  {
    date: t.String({ examples: ['1987-06-16'], description: 'Stands for the split date' }),
    symbol: t.Optional(t.String({ examples: ['AAPL'], description: 'Ticker of the company' })),
    mic_code: t.Optional(
      t.String({
        examples: ['XNGS'],
        description: 'Market Identifier Code (MIC) under ISO 10383 standard',
      }),
    ),
    exchange: t.Optional(
      t.String({ examples: ['NASDAQ'], description: 'Exchange name where the company is listed' }),
    ),
    description: t.String({
      examples: ['2-for-1 split'],
      description: 'Specification of the split event',
    }),
    ratio: t.Number({
      format: 'double',
      examples: [0.5],
      description:
        "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
    }),
    from_factor: t.Number({
      format: 'double',
      examples: [2],
      description: 'From factor of the split',
    }),
    to_factor: t.Number({ format: 'double', examples: [1], description: 'To factor of the split' }),
  },
  { description: 'List of stock splits' },
)

export const StockExchangeSchema = t.Object(
  { country: t.Optional(t.String()), name: t.Optional(t.String()) },
  { description: 'Stock info' },
)

export const StocksResponseItemSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Instrument symbol (ticker)' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Full name of instrument' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency of the instrument according to the ISO 4217 standard',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNGS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    country: t.String({
      examples: ['United States'],
      description: 'Country where exchange is located',
    }),
    type: t.String({ examples: ['Common Stock'], description: 'Common issue type' }),
    figi_code: t.String({
      examples: ['BBG000B9Y5X2'],
      description: 'Financial instrument global identifier (FIGI)',
    }),
    cfi_code: t.String({
      examples: ['ESVUFR'],
      description: 'Classification of Financial Instruments (CFI)',
    }),
    isin: t.String({
      examples: ['US0378331005'],
      description:
        'International securities identification number (ISIN). Available with the <a href="https://twelvedata.com/account/add-ons">ISIN Data add-on</a>.',
    }),
    cusip: t.String({
      examples: ['037833100'],
      description:
        'A unique nine-character alphanumeric code used to identify financial securities, ensuring accurate data retrieval for the specified asset. Available with the <a href="https://twelvedata.com/account/add-ons">CUSIP Data add-on</a>.',
    }),
    access: t.Optional(EtfResponseItemAccessSchema),
  },
  { description: 'StocksResponseItem represents details of a stock instrument' },
)

export const SymbolSearchResponseItemAccessSchema = t.Object(
  {
    global: t.String({ examples: ['Basic'], description: 'Level of access to the symbol' }),
    plan: t.String({ examples: ['Basic'], description: 'The individual plan name for the symbol' }),
    plan_business: t.String({
      examples: ['Basic'],
      description: 'The business plan name for the symbol',
    }),
  },
  { description: 'Info on which plan symbol is available (displayed then `show_plan` is `true`)' },
)

export const SymbolSearchResponseItemSchema = t.Object(
  {
    symbol: t.String({ examples: ['AA'], description: 'Ticker symbol of instrument' }),
    instrument_name: t.String({ examples: ['Alcoa Corp'], description: 'Name of exchange' }),
    exchange: t.String({ examples: ['NYSE'], description: 'Exchange where instrument is traded' }),
    mic_code: t.String({
      examples: ['XNYS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Time zone where exchange is located',
    }),
    instrument_type: t.String({ examples: ['Common Stock'], description: 'Type of instrument' }),
    country: t.String({
      examples: ['United States'],
      description: 'Country to which stock exchange belongs to',
    }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency in which the instrument is traded',
    }),
    access: t.Optional(SymbolSearchResponseItemAccessSchema),
  },
  { description: 'SymbolSearchResponseItem represents details of a symbol search result' },
)

export const TechnicalIndicatorsResponseMacdOutputValueSchema = t.Object(
  {
    default_color: t.Optional(
      t.String({
        examples: ['#FF0000'],
        description: 'Suggested color for displaying returns hex color code',
      }),
    ),
    display: t.Optional(
      t.UnionEnum(['line', 'histogram', 'candle', 'points'], {
        examples: ['line'],
        description: 'How output value should be rendered',
        default: undefined,
      }),
    ),
    min_range: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'If output value has minimum bound',
      }),
    ),
    max_range: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [5],
        description: 'If output value has maximum bound',
      }),
    ),
  },
  {
    description:
      'Output parameter name. Example values: <code>ad</code>, <code>add</code>, <code>adxr</code>, <code>aroonosc</code>,  <code>macd</code>, <code>macd_signal</code>, <code>macd_hist</code>, etc',
  },
)

export const TechnicalIndicatorsResponseMacdOutputValuesSchema = t.Object(
  { parameter_name: t.Optional(TechnicalIndicatorsResponseMacdOutputValueSchema) },
  { description: 'An array of output values' },
)

export const TechnicalIndicatorsResponseMacdParameterSchema = t.Object(
  {
    default: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [12],
        description: 'Specifies parameter value set by default',
      }),
    ),
    max_range: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [1],
        description: 'If the parameter has upper bound in order to ensure correct calculation',
      }),
    ),
    min_range: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [1],
        description: 'If the parameter has lower bound in order to ensure correct calculation',
      }),
    ),
    range: t.Optional(
      t.Array(t.String(), {
        examples: [['open', 'high', 'low', 'close']],
        description: 'An array of available parameter values',
      }),
    ),
    type: t.Optional(
      t.String({
        examples: ['int'],
        description:
          'Type of parameter might be <code>string</code>, <code>int</code>, <code>float</code> or <code>array</code>',
      }),
    ),
  },
  {
    description:
      'Input parameter name. Example values: <code>series_type</code>, <code>fast_period</code>, <code>slow_period</code>, <code>time_period</code>, <code>signal_period</code>',
  },
)

export const TechnicalIndicatorsResponseMacdParametersSchema = t.Object(
  { parameter_name: t.Optional(TechnicalIndicatorsResponseMacdParameterSchema) },
  { description: 'An array of input parameters for the indicator' },
)

export const TechnicalIndicatorsResponseMacdTintingSchema = t.Object(
  {
    display: t.Optional(
      t.String({ examples: ['fill'], description: 'How the tinting should be rendered' }),
    ),
    color: t.Optional(
      t.String({ examples: ['#FF0000'], description: 'Hex color code for the tinting' }),
    ),
    transparency: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.5],
        description: 'Transparency level, float value from <code>0</code> to <code>1</code>',
      }),
    ),
    lower_bound: t.Optional(
      t.Object(
        {},
        {
          examples: ['0'],
          description: 'Lower bound of tinting, can be a number or a return parameter name',
        },
      ),
    ),
    upper_bound: t.Optional(
      t.Object(
        {},
        {
          examples: ['macd'],
          description: 'Upper bound of tinting, can be a number or a return parameter name',
        },
      ),
    ),
  },
  { description: 'An array of tinting values used for proper indicator coloring' },
)

export const TimeSeriesCrossItemSchema = t.Object(
  {
    datetime: t.String({
      examples: ['2025-02-28 14:30:00'],
      description:
        'Datetime at local exchange time referring to when the bar with specified interval was opened',
    }),
    open: t.String({
      examples: ['0.0000081115665'],
      description: 'Price at the opening of the current bar',
    }),
    high: t.String({
      examples: ['0.0000081273069'],
      description: 'Highest price which occurred during the current bar',
    }),
    low: t.String({
      examples: ['0.0000081088287'],
      description: 'Lowest price which occurred during the current bar',
    }),
    close: t.String({
      examples: ['0.0000081268066'],
      description: 'Close price at the end of the bar',
    }),
  },
  { description: 'TimeSeriesCrossItem represents a single data point in the time series' },
)

export const TimeSeriesItemSchema = t.Object({
  datetime: t.String({
    examples: ['2021-09-16 15:59:00'],
    description:
      'Datetime at local exchange time referring to when the bar with specified interval was opened.',
  }),
  open: t.String({ examples: ['148.73500'], description: 'Price at the opening of current bar' }),
  high: t.String({
    examples: ['148.86000'],
    description: 'Highest price which occurred during the current bar.',
  }),
  low: t.String({
    examples: ['148.73000'],
    description: 'Lowest price which occurred during the current bar.',
  }),
  close: t.String({ examples: ['148.85001'], description: 'Close price at the end of the bar.' }),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description: 'Trading volume which occurred during the current bar',
    }),
  ),
})

export const GetTimeSeriesAd200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['AD - Chaikin A/D Line'],
      description: 'Name of the technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const TimeSeriesIndicatorMetaSchema = t.Object(
  {
    symbol: t.Optional(
      t.String({
        examples: ['AAPL'],
        description: 'The ticker symbol of an instrument for which data was requested.',
      }),
    ),
    interval: t.Optional(
      t.String({
        examples: ['1min'],
        description: 'The time gap between consecutive data points.',
      }),
    ),
    currency: t.Optional(
      t.String({ examples: ['USD'], description: 'The currency of a traded instrument.' }),
    ),
    exchange_timezone: t.Optional(
      t.String({
        examples: ['America/New_York'],
        description: 'The timezone of the exchange where the instrument is traded.',
      }),
    ),
    exchange: t.Optional(
      t.String({
        examples: ['NASDAQ'],
        description: 'The exchange name where the instrument is traded.',
      }),
    ),
    mic_code: t.Optional(
      t.String({
        examples: ['XNAS'],
        description:
          'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
      }),
    ),
    type: t.Optional(
      t.String({
        examples: ['Common Stock'],
        description: 'The asset class to which the instrument belongs.',
      }),
    ),
  },
  { description: 'Common metadata fields for time series indicator responses' },
)

export const GetTimeSeriesAd200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAd200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAd200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ad: t.String({ examples: ['2262629.83773'], description: 'AD value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAd200ResponseSchema = t.Object({
  meta: GetTimeSeriesAd200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAd200ResponseValuesInnerSchema),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesAdd200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ADD - Arithmetic Addition'],
      description: 'Name of the technical indicator',
    }),
    series_type_1: t.String({
      examples: ['open'],
      description: 'Price type used as the first part of technical indicator',
    }),
    series_type_2: t.String({
      examples: ['close'],
      description: 'Price type used as the second part of technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesAdd200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAdd200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAdd200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  add: t.String({ examples: ['402.10798'], description: 'Add value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAdd200ResponseSchema = t.Object({
  meta: GetTimeSeriesAdd200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAdd200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ADOSC - Chaikin A/D Oscillator'],
      description: 'Name of the technical indicator',
    }),
    fast_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [12],
      description: 'Number of periods for fast moving average',
    }),
    slow_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [26],
      description: 'Number of periods for slow moving average',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesAdOsc200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAdOsc200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAdOsc200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  adosc: t.String({ examples: ['-233315.15185'], description: 'Adosc value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAdOsc200ResponseSchema = t.Object({
  meta: GetTimeSeriesAdOsc200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAdOsc200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesAdx200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ADX - Average Directional Index'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesAdx200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAdx200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAdx200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  adx: t.String({ examples: ['49.22897'], description: 'ADX value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAdx200ResponseSchema = t.Object({
  meta: GetTimeSeriesAdx200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAdx200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesAdxr200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ADXR - Average Directional Movement Index Rating'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesAdxr200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAdxr200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAdxr200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  adxr: t.String({ examples: ['37.43665'], description: 'Adxr value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAdxr200ResponseSchema = t.Object({
  meta: GetTimeSeriesAdxr200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAdxr200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetAnalystRatingsLight200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Symbol ticker of the instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the instrument' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency in which the instrument is traded',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where the instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNGS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    type: t.String({ examples: ['Common Stock'], description: 'Type of the instrument' }),
  },
  { description: 'Meta information about the instrument' },
)

export const GetAnalystRatingsLight200ResponseRatingsInnerSchema = t.Object({
  date: t.String({ examples: ['2022-08-19'], description: 'Date when the rating was released' }),
  firm: t.String({ examples: ['Keybanc'], description: 'Firm that issued the ranking' }),
  rating_change: t.Optional(
    t.String({
      examples: ['Maintains'],
      description:
        'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates` or `Reiterates`',
    }),
  ),
  rating_current: t.Optional(
    t.String({ examples: ['Overweight'], description: "Current firm's ranking of the instrument" }),
  ),
  rating_prior: t.Optional(
    t.String({ examples: ['Overweight'], description: "Prior firm's ranking of the instrument" }),
  ),
})

export const GetAnalystRatingsLight200ResponseSchema = t.Object({
  meta: GetAnalystRatingsLight200ResponseMetaSchema,
  ratings: t.Optional(
    t.Array(GetAnalystRatingsLight200ResponseRatingsInnerSchema, {
      description: 'List of analyst ratings',
    }),
  ),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema = t.Object({
  date: t.String({ examples: ['2022-08-19'], description: 'Date when the rating was released' }),
  firm: t.String({ examples: ['Keybanc'], description: 'Firm that issued the ranking' }),
  analyst_name: t.Optional(
    t.String({ examples: ['Brandon Nispel'], description: 'Name of an analyst' }),
  ),
  rating_change: t.Optional(
    t.String({
      examples: ['Maintains'],
      description:
        'Defines the action of the firm to ranking, could be `Maintains`, `Upgrade`, `Downgrade`, `Initiates`, `Reiterates`, `Assumes`, or `Reinstates`',
    }),
  ),
  rating_current: t.Optional(
    t.String({ examples: ['Overweight'], description: "Current firm's ranking of the instrument" }),
  ),
  rating_prior: t.Optional(
    t.String({ examples: ['Overweight'], description: "Prior firm's ranking of the instrument" }),
  ),
  time: t.Optional(
    t.String({
      examples: ['08:29:48'],
      description: 'Time when the rating was released or updated',
    }),
  ),
  action_price_target: t.Optional(
    t.String({ examples: ['Raises'], description: 'Action that firm took towards target price' }),
  ),
  price_target_current: t.Optional(
    t.Number({
      format: 'double',
      examples: [185.14],
      description: "Current firm's price target for the instrument",
    }),
  ),
  price_target_prior: t.Optional(
    t.Number({
      format: 'double',
      examples: [177.01],
      description: "Prior firm's price target for the instrument",
    }),
  ),
})

export const GetAnalystRatingsUsEquities200ResponseSchema = t.Object({
  meta: GetAnalystRatingsLight200ResponseMetaSchema,
  ratings: t.Optional(
    t.Array(GetAnalystRatingsUsEquities200ResponseRatingsInnerSchema, {
      description: 'List of analyst ratings',
    }),
  ),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetApiUsage200ResponseSchema = t.Object({
  timestamp: t.String({
    examples: ['2025-05-07 11:10:12'],
    description: 'Current timestamp in UTC timezone',
  }),
  current_usage: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [3],
    description: 'Number of requests made in last minute',
  }),
  plan_limit: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [8],
    description: 'Your personal API limit (requests/minute) depending on the plan',
  }),
  daily_usage: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [120],
      description:
        'API credits used today, counted from midnight UTC. Returned only on the Basic plan; paid plans have no daily limit.',
    }),
  ),
  plan_daily_limit: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [800],
      description:
        'Daily cap of API credits. Returned only on the Basic plan, where it is 800; paid plans have no daily limit.',
    }),
  ),
  plan_category: t.Optional(t.String({ examples: ['basic'], description: 'Plan category name' })),
})

export const GetTimeSeriesApo200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['APO - Absolute Price Oscillator'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    fast_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [12],
      description: 'Number of periods for fast moving average',
    }),
    slow_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [26],
      description: 'Number of periods for slow moving average',
    }),
    ma_type: t.String({ examples: ['SMA'], description: 'Type of moving average used' }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesApo200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesApo200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesApo200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  apo: t.String({ examples: ['-0.54508'], description: 'APO value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesApo200ResponseSchema = t.Object({
  meta: GetTimeSeriesApo200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesApo200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesAroon200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['AROON - Aroon Indicator'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesAroon200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAroon200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAroon200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  aroon_down: t.String({ examples: ['92.85714'], description: 'Aroon down value' }),
  aroon_up: t.String({ examples: ['0.0'], description: 'Aroon up value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAroon200ResponseSchema = t.Object({
  meta: GetTimeSeriesAroon200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAroon200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['AROONOSC - Aroon Oscillator'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesAroonOsc200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAroonOsc200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAroonOsc200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  aroonosc: t.String({ examples: ['-92.85714'], description: 'Aroon oscillator value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAroonOsc200ResponseSchema = t.Object({
  meta: GetTimeSeriesAroonOsc200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAroonOsc200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesAtr200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ATR - Average True Range'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesAtr200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAtr200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAtr200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  atr: t.String({ examples: ['0.19828'], description: 'ATR value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAtr200ResponseSchema = t.Object({
  meta: GetTimeSeriesAtr200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAtr200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesAvg200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({ examples: ['AVG - Average'], description: 'Name of the technical indicator' }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesAvg200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAvg200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAvg200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  avg: t.String({ examples: ['201.53871'], description: 'Avg value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAvg200ResponseSchema = t.Object({
  meta: GetTimeSeriesAvg200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAvg200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['AVGPRICE - Average Price'],
      description: 'Name of the technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesAvgPrice200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesAvgPrice200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesAvgPrice200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  avgprice: t.String({ examples: ['201.02449'], description: 'Avgprice value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesAvgPrice200ResponseSchema = t.Object({
  meta: GetTimeSeriesAvgPrice200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesAvgPrice200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetBalanceSheet200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Ticker symbol of instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the company' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency of the balance sheet according to the ISO 4217 standard',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Exchange timezone',
    }),
    period: t.String({ examples: ['Quarterly'], description: 'Values can be annual or quarterly' }),
  },
  { description: 'Metadata about the balance sheet' },
)

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema = t.Object(
  {
    cash: t.Optional(
      t.Number({
        format: 'double',
        examples: [17305000000],
        description: 'Cash includes currency, bank accounts, and undeposited checks',
      }),
    ),
    cash_equivalents: t.Optional(
      t.Number({
        format: 'double',
        examples: [17635000000],
        description:
          'Represents cash equivalents that have high credit quality and are highly liquid',
      }),
    ),
    cash_and_cash_equivalents: t.Optional(
      t.Number({
        format: 'double',
        examples: [34940000000],
        description:
          "Combined value of cash and cash equivalents when company doesn't report a breakdown",
      }),
    ),
    other_short_term_investments: t.Optional(
      t.Number({
        format: 'double',
        examples: [27699000000],
        description: 'Represents other short term investments',
      }),
    ),
    accounts_receivable: t.Optional(
      t.Number({
        format: 'double',
        examples: [26278000000],
        description:
          'Represents the balance of money due to a firm for goods or services delivered or used but not yet paid for by customers',
      }),
    ),
    other_receivables: t.Optional(
      t.Number({
        format: 'double',
        examples: [25228000000],
        description: 'Represents other receivables',
      }),
    ),
    inventory: t.Optional(
      t.Number({
        format: 'double',
        examples: [6580000000],
        description:
          'Represents the goods available for sale and raw materials used to produce goods available for sale',
      }),
    ),
    prepaid_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          'Represents expense that has already been paid for, but which has not yet been consumed',
      }),
    ),
    restricted_cash: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          'Represents money that is held for a specific purpose and thus not available to the company for immediate or general business use',
      }),
    ),
    assets_held_for_sale: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Represents assets which company plans to sell',
      }),
    ),
    hedging_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Represents money that is spent on hedging assets',
      }),
    ),
    other_current_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [14111000000],
        description: 'Represents other current assets',
      }),
    ),
    total_current_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [134836000000],
        description: 'All current assets values in a total',
      }),
    ),
  },
  { description: 'Current assets section' },
)

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema = t.Object(
  {
    properties: t.Optional(
      t.Number({ format: 'double', examples: [0], description: 'Represents property owned' }),
    ),
    land_and_improvements: t.Optional(
      t.Number({
        format: 'double',
        examples: [20041000000],
        description: 'Represents land and improvements owned',
      }),
    ),
    machinery_furniture_equipment: t.Optional(
      t.Number({
        format: 'double',
        examples: [78659000000],
        description: 'Represents office equipment, furniture, and vehicles owned',
      }),
    ),
    construction_in_progress: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Represents the cost of construction work, which is not yet completed',
      }),
    ),
    leases: t.Optional(
      t.Number({
        format: 'double',
        examples: [11023000000],
        description: 'Represents operating and financial leases',
      }),
    ),
    accumulated_depreciation: t.Optional(
      t.Number({
        format: 'double',
        examples: [-70283000000],
        description: 'Represents the cumulative depreciation of an asset that has been recorded',
      }),
    ),
    goodwill: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          'Represents the value of a brand name, solid customer base, good customer relations, good employee relations, and proprietary technology',
      }),
    ),
    investment_properties: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          'Represents real estate property purchased with the intention of earning a return on the investment',
      }),
    ),
    financial_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          'Represents liquid asset that gets its value from a contractual right or ownership claim',
      }),
    ),
    intangible_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Represents the patents, trademarks, and other intellectual properties',
      }),
    ),
    investments_and_advances: t.Optional(
      t.Number({
        format: 'double',
        examples: [127877000000],
        description: 'Represents available for sale financial securities',
      }),
    ),
    other_non_current_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [48849000000],
        description: 'Represents other long-term assets',
      }),
    ),
    total_non_current_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [216166000000],
        description: 'All long-term assets values in total',
      }),
    ),
  },
  { description: 'Non-current assets section' },
)

export const GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema = t.Object(
  {
    current_assets: t.Optional(
      GetBalanceSheet200ResponseBalanceSheetInnerAssetsCurrentAssetsSchema,
    ),
    non_current_assets: t.Optional(
      GetBalanceSheet200ResponseBalanceSheetInnerAssetsNonCurrentAssetsSchema,
    ),
    total_assets: t.Optional(
      t.Number({
        format: 'double',
        examples: [351002000000],
        description: 'The sum of total_current_assets + total_non_current_assets',
      }),
    ),
  },
  { description: 'Assets section of the balance sheet' },
)

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema =
  t.Object(
    {
      accounts_payable: t.Optional(
        t.Number({
          format: 'double',
          examples: [54763000000],
          description:
            'Refers to an account within the general ledger that represents an obligation to pay off a short-term debt to creditors or suppliers',
        }),
      ),
      accrued_expenses: t.Optional(
        t.Number({
          format: 'double',
          examples: [0],
          description:
            'Represents payments that a company is obligated to pay in the future for which goods and services have already been delivered',
        }),
      ),
      short_term_debt: t.Optional(
        t.Number({
          format: 'double',
          examples: [15613000000],
          description: 'Represents current debt and capital lease obligations',
        }),
      ),
      deferred_revenue: t.Optional(
        t.Number({
          format: 'double',
          examples: [7612000000],
          description:
            'Represents advance payments a company receives for products or services that are to be delivered or performed in the future',
        }),
      ),
      tax_payable: t.Optional(
        t.Number({
          format: 'double',
          examples: [0],
          description: 'Represents taxes due to the government within one year',
        }),
      ),
      pensions: t.Optional(
        t.Number({
          format: 'double',
          examples: [0],
          description: 'Represents to pensions to be paid out',
        }),
      ),
      other_current_liabilities: t.Optional(
        t.Number({
          format: 'double',
          examples: [47493000000],
          description: 'Represents other current liabilities',
        }),
      ),
      total_current_liabilities: t.Optional(
        t.Number({
          format: 'double',
          examples: [125481000000],
          description: 'Represents total current liabilities',
        }),
      ),
    },
    { description: 'Current liabilities section' },
  )

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema =
  t.Object(
    {
      long_term_provisions: t.Optional(
        t.Number({
          format: 'double',
          examples: [0],
          description: 'Represents money set aside for employee benefits such as gratuity',
        }),
      ),
      long_term_debt: t.Optional(
        t.Number({
          format: 'double',
          examples: [109106000000],
          description:
            'Represents amount of outstanding debt that has a maturity of 12 months or longer',
        }),
      ),
      provision_for_risks_and_charges: t.Optional(
        t.Number({
          format: 'double',
          examples: [24689000000],
          description: 'Represents funds set aside as assets to pay for anticipated future losses',
        }),
      ),
      deferred_liabilities: t.Optional(
        t.Number({
          format: 'double',
          examples: [0],
          description:
            'Represents revenue producing activity for which revenue has not yet been recognized, and is not expected to be recognized in the next 12 months',
        }),
      ),
      derivative_product_liabilities: t.Optional(
        t.Number({
          format: 'double',
          examples: [0],
          description:
            'Represents the value of derivative financial instruments that a company has issued',
        }),
      ),
      other_non_current_liabilities: t.Optional(
        t.Number({
          format: 'double',
          examples: [28636000000],
          description: 'Represents other non-current liabilities',
        }),
      ),
      total_non_current_liabilities: t.Optional(
        t.Number({
          format: 'double',
          examples: [162431000000],
          description: 'Represents total non-current liabilities',
        }),
      ),
    },
    { description: 'Non-current liabilities section' },
  )

export const GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema = t.Object(
  {
    current_liabilities: t.Optional(
      GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesCurrentLiabilitiesSchema,
    ),
    non_current_liabilities: t.Optional(
      GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesNonCurrentLiabilitiesSchema,
    ),
    total_liabilities: t.Optional(
      t.Number({
        format: 'double',
        examples: [287912000000],
        description: 'The sum of total_current_liabilities + total_non_current_liabilities',
      }),
    ),
  },
  { description: 'Liabilities section of the balance sheet' },
)

export const GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema = t.Object(
  {
    common_stock: t.Optional(
      t.Number({
        format: 'double',
        examples: [57365000000],
        description:
          'Represents net worth of investors shares, which is equal to the total_assets - total_liabilities',
      }),
    ),
    retained_earnings: t.Optional(
      t.Number({
        format: 'double',
        examples: [5562000000],
        description: 'Refers to the profits earned minus dividends paid',
      }),
    ),
    other_shareholders_equity: t.Optional(
      t.Number({
        format: 'double',
        examples: [163000000],
        description: 'Represents other not affecting retained earnings gains and looses',
      }),
    ),
    total_shareholders_equity: t.Optional(
      t.Number({
        format: 'double',
        examples: [63090000000],
        description:
          "Represents the net worth of a company, which is the amount that would be returned to shareholders if a company's total assets were liquidated, and all of its debts were repaid",
      }),
    ),
    additional_paid_in_capital: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Represents the additional paid-in capital, which is the amount shareholders have invested in a company above the par value of its stock',
      }),
    ),
    treasury_stock: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Represents the value of shares that have been repurchased by the company and are held in its treasury',
      }),
    ),
    minority_interest: t.Optional(
      t.Number({
        format: 'double',
        description:
          "Represents the portion of shareholders' equity that is attributable to minority shareholders in a subsidiary company",
      }),
    ),
  },
  { description: "Shareholders' equity section of the balance sheet" },
)

export const GetBalanceSheet200ResponseBalanceSheetInnerSchema = t.Object({
  fiscal_date: t.String({ examples: ['2021-09-30'], description: 'Date of fiscal period ending' }),
  year: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [2022],
      description: 'Fiscal year',
    }),
  ),
  assets: t.Optional(GetBalanceSheet200ResponseBalanceSheetInnerAssetsSchema),
  liabilities: t.Optional(GetBalanceSheet200ResponseBalanceSheetInnerLiabilitiesSchema),
  shareholders_equity: t.Optional(
    GetBalanceSheet200ResponseBalanceSheetInnerShareholdersEquitySchema,
  ),
})

export const GetBalanceSheet200ResponseSchema = t.Object({
  meta: GetBalanceSheet200ResponseMetaSchema,
  balance_sheet: t.Array(GetBalanceSheet200ResponseBalanceSheetInnerSchema, {
    description: 'Array of balance sheet records',
  }),
})

export const GetBalanceSheetConsolidated200ResponseSchema = t.Object({
  balance_sheet: t.Array(BalanceSheetConsolidatedItemSchema, { description: 'Balance sheet data' }),
  status: t.Optional(t.String({ examples: ['ok'], description: 'Response status' })),
})

export const AdvancedRequestValueSchema = t.Object({
  url: t.Optional(
    t.String({
      examples: ['/time_series?symbol=AAPL&interval=1min&apikey=demo&outputsize=2'],
      description: 'Requested url',
    }),
  ),
})

export const Advanced200ResponseSchema = t.Object({
  code: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [200],
      description: 'HTTP status code',
    }),
  ),
  status: t.Optional(t.String({ examples: ['success'], description: 'Status of the request' })),
  data: t.Optional(
    t.Record(t.String(), t.Object({}), {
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
      description: 'Response data containing individual request results',
    }),
  ),
})

export const GetTimeSeriesBBands200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['BBANDS - Bollinger Bands®'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [20],
      description: 'Number of periods to average over',
    }),
    sd: t.Number({ format: 'double', examples: [2], description: 'Number of standard deviations' }),
    ma_type: t.String({ examples: ['SMA'], description: 'Moving average type' }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesBBands200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesBBands200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesBBands200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  upper_band: t.String({ examples: ['203.36511'], description: 'Upper band value' }),
  middle_band: t.String({ examples: ['202.04999'], description: 'Middle band value' }),
  lower_band: t.String({ examples: ['200.73486'], description: 'Lower band value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesBBands200ResponseSchema = t.Object({
  meta: GetTimeSeriesBBands200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesBBands200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesBeta200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({ examples: ['BETA - Beta'], description: 'Name of the technical indicator' }),
    series_type_1: t.String({
      examples: ['open'],
      description: 'Price type used as the first part of technical indicator',
    }),
    series_type_2: t.String({
      examples: ['close'],
      description: 'Price type used as the second part of technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesBeta200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesBeta200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesBeta200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  beta: t.String({ examples: ['-0.05742'], description: 'Beta value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesBeta200ResponseSchema = t.Object({
  meta: GetTimeSeriesBeta200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesBeta200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetBonds200ResponseResultSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [6],
    description: 'Total number of matching instruments',
  }),
  list: t.Array(BondResponseItemSchema, { description: 'List of bonds' }),
})

export const GetBonds200ResponseSchema = t.Object({
  result: GetBonds200ResponseResultSchema,
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesBop200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['BOP - Balance of Power'],
      description: 'Name of the technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesBop200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesBop200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesBop200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  bop: t.String({ examples: ['0.27231'], description: 'Bop value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesBop200ResponseSchema = t.Object({
  meta: GetTimeSeriesBop200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesBop200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetCashFlow200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Symbol ticker of instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the company' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency of the cash flow data according to the ISO 4217 standard',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Exchange timezone',
    }),
    period: t.String({
      examples: ['Quarterly'],
      description: 'Period of the cash flow data (Annual or Quarterly)',
    }),
  },
  { description: 'Meta information about the response' },
)

export const GetCashFlow200ResponseSchema = t.Object({
  meta: GetCashFlow200ResponseMetaSchema,
  cash_flow: t.Array(CashFlowStructSchema, { description: 'Cash flow data' }),
})

export const GetCashFlowConsolidated200ResponseSchema = t.Object({
  cash_flow: t.Array(CashFlowDataSchema, { description: 'Cash flow data' }),
  status: t.Optional(t.String({ examples: ['ok'], description: 'Response status' })),
})

export const GetTimeSeriesCci200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['CCI - Commodity Channel Index'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [20],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesCci200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesCci200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesCci200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  cci: t.String({ examples: ['-122.30794'], description: 'CCI value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesCci200ResponseSchema = t.Object({
  meta: GetTimeSeriesCci200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesCci200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesCeil200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({ examples: ['CEIL - CEIL'], description: 'Name of the technical indicator' }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesCeil200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesCeil200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesCeil200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ceil: t.String({ examples: ['202.0'], description: 'Ceil value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesCeil200ResponseSchema = t.Object({
  meta: GetTimeSeriesCeil200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesCeil200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesCmo200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['CMO - Chande Momentum Oscillator'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesCmo200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesCmo200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesCmo200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  cmo: t.String({ examples: ['-71.24979'], description: 'CMO value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesCmo200ResponseSchema = t.Object({
  meta: GetTimeSeriesCmo200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesCmo200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetCommodities200ResponseSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [100],
    description: 'Count',
  }),
  data: t.Array(CommoditiesResponseItemSchema, {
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
    description: 'List of commodities',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesCoppock200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['COPPOCK - Coppock Curve'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    wma_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'Number of periods for weighted moving average',
    }),
    long_roc_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Number of periods for long term rate of change',
    }),
    short_roc_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [11],
      description: 'Number of periods for short term rate of change',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesCoppock200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesCoppock200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesCoppock200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  coppock: t.String({ examples: ['-1.37253'], description: 'Coppock value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesCoppock200ResponseSchema = t.Object({
  meta: GetTimeSeriesCoppock200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesCoppock200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesCorrel200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ["CORREL - Pearson's Correlation Coefficient"],
      description: 'Name of the technical indicator',
    }),
    series_type_1: t.String({
      examples: ['open'],
      description: 'Price type used as the first part of technical indicator',
    }),
    series_type_2: t.String({
      examples: ['close'],
      description: 'Price type used as the second part of technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesCorrel200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesCorrel200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesCorrel200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  correl: t.String({ examples: ['0.93282'], description: 'Correl value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesCorrel200ResponseSchema = t.Object({
  meta: GetTimeSeriesCorrel200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesCorrel200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetCountries200ResponseSchema = t.Object({
  data: t.Array(CountryResponseItemSchema, {
    description: 'List of countries with their ISO codes, names, capital, and currency',
  }),
})

export const GetCrossListings200ResponseSchema = t.Object({
  result: t.Optional(CrossListingsResultSchema),
})

export const GetTimeSeriesCrsi200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['CRSI - ConnorsRSI'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    rsi_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [3],
      description: 'Number of periods for RSI used to calculate price momentum',
    }),
    up_down_length: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [2],
      description: 'Number of periods for RSI used to calculate up/down trend',
    }),
    percent_rank_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [100],
      description: 'Number of periods used to calculate PercentRank',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesCrsi200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesCrsi200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesCrsi200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  crsi: t.String({ examples: ['74.76102'], description: 'crsi value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesCrsi200ResponseSchema = t.Object({
  meta: GetTimeSeriesCrsi200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesCrsi200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetCryptocurrencies200ResponseSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [100],
    description: 'Count',
  }),
  data: t.Array(CryptocurrencyResponseItemSchema, { description: 'List of cryptocurrencies' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetCryptocurrencyExchanges200ResponseSchema = t.Object({
  data: t.Array(CryptocurrencyExchangesResponseItemSchema, {
    examples: [
      [{ name: 'Binance' }, { name: 'Coinbase Pro' }, { name: 'Kraken' }, { name: 'OKX' }],
    ],
    description: 'List of cryptocurrency exchanges',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetCurrencyConversion200ResponseSchema = t.Object({
  symbol: t.String({ examples: ['USD/JPY'], description: 'Requested currency symbol' }),
  rate: t.Number({
    format: 'double',
    examples: [105.12],
    description: 'Real-time exchange rate for the corresponding symbol',
  }),
  amount: t.Optional(
    t.Number({
      format: 'double',
      examples: [12824.64],
      description: 'Amount of converted currency',
    }),
  ),
  timestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [1602714051],
    description: 'Unix timestamp of the rate',
  }),
})

export const GetTimeSeriesDema200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['DEMA - Double Exponential Moving Average'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesDema200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesDema200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesDema200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  dema: t.String({ examples: ['200.93371'], description: 'Dema value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesDema200ResponseSchema = t.Object({
  meta: GetTimeSeriesDema200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesDema200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetDirectHolders200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['7203'], description: 'Ticker symbol of instrument' }),
    name: t.String({ examples: ['Elm Co.'], description: 'Name of symbol' }),
    currency: t.String({
      examples: ['SAR'],
      description: 'Currency of the instrument according to the ISO 4217 standard',
    }),
    exchange: t.String({
      examples: ['Tadawul'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XSAU'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['Asia/Riyadh'],
      description: 'Timezone of the exchange',
    }),
  },
  { description: 'Meta information about the financial instrument' },
)

export const GetDirectHolders200ResponseSchema = t.Object({
  meta: GetDirectHolders200ResponseMetaSchema,
  direct_holders: t.Array(DirectHolderItemSchema, {
    description: 'List of direct holders for the financial instrument',
  }),
})

export const GetTimeSeriesDiv200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['DIV - Arithmetic Division'],
      description: 'Name of the technical indicator',
    }),
    series_type_1: t.String({
      examples: ['open'],
      description: 'Price type used as the first part of technical indicator',
    }),
    series_type_2: t.String({
      examples: ['close'],
      description: 'Price type used as the second part of technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesDiv200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesDiv200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesDiv200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  div: t.String({ examples: ['1.00201'], description: 'Div value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesDiv200ResponseSchema = t.Object({
  meta: GetTimeSeriesDiv200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesDiv200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetDividends200ResponseMetaSchema = t.Object(
  {
    symbol: t.Optional(
      t.String({ examples: ['AAPL'], description: 'Ticker symbol of instrument' }),
    ),
    name: t.Optional(t.String({ examples: ['Apple Inc'], description: 'Name of symbol' })),
    currency: t.Optional(
      t.String({ examples: ['USD'], description: 'Currency in which instrument is traded' }),
    ),
    exchange: t.Optional(
      t.String({ examples: ['NASDAQ'], description: 'Exchange where instrument is traded' }),
    ),
    mic_code: t.Optional(
      t.String({
        examples: ['XNAS'],
        description: 'Market identifier code (MIC) under ISO 10383 standard',
      }),
    ),
    exchange_timezone: t.Optional(
      t.String({ examples: ['America/New_York'], description: 'Timezone of the exchange' }),
    ),
  },
  { description: 'Json object with request general information' },
)

export const GetDividends200ResponseDividendsInnerSchema = t.Object({
  ex_date: t.String({ examples: ['2021-08-06'], description: 'Stands for the ex date' }),
  amount: t.Number({
    format: 'double',
    examples: [0.22],
    description: 'Stands for the payment amount',
  }),
})

export const GetDividends200ResponseSchema = t.Object({
  meta: GetDividends200ResponseMetaSchema,
  dividends: t.Array(GetDividends200ResponseDividendsInnerSchema, {
    description: 'List of dividends',
  }),
})

export const GetTimeSeriesDpo200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['DPO - Detrended Price Oscillator'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [21],
      description: 'Number of periods to average over',
    }),
    centered: t.Boolean({
      examples: [false],
      description: 'Specifies if there should be a shift to match the current price',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesDpo200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesDpo200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesDpo200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-04-01'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  dpo: t.String({ examples: ['-7.99619'], description: 'DPO value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesDpo200ResponseSchema = t.Object({
  meta: GetTimeSeriesDpo200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesDpo200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesDx200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['DX - Directional Movement Index'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesDx200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesDx200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesDx200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  dx: t.String({ examples: ['68.70803'], description: 'dx value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesDx200ResponseSchema = t.Object({
  meta: GetTimeSeriesDx200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesDx200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetEarliestTimestamp200ResponseSchema = t.Object({
  datetime: t.String({
    examples: ['1980-12-12'],
    description: 'Earliest datetime, the format depends on interval',
  }),
  unix_time: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [345479400],
    description: 'Datetime converted to UNIX timestamp',
  }),
})

export const GetEarnings200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Symbol of the instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the company' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency in which the instrument is traded',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where the instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
  },
  { description: 'Metadata about the instrument' },
)

export const GetEarnings200ResponseSchema = t.Object({
  meta: GetEarnings200ResponseMetaSchema,
  earnings: t.Array(EarningsItemSchema, { description: 'List of earnings data' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetEarningsCalendar200ResponseEarningsValueInnerSchema = t.Object({
  symbol: t.Optional(t.String({ examples: ['BR'], description: 'Instrument symbol (ticker)' })),
  name: t.Optional(
    t.String({
      examples: ['Broadridge Financial Solutions Inc'],
      description: 'Full name of instrument',
    }),
  ),
  currency: t.Optional(
    t.String({
      examples: ['USD'],
      description: 'Currency in which instrument is traded by ISO 4217 standard',
    }),
  ),
  exchange: t.Optional(
    t.String({ examples: ['NYSE'], description: 'Exchange where instrument is traded' }),
  ),
  mic_code: t.Optional(
    t.String({
      examples: ['XNYS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
  ),
  country: t.Optional(
    t.String({ examples: ['United States'], description: 'Country where exchange is located' }),
  ),
  time: t.Optional(
    t.String({
      examples: ['Time Not Supplied'],
      description:
        'Can be either of the following values: `Pre Market`, `After Hours`, `Time Not Supplied`',
    }),
  ),
  eps_estimate: t.Optional(
    t.Number({
      format: 'double',
      examples: [1.72],
      description: 'Analyst estimate of the future company earning',
    }),
  ),
  eps_actual: t.Optional(
    t.Number({
      format: 'double',
      examples: [1.67],
      description: 'Actual value of reported earning',
    }),
  ),
  difference: t.Optional(
    t.Number({
      format: 'double',
      examples: [-0.05],
      description: 'Delta between `eps_actual` and `eps_estimate`',
    }),
  ),
  surprise_prc: t.Optional(
    t.Number({
      format: 'double',
      examples: [-2.9],
      description: 'Surprise in percentage of the `eps_actual` related to `eps_estimate`',
    }),
  ),
})

export const GetEarningsCalendar200ResponseSchema = t.Object({
  earnings: t.Record(t.String(), t.Array(GetEarningsCalendar200ResponseEarningsValueInnerSchema), {
    description: 'Map of dates to earnings data',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetEarningsEstimate200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Symbol ticker of the instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the instrument' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency in which the instrument is traded',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where the instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNGS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    type: t.String({ examples: ['Common Stock'], description: 'Type of the instrument' }),
  },
  { description: 'Meta information about the symbol' },
)

export const GetEarningsEstimate200ResponseEarningsEstimateInnerSchema = t.Object({
  date: t.String({ examples: ['2022-09-30'], description: 'Date of the earnings estimate' }),
  period: t.String({
    examples: ['current_quarter'],
    description:
      'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
  }),
  number_of_analysts: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [27],
      description: 'Number of analysts that made the estimation',
    }),
  ),
  avg_estimate: t.Optional(
    t.Number({
      format: 'double',
      examples: [1.26],
      description: 'Average estimation across analysts',
    }),
  ),
  low_estimate: t.Optional(
    t.Number({
      format: 'double',
      examples: [1.13],
      description: 'Lowest estimation given by an analyst',
    }),
  ),
  high_estimate: t.Optional(
    t.Number({
      format: 'double',
      examples: [1.35],
      description: 'Highest estimation given by an analyst',
    }),
  ),
  year_ago_eps: t.Optional(
    t.Number({
      format: 'double',
      examples: [1.24],
      description: "Average estimation of this period's earnings given a year ago",
    }),
  ),
})

export const GetEarningsEstimate200ResponseSchema = t.Object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  earnings_estimate: t.Array(GetEarningsEstimate200ResponseEarningsEstimateInnerSchema, {
    description: 'List of earnings estimates',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetEdgarFilingsArchive200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Ticker of the company' }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange name where the company is listed',
    }),
    mic_code: t.String({
      examples: ['XNGS'],
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    }),
    type: t.String({ examples: ['Common Stock'], description: 'Issue type of the stock' }),
  },
  { description: 'Meta information about the company and listing' },
)

export const GetEdgarFilingsArchive200ResponseSchema = t.Object({
  meta: GetEdgarFilingsArchive200ResponseMetaSchema,
  values: t.Array(EdgarFilingValueSchema, { description: 'List of filings' }),
})

export const GetTimeSeriesEma200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['EMA - Exponential Moving Average'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesEma200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesEma200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesEma200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ema: t.String({ examples: ['201.38109'], description: 'EMA value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesEma200ResponseSchema = t.Object({
  meta: GetTimeSeriesEma200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesEma200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetEod200ResponseSchema = t.Object({
  symbol: t.String({ examples: ['AAPL'], description: 'Symbol passed' }),
  exchange: t.String({ examples: ['NASDAQ'], description: 'Exchange where instrument is traded' }),
  mic_code: t.Optional(
    t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
  ),
  currency: t.Optional(
    t.String({ examples: ['USD'], description: 'Currency in which instrument is denominated' }),
  ),
  datetime: t.String({
    examples: ['2021-09-16'],
    description:
      'Datetime in defined timezone referring to when the bar with specified interval was opened',
  }),
  close: t.String({ examples: ['148.79'], description: 'The most recent end of day close price' }),
})

export const GetEpsRevisions200ResponseEpsRevisionInnerSchema = t.Object({
  date: t.String({ examples: ['2022-09-30'], description: 'Date of the EPS estimate' }),
  period: t.String({
    examples: ['current_quarter'],
    description:
      'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
  }),
  up_last_week: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1],
      description: 'Number of up revisions over the last 7 days',
    }),
  ),
  up_last_month: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [5],
      description: 'Number of up revisions over the last 30 days',
    }),
  ),
  down_last_week: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [0],
      description: 'Number of down revisions over the last 7 days',
    }),
  ),
  down_last_month: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [0],
      description: 'Number of down revisions over the last 30 days',
    }),
  ),
})

export const GetEpsRevisions200ResponseSchema = t.Object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  eps_revision: t.Array(GetEpsRevisions200ResponseEpsRevisionInnerSchema, {
    description: 'EPS revision data',
  }),
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetEpsTrend200ResponseEpsTrendInnerSchema = t.Object({
  date: t.String({ examples: ['2022-09-30'], description: 'Date of the estimation' }),
  period: t.String({
    examples: ['current_quarter'],
    description:
      'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
  }),
  current_estimate: t.Optional(
    t.Number({
      format: 'double',
      examples: [1.26],
      description: 'Actual EPS estimation for the period',
    }),
  ),
  '7_days_ago': t.Optional(
    t.Number({
      format: 'double',
      examples: [1.26],
      description: 'EPS estimation value 7 days ago',
    }),
  ),
  '30_days_ago': t.Optional(
    t.Number({
      format: 'double',
      examples: [1.31],
      description: 'EPS estimation value 30 days ago',
    }),
  ),
  '60_days_ago': t.Optional(
    t.Number({
      format: 'double',
      examples: [1.32],
      description: 'EPS estimation value 60 days ago',
    }),
  ),
  '90_days_ago': t.Optional(
    t.Number({
      format: 'double',
      examples: [1.33],
      description: 'EPS estimation value 90 days ago',
    }),
  ),
})

export const GetEpsTrend200ResponseSchema = t.Object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  eps_trend: t.Array(GetEpsTrend200ResponseEpsTrendInnerSchema, { description: 'EPS trend data' }),
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetEtf200ResponseSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [100],
    description: 'Count',
  }),
  data: t.Array(EtfResponseItemSchema, { description: 'List of ETFs' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetETFsFamily200ResponseSchema = t.Object({
  result: t.Record(t.String(), t.Array(t.String()), {
    examples: [
      {
        India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
        'United States': ['Aegon Asset Management UK PLC', 'Ampega Investment GmbH', 'Aviva SpA'],
      },
    ],
    description: 'List of fund families by country',
  }),
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetETFsList200ResponseResultSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [1000],
    description: 'Total number of matching funds',
  }),
  list: t.Array(ETFsListResponseItemSchema, { description: 'List of ETFs' }),
})

export const GetETFsList200ResponseSchema = t.Object({
  result: GetETFsList200ResponseResultSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetETFsType200ResponseSchema = t.Object({
  result: t.Record(t.String(), t.Array(t.String()), {
    examples: [
      {
        Singapore: ['Property - Indirect Asia', 'Sector Equity Water'],
        'United States': ['Asia-Pacific ex-Japan Equity', 'EUR Flexible Allocation - Global'],
      },
    ],
    description: 'List of fund types by country',
  }),
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetETFsWorld200ResponseEtfSummarySchema = t.Object(
  {
    symbol: t.String({
      examples: ['IVV'],
      description: 'All available fund types segmented by country',
    }),
    name: t.String({ examples: ['iShares Core S&P 500 ETF'], description: 'Fund name' }),
    fund_family: t.Optional(
      t.String({ examples: ['iShares'], description: 'Investment company that manages the fund' }),
    ),
    fund_type: t.Optional(t.String({ examples: ['Large Blend'], description: 'Type of the fund' })),
    currency: t.Optional(t.String({ examples: ['USD'], description: 'Currency of fund price' })),
    share_class_inception_date: t.Optional(
      t.String({
        examples: ['2000-11-13'],
        description:
          'The date from which the fund started operations and the returns are calculated',
      }),
    ),
    ytd_return: t.Optional(
      t.Number({
        format: 'double',
        examples: [-0.0537],
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
      }),
    ),
    expense_ratio_net: t.Optional(
      t.Number({
        format: 'double',
        examples: [-0.004],
        description:
          "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
      }),
    ),
    yield: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.0133],
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
      }),
    ),
    nav: t.Optional(
      t.Number({
        format: 'double',
        examples: [413.24],
        description: 'Net Asset Value: fund value minus liabilities',
      }),
    ),
    last_price: t.Optional(
      t.Number({ format: 'double', examples: [413.24], description: 'Last price of the fund' }),
    ),
    turnover_rate: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.04],
        description: 'Percentage rate at which ETF replaces its holdings on investment every year',
      }),
    ),
    net_assets: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [753409982464],
        description: 'Total assets of a fund minus its total liabilities',
      }),
    ),
    overview: t.Optional(
      t.String({
        examples: ["The investment seeks to track the performance of the Standard & Poor's 500..."],
        description: 'Description of the fund',
      }),
    ),
  },
  { description: 'A brief summary of a etf' },
)

export const GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema = t.Object({
  period: t.Optional(t.String({ examples: ['ytd'], description: 'Period of trailing returns' })),
  share_class_return: t.Optional(
    t.Number({
      format: 'double',
      examples: [-0.0751],
      description: 'Fund returns (%) generated over a given period',
    }),
  ),
  category_return: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.1484],
      description: 'Same category average returns (%) generated over a given period',
    }),
  ),
})

export const GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema = t.Object({
  year: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [2021],
      description: 'Year of total returns',
    }),
  ),
  share_class_return: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.2866],
      description: 'Fund total returns (%) generated over a given year',
    }),
  ),
  category_return: t.Optional(
    t.Number({
      format: 'double',
      examples: [0],
      description: 'Same category average total returns (%) generated over a given year',
    }),
  ),
})

export const GetETFsWorld200ResponseEtfPerformanceSchema = t.Object(
  {
    trailing_returns: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema, {
        description:
          'Performance returns of the fund and its category over various trailing time periods',
      }),
    ),
    annual_total_returns: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema, {
        description: 'Fund and category total returns (%) for each calendar year',
      }),
    ),
  },
  { description: 'Detailed performance of a etf' },
)

export const GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema = t.Object({
  period: t.Optional(t.String({ examples: ['3_year'], description: 'Period of a measure' })),
  alpha: t.Optional(
    t.Number({ format: 'double', examples: [-0.03], description: 'Alpha score of a fund' }),
  ),
  alpha_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [-0.02],
      description: "Average alpha score of a fund's category",
    }),
  ),
  beta: t.Optional(
    t.Number({ format: 'double', examples: [1], description: 'Beta score of a fund' }),
  ),
  beta_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.01],
      description: "Average beta score of a fund's category",
    }),
  ),
  mean_annual_return: t.Optional(
    t.Number({ format: 'double', examples: [1.58], description: 'Mean annual return of a fund' }),
  ),
  mean_annual_return_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.01],
      description: "Average mean annual return of a fund's category",
    }),
  ),
  r_squared: t.Optional(
    t.Number({ format: 'double', examples: [100], description: 'R-squared metric of a fund' }),
  ),
  r_squared_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.95],
      description: "Average r-squared metric of a fund's category",
    }),
  ),
  std: t.Optional(
    t.Number({ format: 'double', examples: [18.52], description: 'Standard deviation of a fund' }),
  ),
  std_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.19],
      description: "Average standard deviation of a fund's category",
    }),
  ),
  sharpe_ratio: t.Optional(
    t.Number({ format: 'double', examples: [0.95], description: 'Sharpe ratio of a fund' }),
  ),
  sharpe_ratio_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.01],
      description: "Average sharpe ratio of a fund's category",
    }),
  ),
  treynor_ratio: t.Optional(
    t.Number({ format: 'double', examples: [17.41], description: 'Treynor ratio of a fund' }),
  ),
  treynor_ratio_category: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.16],
      description: "Average treynor ratio of a fund's category",
    }),
  ),
})

export const GetETFsWorld200ResponseEtfRiskValuationMetricsSchema = t.Object(
  {
    price_to_earnings: t.Optional(
      t.Number({
        format: 'double',
        examples: [26.46],
        description: 'Fund price to earnings metric',
      }),
    ),
    price_to_book: t.Optional(
      t.Number({ format: 'double', examples: [4.42], description: 'Fund price to book metric' }),
    ),
    price_to_sales: t.Optional(
      t.Number({ format: 'double', examples: [2.96], description: 'Fund price to sales metric' }),
    ),
    price_to_cashflow: t.Optional(
      t.Number({
        format: 'double',
        examples: [17.57],
        description: 'Fund price to cashflow metric',
      }),
    ),
  },
  { description: 'Valuation ratios and metrics of the fund and its category' },
)

export const GetETFsWorld200ResponseEtfRiskSchema = t.Object(
  {
    volatility_measures: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema, {
        description:
          'Risk and volatility statistics of the fund and its category over different periods',
      }),
    ),
    valuation_metrics: t.Optional(GetETFsWorld200ResponseEtfRiskValuationMetricsSchema),
  },
  { description: 'Risk metrics of a etf' },
)

export const GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema = t.Object({
  sector: t.Optional(
    t.String({ examples: ['Technology'], description: 'Sector category of a fund exposure' }),
  ),
  weight: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.2424],
      description: 'Weight of a fund exposure in a sector',
    }),
  ),
})

export const GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema = t.Object({
  country: t.Optional(t.String({ examples: ['United Kingdom'], description: 'Country name' })),
  allocation: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.9855],
      description: "Percentages of a fund's net assets distributed to securities of the country",
    }),
  ),
})

export const GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema = t.Object(
  {
    cash: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.0004],
        description: 'Percentage of overall portfolio composition in cash',
      }),
    ),
    stocks: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.9996],
        description: 'Percentage of overall portfolio composition in stocks',
      }),
    ),
    preferred_stocks: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Percentage of overall portfolio composition in preferred stocks',
      }),
    ),
    convertables: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Percentage of overall portfolio composition in convertable securities',
      }),
    ),
    bonds: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Percentage of overall portfolio composition in bond',
      }),
    ),
    others: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description: 'Percentage of overall portfolio composition in other forms of holding',
      }),
    ),
  },
  {
    description:
      'Asset allocation of a fund by different asset classes and their respective weights',
  },
)

export const GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema = t.Object({
  symbol: t.Optional(
    t.String({ examples: ['AAPL'], description: 'Symbol ticker of a holding instrument' }),
  ),
  name: t.Optional(
    t.String({ examples: ['Apple Inc'], description: 'Name of a holding instrument' }),
  ),
  exchange: t.Optional(
    t.String({ examples: ['NASDAQ'], description: 'Exchange where instrument is traded' }),
  ),
  mic_code: t.Optional(
    t.String({
      examples: ['XNAS'],
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    }),
  ),
  weight: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.0592],
      description: 'Weight of a holding instrument in overall portfolio composition',
    }),
  ),
})

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema = t.Object(
  {
    fund: t.Optional(
      t.Number({
        format: 'double',
        examples: [6.65],
        description: 'Average maturity of bond holding of a fund',
      }),
    ),
    category: t.Optional(
      t.Number({
        format: 'double',
        examples: [7.81],
        description: 'Average maturity of bond holding of funds in the same category',
      }),
    ),
  },
  { description: 'Average credit rating of bond holding of a fund' },
)

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema = t.Object(
  {
    fund: t.Optional(
      t.Number({
        format: 'double',
        examples: [5.72],
        description: 'Average duration of bond holding of a fund',
      }),
    ),
    category: t.Optional(
      t.Number({
        format: 'double',
        examples: [5.64],
        description: 'Average duration of bond holding of funds in the same category',
      }),
    ),
  },
  { description: 'Average duration of bond holding of a fund' },
)

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema = t.Object({
  grade: t.Optional(
    t.String({
      examples: ['AAA'],
      description: 'Rating of bond holding of a fund from AAA to below B',
    }),
  ),
  weight: t.Optional(
    t.Number({
      format: 'double',
      examples: [0],
      description: 'Weight of bond holding in fund portfolio',
    }),
  ),
})

export const GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema = t.Object(
  {
    average_maturity: t.Optional(
      GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageMaturitySchema,
    ),
    average_duration: t.Optional(
      GetETFsWorld200ResponseEtfCompositionBondBreakdownAverageDurationSchema,
    ),
    credit_quality: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfCompositionBondBreakdownCreditQualityInnerSchema, {
        description:
          'Breakdown of the fund’s bond holdings by credit rating and their respective portfolio weights',
      }),
    ),
  },
  { description: 'Breakdown of the fund’s portfolio by bond holding characteristics' },
)

export const GetETFsWorld200ResponseEtfCompositionSchema = t.Object(
  {
    major_market_sectors: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema, {
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      }),
    ),
    country_allocation: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema, {
        description: 'Breakdown of the fund’s portfolio by country and their respective weights',
      }),
    ),
    asset_allocation: t.Optional(GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema),
    top_holdings: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema, {
        description:
          'Top holdings of a fund with their respective weights in the overall portfolio composition',
      }),
    ),
    bond_breakdown: t.Optional(GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema),
  },
  { description: 'Composition of a etf' },
)

export const GetETFsWorld200ResponseEtfSchema = t.Object(
  {
    summary: t.Optional(GetETFsWorld200ResponseEtfSummarySchema),
    performance: t.Optional(GetETFsWorld200ResponseEtfPerformanceSchema),
    risk: t.Optional(GetETFsWorld200ResponseEtfRiskSchema),
    composition: t.Optional(GetETFsWorld200ResponseEtfCompositionSchema),
  },
  { description: 'Etf information' },
)

export const GetETFsWorld200ResponseSchema = t.Object({
  etf: GetETFsWorld200ResponseEtfSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetETFsWorldComposition200ResponseEtfCompositionSchema = t.Object(
  {
    major_market_sectors: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfCompositionMajorMarketSectorsInnerSchema, {
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      }),
    ),
    country_allocation: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfCompositionCountryAllocationInnerSchema, {
        description: 'Breakdown of the fund’s portfolio by country and their respective weights',
      }),
    ),
    asset_allocation: t.Optional(GetETFsWorld200ResponseEtfCompositionAssetAllocationSchema),
    top_holdings: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfCompositionTopHoldingsInnerSchema, {
        description:
          'Top holdings of a fund with their respective weights in the overall portfolio composition',
      }),
    ),
    bond_breakdown: t.Optional(GetETFsWorld200ResponseEtfCompositionBondBreakdownSchema),
  },
  { description: 'Composition of a etf' },
)

export const GetETFsWorldComposition200ResponseEtfSchema = t.Object(
  { composition: t.Optional(GetETFsWorldComposition200ResponseEtfCompositionSchema) },
  { description: 'Etf information' },
)

export const GetETFsWorldComposition200ResponseSchema = t.Object({
  etf: GetETFsWorldComposition200ResponseEtfSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetETFsWorldPerformance200ResponseEtfPerformanceSchema = t.Object(
  {
    trailing_returns: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfPerformanceTrailingReturnsInnerSchema, {
        description:
          'Performance returns of the fund and its category over various trailing time periods',
      }),
    ),
    annual_total_returns: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfPerformanceAnnualTotalReturnsInnerSchema, {
        description: 'Fund and category total returns (%) for each calendar year',
      }),
    ),
  },
  { description: 'Detailed performance of a etf' },
)

export const GetETFsWorldPerformance200ResponseEtfSchema = t.Object(
  { performance: t.Optional(GetETFsWorldPerformance200ResponseEtfPerformanceSchema) },
  { description: 'Etf information' },
)

export const GetETFsWorldPerformance200ResponseSchema = t.Object({
  etf: GetETFsWorldPerformance200ResponseEtfSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetETFsWorldRisk200ResponseEtfRiskSchema = t.Object(
  {
    volatility_measures: t.Optional(
      t.Array(GetETFsWorld200ResponseEtfRiskVolatilityMeasuresInnerSchema, {
        description:
          'Risk and volatility statistics of the fund and its category over different periods',
      }),
    ),
    valuation_metrics: t.Optional(GetETFsWorld200ResponseEtfRiskValuationMetricsSchema),
  },
  { description: 'Risk metrics of a etf' },
)

export const GetETFsWorldRisk200ResponseEtfSchema = t.Object(
  { risk: t.Optional(GetETFsWorldRisk200ResponseEtfRiskSchema) },
  { description: 'Etf information' },
)

export const GetETFsWorldRisk200ResponseSchema = t.Object({
  etf: GetETFsWorldRisk200ResponseEtfSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetETFsWorldSummary200ResponseEtfSummarySchema = t.Object(
  {
    symbol: t.String({
      examples: ['IVV'],
      description: 'All available fund types segmented by country',
    }),
    name: t.String({ examples: ['iShares Core S&P 500 ETF'], description: 'Fund name' }),
    fund_family: t.Optional(
      t.String({ examples: ['iShares'], description: 'Investment company that manages the fund' }),
    ),
    fund_type: t.Optional(t.String({ examples: ['Large Blend'], description: 'Type of the fund' })),
    currency: t.Optional(t.String({ examples: ['USD'], description: 'Currency of fund price' })),
    share_class_inception_date: t.Optional(
      t.String({
        examples: ['2000-11-13'],
        description:
          'The date from which the fund started operations and the returns are calculated',
      }),
    ),
    ytd_return: t.Optional(
      t.Number({
        format: 'double',
        examples: [-0.0537],
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
      }),
    ),
    expense_ratio_net: t.Optional(
      t.Number({
        format: 'double',
        examples: [-0.004],
        description:
          "Percentage of ETF assets steered toward a fund's operating expenses and fund management fees",
      }),
    ),
    yield: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.0133],
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
      }),
    ),
    nav: t.Optional(
      t.Number({
        format: 'double',
        examples: [413.24],
        description: 'Net Asset Value: fund value minus liabilities',
      }),
    ),
    last_price: t.Optional(
      t.Number({ format: 'double', examples: [413.24], description: 'Last price of the fund' }),
    ),
    turnover_rate: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.04],
        description: 'Percentage rate at which ETF replaces its holdings on investment every year',
      }),
    ),
    net_assets: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [753409982464],
        description: 'Total assets of a fund minus its total liabilities',
      }),
    ),
    overview: t.Optional(
      t.String({
        examples: ["The investment seeks to track the performance of the Standard & Poor's 500..."],
        description: 'Description of the fund',
      }),
    ),
  },
  { description: 'A brief summary of a ETF' },
)

export const GetETFsWorldSummary200ResponseEtfSchema = t.Object(
  { summary: t.Optional(GetETFsWorldSummary200ResponseEtfSummarySchema) },
  { description: 'Etf information' },
)

export const GetETFsWorldSummary200ResponseSchema = t.Object({
  etf: GetETFsWorldSummary200ResponseEtfSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetExchangeRate200ResponseSchema = t.Object({
  symbol: t.String({ examples: ['USD/JPY'], description: 'Requested currency symbol' }),
  rate: t.Number({
    format: 'double',
    examples: [105.12],
    description: 'Real-time exchange rate for the corresponding symbol',
  }),
  timestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [1602714051],
    description: 'Unix timestamp of the rate',
  }),
})

export const GetExchangeSchedule200ResponseSchema = t.Object({
  data: t.Array(ExchangeScheduleResponseItemSchema),
})

export const GetExchanges200ResponseSchema = t.Object({
  data: t.Array(ExchangesResponseItemSchema, { description: 'List of exchanges' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesExp200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['EXP - Exponential'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesExp200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesExp200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesExp200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  exp: t.String({ examples: ['2.0649375034375067e+87'], description: 'Exp value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesExp200ResponseSchema = t.Object({
  meta: GetTimeSeriesExp200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesExp200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesFloor200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({ examples: ['FLOOR - FLOOR'], description: 'Name of the technical indicator' }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesFloor200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesFloor200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesFloor200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  floor: t.String({ examples: ['201.0'], description: 'Floor value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesFloor200ResponseSchema = t.Object({
  meta: GetTimeSeriesFloor200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesFloor200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetForexPairs200ResponseSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [100],
    description: 'Count',
  }),
  data: t.Array(ForexResponseItemSchema, { description: 'List of forex pairs' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetFundHolders200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Ticker symbol of instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of symbol' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency of the instrument according to the ISO 4217 standard',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
  },
  { description: 'Meta information about the financial instrument' },
)

export const GetFundHolders200ResponseSchema = t.Object({
  meta: GetFundHolders200ResponseMetaSchema,
  fund_holders: t.Array(FundHolderItemSchema, {
    description: 'List of fund holders for the financial instrument',
  }),
})

export const GetFunds200ResponseResultSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [84799],
    description: 'Total number of matching instruments',
  }),
  list: t.Array(FundResponseItemSchema, { description: 'List of funds' }),
})

export const GetFunds200ResponseSchema = t.Object({
  result: GetFunds200ResponseResultSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetGrowthEstimates200ResponseGrowthEstimatesSchema = t.Object(
  {
    current_quarter: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.016],
        description:
          'Estimated EPS growth for the current quarter vs a year ago, as a decimal (0.1 = 10%)',
      }),
    ),
    next_quarter: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.01],
        description:
          'Estimated EPS growth for the next quarter vs a year ago, as a decimal (0.1 = 10%)',
      }),
    ),
    current_year: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.087],
        description:
          'Estimated EPS growth for the current fiscal year vs a year ago, as a decimal (0.1 = 10%)',
      }),
    ),
    next_year: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.055999998],
        description:
          'Estimated EPS growth for the next fiscal year vs a year ago, as a decimal (0.1 = 10%)',
      }),
    ),
    next_5_years_pa: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.094799995],
        description:
          "Estimated annual EPS growth over the next 5 years, as a decimal (0.1 = 10%). Derived from consensus EPS estimates for the current and next fiscal year, converging to the company's historical 5-year growth; not a separate long-term analyst consensus. `null` if fewer than 3 analysts cover the company.",
      }),
    ),
    past_5_years_pa: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.23867],
        description: 'Annual EPS growth over the past 5 years, as a decimal (0.1 = 10%)',
      }),
    ),
  },
  { description: 'Growth estimates data' },
)

export const GetGrowthEstimates200ResponseSchema = t.Object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  growth_estimates: t.Optional(GetGrowthEstimates200ResponseGrowthEstimatesSchema),
  status: t.String({ examples: ['ok'], description: 'Status of the request' }),
})

export const GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['HEIKINASHICANDLES - Heikin-Ashi Candles'],
      description: 'Name of the technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesHeikinashiCandles200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({
      indicator: t.Optional(GetTimeSeriesHeikinashiCandles200ResponseMetaIndicatorSchema),
    }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  heikinhighs: t.String({ examples: ['201.25599'], description: 'Heikin-Ashi highs value' }),
  heikinopens: t.String({ examples: ['200.9825'], description: 'Heikin-Ashi opens value' }),
  heikincloses: t.String({ examples: ['201.02449'], description: 'Heikin-Ashi closes value' }),
  heikinlows: t.String({ examples: ['200.85199'], description: 'Heikin-Ashi lows value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesHeikinashiCandles200ResponseSchema = t.Object({
  meta: GetTimeSeriesHeikinashiCandles200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesHeikinashiCandles200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesHlc3200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['HLC3 - High, Low, Close Average Values'],
      description: 'Name of the technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesHlc3200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesHlc3200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesHlc3200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  hlc3: t.String({ examples: ['201.05266'], description: 'hlc3 value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesHlc3200ResponseSchema = t.Object({
  meta: GetTimeSeriesHlc3200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesHlc3200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['HT_DCPERIOD - Hilbert Transform Dominant Cycle Period'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesHtDcPeriod200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesHtDcPeriod200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ht_dcperiod: t.String({ examples: ['28.12565'], description: 'ht_dcperiod value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesHtDcPeriod200ResponseSchema = t.Object({
  meta: GetTimeSeriesHtDcPeriod200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesHtDcPeriod200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['HT_DCPHASE - Hilbert Transform Dominant Cycle Phase'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesHtDcPhase200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesHtDcPhase200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ht_dcphase: t.String({ examples: ['-38.50975'], description: 'HT_DCPHASE value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesHtDcPhase200ResponseSchema = t.Object({
  meta: GetTimeSeriesHtDcPhase200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesHtDcPhase200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['HT_PHASOR - Hilbert Transform Phasor Components'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesHtPhasor200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesHtPhasor200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesHtPhasor200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  in_phase: t.String({ examples: ['-0.56826'], description: 'In_phase value' }),
  quadrature: t.String({ examples: ['-0.43318'], description: 'Quadrature value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesHtPhasor200ResponseSchema = t.Object({
  meta: GetTimeSeriesHtPhasor200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesHtPhasor200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesHtSine200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['HT_SINE - Hilbert Transform SineWave'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesHtSine200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesHtSine200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesHtSine200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ht_sine: t.String({ examples: ['-0.62265'], description: 'ht_sine value' }),
  ht_leadsine: t.String({ examples: ['0.11303'], description: 'ht_leadsine value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesHtSine200ResponseSchema = t.Object({
  meta: GetTimeSeriesHtSine200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesHtSine200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['HT_TRENDLINE - Hilbert Transform Instantaneous Trendline'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesHtTrendline200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesHtTrendline200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesHtTrendline200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ht_trendline: t.String({ examples: ['202.26597'], description: 'HT_TRENDLINE value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesHtTrendline200ResponseSchema = t.Object({
  meta: GetTimeSeriesHtTrendline200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesHtTrendline200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['HT_TRENDMODE - Hilbert Transform Trend vs Cycle Mode'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesHtTrendMode200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesHtTrendMode200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ht_trendmode: t.String({ examples: ['0'], description: 'ht_trendmode value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesHtTrendMode200ResponseSchema = t.Object({
  meta: GetTimeSeriesHtTrendMode200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesHtTrendMode200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ICHIMOKU - Ichimoku Kinkō Hyō'],
      description: 'Name of the technical indicator',
    }),
    conversion_line_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for generating the conversation line',
    }),
    base_line_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [26],
      description: 'The time period used for generating the base line',
    }),
    leading_span_b_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [52],
      description: 'The time period used for generating the leading span B line',
    }),
    lagging_span_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [26],
      description: 'The time period used for generating the lagging span line',
    }),
    include_ahead_span_period: t.Boolean({
      examples: [true],
      description: 'Indicates whether to include ahead span period',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesIchimoku200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesIchimoku200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesIchimoku200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  tenkan_sen: t.Optional(t.String({ examples: ['200.33'], description: 'Tenkan-sen value' })),
  kijun_sen: t.Optional(t.String({ examples: ['201.42'], description: 'Kijun-sen value' })),
  senkou_span_a: t.String({ examples: ['201.49'], description: 'Senkou span A value' }),
  senkou_span_b: t.String({ examples: ['200.35501'], description: 'Senkou span B value' }),
  chikou_span: t.Optional(t.String({ examples: ['199.95499'], description: 'Chikou span value' })),
})

export const GetTimeSeriesIchimoku200ResponseSchema = t.Object({
  meta: GetTimeSeriesIchimoku200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesIchimoku200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetIncomeStatement200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Symbol ticker of the instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the company' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency of the instrument according to the ISO 4217 standard',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where the instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Exchange timezone',
    }),
    period: t.String({
      examples: ['Quarterly'],
      description: 'Period of the income statement (Annual or Quarterly)',
    }),
  },
  { description: 'Meta information about the instrument' },
)

export const GetIncomeStatement200ResponseSchema = t.Object({
  meta: GetIncomeStatement200ResponseMetaSchema,
  income_statement: t.Optional(
    t.Array(IncomeStatementBlockSchema, { description: 'Income statement data' }),
  ),
})

export const GetIncomeStatementConsolidated200ResponseSchema = t.Object({
  income_statement: t.Optional(
    t.Array(IncomeStatementItemSchema, { description: 'Income statement data' }),
  ),
  status: t.Optional(t.String({ examples: ['ok'], description: 'Response status' })),
})

export const GetInsiderTransactions200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Ticker symbol of instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the company' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency of the instrument according to the ISO 4217 standard',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
  },
  { description: 'Metadata about the instrument' },
)

export const GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema = t.Object({
  full_name: t.String({
    examples: ['ADAMS KATHERINE L'],
    description:
      'Full name of an individual, including first name, middle name, last name, and suffix',
  }),
  position: t.String({ examples: ['General Counsel'], description: 'Job position of insider' }),
  date_reported: t.String({
    examples: ['2021-05-03'],
    description: 'Date the transaction was reported',
  }),
  is_direct: t.Optional(
    t.Boolean({ examples: [true], description: '`true` if direct, `false` if indirect' }),
  ),
  shares: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [17000],
      description: 'As per report the number of shares acquired or disposed of the transaction',
    }),
  ),
  value: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [2257631],
      description:
        'Represents the value of transaction, calculated as price multiplied by the volume',
    }),
  ),
  description: t.String({
    examples: ['Sale at price 132.57 - 133.93 per share.'],
    description: 'Exact price or price range of the transaction if available',
  }),
})

export const GetInsiderTransactions200ResponseSchema = t.Object({
  meta: GetInsiderTransactions200ResponseMetaSchema,
  insider_transactions: t.Array(GetInsiderTransactions200ResponseInsiderTransactionsInnerSchema, {
    description: 'List of insider transactions',
  }),
})

export const GetInstitutionalHolders200ResponseSchema = t.Object({
  meta: GetFundHolders200ResponseMetaSchema,
  institutional_holders: t.Array(InstitutionalHolderItemSchema, {
    description: 'List of institutional holders for the financial instrument',
  }),
})

export const GetInstrumentType200ResponseSchema = t.Object({
  result: t.Array(t.String(), {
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
    description: 'List of instrument types available at Twelve Data API.',
  }),
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetIntervals200ResponseSchema = t.Object({
  data: t.Array(t.String(), {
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
    description: 'List of available intervals',
  }),
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetIpoCalendar200ResponseValueInnerSchema = t.Object({
  symbol: t.String({ examples: ['DWACU'], description: 'Ticker of the company' }),
  name: t.String({
    examples: ['Digital World Acquisition Corp.'],
    description: 'Name of the company',
  }),
  exchange: t.String({
    examples: ['NASDAQ'],
    description: 'Exchange name where the company is listed',
  }),
  mic_code: t.String({
    examples: ['XNAS'],
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
  }),
  price_range_low: t.Optional(
    t.Number({
      format: 'double',
      examples: [10],
      description: 'The lower bound of stock price range if available',
    }),
  ),
  price_range_high: t.Optional(
    t.Number({
      format: 'double',
      examples: [10],
      description: 'The upper bound of stock price range if available',
    }),
  ),
  offer_price: t.Optional(
    t.Number({ format: 'double', examples: [0], description: 'Initial offer price if available' }),
  ),
  currency: t.String({ examples: ['USD'], description: 'Currency of the stock' }),
  shares: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [0],
      description: 'Number of shares, if available',
    }),
  ),
})

export const GetTimeSeriesKama200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ["KAMA - Kaufman's Adaptive Moving Average"],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesKama200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesKama200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesKama200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  kama: t.String({ examples: ['201.06741'], description: 'Kama value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesKama200ResponseSchema = t.Object({
  meta: GetTimeSeriesKama200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesKama200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesKeltner200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['KELTNER - Keltner Channels'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [20],
      description: 'Number of periods to average over',
    }),
    atr_time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'The time period used for calculating the Average True Range',
    }),
    multiplier: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [2],
      description: "The factor used to adjust the indicator's sensitivity",
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    ma_type: t.String({ examples: ['SMA'], description: 'The type of moving average used' }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesKeltner200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesKeltner200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesKeltner200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  upper_line: t.String({ examples: ['202.25298'], description: 'Upper line value' }),
  middle_line: t.String({ examples: ['201.80985'], description: 'Middle line value' }),
  lower_line: t.String({ examples: ['201.36672'], description: 'Lower line value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesKeltner200ResponseSchema = t.Object({
  meta: GetTimeSeriesKeltner200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesKeltner200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetKeyExecutives200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Ticker symbol of instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the company' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency code in which the instrument is denominated',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
  },
  { description: 'Meta information about the instrument' },
)

export const GetKeyExecutives200ResponseKeyExecutivesInnerSchema = t.Object({
  name: t.String({
    examples: ['Mr. Timothy D. Cook'],
    description:
      'Full name of an executive, including first name, middle name, last name, and suffix',
  }),
  title: t.String({ examples: ['CEO & Director'], description: 'Refers to job title' }),
  age: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [59],
      description: 'Current age of an executive if available',
    }),
  ),
  year_born: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1961],
      description: 'Year of birth of an executive if available',
    }),
  ),
  pay: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14769259],
      description: 'Total salary of an executive if available',
    }),
  ),
})

export const GetKeyExecutives200ResponseSchema = t.Object({
  meta: GetKeyExecutives200ResponseMetaSchema,
  key_executives: t.Optional(
    t.Array(GetKeyExecutives200ResponseKeyExecutivesInnerSchema, {
      description: 'List of key executives',
    }),
  ),
})

export const GetTimeSeriesKst200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['KST - Know Sure Thing'],
      description: 'Name of the technical indicator',
    }),
    roc_period_1: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'The time period for the first Rate of Change calculation',
    }),
    roc_period_2: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [15],
      description: 'The time period for the second Rate of Change calculation',
    }),
    roc_period_3: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [20],
      description: 'The time period for the third Rate of Change calculation',
    }),
    roc_period_4: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [30],
      description: 'The time period for the forth Rate of Change calculation',
    }),
    sma_period_1: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'The time period for the first Simple Moving Average',
    }),
    sma_period_2: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'The time period for the second Simple Moving Average',
    }),
    sma_period_3: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'The time period for the third Simple Moving Average',
    }),
    sma_period_4: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [15],
      description: 'The time period for the forth Simple Moving Average',
    }),
    signal_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for generating the signal line',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesKst200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesKst200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesKst200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  kst: t.String({ examples: ['-4.58644'], description: 'KST value' }),
  kst_signal: t.String({ examples: ['-2.05236'], description: 'KST signal value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesKst200ResponseSchema = t.Object({
  meta: GetTimeSeriesKst200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesKst200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetLastChanges200ResponsePaginationSchema = t.Object(
  {
    current_page: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1],
      description: 'Current page number',
    }),
    per_page: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [30],
      description: 'Records per page',
    }),
  },
  { description: 'Pagination information' },
)

export const GetLastChanges200ResponseSchema = t.Object({
  pagination: GetLastChanges200ResponsePaginationSchema,
  data: t.Array(LastChangeResponseItemSchema, {
    description: 'Data contains the list of last changes',
  }),
})

export const GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['LINEARREG - Linear Regression'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesLinearReg200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesLinearReg200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesLinearReg200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  linearreg: t.String({ examples: ['200.79327'], description: 'linearreg value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesLinearReg200ResponseSchema = t.Object({
  meta: GetTimeSeriesLinearReg200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesLinearReg200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['LINEARREGANGLE - Linear Regression Angle'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesLinearRegAngle200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesLinearRegAngle200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  linearregangle: t.String({
    examples: ['-8.79357'],
    description: 'Linear regression angle value',
  }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesLinearRegAngle200ResponseSchema = t.Object({
  meta: GetTimeSeriesLinearRegAngle200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesLinearRegAngle200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['LINEARREGINTERCEPT - Linear Regression Intercept'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesLinearRegIntercept200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({
      indicator: t.Optional(GetTimeSeriesLinearRegIntercept200ResponseMetaIndicatorSchema),
    }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  linearregintercept: t.String({
    examples: ['202.03082'],
    description: 'Linear Regression Intercept value',
  }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesLinearRegIntercept200ResponseSchema = t.Object({
  meta: GetTimeSeriesLinearRegIntercept200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesLinearRegIntercept200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['LINEARREGSLOPE - Linear Regression Slope'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesLinearRegSlope200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesLinearRegSlope200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  linearregslope: t.String({ examples: ['-0.15469'], description: 'linearregslope value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesLinearRegSlope200ResponseSchema = t.Object({
  meta: GetTimeSeriesLinearRegSlope200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesLinearRegSlope200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesLn200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['LN - Natural Logarithm to the base of constant e'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesLn200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesLn200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesLn200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ln: t.String({ examples: ['5.30355'], description: 'Natural logarithm value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesLn200ResponseSchema = t.Object({
  meta: GetTimeSeriesLn200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesLn200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesLog10200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['LOG10 - Logarithm to base 10'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesLog10200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesLog10200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesLog10200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  log10: t.String({ examples: ['2.3033'], description: 'Log10 value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesLog10200ResponseSchema = t.Object({
  meta: GetTimeSeriesLog10200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesLog10200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetLogo200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['BTC/USD'], description: 'The ticker symbol of an instrument' }),
    exchange: t.Optional(
      t.String({
        examples: ['Coinbase Pro'],
        description: 'The exchange where the instrument is traded (for `crypto` only)',
      }),
    ),
  },
  { description: 'Meta information about the instrument' },
)

export const GetLogo200ResponseSchema = t.Object({
  meta: GetLogo200ResponseMetaSchema,
  url: t.Optional(
    t.String({
      examples: ['https://api.twelvedata.com/logo/apple.com'],
      description: 'Link to download the logo (for stocks only)',
    }),
  ),
  logo_base: t.Optional(
    t.String({
      examples: ['https://logo.twelvedata.com/crypto/btc.png'],
      description: 'Link to download the base currency logo (for `forex` and `crypto` only)',
    }),
  ),
  logo_quote: t.Optional(
    t.String({
      examples: ['https://logo.twelvedata.com/crypto/usd.png'],
      description: 'Link to download the quote currency logo (for `forex` and `crypto` only)',
    }),
  ),
})

export const GetTimeSeriesMa200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MA - Moving Average'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
    ma_type: t.String({ examples: ['SMA'], description: 'The type of moving average used' }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMa200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMa200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMa200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ma: t.String({ examples: ['201.41205'], description: 'MA value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMa200ResponseSchema = t.Object({
  meta: GetTimeSeriesMa200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMa200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMacd200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MACD - Moving Average Convergence Divergence'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    fast_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [12],
      description: 'Fast period value',
    }),
    slow_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [26],
      description: 'Slow period value',
    }),
    signal_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Signal period value',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMacd200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMacd200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMacd200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  macd: t.String({ examples: ['-0.3998'], description: 'MACD value' }),
  macd_signal: t.String({ examples: ['-0.25279'], description: 'MACD signal line value' }),
  macd_hist: t.String({ examples: ['-0.147'], description: 'MACD histogram value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMacd200ResponseSchema = t.Object({
  meta: GetTimeSeriesMacd200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMacd200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MACD_SLOPE - Moving Average Convergence Divergence Regression Slope'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    fast_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [12],
      description: 'The shorter time period for calculation',
    }),
    slow_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [26],
      description: 'The longer time period for calculation',
    }),
    signal_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for generating the signal line',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMacdSlope200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMacdSlope200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMacdSlope200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  macd_slope: t.String({ examples: ['0.13358'], description: 'MACD slope value' }),
  macd_signal_slope: t.String({ examples: ['0.05345'], description: 'MACD signal slope value' }),
  macd_hist_slope: t.String({ examples: ['0.08013'], description: 'MACD histogram slope value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMacdSlope200ResponseSchema = t.Object({
  meta: GetTimeSeriesMacdSlope200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMacdSlope200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MACDEXT - Moving Average Convergence Divergence Extended'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    fast_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [12],
      description: 'The shorter time period for calculation',
    }),
    fast_ma_type: t.String({
      examples: ['SMA'],
      description: 'The type of fast moving average used in the calculation',
    }),
    slow_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [26],
      description: 'The longer time period for calculation',
    }),
    slow_ma_type: t.String({
      examples: ['SMA'],
      description: 'The type of slow moving average used in the calculation',
    }),
    signal_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for generating the signal line',
    }),
    signal_ma_type: t.String({
      examples: ['SMA'],
      description: 'The type of moving average used for generating the signal line',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMacdExt200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMacdExt200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMacdExt200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  macd: t.String({ examples: ['-0.54508'], description: 'MACD value' }),
  macd_signal: t.String({ examples: ['-0.25615'], description: 'MACD signal line value' }),
  macd_hist: t.String({ examples: ['-0.28894'], description: 'MACD histogram value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMacdExt200ResponseSchema = t.Object({
  meta: GetTimeSeriesMacdExt200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMacdExt200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMama200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MAMA - MESA Adaptive Moving Average'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    fast_limit: t.Number({
      format: 'double',
      examples: [0.5],
      description: 'The limit for the fast moving average',
    }),
    slow_limit: t.Number({
      format: 'double',
      examples: [0.05],
      description: 'The limit for the slow moving average',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMama200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMama200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMama200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  mama: t.String({ examples: ['201.38887'], description: 'MAMA value' }),
  fama: t.String({ examples: ['202.05517'], description: 'FAMA value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMama200ResponseSchema = t.Object({
  meta: GetTimeSeriesMama200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMama200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetMarketCap200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Ticker of the company' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the company' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency in which instrument is traded by ISO 4217 standard',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange name where the company is listed',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market Identifier Code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Exchange timezone',
    }),
  },
  { description: 'Meta information about the company' },
)

export const GetMarketCap200ResponseMarketCapInnerSchema = t.Object({
  date: t.String({ examples: ['2025-07-14'], description: 'Market capitalization date' }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [3115906555944],
    description: 'Market capitalization value',
  }),
})

export const GetMarketCap200ResponseSchema = t.Object({
  meta: GetMarketCap200ResponseMetaSchema,
  market_cap: t.Array(GetMarketCap200ResponseMarketCapInnerSchema, {
    examples: [
      [
        { date: '2025-07-14', value: 3115906555944 },
        { date: '2025-07-11', value: 3153843487457 },
        { date: '2025-07-10', value: 3172513237217 },
      ],
    ],
    description: 'Market capitalization values',
  }),
})

export const GetTimeSeriesMax200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MAX - Highest value over period'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMax200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMax200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMax200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  max: t.String({ examples: ['202.05'], description: 'Max value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMax200ResponseSchema = t.Object({
  meta: GetTimeSeriesMax200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMax200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MAXINDEX - Index of highest value over period'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMaxIndex200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMaxIndex200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMaxIndex200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  maxidx: t.String({ examples: ['491'], description: 'maxidx value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMaxIndex200ResponseSchema = t.Object({
  meta: GetTimeSeriesMaxIndex200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMaxIndex200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MCGINLEY_DYNAMIC - McGinley Dynamic'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMcGinleyDynamic200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  mcginley_dynamic: t.String({ examples: ['201.93983'], description: 'McGinley Dynamic value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMcGinleyDynamic200ResponseSchema = t.Object({
  meta: GetTimeSeriesMcGinleyDynamic200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMcGinleyDynamic200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MEDPRICE - Median Price'],
      description: 'Name of the technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMedPrice200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMedPrice200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMedPrice200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  medprice: t.String({ examples: ['201.05399'], description: 'Medprice value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMedPrice200ResponseSchema = t.Object({
  meta: GetTimeSeriesMedPrice200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMedPrice200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMfi200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MFI - Money Flow Index'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMfi200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMfi200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMfi200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  mfi: t.String({ examples: ['22.68525'], description: 'MFI value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMfi200ResponseSchema = t.Object({
  meta: GetTimeSeriesMfi200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMfi200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MIDPOINT - MidPoint over period'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMidPoint200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMidPoint200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMidPoint200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  midpoint: t.String({ examples: ['201.4925'], description: 'Midpoint value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMidPoint200ResponseSchema = t.Object({
  meta: GetTimeSeriesMidPoint200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMidPoint200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MIDPRICE - Midpoint Price over period'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMidPrice200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMidPrice200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMidPrice200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  midprice: t.String({ examples: ['201.535'], description: 'Midprice value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMidPrice200ResponseSchema = t.Object({
  meta: GetTimeSeriesMidPrice200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMidPrice200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMin200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MIN - Lowest value over period'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMin200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMin200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMin200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  min: t.String({ examples: ['200.935'], description: 'Min value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMin200ResponseSchema = t.Object({
  meta: GetTimeSeriesMin200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMin200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MININDEX - Index of lowest value over period'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMinIndex200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMinIndex200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMinIndex200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  minidx: t.String({ examples: ['498'], description: 'Index of lowest value over period' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMinIndex200ResponseSchema = t.Object({
  meta: GetTimeSeriesMinIndex200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMinIndex200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMinMax200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MINMAX - Lowest and highest values over period'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMinMax200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMinMax200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMinMax200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  min: t.String({ examples: ['200.935'], description: 'Min value' }),
  max: t.String({ examples: ['202.05'], description: 'Max value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMinMax200ResponseSchema = t.Object({
  meta: GetTimeSeriesMinMax200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMinMax200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MINMAXINDEX - Indexes of lowest and highest values over period'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMinMaxIndex200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMinMaxIndex200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  minidx: t.String({
    examples: ['498'],
    description: 'Index of the lowest value over the specified period',
  }),
  maxidx: t.String({
    examples: ['491'],
    description: 'Index of the highest value over the specified period',
  }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMinMaxIndex200ResponseSchema = t.Object({
  meta: GetTimeSeriesMinMaxIndex200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMinMaxIndex200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MINUS_DI - Minus Directional Indicator'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMinusDI200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMinusDI200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMinusDI200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  minus_di: t.String({ examples: ['46.60579'], description: 'Minus_di value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMinusDI200ResponseSchema = t.Object({
  meta: GetTimeSeriesMinusDI200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMinusDI200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MINUS_DM - Minus Directional Movement'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMinusDM200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMinusDM200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMinusDM200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  minus_dm: t.String({ examples: ['0.96291'], description: 'Minus Directional Movement value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMinusDM200ResponseSchema = t.Object({
  meta: GetTimeSeriesMinusDM200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMinusDM200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesMom200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MOM - Momentum'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMom200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMom200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMom200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  mom: t.String({ examples: ['-1.14'], description: 'Mom value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMom200ResponseSchema = t.Object({
  meta: GetTimeSeriesMom200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMom200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetMoneyMarketFundsList200ResponseSchema = t.Object({
  data: t.Array(MoneyMarketFundsListResponseListItemSchema, {
    description: 'List of money market funds',
  }),
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [168],
    description: 'Total number of matching funds',
  }),
  page: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [1],
    description: 'Current page number',
  }),
  page_size: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [100],
    description: 'Number of records per page',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetMoneyMarketFundsWorld200ResponseSchema = t.Object({
  status: t.String({ examples: ['ok'], description: 'Response status' }),
  money_market_fund: MoneyMarketFundsWorldResponseItemSchema,
})

export const GetTimeSeriesMult200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['MULT - Arithmetic Multiply'],
      description: 'Name of the technical indicator',
    }),
    series_type_1: t.String({
      examples: ['open'],
      description: 'Specifies the first price data type',
    }),
    series_type_2: t.String({
      examples: ['close'],
      description: 'Specifies the second price data type',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesMult200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesMult200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesMult200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  mult: t.String({ examples: ['40422.66609'], description: 'Mult value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesMult200ResponseSchema = t.Object({
  meta: GetTimeSeriesMult200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesMult200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetMutualFundsFamily200ResponseSchema = t.Object({
  result: t.Record(t.String(), t.Array(t.String()), {
    examples: [
      {
        India: ['Aberdeen Standard Fund Managers Limited', 'Aditya Birla Sun Life AMC Ltd'],
        'United States': ['Aegon Asset Management UK PLC', 'Ampega Investment GmbH', 'Aviva SpA'],
      },
    ],
    description: 'List of fund families by country',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetMutualFundsList200ResponseResultSchema = t.Object(
  {
    count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1000],
      description: 'Total number of matching funds',
    }),
    list: t.Array(MutualFundsListResponseListItemSchema, { description: 'List of mutual funds' }),
  },
  { description: 'Response result' },
)

export const GetMutualFundsList200ResponseSchema = t.Object({
  result: t.Optional(GetMutualFundsList200ResponseResultSchema),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetMutualFundsType200ResponseSchema = t.Object({
  result: t.Record(t.String(), t.Array(t.String()), {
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
    description: 'List of fund types by country',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetMutualFundsWorld200ResponseMutualFundSummarySchema = t.Object(
  {
    symbol: t.Optional(
      t.String({
        examples: ['0P0001LCQ3'],
        description: 'All available fund types segmented by country',
      }),
    ),
    name: t.Optional(
      t.String({ examples: ['JNL Small Cap Index Fund (I)'], description: 'Fund name' }),
    ),
    fund_family: t.Optional(
      t.String({
        examples: ['Jackson National'],
        description: 'Investment company that manages the fund',
      }),
    ),
    fund_type: t.Optional(t.String({ examples: ['Small Blend'], description: 'Type of the fund' })),
    currency: t.Optional(t.String({ examples: ['USD'], description: 'Currency of fund price' })),
    share_class_inception_date: t.Optional(
      t.String({
        examples: ['2021-04-26'],
        description:
          'The date from which the fund started operations and the returns are calculated',
      }),
    ),
    ytd_return: t.Optional(
      t.Number({
        format: 'double',
        examples: [-0.02986],
        description:
          'Percentage of profit of the fund since the first trading day of the current calendar year',
      }),
    ),
    expense_ratio_net: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.001],
        description:
          "Percentage of mutual fund assets steered toward a fund's operating expenses and fund management fees",
      }),
    ),
    yield: t.Optional(
      t.Number({
        format: 'double',
        examples: [0],
        description:
          "Income returned to its investors through interest and dividends generated by the fund's investments",
      }),
    ),
    nav: t.Optional(
      t.Number({
        format: 'double',
        examples: [10.09],
        description: 'Net Asset Value: fund value minus liabilities',
      }),
    ),
    min_investment: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Investment minimum',
      }),
    ),
    turnover_rate: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.32],
        description:
          'Percentage rate at which mutual fund replaces its holdings on investment every year',
      }),
    ),
    net_assets: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [2400762112],
        description: 'Total assets of a fund minus its total liabilities',
      }),
    ),
    overview: t.Optional(
      t.String({
        examples: ['The fund invests, normally, at least 80% of its assets in the stocks...'],
        description: 'Description of the fund',
      }),
    ),
    people: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundSummaryPeopleInnerSchema, {
        description: 'Information about the fund’s managers',
      }),
    ),
  },
  { description: 'A brief summary of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundPerformanceSchema = t.Object(
  {
    trailing_returns: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceTrailingReturnsInnerSchema, {
        description: 'Trailing returns of the fund',
      }),
    ),
    annual_total_returns: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceAnnualTotalReturnsInnerSchema, {
        description: 'Annual total returns of the fund',
      }),
    ),
    quarterly_total_returns: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceQuarterlyTotalReturnsInnerSchema, {
        description: 'Quarterly total returns of the fund',
      }),
    ),
    load_adjusted_return: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundPerformanceLoadAdjustedReturnInnerSchema, {
        description: 'Load adjusted return of the fund',
      }),
    ),
  },
  { description: 'Detailed performance of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundRiskSchema = t.Object(
  {
    volatility_measures: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundRiskVolatilityMeasuresInnerSchema, {
        description: 'Volatility statistics of the fund',
      }),
    ),
    valuation_metrics: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundRiskValuationMetricsSchema,
    ),
  },
  { description: 'Risk metrics of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundRatingsSchema = t.Object(
  {
    performance_rating: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [2],
        description: 'Performance rating from 0 to 5',
      }),
    ),
    risk_rating: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [4],
        description: 'Risk rating from 0 to 5',
      }),
    ),
    return_rating: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Return rating from 0 to 5',
      }),
    ),
  },
  { description: 'Ratings of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundCompositionSchema = t.Object(
  {
    major_market_sectors: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundCompositionMajorMarketSectorsInnerSchema, {
        description:
          'Breakdown of the fund’s portfolio by major industry sectors and their respective weights',
      }),
    ),
    asset_allocation: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionAssetAllocationSchema,
    ),
    top_holdings: t.Optional(
      t.Array(GetMutualFundsWorld200ResponseMutualFundCompositionTopHoldingsInnerSchema, {
        description:
          'Top holdings of the fund with their respective weights in the overall portfolio composition',
      }),
    ),
    bond_breakdown: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundCompositionBondBreakdownSchema,
    ),
  },
  { description: 'Composition of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema = t.Object(
  {
    expenses: t.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoExpensesSchema),
    minimums: t.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoMinimumsSchema),
    pricing: t.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoPricingSchema),
    brokerages: t.Optional(
      t.Array(t.String(), {
        examples: [[]],
        description: 'List of brokerages where mutual fund can be purchased',
      }),
    ),
  },
  { description: 'Purchase information of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema = t.Object(
  {
    score: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [22],
        description:
          'Sustainability score: asset-weighted average of normalized company-level ESG Scores for the covered holdings in the portfolio from `0` to `100`',
      }),
    ),
    corporate_esg_pillars: t.Optional(
      GetMutualFundsWorld200ResponseMutualFundSustainabilityCorporateEsgPillarsSchema,
    ),
    sustainable_investment: t.Optional(
      t.Boolean({
        examples: [false],
        description:
          'Indication that the fund discloses in their prospectus that they employ socially responsible or ESG principles in their investment selection processes',
      }),
    ),
    corporate_aum: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.99486],
        description: 'Percentage of AUM used to calculate sustainability score',
      }),
    ),
  },
  { description: 'Sustainability information of a mutual fund' },
)

export const GetMutualFundsWorld200ResponseMutualFundSchema = t.Object(
  {
    summary: t.Optional(GetMutualFundsWorld200ResponseMutualFundSummarySchema),
    performance: t.Optional(GetMutualFundsWorld200ResponseMutualFundPerformanceSchema),
    risk: t.Optional(GetMutualFundsWorld200ResponseMutualFundRiskSchema),
    ratings: t.Optional(GetMutualFundsWorld200ResponseMutualFundRatingsSchema),
    composition: t.Optional(GetMutualFundsWorld200ResponseMutualFundCompositionSchema),
    purchase_info: t.Optional(GetMutualFundsWorld200ResponseMutualFundPurchaseInfoSchema),
    sustainability: t.Optional(GetMutualFundsWorld200ResponseMutualFundSustainabilitySchema),
  },
  { description: 'Mutual fund information' },
)

export const GetMutualFundsWorld200ResponseSchema = t.Object({
  mutual_fund: GetMutualFundsWorld200ResponseMutualFundSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetMutualFundsWorldComposition200ResponseMutualFundSchema = t.Object(
  { composition: t.Optional(ResponseMutualFundWorldCompositionSchema) },
  { description: 'Mutual fund information' },
)

export const GetMutualFundsWorldComposition200ResponseSchema = t.Object({
  mutual_fund: GetMutualFundsWorldComposition200ResponseMutualFundSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetMutualFundsWorldPerformance200ResponseMutualFundSchema = t.Object(
  { performance: t.Optional(ResponseMutualFundWorldPerformanceSchema) },
  { description: 'Mutual fund information' },
)

export const GetMutualFundsWorldPerformance200ResponseSchema = t.Object({
  mutual_fund: GetMutualFundsWorldPerformance200ResponseMutualFundSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema = t.Object(
  { purchase_info: t.Optional(ResponseMutualFundWorldPurchaseInfoSchema) },
  { description: 'Mutual fund information' },
)

export const GetMutualFundsWorldPurchaseInfo200ResponseSchema = t.Object({
  mutual_fund: GetMutualFundsWorldPurchaseInfo200ResponseMutualFundSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetMutualFundsWorldRatings200ResponseMutualFundSchema = t.Object(
  { ratings: t.Optional(ResponseMutualFundWorldRatingsSchema) },
  { description: 'Mutual fund information' },
)

export const GetMutualFundsWorldRatings200ResponseSchema = t.Object({
  mutual_fund: GetMutualFundsWorldRatings200ResponseMutualFundSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetMutualFundsWorldRisk200ResponseMutualFundSchema = t.Object(
  { risk: t.Optional(ResponseMutualFundWorldRiskSchema) },
  { description: 'Mutual fund information' },
)

export const GetMutualFundsWorldRisk200ResponseSchema = t.Object({
  mutual_fund: GetMutualFundsWorldRisk200ResponseMutualFundSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetMutualFundsWorldSummary200ResponseMutualFundSchema = t.Object(
  { summary: t.Optional(ResponseMutualFundWorldSummarySchema) },
  { description: 'Mutual fund information' },
)

export const GetMutualFundsWorldSummary200ResponseSchema = t.Object({
  mutual_fund: GetMutualFundsWorldSummary200ResponseMutualFundSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetMutualFundsWorldSustainability200ResponseMutualFundSchema = t.Object(
  { sustainability: t.Optional(ResponseMutualFundWorldSustainabilitySchema) },
  { description: 'Mutual fund information' },
)

export const GetMutualFundsWorldSustainability200ResponseSchema = t.Object({
  mutual_fund: GetMutualFundsWorldSustainability200ResponseMutualFundSchema,
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetTimeSeriesNatr200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['NATR - Normalized Average True Range'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesNatr200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesNatr200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesNatr200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  natr: t.String({ examples: ['0.09862'], description: 'natr value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesNatr200ResponseSchema = t.Object({
  meta: GetTimeSeriesNatr200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesNatr200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesObv200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['OBV - On Balance Volume'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesObv200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesObv200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesObv200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  obv: t.String({ examples: ['540374.0'], description: 'obv value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesObv200ResponseSchema = t.Object({
  meta: GetTimeSeriesObv200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesObv200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesPercentB200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['PERCENT_B - %B Indicator'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [20],
      description: 'The time period used for calculation in the indicator',
    }),
    sd: t.Number({
      format: 'double',
      examples: [2],
      description: 'The standard deviation applied in the calculation',
    }),
    ma_type: t.String({ examples: ['SMA'], description: 'The type of moving average used' }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesPercentB200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesPercentB200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesPercentB200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  percent_b: t.String({ examples: ['0.11981'], description: 'Percent_b value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesPercentB200ResponseSchema = t.Object({
  meta: GetTimeSeriesPercentB200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesPercentB200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['PIVOT_POINTS_HL - Pivot Points (High/Low)'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesPivotPointsHL200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesPivotPointsHL200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  pivot_point_h: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [1],
    description: '`1` if it is a high pivot point, otherwise `0`',
  }),
  pivot_point_l: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [0],
    description: '`1` if it is a low pivot point, otherwise `0`',
  }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesPivotPointsHL200ResponseSchema = t.Object({
  meta: GetTimeSeriesPivotPointsHL200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesPivotPointsHL200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['PLUS_DI - Plus Directional Indicator'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesPlusDI200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesPlusDI200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesPlusDI200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  plus_di: t.String({ examples: ['7.69578'], description: 'plus_di value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesPlusDI200ResponseSchema = t.Object({
  meta: GetTimeSeriesPlusDI200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesPlusDI200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['PLUS_DM - Plus Directional Movement'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesPlusDM200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesPlusDM200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesPlusDM200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  plus_dm: t.String({ examples: ['0.159'], description: 'plus_dm value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesPlusDM200ResponseSchema = t.Object({
  meta: GetTimeSeriesPlusDM200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesPlusDM200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesPpo200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['PPO - Percentage Price Oscillator'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    fast_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [12],
      description: 'The shorter time period for calculation',
    }),
    slow_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [26],
      description: 'The longer time period for calculation',
    }),
    ma_type: t.String({ examples: ['SMA'], description: 'The type of moving average used' }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesPpo200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesPpo200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesPpo200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ppo: t.String({ examples: ['-0.2696'], description: 'PPO value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesPpo200ResponseSchema = t.Object({
  meta: GetTimeSeriesPpo200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesPpo200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const PressReleasesListParameters200ResponseSchema = t.Object({
  press_releases: t.Array(PressReleaseSchema, { description: 'List of press releases' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
  pagination: PressReleasePaginationSchema,
})

export const GetPrice200ResponseSchema = t.Object({
  price: t.String({
    examples: ['200.99001'],
    description: 'Real-time or the latest available price',
  }),
})

export const GetPriceTarget200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Symbol ticker of the instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the instrument' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency in which the instrument is traded',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where the instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNGS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    type: t.String({ examples: ['Common Stock'], description: 'Type of the instrument' }),
  },
  { description: 'Meta information about the security' },
)

export const GetPriceTarget200ResponsePriceTargetSchema = t.Object(
  {
    high: t.Optional(
      t.Number({
        format: 'double',
        examples: [220],
        description: 'Highest price target given by an analyst',
      }),
    ),
    median: t.Optional(
      t.Number({
        format: 'double',
        examples: [185],
        description: 'Median price target given across analysts',
      }),
    ),
    low: t.Optional(
      t.Number({
        format: 'double',
        examples: [136],
        description: 'Lowest price target given by an analyst',
      }),
    ),
    average: t.Optional(
      t.Number({
        format: 'double',
        examples: [184.01],
        description: 'Average price target given across analysts',
      }),
    ),
    current: t.Optional(
      t.Number({
        format: 'double',
        examples: [169.5672],
        description: 'Current price from of a security',
      }),
    ),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency in which the price targets values are quoted',
    }),
  },
  { description: 'Price target information' },
)

export const GetPriceTarget200ResponseSchema = t.Object({
  meta: GetPriceTarget200ResponseMetaSchema,
  price_target: GetPriceTarget200ResponsePriceTargetSchema,
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetProfile200ResponseSchema = t.Object({
  symbol: t.String({ examples: ['AAPL'], description: 'Ticker of the company' }),
  name: t.String({ examples: ['Apple Inc'], description: 'Name of the company' }),
  exchange: t.String({
    examples: ['NASDAQ'],
    description: 'Exchange name where the company is listed',
  }),
  mic_code: t.String({
    examples: ['XNAS'],
    description: 'Market Identifier Code (MIC) under ISO 10383 standard',
  }),
  sector: t.Optional(
    t.String({ examples: ['Technology'], description: 'Sector at which the company operates' }),
  ),
  industry: t.Optional(
    t.String({
      examples: ['Consumer Electronics'],
      description: 'Industry at which company operates',
    }),
  ),
  employees: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [147000],
      description: 'Number of employees in the company',
    }),
  ),
  website: t.Optional(
    t.String({ examples: ['http://www.apple.com'], description: 'Website of the company' }),
  ),
  description: t.Optional(
    t.String({
      examples: [
        'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and...',
      ],
      description: 'Description of the company activities',
    }),
  ),
  type: t.Optional(
    t.String({ examples: ['Common Stock'], description: 'Issue type of the stock' }),
  ),
  CEO: t.Optional(
    t.String({ examples: ['Mr. Timothy D. Cook'], description: 'Name of the CEO of the company' }),
  ),
  address: t.Optional(
    t.String({
      examples: ['One Apple Park Way'],
      description: 'Street address of the company if presented',
    }),
  ),
  address2: t.Optional(
    t.String({
      examples: ['Cupertino, CA 95014'],
      description: 'Secondary address of the company if presented',
    }),
  ),
  city: t.Optional(
    t.String({ examples: ['Cupertino'], description: 'City of the company if presented' }),
  ),
  zip: t.Optional(
    t.String({ examples: ['95014'], description: 'ZIP code of the company if presented' }),
  ),
  state: t.Optional(
    t.String({ examples: ['CA'], description: 'State of the company if presented' }),
  ),
  country: t.Optional(
    t.String({ examples: ['US'], description: 'Country of the company if presented' }),
  ),
  phone: t.Optional(
    t.String({
      examples: ['408-996-1010'],
      description: 'Phone number of the company if presented',
    }),
  ),
})

export const GetQuote200ResponseFiftyTwoWeekSchema = t.Object(
  {
    low: t.Optional(t.String({ examples: ['103.10000'], description: '52-week low price' })),
    high: t.Optional(t.String({ examples: ['157.25999'], description: '52-week high price' })),
    low_change: t.Optional(
      t.String({ examples: ['45.75001'], description: 'Current price - 52-week low' }),
    ),
    high_change: t.Optional(
      t.String({ examples: ['-8.40999'], description: 'Current price - 52-week high' }),
    ),
    low_change_percent: t.Optional(
      t.String({ examples: ['44.37440'], description: 'Percentage change from 52-week low' }),
    ),
    high_change_percent: t.Optional(
      t.String({ examples: ['-5.34782'], description: 'Percentage change from 52-week high' }),
    ),
    range: t.Optional(
      t.String({
        examples: ['103.099998 - 157.259995'],
        description: 'Range between 52-week low and high',
      }),
    ),
  },
  { description: 'Collection of 52-week metrics' },
)

export const GetQuote200ResponseSchema = t.Object({
  symbol: t.String({ examples: ['AAPL'], description: 'Symbol passed' }),
  name: t.String({ examples: ['Apple Inc'], description: 'Name of the instrument' }),
  exchange: t.Optional(
    t.String({ examples: ['NASDAQ'], description: 'Exchange where instrument is traded' }),
  ),
  mic_code: t.Optional(
    t.String({
      examples: ['XNAS'],
      description:
        'Market identifier code (MIC) under ISO 10383 standard. Available for stocks, ETFs, mutual funds, bonds',
    }),
  ),
  currency: t.Optional(
    t.String({
      examples: ['USD'],
      description:
        'Currency in which the equity is denominated. Available for stocks, ETFs, mutual funds, bonds',
    }),
  ),
  datetime: t.String({
    examples: ['2021-09-16'],
    description:
      'Datetime in defined timezone referring to when the bar with specified interval was opened',
  }),
  timestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [1631772000],
    description: 'Unix timestamp representing the opening candle of the specified interval',
  }),
  last_quote_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1631772000],
      description: 'Unix timestamp of last minute candle',
    }),
  ),
  open: t.String({ examples: ['148.44000'], description: 'Price at the opening of current bar' }),
  high: t.String({
    examples: ['148.96840'],
    description: 'Highest price which occurred during the current bar',
  }),
  low: t.String({
    examples: ['147.22099'],
    description: 'Lowest price which occurred during the current bar',
  }),
  close: t.String({ examples: ['148.85001'], description: 'Close price at the end of the bar' }),
  volume: t.Optional(
    t.String({
      examples: ['67903927'],
      description: 'Trading volume during the bar. Available not for all instrument types',
    }),
  ),
  previous_close: t.String({
    examples: ['149.09000'],
    description: 'Close price at the end of the previous bar',
  }),
  change: t.String({ examples: ['-0.23999'], description: 'Close - previous_close' }),
  percent_change: t.String({
    examples: ['-0.16097'],
    description: '(Close - previous_close) / previous_close * 100',
  }),
  average_volume: t.Optional(
    t.String({
      examples: ['83571571'],
      description: 'Average volume of the specified period. Available not for all instrument types',
    }),
  ),
  rolling_1d_change: t.Optional(
    t.String({
      examples: ['123.123'],
      description:
        'Percent change in price between the current and the backward one, where period is 1 day. Available for crypto',
    }),
  ),
  rolling_7d_change: t.Optional(
    t.String({
      examples: ['123.123'],
      description:
        'Percent change in price between the current and the backward one, where period is 7 days. Available for crypto',
    }),
  ),
  rolling_change: t.Optional(
    t.String({
      examples: ['123.123'],
      description:
        'Percent change in price between the current and the backward one, where period specified in request param rolling_period. Available for crypto',
    }),
  ),
  is_market_open: t.Boolean({
    examples: [false],
    description: 'True if market is open; false if closed',
  }),
  fifty_two_week: GetQuote200ResponseFiftyTwoWeekSchema,
  extended_change: t.Optional(
    t.String({
      examples: ['0.09'],
      description:
        'Diff between the regular close price and the latest extended price. Displayed only if prepost is true',
    }),
  ),
  extended_percent_change: t.Optional(
    t.String({
      examples: ['0.05'],
      description:
        'Percent change in price between the regular close price and the latest extended price. Displayed only if prepost is true',
    }),
  ),
  extended_price: t.Optional(
    t.String({
      examples: ['125.22'],
      description: 'Latest extended price. Displayed only if prepost is true',
    }),
  ),
  extended_timestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1649845281],
      description: 'Unix timestamp of the last extended price. Displayed only if prepost is true',
    }),
  ),
})

export const GetRecommendations200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Symbol ticker of the instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the instrument' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency in which the instrument is traded',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where the instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNGS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    type: t.String({ examples: ['Common Stock'], description: 'Type of the instrument' }),
  },
  { description: 'Metadata about the symbol' },
)

export const GetRecommendations200ResponseTrendsCurrentMonthSchema = t.Object(
  {
    strong_buy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [13],
        description: 'Number of analysts that give a strong buy recommendation',
      }),
    ),
    buy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [20],
        description: 'Number of analysts that give a buy recommendation',
      }),
    ),
    hold: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [8],
        description: 'Number of analysts that give a hold recommendation',
      }),
    ),
    sell: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Number of analysts that give a sell recommendation',
      }),
    ),
    strong_sell: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Number of analysts that give a strong sell recommendation',
      }),
    ),
  },
  { description: 'Current month recommendations' },
)

export const GetRecommendations200ResponseTrendsPreviousMonthSchema = t.Object(
  {
    strong_buy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [13],
        description: 'Number of analysts that give a strong buy recommendation',
      }),
    ),
    buy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [20],
        description: 'Number of analysts that give a buy recommendation',
      }),
    ),
    hold: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [8],
        description: 'Number of analysts that give a hold recommendation',
      }),
    ),
    sell: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Number of analysts that give a sell recommendation',
      }),
    ),
    strong_sell: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Number of analysts that give a strong sell recommendation',
      }),
    ),
  },
  { description: 'Previous month recommendations' },
)

export const GetRecommendations200ResponseTrends2MonthsAgoSchema = t.Object(
  {
    strong_buy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [13],
        description: 'Number of analysts that give a strong buy recommendation',
      }),
    ),
    buy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [20],
        description: 'Number of analysts that give a buy recommendation',
      }),
    ),
    hold: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [8],
        description: 'Number of analysts that give a hold recommendation',
      }),
    ),
    sell: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Number of analysts that give a sell recommendation',
      }),
    ),
    strong_sell: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Number of analysts that give a strong sell recommendation',
      }),
    ),
  },
  { description: 'Two months ago recommendations' },
)

export const GetRecommendations200ResponseTrends3MonthsAgoSchema = t.Object(
  {
    strong_buy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [13],
        description: 'Number of analysts that give a strong buy recommendation',
      }),
    ),
    buy: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [20],
        description: 'Number of analysts that give a buy recommendation',
      }),
    ),
    hold: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [8],
        description: 'Number of analysts that give a hold recommendation',
      }),
    ),
    sell: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Number of analysts that give a sell recommendation',
      }),
    ),
    strong_sell: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [0],
        description: 'Number of analysts that give a strong sell recommendation',
      }),
    ),
  },
  { description: 'Three months ago recommendations' },
)

export const GetRecommendations200ResponseTrendsSchema = t.Object(
  {
    current_month: t.Optional(GetRecommendations200ResponseTrendsCurrentMonthSchema),
    previous_month: t.Optional(GetRecommendations200ResponseTrendsPreviousMonthSchema),
    '2_months_ago': t.Optional(GetRecommendations200ResponseTrends2MonthsAgoSchema),
    '3_months_ago': t.Optional(GetRecommendations200ResponseTrends3MonthsAgoSchema),
  },
  { description: 'Analyst recommendations trends' },
)

export const GetRecommendations200ResponseSchema = t.Object({
  meta: GetRecommendations200ResponseMetaSchema,
  trends: GetRecommendations200ResponseTrendsSchema,
  rating: t.Optional(
    t.Number({
      format: 'double',
      examples: [8.2],
      description:
        "Rating from 0 to 10 represents overall analysts' recommendation. 0 to 2 - strong sell, 2 to 4 - sell, 4 to 6 - hold, 6 to 8 - buy, 8 to 10 - strong buy.",
    }),
  ),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetRevenueEstimate200ResponseRevenueEstimateInnerSchema = t.Object({
  date: t.Optional(t.String({ examples: ['2022-09-30'], description: 'Date of the estimate' })),
  period: t.Optional(
    t.String({
      examples: ['current_quarter'],
      description:
        'Period of estimation, can be `current_quarter`, `next_quarter`, `current_year`, or `next_year`',
    }),
  ),
  number_of_analysts: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [24],
      description: 'Number of analysts that made the estimation',
    }),
  ),
  avg_estimate: t.Optional(
    t.Number({
      format: 'double',
      examples: [88631500000],
      description: 'Average estimation across analysts',
    }),
  ),
  low_estimate: t.Optional(
    t.Number({
      format: 'double',
      examples: [85144300000],
      description: 'Lowest estimation given by an analyst',
    }),
  ),
  high_estimate: t.Optional(
    t.Number({
      format: 'double',
      examples: [92794900000],
      description: 'Highest estimation given by an analyst',
    }),
  ),
  year_ago_sales: t.Optional(
    t.Number({
      format: 'double',
      examples: [83360000000],
      description: 'Total revenue received a year ago relative to period',
    }),
  ),
  sales_growth: t.Optional(
    t.Number({
      format: 'double',
      examples: [0.06],
      description: 'Estimated sales growth of the period in relation to year-ago sales in prc (%)',
    }),
  ),
})

export const GetRevenueEstimate200ResponseSchema = t.Object({
  meta: GetEarningsEstimate200ResponseMetaSchema,
  revenue_estimate: t.Array(GetRevenueEstimate200ResponseRevenueEstimateInnerSchema, {
    description: 'Revenue estimate data',
  }),
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetTimeSeriesRoc200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ROC - Rate of change'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesRoc200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesRoc200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesRoc200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  roc: t.String({ examples: ['-0.56383'], description: 'roc value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesRoc200ResponseSchema = t.Object({
  meta: GetTimeSeriesRoc200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesRoc200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesRocp200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ROCP - Rate of change percentage'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesRocp200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesRocp200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesRocp200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  rocp: t.String({ examples: ['-0.00564'], description: 'ROCP value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesRocp200ResponseSchema = t.Object({
  meta: GetTimeSeriesRocp200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesRocp200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesRocr200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ROCR - Rate of change ratio'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'Number of periods to average over',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesRocr200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesRocr200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesRocr200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  rocr: t.String({ examples: ['0.99436'], description: 'ROCR value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesRocr200ResponseSchema = t.Object({
  meta: GetTimeSeriesRocr200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesRocr200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesRocr100200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ROCR100 - Rate of change ratio 100 scale'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesRocr100200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesRocr100200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesRocr100200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  rocr100: t.String({ examples: ['99.43617'], description: 'rocr100 value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesRocr100200ResponseSchema = t.Object({
  meta: GetTimeSeriesRocr100200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesRocr100200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesRsi200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['RSI - Relative Strength Index'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesRsi200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesRsi200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesRsi200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  rsi: t.String({ examples: ['16.57887'], description: 'RSI value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesRsi200ResponseSchema = t.Object({
  meta: GetTimeSeriesRsi200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesRsi200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesRvol200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['RVOL - Relative Volume Indicator'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesRvol200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesRvol200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesRvol200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  rvol: t.String({ examples: ['2.9054'], description: 'RVOL value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesRvol200ResponseSchema = t.Object({
  meta: GetTimeSeriesRvol200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesRvol200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetSourceSanctionedEntities200ResponseSchema = t.Object({
  sanctions: t.Array(ResponseSanctionedEntitiySchema, {
    description: 'List of sanctioned entities',
  }),
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [143],
    description: 'Total number of sanctioned entities',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesSar200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['SAR - Parabolic SAR'],
      description: 'Name of the technical indicator',
    }),
    acceleration: t.Number({
      format: 'double',
      examples: [0.02],
      description: 'The acceleration factor used in the indicator calculation',
    }),
    maximum: t.Number({
      format: 'double',
      examples: [0.2],
      description: 'The maximum value considered for the indicator calculation',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesSar200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesSar200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesSar200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  sar: t.String({ examples: ['201.54365'], description: 'SAR value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesSar200ResponseSchema = t.Object({
  meta: GetTimeSeriesSar200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesSar200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesSarExt200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['SAREXT - Parabolic SAR Extended'],
      description: 'Name of the technical indicator',
    }),
    start_value: t.Number({
      format: 'double',
      examples: [0],
      description: 'The initial value for the indicator calculation',
    }),
    offset_on_reverse: t.Number({
      format: 'double',
      examples: [0],
      description: "The adjustment applied when the indicator's direction changes",
    }),
    acceleration_limit_long: t.Number({
      format: 'double',
      examples: [0.02],
      description: 'The maximum acceleration value for long positions',
    }),
    acceleration_long: t.Number({
      format: 'double',
      examples: [0.02],
      description: 'The acceleration value for long positions',
    }),
    acceleration_max_long: t.Number({
      format: 'double',
      examples: [0.2],
      description: 'The highest allowed acceleration for long positions',
    }),
    acceleration_limit_short: t.Number({
      format: 'double',
      examples: [0.02],
      description: 'The maximum acceleration value for short positions',
    }),
    acceleration_short: t.Number({
      format: 'double',
      examples: [0.02],
      description: 'The acceleration value for short positions',
    }),
    acceleration_max_short: t.Number({
      format: 'double',
      examples: [0.2],
      description: 'The highest allowed acceleration for short positions',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesSarExt200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesSarExt200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesSarExt200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-04-02'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  sarext: t.String({ examples: ['214.059460'], description: 'SAREXT value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesSarExt200ResponseSchema = t.Object({
  meta: GetTimeSeriesSarExt200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesSarExt200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesSma200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['SMA - Simple Moving Average'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesSma200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesSma200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesSma200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  sma: t.String({ examples: ['201.41205'], description: 'SMA value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesSma200ResponseSchema = t.Object({
  meta: GetTimeSeriesSma200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesSma200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetSplits200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Ticker symbol of instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the instrument' }),
    currency: t.String({
      examples: ['USD'],
      description: 'Currency in which the instrument is denominated',
    }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
  },
  { description: 'Metadata about the instrument' },
)

export const GetSplits200ResponseSplitsInnerSchema = t.Object({
  date: t.String({ examples: ['2020-08-31'], description: 'Stands for the split date' }),
  description: t.String({
    examples: ['4-for-1 split'],
    description: 'Specification of the split event',
  }),
  ratio: t.Number({
    format: 'double',
    examples: [0.25],
    description:
      "The ratio by which the number of a company's outstanding shares of stock are increased following a stock split. For example, a `4-for-1 split` results in four times as many outstanding shares, with each share selling at one forth of its pre-split price",
  }),
  from_factor: t.Number({
    format: 'double',
    examples: [4],
    description: 'From factor of the split',
  }),
  to_factor: t.Number({ format: 'double', examples: [1], description: 'To factor of the split' }),
})

export const GetSplits200ResponseSchema = t.Object({
  meta: GetSplits200ResponseMetaSchema,
  splits: t.Array(GetSplits200ResponseSplitsInnerSchema, { description: 'List of stock splits' }),
})

export const GetTimeSeriesSqrt200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['SQRT - Square Root'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesSqrt200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesSqrt200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesSqrt200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  sqrt: t.String({ examples: ['14.17921'], description: 'SQRT value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesSqrt200ResponseSchema = t.Object({
  meta: GetTimeSeriesSqrt200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesSqrt200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetStatistics200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({ examples: ['AAPL'], description: 'Symbol ticker of instrument' }),
    name: t.String({ examples: ['Apple Inc'], description: 'Name of the company' }),
    currency: t.String({ examples: ['USD'], description: 'Currency of the instrument' }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'Exchange where instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNAS'],
      description: 'Market identifier code (MIC) under ISO 10383 standard',
    }),
    exchange_timezone: t.String({
      examples: ['America/New_York'],
      description: 'Timezone of the exchange',
    }),
  },
  { description: 'Json object with request general information' },
)

export const GetStatistics200ResponseStatisticsValuationsMetricsSchema = t.Object(
  {
    market_capitalization: t.Optional(
      t.Number({
        format: 'double',
        examples: [2546807865344],
        description: "Refers to the market value of the company's outstanding shares",
      }),
    ),
    enterprise_value: t.Optional(
      t.Number({
        format: 'double',
        examples: [2620597731328],
        description:
          'Refers to enterprise value (EV) of the company, often used as a more comprehensive alternative to market capitalization',
      }),
    ),
    trailing_pe: t.Optional(
      t.Number({
        format: 'double',
        examples: [30.162493],
        description:
          'Refers to the trailing price-to-earnings (P/E). It is calculated by taking the current stock price and dividing it by the trailing earnings per share (EPS) for the past 12 months',
      }),
    ),
    forward_pe: t.Optional(
      t.Number({
        format: 'double',
        examples: [26.982489],
        description:
          'Refers to the forward price-to-earnings ratio. It is calculated by dividing the current share price by the estimated future earnings per share',
      }),
    ),
    peg_ratio: t.Optional(
      t.Number({
        format: 'double',
        examples: [1.4],
        description:
          'The price/earnings to growth (PEG) ratio is a price-to-earnings ratio divided by the growth rate of the earnings',
      }),
    ),
    price_to_sales_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [7.336227],
        description:
          'The price-to-sales (P/S) ratio is a valuation ratio that compares the market capitalization to its revenues over the last 12 months',
      }),
    ),
    price_to_book_mrq: t.Optional(
      t.Number({
        format: 'double',
        examples: [39.68831],
        description:
          'The price-to-book (P/B) ratio is equal to the current share price divided by the book value of all shares (BVPS) over the last quarter',
      }),
    ),
    enterprise_to_revenue: t.Optional(
      t.Number({
        format: 'double',
        examples: [7.549],
        description:
          'The enterprise value-to-revenue multiple (EV/R) is a measure that compares enterprise value to revenue',
      }),
    ),
    enterprise_to_ebitda: t.Optional(
      t.Number({
        format: 'double',
        examples: [23.623],
        description:
          'The enterprise value-to-ebitda multiple (EV/EBITDA) is a measure that compares enterprise value to EBITDA',
      }),
    ),
  },
  { description: 'Valuation metrics of the company' },
)

export const GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema = t.Object(
  {
    revenue_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [347155005440],
        description: 'Refers to total revenue over the last 12 months',
      }),
    ),
    revenue_per_share_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [20.61],
        description: 'Refers to revenue per share over the last 12 months',
      }),
    ),
    quarterly_revenue_growth: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.364],
        description: 'Refers to quarterly revenue growth year over year',
      }),
    ),
    gross_profit_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [104956000000],
        description: 'Refers to gross profit over the last 12 months',
      }),
    ),
    ebitda: t.Optional(
      t.Number({
        format: 'double',
        examples: [110934999040],
        description:
          'Refers to EBITDA (earnings before interest, taxes, depreciation, and amortization) measure; EBITDA is not calculated for banks',
      }),
    ),
    net_income_to_common_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [86801997824],
        description: 'Refers to net income applicable to common shares over the last 12 months',
      }),
    ),
    diluted_eps_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [5.108],
        description: 'Refers to diluted EPS measure over the last 12 months',
      }),
    ),
    quarterly_earnings_growth_yoy: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.932],
        description: 'Refers to quarterly earnings growth year over year',
      }),
    ),
  },
  { description: 'Income statement information' },
)

export const GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema = t.Object(
  {
    total_cash_mrq: t.Optional(
      t.Number({
        format: 'double',
        examples: [61696000000],
        description: 'Refers to total cash measure for the most recent quarter',
      }),
    ),
    total_cash_per_share_mrq: t.Optional(
      t.Number({
        format: 'double',
        examples: [3.732],
        description: 'Refers to total cash per share measure for the most recent quarter',
      }),
    ),
    total_debt_mrq: t.Optional(
      t.Number({
        format: 'double',
        examples: [135491002368],
        description: 'Refers to total debt measure for the most recent quarter',
      }),
    ),
    total_debt_to_equity_mrq: t.Optional(
      t.Number({
        format: 'double',
        examples: [210.782],
        description: 'Refers to total debt to equity measure for the most recent quarter',
      }),
    ),
    current_ratio_mrq: t.Optional(
      t.Number({
        format: 'double',
        examples: [1.062],
        description:
          'Refers to current ratio (total assets / total liabilities) ratio for the most recent quarter',
      }),
    ),
    book_value_per_share_mrq: t.Optional(
      t.Number({
        format: 'double',
        examples: [3.882],
        description: 'Refers to book value per share (BVPS) ratio for the most recent quarter',
      }),
    ),
  },
  { description: 'Balance sheet information' },
)

export const GetStatistics200ResponseStatisticsFinancialsCashFlowSchema = t.Object(
  {
    operating_cash_flow_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [104414003200],
        description: 'Refers to operating cash flow measure over the last 12 months',
      }),
    ),
    levered_free_cash_flow_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [80625876992],
        description: 'Refers to levered free cash flow measure over the last 12 months',
      }),
    ),
  },
  { description: 'Cash flow information' },
)

export const GetStatistics200ResponseStatisticsFinancialsSchema = t.Object(
  {
    fiscal_year_ends: t.Optional(
      t.String({
        examples: ['2020-09-26'],
        description: 'Refers to the completion of the last 12-month accounting period',
      }),
    ),
    most_recent_quarter: t.Optional(
      t.String({
        examples: ['2021-06-26'],
        description:
          'The most recent quarter (MRQ) refers to the fiscal quarter that most recently ended',
      }),
    ),
    gross_margin: t.Optional(
      t.Number({
        format: 'double',
        examples: [46.57807],
        description:
          "The portion of a company's revenue left over after direct costs are subtracted",
      }),
    ),
    profit_margin: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.25004],
        description:
          'Refers to gross profit margin. Calculated by dividing net income by sales revenue',
      }),
    ),
    operating_margin: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.28788],
        description: 'Operating margin is calculated by dividing operating income by net sales',
      }),
    ),
    return_on_assets_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.19302],
        description: 'Return on assets (ROA) is calculated by dividing net income by total assets',
      }),
    ),
    return_on_equity_ttm: t.Optional(
      t.Number({
        format: 'double',
        examples: [1.27125],
        description:
          "Return on equity (ROE) is calculated by dividing net income by average shareholders' equity",
      }),
    ),
    income_statement: t.Optional(GetStatistics200ResponseStatisticsFinancialsIncomeStatementSchema),
    balance_sheet: t.Optional(GetStatistics200ResponseStatisticsFinancialsBalanceSheetSchema),
    cash_flow: t.Optional(GetStatistics200ResponseStatisticsFinancialsCashFlowSchema),
  },
  { description: 'Financial information of the company' },
)

export const GetStatistics200ResponseStatisticsStockStatisticsSchema = t.Object(
  {
    shares_outstanding: t.Optional(
      t.Number({
        format: 'double',
        examples: [16530199552],
        description: 'Refers for the shares outstanding currently held by all its shareholders',
      }),
    ),
    float_shares: t.Optional(
      t.Number({
        format: 'double',
        examples: [16513305231],
        description:
          'Refers to floating stock is the number of public shares a company has available for trading on the open market',
      }),
    ),
    avg_10_volume: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [72804757],
        description: 'Refers to the average 10 days volume',
      }),
    ),
    avg_90_volume: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [77013078],
        description: 'Refers to the average 90 days volume',
      }),
    ),
    shares_short: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        examples: [93105968],
        description: 'Refers to the number of shares that have been shorted',
      }),
    ),
    short_ratio: t.Optional(
      t.Number({
        format: 'double',
        examples: [1.19],
        description: 'Refers to short ratio measure',
      }),
    ),
    short_percent_of_shares_outstanding: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.0056],
        description:
          'Refers to the number of shorted shares divided by the number of shares outstanding',
      }),
    ),
    percent_held_by_insiders: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.00071000005],
        description: 'Refers to the percentage of shares held by the company insiders',
      }),
    ),
    percent_held_by_institutions: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.58474],
        description: 'Refers to the percentage of shares held by the institutions',
      }),
    ),
  },
  { description: 'Stock statistics of the company' },
)

export const GetStatistics200ResponseStatisticsStockPriceSummarySchema = t.Object(
  {
    fifty_two_week_low: t.Optional(
      t.Number({
        format: 'double',
        examples: [103.1],
        description: 'Refers to the lowest price at which stock traded during a year',
      }),
    ),
    fifty_two_week_high: t.Optional(
      t.Number({
        format: 'double',
        examples: [157.26],
        description: 'Refers to the highest price at which stock traded during a year',
      }),
    ),
    fifty_two_week_change: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.375625],
        description: 'Refers to the change between lowest and highest prices during a year',
      }),
    ),
    beta: t.Optional(
      t.Number({
        format: 'double',
        examples: [1.201965],
        description:
          'Refers to beta measure relative to the primary benchmark (index) of the country',
      }),
    ),
    day_50_ma: t.Optional(
      t.Number({
        format: 'double',
        examples: [148.96686],
        description: 'Refers to the 50-day simple moving average',
      }),
    ),
    day_200_ma: t.Optional(
      t.Number({
        format: 'double',
        examples: [134.42506],
        description: 'Refers to the 200-day simple moving average',
      }),
    ),
  },
  { description: 'Stock price summary of the company' },
)

export const GetStatistics200ResponseStatisticsDividendsAndSplitsSchema = t.Object(
  {
    forward_annual_dividend_rate: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.88],
        description:
          'Refers to the forward dividend yield estimation in the currency of instrument',
      }),
    ),
    forward_annual_dividend_yield: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.0057],
        description: 'Refers to the forward dividend yield percentage relative to stock price',
      }),
    ),
    trailing_annual_dividend_rate: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.835],
        description:
          'Refers to the trailing dividend yield rate in the currency of instrument over the last 12 months',
      }),
    ),
    trailing_annual_dividend_yield: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.0053832764],
        description: 'Refers to the trailing dividend yield percentage relative to stock price',
      }),
    ),
    '5_year_average_dividend_yield': t.Optional(
      t.Number({
        format: 'double',
        examples: [1.27],
        description: 'Refers to the average 5 years dividend yield',
      }),
    ),
    payout_ratio: t.Optional(
      t.Number({
        format: 'double',
        examples: [0.16309999],
        description:
          'Refers to payout ratio, showing the proportion of earnings a company pays its shareholders in the form of dividends',
      }),
    ),
    dividend_frequency: t.Optional(
      t.String({
        examples: ['Quarterly'],
        description: 'Refers to how often a stock or fund pays dividends',
      }),
    ),
    dividend_date: t.Optional(
      t.String({
        examples: ['2021-08-12'],
        description: 'Refers to the last dividend payout date',
      }),
    ),
    ex_dividend_date: t.Optional(
      t.String({
        examples: ['2021-08-06'],
        description: 'Refers to the last ex-dividend payout date',
      }),
    ),
    last_split_factor: t.Optional(
      t.String({
        examples: ['4-for-1 split'],
        description: 'Specification of the last split event',
      }),
    ),
    last_split_date: t.Optional(
      t.String({ examples: ['2020-08-31'], description: 'Refers for the last split date' }),
    ),
  },
  { description: 'Dividends and splits information of the company' },
)

export const GetStatistics200ResponseStatisticsSchema = t.Object(
  {
    valuations_metrics: t.Optional(GetStatistics200ResponseStatisticsValuationsMetricsSchema),
    financials: t.Optional(GetStatistics200ResponseStatisticsFinancialsSchema),
    stock_statistics: t.Optional(GetStatistics200ResponseStatisticsStockStatisticsSchema),
    stock_price_summary: t.Optional(GetStatistics200ResponseStatisticsStockPriceSummarySchema),
    dividends_and_splits: t.Optional(GetStatistics200ResponseStatisticsDividendsAndSplitsSchema),
  },
  { description: 'Statistics of the company' },
)

export const GetStatistics200ResponseSchema = t.Object({
  meta: GetStatistics200ResponseMetaSchema,
  statistics: GetStatistics200ResponseStatisticsSchema,
})

export const GetTimeSeriesStdDev200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['STDDEV - Standard Deviation'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
    sd: t.Number({
      format: 'double',
      examples: [2],
      description: 'The standard deviation applied in the calculation',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesStdDev200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesStdDev200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesStdDev200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  stddev: t.String({ examples: ['0.86613'], description: 'Standard Deviation value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesStdDev200ResponseSchema = t.Object({
  meta: GetTimeSeriesStdDev200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesStdDev200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesStoch200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['STOCH - Stochastic Oscillator'],
      description: 'Name of the technical indicator',
    }),
    fast_k_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'The time period for the fast %K line in the Stochastic Oscillator',
    }),
    slow_k_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [1],
      description: 'The time period for the slow %K line in the Stochastic Oscillator',
    }),
    slow_d_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [3],
      description: 'The time period for the slow %D line in the Stochastic Oscillator',
    }),
    slow_kma_type: t.String({
      examples: ['SMA'],
      description: 'The type of slow %K Moving Average used',
    }),
    slow_dma_type: t.String({
      examples: ['SMA'],
      description: 'The type of slow Displaced Moving Average used',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesStoch200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesStoch200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesStoch200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  slow_k: t.String({ examples: ['11.35168'], description: 'slow_k value' }),
  slow_d: t.String({ examples: ['7.5293'], description: 'slow_d value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesStoch200ResponseSchema = t.Object({
  meta: GetTimeSeriesStoch200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesStoch200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesStochF200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['STOCHF - Stochastic Fast'],
      description: 'Name of the technical indicator',
    }),
    fast_k_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'The fast_k period used for calculation in the indicator',
    }),
    fast_d_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [3],
      description: 'The fast_d period used for calculation in the indicator',
    }),
    fast_dma_type: t.String({
      examples: ['SMA'],
      description: 'The type of fast Displaced Moving Average used',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesStochF200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesStochF200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesStochF200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  fast_k: t.String({ examples: ['11.35168'], description: 'fast_k value' }),
  fast_d: t.String({ examples: ['7.5293'], description: 'fast_d value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesStochF200ResponseSchema = t.Object({
  meta: GetTimeSeriesStochF200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesStochF200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['STOCHRSI - Stochastic RSI'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    rsi_length: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Length of period for calculating the RSI component',
    }),
    stoch_length: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'Period length for computing the stochastic oscillator of the RSI',
    }),
    k_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [3],
      description: 'Period for smoothing the %K line',
    }),
    d_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [3],
      description: 'Period for smoothing the %D line, which is a moving average of %K',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesStochRsi200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesStochRsi200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesStochRsi200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  k: t.String({ examples: ['100.0'], description: 'K value' }),
  d: t.String({ examples: ['33.33333'], description: 'D value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesStochRsi200ResponseSchema = t.Object({
  meta: GetTimeSeriesStochRsi200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesStochRsi200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetStocks200ResponseSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [100],
    description: 'Count',
  }),
  data: t.Array(StocksResponseItemSchema, { description: 'List of stock instruments' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesSub200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['SUB - Arithmetic Subtraction'],
      description: 'Name of the technical indicator',
    }),
    series_type_1: t.String({
      examples: ['open'],
      description: 'First price data type on which technical indicator is calculated',
    }),
    series_type_2: t.String({
      examples: ['close'],
      description: 'Second price data type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesSub200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesSub200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesSub200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  sub: t.String({ examples: ['0.404'], description: 'SUB value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesSub200ResponseSchema = t.Object({
  meta: GetTimeSeriesSub200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesSub200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesSum200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['SUM - Summation'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesSum200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesSum200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesSum200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  sum: t.String({ examples: ['1812.70842'], description: 'Sum value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesSum200ResponseSchema = t.Object({
  meta: GetTimeSeriesSum200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesSum200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['SUPERTREND - SuperTrend Indicator'],
      description: 'Name of the technical indicator',
    }),
    period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'The period used for calculation in the indicator',
    }),
    multiplier: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [3],
      description: "The factor used to adjust the indicator's sensitivity",
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesSuperTrend200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesSuperTrend200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesSuperTrend200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  supertrend: t.String({ examples: ['201.56432'], description: 'SuperTrend value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesSuperTrend200ResponseSchema = t.Object({
  meta: GetTimeSeriesSuperTrend200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesSuperTrend200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['SUPERTREND_HEIKINASHICANDLES - SuperTrendHeikinAshiCandles Indicator'],
      description: 'Name of the technical indicator',
    }),
    period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [10],
      description: 'The period used for calculation in the indicator',
    }),
    multiplier: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [3],
      description: 'The multiplier used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({
      indicator: t.Optional(GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaIndicatorSchema),
    }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  supertrend: t.String({ examples: ['201.66713'], description: 'SuperTrend value' }),
  heikinhighs: t.String({ examples: ['201.25599'], description: 'Heikin-Ashi high values' }),
  heikinopens: t.String({ examples: ['200.9825'], description: 'Heikin-Ashi open values' }),
  heikincloses: t.String({ examples: ['201.02449'], description: 'Heikin-Ashi close values' }),
  heikinlows: t.String({ examples: ['200.85199'], description: 'Heikin-Ashi low values' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseSchema = t.Object({
  meta: GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesSuperTrendHeikinAshiCandles200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetSymbolSearch200ResponseSchema = t.Object({
  data: t.Array(SymbolSearchResponseItemSchema, {
    description: 'List of symbols matching the search criteria',
  }),
  status: t.String({ examples: ['ok'], description: 'Status of the response' }),
})

export const GetTimeSeriesT3ma200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['T3MA - Triple Exponential Moving Average'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
    v_factor: t.Number({
      format: 'double',
      examples: [0.7],
      description: "The factor used to adjust the indicator's volatility",
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesT3ma200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesT3ma200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesT3ma200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  t3ma: t.String({ examples: ['201.56277'], description: 'T3MA value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesT3ma200ResponseSchema = t.Object({
  meta: GetTimeSeriesT3ma200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesT3ma200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTaxInfo200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({
      examples: ['SKYQ'],
      description: 'The ticker symbol of an instrument for which data was requested',
    }),
    name: t.String({ examples: ['Sky Quarry Inc.'], description: 'The instrument name' }),
    exchange: t.String({
      examples: ['NASDAQ'],
      description: 'The exchange name where the instrument is traded',
    }),
    mic_code: t.String({
      examples: ['XNCM'],
      description:
        'The Market Identifier Code (MIC) of the exchange where the instrument is traded',
    }),
    country: t.String({ examples: ['United States'], description: 'The instrument country name' }),
  },
  { description: 'Metadata about the requested instrument' },
)

export const GetTaxInfo200ResponseDataSchema = t.Object(
  {
    tax_indicator: t.String({
      examples: ['us_1446f'],
      description:
        'The instrument tax indicator, can be `null`, `us_1446f`, `spanish_ftt`, `uk_stamp_duty`, `hk_stamp_duty`, `french_ftt` or `italian_ftt`',
    }),
  },
  { description: 'Tax information data containing the tax indicator for the requested instrument' },
)

export const GetTaxInfo200ResponseSchema = t.Object({
  meta: GetTaxInfo200ResponseMetaSchema,
  data: GetTaxInfo200ResponseDataSchema,
  status: t.String({
    examples: ['ok'],
    description: 'The status of the request, e.g., `ok`, `error`',
  }),
})

export const GetTechnicalIndicators200ResponseDataValueSchema = t.Object({
  enable: t.Boolean({
    examples: [true],
    description:
      'If the indicator is tested, approved and is recommended for use returns <code>true</code>, otherwise returns <code>false</code>',
  }),
  full_name: t.String({
    examples: ['Moving Average Convergence Divergence'],
    description: 'Full indicator name',
  }),
  description: t.String({
    examples: ['Moving Average Convergence Divergence(MACD) is ...'],
    description: 'Brief description of the indicator',
  }),
  type: t.String({
    examples: ['Momentum Indicators'],
    description: 'Group to which indicator belongs to',
  }),
  overlay: t.Boolean({
    examples: [false],
    description:
      'If indicator should be plotted over price bars returns <code>true</code>, otherwise returns <code>false</code>',
  }),
  output_values: t.Optional(TechnicalIndicatorsResponseMacdOutputValuesSchema),
  parameters: t.Optional(TechnicalIndicatorsResponseMacdParametersSchema),
  tinting: t.Optional(TechnicalIndicatorsResponseMacdTintingSchema),
})

export const GetTechnicalIndicators200ResponseSchema = t.Object({
  data: t.Record(t.String(), GetTechnicalIndicators200ResponseDataValueSchema, {
    description: 'Map of technical indicators available at Twelve Data API',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesTema200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['TEMA - Triple Exponential Moving Average'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesTema200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesTema200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesTema200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  tema: t.String({ examples: ['200.83136'], description: 'TEMA value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesTema200ResponseSchema = t.Object({
  meta: GetTimeSeriesTema200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesTema200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeries200ResponseMetaSchema = t.Object(
  {
    symbol: t.String({
      examples: ['AAPL'],
      description: 'The ticker symbol of an instrument for which data was requested.',
    }),
    interval: t.String({
      examples: ['1min'],
      description: 'The time gap between consecutive data points.',
    }),
    currency: t.Optional(
      t.String({ examples: ['USD'], description: 'The currency of a traded instrument.' }),
    ),
    exchange_timezone: t.Optional(
      t.String({
        examples: ['America/New_York'],
        description: 'The timezone of the exchange where the instrument is traded.',
      }),
    ),
    exchange: t.Optional(
      t.String({
        examples: ['NASDAQ'],
        description: 'The exchange name where the instrument is traded.',
      }),
    ),
    mic_code: t.Optional(
      t.String({
        examples: ['XNAS'],
        description:
          'The Market Identifier Code (MIC) of the exchange where the instrument is traded.',
      }),
    ),
    type: t.String({
      examples: ['Common Stock'],
      description: 'The asset class to which the instrument belongs.',
    }),
  },
  { description: 'Json object with request general information' },
)

export const GetTimeSeries200ResponseSchema = t.Object({
  meta: GetTimeSeries200ResponseMetaSchema,
  values: t.Array(TimeSeriesItemSchema, { description: 'List of time series data points' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesCross200ResponseSchema = t.Object({
  meta: CrossMetaSchema,
  values: t.Array(TimeSeriesCrossItemSchema, { description: 'Array of time series data points' }),
})

export const GetTimeSeriesTRange200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['TRANGE - True Range'],
      description: 'Name of the technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesTRange200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesTRange200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'json object with request general information' },
)

export const GetTimeSeriesTRange200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  trange: t.String({ examples: ['0.404'], description: 'trange value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesTRange200ResponseSchema = t.Object({
  meta: GetTimeSeriesTRange200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesTRange200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesTrima200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['TRIMA - Triangular Moving Average'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesTrima200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesTrima200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesTrima200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  trima: t.String({ examples: ['201.36415'], description: 'TRIMA value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesTrima200ResponseSchema = t.Object({
  meta: GetTimeSeriesTrima200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesTrima200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesTsf200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['TSF - Time Series Forecast'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesTsf200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesTsf200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesTsf200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  tsf: t.String({ examples: ['200.63858'], description: 'TSF value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesTsf200ResponseSchema = t.Object({
  meta: GetTimeSeriesTsf200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesTsf200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['TYPPRICE - Typical Price'],
      description: 'Name of the technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesTypPrice200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesTypPrice200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesTypPrice200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  typprice: t.String({ examples: ['201.05266'], description: 'typprice value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesTypPrice200ResponseSchema = t.Object({
  meta: GetTimeSeriesTypPrice200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesTypPrice200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ULTOSC - Ultimate Oscillator'],
      description: 'Name of the technical indicator',
    }),
    time_period_1: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [7],
      description: 'The first time period used for calculation in the indicator',
    }),
    time_period_2: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [14],
      description: 'The second time period used for calculation in the indicator',
    }),
    time_period_3: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [28],
      description: 'The third time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesUltOsc200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesUltOsc200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesUltOsc200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  ultosc: t.String({ examples: ['25.17927'], description: 'Ultimate Oscillator value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesUltOsc200ResponseSchema = t.Object({
  meta: GetTimeSeriesUltOsc200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesUltOsc200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesVar200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['VAR - Variance'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesVar200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesVar200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesVar200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  var: t.String({ examples: ['0.18755'], description: 'VAR value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesVar200ResponseSchema = t.Object({
  meta: GetTimeSeriesVar200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesVar200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesVwap200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['VWAP - Volume Weighted Average Price'],
      description: 'Name of the technical indicator',
    }),
    sd_time_period: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Standard deviation time period',
      }),
    ),
    sd: t.Optional(t.Number({ format: 'double', description: 'Standard deviation value' })),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesVwap200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesVwap200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesVwap200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  vwap_lower: t.Optional(t.String({ examples: ['201.05266'], description: 'VWAP lower value' })),
  vwap: t.String({ examples: ['201.05266'], description: 'VWAP value' }),
  vwap_upper: t.Optional(t.String({ examples: ['201.05266'], description: 'VWAP upper value' })),
})

export const GetTimeSeriesVwap200ResponseSchema = t.Object({
  meta: GetTimeSeriesVwap200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesVwap200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['WCLPRICE - Weighted Close Price'],
      description: 'Name of the technical indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesWclPrice200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesWclPrice200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesWclPrice200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  wclprice: t.String({ examples: ['201.052'], description: 'wclprice value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesWclPrice200ResponseSchema = t.Object({
  meta: GetTimeSeriesWclPrice200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesWclPrice200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesWillR200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['WILLR - Williams %R'],
      description: 'Name of the technical indicator',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesWillR200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesWillR200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesWillR200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  willr: t.String({ examples: ['-84.8916'], description: 'Williams %R value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesWillR200ResponseSchema = t.Object({
  meta: GetTimeSeriesWillR200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesWillR200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const GetTimeSeriesWma200ResponseMetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['WMA - Weighted Moving Average'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
    time_period: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      examples: [9],
      description: 'The time period used for calculation in the indicator',
    }),
  },
  { description: 'Technical indicator information' },
)

export const GetTimeSeriesWma200ResponseMetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(GetTimeSeriesWma200ResponseMetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const GetTimeSeriesWma200ResponseValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2019-08-09 15:59:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  wma: t.String({ examples: ['201.20579'], description: 'WMA value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const GetTimeSeriesWma200ResponseSchema = t.Object({
  meta: GetTimeSeriesWma200ResponseMetaSchema,
  values: t.Array(GetTimeSeriesWma200ResponseValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObjectSchema = t.Object({
  data: t.Array(GetAssetsResponseItemSchema, { description: 'List of assets with their details' }),
})

export const InlineObject1Schema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    examples: [100],
    description: 'Count',
  }),
  data: t.Array(IndexSchema, { description: 'List of indices' }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject2ExpensesSchema = t.Object({
  expense_ratio_gross: t.Optional(t.Number({ format: 'double' })),
  expense_ratio_net: t.Optional(t.Number({ format: 'double' })),
})

export const InlineObject2MinimumsSchema = t.Object({
  additional_investment: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  additional_ira_investment: t.Optional(t.Object({})),
  initial_investment: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  initial_ira_investment: t.Optional(t.Object({})),
})

export const InlineObject2PricingSchema = t.Object({
  '12_month_high': t.Optional(t.Number({ format: 'double' })),
  '12_month_low': t.Optional(t.Number({ format: 'double' })),
  last_month: t.Optional(t.Number({ format: 'double' })),
  nav: t.Optional(t.Number({ format: 'double' })),
})

export const InlineObject2Schema = t.Object({
  brokerages: t.Optional(t.Array(t.String())),
  expenses: t.Optional(InlineObject2ExpensesSchema),
  minimums: t.Optional(InlineObject2MinimumsSchema),
  pricing: t.Optional(InlineObject2PricingSchema),
})

export const InlineObject3Schema = t.Object({
  performance_rating: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  return_rating: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  risk_rating: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const InlineObject4Schema = t.Object({
  corporate_aum: t.Optional(t.Number({ format: 'double' })),
  corporate_esg_pillars: t.Optional(t.Record(t.String(), t.Number({ format: 'double' }))),
  score: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sustainable_investment: t.Optional(t.Boolean()),
})

export const InlineObject5Schema = t.Object({
  calls: t.Optional(t.Array(OptionSideSchema)),
  puts: t.Optional(t.Array(OptionSideSchema)),
})

export const InlineObject6Schema = t.Object({ dates: t.Optional(t.Array(t.String())) })

export const InlineObject7Schema = t.Object({
  data: t.Array(StockExchangeSchema),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject8MetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ACOS - Arccosine'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['open'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const InlineObject8MetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(InlineObject8MetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const InlineObject8ValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-05-30 02:08:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  acos: t.String({ examples: ['12.345'], description: 'ACOS value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const InlineObject8Schema = t.Object({
  meta: InlineObject8MetaSchema,
  values: t.Array(InlineObject8ValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject9MetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['ASIN - Arcsine'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const InlineObject9MetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(InlineObject9MetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const InlineObject9ValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-05-29 16:05:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  asin: t.String({ examples: ['12.345'], description: 'ASIN value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const InlineObject9Schema = t.Object({
  meta: InlineObject9MetaSchema,
  values: t.Array(InlineObject9ValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject10MetaIndicatorSchema = t.Object(
  {
    name: t.String({ examples: ['ATAN - Arctan'], description: 'Name of the technical indicator' }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const InlineObject10MetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(InlineObject10MetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const InlineObject10ValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-05-29 16:52:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  atan: t.String({ examples: ['1.57079'], description: 'ATAN value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const InlineObject10Schema = t.Object({
  meta: InlineObject10MetaSchema,
  values: t.Array(InlineObject10ValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject11MetaIndicatorSchema = t.Object(
  {
    name: t.String({ examples: ['COS - Cosine'], description: 'Name of the technical indicator' }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const InlineObject11MetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(InlineObject11MetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const InlineObject11ValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-05-29 16:55:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  cos: t.String({ examples: ['-0.25043722'], description: 'COS value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const InlineObject11Schema = t.Object({
  meta: InlineObject11MetaSchema,
  values: t.Array(InlineObject11ValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject12MetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['COSH - Hyperbolic Cosine'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const InlineObject12MetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(InlineObject12MetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const InlineObject12ValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-05-29 17:01:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  cosh: t.String({ examples: ['+Inf'], description: 'COSH value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const InlineObject12Schema = t.Object({
  meta: InlineObject12MetaSchema,
  values: t.Array(InlineObject12ValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject13MetaIndicatorSchema = t.Object({
  ma_type: t.Optional(t.String()),
  max_period: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  min_period: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  name: t.Optional(t.String()),
  periods: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
  series_type: t.Optional(t.String()),
})

export const InlineObject13MetaSchema = t.Intersect([
  TimeSeriesIndicatorMetaSchema,
  t.Object({ indicator: t.Optional(InlineObject13MetaIndicatorSchema) }),
])

export const InlineObject13ValuesInnerSchema = t.Object({
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  datetime: t.Optional(t.String()),
  mavp: t.Optional(t.String()),
})

export const InlineObject13Schema = t.Object({
  meta: t.Optional(InlineObject13MetaSchema),
  values: t.Optional(t.Array(InlineObject13ValuesInnerSchema)),
})

export const InlineObject14MetaIndicatorSchema = t.Object(
  {
    name: t.String({ examples: ['SIN - Sine'], description: 'Name of the technical indicator' }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const InlineObject14MetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(InlineObject14MetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const InlineObject14ValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-05-29 17:05:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  sin: t.String({ examples: ['-0.87641625'], description: 'SIN value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const InlineObject14Schema = t.Object({
  meta: InlineObject14MetaSchema,
  values: t.Array(InlineObject14ValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject15MetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['SINH - Hyperbolic Sine'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const InlineObject15MetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(InlineObject15MetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const InlineObject15ValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-05-29 17:08:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  sinh: t.String({ examples: ['+Inf'], description: 'SINH value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const InlineObject15Schema = t.Object({
  meta: InlineObject15MetaSchema,
  values: t.Array(InlineObject15ValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject16MetaIndicatorSchema = t.Object(
  {
    name: t.String({ examples: ['TAN - Tangent'], description: 'Name of the technical indicator' }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const InlineObject16MetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(InlineObject16MetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const InlineObject16ValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-05-29 13:12:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  tan: t.String({ examples: ['-1.29151'], description: 'TAN value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const InlineObject16Schema = t.Object({
  meta: InlineObject16MetaSchema,
  values: t.Array(InlineObject16ValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const InlineObject17MetaIndicatorSchema = t.Object(
  {
    name: t.String({
      examples: ['TANH - Hyperbolic Tangent'],
      description: 'Name of the technical indicator',
    }),
    series_type: t.String({
      examples: ['close'],
      description: 'Price type on which technical indicator is calculated',
    }),
  },
  { description: 'Technical indicator information' },
)

export const InlineObject17MetaSchema = t.Intersect(
  [
    TimeSeriesIndicatorMetaSchema,
    t.Object({ indicator: t.Optional(InlineObject17MetaIndicatorSchema) }),
  ],
  { description: 'Json object with request general information' },
)

export const InlineObject17ValuesInnerSchema = t.Object({
  datetime: t.String({
    examples: ['2025-05-29 13:16:00'],
    description:
      'Datetime in local market time for equities and in UTC for forex and cryptocurrencies referring to when the bar with specified interval was opened',
  }),
  tanh: t.String({ examples: ['1'], description: 'TANH value' }),
  open: t.Optional(
    t.String({
      examples: ['148.73500'],
      description: 'Price at the opening of current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  high: t.Optional(
    t.String({
      examples: ['148.86000'],
      description:
        'Highest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  low: t.Optional(
    t.String({
      examples: ['148.73000'],
      description:
        'Lowest price which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  close: t.Optional(
    t.String({
      examples: ['148.85001'],
      description: 'Close price at the end of the bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
  volume: t.Optional(
    t.String({
      examples: ['624277'],
      description:
        'Trading volume which occurred during the current bar. Returned when `include_ohlc` is `true`.',
    }),
  ),
})

export const InlineObject17Schema = t.Object({
  meta: InlineObject17MetaSchema,
  values: t.Array(InlineObject17ValuesInnerSchema, {
    description: 'Array of time series data points',
  }),
  status: t.String({ examples: ['ok'], description: 'Response status' }),
})

export const IntervalEnumSchema = t.UnionEnum(
  ['1min', '5min', '15min', '30min', '45min', '1h', '2h', '4h', '8h', '1day', '1week', '1month'],
  { default: undefined },
)

export const TypeEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const OrderEnumSchema = t.UnionEnum(['asc', 'desc'], { default: 'desc' })

export const FormatEnumSchema = t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })

export const AdjustEnumSchema = t.UnionEnum(['all', 'splits', 'dividends', 'none'], {
  default: 'splits',
})

export const SeriesTypeEnumSchema = t.UnionEnum(['close', 'open', 'high', 'low', 'volume'], {
  default: 'open',
})

export const RatingChangeEnumSchema = t.UnionEnum(
  ['Maintains', 'Upgrade', 'Downgrade', 'Initiates', 'Reiterates'],
  { default: undefined },
)

export const MaTypeEnumSchema = t.UnionEnum(
  ['SMA', 'EMA', 'WMA', 'DEMA', 'TEMA', 'TRIMA', 'KAMA', 'MAMA', 'T3MA'],
  { default: 'SMA' },
)

export const PeriodEnumSchema = t.UnionEnum(['annual', 'quarterly'], { default: 'annual' })

export const RangeEnumSchema = t.UnionEnum(
  ['last', 'next', '1m', '3m', '6m', 'ytd', '1y', '2y', '5y', 'full'],
  { default: 'last' },
)

export const PeriodEarningsEnumSchema = t.UnionEnum(['latest', 'next'], { default: undefined })

export const EndpointEnumSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const MarketEnumSchema = t.UnionEnum(['stocks', 'etf', 'mutual_funds', 'forex', 'crypto'], {
  default: undefined,
})

export const DirectionEnumSchema = t.UnionEnum(['gainers', 'losers'], { default: 'gainers' })

export const FormatMoneyMarketFundsListEnumSchema = t.UnionEnum(['json', 'csv'], {
  default: 'json',
})

export const SourceEnumSchema = t.UnionEnum(['ofac', 'uk', 'eu', 'au'], { default: undefined })

export const RangeSplitsEnumSchema = t.UnionEnum(
  ['last', '1m', '3m', '6m', 'ytd', '1y', '2y', '5y', 'full'],
  { default: 'last' },
)

export const SeriesTypeStochrsiEnumSchema = t.UnionEnum(['open', 'high', 'low', 'close'], {
  default: 'close',
})
